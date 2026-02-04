import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <main className="relative w-full h-full min-h-screen px-8 md:px-16 lg:px-[120px] pt-[30vh] pb-12 grid grid-cols-1 lg:grid-cols-5 grid-rows-[auto_1fr] gap-x-8 gap-y-12 lg:gap-y-[80px] pointer-events-none">
      
      {/* Background Large 'g' - Fixed position remains unchanged */}
      <div className="fixed top-1/2 left-[5%] transform -translate-y-1/2 pointer-events-none select-none z-0">
        <span className="text-[20rem] md:text-[30rem] lg:text-[40rem] font-sans text-outline leading-none font-light block">g</span>
      </div>

      {/* Row 1: Empty on Home (per requirements) */}
      <div className="hidden lg:block lg:col-span-5 lg:row-start-1">
        {/* Intentionally empty to maintain grid structure */}
      </div>

      {/* Row 2, Cols 2-4: Main Headlines */}
      <div className="relative z-10 lg:col-start-2 lg:col-span-3 lg:row-start-2 flex flex-col justify-start pointer-events-auto">
        <h1 className="text-[5vw] font-normal tracking-tight leading-[1.1] text-left">
          <span className="block text-white">
            Brand.<span className="text-gray-500">Design.Product.</span>
          </span>
          <span className="block mt-2 whitespace-nowrap">
            In-House&nbsp;Development.
          </span>
          <span className="block mt-2 text-primary">
            & More
          </span>
        </h1>
      </div>
      
      {/* Col 5 is implicitly empty */}
    </main>
  );
};

export default HeroSection;