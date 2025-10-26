import React from "react";

export const CompactGameHeader = ({ onBack, onRetry, levelInfo }) => {
  return (
    <header className="h-[50px] theme-card border-b border-theme-card-border backdrop-blur-md">
      <div className="max-w-md mx-auto px-4 h-full flex items-center justify-between">
        {/* Left: Back Button */}
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full theme-card flex items-center justify-center transition-all hover:scale-110 active:scale-95"
        >
          <span className="text-lg">←</span>
        </button>

        {/* Center: Level Info */}
        <div className="text-sm font-semibold theme-text-primary text-center">
          {levelInfo || 'Memory Master'}
        </div>

        {/* Right: Retry Button */}
        <button
          onClick={onRetry}
          className="w-10 h-10 rounded-full theme-card flex items-center justify-center transition-all hover:scale-110 active:scale-95"
        >
          <span className="text-lg">↻</span>
        </button>
      </div>
    </header>
  );
};

export default CompactGameHeader;
