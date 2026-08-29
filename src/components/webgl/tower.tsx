"use client";

import { OrbitControls, ContactShadows } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState, type ComponentRef } from "react";
import * as THREE from "three";
import { Scene } from "@/components/webgl/scene";

/* ============================================================
   PARAMETRIC TOWER
   A procedural mid-rise built stage by stage — substructure,
   frame, slabs, envelope, crown — matching the nine-stage
   construction sequence described on the site.

   Custom shaders:
     • GlassMaterial  — fresnel rim + procedural mullions
     • GroundMaterial — radial falloff + survey grid
   ============================================================ */

export const TOWER_STAGES = [
  { key: "substructure", label: "Substructure", note: "Raft, pile caps and blinding" },
  { key: "frame", label: "Frame", note: "Columns and the services core" },
  { key: "slabs", label: "Slabs", note: "Floor plates, level by level" },
  { key: "envelope", label: "Envelope", note: "Glazing, mullions and reveal" },
  { key: "crown", label: "Crown", note: "Cantilevered roof volume" },
] as const;

const FLOOR_H = 1.5;
const TOWER_LEVELS = 7;
const TOWER_W = 6.2;
const PODIUM_W = 8.4;
const PODIUM_LEVELS = 2;
const BASE_Y = 0.6;

function slabY(i: number) {
  return BASE_Y + i * FLOOR_H;
}

/* ---------- shaders ---------- */

const glassVertex = /* glsl */ `
  varying vec3 vNormalW;
  varying vec3 vViewDirW;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDirW = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const glassFragment = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uActive;
  uniform vec3  uBronze;
  uniform vec3  uGlass;
  uniform vec3  uRim;
  varying vec3 vNormalW;
  varying vec3 vViewDirW;
  varying vec2 vUv;

  void main() {
    float f = 1.0 - clamp(dot(normalize(vNormalW), normalize(vViewDirW)), 0.0, 1.0);
    float fres = pow(f, 2.6);

    // procedural mullions — no geometry required
    float mx = smoothstep(0.035, 0.0, abs(fract(vUv.x * 7.0) - 0.5) - 0.42);
    float my = smoothstep(0.02, 0.0, abs(fract(vUv.y * 2.0) - 0.5) - 0.45);
    float mull = clamp(mx + my, 0.0, 1.0);

    // slow internal shimmer, reads as glass movement
    float shimmer = 0.5 + 0.5 * sin(vUv.x * 12.0 + uTime * 0.5 + vUv.y * 4.0);

    vec3 col = mix(uGlass, uRim, fres);
    col += uBronze * mull * 0.55;
    col += uBronze * shimmer * 0.06;
    col += uBronze * uActive * 0.5;

    float alpha = mix(0.07, 0.62, fres) + mull * 0.3 + uActive * 0.16;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.92));
    // explicit sRGB encode — avoids dependence on chunk injection
    gl_FragColor.rgb = pow(clamp(gl_FragColor.rgb, 0.0, 1.0), vec3(0.4545454545));
  }
`;

function useGlassMaterial(active: number, dark: boolean) {
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uActive: { value: 0 },
      uBronze: { value: new THREE.Color(dark ? "#c2a47a" : "#9a7442") },
      uGlass: { value: new THREE.Color(dark ? "#101418" : "#c9d2d6") },
      uRim: { value: new THREE.Color(dark ? "#3d5460" : "#8fa5ad") },
    }),
    [dark],
  );

  useFrame((_, delta) => {
    uniforms.uTime.value += Math.min(delta, 1 / 30);
    uniforms.uActive.value += (active - uniforms.uActive.value) * 0.08;
  });
  return { uniforms, vertexShader: glassVertex, fragmentShader: glassFragment };
}

const groundVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const groundFragment = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform vec3  uBronze;
  uniform vec3  uBase;
  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);

    // survey grid
    vec2 g = fract(vUv * 26.0);
    vec2 gd = min(g, 1.0 - g);
    float grid = 1.0 - smoothstep(0.0, 0.03, min(gd.x, gd.y));

    // radar sweep — echoes a site survey scan
    float ang = atan(p.y, p.x);
    float sweep = smoothstep(0.0, 1.0, fract((ang / 6.2831) + uTime * 0.035));
    sweep = pow(sweep, 14.0);

    float falloff = smoothstep(1.0, 0.05, r);
    vec3 col = uBase + uBronze * grid * 0.22 * falloff + uBronze * sweep * 0.3 * falloff;
    float alpha = (0.5 + grid * 0.16 + sweep * 0.24) * falloff;
    gl_FragColor = vec4(col, alpha);
    // explicit sRGB encode — avoids dependence on chunk injection
    gl_FragColor.rgb = pow(clamp(gl_FragColor.rgb, 0.0, 1.0), vec3(0.4545454545));
  }
