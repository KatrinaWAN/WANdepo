import React from "react";
import Card from "./Card";

const GRID_CONFIGS = {
  easy: "grid-cols-4",
  medium: "grid-cols-4",
  hard: "grid-cols-6",
};

export const GameBoard = ({ cards, flippedCards, matchedCards, onCardClick, difficulty }) => {
  const gridClass = GRID_CONFIGS[difficulty] || "grid-cols-4";
  
  return (
    <div className="glass-card rounded-3xl p-6 md:p-8">
      <div className={`grid ${gridClass} gap-3 md:gap-4 w-full`}>
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            isFlipped={flippedCards.includes(card.id) || matchedCards.includes(card.id)}
            isMatched={matchedCards.includes(card.id)}
            onClick={() => onCardClick(card.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default GameBoard;
