'use client';

import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';
import { GamePieceProps } from '@/types/game';

export const GamePiece: React.FC<GamePieceProps> = ({ 
  position, 
  color, 
  animate = false 
}) => {
  const meshRef = useRef<Mesh>(null);

  useEffect(() => {
    if (meshRef.current && animate) {
      const startY = 6; // Starting Y position
      const finalY = position[1]; // Final Y position
      const duration = 800; // Duration of the animation in milliseconds
      const startTime = Date.now();

      const animateDrop = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function for bounce effect
        const easeOutBounce = (t: number) => {
          if (t < 1/2.75) {
            return 7.5625 * t * t;
          } else if (t < 2/2.75) {
            return 7.5625 * (t -= 1.5/2.75) * t + 0.75;
          } else if (t < 2.5/2.75) {
            return 7.5625 * (t -= 2.25/2.75) * t + 0.9375;
          } else {
            return 7.5625 * (t -= 2.625/2.75) * t + 0.984375;
          }
        };

        const easedProgress = easeOutBounce(progress);
        meshRef.current!.position.y = startY - (startY - finalY) * easedProgress;

        if (progress < 1) {
          requestAnimationFrame(animateDrop);
        }
      };

      animateDrop();
    }
  }, [animate, position]);

  const pieceColor = color === 1 ? '#ef4444' : '#3b82f6';
  const emissiveColor = color === 1 ? '#7f1d1d' : '#1e3a8a';

  return (
    <mesh ref={meshRef} position={position} castShadow>
      <sphereGeometry args={[0.4, 32, 32]} />
      <meshStandardMaterial
        color={pieceColor}
        emissive={emissiveColor}
        emissiveIntensity={0.1}
        metalness={0.2}
        roughness={0.3}
      />
    </mesh>
  );
};