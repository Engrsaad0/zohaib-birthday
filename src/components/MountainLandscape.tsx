import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { IMAGES } from '../assets';

const MountainLandscape = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useTexture(IMAGES.bg);
  // Ensure the texture covers well
  texture.colorSpace = THREE.SRGBColorSpace;

  useFrame((state) => {
    if (meshRef.current) {
      // Parallax effect based on pointer
      const targetX = (state.pointer.x * 0.5);
      const targetY = (state.pointer.y * 0.5);

      meshRef.current.position.x += (targetX - meshRef.current.position.x) * 0.05;
      meshRef.current.position.y += (targetY - meshRef.current.position.y) * 0.05;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -20]} scale={[45, 25, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={texture} transparent opacity={0.65} />
    </mesh>
  );
};

export default MountainLandscape;
