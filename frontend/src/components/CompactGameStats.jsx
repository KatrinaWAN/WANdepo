import React from "react";

export const CompactGameStats = ({ moves, timeLeft, matchedPairs, totalPairs, bestScore, level, totalTime }) => {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = (matchedPairs / totalPairs) * 100;
  
  // Calculate time color based on percentage
  const timePercent = (timeLeft / totalTime) * 100;
  let timeColor = 'text-cyan-400';
  if (timePercent < 20) timeColor = 'text-red-500';
  else if (timePercent < 50) timeColor = 'text-yellow-500';

  return (
    <div className="w-full max-w-md px-4 space-y-2">
      {/* Level Indicator */}
      {level && (
        <div className="text-center">
          <div className="inline-block theme-card rounded-full px-4 py-1">
            <span className="text-xs theme-text-secondary">Level</span>
            <span className="text-lg font-bold theme-text-primary ml-2">{level}</span>
            <span className="text-xs theme-text-secondary ml-1">/ 10</span>
          </div>
        </div>
      )}
      
      {/* Stats Grid - 2x2 */}
      <div className="grid grid-cols-2 gap-2">
        {/* Moves */}
        <div className="h-[65px] theme-card rounded-xl p-3 border border-theme-card-border">
          <div className="text-xs theme-text-secondary font-medium">Moves</div>
          <div className="text-2xl font-bold theme-text-primary mt-1">{moves}</div>
          {bestScore && (
            <div className="text-[10px] text-theme-accent">Best: {bestScore.moves}</div>
          )}
        </div>
        
        {/* Time Left */}
        <div className="h-[65px] theme-card rounded-xl p-3 border border-theme-card-border">
          <div className="text-xs theme-text-secondary font-medium">Time Left</div>
          <div className={`text-2xl font-bold ${timeColor} mt-1`}>
            {minutes}:{seconds.toString().padStart(2, '0')}
          </div>
        </div>
        
        {/* Progress */}
        <div className="h-[65px] theme-card rounded-xl p-3 border border-theme-card-border">
          <div className="text-xs theme-text-secondary font-medium">Progress</div>
          <div className="text-xl font-bold theme-text-primary mt-1">
            {matchedPairs}/{totalPairs}
          </div>
          <div className="w-full bg-gray-700/30 rounded-full h-1 mt-1 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        
        {/* Pairs Found */}
        <div className="h-[65px] theme-card rounded-xl p-3 border border-theme-card-border">
          <div className="text-xs theme-text-secondary font-medium">Pairs Found</div>
          <div className="text-2xl font-bold text-green-500 mt-1">{matchedPairs}</div>
          <div className="text-[10px] theme-text-secondary">of {totalPairs}</div>
        </div>
      </div>
    </div>
  );
};

export default CompactGameStats;
