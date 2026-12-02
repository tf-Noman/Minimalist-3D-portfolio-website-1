import {
  Component,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { cn } from "@/utils/cn";

const PAPER = "#f4f1ea";
const INK = "#1a1917";
const LINE = "#a8a295";
const LINE_SOFT = "#c4beb0";
const ACCENT = "#e4572e";
/* Slightly deeper than the accent: seen through the shell it lands on brand vermilion. */
const CORE = "#d94b14";
const RADIUS = 1.4;

type Pointer = { x: number; y: number };
type Drag = { active: boolean; x: number; y: number; vx: number; vy: number };
type Rot = { x: number; y: number };

function supportsWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

class Boundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/* Keeps the whole composition framed on narrow (portrait) canvases. */
function CameraRig() {
  const camera = useThree((s) => s.camera);
  const width = useThree((s) => s.size.width);
  const height = useThree((s) => s.size.height);

  useEffect(() => {
    const aspect = width / Math.max(1, height);
    const z = aspect >= 1 ? 7 : 7 / Math.max(0.62, aspect);
    camera.position.set(0, 0.15, z);
    camera.lookAt(0, 0, 0);
  }, [camera, width, height]);

  return null;
}

/* Soft contact shadow drawn with a radial gradient — no render passes, and it
   breathes with the floating gem. The gradient reaches zero well inside the
   plane so its edges can never show. */
function SoftShadow({ target }: { target: RefObject<THREE.Group | null> }) {
  const mesh = useRef<THREE.Mesh>(null);

  const texture = useMemo(() => {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const half = size / 2;
      const g = ctx.createRadialGradient(half, half, 0, half, half, half);
      g.addColorStop(0, "rgba(43, 36, 31, 1)");
      g.addColorStop(0.2, "rgba(43, 36, 31, 0.66)");
      g.addColorStop(0.42, "rgba(43, 36, 31, 0.32)");
      g.addColorStop(0.62, "rgba(43, 36, 31, 0.12)");
      g.addColorStop(0.78, "rgba(43, 36, 31, 0.035)");
      g.addColorStop(0.88, "rgba(43, 36, 31, 0)");
      g.addColorStop(1, "rgba(43, 36, 31, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);
    }
    return new THREE.CanvasTexture(canvas);
  }, []);

  useEffect(() => () => texture.dispose(), [texture]);

  useFrame(() => {
    const m = mesh.current;
    if (!m) return;
    const floatY = target.current?.parent?.position.y ?? 0;
    const s = 1 - floatY * 0.9;
    m.scale.set(s, s, 1);
    (m.material as THREE.MeshBasicMaterial).opacity = 0.5 - floatY * 0.8;
  });

  return (
    <mesh ref={mesh} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.98, 0]}>
      <planeGeometry args={[4.4, 4.4]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} opacity={0.5} toneMapped={false} />
    </mesh>
  );
}

type GemProps = {
  drag: RefObject<Drag>;
  rot: RefObject<Rot>;
  pointer: RefObject<Pointer>;
  reduced: boolean;
};

function Gem({ drag, rot, pointer, reduced }: GemProps) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Group>(null);
  const ringB = useRef<THREE.Group>(null);
  const tilt = useRef<Pointer>({ x: 0, y: 0 });

  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(RADIUS, 1), 1), []);
  useEffect(() => () => edges.dispose(), [edges]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const d = drag.current;
    const r = rot.current;

    if (!d.active) {
      // inertia + gentle idle spin
      r.y += d.vy;
      r.x += d.vx;
      d.vx *= 0.93;
      d.vy *= 0.93;
      if (!reduced) r.y += dt * 0.22;
    }
    r.x = THREE.MathUtils.clamp(r.x, -0.9, 0.9);

    const k = reduced ? 0 : 1;
    const t = tilt.current;
    t.x = THREE.MathUtils.damp(t.x, -pointer.current.y * 0.2 * k, 3, dt);
    t.y = THREE.MathUtils.damp(t.y, pointer.current.x * 0.3 * k, 3, dt);

    if (group.current) {
      group.current.rotation.x = r.x + t.x;
      group.current.rotation.y = r.y + t.y;
    }
    if (core.current && !reduced) {
      core.current.rotation.x += dt * 0.35;
      core.current.rotation.y += dt * 0.5;
    }
    if (ringA.current && !reduced) ringA.current.rotation.z += dt * 0.12;
    if (ringB.current && !reduced) ringB.current.rotation.z -= dt * 0.08;
  });

  return (
    <>
      <Float speed={1.3} rotationIntensity={0.3} floatIntensity={1.2}>
        <group ref={group}>
          {/* glass shell */}
          <mesh>
            <icosahedronGeometry args={[RADIUS, 1]} />
            <meshPhysicalMaterial
              color="#ffffff"
              transmission={1}
              thickness={0.8}
              roughness={0.03}
              ior={1.45}
              flatShading
              envMapIntensity={0.75}
            />
          </mesh>

          {/* fine facet lines so the shell reads against the paper */}
          <lineSegments geometry={edges} scale={1.004}>
            <lineBasicMaterial color={INK} transparent opacity={0.2} depthWrite={false} toneMapped={false} />
          </lineSegments>

          {/* secure core */}
          <mesh ref={core}>
            <torusKnotGeometry args={[0.46, 0.15, 220, 32]} />
            <meshStandardMaterial color={CORE} roughness={0.5} metalness={0.05} envMapIntensity={0.12} />
          </mesh>

          {/* orbit rings with beads (opaque, so they refract through the glass) */}
          <group ref={ringA} rotation={[Math.PI / 2.15, 0.35, 0]}>
            <mesh>
              <torusGeometry args={[2.05, 0.009, 8, 220]} />
              <meshBasicMaterial color={LINE} toneMapped={false} />
            </mesh>
            <mesh position={[2.05, 0, 0]}>
              <sphereGeometry args={[0.06, 24, 24]} />
              <meshStandardMaterial color={ACCENT} roughness={0.5} envMapIntensity={0.12} />
            </mesh>
          </group>

          <group ref={ringB} rotation={[Math.PI / 1.75, -0.55, 0.4]}>
            <mesh>
              <torusGeometry args={[2.3, 0.008, 8, 220]} />
              <meshBasicMaterial color={LINE_SOFT} toneMapped={false} />
            </mesh>
            <mesh position={[2.3, 0, 0]}>
              <sphereGeometry args={[0.045, 24, 24]} />
              <meshStandardMaterial color={INK} roughness={0.5} envMapIntensity={0.12} />
            </mesh>
          </group>
        </group>
      </Float>

      <SoftShadow target={group} />
    </>
  );
}

function StaticFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <svg viewBox="0 0 400 400" className="h-[72%] w-[72%]" aria-hidden="true">
        <defs>
          <radialGradient id="ns-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2b241f" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#2b241f" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#2b241f" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="200" cy="336" rx="130" ry="22" fill="url(#ns-shadow)" />
        <polygon points="200,70 320,150 290,300 110,300 80,150" fill="#ffffff" stroke="#1a1917" strokeWidth="1.5" />
        <polygon points="200,70 320,150 200,200" fill="#ebe7dd" stroke="#1a1917" strokeWidth="1" />
        <polygon points="80,150 200,70 200,200" fill="#f4f1ea" stroke="#1a1917" strokeWidth="1" />
        <polygon points="110,300 200,200 290,300" fill="#e3ded2" stroke="#1a1917" strokeWidth="1" />
        <circle cx="200" cy="212" r="36" fill="#e4572e" />
        <ellipse cx="200" cy="212" rx="120" ry="34" fill="none" stroke="#a8a295" strokeWidth="1" transform="rotate(-18 200 212)" />
        <circle cx="316" cy="180" r="5" fill="#e4572e" />
      </svg>
    </div>
  );
}

export function Scene3D() {
  const [webgl] = useState(() => supportsWebGL());
  const [reduced] = useState(
    () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
  const [visible, setVisible] = useState(true);

  const drag = useRef<Drag>({ active: false, x: 0, y: 0, vx: 0, vy: 0 });
  const rot = useRef<Rot>({ x: 0.25, y: -0.55 });
  const pointer = useRef<Pointer>({ x: 0, y: 0 });
  const wrapRef = useRef<HTMLDivElement>(null);

  // window-level pointer position for a subtle parallax tilt
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // pause rendering while the hero is off-screen
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.02 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const d = drag.current;
    d.active = true;
    d.x = e.clientX;
    d.y = e.clientY;
    d.vx = 0;
    d.vy = 0;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    const r = rot.current;
    r.y += dx * 0.006;
    r.x += dy * 0.004;
    d.vy = dx * 0.006;
    d.vx = dy * 0.004;
    d.x = e.clientX;
    d.y = e.clientY;
  };

  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    drag.current.active = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="relative select-none">
      <div
        ref={wrapRef}
        role="img"
        aria-label="Interactive 3D object: a vermilion core inside a faceted glass shell. Drag to rotate."
        className={cn(
          "relative h-[340px] cursor-grab active:cursor-grabbing sm:h-[440px] lg:h-[600px]",
          webgl && "scene-canvas"
        )}
        style={{ touchAction: "pan-y" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {webgl ? (
          <Boundary fallback={<StaticFallback />}>
            <Canvas
              flat
              dpr={[1, 2]}
              frameloop={visible ? "always" : "demand"}
              camera={{ fov: 38, position: [0, 0.15, 7], near: 0.1, far: 60 }}
              gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
            >
              <color attach="background" args={[PAPER]} />
              <CameraRig />
              <ambientLight intensity={0.9} />
              <directionalLight position={[4, 6, 5]} intensity={1.5} />
              <directionalLight position={[-5, -2, -4]} intensity={0.4} color="#ffe6d2" />
              <Gem drag={drag} rot={rot} pointer={pointer} reduced={reduced} />
              {/* paper-toned studio built in-scene: no external HDR files needed */}
              <Environment resolution={256} frames={1}>
                <mesh scale={30}>
                  <sphereGeometry args={[1, 32, 16]} />
                  <meshBasicMaterial color="#e6dfd1" side={THREE.BackSide} />
                </mesh>
                <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 6, -4]} scale={[10, 6, 1]} />
                <Lightformer
                  form="rect"
                  intensity={2}
                  color="#ffffff"
                  position={[-7, 3, 4]}
                  rotation={[0, Math.PI / 2, 0]}
                  scale={[8, 4, 1]}
                />
                <Lightformer
                  form="rect"
                  intensity={1.2}
                  color="#fff6ec"
                  position={[7, 0, 3]}
                  rotation={[0, -Math.PI / 2, 0]}
                  scale={[8, 4, 1]}
                />
                <Lightformer
                  form="ring"
                  intensity={1.2}
                  color={ACCENT}
                  position={[0, -6, 3]}
                  rotation={[Math.PI / 2, 0, 0]}
                  scale={5}
                />
              </Environment>
            </Canvas>
          </Boundary>
        ) : (
          <StaticFallback />
        )}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-2 flex items-center justify-between gap-4 px-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">
        <span className="hidden sm:inline">Fig. 01 — transparent shell, secure core</span>
        <span>Drag to rotate</span>
      </div>
    </div>
  );
}
