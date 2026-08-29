"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/* ============================================================
   SURFACE 3D
   Pointer-tracked tilt with a specular highlight driven by CSS
   custom properties. Depth layers inside can opt into parallax
   with data-depth="0.4" (fraction of tilt, in pixels).
   ============================================================ */

export function Surface3D({
  children,
  className,
  intensity = 7,
  glare = true,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
  glare?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const spring = { stiffness: 190, damping: 22, mass: 0.4 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);

  const rotateY = useTransform(sx, [0, 1], [-intensity, intensity]);
  const rotateX = useTransform(sy, [0, 1], [intensity, -intensity]);
  const mx = useTransform(sx, (v) => `${v * 100}%`);
  const my = useTransform(sy, (v) => `${v * 100}%`);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${mx} ${my}, rgb(var(--bronze) / 0.24), transparent 42%)`;

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }

  function onLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 1200, transformStyle: "preserve-3d" }}
      className={cn("relative", glare && "sheen", className)}
    >
      {glare && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[3] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          style={{ backgroundImage: glareBg }}
        />
      )}
      {children}
    </motion.div>
  );
}

/* ============================================================
   DEPTH STACK
   Overlapping planes at differing Z, each with its own parallax
   rate — produces genuine three-dimensional depth on scroll.
   ============================================================ */

export function DepthStack({
  layers,
  className,
}: {
  layers: { image: string; label: string; z: number; x: string; y: string; w: string }[];
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <div className={cn("perspective-far relative h-[62svh] min-h-[26rem] w-full", className)}>
      {layers.map((layer, i) =>
        reduce ? (
          <div
            key={layer.label}
            className="absolute overflow-hidden border border-[rgb(var(--line)/0.16)] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)]"
            style={{ left: layer.x, top: layer.y, width: layer.w, aspectRatio: "4 / 3" }}
          >
            <ImageFill src={layer.image} label={layer.label} />
          </div>
        ) : (
          <ParallaxPlane
            key={layer.label}
            image={layer.image}
            label={layer.label}
            z={layer.z}
            x={layer.x}
            y={layer.y}
            w={layer.w}
            index={i}
          />
        ),
      )}
    </div>
  );
}

function ImageFill({ src, label }: { src: string; label: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={label} className="h-full w-full object-cover" loading="lazy" />;
}

function ParallaxPlane({
  image,
  label,
  z,
  x,
  y,
  w,
  index,
}: {
  image: string;
  label: string;
  z: number;
  x: string;
  y: string;
  w: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScrollSafe(ref);
  const distance = 40 + z * 26;
  const translateY = useSpring(useTransform(scrollYProgress, [0, 1], [distance, -distance]), {
    stiffness: 80,
    damping: 24,
    mass: 0.4,
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [index % 2 === 0 ? -2.5 : 2.5, index % 2 === 0 ? 2.5 : -2.5]);

  return (
    <motion.div
      ref={ref}
      style={{
        translateY,
        rotate,
        translateZ: z * 70,
        left: x,
        top: y,
        width: w,
        transformPerspective: 1600,
        transformStyle: "preserve-3d",
      }}
      className="absolute aspect-[4/3] overflow-hidden border border-[rgb(var(--line)/0.16)] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.65)]"
    >
      <ImageFill src={image} label={label} />
      <span className="absolute bottom-3 left-3 bg-[rgb(var(--paper)/0.85)] px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.2em] text-[rgb(var(--ink)/0.7)] backdrop-blur-sm">
        {label}
      </span>
    </motion.div>
  );
}

function useScrollSafe(ref: React.RefObject<HTMLDivElement | null>) {
  return useScroll({ target: ref, offset: ["start end", "end start"] });
}
