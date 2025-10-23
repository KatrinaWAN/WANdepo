import React from "react";

export const GameStats = ({ moves, timeLeft, matchedPairs, totalPairs, bestScore, gameLost, level }) => {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = (matchedPairs / totalPairs) * 100;
  
  const timeColor = timeLeft < 30 ? "text-destructive" : timeLeft < 60 ? "text-warning" : "text-accent";
  
  return (
    <div className="space-y-3">
      {level && (
        <div className="text-center">
          <div className="inline-block glass-card rounded-full px-6 py-2">
            <span className="text-sm font-semibold text-muted-foreground">Level</span>
            <span className="text-2xl font-bold text-foreground ml-2">{level}</span>
            <span className="text-sm text-muted-foreground ml-1">/ 10</span>
          </div>
        </div>
      )}
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Moves */}
        <div className="glass-card rounded-2xl p-4 space-y-1">
          <div className="text-muted-foreground text-sm font-medium">Moves</div>
          <div className="text-3xl font-bold text-foreground">{moves}</div>
          {bestScore && (
            <div className="text-xs text-accent">Best: {bestScore.moves}</div>
          )}
        </div>
        
        {/* Time Left */}
        <div className="glass-card rounded-2xl p-4 space-y-1">
          <div className="text-muted-foreground text-sm font-medium">Time Left</div>
          <div className={`text-3xl font-bold ${timeColor}`}>
            {minutes}:{seconds.toString().padStart(2, '0')}
          </div>
          {gameLost && <div className="text-xs text-destructive">Time's Up!</div>}
        </div>
        
        {/* Progress */}
        <div className="glass-card rounded-2xl p-4 space-y-2">
          <div className="text-muted-foreground text-sm font-medium">Progress</div>
          <div className="text-2xl font-bold text-foreground">
            {matchedPairs}/{totalPairs}
          </div>
          <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
            <div 
              className="h-full gradient-primary transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        
        {/* Pairs Found */}
        <div className="glass-card rounded-2xl p-4 space-y-1">
          <div className="text-muted-foreground text-sm font-medium">Pairs Found</div>
          <div className="text-3xl font-bold text-success">{matchedPairs}</div>
          <div className="text-xs text-muted-foreground">of {totalPairs}</div>
        </div>
      </div>
    </div>
  );
};

export default GameStats;
