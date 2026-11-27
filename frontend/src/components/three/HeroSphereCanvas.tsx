"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { ASSET_SLOTS, tryHydrateSlotGLB } from "@/config/assetSlots";
import { useWebGLSupport } from "@/lib/webgl";

interface HeroSphereCanvasProps {
  heroProgressRef: React.MutableRefObject<number>;
  fxEnabled: boolean;
  reducedMotion: boolean;
}

/**
 * Generates seamless charcoal embossed geometric relief maps (color + bump + roughness)
 * so the hero sphere displays crisp sculpted glyphs catching grazing orange rim light.
 */
function createEmbossedSphereTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const w = 1024;
  const h = 512;

  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = w;
  colorCanvas.height = h;
  const cCtx = colorCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext("2d")!;

  // Base near-black obsidian + flat mid-low bump
  cCtx.fillStyle = "#08080b";
  cCtx.fillRect(0, 0, w, h);
  bCtx.fillStyle = "#222222";
  bCtx.fillRect(0, 0, w, h);

  // Repeating tileable 4x2 geometric circuit / spiral motif cells
  const cols = 4;
  const rows = 2;
  const cw = w / cols;
  const ch = h / rows;

  const drawMotif = (
    ctx: CanvasRenderingContext2D,
    stroke: string,
    fill: string,
    lineW: number
  ) => {
    ctx.strokeStyle = stroke;
    ctx.fillStyle = fill;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    for (let gx = 0; gx < cols; gx++) {
      for (let gy = 0; gy < rows; gy++) {
        const ox = gx * cw;
        const oy = gy * ch;
        const p = 14;
        const mw = cw - p * 2;
        const mh = ch - p * 2;

        ctx.save();
        ctx.translate(ox + p, oy + p);

        // Outer structural frame lines
        ctx.lineWidth = lineW * 1.1;
        ctx.beginPath();
        ctx.rect(0, 0, mw, mh);
        ctx.stroke();

        // Corner L-brackets
        ctx.lineWidth = lineW * 1.35;
        ctx.beginPath();
        ctx.moveTo(mw * 0.25, 0);
        ctx.lineTo(mw * 0.25, mh * 0.34);
        ctx.lineTo(0, mh * 0.34);
        ctx.moveTo(mw * 0.62, mh);
        ctx.lineTo(mw * 0.62, mh * 0.56);
        ctx.lineTo(mw, mh * 0.56);
        ctx.stroke();

        // Concentric embossed orbital arcs / maze coils
        const cx1 = mw * 0.64;
        const cy1 = mh * 0.28;
        ctx.lineWidth = lineW;
        for (const r of [mw * 0.08, mw * 0.145, mw * 0.21]) {
          ctx.beginPath();
          ctx.arc(cx1, cy1, r, -Math.PI * 0.2, Math.PI * 1.25);
          ctx.stroke();
        }

        // Stylized agent node pill + emblem dot
        ctx.beginPath();
        ctx.arc(mw * 0.24, mh * 0.72, mw * 0.095, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(mw * 0.24, mh * 0.72, mw * 0.032, 0, Math.PI * 2);
        ctx.fill();

        // Vertical segmented bar & dual signal dots
        ctx.beginPath();
        ctx.moveTo(mw * 0.44, mh * 0.14);
        ctx.lineTo(mw * 0.44, mh * 0.52);
        ctx.moveTo(mw * 0.84, mh * 0.66);
        ctx.lineTo(mw * 0.84, mh * 0.9);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(mw * 0.44, mh * 0.66, mw * 0.025, 0, Math.PI * 2);
        ctx.arc(mw * 0.74, mh * 0.72, mw * 0.055, 0, Math.PI * 2);
        ctx.stroke();

        // Subtle curved connector
        ctx.beginPath();
        ctx.moveTo(mw * 0.12, mh * 0.48);
        ctx.bezierCurveTo(
          mw * 0.28,
          mh * 0.42,
          mw * 0.36,
          mh * 0.85,
          mw * 0.54,
          mh * 0.82
        );
        ctx.stroke();

        ctx.restore();
      }
    }
  };

  // Recessed groove vs raised charcoal matte ridge matching reference embossed sphere
  drawMotif(cCtx, "#2b2c36", "#363844", 7.5);
  drawMotif(bCtx, "#e6e6e6", "#ffffff", 7.5);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.ClampToEdgeWrapping;

  const roughnessMap = bumpMap;

  return { map, bumpMap, roughnessMap };
}

/**
 * Generates the luminous orange solar disc canvas behind the sphere.
 */
function createOrangeDiscTexture(): THREE.CanvasTexture {
  const s = 512;
  const canvas = document.createElement("canvas");
  canvas.width = s;
  canvas.height = s;
  const ctx = canvas.getContext("2d")!;

  // Soft outer corona aura + crisp luminous solar disc core matching ref_01_hero.png
  const glow = ctx.createRadialGradient(s / 2, s / 2, s * 0.08, s / 2, s / 2, s * 0.5);
  glow.addColorStop(0.0, "rgba(255, 168, 66, 1.0)");
  glow.addColorStop(0.32, "rgba(246, 142, 42, 0.96)");
  glow.addColorStop(0.34, "rgba(242, 124, 34, 0.24)");
  glow.addColorStop(0.45, "rgba(240, 114, 28, 0.06)");
  glow.addColorStop(0.5, "rgba(240, 110, 24, 0.0)");

  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, s, s);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Creates a slender elliptical ring line around the sphere.
 */
