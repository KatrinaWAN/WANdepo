import React, { useState, useEffect } from "react";
import { playTone } from "../config/cognitiveModes";

export const PatternMemoryBoard = ({ cards, onComplete, flashDuration }) => {
  const [phase, setPhase] = useState('showing'); // showing, hidden, reproducing
  const [pattern, setPattern] = useState([]);
  const [userPattern, setUserPattern] = useState([]);
  const [showCards, setShowCards] = useState(true);

  useEffect(() => {
    // Generate random pattern (30% of cards)
    const patternSize = Math.ceil(cards.length * 0.3);
    const selectedCards = [];
    const cardsCopy = [...cards];
    
    for (let i = 0; i < patternSize; i++) {
      const randomIndex = Math.floor(Math.random() * cardsCopy.length);
      selectedCards.push(cardsCopy[randomIndex].id);
      cardsCopy.splice(randomIndex, 1);
    }
    
    setPattern(selectedCards);
    
    // Hide pattern after flash duration
    setTimeout(() => {
      setShowCards(false);
      setPhase('hidden');
      setTimeout(() => {
        setPhase('reproducing');
      }, 500);
    }, flashDuration);
  }, [cards, flashDuration]);

  const handleCardClick = (cardId) => {
    if (phase !== 'reproducing') return;
    
    const newUserPattern = [...userPattern, cardId];
    setUserPattern(newUserPattern);
    
    // Check if complete
    if (newUserPattern.length === pattern.length) {
      const correct = newUserPattern.every((id, index) => id === pattern[index]);
      setTimeout(() => {
        onComplete(correct, newUserPattern.length);
      }, 500);
    }
  };

  return (
    <div className="space-y-4">
      {phase === 'showing' && (
        <div className="text-center text-xl font-semibold text-accent animate-pulse">
          Memorize the glowing pattern! ✨
        </div>
      )}
      
      {phase === 'hidden' && (
        <div className="text-center text-xl font-semibold text-muted-foreground">
          Pattern hidden... Get ready!
        </div>
      )}
      
      {phase === 'reproducing' && (
        <div className="text-center text-xl font-semibold text-primary">
          Click the cards in the same pattern! ({userPattern.length}/{pattern.length})
        </div>
      )}
      
      <div className="grid grid-cols-4 gap-3">
        {cards.map((card) => {
          const isInPattern = pattern.includes(card.id);
          const isSelected = userPattern.includes(card.id);
          const shouldGlow = phase === 'showing' && isInPattern;
          
          return (
            <button
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              disabled={phase !== 'reproducing'}
              className={`
                aspect-square rounded-xl glass-card
                flex items-center justify-center
                transition-all duration-300
                ${shouldGlow ? 'ring-4 ring-accent shadow-glow-accent animate-pulse-glow' : ''}
                ${isSelected ? 'bg-success/30' : ''}
                ${phase === 'reproducing' ? 'hover:scale-105 cursor-pointer' : 'cursor-not-allowed'}
              `}
            >
              <div 
                className="text-5xl"
                style={{
                  filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.6)) drop-shadow(0 0 2px rgba(255, 255, 255, 0.8))',
                }}
              >
                {card.icon}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PatternMemoryBoard;
