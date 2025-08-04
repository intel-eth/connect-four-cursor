'use client';

import { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Mesh, Vector3, Raycaster, Vector2 } from 'three';
import { GameBoardProps } from '@/types/game';
import { GamePiece } from './GamePiece';

export const GameBoard: React.FC<GameBoardProps> = ({ onColumnClick, gameState }) => {
  const { camera, gl } = useThree();
  const boardRef = useRef<Mesh>(null);
  const [hoveredColumn, setHoveredColumn] = useState<number | null>(null);
  const raycaster = new Raycaster();
  const mouse = new Vector2();

  const handlePointerMove = (event: any) => {
    if (gameState.gameOver || gameState.animating) return;

    mouse.x = (event.point.x + 3.3) / 1.1;
    const col = Math.round(mouse.x);
    
    if (col >= 0 && col < 7) {
      setHoveredColumn(col);
    } else {
      setHoveredColumn(null);
    }
  };

  const handleClick = (event: any) => {
    if (gameState.gameOver || gameState.animating) return;
    
    const col = Math.round((event.point.x + 3.3) / 1.1);
    if (col >= 0 && col < 7) {
      onColumnClick(col);
    }
  };

  const renderPieces = () => {
    const pieces = [];
    for (let row = 0; row < 7; row++) {
      for (let col = 0; col < 7; col++) {
        const piece = gameState.board[row][col];
        if (piece !== 0) {
          const x = (col - 3) * 1.1;
          const z = (row - 3) * 1.1;
          const y = 0.5;
          const isDropping = gameState.animating && gameState.droppingPiece && gameState.droppingPiece.row === row && gameState.droppingPiece.col === col;

          pieces.push(
            <GamePiece
              key={`${row}-${col}`}
              position={[x, y, z]}
              color={piece}
              animate={isDropping || false}
            />
          );
        }
      }
    }
    return pieces;
  };

  const renderColumnIndicators = () => {
    const indicators = [];
    for (let col = 0; col < 7; col++) {
      const x = (col - 3) * 1.1;
      const isHovered = hoveredColumn === col;
      const playerColor = gameState.currentPlayer === 1 ? '#ef4444' : '#3b82f6';
      
      indicators.push(
        <mesh key={`indicator-${col}`} position={[x, 4, 0]} visible={isHovered}>
          <cylinderGeometry args={[0.45, 0.45, 0.1, 16]} />
          <meshStandardMaterial
            color={playerColor}
            transparent
            opacity={0.6}
            emissive={playerColor}
            emissiveIntensity={0.2}
          />
        </mesh>
      );
    }
    return indicators;
  };

  return (
    <group>
      {/* Board Frame */}
      <mesh 
        ref={boardRef}
        position={[0, -0.25, 0]} 
        receiveShadow
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setHoveredColumn(null)}
        onClick={handleClick}
      >
        <boxGeometry args={[8, 0.5, 8]} />
        <meshStandardMaterial color="#2c3e50" metalness={0.3} roughness={0.4} />
      </mesh>

      {/* Grid Holes */}
      {Array.from({ length: 49 }, (_, i) => {
        const row = Math.floor(i / 7);
        const col = i % 7;
        const x = (col - 3) * 1.1;
        const z = (row - 3) * 1.1;
        
        return (
          <mesh key={i} position={[x, 0, z]} receiveShadow>
            <cylinderGeometry args={[0.4, 0.4, 0.6, 16]} />
            <meshStandardMaterial color="#1a1a1a" transparent opacity={0.8} />
          </mesh>
        );
      })}

      {/* Board Sides */}
      <mesh position={[0, 0.5, -4.25]} castShadow receiveShadow>
        <boxGeometry args={[8.5, 1, 0.3]} />
        <meshStandardMaterial color="#34495e" metalness={0.2} roughness={0.3} />
      </mesh>
      <mesh position={[4.25, 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.3, 1, 8.5]} />
        <meshStandardMaterial color="#34495e" metalness={0.2} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.5, 4.25]} castShadow receiveShadow>
        <boxGeometry args={[8.5, 1, 0.3]} />
        <meshStandardMaterial color="#34495e" metalness={0.2} roughness={0.3} />
      </mesh>
      <mesh position={[-4.25, 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.3, 1, 8.5]} />
        <meshStandardMaterial color="#34495e" metalness={0.2} roughness={0.3} />
      </mesh>

      {/* Game Pieces */}
      {renderPieces()}

      {/* Column Indicators */}
      {renderColumnIndicators()}
    </group>
  );
};