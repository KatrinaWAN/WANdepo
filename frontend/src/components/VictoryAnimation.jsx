import React, { useEffect, useState } from "react";

export const VictoryAnimation = ({ onComplete }) => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate confetti particles
    const newParticles = [];
    for (let i = 0; i < 30; i++) {
      newParticles.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.5,
        duration: 1 + Math.random() * 0.5,
        emoji: ['🎉', '✨', '🎊', '⭐', '🌟'][Math.floor(Math.random() * 5)],
      });
    }
    setParticles(newParticles);

    // Auto complete after animation
    const timer = setTimeout(onComplete, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[90] pointer-events-none overflow-hidden">
      {/* Confetti particles */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute text-3xl animate-confetti"
          style={{
            left: `${particle.left}%`,
            top: '-50px',
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
          }}
        >
          {particle.emoji}
        </div>
      ))}
      
      {/* Glow burst */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-96 h-96 rounded-full bg-accent/20 animate-ping" />
      </div>
    </div>
  );
};

export default VictoryAnimation;
