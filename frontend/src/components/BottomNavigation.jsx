import React from "react";

export const BottomNavigation = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'stats', icon: '📊', label: 'Stats' },
    { id: 'customize', icon: '🎨', label: 'Customize' },
    { id: 'settings', icon: '⚙️', label: 'Settings' },
  ];

  return (
    <nav className="h-[65px] theme-card border-t border-theme-card-border backdrop-blur-md fixed bottom-0 left-0 right-0 z-50">
      <div className="max-w-md mx-auto h-full flex items-center justify-around px-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center gap-1 transition-all ${
              activeTab === tab.id ? 'scale-110' : 'opacity-60'
            }`}
          >
            <span className={`text-2xl ${
              activeTab === tab.id ? 'drop-shadow-[0_0_8px_rgba(168,85,247,0.6)]' : ''
            }`}>
              {tab.icon}
            </span>
            <span className="text-[10px] theme-text-secondary font-medium">
              {tab.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNavigation;
