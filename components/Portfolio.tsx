import React from 'react';

const Portfolio: React.FC = () => {
  return (
    <div className="relative w-full h-full min-h-screen px-8 md:px-16 lg:px-[120px] pt-[25vh] pb-12 grid grid-cols-1 lg:grid-cols-5 grid-rows-[auto_1fr] gap-x-8 gap-y-12 lg:gap-y-[80px] overflow-y-auto no-scrollbar bg-black">
      
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none select-none z-0">
         {/* Big 'p' */}
        <div className="absolute top-1/2 left-[5%] transform -translate-y-1/2">
           <span className="text-[20rem] md:text-[30rem] lg:text-[40rem] font-sans text-outline leading-none font-light block">p</span>
        </div>
        
        {/* THE CRE8TIVE */}
        <div className="absolute bottom-[-2%] left-0 w-full text-center md:text-left">
            <span className="font-bold uppercase text-outline block w-full whitespace-nowrap pl-[2vw] text-[12vw] leading-[0.8] tracking-tighter text-transparent">
                THE CRE8TIVE
            </span>
        </div>
      </div>

      {/* Row 1, Col 1: Header (Unified Style) */}
      <div className="lg:col-start-1 lg:col-span-1 lg:row-start-1 relative z-10">
        <header>
            <h1 className="text-white text-xl md:text-2xl tracking-[0.2em] uppercase font-normal">
                Portfolio
            </h1>
            <div className="w-12 h-[2px] bg-gray-600 mt-2"></div>
        </header>
      </div>

      {/* Row 2, Full Width Scroll Container */}
      <div className="lg:col-start-1 lg:col-span-5 lg:row-start-2 relative z-10 -mx-8 md:-mx-16 lg:-mx-[120px] w-auto min-w-0 overflow-visible">
             <div 
                className="flex gap-8 overflow-x-auto py-10 pl-8 md:pl-16 lg:pl-[120px] pr-8 md:pr-16 lg:pr-[120px] items-start"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
             >
                <style>
                    {`
                        .no-scrollbar::-webkit-scrollbar {
                            display: none;
                        }
                    `}
                </style>

                {/* Spacer for LG grid alignment: Width of 1 column in a 5-col grid with 32px gaps and 120px outer padding */}
                {/* Formula: (100vw - (2 * 120px) - (4 * 32px)) / 5 */}
                <div className="hidden lg:block flex-shrink-0" style={{ width: 'calc((100vw - 368px) / 5)' }}></div>

                {/* Item 1 */}
                <article className="group cursor-pointer flex-shrink-0 w-[68vw] md:w-[48vw] lg:w-[25vw] flex flex-col items-center">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-900 mb-8 shadow-2xl hover:shadow-primary/10 transition-shadow duration-500">
                        <img 
                            alt="Gleamy Portfolio website design" 
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out" 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlHAnaFkDnmrNpVvYBGTPOM8ppSpFxV1ts4FixuV4Sof8ZvXLFdwG3jtG9oKjC1ZCIH-Iymb9H5JHZUZAwBK1ALP87ifl6EBH4WAaRYBhtfXxNh-dMO4ly1ummz1rMIVt95frWXSLoYvdoQ5R2KNoFjBLaivwo8787rDIvd0JnZyJPDzrCaF9DUHceonVdd5A0ce6ZvG1hqLZd_Q4GN_C_qPVyKsITX4c0dk4zxDD2ADg7ElFJWHJOFQV8R6A_pXGmb363-0DN49s"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500"></div>
                    </div>
                    <div className="flex flex-col items-center text-center">
                        <h3 className="text-white text-3xl md:text-4xl font-normal mb-3 tracking-wide group-hover:text-primary transition-colors">Gleamy Portfolio</h3>
                        <div className="flex items-center text-sm md:text-base font-medium text-gray-400 uppercase tracking-widest">
                            <span className="text-primary mr-3 text-lg">•</span>
                            <span>UI/UX</span>
                        </div>
                    </div>
                </article>

                 {/* Item 2 */}
                <article className="group cursor-pointer flex-shrink-0 w-[68vw] md:w-[48vw] lg:w-[25vw] flex flex-col items-center">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-900 mb-8 shadow-2xl hover:shadow-primary/10 transition-shadow duration-500">
                         <img 
                            alt="Dark themed NFTs Dashboard interface design" 
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out" 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGu8TtGQ05JJRLPK497kS34f-f8kfur-7fYGIa4PSZJc6KcMGOSftMZWXbTOwzdORIkC-qp0kZp68HpOt4zpafL5KhmDyyOx8ZEn02cftox-J_A3V_lAqf_GnQYtb5-Zx14L8qJ5kSbxnTzeXhUb8W666rRb8-_sSh7urpfLHyeEh4Ey-rdnqrBSziDZEoCLnJt9UmVMr3ofS4KMBf-nDahKy5u2QhlOblCEhW1Sl7kn-iAgs_ks5O6NUA3ruiepCUD1U5E115jh0"
                        />
                    </div>
                    <div className="flex flex-col items-center text-center">
                        <h3 className="text-white text-3xl md:text-4xl font-normal mb-3 tracking-wide group-hover:text-primary transition-colors">NFTs Dashboard</h3>
                        <div className="flex items-center text-sm md:text-base font-medium text-gray-400 uppercase tracking-widest">
                            <span className="text-primary mr-3 text-lg">•</span>
                            <span>Product Design</span>
                        </div>
                    </div>
                </article>

                {/* Item 3 */}
                <article className="group cursor-pointer flex-shrink-0 w-[68vw] md:w-[48vw] lg:w-[25vw] flex flex-col items-center">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-900 mb-8 shadow-2xl hover:shadow-primary/10 transition-shadow duration-500">
                        <img 
                            alt="Fashion portfolio website layout" 
                            className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-700 ease-out" 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPRrLs-X668TcoljIMyJJykglz6nDa36unQTY2-_XqpST95QwcpazTeEIogkH2xBOnpszM1IWJHheuDdXNR1h_vJ5WKs0Y87IY03vBHwSZvVDWlm1lniH37Efs-PNGfp4j6HaSB2AKLEEe3fwhoxkX30DHukS6DBl1lx0Nui6hJ1ohS5ZF6SMHP3G5Yj2bIMnxKqxi14fIQHRyucI4w8O-Stl24Yne_wu8RrbBJpNFrPrX-rPI2N_u94mqkAUjzTkFymWEwk_kSMo"
                        />
                    </div>
                    <div className="flex flex-col items-center text-center">
                        <h3 className="text-white text-3xl md:text-4xl font-normal mb-3 tracking-wide group-hover:text-primary transition-colors">Fashion Editorial</h3>
                        <div className="flex items-center text-sm md:text-base font-medium text-gray-400 uppercase tracking-widest">
                            <span className="text-primary mr-3 text-lg">•</span>
                            <span>Art Direction</span>
                        </div>
                    </div>
                </article>

                {/* Item 4 */}
                <article className="group cursor-pointer flex-shrink-0 w-[68vw] md:w-[48vw] lg:w-[25vw] flex flex-col items-center">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-900 mb-8 shadow-2xl hover:shadow-primary/10 transition-shadow duration-500">
                        <div className="w-full h-full bg-gleamy-gray flex items-center justify-center text-gray-500">
                           <span className="text-sm tracking-widest uppercase">Coming Soon</span>
                        </div>
                    </div>
                    <div className="flex flex-col items-center text-center">
                        <h3 className="text-white text-3xl md:text-4xl font-normal mb-3 tracking-wide group-hover:text-primary transition-colors">Mobile App</h3>
                        <div className="flex items-center text-sm md:text-base font-medium text-gray-400 uppercase tracking-widest">
                            <span className="text-primary mr-3 text-lg">•</span>
                            <span>Mobile</span>
                        </div>
                    </div>
                </article>
             </div>
      </div>

      {/* Col 5 is implicitly empty/covered by the scroll container bleed */}
    </div>
  );
};

export default Portfolio;