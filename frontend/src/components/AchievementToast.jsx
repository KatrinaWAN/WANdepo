import React, { useEffect, useState } from "react";

export const AchievementToast = ({ achievement, delay = 0 }) => {
  const [show, setShow] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(true);
      
      // Auto hide after 3 seconds
      setTimeout(() => {
        setShow(false);
      }, 3000);
    }, delay);
    
    return () => clearTimeout(timer);
  }, [delay]);
  
  if (!show) return null;
  
  return (
    <div className="fixed top-24 right-4 z-50 animate-bounce-in">
      <div className="glass-card rounded-2xl p-4 shadow-glow max-w-sm">
        <div className="flex items-center gap-3">
          <div className="text-4xl">{achievement.icon}</div>
          <div>
            <div className="font-semibold text-foreground">{achievement.title}</div>
            {achievement.subtitle && (
              <div className="text-sm text-muted-foreground">{achievement.subtitle}</div>
            )}
            {achievement.xp && (
              <div className="text-sm text-accent font-semibold">+{achievement.xp} XP</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementToast;
