import React from "react";

export const NeuroBotMessage = ({ message }) => {
  if (!message) return null;
  
  return (
    <div className="glass-card rounded-2xl p-4 animate-scale-in">
      <div className="flex items-start gap-3">
        <div className="text-3xl">🤖</div>
        <div className="flex-1">
          <div className="text-sm font-semibold text-accent mb-1">NeuroBot</div>
          <div className="text-sm text-foreground">{message}</div>
        </div>
      </div>
    </div>
  );
};

export default NeuroBotMessage;
