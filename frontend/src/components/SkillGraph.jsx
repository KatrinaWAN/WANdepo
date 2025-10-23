import React, { useState } from "react";
import { getStats } from "../utils/progressManager";

export const SkillGraph = () => {
  const [filter, setFilter] = useState('last10'); // last10, weekly, all
  const stats = getStats();
  
  const getFilteredSessions = () => {
    if (filter === 'last10') {
      return stats.recentSessions.slice(-10);
    } else if (filter === 'weekly') {
      const weekAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
      return stats.recentSessions.filter(s => s.timestamp > weekAgo);
    }
    return stats.recentSessions;
  };
  
  const sessions = getFilteredSessions();
  
  if (sessions.length < 2) {
    return (
      <div className="glass-card rounded-2xl p-6 text-center text-muted-foreground">
        Play more games to see your skill trends! 📈
      </div>
    );
  }
  
  // Calculate trends
  const firstHalf = sessions.slice(0, Math.floor(sessions.length / 2));
  const secondHalf = sessions.slice(Math.floor(sessions.length / 2));
  
  const avgAccuracyFirst = firstHalf.reduce((sum, s) => sum + s.accuracy, 0) / firstHalf.length;
  const avgAccuracySecond = secondHalf.reduce((sum, s) => sum + s.accuracy, 0) / secondHalf.length;
  const accuracyImprovement = ((avgAccuracySecond - avgAccuracyFirst) / avgAccuracyFirst) * 100;
  
  const avgTimeFirst = firstHalf.reduce((sum, s) => sum + s.timeUsed, 0) / firstHalf.length;
  const avgTimeSecond = secondHalf.reduce((sum, s) => sum + s.timeUsed, 0) / secondHalf.length;
  const timeImprovement = ((avgTimeFirst - avgTimeSecond) / avgTimeFirst) * 100;
  
  // Simple bar chart visualization
  const maxAccuracy = Math.max(...sessions.map(s => s.accuracy));
  const maxTime = Math.max(...sessions.map(s => s.timeUsed));
  
  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex gap-2 justify-center">
        <button
          onClick={() => setFilter('last10')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            filter === 'last10' ? 'bg-accent text-white' : 'glass-card text-foreground'
          }`}
        >
          Last 10
        </button>
        <button
          onClick={() => setFilter('weekly')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            filter === 'weekly' ? 'bg-accent text-white' : 'glass-card text-foreground'
          }`}
        >
          This Week
        </button>
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            filter === 'all' ? 'bg-accent text-white' : 'glass-card text-foreground'
          }`}
        >
          All Time
        </button>
      </div>
      
      {/* Graph */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Accuracy Trend</h3>
        <div className="flex items-end gap-1 h-32">
          {sessions.map((session, index) => (
            <div key={index} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full relative group">
                <div 
                  className="w-full bg-gradient-to-t from-accent to-accent-light rounded-t transition-all duration-500 hover:opacity-80"
                  style={{ height: `${(session.accuracy / maxAccuracy) * 120}px` }}
                />
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-background/90 px-2 py-1 rounded text-xs whitespace-nowrap">
                  {Math.round(session.accuracy)}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Insights */}
      <div className="glass-card rounded-2xl p-4 space-y-2">
        {accuracyImprovement > 5 && (
          <div className="text-sm text-success flex items-center gap-2">
            <span>✅</span>
            <span>Your accuracy improved by {Math.round(accuracyImprovement)}% this period!</span>
          </div>
        )}
        {timeImprovement > 5 && (
          <div className="text-sm text-accent flex items-center gap-2">
            <span>⚡</span>
            <span>You're focusing faster each session!</span>
          </div>
        )}
        {accuracyImprovement < -5 && (
          <div className="text-sm text-muted-foreground flex items-center gap-2">
            <span>💭</span>
            <span>Take a short break and come back refreshed.</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default SkillGraph;
