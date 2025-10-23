import React, { useState } from "react";
import { Button } from "./ui/button";
import { getSettings, saveSettings } from "../utils/adaptiveSystem";
import { toast } from "sonner";

export const SettingsScreen = ({ onClose }) => {
  const [settings, setSettings] = useState(getSettings());

  const handleSave = () => {
    saveSettings(settings);
    toast.success("Settings saved!");
    onClose();
  };

  const handleToggle = (key) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  return (
    <div className="w-full max-w-2xl space-y-6 animate-scale-in">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-display font-bold text-gradient-primary">
          Settings
        </h1>
        <Button variant="ghost" onClick={onClose}>
          <span className="text-xl">✕</span>
        </Button>
      </div>

      <div className="space-y-4">
        {/* Notifications */}
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-xl font-semibold text-foreground mb-4">Notifications</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-foreground">Enable Notifications</div>
                <div className="text-sm text-muted-foreground">Daily reminders to train</div>
              </div>
              <button
                onClick={() => handleToggle('notificationsEnabled')}
                className={`w-12 h-6 rounded-full transition-colors ${
                  settings.notificationsEnabled ? 'bg-accent' : 'bg-muted'
                }`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.notificationsEnabled ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted-foreground">Quiet Hours Start</label>
                <input
                  type="number"
                  min="0"
                  max="23"
                  value={settings.quietHoursStart}
                  onChange={(e) => setSettings({ ...settings, quietHoursStart: parseInt(e.target.value) })}
                  className="w-full mt-1 px-3 py-2 glass-card rounded-lg text-foreground"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Quiet Hours End</label>
                <input
                  type="number"
                  min="0"
                  max="23"
                  value={settings.quietHoursEnd}
                  onChange={(e) => setSettings({ ...settings, quietHoursEnd: parseInt(e.target.value) })}
                  className="w-full mt-1 px-3 py-2 glass-card rounded-lg text-foreground"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Gameplay */}
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-xl font-semibold text-foreground mb-4">Gameplay</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-foreground">Adaptive Difficulty</div>
                <div className="text-sm text-muted-foreground">Automatically adjust challenge level</div>
              </div>
              <button
                onClick={() => handleToggle('adaptiveDifficulty')}
                className={`w-12 h-6 rounded-full transition-colors ${
                  settings.adaptiveDifficulty ? 'bg-accent' : 'bg-muted'
                }`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.adaptiveDifficulty ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-foreground">Sound Effects</div>
                <div className="text-sm text-muted-foreground">Card flips and match sounds</div>
              </div>
              <button
                onClick={() => handleToggle('soundEnabled')}
                className={`w-12 h-6 rounded-full transition-colors ${
                  settings.soundEnabled ? 'bg-accent' : 'bg-muted'
                }`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.soundEnabled ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <Button variant="premium" size="lg" onClick={handleSave} className="w-full">
        Save Settings
      </Button>
    </div>
  );
};

export default SettingsScreen;
