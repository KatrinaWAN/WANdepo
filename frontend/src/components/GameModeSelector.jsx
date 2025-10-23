import React from "react";
import { Button } from "./ui/button";
import { GAME_MODES } from "../config/levels";
import { getXPData } from "../utils/progressManager";

export const GameModeSelector = ({ onSelectMode, onBack }) => {
  const xpData = getXPData();
  
  const modes = Object.values(GAME_MODES);

  return (
    <div className="w-full max-w-4xl space-y-6 animate-scale-in">
      {/* Header */}
      <div className="text-center space-y-4">
        <Button
          variant="ghost"
          onClick={onBack}
          className="text-muted-foreground hover:text-foreground mb-4"
        >
          ← Back
        </Button>
        <h1 className="text-4xl md:text-5xl font-display font-bold text-gradient-primary">
          Choose Game Mode
        </h1>
        <p className="text-lg text-muted-foreground">
          Different modes to challenge your brain!
        </p>
      </div>

      {/* Mode Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {modes.map((mode) => {
          const isUnlocked = xpData.level >= mode.unlockLevel;
          
          return (
            <button
              key={mode.id}
              onClick={() => isUnlocked && onSelectMode(mode.id)}
              disabled={!isUnlocked}
              className={`
                glass-card rounded-3xl p-8 space-y-4 text-left
                transform transition-all duration-300
                ${isUnlocked ? "hover:scale-105 hover:shadow-glow cursor-pointer" : "opacity-40 cursor-not-allowed"}
              `}
            >
              <div className="flex items-center justify-between">
                <div className="text-5xl">{mode.icon}</div>
                {!isUnlocked && (
                  <div className="glass-card rounded-full px-3 py-1 text-xs text-muted-foreground">
                    Level {mode.unlockLevel}+
                  </div>
                )}
                {isUnlocked && (
                  <div className="text-3xl">🔓</div>
                )}
              </div>
              
              <div className="space-y-2">
                <h3 className="text-2xl font-display font-bold text-foreground">
                  {mode.name}
                </h3>
                <p className="text-muted-foreground">
                  {mode.description}
                </p>
              </div>
              
              {isUnlocked && (
                <div className="pt-2">
                  <div className="text-sm font-medium text-accent">
                    Play Now →
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Info */}
      <div className="glass-card rounded-2xl p-6 text-center">
        <p className="text-sm text-muted-foreground">
          🌟 Unlock more modes by leveling up! Play games to earn XP.
        </p>
      </div>
    </div>
  );
};

export default GameModeSelector;
