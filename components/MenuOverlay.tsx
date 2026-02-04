import React from 'react';

interface MenuOverlayProps {
  isOpen: boolean;
  onNavigate: (page: string) => void;
  onClose: () => void;
}

const MenuOverlay: React.FC<MenuOverlayProps> = ({ isOpen, onNavigate, onClose }) => {
  const handleClick = (page: string) => {
    onNavigate(page);
    onClose();
  };

  return (
    <div 
      className={`fixed inset-0 w-full h-full bg-black z-[45] flex flex-col items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.87,0,0.13,1)] ${
        isOpen ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <nav className="flex flex-col items-center space-y-6">
        {['Portfolio', 'About', 'UI Kit'].map((item, index) => (
          <div key={item} className="overflow-hidden">
             <button 
               onClick={() => handleClick(item === 'UI Kit' ? 'uikit' : item.toLowerCase())}
               className={`block text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-white hover:text-primary hover:italic transition-all duration-500 transform cursor-pointer ${
                 isOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
               }`}
               style={{ transitionDelay: `${index * 150 + 300}ms` }}
             >
               {item}
             </button>
          </div>
        ))}
      </nav>
    </div>
  );
};

export default MenuOverlay;