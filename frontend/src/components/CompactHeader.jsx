import React from "react";
import { soundManager } from "../utils/soundManager";

export const CompactHeader = ({ onThemeToggle, theme }) => {
  const handleToggle = () => {
    soundManager.buttonTap();
    onThemeToggle();
  };

  return (
    <header className="h-[60px] theme-card border-b border-theme-card-border backdrop-blur-md">
      <div className="max-w-md mx-auto px-4 h-full flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-2xl">🧠</span>
          <h1 className="text-lg font-bold theme-text-primary">Memory Master</h1>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={handleToggle}
          className="w-10 h-10 rounded-full theme-card flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
          aria-label="Toggle theme"
        >
          <span className="text-xl">
            {theme === 'dark' ? '🌙' : '☀️'}
          </span>
        </button>
      </div>
    </header>
  );
};

export default CompactHeader;
