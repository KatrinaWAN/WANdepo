import React from "react";
import { soundManager } from "../utils/soundManager";

const DIFFICULTIES = [
  {
    id: "easy",
    name: "Easy",
    grid: "2×3",
    time: "60s",
    icon: "🟢",
    badge: "E",
    color: "bg-green-500",
  },
  {
    id: "medium",
    name: "Medium",
    grid: "4×4",
    time: "120s",
    icon: "🟡",
    badge: "M",
    color: "bg-yellow-500",
  },
  {
    id: "hard",
    name: "Hard",
    grid: "4×6",
    time: "180s",
    icon: "🔴",
    badge: "H",
    color: "bg-red-500",
  },
];

export const CompactDifficultySelector = ({ onSelect }) => {
  const handleSelect = (diff) => {
    soundManager.buttonTap();
    setTimeout(() => onSelect(diff), 100);
  };

  return (
    <div className="w-full max-w-md space-y-3 px-4">
      <h2 className="text-lg font-semibold theme-text-primary text-center mb-3">
        Choose Difficulty
      </h2>
      
      <div className="space-y-2">
        {DIFFICULTIES.map((diff, index) => (
          <button
            key={diff.id}
            onClick={() => handleSelect(diff.id)}
            className={`
              w-full h-[85px] theme-card rounded-xl p-3
              flex items-center justify-between
              transition-all duration-200
              hover:scale-[1.02] active:scale-100
              menu-item-${index + 1}
            `}
          >
            {/* Left: Icon + Badge */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <span className="text-4xl">{diff.icon}</span>
                <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full ${diff.color} flex items-center justify-center text-white text-xs font-bold`}>
                  {diff.badge}
                </div>
              </div>
              
              {/* Info */}
              <div className="text-left">
                <div className="text-base font-semibold theme-text-primary">{diff.name}</div>
                <div className="text-xs theme-text-secondary">{diff.grid} grid • {diff.time}</div>
              </div>
            </div>
            
            {/* Right: Arrow */}
            <div className="text-theme-accent text-xl">→</div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CompactDifficultySelector;
