"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerspectiveCamera, Environment } from "@react-three/drei";
import * as THREE from "three";

function Mountain({ position, scale, color, opacity = 0.5 }: { position: [number, number, number], scale: [number, number, number], color: string, opacity?: number }) {
  const mesh = useRef<THREE.Mesh>(null);
  
  // Create a low-poly mountain shape
  useMemo(() => {
    return new THREE.ConeGeometry(1, 1, 4); // Square base cone for low-poly feel
  }, []);

  return (
    <mesh position={position} scale={scale} ref={mesh}>
      <coneGeometry args={[1, 1, 4]} />
      <meshStandardMaterial 
        color={color} 
        flatShading 
        transparent 
        opacity={opacity}
        roughness={0.8}
        metalness={0.1}
      />
    </mesh>
  );
}

function AlpsScene() {
  const { mouse } = useThree();
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      // Subtle parallax based on mouse
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouse.x * 0.05, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mouse.y * 0.02, 0.05);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Background Layers */}
      <Mountain position={[-4, -1, -10]} scale={[8, 12, 4]} color="#1B263B" opacity={0.3} />
      <Mountain position={[4, -1, -12]} scale={[10, 15, 5]} color="#0D1B2A" opacity={0.2} />
      
      {/* Midground Layers */}
      <Mountain position={[-2, -2, -6]} scale={[6, 8, 3]} color="#1B263B" opacity={0.6} />
      <Mountain position={[3, -2, -7]} scale={[7, 9, 3]} color="#1B263B" opacity={0.5} />
      
      {/* Foreground Layers */}
      <Mountain position={[0, -3, -4]} scale={[5, 6, 2]} color="#C9A86A" opacity={0.1} />
      
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#D9BC87" />
    </group>
  );
}

export default function AlpsBackground() {
  return (
    <div className="fixed inset-0 -z-10 bg-cream">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <AlpsScene />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
