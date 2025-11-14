'use client';

import { useState } from 'react';
import { useRoomStore } from '../store/useRoomStore';
import {
  Save,
  Upload,
  Download,
  Share2,
  Trash2,
  Box,
  Camera,
} from 'lucide-react';

export function Header() {
  const { exportRoom, importRoom, clearRoom, placedFurniture } = useRoomStore();
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareUrl, setShareUrl] = useState('');

  const handleSave = () => {
    const data = exportRoom();
    localStorage.setItem('room-design', data);
    alert('Room design saved successfully!');
  };

  const handleLoad = () => {
    const data = localStorage.getItem('room-design');
    if (data) {
      importRoom(data);
      alert('Room design loaded successfully!');
    } else {
      alert('No saved design found!');
    }
  };

  const handleExport = () => {
    const data = exportRoom();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `room-design-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const data = event.target?.result as string;
          importRoom(data);
          alert('Room design imported successfully!');
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const handleShare = () => {
    const data = exportRoom();
    const encoded = btoa(data);
    const url = `${window.location.origin}?design=${encoded}`;
    setShareUrl(url);
    setShowShareModal(true);

    // Copy to clipboard
    navigator.clipboard.writeText(url);
  };

  const handleClear = () => {
    if (confirm('Are you sure you want to clear the entire room?')) {
      clearRoom();
    }
  };

  return (
    <>
      <header className="glass-panel border-b border-white/20">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg">
                <Box className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold gradient-text">RoomVision</h1>
                <p className="text-xs text-gray-600">3D Room Visualizer</p>
              </div>
            </div>

            {/* Stats */}
            <div className="hidden md:flex items-center gap-6 text-sm">
              <div className="text-center">
                <div className="font-bold text-blue-600 text-lg">
                  {placedFurniture.length}
                </div>
                <div className="text-gray-600">Items</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-indigo-600 text-lg">
                  ${placedFurniture.reduce((sum, f) => sum + (f.price || 0), 0)}
                </div>
                <div className="text-gray-600">Total</div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-white/50 hover:bg-white/70 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 text-gray-700"
                title="Save to Browser"
              >
                <Save size={18} />
                <span className="hidden sm:inline">Save</span>
              </button>

              <button
                onClick={handleLoad}
                className="px-4 py-2 bg-white/50 hover:bg-white/70 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 text-gray-700"
                title="Load from Browser"
              >
                <Upload size={18} />
                <span className="hidden sm:inline">Load</span>
              </button>

              <button
                onClick={handleExport}
                className="px-4 py-2 bg-white/50 hover:bg-white/70 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 text-gray-700"
                title="Export as File"
              >
                <Download size={18} />
              </button>

              <button
                onClick={handleShare}
                className="btn-primary flex items-center gap-2"
              >
                <Share2 size={18} />
                <span className="hidden sm:inline">Share</span>
              </button>

              <button
                onClick={handleClear}
                className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg font-medium transition-all duration-200 flex items-center gap-2"
                title="Clear Room"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Share Modal */}
      {showShareModal && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setShowShareModal(false)}
        >
          <div
            className="glass-panel rounded-2xl p-6 max-w-md w-full animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <Share2 className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Share Your Design</h3>
                <p className="text-sm text-gray-600">Link copied to clipboard!</p>
              </div>
            </div>

            <div className="bg-gray-100 rounded-lg p-3 mb-4">
              <p className="text-sm text-gray-700 break-all">{shareUrl}</p>
            </div>

            <button
              onClick={() => setShowShareModal(false)}
              className="w-full btn-primary"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
