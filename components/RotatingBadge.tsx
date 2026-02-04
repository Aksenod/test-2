import React from 'react';

interface RotatingBadgeProps {
  text: string;
  size?: number;
  textSize?: number;
  textTracking?: string;
  circleRadius?: number;
  children?: React.ReactNode;
}

const RotatingBadge: React.FC<RotatingBadgeProps> = ({ 
  text, 
  size = 100, 
  textSize = 10,
  textTracking = "0.2em",
  circleRadius = 37,
  children
}) => {
  // Calculate center based on size
  const center = size / 2;
  const uniqueId = `circlePath-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg 
        className="absolute w-full h-full animate-spinSlow" 
        viewBox={`0 0 ${size} ${size}`}
      >
        <path 
          id={uniqueId}
          d={`M ${center}, ${center} m -${circleRadius}, 0 a ${circleRadius},${circleRadius} 0 1,1 ${circleRadius * 2},0 a ${circleRadius},${circleRadius} 0 1,1 -${circleRadius * 2},0`} 
          fill="transparent" 
        />
        <text className="fill-white font-medium uppercase" style={{ fontSize: textSize, letterSpacing: textTracking }}>
          <textPath startOffset="0%" xlinkHref={`#${uniqueId}`}>
            {text}
          </textPath>
        </text>
      </svg>
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default RotatingBadge;