"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useWebGLSupport } from "@/lib/webgl";

interface AmbientSilkCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  fxEnabled: boolean;
  reducedMotion: boolean;
}

const SILK_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const SILK_FRAG = `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uRes;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 1.92;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uRes.x / max(uRes.y, 1.0);
    vec2 st = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    float t = uTime * 0.065;
    float scrollShift = uScroll * 3.4;

    vec2 q = vec2(
      fbm(st * 1.65 + vec2(0.0, scrollShift * 0.35) + t),
      fbm(st * 1.65 + vec2(4.2, 1.7 - scrollShift * 0.25) - t * 0.8)
    );
    float f = fbm(st * 1.35 + q * 1.85 + vec2(t * 0.4, -scrollShift * 0.4));

    // Smooth silk crease shading
    float ridge = smoothstep(0.32, 0.82, f);
    float fold = pow(clamp(f * 1.15, 0.0, 1.0), 2.1);

    // Restrained purple wisps on left, warm amber-orange highlights on right
    float leftMask = smoothstep(0.85, -0.25, uv.x);
    float rightMask = smoothstep(0.25, 1.05, uv.x);

    vec3 baseVoid = vec3(0.02, 0.02, 0.032);
    vec3 purpleWisp = vec3(0.16, 0.08, 0.28);
    vec3 orangeWarm = vec3(0.36, 0.14, 0.04);

    vec3 col = baseVoid;
    col += purpleWisp * fold * leftMask * 0.72;
    col += orangeWarm * ridge * rightMask * 0.88;

    // Soft vignette toward edges so typography always stays legible
    float centerFade = smoothstep(1.35, 0.25, length(st));
    col *= (0.72 + 0.28 * centerFade);

    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * Fixed full-viewport fluid silk background (purple wisps left, warm orange right)
 * synchronized smoothly with normalized scroll progress.
 */
export function AmbientSilkCanvas({
  scrollProgressRef,
  fxEnabled,
  reducedMotion,
}: AmbientSilkCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const webglOk = useWebGLSupport();
  const [contextLost, setContextLost] = useState(false);

  const fxRef = useRef(fxEnabled);
  const rmRef = useRef(reducedMotion);
  useEffect(() => {
    fxRef.current = fxEnabled;
  }, [fxEnabled]);
  useEffect(() => {
    rmRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    if (!webglOk) return;
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: "low-power",
      });
    } catch {
      queueMicrotask(() => setContextLost(true));
      return;
    }

    const isNarrow = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isNarrow ? 1.0 : 1.25));
    renderer.setSize(host.clientWidth, host.clientHeight);
    host.appendChild(renderer.domElement);

    const onLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    renderer.domElement.addEventListener("webglcontextlost", onLost);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uRes: { value: new THREE.Vector2(host.clientWidth, Math.max(host.clientHeight, 1)) },
    };

    const geo = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: SILK_VERT,
      fragmentShader: SILK_FRAG,
      depthWrite: false,
      depthTest: false,
    });
    scene.add(new THREE.Mesh(geo, mat));

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth;
      const h = Math.max(host.clientHeight, 1);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 768 ? 1.0 : 1.25));
      renderer.setSize(w, h);
      uniforms.uRes.value.set(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    let smoothedScroll = scrollProgressRef.current;
    let last = performance.now();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (document.visibilityState === "hidden") return;

      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const rm = rmRef.current || !fxRef.current;
      const targetS = scrollProgressRef.current;
      smoothedScroll = rm
        ? targetS
        : smoothedScroll + (targetS - smoothedScroll) * (1 - Math.exp(-6.0 * dt));

      uniforms.uTime.value = rm ? 0 : now * 0.001;
      uniforms.uScroll.value = smoothedScroll;
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("webglcontextlost", onLost);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef, webglOk]);

  if (!webglOk || contextLost) {
    return (
      <div
        aria-hidden="true"
        data-webgl-fallback="ambient-silk-field"
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 75% at 14% 38%, rgba(107, 66, 200, 0.14), transparent 62%), radial-gradient(ellipse 65% 75% at 88% 58%, rgba(242, 124, 34, 0.14), transparent 60%), #050508",
        }}
      />
    );
  }

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
