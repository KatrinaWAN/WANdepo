import React, { useState, useEffect } from "react";
import { playTone, COGNITIVE_MODES } from "../config/cognitiveModes";

export const SoundMemoryBoard = ({ cards, flippedCards, matchedCards, onCardClick }) => {
  const [cardTones, setCardTones] = useState({});

  useEffect(() => {
    // Assign random tones to cards
    const toneNotes = COGNITIVE_MODES.sound.toneNotes;
    const tones = {};
    
    cards.forEach((card, index) => {
      // Pair cards with same tone
      const pairIndex = Math.floor(index / 2);
      tones[card.id] = toneNotes[pairIndex % toneNotes.length];
    });
    
    setCardTones(tones);
  }, [cards]);

  const handleCardClick = (cardId) => {
    // Play tone
    if (cardTones[cardId]) {
      playTone(cardTones[cardId]);
    }
    onCardClick(cardId);
  };

  return (
    <div className="space-y-4">
      <div className="text-center text-xl font-semibold text-accent">
        🔊 Listen and match cards by their sounds!
      </div>
      
      <div className="grid grid-cols-4 gap-3">
        {cards.map((card) => {
          const isFlipped = flippedCards.includes(card.id);
          const isMatched = matchedCards.includes(card.id);
          
          return (
            <button
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              disabled={isMatched}
              className={`
                aspect-square rounded-xl transition-all duration-300
                ${isMatched ? 'opacity-50 gradient-success' : 'glass-card gradient-primary'}
                ${!isMatched ? 'hover:scale-105 cursor-pointer' : 'cursor-not-allowed'}
                flex items-center justify-center
              `}
            >
              {(isFlipped || isMatched) ? (
                <div 
                  className="text-5xl"
                  style={{
                    filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.6)) drop-shadow(0 0 2px rgba(255, 255, 255, 0.8))',
                  }}
                >
                  {card.icon}
                </div>
              ) : (
                <div className="text-5xl">🔊</div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SoundMemoryBoard;
