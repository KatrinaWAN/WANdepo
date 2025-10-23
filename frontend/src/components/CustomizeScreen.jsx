import React from "react";
import { Button } from "./ui/button";
import { ICON_PACKS, GAME_MODES } from "../config/levels";
import { THEMES } from "../config/themes";
import { getXPData } from "../utils/progressManager";

export const CustomizeScreen = ({ onClose, activeIconPack, onSelectIconPack }) => {
  const xpData = getXPData();
  const packs = Object.values(ICON_PACKS);
  const themes = Object.values(THEMES);

  return (
    <div className="w-full max-w-4xl space-y-6 animate-scale-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-display font-bold text-gradient-primary">
          Customize
        </h1>
        <Button variant="ghost" onClick={onClose}>
          <span className="text-xl">✕</span>
        </Button>
      </div>

      {/* Icon Packs */}
      <div className="space-y-4">
        <h2 className="text-2xl font-display font-semibold text-foreground">Icon Packs</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {packs.map((pack) => {
            const isUnlocked = xpData.level >= pack.unlockLevel;
            const isActive = activeIconPack === pack.id;
            
            return (
              <div
                key={pack.id}
                className={`
                  glass-card rounded-2xl p-6 space-y-4
                  ${isUnlocked ? "" : "opacity-40"}
                  ${isActive ? "ring-2 ring-accent" : ""}
                `}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{pack.name}</h3>
                    {!isUnlocked && (
                      <div className="text-sm text-muted-foreground">Level {pack.unlockLevel}+</div>
                    )}
                  </div>
                  {isActive && <div className="text-2xl">✅</div>}
                </div>
                
                {/* Icon Preview */}
                <div className="flex flex-wrap gap-2">
                  {pack.icons.slice(0, 8).map((icon, i) => (
                    <div key={i} className="text-2xl">{icon}</div>
                  ))}
                </div>
                
                {isUnlocked && (
                  <Button
                    variant={isActive ? "success" : "premium"}
                    size="sm"
                    onClick={() => onSelectIconPack(pack.id)}
                    disabled={isActive}
                    className="w-full"
                  >
                    {isActive ? "Active" : "Use This Pack"}
                  </Button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Themes Preview */}
      <div className="space-y-4">
        <h2 className="text-2xl font-display font-semibold text-foreground">Theme Progression</h2>
        <div className="glass-card rounded-2xl p-6">
          <p className="text-muted-foreground mb-4">
            Themes change automatically as you progress through levels!
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {themes.map((theme) => (
              <div key={theme.id} className="space-y-2">
                <div 
                  className="h-20 rounded-xl"
                  style={{ background: theme.gradient }}
                />
                <div className="text-sm text-center text-foreground font-medium">
                  {theme.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Game Modes Info */}
      <div className="space-y-4">
        <h2 className="text-2xl font-display font-semibold text-foreground">Unlocked Modes</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {Object.values(GAME_MODES).filter(mode => xpData.level >= mode.unlockLevel).map((mode) => (
            <div key={mode.id} className="glass-card rounded-2xl p-4 flex items-center gap-3">
              <div className="text-3xl">{mode.icon}</div>
              <div>
                <div className="font-semibold text-foreground">{mode.name}</div>
                <div className="text-sm text-muted-foreground">{mode.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomizeScreen;
