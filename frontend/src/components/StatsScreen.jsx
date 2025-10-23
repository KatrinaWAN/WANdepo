import React from "react";
import { Button } from "./ui/button";
import { getStats, calculateFocusScore, getXPData } from "../utils/progressManager";
import SkillGraph from "./SkillGraph";

export const StatsScreen = ({ onClose }) => {
  const stats = getStats();
  const focusScore = calculateFocusScore();
  const xpData = getXPData();
  
  const avgTime = stats.totalGames > 0 
    ? Math.floor(stats.totalTime / stats.totalGames) 
    : 0;
  const minutes = Math.floor(avgTime / 60);
  const seconds = avgTime % 60;

  return (
    <div className="w-full max-w-4xl space-y-6 animate-scale-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-display font-bold text-gradient-primary">
          Your Brain Stats
        </h1>
        <Button variant="ghost" onClick={onClose}>
          <span className="text-xl">✕</span>
        </Button>
      </div>

      {/* Focus Score Card */}
      <div className="glass-card rounded-3xl p-8 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-display font-bold text-foreground">Focus Score</h2>
            <p className="text-muted-foreground">{focusScore.message}</p>
          </div>
          <div className="text-center">
            <div className="text-6xl font-bold text-gradient-primary">{focusScore.score}</div>
            <div className="text-sm text-muted-foreground mt-2 flex items-center gap-2">
              {focusScore.trend === 'up' && <span className="text-success text-xl">↑ {focusScore.improvement}%</span>}
              {focusScore.trend === 'down' && <span className="text-destructive text-xl">↓ {Math.abs(focusScore.improvement)}%</span>}
              {focusScore.trend === 'neutral' && <span className="text-muted-foreground text-xl">→</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-6 text-center space-y-2">
          <div className="text-4xl">🎮</div>
          <div className="text-3xl font-bold text-foreground">{stats.totalGames}</div>
          <div className="text-sm text-muted-foreground">Games Played</div>
        </div>
        
        <div className="glass-card rounded-2xl p-6 text-center space-y-2">
          <div className="text-4xl">⏱️</div>
          <div className="text-3xl font-bold text-accent">
            {minutes}:{seconds.toString().padStart(2, '0')}
          </div>
          <div className="text-sm text-muted-foreground">Avg Time</div>
        </div>
        
        <div className="glass-card rounded-2xl p-6 text-center space-y-2">
          <div className="text-4xl">🎯</div>
          <div className="text-3xl font-bold text-success">{Math.round(stats.averageAccuracy)}%</div>
          <div className="text-sm text-muted-foreground">Accuracy</div>
        </div>
        
        <div className="glass-card rounded-2xl p-6 text-center space-y-2">
          <div className="text-4xl">⭐</div>
          <div className="text-3xl font-bold text-primary">{stats.perfectGames}</div>
          <div className="text-sm text-muted-foreground">Perfect Games</div>
        </div>
      </div>

      {/* Skill Graph */}
      <SkillGraph />

      {/* Profile Stats */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h3 className="text-xl font-display font-semibold text-foreground">Your Progress</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="text-center p-4 glass-card rounded-xl">
            <div className="text-2xl font-bold text-accent">{xpData.level}</div>
            <div className="text-sm text-muted-foreground">Player Level</div>
          </div>
          <div className="text-center p-4 glass-card rounded-xl">
            <div className="text-2xl font-bold text-primary">{xpData.totalXP}</div>
            <div className="text-sm text-muted-foreground">Total XP</div>
          </div>
          <div className="text-center p-4 glass-card rounded-xl">
            <div className="text-2xl font-bold text-success flex items-center justify-center gap-1">
              <span>🔥</span>
              <span>{xpData.dailyStreak}</span>
            </div>
            <div className="text-sm text-muted-foreground">Day Streak</div>
          </div>
        </div>
      </div>

      {/* Recent Performance */}
      {stats.recentSessions.length > 0 && (
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <h3 className="text-xl font-display font-semibold text-foreground">Recent Sessions</h3>
          <div className="space-y-2">
            {stats.recentSessions.slice(-5).reverse().map((session, index) => (
              <div key={index} className="flex items-center justify-between p-3 glass-card rounded-xl">
                <div className="flex items-center gap-3">
                  {session.perfect && <span className="text-xl">⭐</span>}
                  <div>
                    <div className="text-sm font-semibold text-foreground">
                      {Math.floor(session.timeUsed / 60)}:{(session.timeUsed % 60).toString().padStart(2, '0')}
                    </div>
                    <div className="text-xs text-muted-foreground">{session.moves} moves</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-accent">
                    {Math.round(session.accuracy)}%
                  </div>
                  <div className="text-xs text-muted-foreground">accuracy</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Button */}
      <div className="flex justify-center">
        <Button variant="premium" size="lg" onClick={onClose} className="w-full md:w-auto">
          Continue Training
        </Button>
      </div>
    </div>
  );
};

export default StatsScreen;
