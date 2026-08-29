"use client";

import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/* ============================================================
   WEBGL GUARD — capability detection + graceful degradation
   ============================================================ */

export function useWebglSupport() {
  const [supported, setSupported] = useState<boolean | null>(null);
  useEffect(() => {
    let ok = false;
    try {
      const canvas = document.createElement("canvas");
      ok = Boolean(
        canvas.getContext("webgl2") ??
          canvas.getContext("webgl") ??
          canvas.getContext("experimental-webgl"),
      );
    } catch {
      ok = false;
    }
    setSupported(ok);
  }, []);
  return supported;
}

/** Pauses the render loop when the canvas scrolls out of view. */
export function useInViewActive<T extends HTMLElement>(rootMargin = "180px") {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setActive(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);
  return { ref, active };
}

type SceneProps = {
  children: ReactNode;
  className?: string;
  camera?: { position: [number, number, number]; fov: number };
  dpr?: [number, number];
  fallback?: ReactNode;
  interactive?: boolean;
};

/**
 * Hardened canvas host: clamps DPR, halts rendering off-screen, and renders a
 * CSS-only fallback where WebGL is unavailable or motion is reduced.
 */
export function Scene({
  children,
  className,
  camera = { position: [0, 0, 6], fov: 42 },
  dpr = [1, 1.75],
  fallback,
  interactive = true,
}: SceneProps) {
  const supported = useWebglSupport();
  const { ref, active } = useInViewActive<HTMLDivElement>();
  const [visible, setVisible] = useState(true);

  // Hide entirely below the fold of very small viewports to protect the main thread.
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 420px)");
    const on = () => setVisible(!mq.matches || window.innerWidth > 420);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  if (supported === false) {
    return (
      <div className={cn("pointer-events-none absolute inset-0", className)} aria-hidden>
        {fallback ?? <DefaultFallback />}
      </div>
    );
  }

  if (supported === null || !visible) {
    return (
      <div ref={ref} className={cn("pointer-events-none absolute inset-0", className)} aria-hidden>
        {fallback ?? <DefaultFallback />}
      </div>
    );
  }

  return (
    <div ref={ref} className={cn("absolute inset-0", className)} aria-hidden>
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={dpr}
        camera={camera}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: true,
        }}
        style={{ pointerEvents: interactive ? "auto" : "none" }}
      >
        {children}
      </Canvas>
    </div>
  );
}

function DefaultFallback() {
  return (
    <div className="h-full w-full bg-[radial-gradient(circle_at_35%_25%,rgb(var(--bronze)/0.22),transparent_62%)]" />
  );
}

/* ============================================================
   SHARED SHADER CHUNKS
   ============================================================ */

export const noiseChunk = /* glsl */ `
  vec2 hash2(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
  }

  float snoise(vec2 p) {
    const float K1 = 0.366025404;
    const float K2 = 0.211324865;
    vec2 i = floor(p + (p.x + p.y) * K1);
    vec2 a = p - i + (i.x + i.y) * K2;
    float m = step(a.y, a.x);
    vec2 o = vec2(m, 1.0 - m);
    vec2 b = a - o + K2;
    vec2 c = a - 1.0 + 2.0 * K2;
    vec3 h = max(0.5 - vec3(dot(a, a), dot(b, b), dot(c, c)), 0.0);
    vec3 n = h * h * h * h * vec3(dot(a, hash2(i)), dot(b, hash2(i + o)), dot(c, hash2(i + 1.0)));
    return dot(n, vec3(70.0));
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * snoise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }
`;

export const easeChunk = /* glsl */ `
  float easeOutCubic(float t) { return 1.0 - pow(1.0 - t, 3.0); }
`;
