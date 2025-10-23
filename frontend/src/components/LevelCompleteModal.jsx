import React, { useEffect, useState } from "react";
import { Button } from "./ui/button";

export const LevelCompleteModal = ({ 
  level, 
  moves, 
  timeUsed, 
  difficulty,
  achievements,
  isNewBest,
  onNextLevel, 
  onRetry,
  onMenu,
  hasNextLevel,
  xpGained,
  neuroBotMessage,
}) => {
  const [show, setShow] = useState(false);
  
  useEffect(() => {
    setShow(true);
  }, []);
  
  const minutes = Math.floor(timeUsed / 60);
  const seconds = timeUsed % 60;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm animate-scale-in">
      <div className={`glass-card rounded-3xl p-8 max-w-md w-full mx-4 space-y-6 transform transition-all duration-500 ${
        show ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
      }`}>
        {/* Celebration */}
        <div className="text-center space-y-4">
          <div className="flex justify-center gap-2 text-5xl mb-4">
            <span className="animate-bounce">🎉</span>
            <span className="animate-bounce animation-delay-200">✨</span>
            <span className="animate-bounce animation-delay-400">🏆</span>
          </div>
          
          <h2 className="text-4xl font-display font-bold text-gradient-primary">
            Level {level} Complete!
          </h2>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-card rounded-xl p-4 text-center space-y-1">
            <div className="text-muted-foreground text-sm">Moves</div>
            <div className="text-3xl font-bold text-foreground">{moves}</div>
          </div>
          
          <div className="glass-card rounded-xl p-4 text-center space-y-1">
            <div className="text-muted-foreground text-sm">Time</div>
            <div className="text-3xl font-bold text-accent">
              {minutes}:{seconds.toString().padStart(2, '0')}
            </div>
          </div>
        </div>

        {/* XP Gained */}
        {xpGained && (
          <div className="glass-card rounded-xl p-4 text-center gradient-primary">
            <div className="text-sm text-foreground/80 mb-1">XP Earned</div>
            <div className="text-3xl font-bold text-foreground">
              +{xpGained.xpGained} XP
            </div>
            {xpGained.bonusXP > 0 && (
              <div className="text-xs text-foreground/60 mt-1">
                (includes +{xpGained.bonusXP} bonus)
              </div>
            )}
          </div>
        )}

        {/* NeuroBot Message */}
        {neuroBotMessage && (
          <div className="glass-card rounded-xl p-4">
            <div className="flex items-start gap-3">
              <div className="text-2xl">🤖</div>
              <div className="flex-1">
                <div className="text-xs font-semibold text-accent mb-1">NeuroBot</div>
                <div className="text-sm text-foreground">{neuroBotMessage}</div>
              </div>
            </div>
          </div>
        )}

        {/* Achievements */}
        {achievements && achievements.length > 0 && (
          <div className="space-y-2">
            {achievements.map((achievement, index) => (
              <div 
                key={index}
                className="glass-card rounded-xl p-3 text-center animate-bounce-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="text-lg font-semibold text-foreground flex items-center justify-center gap-2">
                  <span>{achievement.icon}</span>
                  <span>{achievement.title}</span>
                </div>
                {achievement.subtitle && (
                  <div className="text-sm text-muted-foreground mt-1">
                    {achievement.subtitle}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {isNewBest && (
          <div className="glass-card rounded-xl p-4 text-center gradient-success">
            <div className="text-lg font-semibold text-foreground flex items-center justify-center gap-2">
              <span>🏆</span>
              <span>New Best Score!</span>
              <span>🏆</span>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            variant="ghost"
            size="lg"
            onClick={onMenu}
            className="flex-1 text-foreground"
          >
            Menu
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={onRetry}
            className="flex-1 text-foreground"
          >
            Retry
          </Button>
          {hasNextLevel && (
            <Button
              variant="premium"
              size="lg"
              onClick={onNextLevel}
              className="flex-1"
            >
              Next Level
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LevelCompleteModal;
