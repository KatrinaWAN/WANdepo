import React from "react";
import { soundManager } from "../utils/soundManager";

export const CompactSessionCards = ({ savedSession, onResume, onDismiss, weeklyChallenge, onStartChallenge }) => {
  const handleResume = () => {
    soundManager.buttonTap();
    onResume();
  };

  const handleDismiss = () => {
    soundManager.buttonTap();
    onDismiss();
  };

  const handleChallenge = () => {
    soundManager.buttonTap();
    onStartChallenge();
  };

  return (
    <div className="w-full max-w-md px-4 space-y-2">
      {/* Continue Session */}
      {savedSession && (
        <div className="h-[110px] theme-card rounded-xl p-3">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">💾</span>
            <div>
              <div className="text-sm font-semibold theme-text-primary">Continue Last Session</div>
              <div className="text-xs theme-text-secondary">Level {savedSession.currentLevel} • {savedSession.gameMode}</div>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleResume}
              className="flex-1 h-[40px] bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg text-sm font-semibold transition-transform hover:scale-[1.02] active:scale-100"
            >
              Resume Game
            </button>
            <button
              onClick={handleDismiss}
              className="h-[40px] px-4 theme-card rounded-lg text-sm theme-text-secondary transition-transform hover:scale-[1.02] active:scale-100"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Weekly Challenge */}
      <div className="h-[120px] theme-card rounded-xl p-3 border-2 border-theme-accent/30">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🏆</span>
            <div>
              <div className="text-sm font-semibold theme-text-primary">Weekly Challenge</div>
              <div className="text-xs theme-text-secondary">
                {weeklyChallenge?.difficulty} • Level {weeklyChallenge?.level}
              </div>
            </div>
          </div>
          <div className="text-xs theme-text-secondary">
            {weeklyChallenge?.daysLeft || 7} days left
          </div>
        </div>
        {weeklyChallenge?.bestScore && (
          <div className="text-xs theme-text-secondary mb-2">
            Best: {weeklyChallenge.bestScore.moves} moves
          </div>
        )}
        <button
          onClick={handleChallenge}
          className="w-full h-[40px] bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg text-sm font-semibold transition-transform hover:scale-[1.02] active:scale-100"
        >
          Start Weekly Challenge 🏆
        </button>
      </div>
    </div>
  );
};

export default CompactSessionCards;
