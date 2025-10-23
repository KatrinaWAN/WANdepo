import React from "react";
import { Button } from "./ui/button";
import { getXPData, calculatePlayerLevel, getXPForNextLevel } from "../utils/progressManager";
import { GAME_MODES } from "../config/levels";

export const ProfileBar = ({ onClick }) => {
  const xpData = getXPData();
  const currentLevelXP = xpData.level > 1 ? getXPForNextLevel(xpData.level - 1) : 0;
  const nextLevelXP = getXPForNextLevel(xpData.level);
  const xpProgress = ((xpData.totalXP - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;

  return (
    <button
      onClick={onClick}
      className="glass-card rounded-2xl p-4 hover:scale-[1.02] transition-all duration-300 w-full"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-xl font-bold">
            {xpData.level}
          </div>
          <div className="text-left">
            <div className="text-sm font-semibold text-foreground">Level {xpData.level}</div>
            <div className="text-xs text-muted-foreground">Memory Master</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-accent">{xpData.totalXP} XP</div>
          {xpData.dailyStreak > 0 && (
            <div className="text-xs text-success flex items-center gap-1">
              <span>🔥</span>
              <span>{xpData.dailyStreak} day streak</span>
            </div>
          )}
        </div>
      </div>
      
      {/* XP Progress Bar */}
      <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
        <div 
          className="h-full gradient-primary transition-all duration-500 breathing"
          style={{ width: `${Math.min(xpProgress, 100)}%` }}
        />
      </div>
      <div className="text-xs text-muted-foreground mt-1 text-right">
        {nextLevelXP - xpData.totalXP} XP to level {xpData.level + 1}
      </div>
    </button>
  );
};

export default ProfileBar;
