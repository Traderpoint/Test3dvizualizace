'use client';

import { useState } from 'react';
import { furnitureDatabase, categoryColors } from '../data/furnitureData';
import { FurnitureCategory, FurnitureItem, PlacedFurniture } from '../types/furniture';
import { useRoomStore } from '../store/useRoomStore';
import { Sofa, Table2, Archive, Sparkles, Lightbulb } from 'lucide-react';

const categoryIcons = {
  seating: Sofa,
  tables: Table2,
  storage: Archive,
  decor: Sparkles,
  lighting: Lightbulb,
};

export function FurnitureCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<FurnitureCategory | 'all'>('all');
  const { addFurniture } = useRoomStore();

  const filteredFurniture =
    selectedCategory === 'all'
      ? furnitureDatabase
      : furnitureDatabase.filter((item) => item.category === selectedCategory);

  const handleDragStart = (e: React.DragEvent, item: FurnitureItem) => {
    e.dataTransfer.setData('furniture', JSON.stringify(item));
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleAddFurniture = (item: FurnitureItem) => {
    const newFurniture: PlacedFurniture = {
      ...item,
      position: [0, item.size[1] / 2, 0],
      rotation: [0, 0, 0],
      instanceId: `${item.id}-${Date.now()}`,
    };
    addFurniture(newFurniture);
  };

  const categories: Array<{ key: FurnitureCategory | 'all'; label: string }> = [
    { key: 'all', label: 'All' },
    { key: 'seating', label: 'Seating' },
    { key: 'tables', label: 'Tables' },
    { key: 'storage', label: 'Storage' },
    { key: 'decor', label: 'Decor' },
    { key: 'lighting', label: 'Lighting' },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Category Filter */}
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-bold gradient-text mb-3">Furniture Catalog</h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const Icon = cat.key !== 'all' ? categoryIcons[cat.key as FurnitureCategory] : null;
            return (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                  selectedCategory === cat.key
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {Icon && <Icon size={16} />}
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Furniture Grid */}
      <div className="flex-1 overflow-y-auto p-4 scrollbar-hide">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredFurniture.map((item) => {
            const Icon = categoryIcons[item.category];
            return (
              <div
                key={item.id}
                draggable
                onDragStart={(e) => handleDragStart(e, item)}
                className="furniture-card p-4 group"
                onClick={() => handleAddFurniture(item)}
              >
                {/* Category Badge */}
                <div
                  className="absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-semibold text-white"
                  style={{ backgroundColor: categoryColors[item.category] }}
                >
                  <Icon size={12} className="inline mr-1" />
                  {item.category}
                </div>

                {/* Furniture Preview */}
                <div
                  className="w-full h-32 rounded-lg mb-3 flex items-center justify-center"
                  style={{
                    backgroundColor: item.color,
                    boxShadow: `0 10px 30px ${item.color}40`,
                  }}
                >
                  <Icon size={48} className="text-white/80" />
                </div>

                {/* Furniture Info */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">{item.name}</h4>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span className="capitalize">{item.material}</span>
                    <span className="font-bold text-blue-600">${item.price}</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {item.size[0]}m × {item.size[1]}m × {item.size[2]}m
                  </div>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
