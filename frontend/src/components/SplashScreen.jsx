import React, { useEffect, useState } from "react";
import { soundManager } from "../utils/soundManager";

export const SplashScreen = ({ onComplete }) => {
  const [phase, setPhase] = useState('logo'); // logo, title, fadeout

  useEffect(() => {
    // Play splash sound
    setTimeout(() => soundManager.splash(), 200);

    // Logo fade in
    setTimeout(() => setPhase('title'), 600);
    
    // Both visible
    setTimeout(() => setPhase('fadeout'), 1400);
    
    // Complete
    setTimeout(() => onComplete(), 2000);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center parallax-bg">
      <div className="text-center space-y-6">
        {/* Logo */}
        <div 
          className={`text-8xl transition-all duration-600 ${
            phase === 'logo' || phase === 'title' ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          🧠
        </div>
        
        {/* Title */}
        <div 
          className={`transition-all duration-600 ${
            phase === 'title' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <h1 className="text-5xl font-display font-bold text-gradient-primary">
            Memory Master
          </h1>
          <p className="text-lg text-muted-foreground mt-2">Train Your Brain</p>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
