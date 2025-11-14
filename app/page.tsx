'use client';

import { Suspense, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { FurnitureCatalog } from './components/FurnitureCatalog';
import { CustomizationPanel } from './components/CustomizationPanel';
import { Room3D } from './components/Room3D';
import { useRoomStore } from './store/useRoomStore';
import { PlacedFurniture } from './types/furniture';
import { Menu, X, Sparkles } from 'lucide-react';

export default function Home() {
  const [leftPanelOpen, setLeftPanelOpen] = useState(true);
  const [rightPanelOpen, setRightPanelOpen] = useState(true);
  const [isClient, setIsClient] = useState(false);
  const { addFurniture, importRoom } = useRoomStore();

  useEffect(() => {
    setIsClient(true);

    // Check for shared design in URL
    const params = new URLSearchParams(window.location.search);
    const design = params.get('design');
    if (design) {
      try {
        const decoded = atob(design);
        importRoom(decoded);
      } catch (error) {
        console.error('Failed to load shared design:', error);
      }
    }
  }, [importRoom]);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const furnitureData = e.dataTransfer.getData('furniture');
    if (furnitureData) {
      try {
        const item = JSON.parse(furnitureData);
        const newFurniture: PlacedFurniture = {
          ...item,
          position: [0, item.size[1] / 2, 0],
          rotation: [0, 0, 0],
          instanceId: `${item.id}-${Date.now()}`,
        };
        addFurniture(newFurniture);
      } catch (error) {
        console.error('Failed to add furniture:', error);
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };

  if (!isClient) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <Sparkles className="text-blue-600" size={48} />
          <p className="text-gray-600">Loading RoomVision...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Sidebar - Furniture Catalog */}
        <div
          className={`transition-all duration-300 ${
            leftPanelOpen ? 'w-96' : 'w-0'
          } glass-panel border-r border-white/20 overflow-hidden`}
        >
          <FurnitureCatalog />
        </div>

        {/* Toggle Button - Left */}
        <button
          onClick={() => setLeftPanelOpen(!leftPanelOpen)}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-3 rounded-r-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110"
          style={{ marginLeft: leftPanelOpen ? '384px' : '0' }}
        >
          {leftPanelOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Main 3D Canvas */}
        <div
          className="flex-1 relative overflow-hidden"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
        >
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                  <p className="text-gray-600">Loading 3D Environment...</p>
                </div>
              </div>
            }
          >
            <Room3D />
          </Suspense>

          {/* Instructions Overlay */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 glass-panel rounded-xl px-6 py-3 text-sm text-gray-700 pointer-events-none">
            <p className="font-medium">
              🖱️ <strong>Drag</strong> to rotate • <strong>Scroll</strong> to zoom • <strong>Right-click</strong> to pan
            </p>
          </div>

          {/* Drop Zone Indicator */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 glass-panel rounded-xl px-6 py-3 text-sm pointer-events-none opacity-90">
            <div className="flex items-center gap-2">
              <Sparkles className="text-blue-600" size={18} />
              <p className="text-gray-700">
                <strong>Drop furniture here</strong> or click items to add
              </p>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Customization Panel */}
        <div
          className={`transition-all duration-300 ${
            rightPanelOpen ? 'w-80' : 'w-0'
          } glass-panel border-l border-white/20 overflow-hidden`}
        >
          <CustomizationPanel />
        </div>

        {/* Toggle Button - Right */}
        <button
          onClick={() => setRightPanelOpen(!rightPanelOpen)}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-3 rounded-l-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110"
          style={{ marginRight: rightPanelOpen ? '320px' : '0' }}
        >
          {rightPanelOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Warning */}
      <div className="lg:hidden fixed inset-0 bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center p-6 z-50">
        <div className="glass-panel rounded-2xl p-8 text-center max-w-md">
          <Sparkles className="text-white mx-auto mb-4" size={64} />
          <h2 className="text-2xl font-bold text-white mb-3">
            Best Viewed on Desktop
          </h2>
          <p className="text-white/90 mb-6">
            RoomVision offers the best experience on larger screens. Please visit
            us on a desktop or tablet for the full 3D visualization experience.
          </p>
          <button
            onClick={() => {
              const elem = document.querySelector('.lg\\:hidden');
              if (elem) (elem as HTMLElement).style.display = 'none';
            }}
            className="w-full bg-white text-blue-600 font-semibold py-3 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Continue Anyway
          </button>
        </div>
      </div>
    </div>
  );
}
