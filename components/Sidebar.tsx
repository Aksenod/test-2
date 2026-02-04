import React from 'react';

const Sidebar: React.FC = () => {
  return (
    <div className="fixed left-6 top-1/2 transform -translate-y-1/2 z-40 hidden md:flex flex-col space-y-16 text-[10px] tracking-[0.2em] text-gray-500 font-medium select-none">
      <span className="vertical-text">
        DIGITAL MARKETING
      </span>
      <span className="vertical-text">
        DESIGNING
      </span>
      <span className="vertical-text">
        DEVELOPMENT
      </span>
    </div>
  );
};

export default Sidebar;