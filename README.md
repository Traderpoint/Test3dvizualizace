# 🏠 RoomVision - 3D Room Visualizer

A modern, immersive, and highly interactive room visualizer platform where users can preview furniture and decor in a 3D virtual environment.

![RoomVision](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=for-the-badge&logo=typescript)
![Three.js](https://img.shields.io/badge/Three.js-0.160-orange?style=for-the-badge&logo=three.js)

## ✨ Features

### 🎨 **Interactive 3D Visualization**
- Real-time 3D room rendering using Three.js and React Three Fiber
- Smooth camera controls (orbit, zoom, pan)
- Realistic lighting and shadows
- Customizable room dimensions

### 🛋️ **Furniture Catalog**
- **20+ Furniture Items** across 5 categories:
  - 🪑 Seating (Sofas, Armchairs, Chairs, Bean Bags)
  - 📋 Tables (Coffee Tables, Dining Tables, Desks, Side Tables)
  - 🗄️ Storage (Bookshelves, Cabinets, Drawers, Wardrobes)
  - ✨ Decor (Plants, Rugs, Wall Art)
  - 💡 Lighting (Floor Lamps, Table Lamps, Pendant Lights)
- **Drag-and-drop** or **click-to-add** furniture placement
- Price and dimension information for each item

### 🎨 **Customization Tools**
- **Room Customization:**
  - 6 wall color options
  - 6 floor color options
- **Furniture Customization:**
  - 12 color variations per item
  - Rotate furniture in 45° increments
  - Delete individual items
  - Visual selection indicators

### 💾 **Save & Share**
- **Local Storage:** Save designs to browser
- **Export/Import:** Download/upload design files (JSON)
- **Share Links:** Generate shareable URLs with encoded designs
- **One-click Copy:** Automatic clipboard copy for sharing

### 📱 **Responsive Design**
- Optimized for desktop and tablet experiences
- Collapsible side panels for maximum canvas space
- Mobile-friendly warning with option to continue
- Smooth animations and transitions

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Visit `http://localhost:3000` to see the application.

## 🏗️ Project Structure

```
app/
├── components/
│   ├── Room3D.tsx                 # Main 3D canvas wrapper
│   ├── RoomEnvironment.tsx        # Room walls and floor
│   ├── FurnitureObjects.tsx       # Furniture renderer
│   ├── FurnitureObject.tsx        # Individual furniture component
│   ├── FurnitureCatalog.tsx       # Furniture selection panel
│   ├── CustomizationPanel.tsx     # Color & style controls
│   └── Header.tsx                 # App header with actions
├── store/
│   └── useRoomStore.ts            # Zustand state management
├── types/
│   └── furniture.ts               # TypeScript interfaces
├── data/
│   └── furnitureData.ts           # Furniture catalog data
├── layout.tsx                     # Root layout
├── page.tsx                       # Main page
└── globals.css                    # Global styles
```

## 🛠️ Technologies Used

- **Framework:** Next.js 15 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **3D Graphics:** Three.js, React Three Fiber, Drei
- **State Management:** Zustand
- **Icons:** Lucide React
- **Animations:** Framer Motion

## 🎮 How to Use

1. **Add Furniture:**
   - Browse the catalog on the left panel
   - Drag items to the 3D canvas OR click to add
   - Filter by category for easier browsing

2. **Customize:**
   - Click on furniture to select it
   - Use the right panel to change colors
   - Rotate items with the "Rotate" button
   - Delete unwanted items

3. **Adjust Room:**
   - Change wall and floor colors
   - Use mouse/trackpad to navigate:
     - Left-click + drag: Rotate view
     - Scroll: Zoom in/out
     - Right-click + drag: Pan camera

4. **Save & Share:**
   - Click "Save" to store in browser
   - Click "Load" to restore saved designs
   - Use download icon to export as file
   - Click "Share" to generate shareable link

## 🎨 Design Philosophy

RoomVision follows a modern design approach with:
- **Glass morphism** for UI panels
- **Gradient accents** for visual appeal
- **Smooth transitions** for premium feel
- **Intuitive interactions** for ease of use
- **Minimal clutter** for focus on 3D space

## 🔧 Configuration

### Adding New Furniture

Edit `app/data/furnitureData.ts`:

```typescript
{
  id: 'unique-id',
  name: 'Item Name',
  category: 'seating', // or tables, storage, decor, lighting
  color: '#hex-color',
  size: [width, height, depth], // in meters
  material: 'material-name',
  price: 999,
}
```

### Customizing Room Dimensions

Edit `app/store/useRoomStore.ts`:

```typescript
const defaultRoomSettings: RoomSettings = {
  dimensions: {
    width: 6,   // meters
    length: 8,  // meters
    height: 3,  // meters
  },
};
```

## 📝 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 💡 Future Enhancements

- [ ] Advanced furniture manipulation (free positioning)
- [ ] Multiple room templates
- [ ] Texture mapping for materials
- [ ] AR view integration
- [ ] Social sharing to Pinterest/Instagram
- [ ] Collaborative editing
- [ ] AI-powered room suggestions
- [ ] Import custom 3D models

---

Built with ❤️ using Next.js 15, Three.js, and Tailwind CSS
