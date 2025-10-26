import React from "react";
import { soundManager } from "../utils/soundManager";

export const ThemeToggle = ({ theme, onToggle }) => {
  const handleToggle = () => {
    soundManager.buttonTap();
    onToggle();
  };

  return (
    <button
      onClick={handleToggle}
      className="w-10 h-10 rounded-full theme-card flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
      aria-label="Toggle theme"
    >
      <span className="text-xl">
        {theme === 'dark' ? '🌙' : '☀️'}
      </span>
    </button>
  );
};

export default ThemeToggle;
