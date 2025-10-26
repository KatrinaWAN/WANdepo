import React from "react";
import { soundManager } from "../utils/soundManager";
import { GAME_MODES } from "../config/levels";
import { getXPData } from "../utils/progressManager";

export const CompactModeSelector = ({ onSelectMode, onBack }) => {
  const xpData = getXPData();
  const modes = Object.values(GAME_MODES);

  const handleSelect = (mode) => {
    soundManager.buttonTap();
    setTimeout(() => onSelectMode(mode), 100);
  };

  return (
    <div className="w-full max-w-md px-4 space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <button
          onClick={onBack}
          className="text-sm theme-text-secondary hover:theme-text-primary transition-colors"
        >
          ← Back
        </button>
        <h2 className="text-lg font-semibold theme-text-primary">Game Modes</h2>
        <div className="w-12" /> {/* Spacer */}
      </div>

      {/* Mode Grid - 2 columns */}
      <div className="grid grid-cols-2 gap-3">
        {modes.map((mode) => {
          const isUnlocked = xpData.level >= mode.unlockLevel;
          
          return (
            <button
              key={mode.id}
              onClick={() => isUnlocked && handleSelect(mode.id)}
              disabled={!isUnlocked}
              className={`
                h-[140px] theme-card rounded-xl p-3
                flex flex-col items-center justify-center gap-2
                transition-all duration-200
                ${isUnlocked ? 'hover:scale-105 active:scale-100' : 'opacity-50 cursor-not-allowed blur-[1px]'}
              `}
            >
              {/* Icon */}
              <div className="text-3xl">{mode.icon}</div>
              
              {/* Title */}
              <div className="text-sm font-semibold theme-text-primary text-center leading-tight">
                {mode.name}
              </div>
              
              {/* Lock indicator */}
              {!isUnlocked && (
                <div className="text-xs theme-text-secondary mt-1">
                  🔒 Lvl {mode.unlockLevel}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CompactModeSelector;
