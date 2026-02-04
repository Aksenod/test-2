import React from 'react';

interface MarqueeStripProps {
  items: string[];
  separatorColor?: string;
  reverse?: boolean;
}

const MarqueeStrip: React.FC<MarqueeStripProps> = ({ 
  items, 
  separatorColor = "text-primary",
  reverse = false
}) => {
  // Duplicate items 2 times for seamless -50% animation
  const duplicatedItems = [...items, ...items];

  return (
    <div className={`flex whitespace-nowrap ${reverse ? 'animate-marqueeReverse' : 'animate-marquee'}`}>
      {duplicatedItems.map((item, index) => (
        <React.Fragment key={index}>
          <span className="mx-4 text-2xl md:text-3xl font-bold tracking-widest">{item}</span>
          <span className={`mx-4 text-2xl ${separatorColor}`}>•</span>
        </React.Fragment>
      ))}
    </div>
  );
};

export default MarqueeStrip;