import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import MenuOverlay from './MenuOverlay';

interface HeaderProps {
  onNavigate: (page: string, withTransition?: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuNavigate = (page: string) => {
    // When navigating from the menu, the menu's own close animation acts as the transition reveal.
    onNavigate(page, false);
  };

  const handleLogoClick = () => {
    if (isMenuOpen) {
        // If menu is open, closing it acts as the reveal animation.
        setIsMenuOpen(false);
        onNavigate('home', false);
    } else {
        // If menu is closed, we need the transition overlay.
        onNavigate('home', true);
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-8 py-8 flex justify-between items-center">
        {/* Social Links */}
        <div className={`hidden md:flex items-center space-x-6 text-xs tracking-widest font-medium text-gray-400 transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}>
          <a href="#" className="hover:text-white transition-colors duration-300">FB</a>
          <span className="text-primary">•</span>
          <a href="#" className="hover:text-white transition-colors duration-300">IN</a>
          <span className="text-primary">•</span>
          <a href="#" className="hover:text-white transition-colors duration-300">DR</a>
          <span className="text-primary">•</span>
          <a href="#" className="hover:text-white transition-colors duration-300">BE</a>
          <span className="text-primary">•</span>
          <button onClick={() => onNavigate('uikit', true)} className="hover:text-white transition-colors duration-300">UI KIT</button>
        </div>

        {/* Logo */}
        <div className="absolute left-1/2 top-8 transform -translate-x-1/2 z-50">
          <button onClick={handleLogoClick} className="text-4xl font-normal tracking-tight cursor-pointer select-none text-white hover:opacity-80 transition-opacity">
            gleamy
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-8 z-50">
          <button className={`text-white hover:text-primary transition-colors duration-300 ${isMenuOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
            <Search size={22} strokeWidth={1.5} />
          </button>
          
          <div 
            className="flex items-center space-x-3 cursor-pointer group" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="text-xs tracking-widest text-gray-400 group-hover:text-white transition-colors duration-300 hidden sm:block">
              {isMenuOpen ? 'CLOSE' : 'MENU'}
            </span>
            <div className="flex flex-col items-end justify-center h-5 w-8">
              {isMenuOpen ? (
                 <X className="text-white group-hover:text-primary transition-colors duration-300" size={28} strokeWidth={1.5} />
              ) : (
                <div className="flex flex-col space-y-1.5 items-end justify-center">
                  <div className="w-6 h-0.5 bg-white group-hover:w-8 group-hover:bg-primary transition-all duration-300"></div>
                  <div className="w-4 h-0.5 bg-white group-hover:w-8 group-hover:bg-primary transition-all duration-300"></div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
      
      <MenuOverlay 
        isOpen={isMenuOpen} 
        onNavigate={handleMenuNavigate}
        onClose={() => setIsMenuOpen(false)}
      />
    </>
  );
};

export default Header;