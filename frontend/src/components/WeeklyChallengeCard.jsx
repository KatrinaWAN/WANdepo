import React from "react";
import { Button } from "./ui/button";
import { getWeeklyChallenge } from "../utils/adaptiveSystem";
import { LEVEL_CONFIGS } from "../config/levels";

export const WeeklyChallengeCard = ({ onStart }) => {
  const challenge = getWeeklyChallenge();
  const levelConfig = LEVEL_CONFIGS[challenge.difficulty]?.[challenge.level - 1];
  
  const daysLeft = () => {
    const now = new Date();
    const start = new Date(challenge.startDate);
    const daysPassed = Math.floor((now - start) / (1000 * 60 * 60 * 24));
    return Math.max(0, 7 - daysPassed);
  };

  return (
    <div className="glass-card rounded-3xl p-6 space-y-4 border-2 border-accent/50">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-4xl">🏆</div>
          <div>
            <h3 className="text-2xl font-display font-bold text-gradient-primary">
              Weekly Challenge
            </h3>
            <p className="text-sm text-muted-foreground">
              {daysLeft()} days remaining
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-muted-foreground">Resets Monday</div>
          {challenge.bestScore && (
            <div className="text-sm font-semibold text-accent">
              Best: {challenge.bestScore.moves} moves
            </div>
          )}
        </div>
      </div>

      {levelConfig && (
        <div className="glass-card rounded-xl p-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-xs text-muted-foreground">Difficulty</div>
              <div className="text-sm font-semibold text-foreground capitalize">
                {challenge.difficulty}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Level</div>
              <div className="text-sm font-semibold text-foreground">
                {challenge.level}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Grid</div>
              <div className="text-sm font-semibold text-foreground">
                {levelConfig.rows}×{levelConfig.cols}
              </div>
            </div>
          </div>
        </div>
      )}

      <Button 
        variant="premium" 
        size="lg" 
        onClick={onStart}
        className="w-full"
      >
        Start Weekly Challenge 🏆
      </Button>
    </div>
  );
};

export default WeeklyChallengeCard;
