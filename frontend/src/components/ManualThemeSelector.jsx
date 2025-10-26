import React, { useState } from "react";
import { THEMES } from "../config/themes";
import { soundManager } from "../utils/soundManager";
import { applyTheme, setStoredTheme } from "../utils/themeManager";

export const ManualThemeSelector = ({ currentTheme }) => {
  const [autoTheme, setAutoTheme] = useState(
    localStorage.getItem('autoTheme') !== 'false'
  );

  const handleThemeSelect = (themeId) => {
    soundManager.buttonTap();
    applyTheme(themeId);
    setStoredTheme(themeId);
  };

  const toggleAutoTheme = () => {
    const newValue = !autoTheme;
    setAutoTheme(newValue);
    localStorage.setItem('autoTheme', String(newValue));
    soundManager.buttonTap();
  };

  const themes = Object.values(THEMES);

  return (
    <div className="space-y-3">
      {/* Auto Theme Toggle */}
      <div className="flex items-center justify-between px-4">
        <span className="text-sm theme-text-primary font-semibold">Auto Theme</span>
        <button
          onClick={toggleAutoTheme}
          className={`w-12 h-6 rounded-full transition-colors ${
            autoTheme ? 'bg-theme-accent' : 'bg-gray-500'
          }`}
        >
          <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
            autoTheme ? 'translate-x-6' : 'translate-x-1'
          }`} />
        </button>
      </div>

      {/* Theme Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 px-4">
        {themes.map((theme) => (
          <button
            key={theme.id}
            onClick={() => handleThemeSelect(theme.id)}
            disabled={autoTheme}
            className={`
              h-20 rounded-xl transition-all duration-400
              ${currentTheme === theme.id ? 'ring-2 ring-theme-accent scale-105' : ''}
              ${autoTheme ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 active:scale-100'}
            `}
            style={{ background: theme.gradient }}
          >
            <div className="text-xs font-semibold text-white text-center mt-1">
              {theme.name}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ManualThemeSelector;
