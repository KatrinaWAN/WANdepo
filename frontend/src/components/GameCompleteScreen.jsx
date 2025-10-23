import React from "react";
import { Button } from "./ui/button";
import { getTotalStats } from "../utils/progressManager";

export const GameCompleteScreen = ({ difficulty, onMenu, onPlayAgain }) => {
  const stats = getTotalStats(difficulty);
  const totalMinutes = Math.floor(stats.totalTime / 60);
  const totalSeconds = stats.totalTime % 60;
  const accuracy = stats.levelsCompleted > 0 
    ? Math.round((stats.perfectLevels / stats.levelsCompleted) * 100) 
    : 0;

  const difficultyNames = {
    easy: "Easy",
    medium: "Medium",
    hard: "Hard",
  };

  return (
    <div className="w-full max-w-3xl space-y-8 animate-scale-in">
      {/* Celebration Header */}
      <div className="text-center space-y-6">
        <div className="flex justify-center gap-3 text-6xl mb-6">
          <span className="animate-bounce">🎉</span>
          <span className="animate-bounce animation-delay-200">🎊</span>
          <span className="animate-bounce animation-delay-400">🎆</span>
          <span className="animate-bounce animation-delay-600">🏆</span>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-display font-bold text-gradient-primary">
          Memory Master!
        </h1>
        
        <p className="text-xl md:text-2xl text-foreground">
          You've completed all {difficultyNames[difficulty]} levels!
        </p>
      </div>

      {/* Stats Grid */}
      <div className="glass-card rounded-3xl p-8 space-y-6">
        <h2 className="text-2xl font-display font-bold text-center text-foreground mb-6">
          Final Statistics
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-card rounded-xl p-6 text-center space-y-2">
            <div className="text-4xl mb-2">🎯</div>
            <div className="text-3xl font-bold text-foreground">{stats.totalMoves}</div>
            <div className="text-sm text-muted-foreground">Total Moves</div>
          </div>
          
          <div className="glass-card rounded-xl p-6 text-center space-y-2">
            <div className="text-4xl mb-2">⏱️</div>
            <div className="text-3xl font-bold text-accent">
              {totalMinutes}:{totalSeconds.toString().padStart(2, '0')}
            </div>
            <div className="text-sm text-muted-foreground">Total Time</div>
          </div>
          
          <div className="glass-card rounded-xl p-6 text-center space-y-2">
            <div className="text-4xl mb-2">⭐</div>
            <div className="text-3xl font-bold text-success">{stats.perfectLevels}</div>
            <div className="text-sm text-muted-foreground">Perfect Levels</div>
          </div>
          
          <div className="glass-card rounded-xl p-6 text-center space-y-2">
            <div className="text-4xl mb-2">🏅</div>
            <div className="text-3xl font-bold text-primary">{accuracy}%</div>
            <div className="text-sm text-muted-foreground">Accuracy</div>
          </div>
        </div>
      </div>

      {/* Achievement Badges */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h3 className="text-xl font-display font-semibold text-foreground text-center">
          Achievements Unlocked
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <div className="glass-card rounded-xl p-4 text-center">
            <div className="text-3xl mb-2">🏆</div>
            <div className="text-sm font-semibold text-foreground">Completionist</div>
          </div>
          {stats.perfectLevels >= 5 && (
            <div className="glass-card rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">🧠</div>
              <div className="text-sm font-semibold text-foreground">Memory Master</div>
            </div>
          )}
          {accuracy >= 50 && (
            <div className="glass-card rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">✨</div>
              <div className="text-sm font-semibold text-foreground">Sharp Mind</div>
            </div>
          )}
          {stats.levelsCompleted === 10 && (
            <div className="glass-card rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">🌟</div>
              <div className="text-sm font-semibold text-foreground">All Levels</div>
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <Button
          variant="ghost"
          size="lg"
          onClick={onMenu}
          className="flex-1 text-foreground"
        >
          Back to Menu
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
  );
};

export default GameCompleteScreen;
