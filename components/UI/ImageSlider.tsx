"use client";
import React, { useState, useRef, useEffect } from 'react';

interface ImageSliderProps {
  beforeImage?: string;
  afterImage?: string;
  imageUrl?: string;
  isSideBySide?: boolean;
}

const ImageSlider: React.FC<ImageSliderProps> = ({ beforeImage, afterImage, imageUrl, isSideBySide }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  const onMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const onTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const onMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
      window.addEventListener('touchmove', onTouchMove);
      window.addEventListener('touchend', onMouseUp);
    } else {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onMouseUp);
    };
  }, [isDragging]);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full overflow-hidden select-none cursor-ew-resize rounded-3xl"
      onMouseDown={(e) => {
        setIsDragging(true);
        handleMove(e.clientX);
      }}
      onTouchStart={(e) => {
        setIsDragging(true);
        handleMove(e.touches[0].clientX);
      }}
    >
      {/* After Image (Background / Right Side) */}
      <div className="absolute inset-0 overflow-hidden">
        {isSideBySide ? (
          <img src={imageUrl || afterImage} alt="After" className="absolute top-0 right-0 w-[200%] h-full max-w-none object-cover" draggable="false" />
        ) : (
          <img src={afterImage} alt="After" className="w-full h-full object-cover" draggable="false" />
        )}
        <div className="absolute top-4 right-4 bg-slate-900/80 text-white px-3 py-1 rounded-full text-sm font-bold backdrop-blur-sm z-10 pointer-events-none">
          AFTER
        </div>
      </div>

      {/* Before Image (Foreground / Left Side, clipped) */}
      <div 
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        {isSideBySide ? (
          <img src={imageUrl || beforeImage} alt="Before" className="absolute top-0 left-0 w-[200%] h-full max-w-none object-cover" draggable="false" />
        ) : (
          <img src={beforeImage} alt="Before" className="w-full h-full object-cover" draggable="false" />
        )}
        <div className="absolute top-4 left-4 bg-white/90 text-slate-900 px-3 py-1 rounded-full text-sm font-bold backdrop-blur-sm z-10 pointer-events-none">
          BEFORE
        </div>
      </div>

      {/* Slider Line & Handle */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white z-20 shadow-[0_0_10px_rgba(0,0,0,0.5)]"
        style={{ left: `calc(${sliderPosition}% - 2px)` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-slate-200">
          <div className="flex gap-1.5">
            <div className="w-0.5 h-4 bg-slate-400 rounded-full"></div>
            <div className="w-0.5 h-4 bg-slate-400 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageSlider;
