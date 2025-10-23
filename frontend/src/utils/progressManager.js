// Progress management utilities

const STORAGE_KEY = 'memorymaster-progress';

export const getProgress = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return {
    easy: { unlockedLevel: 1, levelScores: {} },
    medium: { unlockedLevel: 1, levelScores: {} },
    hard: { unlockedLevel: 1, levelScores: {} },
  };
};

export const saveProgress = (progress) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
};

export const unlockNextLevel = (difficulty, currentLevel) => {
  const progress = getProgress();
  if (currentLevel >= progress[difficulty].unlockedLevel) {
    progress[difficulty].unlockedLevel = Math.min(currentLevel + 1, 10);
    saveProgress(progress);
  }
  return progress;
};

export const saveLevelScore = (difficulty, level, moves, timeUsed, perfect = false) => {
  const progress = getProgress();
  const levelKey = `level${level}`;
  const currentScore = progress[difficulty].levelScores[levelKey];
  
  const newScore = { moves, timeUsed, perfect };
  
  // Save if no previous score or if this is better
  if (!currentScore || moves < currentScore.moves || (moves === currentScore.moves && timeUsed < currentScore.timeUsed)) {
    progress[difficulty].levelScores[levelKey] = newScore;
    saveProgress(progress);
    return { isNewBest: true, previousBest: currentScore };
  }
  
  return { isNewBest: false, previousBest: currentScore };
};

export const getLevelScore = (difficulty, level) => {
  const progress = getProgress();
  const levelKey = `level${level}`;
  return progress[difficulty].levelScores[levelKey] || null;
};

export const isLevelUnlocked = (difficulty, level) => {
  const progress = getProgress();
  return level <= progress[difficulty].unlockedLevel;
};

export const getTotalStats = (difficulty) => {
  const progress = getProgress();
  const scores = progress[difficulty].levelScores;
  let totalMoves = 0;
  let totalTime = 0;
  let levelsCompleted = 0;
  let perfectLevels = 0;
  
  Object.values(scores).forEach(score => {
    totalMoves += score.moves;
    totalTime += score.timeUsed;
    levelsCompleted++;
    if (score.perfect) perfectLevels++;
  });
  
  return { totalMoves, totalTime, levelsCompleted, perfectLevels };
};
