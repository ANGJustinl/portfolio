import React from 'react';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import GrainOverlay from './components/GrainOverlay';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen flex flex-col md:flex-row antialiased selection:bg-[#E9C46A] selection:text-[#2F3E46]">
      {/* Texture Overlay for the "Print" feel */}
      <GrainOverlay />
      
      {/* Left Column - Fixed Visual Anchor */}
      <Sidebar />
      
      {/* Right Column - Scrollable Content */}
      <MainContent />
    </div>
  );
};

export default App;