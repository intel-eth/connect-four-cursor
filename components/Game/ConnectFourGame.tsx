'use client';

import { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { GameBoard } from './GameBoard';
import { useGame } from '../../hooks/useGame';
import { useFrame } from '@react-three/fiber';

export const ConnectFourGame: React.FC = () => {
  const { gameState, dropPiece, resetGame } = useGame();

  return (
    <div className="w-full h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <Canvas
        shadows
        camera={{ position: [0, 8, 12], fov: 75 }}
        gl={{ antialias: true }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.4} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={1}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />
          <pointLight position={[-10, 10, 10]} intensity={0.5} />

          {/* Environment */}
          <Environment preset="city" />
          <ContactShadows 
            position={[0, -1, 0]} 
            opacity={0.4} 
            scale={20} 
            blur={2} 
            far={10} 
          />

          {/* Game Board */}
          <GameBoard onColumnClick={dropPiece} gameState={gameState} />

          {/* Camera Controls */}
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            enableRotate={true}
            minDistance={8}
            maxDistance={20}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI / 2}
          />
        </Suspense>
      </Canvas>

      {/* UI Overlay */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-6 left-6 pointer-events-auto">
          <div className="bg-black/70 backdrop-blur-lg rounded-xl p-6 text-white">
            <h2 className="text-2xl font-bold mb-2">
              Player {gameState.currentPlayer}&apos;s Turn
            </h2>
            <p className="text-sm opacity-80">
              {gameState.animating ? 'Dropping piece...' : 'Click a column to drop your piece'}
            </p>
            <button
              onClick={resetGame}
              className="mt-4 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 px-4 py-2 rounded-lg transition-all duration-200 transform hover:scale-105"
            >
              New Game
            </button>
          </div>
        </div>

        {gameState.gameOver && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center pointer-events-auto">
            <div className="bg-white/90 backdrop-blur-lg rounded-2xl p-8 text-center text-black max-w-md">
              <h2 className="text-3xl font-bold mb-4">
                {gameState.winner ? `Player ${gameState.winner} Wins!` : "It's a Draw!"}
              </h2>
              <button
                onClick={resetGame}
                className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-6 py-3 rounded-lg text-lg font-semibold transition-all duration-200 transform hover:scale-105"
              >
                Play Again
              </button>
            </div>
          </div>
        )}

        <div className="absolute bottom-6 left-6 pointer-events-auto">
          <div className="bg-black/70 backdrop-blur-lg rounded-xl p-4 text-white text-sm max-w-xs">
            <h3 className="font-semibold mb-2">How to Play:</h3>
            <ul className="space-y-1 opacity-80">
              <li>• Click on a column to drop your piece</li>
              <li>• Connect 4 pieces in a row to win</li>
              <li>• Can be horizontal, vertical, or diagonal</li>
              <li>• Red goes first, then Blue</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};