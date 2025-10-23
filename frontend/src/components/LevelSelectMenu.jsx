import React from "react";
import { Button } from "./ui/button";
import { isLevelUnlocked, getLevelScore } from "../utils/progressManager";

export const LevelSelectMenu = ({ difficulty, onSelectLevel, onBack, theme }) => {
  const difficultyNames = {
    easy: "Easy",
    medium: "Medium",
    hard: "Hard",
  };

  return (
    <div className="w-full max-w-5xl space-y-6 animate-scale-in">
      {/* Header */}
      <div className="text-center space-y-4">
        <Button
          variant="ghost"
          onClick={onBack}
          className="text-muted-foreground hover:text-foreground mb-4"
        >
          ← Back to Menu
        </Button>
        <h1 className="text-4xl md:text-5xl font-display font-bold text-gradient-primary">
          {difficultyNames[difficulty]} Levels
        </h1>
        <p className="text-lg text-muted-foreground">
          Complete levels to unlock new challenges!
        </p>
      </div>

      {/* Level Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((level) => {
          const unlocked = isLevelUnlocked(difficulty, level);
          const score = getLevelScore(difficulty, level);
          const completed = score !== null;

          return (
            <button
              key={level}
              onClick={() => unlocked && onSelectLevel(level)}
              disabled={!unlocked}
              className={`
                glass-card rounded-2xl p-6 space-y-3
                transform transition-all duration-300
                ${unlocked ? "hover:scale-105 hover:shadow-glow cursor-pointer" : "opacity-40 cursor-not-allowed"}
                ${completed ? "border-2 border-success/50" : ""}
                relative overflow-hidden
              `}
              style={{
                background: unlocked ? theme.cardGradient : 'hsl(var(--muted))',
              }}
            >
              {/* Level Number */}
              <div className="text-4xl font-display font-bold text-foreground">
                {level}
              </div>

              {/* Lock/Unlock Icon */}
              <div className="text-2xl">
                {unlocked ? (
                  completed ? "✅" : "🔓"
                ) : (
                  "🔒"
                )}
              </div>

              {/* Best Score */}
              {completed && score && (
                <div className="text-xs text-foreground/80 space-y-1">
                  <div>🎯 {score.moves} moves</div>
                  {score.perfect && (
                    <div className="text-success font-semibold">⭐ Perfect</div>
                  )}
                </div>
              )}

              {/* Level Label */}
              <div className="text-xs text-foreground/60">
                Level {level}
              </div>
            </button>
          );
        })}
      </div>

      {/* Progress Summary */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h3 className="text-xl font-display font-semibold text-foreground">
          Your Progress
        </h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(l => getLevelScore(difficulty, l)).length}
            </div>
            <div className="text-sm text-muted-foreground">Completed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(l => getLevelScore(difficulty, l)?.perfect).length}
            </div>
            <div className="text-sm text-muted-foreground">Perfect</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(l => isLevelUnlocked(difficulty, l)).length}
            </div>
            <div className="text-sm text-muted-foreground">Unlocked</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LevelSelectMenu;
