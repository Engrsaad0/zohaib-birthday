import React, { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScroll, Text, Image as DreiImage, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { GALLERY_IMAGES } from '../assets';

const GalleryFrame = () => {
  const groupRef = useRef<THREE.Group>(null);
  const dialRef = useRef<THREE.Mesh>(null);
  const scroll = useScroll();
  const [activeIdx, setActiveIdx] = useState(0);

  // We could pre-load textures or just use DreiImage which handles it. We'll use DreiImage.
  useFrame((state, delta) => {
    // scroll.offset goes from 0 to 1 based on scroll position within ScrollControls
    const offset = scroll.offset;
    
    if (groupRef.current) {
      // Entry animation: start below screen and move up
      // Scroll offset 0 -> 0.1 brings it to center
      if (offset < 0.1) {
        groupRef.current.position.y = -10 + (offset / 0.1) * 10;
        groupRef.current.rotation.x = THREE.MathUtils.degToRad(-20 * (1 - offset / 0.1));
      } else if (offset > 0.9) {
        // Exit animation
        const exitOffset = (offset - 0.9) / 0.1;
        groupRef.current.position.y = exitOffset * 10;
        groupRef.current.rotation.x = THREE.MathUtils.degToRad(20 * exitOffset);
      } else {
        groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, 0, 0.1);
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, 0, 0.1);
      }

      // Slight floating motion
      groupRef.current.position.y += Math.sin(state.clock.elapsedTime) * 0.002;
    }

    if (dialRef.current) {
      // Rotate dial based on scroll. Let's make it spin lots.
      dialRef.current.rotation.x = offset * Math.PI * 10;
    }

    // Determine active image index
    // The active scroll area for images is roughly 0.2 to 0.8 (0.6 space)
    // Divide 0.6 by number of images
    const activeSpace = 0.6;
    const progress = Math.max(0, Math.min(1, (offset - 0.2) / activeSpace));
    const index = Math.min(
      GALLERY_IMAGES.length - 1,
      Math.floor(progress * GALLERY_IMAGES.length)
    );
    
    if (index !== activeIdx) {
      setActiveIdx(index);
      // Optional: Could trigger a click sound here
    }
  });

  return (
    <group ref={groupRef} position={[0, -10, 0]}>
      {/* The Frame Base */}
      <RoundedBox args={[6, 4, 0.5]} radius={0.1} smoothness={4} position={[0, 0, -0.25]}>
        <meshStandardMaterial color="#8b1c1c" metalness={0.5} roughness={0.2} envMapIntensity={2} />
      </RoundedBox>

      {/* Frame inner border (Gold) */}
      <RoundedBox args={[5.6, 3.6, 0.6]} radius={0.05} smoothness={4} position={[0, 0, -0.27]}>
        <meshStandardMaterial color="#d4af37" metalness={0.8} roughness={0.1} envMapIntensity={2} />
      </RoundedBox>

      {/* The image canvas */}
      <group position={[0, 0, 0.05]}>
        {GALLERY_IMAGES.map((img, idx) => (
          <DreiImage
            key={idx}
            url={img.url}
            transparent
            opacity={activeIdx === idx ? 1 : 0}
            position={[0, 0, 0]}
            scale={[5.4, 3.4]}
            // Add a small z-offset to to prevent z-fighting
            renderOrder={activeIdx === idx ? 1 : 0}
          />
        ))}
      </group>

      {/* The rotating Dial */}
      <mesh ref={dialRef} position={[3.1, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.3, 0.3, 0.4, 16]} />
        <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
      </mesh>
      
      {/* Small marker on the dial */}
      <mesh position={[3.1, 0, 0.3]} rotation={[0, 0, Math.PI / 2]}>
        <boxGeometry args={[0.05, 0.1, 0.45]} />
        <meshStandardMaterial color="#0b2b1a" />
      </mesh>

      {/* Title Text Below the Frame */}
      <Text
        position={[0, -2.5, 0]}
        fontSize={0.4}
        color="#d4af37"
        font="https://fonts.gstatic.com/s/cinzel/v19/8vIX7qw6G_5EA1sO_7_hynM.woff" // Optional exact font URL, otherwise defaults to Roboto
        anchorX="center"
        anchorY="middle"
      >
        {GALLERY_IMAGES[activeIdx].title}
      </Text>
      
      <Text
        position={[0, -3, 0]}
        fontSize={0.2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        maxWidth={5}
        textAlign="center"
      >
        {GALLERY_IMAGES[activeIdx].desc}
      </Text>
    </group>
  );
};

export default GalleryFrame;
