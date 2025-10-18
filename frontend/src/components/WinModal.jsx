import React, { useEffect, useState } from "react";
import { Button } from "./ui/button";

export const WinModal = ({ moves, timeUsed, difficulty, onPlayAgain, onMenu, isNewBest }) => {
  const [show, setShow] = useState(false);
  
  useEffect(() => {
    setShow(true);
  }, []);
  
  const minutes = Math.floor(timeUsed / 60);
  const seconds = timeUsed % 60;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm animate-scale-in">
      <div className={`glass-card rounded-3xl p-8 max-w-md w-full mx-4 space-y-6 transform transition-all duration-500 ${
        show ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
      }`}>
        {/* Confetti Effect */}
        <div className="text-center space-y-4">
          <div className="flex justify-center gap-2 text-5xl mb-4">
            <span className="animate-bounce">🎉</span>
            <span className="animate-bounce animation-delay-200">🎊</span>
            <span className="animate-bounce animation-delay-400">✨</span>
          </div>
          
          <h2 className="text-4xl font-display font-bold text-gradient-primary">
            {isNewBest ? "New Best Score!" : "You Won!"}
          </h2>
          
          <p className="text-lg text-muted-foreground">
            Congratulations! You completed the {difficulty} level.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-card rounded-xl p-4 text-center space-y-1">
            <div className="text-muted-foreground text-sm">Moves</div>
            <div className="text-3xl font-bold text-foreground">{moves}</div>
          </div>
          
          <div className="glass-card rounded-xl p-4 text-center space-y-1">
            <div className="text-muted-foreground text-sm">Time</div>
            <div className="text-3xl font-bold text-accent">
              {minutes}:{seconds.toString().padStart(2, '0')}
            </div>
          </div>
        </div>

        {isNewBest && (
          <div className="glass-card rounded-xl p-4 text-center gradient-success">
            <div className="text-lg font-semibold text-foreground flex items-center justify-center gap-2">
              <span>🏆</span>
              <span>Personal Best!</span>
              <span>🏆</span>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            variant="ghost"
            size="lg"
            onClick={onMenu}
            className="flex-1 text-foreground"
          >
            Menu
          </Button>
          <Button
            variant="premium"
            size="lg"
            onClick={onPlayAgain}
            className="flex-1"
          >
            Play Again
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WinModal;
