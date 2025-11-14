'use client';

import { useRoomStore } from '../store/useRoomStore';
import { Trash2, RotateCw, Move, Palette } from 'lucide-react';

export function CustomizationPanel() {
  const {
    selectedFurnitureId,
    placedFurniture,
    updateFurniture,
    removeFurniture,
    roomSettings,
    updateRoomSettings,
  } = useRoomStore();

  const selectedFurniture = placedFurniture.find(
    (f) => f.instanceId === selectedFurnitureId
  );

  const wallColors = [
    { name: 'White', value: '#f5f5f5' },
    { name: 'Cream', value: '#fef3c7' },
    { name: 'Light Blue', value: '#dbeafe' },
    { name: 'Light Gray', value: '#e5e7eb' },
    { name: 'Sage', value: '#d1fae5' },
    { name: 'Lavender', value: '#e9d5ff' },
  ];

  const floorColors = [
    { name: 'Wood Light', value: '#d4b896' },
    { name: 'Wood Dark', value: '#8b7355' },
    { name: 'Tile White', value: '#f0f0f0' },
    { name: 'Tile Gray', value: '#9ca3af' },
    { name: 'Carpet Beige', value: '#e8dcc4' },
    { name: 'Carpet Blue', value: '#93c5fd' },
  ];

  const furnitureColors = [
    '#1f2937', '#374151', '#6b7280', '#f3f4f6',
    '#7c3aed', '#3b82f6', '#10b981', '#f59e0b',
    '#ef4444', '#ec4899', '#8b4513', '#2d5016',
  ];

  const handleRotate = () => {
    if (selectedFurniture) {
      const newRotation: [number, number, number] = [
        selectedFurniture.rotation[0],
        selectedFurniture.rotation[1] + Math.PI / 4,
        selectedFurniture.rotation[2],
      ];
      updateFurniture(selectedFurniture.instanceId, { rotation: newRotation });
    }
  };

  const handleDelete = () => {
    if (selectedFurniture) {
      removeFurniture(selectedFurniture.instanceId);
    }
  };

  const handleColorChange = (color: string) => {
    if (selectedFurniture) {
      updateFurniture(selectedFurniture.instanceId, { color });
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-bold gradient-text">Customize</h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Room Settings */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Palette size={18} />
            Room Colors
          </h4>

          <div className="space-y-4">
            {/* Wall Color */}
            <div>
              <label className="text-sm text-gray-600 mb-2 block">Wall Color</label>
              <div className="grid grid-cols-6 gap-2">
                {wallColors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => updateRoomSettings({ wallColor: color.value })}
                    className={`w-10 h-10 rounded-lg border-2 transition-all duration-200 ${
                      roomSettings.wallColor === color.value
                        ? 'border-blue-600 scale-110 shadow-lg'
                        : 'border-gray-300 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Floor Color */}
            <div>
              <label className="text-sm text-gray-600 mb-2 block">Floor Color</label>
              <div className="grid grid-cols-6 gap-2">
                {floorColors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => updateRoomSettings({ floorColor: color.value })}
                    className={`w-10 h-10 rounded-lg border-2 transition-all duration-200 ${
                      roomSettings.floorColor === color.value
                        ? 'border-blue-600 scale-110 shadow-lg'
                        : 'border-gray-300 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Selected Furniture Controls */}
        {selectedFurniture ? (
          <div className="glass-panel rounded-xl p-4 space-y-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <Move size={18} />
              {selectedFurniture.name}
            </h4>

            {/* Furniture Color */}
            <div>
              <label className="text-sm text-gray-600 mb-2 block">Furniture Color</label>
              <div className="grid grid-cols-6 gap-2">
                {furnitureColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => handleColorChange(color)}
                    className={`w-10 h-10 rounded-lg border-2 transition-all duration-200 ${
                      selectedFurniture.color === color
                        ? 'border-blue-600 scale-110 shadow-lg'
                        : 'border-gray-300 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button
                onClick={handleRotate}
                className="flex-1 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-medium hover:bg-blue-200 transition-colors duration-200 flex items-center justify-center gap-2"
              >
                <RotateCw size={18} />
                Rotate
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 px-4 py-2 bg-red-100 text-red-700 rounded-lg font-medium hover:bg-red-200 transition-colors duration-200 flex items-center justify-center gap-2"
              >
                <Trash2 size={18} />
                Delete
              </button>
            </div>

            {/* Position Info */}
            <div className="text-xs text-gray-500 space-y-1">
              <div>Position: X: {selectedFurniture.position[0].toFixed(1)}, Y: {selectedFurniture.position[1].toFixed(1)}, Z: {selectedFurniture.position[2].toFixed(1)}</div>
              <div>Size: {selectedFurniture.size[0]}m × {selectedFurniture.size[1]}m × {selectedFurniture.size[2]}m</div>
            </div>
          </div>
        ) : (
          <div className="glass-panel rounded-xl p-6 text-center text-gray-500">
            <Move size={48} className="mx-auto mb-3 opacity-50" />
            <p className="text-sm">Select a furniture item to customize it</p>
          </div>
        )}
      </div>
    </div>
  );
}
