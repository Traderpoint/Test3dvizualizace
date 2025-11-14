import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'RoomVision - 3D Room Visualizer',
  description: 'Design and visualize your dream room in 3D. Drag and drop furniture, customize colors, and create your perfect space.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
