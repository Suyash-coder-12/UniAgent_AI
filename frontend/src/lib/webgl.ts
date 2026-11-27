"use client";

import { useSyncExternalStore } from "react";

let cachedWebGL: boolean | null = null;

function checkWebGL(): boolean {
  if (typeof window === "undefined") return true;
  if (cachedWebGL !== null) return cachedWebGL;
  try {
    const canvas = document.createElement("canvas");
    cachedWebGL = Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    cachedWebGL = false;
  }
  return cachedWebGL;
}

const emptySubscribe = () => () => {};

/** Returns whether WebGL2/WebGL1 is supported in the current browser context. */
export function useWebGLSupport(): boolean {
  return useSyncExternalStore(emptySubscribe, checkWebGL, () => true);
}
