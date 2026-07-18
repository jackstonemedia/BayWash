"use client";
import React from 'react';

interface WaveDividerProps {
  fill?: string;
  position?: 'top' | 'bottom';
}

export const WaveDivider: React.FC<WaveDividerProps> = ({ fill = "fill-slate-900", position = "bottom" }) => {
  return (
    <div className={`absolute ${position === 'bottom' ? 'bottom-0' : 'top-0'} left-0 w-full overflow-hidden leading-[0] z-20 h-[60px] md:h-[100px] ${position === 'top' ? 'rotate-180' : ''}`}>
      <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1440 100" xmlns="http://www.w3.org/2000/svg">
        <path className={fill} d="M 0 65 C 120 65, 120 35, 240 35 S 360 65, 480 65 S 600 35, 720 35 S 840 65, 960 65 S 1080 35, 1200 35 S 1320 65, 1440 65 L 1440 100 L 0 100 Z"></path>
      </svg>
    </div>
  );
};
