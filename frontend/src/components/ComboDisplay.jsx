import React from "react";

export const ComboDisplay = ({ combo }) => {
  return (
    <div className="flex justify-center animate-bounce-in">
      <div className="glass-card rounded-full px-6 py-3 shadow-glow">
        <div className="flex items-center gap-2">
          <span className="text-3xl">🔥</span>
          <span className="text-2xl font-bold text-gradient-primary">
            {combo}x Combo!
          </span>
        </div>
      </div>
    </div>
  );
};

export default ComboDisplay;
