import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uAspect;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 3; i++) {
      v += amp * noise(p);
      p = rot * p * 2.03;
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    uv.x *= uAspect;
    float t = uTime * 0.05;

    vec2 p1 = uv * 2.2 + vec2(t, t * 0.6);
    vec2 p2 = uv * 3.4 - vec2(t * 0.7, t * 0.4);

    float n1 = fbm(p1);
    float n2 = fbm(p2);
    float flow = fbm(uv * 1.8 + vec2(n1, n2) * 0.6 + t * 0.8);

    float l = 0.02 + n1 * 0.06 + n2 * 0.05 + flow * 0.12;

    vec2 q = vUv - 0.5;
    float r = length(q);
    float edge = smoothstep(0.72, 0.35, r) * 0.35;

    float g = l + edge * (0.12 + n1 * 0.4);
    float sweep = smoothstep(0.55, 0.8, flow) * smoothstep(0.8, 0.55, flow) * 0.18;

    vec3 col = vec3(g + sweep);
    gl_FragColor = vec4(col, 1.0);
  }
`;

function usePrefersReducedMotion() {
  return useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  })[0];
}

function LiquidPlane() {
  const meshRef = useRef(null);
  const lastTime = useRef(0);
  const reduced = usePrefersReducedMotion();
  const { viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAspect: { value: 1 },
    }),
    []
  );

  useEffect(() => {
    if (!meshRef.current) return;
    meshRef.current.scale.x = viewport.width;
    meshRef.current.scale.y = viewport.height;
    uniforms.uAspect.value = viewport.width / viewport.height;
  }, [viewport.width, viewport.height, uniforms]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const now = clock.getElapsedTime();
    const delta = Math.min(now - lastTime.current, 0.1) * (reduced ? 0.02 : 1);
    lastTime.current = now;
    uniforms.uTime.value += delta;
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[1, 1, 48, 48]} />
      <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} />
    </mesh>
  );
}

const glassMaterial = {
  color: "#e8e8e8",
  roughness: 0.25,
  metalness: 0.1,
  clearcoat: 1,
  clearcoatRoughness: 0.2,
};

function Leaf({ position, rotation, scale }) {
  return (
    <mesh position={position} rotation={rotation} scale={scale}>
      <sphereGeometry args={[0.16, 24, 16]} />
      <meshPhysicalMaterial {...glassMaterial} />
    </mesh>
  );
}

function Petal({ angle, radius, tilt }) {
  return (
    <mesh position={[Math.cos(angle) * radius, 0.05, Math.sin(angle) * radius]} rotation={[0, -angle, tilt]}>
      <sphereGeometry args={[0.18, 24, 16]} />
      <meshPhysicalMaterial {...glassMaterial} />
    </mesh>
  );
}

function BloomPlant({ scale = 1, spinSpeed = 0.15 }) {
  const groupRef = useRef(null);
  const lastTime = useRef(0);
  const reduced = usePrefersReducedMotion();

  const stemCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, -0.5, 0),
        new THREE.Vector3(0.08, -0.1, 0.05),
        new THREE.Vector3(-0.06, 0.35, -0.05),
        new THREE.Vector3(0.04, 0.85, 0.03),
      ]),
    []
  );

  const stemGeometry = useMemo(
    () => new THREE.TubeGeometry(stemCurve, 48, 0.035, 12, false),
    [stemCurve]
  );

  const petals = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => ({
        angle: (i / 7) * Math.PI * 2,
        radius: 0.22 + (i % 3) * 0.03,
        tilt: -0.35 + (i % 2) * 0.3,
      })),
    []
  );

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const now = clock.getElapsedTime();
    const delta = Math.min(now - lastTime.current, 0.1) * (reduced ? 0.05 : 1);
    lastTime.current = now;
    groupRef.current.rotation.y += delta * spinSpeed;
    groupRef.current.position.y = Math.sin(now * 0.8) * 0.03 * (reduced ? 0 : 1);
  });

  return (
    <group ref={groupRef} scale={scale}>
      <mesh position={[0, -0.75, 0]} castShadow>
        <cylinderGeometry args={[0.42, 0.55, 0.6, 40]} />
        <meshPhysicalMaterial {...glassMaterial} />
      </mesh>
      <mesh geometry={stemGeometry}>
        <meshPhysicalMaterial {...glassMaterial} />
      </mesh>
      <Leaf position={[0.18, -0.15, 0.02]} rotation={[0.4, 0.6, 1.1]} scale={[1, 0.4, 0.4]} />
      <Leaf position={[-0.15, 0.25, -0.04]} rotation={[0.4, -0.8, -1.2]} scale={[1, 0.4, 0.4]} />
      <Leaf position={[0.12, 0.6, 0.05]} rotation={[0.3, 0.5, 0.9]} scale={[0.8, 0.35, 0.35]} />
      <group position={[0.04, 0.92, 0.03]}>
        {petals.map((petal, i) => (
          <Petal key={i} angle={petal.angle} radius={petal.radius} tilt={petal.tilt} />
        ))}
        <mesh>
          <sphereGeometry args={[0.1, 24, 16]} />
          <meshPhysicalMaterial {...glassMaterial} />
        </mesh>
      </group>
    </group>
  );
}

function HeroScene() {
  return (
    <>
      <LiquidPlane />
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 5]} intensity={1.1} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={0.5} color="#ffffff" />
      <group position={[1.6, -0.2, 0]}>
        <BloomPlant scale={0.55} spinSpeed={0.06} />
      </group>
    </>
  );
}

function FeatureScene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 6, 5]} intensity={1.3} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={0.6} color="#ffffff" />
      <group position={[0, -0.4, 0]}>
        <BloomPlant scale={1.15} spinSpeed={0.2} />
      </group>
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 1.6}
        autoRotate
        autoRotateSpeed={0.8}
      />
    </>
  );
}

function createCanvas(props) {
  const { children, className, style, frameloop = "always", antialias = true, innerRef, ...rest } = props;
  return (
    <div ref={innerRef} className={className} style={style} aria-hidden="true">
      <Canvas
        dpr={[1, 1.25]}
        frameloop={frameloop}
        gl={{ antialias, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 4], fov: 45, near: 0.1, far: 100 }}
        {...rest}
      >
        {children}
      </Canvas>
    </div>
  );
}

function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0].isIntersecting),
      { rootMargin: "200px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, inView];
}

export default function HeroShader({ className, style }) {
  return createCanvas({
    className,
    style,
    antialias: false,
    children: <HeroScene />,
  });
}

export function PlantCanvas({ className, style }) {
  const [ref, inView] = useInView();
  return createCanvas({
    className,
    style,
    frameloop: inView ? "always" : "demand",
    children: <FeatureScene />,
    innerRef: ref,
  });
}
