import React from 'react';

interface TransitionOverlayProps {
  isVisible: boolean;
}

const TransitionOverlay: React.FC<TransitionOverlayProps> = ({ isVisible }) => {
  return (
    <div 
      className={`fixed inset-0 w-full h-full bg-black z-[48] pointer-events-none transition-transform duration-700 ease-[cubic-bezier(0.87,0,0.13,1)] ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    />
  );
};

export default TransitionOverlay;