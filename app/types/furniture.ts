export type FurnitureCategory = 'seating' | 'tables' | 'storage' | 'decor' | 'lighting';

export interface FurnitureItem {
  id: string;
  name: string;
  category: FurnitureCategory;
  color: string;
  size: [number, number, number]; // width, height, depth
  position?: [number, number, number];
  rotation?: [number, number, number];
  material?: string;
  price?: number;
}

export interface PlacedFurniture extends FurnitureItem {
  position: [number, number, number];
  rotation: [number, number, number];
  instanceId: string;
}

export interface RoomSettings {
  wallColor: string;
  floorColor: string;
  dimensions: {
    width: number;
    length: number;
    height: number;
  };
}

export interface ViewSettings {
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  viewMode: '3d' | '2d-top' | '2d-front';
}

export interface RoomState {
  placedFurniture: PlacedFurniture[];
  selectedFurnitureId: string | null;
  roomSettings: RoomSettings;
  viewSettings: ViewSettings;
}
