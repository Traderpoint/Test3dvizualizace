'use client';

import { useRef, useState } from 'react';
import { ThreeEvent } from '@react-three/fiber';
import { PlacedFurniture } from '../types/furniture';
import { useRoomStore } from '../store/useRoomStore';
import * as THREE from 'three';

interface FurnitureObjectProps {
  furniture: PlacedFurniture;
}

export function FurnitureObject({ furniture }: FurnitureObjectProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const { selectedFurnitureId, selectFurniture, updateFurniture } = useRoomStore();

  const isSelected = selectedFurnitureId === furniture.instanceId;
  const [width, height, depth] = furniture.size;

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    selectFurniture(furniture.instanceId);
  };

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    setHovered(false);
    document.body.style.cursor = 'auto';
  };

  // Render different shapes based on category
  const renderGeometry = () => {
    switch (furniture.category) {
      case 'seating':
        return (
          <group>
            {/* Seat */}
            <mesh position={[0, height * 0.25, 0]} castShadow>
              <boxGeometry args={[width, height * 0.5, depth]} />
              <meshStandardMaterial color={furniture.color} />
            </mesh>
            {/* Backrest */}
            {furniture.id.includes('sofa') || furniture.id.includes('chair') ? (
              <mesh position={[0, height * 0.6, -depth * 0.4]} castShadow>
                <boxGeometry args={[width, height * 0.7, depth * 0.2]} />
                <meshStandardMaterial color={furniture.color} />
              </mesh>
            ) : null}
          </group>
        );

      case 'tables':
        return (
          <group>
            {/* Table top */}
            <mesh position={[0, height - height * 0.05, 0]} castShadow>
              <boxGeometry args={[width, height * 0.1, depth]} />
              <meshStandardMaterial color={furniture.color} />
            </mesh>
            {/* Legs */}
            {[
              [width * 0.4, height * 0.5, depth * 0.4],
              [-width * 0.4, height * 0.5, depth * 0.4],
              [width * 0.4, height * 0.5, -depth * 0.4],
              [-width * 0.4, height * 0.5, -depth * 0.4],
            ].map((pos, i) => (
              <mesh key={i} position={pos as [number, number, number]} castShadow>
                <cylinderGeometry args={[0.05, 0.05, height * 0.9]} />
                <meshStandardMaterial color={furniture.color} />
              </mesh>
            ))}
          </group>
        );

      case 'storage':
        return (
          <mesh castShadow>
            <boxGeometry args={[width, height, depth]} />
            <meshStandardMaterial color={furniture.color} />
          </mesh>
        );

      case 'lighting':
        return (
          <group>
            {/* Lamp base/pole */}
            <mesh position={[0, height * 0.5, 0]} castShadow>
              <cylinderGeometry args={[0.05, 0.08, height * 0.9]} />
              <meshStandardMaterial color={furniture.color} />
            </mesh>
            {/* Lampshade */}
            <mesh position={[0, height - 0.15, 0]} castShadow>
              <coneGeometry args={[width * 0.7, height * 0.3, 8]} />
              <meshStandardMaterial color="#fef3c7" emissive="#fbbf24" emissiveIntensity={0.3} />
            </mesh>
            <pointLight position={[0, height - 0.2, 0]} intensity={0.5} distance={3} color="#fbbf24" />
          </group>
        );

      case 'decor':
        if (furniture.id.includes('plant')) {
          return (
            <group>
              {/* Pot */}
              <mesh position={[0, height * 0.15, 0]} castShadow>
                <cylinderGeometry args={[width * 0.8, width * 0.6, height * 0.3]} />
                <meshStandardMaterial color="#8b4513" />
              </mesh>
              {/* Plant */}
              <mesh position={[0, height * 0.6, 0]} castShadow>
                <sphereGeometry args={[width * 0.9, 8, 8]} />
                <meshStandardMaterial color={furniture.color} />
              </mesh>
            </group>
          );
        } else if (furniture.id.includes('rug')) {
          return (
            <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <planeGeometry args={[width, depth]} />
              <meshStandardMaterial color={furniture.color} />
            </mesh>
          );
        } else {
          return (
            <mesh castShadow>
              <boxGeometry args={[width, height, depth]} />
              <meshStandardMaterial color={furniture.color} />
            </mesh>
          );
        }

      default:
        return (
          <mesh castShadow>
            <boxGeometry args={[width, height, depth]} />
            <meshStandardMaterial color={furniture.color} />
          </mesh>
        );
    }
  };

  return (
    <group
      ref={meshRef}
      position={furniture.position}
      rotation={furniture.rotation}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {renderGeometry()}

      {/* Selection indicator */}
      {(isSelected || hovered) && (
        <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[Math.max(width, depth) * 0.6, Math.max(width, depth) * 0.65, 32]} />
          <meshBasicMaterial
            color={isSelected ? '#3b82f6' : '#10b981'}
            transparent
            opacity={0.7}
          />
        </mesh>
      )}
    </group>
  );
}
