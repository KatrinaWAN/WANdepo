import React from "react";

export const Card = ({ card, isFlipped, isMatched, onClick }) => {
  // Fallback icon if card.icon is missing or undefined
  const displayIcon = card?.icon || '🧠';
  
  return (
    <div 
      className="card-wrapper aspect-square w-full"
      style={{ perspective: '1000px' }}
    >
      <div 
        className={`
          card-flipper relative w-full h-full
          transition-all duration-700 ease-in-out
          cursor-pointer
          ${!isMatched ? 'hover:scale-105 active:scale-95' : 'opacity-75 cursor-not-allowed'}
        `}
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
        onClick={!isMatched ? onClick : undefined}
      >
        {/* BACK FACE - Question Mark */}
        <div 
          className="absolute inset-0 w-full h-full rounded-xl glass-card gradient-primary flex items-center justify-center"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(0deg)',
          }}
        >
          <div className="text-5xl md:text-6xl opacity-40 select-none">
            ?
          </div>
        </div>
        
        {/* FRONT FACE - Icon */}
        <div 
          className={`
            absolute inset-0 w-full h-full rounded-xl flex items-center justify-center
            ${isMatched ? 'gradient-success glow-pulse' : 'glass-card'}
          `}
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <div 
            className="text-5xl md:text-6xl select-none icon-glow"
            style={{
              filter: 'drop-shadow(0 0 12px rgba(255, 255, 255, 0.8)) drop-shadow(0 0 4px rgba(255, 255, 255, 1))',
              textShadow: '0 0 20px rgba(255, 255, 255, 0.7), 0 0 8px rgba(255, 255, 255, 0.9)',
            }}
          >
            {displayIcon}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
