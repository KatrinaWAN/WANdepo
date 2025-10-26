import React from "react";
import { soundManager } from "../utils/soundManager";

const DIFFICULTIES = [
  {
    id: "easy",
    name: "Easy",
    description: "2×3 grid • 60 seconds",
    icon: "🟢",
    color: "from-green-500 to-green-600",
    badge: "E",
    badgeColor: "bg-green-500",
  },
  {
    id: "medium",
    name: "Medium",
    description: "4×4 grid • 120 seconds",
    icon: "🟡",
    color: "from-yellow-500 to-yellow-600",
    badge: "M",
    badgeColor: "bg-yellow-500",
  },
  {
    id: "hard",
    name: "Hard",
    description: "4×6 grid • 180 seconds",
    icon: "🔴",
    color: "from-red-500 to-red-600",
    badge: "H",
    badgeColor: "bg-red-500",
  },
];

export const DifficultySelector = ({ onSelect }) => {
  const handleSelect = (diff) => {
    soundManager.buttonTap();
    setTimeout(() => onSelect(diff), 100);
  };

  return (
    <div className="w-full max-w-4xl space-y-8">
      {/* Title */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl md:text-6xl font-display font-bold text-gradient-primary">
          Choose Difficulty
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground">
          Select your challenge level
        </p>
      </div>

      {/* Difficulty Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
        {DIFFICULTIES.map((diff, index) => (
          <button
            key={diff.id}
            onClick={() => handleSelect(diff.id)}
            className={`
              glass-card rounded-2xl p-8 space-y-4
              transform transition-all duration-300
              hover:scale-105 hover:shadow-glow
              active:scale-100
              menu-item-${index + 1}
            `}
          >
            <div className="flex items-center justify-between">
              <span className="text-5xl">{diff.icon}</span>
              <div className={`w-14 h-14 rounded-full ${diff.badgeColor} flex items-center justify-center text-2xl font-bold text-white`}>
                {diff.badge}
              </div>
            </div>
            
            <div className="space-y-2 text-left">
              <h3 className="text-3xl font-display font-bold text-foreground">
                {diff.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {diff.description}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default DifficultySelector;
