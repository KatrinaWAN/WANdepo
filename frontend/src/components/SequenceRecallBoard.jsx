import React, { useState, useEffect } from "react";

export const SequenceRecallBoard = ({ cards, onComplete, sequenceLength }) => {
  const [phase, setPhase] = useState('showing'); // showing, hidden, recalling
  const [sequence, setSequence] = useState([]);
  const [userSequence, setUserSequence] = useState([]);
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    // Generate random sequence
    const seq = [];
    const cardsCopy = [...cards];
    
    for (let i = 0; i < Math.min(sequenceLength, cards.length); i++) {
      const randomIndex = Math.floor(Math.random() * cardsCopy.length);
      seq.push({ ...cardsCopy[randomIndex], order: i + 1 });
      cardsCopy.splice(randomIndex, 1);
    }
    
    setSequence(seq);
    
    // Show sequence for 4 seconds
    setTimeout(() => {
      setPhase('hidden');
      
      // Countdown before recalling
      const countdownInterval = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(countdownInterval);
            setPhase('recalling');
            return 3;
          }
          return prev - 1;
        });
      }, 1000);
    }, 4000);
  }, [cards, sequenceLength]);

  const handleCardClick = (card) => {
    if (phase !== 'recalling') return;
    
    const newUserSequence = [...userSequence, card];
    setUserSequence(newUserSequence);
    
    // Check if complete
    if (newUserSequence.length === sequence.length) {
      const correct = newUserSequence.every((c, index) => c.id === sequence[index].id);
      setTimeout(() => {
        onComplete(correct, sequence.length);
      }, 500);
    }
  };

  return (
    <div className="space-y-4">
      {phase === 'showing' && (
        <div className="text-center text-xl font-semibold text-accent animate-pulse">
          Memorize the numbered sequence! 🔢
        </div>
      )}
      
      {phase === 'hidden' && (
        <div className="text-center space-y-2">
          <div className="text-xl font-semibold text-muted-foreground">
            Get ready...
          </div>
          <div className="text-6xl font-bold text-accent">{countdown}</div>
        </div>
      )}
      
      {phase === 'recalling' && (
        <div className="text-center text-xl font-semibold text-primary">
          Click in order! ({userSequence.length}/{sequence.length})
        </div>
      )}
      
      <div className="grid grid-cols-4 gap-3">
        {cards.map((card) => {
          const seqCard = sequence.find(s => s.id === card.id);
          const isInSequence = !!seqCard;
          const isClicked = userSequence.some(c => c.id === card.id);
          
          return (
            <button
              key={card.id}
              onClick={() => handleCardClick(card)}
              disabled={phase !== 'recalling'}
              className={`
                aspect-square rounded-xl glass-card relative
                flex items-center justify-center
                transition-all duration-300
                ${isClicked ? 'bg-success/30' : ''}
                ${phase === 'recalling' ? 'hover:scale-105 cursor-pointer' : 'cursor-not-allowed'}
              `}
            >
              {phase === 'showing' && isInSequence && (
                <div className="absolute top-2 right-2 w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center text-sm font-bold">
                  {seqCard.order}
                </div>
              )}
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

export default SequenceRecallBoard;
