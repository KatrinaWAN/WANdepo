import React from "react";

export const Card = ({ card, isFlipped, isMatched, onClick }) => {
  return (
    <button
      onClick={onClick}
      disabled={isMatched}
      className={`
        relative aspect-square rounded-xl transition-all duration-500
        transform-gpu preserve-3d cursor-pointer ripple-effect
        ${isFlipped ? 'rotate-y-180' : ''}
        ${isMatched ? 'opacity-50 cursor-not-allowed glow-pulse' : 'hover:scale-105 active:scale-95'}
      `}
      style={{
        transformStyle: 'preserve-3d',
        transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
      }}
    >
      {/* Card Back */}
      <div 
        className="absolute inset-0 rounded-xl glass-card backface-hidden gradient-primary flex items-center justify-center"
        style={{
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
        }}
      >
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-4xl md:text-5xl opacity-40">?</div>
        </div>
      </div>
      
      {/* Card Front */}
      <div 
        className={`
          absolute inset-0 rounded-xl flex items-center justify-center
          backface-hidden
          ${isMatched ? 'gradient-success glow-pulse' : 'glass-card'}
        `}
        style={{
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          transform: 'rotateY(180deg)',
        }}
      >
        <div 
          className="text-5xl md:text-6xl"
          style={{
            filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.6)) drop-shadow(0 0 2px rgba(255, 255, 255, 0.8))',
          }}
        >
          {card.icon}
        </div>
      </div>
    </button>
  );
};

export default Card;
