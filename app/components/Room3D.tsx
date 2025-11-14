'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, PerspectiveCamera } from '@react-three/drei';
import { RoomEnvironment } from './RoomEnvironment';
import { FurnitureObjects } from './FurnitureObjects';
import { useRoomStore } from '../store/useRoomStore';

export function Room3D() {
  const { roomSettings } = useRoomStore();

  return (
    <div className="w-full h-full">
      <Canvas
        shadows
        className="rounded-xl"
        gl={{ antialias: true, alpha: false }}
      >
        <PerspectiveCamera makeDefault position={[8, 6, 8]} fov={50} />
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={3}
          maxDistance={20}
          maxPolarAngle={Math.PI / 2.1}
        />

        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />
        <pointLight position={[-10, 10, -10]} intensity={0.5} />

        {/* Room Environment */}
        <RoomEnvironment settings={roomSettings} />

        {/* Furniture Objects */}
        <FurnitureObjects />

        {/* Grid Helper */}
        <Grid
          args={[20, 20]}
          cellSize={0.5}
          cellThickness={0.5}
          cellColor="#6b7280"
          sectionSize={1}
          sectionThickness={1}
          sectionColor="#374151"
          fadeDistance={25}
          fadeStrength={1}
          followCamera={false}
          infiniteGrid={true}
        />
      </Canvas>
    </div>
  );
}
