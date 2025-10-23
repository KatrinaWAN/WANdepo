import React from "react";
import { Button } from "./ui/button";

export const ResumeSessionCard = ({ session, onResume, onDismiss }) => {
  return (
    <div className="glass-card rounded-2xl p-6 space-y-4 animate-bounce-in">
      <div className="flex items-center gap-3">
        <div className="text-3xl">💾</div>
        <div>
          <h3 className="text-xl font-display font-bold text-foreground">
            Continue Last Session?
          </h3>
          <p className="text-sm text-muted-foreground">
            You have an unfinished game
          </p>
        </div>
      </div>

      <div className="glass-card rounded-xl p-4 grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-xs text-muted-foreground">Difficulty</div>
          <div className="text-sm font-semibold text-foreground capitalize">
            {session.difficulty}
          </div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground">Level</div>
          <div className="text-sm font-semibold text-foreground">
            {session.currentLevel}
          </div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground">Mode</div>
          <div className="text-sm font-semibold text-foreground capitalize">
            {session.gameMode}
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="ghost" onClick={onDismiss} className="flex-1">
          Start Fresh
        </Button>
        <Button variant="premium" onClick={onResume} className="flex-1">
          Resume Game
        </Button>
      </div>
    </div>
  );
};

export default ResumeSessionCard;
