"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MeshDistortMaterial, Float, Environment, ContactShadows } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function ReactiveShape() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<any>(null);
  const { viewport, mouse } = useThree();
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // 1. Mouse Tracking (Smooth LookAt)
    // Convert normalized mouse coordinates (-1 to 1) to world coordinates
    const x = (mouse.x * viewport.width) / 2;
    const y = (mouse.y * viewport.height) / 2;

    // Smoothly interpolate position for "magnetic" feel
    // If hovered, pull closer to camera/mouse
    const targetZ = hovered ? 0.5 : 0;
    
    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, x * 0.2, 0.1);
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, y * 0.2, 0.1);
    meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, targetZ, 0.1);

    // Rotation based on movement speed (adds dynamic feel)
    meshRef.current.rotation.x += delta * 0.2;
    meshRef.current.rotation.y += delta * 0.25;

    // 2. Material Reaction (Distortion intensity changes on hover/movement)
    if (materialRef.current) {
        materialRef.current.distort = THREE.MathUtils.lerp(
            materialRef.current.distort,
            hovered ? 0.6 : 0.3,
            0.05
        );
        materialRef.current.speed = THREE.MathUtils.lerp(
            materialRef.current.speed,
            hovered ? 4 : 1.5,
            0.05
        );
    }
  });

  return (
    <Float
      speed={1.5} 
      rotationIntensity={1} 
      floatIntensity={1}
    >
      <mesh
        ref={meshRef}
        onPointerOver={() => {
            document.body.style.cursor = 'pointer';
            setHovered(true);
        }}
        onPointerOut={() => {
            document.body.style.cursor = 'auto';
            setHovered(false);
        }}
        scale={2.2}
      >
        <icosahedronGeometry args={[1, 16]} />
        <MeshDistortMaterial
          ref={materialRef}
          color={hovered ? "#4a9eff" : "#1a2542"}
          envMapIntensity={1}
          clearcoat={1}
          clearcoatRoughness={0.1}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
}

function SceneLights() {
    const lightRef = useRef<THREE.PointLight>(null);
    const { mouse, viewport } = useThree();

    useFrame(() => {
        if (!lightRef.current) return;
        // Light follows mouse for "Flashlight" effect
        const x = (mouse.x * viewport.width) / 2;
        const y = (mouse.y * viewport.height) / 2;
        lightRef.current.position.x = THREE.MathUtils.lerp(lightRef.current.position.x, x, 0.1);
        lightRef.current.position.y = THREE.MathUtils.lerp(lightRef.current.position.y, y, 0.1);
    });

    return (
        <>
            <ambientLight intensity={0.5} />
            <pointLight ref={lightRef} position={[0, 0, 5]} intensity={50} color="#4a9eff" distance={10} decay={2} />
            <directionalLight position={[-5, 5, 5]} intensity={2} color="#ffffff" />
        </>
    );
}

export default function InteractiveScene() {
  const [dpr, setDpr] = useState(1);
  
  useEffect(() => {
    // Performance optimization for mobile
    setDpr(Math.min(window.devicePixelRatio, 2));
  }, []);

  return (
    <div className="absolute inset-0 -z-10 bg-background/50">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={dpr}
        gl={{ antialias: false, powerPreference: "high-performance" }} // Trade-off: Disable AA for fps on complex shaders
      >
        <SceneLights />
        <ReactiveShape />
        <Environment preset="city" />
        <ContactShadows position={[0, -3, 0]} opacity={0.4} scale={20} blur={2.5} far={4} />
      </Canvas>
    </div>
  );
}
