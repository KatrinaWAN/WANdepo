import React from "react";
import { Button } from "./ui/button";

const DIFFICULTIES = [
  {
    id: "easy",
    name: "Easy",
    description: "3×4 grid • 120 seconds",
    icon: "🟢",
    gradient: "gradient-success",
  },
  {
    id: "medium",
    name: "Medium",
    description: "4×4 grid • 180 seconds",
    icon: "🟡",
    gradient: "gradient-secondary",
  },
  {
    id: "hard",
    name: "Hard",
    description: "4×6 grid • 240 seconds",
    icon: "🔴",
    gradient: "gradient-warm",
  },
];

export const DifficultySelector = ({ onSelect }) => {
  return (
    <div className="w-full max-w-4xl space-y-8 animate-scale-in">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center text-5xl shadow-glow animate-float">
            🧠
          </div>
        </div>
        <h1 className="text-5xl md:text-7xl font-display font-bold text-gradient-primary">
          Memory Master
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Test your memory and concentration! Match all pairs of cards before time runs out.
        </p>
      </div>

      {/* Difficulty Cards */}
      <div className="space-y-4">
        <h2 className="text-2xl font-display font-semibold text-center text-foreground mb-6">
          Choose Your Challenge
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {DIFFICULTIES.map((diff, index) => (
            <button
              key={diff.id}
              onClick={() => onSelect(diff.id)}
              className={`
                glass-card rounded-2xl p-6 space-y-4
                transform transition-all duration-300
                hover:scale-105 hover:shadow-glow
                active:scale-95
                group cursor-pointer
                animate-bounce-in
              `}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between">
                <span className="text-4xl">{diff.icon}</span>
                <div className={`w-12 h-12 rounded-xl ${diff.gradient} flex items-center justify-center text-2xl font-bold transition-transform group-hover:rotate-12`}>
                  {diff.name[0]}
                </div>
              </div>
              
              <div className="space-y-2 text-left">
                <h3 className="text-2xl font-display font-bold text-foreground">
                  {diff.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {diff.description}
                </p>
              </div>
              
              <div className="pt-2">
                <div className="text-sm font-medium text-accent group-hover:text-accent-light transition-colors">
                  Start Game →
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
        <div className="glass-card rounded-xl p-4 text-center space-y-2">
          <div className="text-3xl">⚡</div>
          <div className="text-sm font-medium text-muted-foreground">Fast & Fun</div>
        </div>
        <div className="glass-card rounded-xl p-4 text-center space-y-2">
          <div className="text-3xl">🎯</div>
          <div className="text-sm font-medium text-muted-foreground">Train Memory</div>
        </div>
        <div className="glass-card rounded-xl p-4 text-center space-y-2">
          <div className="text-3xl">🏆</div>
          <div className="text-sm font-medium text-muted-foreground">Beat Records</div>
        </div>
        <div className="glass-card rounded-xl p-4 text-center space-y-2">
          <div className="text-3xl">✨</div>
          <div className="text-sm font-medium text-muted-foreground">Beautiful UI</div>
        </div>
      </div>
    </div>
  );
};

export default DifficultySelector;
