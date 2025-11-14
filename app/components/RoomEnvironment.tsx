'use client';

import { RoomSettings } from '../types/furniture';

interface RoomEnvironmentProps {
  settings: RoomSettings;
}

export function RoomEnvironment({ settings }: RoomEnvironmentProps) {
  const { wallColor, floorColor, dimensions } = settings;
  const { width, length, height } = dimensions;

  return (
    <group>
      {/* Floor */}
      <mesh receiveShadow position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width * 2, length * 2]} />
        <meshStandardMaterial color={floorColor} />
      </mesh>

      {/* Back Wall */}
      <mesh receiveShadow position={[0, height / 2, -length]}>
        <planeGeometry args={[width * 2, height]} />
        <meshStandardMaterial color={wallColor} />
      </mesh>

      {/* Left Wall */}
      <mesh
        receiveShadow
        position={[-width, height / 2, 0]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <planeGeometry args={[length * 2, height]} />
        <meshStandardMaterial color={wallColor} />
      </mesh>

      {/* Right Wall */}
      <mesh
        receiveShadow
        position={[width, height / 2, 0]}
        rotation={[0, -Math.PI / 2, 0]}
      >
        <planeGeometry args={[length * 2, height]} />
        <meshStandardMaterial color={wallColor} />
      </mesh>
    </group>
  );
}
