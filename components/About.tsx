import React from 'react';

const About: React.FC = () => {
  return (
    <div className="relative z-10 w-full h-full min-h-screen px-8 md:px-16 lg:px-[120px] pt-[25vh] pb-12 grid grid-cols-1 lg:grid-cols-5 grid-rows-[auto_1fr] gap-x-8 gap-y-12 lg:gap-y-[80px]">
      
      {/* Background 'a' - Fixed position */}
      <div className="fixed top-1/2 left-[5%] transform -translate-y-1/2 pointer-events-none select-none z-0">
         <span className="text-[20rem] md:text-[30rem] lg:text-[40rem] font-sans text-outline leading-none font-light block">a</span>
      </div>

      {/* Row 1, Col 1: Title (Unified Style) */}
      <div className="lg:col-start-1 lg:col-span-1 lg:row-start-1 relative z-20">
         <header>
            <h1 className="text-white text-xl md:text-2xl tracking-[0.2em] uppercase font-normal">
                About Us
            </h1>
            <div className="w-12 h-[2px] bg-gray-600 mt-2"></div>
         </header>
      </div>

      {/* Row 2, Cols 2-4: Content */}
      <div className="lg:col-start-2 lg:col-span-3 lg:row-start-2 relative z-10 flex flex-col items-start space-y-8">
            <h3 className="text-3xl md:text-5xl font-medium tracking-wide leading-tight uppercase">
                We are a digital production team.
            </h3>
            <div className="space-y-6 text-gray-400 text-lg md:text-xl font-light leading-relaxed">
                <p>
                    GLEAMY IS A LEADING DESIGN & SOFTWARE DEVELOPMENT AGENCY BASED IN BERLIN. WE HELP STARTUPS & FORTUNE 500 COMPANIES DELIGHT HUMANS ON THE OTHER SIDE OF THE SCREEN.
                    <span className="inline-block w-8 h-4 ml-1 bg-primary transform -skew-x-[20deg]"></span>
                </p>
            </div>
            <div className="pt-4">
                <button className="inline-flex items-center text-lg font-medium relative group w-max cursor-pointer text-white">
                    <span className="relative z-10 mr-2">Contact Us</span>
                    <span className="absolute left-0 bottom-1 w-full h-3 bg-primary/80 transform -skew-x-12 -z-0 group-hover:h-full group-hover:bottom-0 transition-all duration-300"></span>
                </button>
            </div>
      </div>
      
      {/* Col 5 is empty */}
    </div>
  );
};

export default About;