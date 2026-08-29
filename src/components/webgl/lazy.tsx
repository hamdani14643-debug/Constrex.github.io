"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/* WebGL bundles are loaded only when required, keeping the initial
   route payload free of Three.js. */

const cssFallback = (
  <div className="h-full w-full bg-[radial-gradient(circle_at_36%_26%,rgb(var(--bronze)/0.2),transparent_60%)]" />
);

export const LazyShaderField = dynamic(
  () => import("@/components/webgl/field").then((m) => m.ShaderField),
  {
    ssr: false,
    loading: () => cssFallback,
  },
);

export const LazyShaderSheen = dynamic(
  () => import("@/components/webgl/field").then((m) => m.ShaderSheen),
  {
    ssr: false,
    loading: () => cssFallback,
  },
);

export const LazyTower = dynamic(
  () => import("@/components/webgl/tower").then((m) => m.TowerModelCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-[rgb(var(--ink)/0.35)]">
          Loading model…
        </p>
      </div>
    ),
  },
);

/** Reports the live colour scheme so shaders stay in sync with the theme. */
export function useDarkMode(): boolean {
  const reduce = useReducedMotion();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const read = () => setDark(root.classList.contains("dark"));
    read();
    const mo = new MutationObserver(read);
    mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  return dark && !reduce ? dark : dark;
}
