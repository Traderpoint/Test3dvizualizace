'use client';

import { useRoomStore } from '../store/useRoomStore';
import { FurnitureObject } from './FurnitureObject';

export function FurnitureObjects() {
  const { placedFurniture } = useRoomStore();

  return (
    <group>
      {placedFurniture.map((furniture) => (
        <FurnitureObject key={furniture.instanceId} furniture={furniture} />
      ))}
    </group>
  );
}
