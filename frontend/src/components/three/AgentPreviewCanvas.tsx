"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { ASSET_SLOTS, tryHydrateSlotGLB } from "@/config/assetSlots";
import type { AgentServiceConfig } from "@/config/siteConfig";
import { useWebGLSupport } from "@/lib/webgl";

interface AgentPreviewCanvasProps {
  agent: AgentServiceConfig;
  reducedMotion: boolean;
}

/**
 * Interactive 3D slot stage inside the Agent inspection modal, styled in obsidian, orange & violet.
 */
export function AgentPreviewCanvas({
  agent,
  reducedMotion,
}: AgentPreviewCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const webglOk = useWebGLSupport();
  const [contextLost, setContextLost] = useState(false);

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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(host.clientWidth, host.clientHeight);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      host.clientWidth / Math.max(host.clientHeight, 1),
      0.1,
      40
    );
    camera.position.set(0, 1.05, 4.3);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const key = new THREE.DirectionalLight(0xf27c22, 2.0);
    key.position.set(3, 4, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x8a5cf6, 1.25);
    rim.position.set(-4, -2, 3);
    scene.add(rim);

    const anchor = new THREE.Group();
    const disposables: Array<{ dispose: () => void }> = [];

    if (agent.visualVariant === "data") {
      const baseGeo = new THREE.BoxGeometry(2.3, 0.14, 1.4);
      const baseMat = new THREE.MeshStandardMaterial({
        color: 0x14141d,
        metalness: 0.75,
        roughness: 0.3,
      });
      const base = new THREE.Mesh(baseGeo, baseMat);
      base.position.y = -0.28;
      anchor.add(base);

      const pts: number[] = [];
      for (let x = -9; x <= 9; x++) {
        for (let z = -5; z <= 5; z++) {
          const y = Math.sin(x * 0.45) * Math.cos(z * 0.5) * 0.25 + 0.22;
          pts.push(x * 0.11, y, z * 0.11);
        }
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
      const pMat = new THREE.PointsMaterial({ color: 0xf27c22, size: 0.065 });
      anchor.add(new THREE.Points(pGeo, pMat));
      disposables.push(baseGeo, baseMat, pGeo, pMat);
    } else if (agent.visualVariant === "coding") {
      const outerGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.75, 1.75, 1.75));
      const innerGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(0.95, 0.95, 0.95));
      const outerMat = new THREE.LineBasicMaterial({ color: 0x8a5cf6 });
      const innerMat = new THREE.LineBasicMaterial({ color: 0xf27c22 });
      const outer = new THREE.LineSegments(outerGeo, outerMat);
      const inner = new THREE.LineSegments(innerGeo, innerMat);
      inner.rotation.set(0.35, 0.45, 0.2);
      anchor.add(outer, inner);
      disposables.push(outerGeo, innerGeo, outerMat, innerMat);
    } else if (agent.visualVariant === "research" || agent.visualVariant === "career") {
      const icoGeo = new THREE.IcosahedronGeometry(1.15, 2);
      const wireMat = new THREE.MeshStandardMaterial({
        color: 0x262134,
        wireframe: true,
      });
      anchor.add(new THREE.Mesh(icoGeo, wireMat));

      const dotGeo = new THREE.BufferGeometry();
      dotGeo.setAttribute("position", icoGeo.attributes.position.clone());
      const dotMat = new THREE.PointsMaterial({ color: 0xf27c22, size: 0.07 });
      anchor.add(new THREE.Points(dotGeo, dotMat));
      disposables.push(icoGeo, wireMat, dotGeo, dotMat);
    } else {
      const torusGeo = new THREE.TorusKnotGeometry(0.75, 0.22, 96, 16);
      const torusMat = new THREE.MeshStandardMaterial({
        color: 0x1b1a24,
        emissive: 0xf27c22,
        emissiveIntensity: 0.32,
        roughness: 0.28,
        metalness: 0.55,
      });
      anchor.add(new THREE.Mesh(torusGeo, torusMat));
      disposables.push(torusGeo, torusMat);
    }

    scene.add(anchor);
    void tryHydrateSlotGLB(anchor, ASSET_SLOTS[agent.slotId]);

    const onResize = () => {
      if (!host) return;
      camera.aspect = host.clientWidth / Math.max(host.clientHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(host.clientWidth, host.clientHeight);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (!reducedMotion) {
        anchor.rotation.y = now * 0.00045;
      }
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [agent.slotId, agent.visualVariant, reducedMotion, webglOk]);

  if (!webglOk || contextLost) {
    return (
      <div className="w-full h-52 rounded-lg bg-[#09090d] border border-white/10 flex flex-col items-center justify-center p-4 text-center">
        <span className="eyebrow-label text-[#f27c22]">SLOT: {agent.slotId}</span>
        <p className="mt-2 text-sm text-white/80">{agent.title}</p>
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      className="w-full h-52 sm:h-60 rounded-lg bg-[#08080c] border border-white/10 overflow-hidden"
      aria-label={`3D agent visualization for ${agent.title}`}
    />
  );
}
