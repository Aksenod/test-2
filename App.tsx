import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import HeroSection from './components/HeroSection';
import RotatingBadge from './components/RotatingBadge';
import MarqueeStrip from './components/MarqueeStrip';
import About from './components/About';
import Portfolio from './components/Portfolio';
import UIKit from './components/UIKit';
import TransitionOverlay from './components/TransitionOverlay';
import { Play } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState('home');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleNavigate = (page: string, withTransition: boolean = false) => {
    if (page === view) return;

    if (withTransition) {
      setIsTransitioning(true);
      // Wait for the slide down animation to complete (700ms) plus a tiny buffer
      setTimeout(() => {
        setView(page);
        setIsTransitioning(false);
      }, 700);
    } else {
      setView(page);
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-white selection:bg-primary selection:text-black">
      <Header onNavigate={handleNavigate} />
      
      <Sidebar />

      {/* Top Left Rotating Badge - Persistent on all views except uikit */}
      {view !== 'uikit' && (
        <div className="absolute left-24 top-32 z-10 hidden lg:block">
          <RotatingBadge
            text="GLEAMY • CREATIVE AGENCY • "
            size={96}
            textSize={10}
          >
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black font-bold text-xl pb-1">
              g
            </div>
          </RotatingBadge>
        </div>
      )}

      {view === 'home' && (
        <>
          <HeroSection />

          {/* Diagonal Marquee: Top Right */}
          <div className="absolute top-0 right-0 w-[120%] h-24 bg-white text-black transform rotate-[35deg] translate-x-[15%] -translate-y-[20%] z-20 overflow-hidden flex items-center shadow-2xl origin-center pointer-events-none">
            <MarqueeStrip 
                items={["MARKETING", "MOTION", "ANIMATION", "CREATIVE DESIGN", "UI/UX"]} 
                separatorColor="text-primary"
                reverse={false}
            />
          </div>

          {/* Diagonal Marquee: Bottom Left */}
          <div className="absolute bottom-0 left-0 w-[120%] h-28 bg-[#1a1a1a] text-white transform -rotate-[15deg] -translate-x-[10%] translate-y-[35%] z-30 overflow-hidden flex items-center shadow-2xl origin-center border-t border-gray-800 pointer-events-none">
            <MarqueeStrip 
                items={["CREATIVE DESIGN", "UI/UX", "MARKETING", "MOTION", "ANIMATION", "BRANDING"]} 
                separatorColor="text-primary"
                reverse={true}
            />
          </div>
        </>
      )}

      {view === 'about' && (
        <About />
      )}
      
      {view === 'portfolio' && (
        <Portfolio />
      )}

      {view === 'uikit' && (
        <UIKit />
      )}

      {/* Bottom Right Floating Action - Hidden on uikit */}
      {view !== 'uikit' && (
        <div className="fixed bottom-10 right-10 z-50">
          <div className="relative w-28 h-28 flex items-center justify-center cursor-pointer group">
            <RotatingBadge
              text="Watch • Our • Video • Watch • Our • Video • "
              size={112}
              textSize={9}
              textTracking="0.25em"
              circleRadius={34}
            >
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-white/20">
                <Play className="w-6 h-6 text-black fill-black ml-1" />
              </div>
            </RotatingBadge>
          </div>
        </div>
      )}

      <TransitionOverlay isVisible={isTransitioning} />
    </div>
  );
};

export default App;