function createOrbitEllipse(
  rx: number,
  ry: number,
  color: number,
  opacity: number
): THREE.Line {
  const segments = 160;
  const positions = new Float32Array((segments + 1) * 3);
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    positions[i * 3] = Math.cos(a) * rx;
    positions[i * 3 + 1] = Math.sin(a) * ry;
    positions[i * 3 + 2] = 0;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity,
  });
  return new THREE.Line(geo, mat);
}

/**
 * Hero 3D composition matching reference screenshot 1:
 * Large near-black embossed sphere (`hero-brand-pattern`), offset right luminous orange disc
 * (`hero-orange-disc`), and slender orbital ellipses (`hero-orbit-glow`),
 * bound cleanly to normalized scroll progress with full reverse-scroll restoration.
 */
export function HeroSphereCanvas({
  heroProgressRef,
  fxEnabled,
  reducedMotion,
}: HeroSphereCanvasProps) {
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
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => setContextLost(true));
      return;
    }

    const getIsNarrow = () => window.innerWidth < 768;
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, getIsNarrow() ? 1.25 : 1.75)
    );
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    host.appendChild(renderer.domElement);

    const onLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    renderer.domElement.addEventListener("webglcontextlost", onLost);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      host.clientWidth / Math.max(host.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0, 8.6);

    // Three-point dramatic studio lighting:
    // Warm orange solar rim key right + front relief fill + cool violet rim left
    scene.add(new THREE.AmbientLight(0x23222e, 1.85));

    const frontFill = new THREE.DirectionalLight(0x524c66, 1.35);
    frontFill.position.set(-1.5, 1.2, 5.2);
    scene.add(frontFill);

    const solarKey = new THREE.PointLight(0xff923e, 24, 15, 1.6);
    solarKey.position.set(2.5, 0.7, 1.4);
    scene.add(solarKey);

    const solarRim = new THREE.DirectionalLight(0xf27c22, 2.5);
    solarRim.position.set(4.5, 1.4, -1.2);
    scene.add(solarRim);

    const purpleFill = new THREE.DirectionalLight(0x7c4dff, 1.45);
    purpleFill.position.set(-4.5, 1.4, 2.5);
    scene.add(purpleFill);

    // Slot 1: hero-brand-pattern (textured obsidian sphere)
    const sphereTextures = createEmbossedSphereTextures();
    const sphereGeo = new THREE.SphereGeometry(2.15, 72, 72);
    const sphereMat = new THREE.MeshStandardMaterial({
      map: sphereTextures.map,
      bumpMap: sphereTextures.bumpMap,
      bumpScale: 0.055,
      roughnessMap: sphereTextures.roughnessMap,
      roughness: 0.64,
      metalness: 0.25,
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    const sphereAnchor = new THREE.Group();
    sphereAnchor.name = "slot:hero-brand-pattern";
    sphereAnchor.add(sphereMesh);
    scene.add(sphereAnchor);

    // Support drop-in custom GLB replacement if configured on slot
    void tryHydrateSlotGLB(sphereAnchor, ASSET_SLOTS["hero-brand-pattern"]);

    // Slot 2: hero-orange-disc (luminous orange disc offset right behind sphere)
    const discTex = createOrangeDiscTexture();
    const discGeo = new THREE.PlaneGeometry(4.65, 4.65);
    const discMat = new THREE.MeshBasicMaterial({
      map: discTex,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
      blending: THREE.NormalBlending,
    });
    const discMesh = new THREE.Mesh(discGeo, discMat);
    discMesh.name = "slot:hero-orange-disc";
    scene.add(discMesh);

    // Soft outer corona aura behind disc
    const auraGeo = new THREE.RingGeometry(1.05, 1.9, 64);
    const auraMat = new THREE.MeshBasicMaterial({
      color: 0xf27c22,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const auraMesh = new THREE.Mesh(auraGeo, auraMat);
    scene.add(auraMesh);

    // Slot 3: hero-orbit-glow (slender elliptical orbits)
    const orbitGroup = new THREE.Group();
    orbitGroup.name = "slot:hero-orbit-glow";

    const orbit1 = createOrbitEllipse(3.3, 1.05, 0xf27c22, 0.38);
    orbit1.rotation.set(0.32, 0.18, -0.26);

    const orbit2 = createOrbitEllipse(2.95, 1.65, 0xc8a4ff, 0.18);
    orbit2.rotation.set(-0.48, 0.42, 0.35);

    const orbit3 = createOrbitEllipse(3.85, 1.4, 0xf27c22, 0.14);
    orbit3.rotation.set(0.18, -0.24, -0.14);

    // Small glowing traveler bead on outer orbit
    const beadGeo = new THREE.SphereGeometry(0.036, 12, 12);
    const beadMat = new THREE.MeshBasicMaterial({ color: 0xffa852 });
    const bead = new THREE.Mesh(beadGeo, beadMat);
    orbit1.add(bead);

    orbitGroup.add(orbit1, orbit2, orbit3);
    scene.add(orbitGroup);

    // Responsive base placement matching desktop center-right vs mobile beneath text
    const layoutObjects = (scrollP: number, elapsed: number, px: number, py: number) => {
      const narrow = getIsNarrow();
      const aspect = host.clientWidth / Math.max(host.clientHeight, 1);

      const baseScale = narrow ? 0.58 : aspect < 1.35 ? 0.9 : 1.0;
      const baseSphereX = narrow ? 0.08 : 0.72;
      const baseSphereY = narrow ? -1.78 : -0.12;

      const s = scrollP;
      sphereAnchor.scale.setScalar(baseScale * (1 - s * 0.12));
      sphereAnchor.position.set(
        baseSphereX + px * 0.12 - s * 0.25,
        baseSphereY - py * 0.08 + s * 0.55,
        -s * 0.9
      );
      sphereAnchor.rotation.set(
        0.14 + s * 0.32 - py * 0.08,
        -0.45 + elapsed * 0.055 + s * 0.95 + px * 0.14,
        s * 0.08
      );

      // Luminous orange disc offset right behind the sphere
      const discX = baseSphereX + (narrow ? 1.08 : 2.12) + px * 0.18 - s * 0.35;
      const discY = baseSphereY + (narrow ? 0.25 : 0.22) - py * 0.12 + s * 0.75;
      discMesh.scale.setScalar(baseScale * (1 + Math.sin(elapsed * 0.7) * 0.02));
      discMesh.position.set(discX, discY, -1.65 - s * 0.6);

      auraMesh.scale.setScalar(baseScale * 1.12);
      auraMesh.position.set(discX, discY, -1.85 - s * 0.6);

      // Sync rim point light with the orange disc
      solarKey.position.set(discX + 0.55, discY + 0.35, 1.4);

      orbitGroup.scale.setScalar(baseScale);
      orbitGroup.position.set(
        baseSphereX + px * 0.09 - s * 0.2,
        baseSphereY - py * 0.06 + s * 0.55,
        -s * 0.85
      );
      orbitGroup.rotation.set(s * 0.22, elapsed * 0.04 + s * 0.4, s * 0.15);

      const beadAngle = elapsed * 0.45 + s * 2.2;
      bead.position.set(Math.cos(beadAngle) * 3.3, Math.sin(beadAngle) * 1.05, 0);
    };

    const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      pointer.y = -(e.clientY / Math.max(window.innerHeight, 1)) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth;
      const h = Math.max(host.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 768 ? 1.25 : 1.75));
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(host);

    let rafId = 0;
    let smoothedScroll = heroProgressRef.current;
    let last = performance.now();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (!inView || document.visibilityState === "hidden") return;

      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const rm = rmRef.current || !fxRef.current;
      const targetS = heroProgressRef.current;
      smoothedScroll = rm
        ? targetS
        : smoothedScroll + (targetS - smoothedScroll) * (1 - Math.exp(-7.0 * dt));

      if (!rm) {
        pointer.sx += (pointer.x - pointer.sx) * (1 - Math.exp(-5.0 * dt));
        pointer.sy += (pointer.y - pointer.sy) * (1 - Math.exp(-5.0 * dt));
      } else {
        pointer.sx = 0;
        pointer.sy = 0;
      }

      const elapsed = rm ? 0 : now * 0.001;
      layoutObjects(smoothedScroll, elapsed, pointer.sx, pointer.sy);

      camera.position.set(pointer.sx * 0.18, pointer.sy * 0.1, 8.6 + smoothedScroll * 0.7);
      camera.lookAt(0, smoothedScroll * 0.25, 0);

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("webglcontextlost", onLost);
      sphereGeo.dispose();
      sphereMat.dispose();
      sphereTextures.map.dispose();
      sphereTextures.bumpMap.dispose();
      discGeo.dispose();
      discMat.dispose();
      discTex.dispose();
      auraGeo.dispose();
      auraMat.dispose();
      beadGeo.dispose();
      beadMat.dispose();
      [orbit1, orbit2, orbit3].forEach((o) => {
        o.geometry.dispose();
        (o.material as THREE.Material).dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [heroProgressRef, webglOk]);

  if (!webglOk || contextLost) {
    return (
      <div
        data-webgl-fallback="hero-brand-pattern"
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none"
      >
        <div
          className="absolute right-[10%] top-[24%] w-72 h-72 rounded-full"
          style={{
            background: "radial-gradient(circle, #ff9e44 0%, #f27c22 52%, transparent 72%)",
          }}
        />
        <div
          className="absolute right-[18%] top-[18%] w-96 h-96 rounded-full border border-white/10"
          style={{
            background:
              "radial-gradient(circle at 75% 40%, rgba(242,124,34,0.35), #09090d 45%, #050507 100%)",
          }}
        />
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
