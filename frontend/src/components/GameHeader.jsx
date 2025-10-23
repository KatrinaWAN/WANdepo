import React from "react";
import { Button } from "./ui/button";

export const GameHeader = ({ onReset, onMenu, showControls, levelInfo }) => {
  return (
    <header className="w-full border-b border-border/50 glass-card">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center text-2xl shadow-lg">
            🧠
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-display font-bold text-gradient-primary">
              Memory Master
            </h1>
            {levelInfo && (
              <p className="text-xs text-accent font-semibold">{levelInfo}</p>
            )}
            {!levelInfo && (
              <p className="text-xs text-muted-foreground">Match the pairs to win!</p>
            )}
          </div>
        </div>
        
        {showControls && (
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={onMenu} className="text-foreground">
              Levels
            </Button>
            <Button variant="premium" size="sm" onClick={onReset}>
              Retry
            </Button>
          </div>
        )}
      </div>
    </header>
  );
};

export default GameHeader;