`;

/* ---------- pointer-following light ---------- */

function PointerLight() {
  const ref = useRef<THREE.PointLight>(null);
  const target = useRef(new THREE.Vector3(4, 9, 6));
  useFrame((state, delta) => {
    if (!ref.current) return;
    const d = Math.min(delta, 1 / 30);
    const x = state.pointer.x * 9;
    const y = 5 + state.pointer.y * 5;
    target.current.set(x, y, 7);
    ref.current.position.lerp(target.current, 1 - Math.pow(0.004, d));
  });
  return <pointLight ref={ref} intensity={140} distance={40} decay={2} color="#c2a47a" castShadow={false} />;
}

/* ---------- the model ---------- */

type TowerModelProps = {
  active: number;
  explode: number;
  dark: boolean;
  spin: boolean;
};

function TowerModel({ active, explode, dark, spin }: TowerModelProps) {
  const concrete = dark ? "#2c2b29" : "#ddd8cf";
  const bronzeColor = dark ? "#8a6a3f" : "#8d6c42";

  // One material pair per construction stage so we can damp emissive per stage.
  const mats = useMemo(() => {
    const concreteArr: THREE.MeshStandardMaterial[] = [];
    const bronzeArr: THREE.MeshStandardMaterial[] = [];
    for (let i = 0; i < TOWER_STAGES.length; i++) {
      concreteArr.push(
        new THREE.MeshStandardMaterial({
          color: new THREE.Color(concrete),
          roughness: 0.86,
          metalness: 0.04,
          emissive: new THREE.Color(dark ? "#c2a47a" : "#9a7442"),
          emissiveIntensity: 0,
        }),
      );
      bronzeArr.push(
        new THREE.MeshStandardMaterial({
          color: new THREE.Color(bronzeColor),
          roughness: 0.26,
          metalness: 0.94,
          emissive: new THREE.Color("#c2a47a"),
          emissiveIntensity: 0,
        }),
      );
    }
    return { concreteArr, bronzeArr };
  }, [concrete, bronzeColor, dark]);

  useFrame((_, delta) => {
    const k = 1 - Math.pow(0.0025, Math.min(delta, 1 / 30));
    mats.concreteArr.forEach((m, i) => {
      const target = i === active ? 0.42 : 0;
      m.emissiveIntensity += (target - m.emissiveIntensity) * k;
    });
    mats.bronzeArr.forEach((m, i) => {
      const target = i === active ? 0.55 : 0;
      m.emissiveIntensity += (target - m.emissiveIntensity) * k;
    });
  });

  const glass = useGlassMaterial(active === 3 ? 1 : 0, dark);

  // Vertical separation per stage when exploded.
  const explodeOffsets = [0, 1.15, 2.3, 3.45, 5.1];

  const stageProps = (stage: number) => ({
    visible: stage <= active,
    position: [0, explode * explodeOffsets[stage] * 0.55, 0] as [number, number, number],
  });

  const columnPositions = useMemo(() => {
    const half = TOWER_W / 2 - 0.35;
    return [
      [-half, -half],
      [half, -half],
      [-half, half],
      [half, half],
    ] as [number, number][];
  }, []);

  return (
    <group position={[0, -4.2, 0]}>
      {/* stage 0 — substructure */}
      <group {...stageProps(0)}>
        <mesh position={[0, -0.9, 0]} receiveShadow castShadow material={mats.concreteArr[0]}>
          <boxGeometry args={[PODIUM_W + 1.2, 1.1, PODIUM_W + 1.2]} />
        </mesh>
        <mesh position={[0, -0.28, 0]} castShadow material={mats.bronzeArr[0]}>
          <boxGeometry args={[PODIUM_W + 0.25, 0.28, PODIUM_W + 0.25]} />
        </mesh>
        {[-1, 1].map((sx) =>
          [-1, 1].map((sz) => (
            <mesh
              key={`pile-${sx}-${sz}`}
              position={[sx * 3.1, -2.1, sz * 3.1]}
              material={mats.bronzeArr[0]}
            >
              <cylinderGeometry args={[0.24, 0.24, 2.2, 12]} />
            </mesh>
          )),
        )}
      </group>

      {/* stage 1 — frame: podium + tower columns + core */}
      <group {...stageProps(1)}>
        {Array.from({ length: PODIUM_LEVELS }).map((_, l) => {
          const y0 = BASE_Y + l * FLOOR_H;
          const half = PODIUM_W / 2 - 0.5;
          return (
            <group key={`pcol-${l}`}>
              {[
                [-half, -half],
                [half, -half],
                [-half, half],
                [half, half],
              ].map(([x, z], i) => (
                <mesh
                  key={i}
                  position={[x, y0 + FLOOR_H / 2, z]}
                  castShadow
                  material={mats.concreteArr[1]}
                >
                  <boxGeometry args={[0.42, FLOOR_H - 0.3, 0.42]} />
                </mesh>
              ))}
            </group>
          );
        })}
        {/* services core */}
        <mesh position={[TOWER_W / 2 - 1.5, BASE_Y + (TOWER_LEVELS * FLOOR_H) / 2 + 0.75, 0]} castShadow material={mats.concreteArr[1]}>
          <boxGeometry args={[1.9, TOWER_LEVELS * FLOOR_H, 1.9]} />
        </mesh>
        {/* tower columns */}
        {Array.from({ length: TOWER_LEVELS }).map((_, l) => {
          const y = BASE_Y + l * FLOOR_H + FLOOR_H / 2;
          return columnPositions.map(([x, z], i) => (
            <mesh key={`tcol-${l}-${i}`} position={[x, y, z]} castShadow material={mats.bronzeArr[1]}>
              <boxGeometry args={[0.3, FLOOR_H - 0.3, 0.3]} />
            </mesh>
          ));
        })}
      </group>

      {/* stage 2 — slabs */}
      <group {...stageProps(2)}>
        {Array.from({ length: PODIUM_LEVELS + 1 }).map((_, i) => (
          <mesh key={`pslab-${i}`} position={[0, BASE_Y + i * FLOOR_H, 0]} castShadow receiveShadow material={mats.concreteArr[2]}>
            <boxGeometry args={[PODIUM_W, 0.3, PODIUM_W]} />
          </mesh>
        ))}
        {Array.from({ length: TOWER_LEVELS + 1 }).map((_, i) => (
          <mesh
            key={`tslab-${i}`}
            position={[0, BASE_Y + (PODIUM_LEVELS + i) * FLOOR_H, 0]}
            castShadow
            receiveShadow
            material={mats.concreteArr[2]}
          >
            <boxGeometry args={[TOWER_W + 0.55, 0.32, TOWER_W + 0.55]} />
          </mesh>
        ))}
      </group>

      {/* stage 3 — envelope (custom shader glass) */}
      <group {...stageProps(3)}>
        {Array.from({ length: PODIUM_LEVELS }).map((_, l) => {
          const y = BASE_Y + l * FLOOR_H + FLOOR_H / 2;
          return (
            <mesh key={`pgl-${l}`} position={[0, y, 0]}>
              <boxGeometry args={[PODIUM_W - 0.35, FLOOR_H - 0.34, PODIUM_W - 0.35]} />
              <shaderMaterial
                vertexShader={glass.vertexShader}
                fragmentShader={glass.fragmentShader}
                uniforms={glass.uniforms}
                transparent
                depthWrite={false}
                side={THREE.DoubleSide}
                toneMapped={false}
              />
            </mesh>
          );
        })}
        {Array.from({ length: TOWER_LEVELS }).map((_, l) => {
          const y = BASE_Y + (PODIUM_LEVELS + l) * FLOOR_H + FLOOR_H / 2;
          return (
            <mesh key={`tgl-${l}`} position={[0, y, 0]}>
              <boxGeometry args={[TOWER_W - 0.1, FLOOR_H - 0.36, TOWER_W - 0.1]} />
              <shaderMaterial
                vertexShader={glass.vertexShader}
                fragmentShader={glass.fragmentShader}
                uniforms={glass.uniforms}
                transparent
                depthWrite={false}
                side={THREE.DoubleSide}
                toneMapped={false}
              />
            </mesh>
          );
        })}
      </group>

      {/* stage 4 — crown */}
      <group {...stageProps(4)}>
        <mesh
          position={[0.75, BASE_Y + (PODIUM_LEVELS + TOWER_LEVELS) * FLOOR_H + 0.85, 0]}
          castShadow
          material={mats.concreteArr[4]}
        >
          <boxGeometry args={[TOWER_W + 2.6, 1.15, TOWER_W + 1.1]} />
        </mesh>
        <mesh
          position={[0.75, BASE_Y + (PODIUM_LEVELS + TOWER_LEVELS) * FLOOR_H + 1.75, 0]}
          castShadow
          material={mats.bronzeArr[4]}
        >
          <boxGeometry args={[TOWER_W + 2.85, 0.14, TOWER_W + 1.35]} />
        </mesh>
        {[-1, 1].map((s) => (
          <mesh
            key={`fin-${s}`}
            position={[0.75 + s * (TOWER_W / 2 + 1.1), BASE_Y + (PODIUM_LEVELS + TOWER_LEVELS) * FLOOR_H + 1.3, 0]}
            material={mats.bronzeArr[4]}
          >
            <boxGeometry args={[0.1, 0.95, TOWER_W + 1.2]} />
          </mesh>
        ))}
      </group>

      <PointerLight />
      <ambientLight intensity={dark ? 0.5 : 1.1} />
      <directionalLight
        position={[9, 14, 7]}
        intensity={dark ? 1.5 : 2.3}
        color={dark ? "#e8dcc8" : "#fff6e8"}
      />
      <directionalLight position={[-8, 5, -6]} intensity={dark ? 0.5 : 0.75} color="#9fb6c4" />
    </group>
  );
}

function Ground() {
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uBronze: { value: new THREE.Color("#9a7442") },
      uBase: { value: new THREE.Color("#141414") },
    }),
    [],
  );
  useFrame((_, delta) => {
    uniforms.uTime.value += Math.min(delta, 1 / 30);
  });
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4.35, 0]}>
      <circleGeometry args={[15, 72]} />
      <shaderMaterial
        vertexShader={groundVertex}
        fragmentShader={groundFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

function Rig({ spin, zoom }: { spin: boolean; zoom: number }) {
  const reduce = useReducedMotion();
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null);
  const { camera } = useThree();
  const dir = useRef(new THREE.Vector3());
  const [coarse, setCoarse] = useState(false);

  // On touch-first devices we hand the gesture back to the page so Lenis
  // scrolling stays smooth; the model continues to auto-orbit instead.
  useEffect(() => {
    const mq = window.matchMedia("(hover: none) and (pointer: coarse)");
    const on = () => setCoarse(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useFrame((_, delta) => {
    const c = controls.current;
    if (!c) return;
    // Damped dolly toward the requested framing. Wheel zoom stays disabled so
    // page scrolling is never intercepted by the canvas.
    dir.current.copy(camera.position).sub(c.target);
    const r = dir.current.length();
    const next = THREE.MathUtils.damp(r, 19 / zoom, 4.2, Math.min(delta, 1 / 30));
    dir.current.setLength(next);
    camera.position.copy(c.target).add(dir.current);
  });

  return (
    <OrbitControls
      ref={controls}
      enabled={!coarse}
      enablePan={false}
      enableZoom={false}
      autoRotate={spin && !reduce}
      autoRotateSpeed={0.55}
      minPolarAngle={0.35}
      maxPolarAngle={Math.PI / 2.05}
      dampingFactor={0.055}
      rotateSpeed={0.72}
      makeDefault
    />
  );
}

export function TowerModelCanvas({
  active,
  explode,
  dark,
  zoom = 1,
}: {
  active: number;
  explode: number;
  dark: boolean;
  zoom?: number;
}) {
  return (
    <Scene
      camera={{ position: [13, 10, 16], fov: 38 }}
      dpr={[1, 1.75]}
      fallback={
        <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_55%,rgb(var(--bronze)/0.18),transparent_62%)]">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-[rgb(var(--ink)/0.4)]">
            3D model requires WebGL
          </p>
        </div>
      }
    >
      <TowerModel active={active} explode={explode} dark={dark} spin />
      <Ground />
      <ContactShadows
        position={[0, -4.3, 0]}
        opacity={dark ? 0.55 : 0.4}
        scale={34}
        blur={2.8}
        far={9}
        resolution={512}
        color={dark ? "#000000" : "#4a463d"}
      />
      <Rig spin={zoom > 0} zoom={zoom} />
    </Scene>
  );
}
