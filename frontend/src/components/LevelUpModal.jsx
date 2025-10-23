import React, { useEffect, useState } from "react";
import { Button } from "./ui/button";

export const LevelUpModal = ({ newLevel, totalXP, onClose }) => {
  const [show, setShow] = useState(false);
  
  useEffect(() => {
    setShow(true);
    // Auto close after 3 seconds
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);
  
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-background/60 backdrop-blur-sm animate-scale-in pointer-events-none">
      <div className={`glass-card rounded-3xl p-8 max-w-md w-full mx-4 space-y-6 transform transition-all duration-500 ${
        show ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
      }`}>
        {/* Confetti Animation */}
        <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute text-2xl animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-20px',
                animationDelay: `${Math.random() * 0.5}s`,
                animationDuration: `${1 + Math.random()}s`,
              }}
            >
              {['🎉', '✨', '🌟', '🎆', '🎊'][Math.floor(Math.random() * 5)]}
            </div>
          ))}
        </div>
        
        {/* Content */}
        <div className="text-center space-y-4 relative z-10">
          <div className="text-7xl mb-4 animate-bounce">🏆</div>
          
          <h2 className="text-5xl font-display font-bold text-gradient-primary">
            Level Up!
          </h2>
          
          <div className="text-6xl font-bold text-accent">
            {newLevel}
          </div>
          
          <p className="text-lg text-muted-foreground">
            You've reached level {newLevel}!
          </p>
          
          <div className="glass-card rounded-xl p-4">
            <div className="text-sm text-muted-foreground">Total XP</div>
            <div className="text-3xl font-bold text-primary">{totalXP}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LevelUpModal;
