"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Environment,
  Lightformer,
  Icosahedron,
  Stars,
  Instance,
  Instances
} from "@react-three/drei";
import { useRef, useEffect, useState, useMemo } from "react";
import * as THREE from "three";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mql.matches);
    onChange();
    if (mql.addEventListener) mql.addEventListener("change", onChange);
    else mql.addListener(onChange);
    return () => {
      if (mql.removeEventListener) mql.removeEventListener("change", onChange);
      else mql.removeListener(onChange);
    };
  }, []);

  return reduced;
}

function clamp01(v: number) {
  return Math.min(1, Math.max(0, v));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function NetworkGlobe({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  
  const scrollRef = useRef(0);
  const scrollTRef = useRef(0);
  const tintRef = useRef(new THREE.Color("#60a5fa"));

  // Refs for each shape group to control independently
  const heroShapeRef = useRef<THREE.Group>(null);
  const aboutShapeRef = useRef<THREE.Group>(null);
  const projectShapeRef = useRef<THREE.Group>(null);
  const contactShapeRef = useRef<THREE.Group>(null);

  // Material refs to update color
  const matsRef = useRef<THREE.MeshStandardMaterial[]>([]);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        scrollRef.current = window.scrollY || 0;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useFrame((state) => {
    const g = groupRef.current;
    if (!g) return;

    const { pointer } = state;
    const h = typeof window !== "undefined" ? window.innerHeight : 900;
    const totalHeight = h * 3.5;
    
    const tTarget = clamp01(scrollRef.current / totalHeight);
    scrollTRef.current = THREE.MathUtils.lerp(scrollTRef.current, tTarget, 0.05);
    const t = scrollTRef.current;

    // Phases (0..1)
    const heroPhase = 1 - smoothstep(0.0, 0.2, t);
    const aboutPhase = smoothstep(0.1, 0.25, t) * (1 - smoothstep(0.4, 0.55, t));
    const projectPhase = smoothstep(0.45, 0.6, t) * (1 - smoothstep(0.75, 0.85, t));
    const contactPhase = smoothstep(0.8, 0.9, t);

    // 1. Position Parallax (Boosted for dramatic effect)
    const targetX = (aboutPhase * 3.5) + (projectPhase * -3.5); 
    const targetY = (aboutPhase * 1.5) + (projectPhase * -1.5) + (contactPhase * 1.0);
    const targetZ = (aboutPhase * -2.5) + (projectPhase * 1.5) + (contactPhase * 3.0);

    g.position.x = THREE.MathUtils.lerp(g.position.x, targetX, 0.05);
    g.position.y = THREE.MathUtils.lerp(g.position.y, targetY, 0.05);
    g.position.z = THREE.MathUtils.lerp(g.position.z, targetZ, 0.05);

    // 2. Rotation (More responsive)
    const mouseRotX = THREE.MathUtils.clamp(pointer.y * 0.8, -0.8, 0.8);
    const mouseRotY = THREE.MathUtils.clamp(pointer.x * 0.8, -0.8, 0.8);
    
    const autoRot = state.clock.getElapsedTime() * 0.15;

    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, mouseRotX + t * 3.0, 0.1); 
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, mouseRotY + autoRot, 0.1);

    // 3. Shape Morphing (Scale & Visibility)
    // Helper to animate scale based on phase
    const updateShape = (ref: React.RefObject<THREE.Group>, phase: number) => {
        if (ref.current) {
            const s = THREE.MathUtils.lerp(ref.current.scale.x, phase > 0.01 ? 1 : 0, 0.1);
            ref.current.scale.setScalar(s);
            ref.current.visible = s > 0.01;
            // Rotate shapes individually for dynamic effect
            ref.current.rotation.y += 0.003;
            ref.current.rotation.z += 0.002;
        }
    };

    updateShape(heroShapeRef, heroPhase);
    updateShape(aboutShapeRef, aboutPhase);
    updateShape(projectShapeRef, projectPhase);
    updateShape(contactShapeRef, contactPhase);

    // 4. Color Transition
    const heroColor = new THREE.Color("#60a5fa"); // Blue
    const aboutColor = new THREE.Color("#c084fc"); // Purple
    const projColor = new THREE.Color("#2dd4bf");  // Teal
    const contactColor = new THREE.Color("#f472b6"); // Pink

    const targetTint = heroColor.clone();
    if (aboutPhase > 0) targetTint.lerp(aboutColor, aboutPhase);
    if (projectPhase > 0) targetTint.lerp(projColor, projectPhase);
    if (contactPhase > 0) targetTint.lerp(contactColor, contactPhase);

    tintRef.current.lerp(targetTint, 0.08);

    matsRef.current.forEach(mat => {
        if (mat) {
            mat.color = tintRef.current;
            mat.emissive = tintRef.current;
        }
    });
  });

  const commonMatProps = {
    wireframe: true,
    transparent: true,
    opacity: 0.3,
    roughness: 0.1,
    metalness: 0.9,
    emissiveIntensity: 0.5
  };

  return (
    <Float
      speed={reducedMotion ? 0.5 : 1.5}
      rotationIntensity={reducedMotion ? 0.2 : 0.5}
      floatIntensity={reducedMotion ? 0.2 : 0.5}
    >
      <group ref={groupRef} scale={1.8}>
        
        {/* Hero: TorusKnot (Complex/Creative) - Was About */}
        <group ref={heroShapeRef}>
             <mesh>
                <torusKnotGeometry args={[1.3, 0.4, 120, 20]} />
                <meshStandardMaterial ref={el => { if(el) matsRef.current[0] = el }} {...commonMatProps} />
             </mesh>
        </group>

        {/* About: Icosahedron (Network) - Was Hero */}
        <group ref={aboutShapeRef} scale={0}>
            <Icosahedron args={[2.2, 1]}>
                <meshStandardMaterial ref={el => { if(el) matsRef.current[1] = el }} {...commonMatProps} />
            </Icosahedron>
            <Instances range={20}>
                <sphereGeometry args={[0.04, 16, 16]} />
                <meshStandardMaterial color="#334155" roughness={0.1} metalness={0.9} emissive="#1e293b" emissiveIntensity={0.5} />
                <Instance position={[2, 0, 0]} />
            </Instances>
        </group>

        {/* Projects: Octahedron (Gem/Result) - Was Contact */}
        <group ref={projectShapeRef} scale={0}>
             <mesh>
                <octahedronGeometry args={[2.5, 0]} />
                <meshStandardMaterial ref={el => { if(el) matsRef.current[2] = el }} {...commonMatProps} />
             </mesh>
        </group>

        {/* Contact: Box (Stable/Build) - Was Projects */}
        <group ref={contactShapeRef} scale={0}>
             <mesh>
                <boxGeometry args={[3, 3, 3, 4, 4, 4]} />
                <meshStandardMaterial ref={el => { if(el) matsRef.current[3] = el }} {...commonMatProps} />
             </mesh>
        </group>

      </group>
    </Float>
  );
}

export default function LiquidOrb() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div className="fixed inset-0 -z-10 h-screen w-full pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-950/20 via-background/5 to-background" />

      <Canvas
        eventSource={typeof document !== 'undefined' ? document.body : undefined}
        eventPrefix="client"
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
      >
        <NetworkGlobe reducedMotion={reducedMotion} />
        
        {/* Background Particles */}
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />

        <Environment resolution={256} blur={0.8}>
           <Lightformer form="circle" intensity={4} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={10} />
           <Lightformer form="ring" intensity={3.2} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={10} />
        </Environment>
        
        <ambientLight intensity={1} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#4f46e5" />
      </Canvas>
    </div>
  );
}