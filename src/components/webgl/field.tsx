"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { easeChunk, noiseChunk, Scene } from "@/components/webgl/scene";

/* ============================================================
   SHADER FIELD
   A full-bleed fragment-shader surface: layered FBM terrain used as
   "interactive lighting" behind the hero and CTA bands. Reacts to
   pointer position and scroll velocity. Pure GPU, no geometry cost.
   ============================================================ */

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2  uPointer;
  uniform vec2  uResolution;
  uniform float uScroll;
  uniform float uIntensity;
  uniform float uGrid;
  uniform vec3  uInk;
  uniform vec3  uBronze;
  uniform vec3  uBronzeSoft;

  varying vec2 vUv;

  ${noiseChunk}
  ${easeChunk}

  void main() {
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);

    // --- drifting FBM terrain -------------------------------------------
    float t = uTime * 0.045;
    vec2 q = p * 2.05 + vec2(t * 1.4, -t * 0.9);
    float n1 = fbm(q);
    float n2 = fbm(q * 2.15 + vec2(n1 * 0.55, -n1 * 0.4) + uScroll * 0.35);

    // ridged banding — reads as architectural contour lines
    float contour = abs(fract(n2 * 3.1 - uScroll * 0.22) - 0.5);
    contour = smoothstep(0.5, 0.0, contour);
    contour = pow(contour, 7.0);

    // --- interactive light ---------------------------------------------
    vec2 lightPos = uPointer * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0) * 0.5;
    float d = length(p - lightPos);
    float light = exp(-d * 2.15) * 0.85 + exp(-d * 6.5) * 0.4;

    // --- structural grid ------------------------------------------------
    vec2 g = fract(p * 4.4);
    vec2 gridDist = min(g, 1.0 - g);
    float grid = 1.0 - smoothstep(0.0, 0.014, min(gridDist.x, gridDist.y));
    float gridFade = smoothstep(1.05, 0.15, d) * smoothstep(0.0, 0.35, length(p - vec2(0.0,0.0)));

    // --- compose ---------------------------------------------------------
    float field = smoothstep(-0.25, 0.95, n2 * 0.75 + 0.35);

    vec3 base = mix(uInk * 0.9, uBronze, field * 0.55);
    base += uBronzeSoft * contour * 0.85;
    base += uBronze * light * 0.6;
    base += uBronzeSoft * grid * gridFade * uGrid * 0.9;

    // depth shading + vignette
    float vign = smoothstep(1.35, 0.15, length(p * vec2(0.92, 1.05)));
    base *= 0.35 + 0.65 * vign;
    base *= uIntensity;

    // film grain
    float grain = (fract(sin(dot(uv * uTime, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.045;

    float alpha = clamp(field * 0.72 + contour * 0.55 + light * 0.5 + grid * gridFade * 0.35, 0.0, 1.0);
    alpha *= uIntensity;

    gl_FragColor = vec4(base + grain, alpha);
    // explicit sRGB encode — avoids dependence on chunk injection
    gl_FragColor.rgb = pow(clamp(gl_FragColor.rgb, 0.0, 1.0), vec3(0.4545454545));
  }
`;

function FieldMesh({
  ink,
  bronze,
  bronzeSoft,
  intensity,
  grid,
}: {
  ink: THREE.Color;
  bronze: THREE.Color;
  bronzeSoft: THREE.Color;
  intensity: number;
  grid: number;
}) {
  const { viewport, size } = useThree();
  const pointer = useRef(new THREE.Vector2(0, 0));
  const target = useRef(new THREE.Vector2(0, 0));
  const scroll = useRef(0);
  const smoothScroll = useRef(0);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uScroll: { value: 0 },
      uIntensity: { value: intensity },
      uGrid: { value: grid },
      uInk: { value: ink },
      uBronze: { value: bronze },
      uBronzeSoft: { value: bronzeSoft },
    }),
    [ink, bronze, bronzeSoft, intensity, grid],
  );

  useFrame((state, delta) => {
    const d = Math.min(delta, 1 / 30);

    // Track the pointer globally (not only over the canvas) for continuity.
    target.current.set(state.pointer.x, state.pointer.y);
    pointer.current.lerp(target.current, 1 - Math.pow(0.001, d));
    uniforms.uPointer.value.copy(pointer.current);

    uniforms.uResolution.value.set(size.width, size.height);
    uniforms.uTime.value += d;

    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    scroll.current = window.scrollY / max;
    smoothScroll.current += (scroll.current - smoothScroll.current) * (1 - Math.pow(0.002, d));
    uniforms.uScroll.value = smoothScroll.current;

    uniforms.uIntensity.value += (intensity - uniforms.uIntensity.value) * 0.05;
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthTest={false}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

export type ShaderFieldProps = {
  className?: string;
  /** Read theme from CSS custom properties on <html>. */
  dark: boolean;
  intensity?: number;
  grid?: number;
  blend?: boolean;
};

export function ShaderField({ className, dark, intensity = 1, grid = 1, blend }: ShaderFieldProps) {
  const palette = useMemo(() => {
    const ink = new THREE.Color(dark ? "#0b0b0b" : "#f3efe8");
    const bronze = new THREE.Color(dark ? "#7d5c34" : "#9a7442");
    const bronzeSoft = new THREE.Color(dark ? "#c2a47a" : "#c4a67a");
    return { ink, bronze, bronzeSoft };
  }, [dark]);

  return (
    <Scene
      className={className}
      interactive={false}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 45 }}
      fallback={
        <div className="h-full w-full bg-[radial-gradient(circle_at_38%_28%,rgb(var(--bronze)/0.2),transparent_60%)]" />
      }
    >
      <FieldMesh
        ink={palette.ink}
        bronze={palette.bronze}
        bronzeSoft={palette.bronzeSoft}
        intensity={intensity}
        grid={grid}
      />
    </Scene>
  );
}

/* ============================================================
   SHEEN — a much lighter variant for CTA bands and panels
   ============================================================ */

export function ShaderSheen({ dark, className }: { dark: boolean; className?: string }) {
  return (
    <ShaderField dark={dark} intensity={0.55} grid={0.35} className={className} />
  );
}
