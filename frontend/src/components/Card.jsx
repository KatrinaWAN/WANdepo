import React from "react";

export const Card = ({ card, isFlipped, isMatched, onClick }) => {
  // Fallback icon if card.icon is missing
  const displayIcon = card?.icon || '🧠';
  
  return (
    <button
      onClick={onClick}
      disabled={isMatched}
      className={`
        relative aspect-square rounded-xl
        transition-all duration-500 ease-in-out
        cursor-pointer ripple-effect
        ${isMatched ? 'opacity-50 cursor-not-allowed glow-pulse' : 'hover:scale-105 active:scale-95'}
      `}
      style={{
        transformStyle: 'preserve-3d',
        transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        perspective: '1000px',
      }}
    >
      {/* Card Back (Question Mark Side) */}
      <div 
        className="absolute inset-0 rounded-xl glass-card gradient-primary flex items-center justify-center"
        style={{
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          transform: 'rotateY(0deg)',
        }}
      >
        <div className="text-4xl md:text-5xl opacity-40 select-none">
          ?
        </div>
      </div>
      
      {/* Card Front (Icon Side) */}
      <div 
        className={`
          absolute inset-0 rounded-xl flex items-center justify-center
          ${isMatched ? 'gradient-success glow-pulse' : 'glass-card'}
        `}
        style={{
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          transform: 'rotateY(180deg)',
        }}
      >
        <div 
          className="text-5xl md:text-6xl select-none"
          style={{
            filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.6)) drop-shadow(0 0 2px rgba(255, 255, 255, 0.8))',
            textShadow: '0 0 10px rgba(255, 255, 255, 0.5)',
          }}
        >
          {displayIcon}
        </div>
      </div>
    </button>
  );
};

export default Card;
