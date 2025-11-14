import { create } from 'zustand';
import { PlacedFurniture, RoomSettings, ViewSettings } from '../types/furniture';

interface RoomStore {
  placedFurniture: PlacedFurniture[];
  selectedFurnitureId: string | null;
  roomSettings: RoomSettings;
  viewSettings: ViewSettings;

  // Actions
  addFurniture: (furniture: PlacedFurniture) => void;
  removeFurniture: (instanceId: string) => void;
  updateFurniture: (instanceId: string, updates: Partial<PlacedFurniture>) => void;
  selectFurniture: (instanceId: string | null) => void;
  updateRoomSettings: (settings: Partial<RoomSettings>) => void;
  updateViewSettings: (settings: Partial<ViewSettings>) => void;
  clearRoom: () => void;
  exportRoom: () => string;
  importRoom: (data: string) => void;
}

const defaultRoomSettings: RoomSettings = {
  wallColor: '#f5f5f5',
  floorColor: '#d4b896',
  dimensions: {
    width: 6,
    length: 8,
    height: 3,
  },
};

const defaultViewSettings: ViewSettings = {
  cameraPosition: [8, 6, 8],
  cameraTarget: [0, 0, 0],
  viewMode: '3d',
};

export const useRoomStore = create<RoomStore>((set, get) => ({
  placedFurniture: [],
  selectedFurnitureId: null,
  roomSettings: defaultRoomSettings,
  viewSettings: defaultViewSettings,

  addFurniture: (furniture) => {
    set((state) => ({
      placedFurniture: [...state.placedFurniture, furniture],
    }));
  },

  removeFurniture: (instanceId) => {
    set((state) => ({
      placedFurniture: state.placedFurniture.filter((f) => f.instanceId !== instanceId),
      selectedFurnitureId: state.selectedFurnitureId === instanceId ? null : state.selectedFurnitureId,
    }));
  },

  updateFurniture: (instanceId, updates) => {
    set((state) => ({
      placedFurniture: state.placedFurniture.map((f) =>
        f.instanceId === instanceId ? { ...f, ...updates } : f
      ),
    }));
  },

  selectFurniture: (instanceId) => {
    set({ selectedFurnitureId: instanceId });
  },

  updateRoomSettings: (settings) => {
    set((state) => ({
      roomSettings: { ...state.roomSettings, ...settings },
    }));
  },

  updateViewSettings: (settings) => {
    set((state) => ({
      viewSettings: { ...state.viewSettings, ...settings },
    }));
  },

  clearRoom: () => {
    set({
      placedFurniture: [],
      selectedFurnitureId: null,
    });
  },

  exportRoom: () => {
    const state = get();
    return JSON.stringify({
      placedFurniture: state.placedFurniture,
      roomSettings: state.roomSettings,
    });
  },

  importRoom: (data) => {
    try {
      const parsed = JSON.parse(data);
      set({
        placedFurniture: parsed.placedFurniture || [],
        roomSettings: parsed.roomSettings || defaultRoomSettings,
        selectedFurnitureId: null,
      });
    } catch (error) {
      console.error('Failed to import room data:', error);
    }
  },
}));
