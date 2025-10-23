// XP and progression management

const STORAGE_KEY = 'memorymaster-progress';
const XP_KEY = 'memorymaster-xp';
const STATS_KEY = 'memorymaster-stats';

// XP levels (cumulative XP needed)
const XP_LEVELS = [
  0, 100, 250, 500, 800, 1200, 1700, 2300, 3000, 3800, 4700,
  5700, 6800, 8000, 9300, 10700, 12200, 13800, 15500, 17300, 20000
];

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

export const getXPData = () => {
  const saved = localStorage.getItem(XP_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return {
    totalXP: 0,
    level: 1,
    currentModeUnlocks: ['classic'],
    unlockedIconPacks: ['emoji'],
    unlockedThemes: ['classic'],
    dailyStreak: 0,
    lastPlayDate: null,
  };
};

export const saveXPData = (xpData) => {
  localStorage.setItem(XP_KEY, JSON.stringify(xpData));
};

export const calculatePlayerLevel = (totalXP) => {
  let level = 1;
  for (let i = 0; i < XP_LEVELS.length; i++) {
    if (totalXP >= XP_LEVELS[i]) {
      level = i + 1;
    } else {
      break;
    }
  }
  return level;
};

export const getXPForNextLevel = (currentLevel) => {
  if (currentLevel >= XP_LEVELS.length) {
    return XP_LEVELS[XP_LEVELS.length - 1];
  }
  return XP_LEVELS[currentLevel];
};

export const addXP = (baseXP, combo = 0, perfect = false, timeBonus = 0) => {
  const xpData = getXPData();
  
  // Calculate bonus XP
  let bonusXP = 0;
  if (combo > 0) bonusXP += combo * 5;
  if (perfect) bonusXP += baseXP * 0.5;
  if (timeBonus > 0) bonusXP += Math.floor(timeBonus / 2);
  
  // Apply daily streak multiplier
  const streakMultiplier = 1 + (xpData.dailyStreak * 0.05);
  const totalXP = Math.floor((baseXP + bonusXP) * streakMultiplier);
  
  xpData.totalXP += totalXP;
  const newLevel = calculatePlayerLevel(xpData.totalXP);
  const leveledUp = newLevel > xpData.level;
  xpData.level = newLevel;
  
  saveXPData(xpData);
  
  return {
    xpGained: totalXP,
    bonusXP,
    leveledUp,
    newLevel,
    totalXP: xpData.totalXP,
  };
};

export const updateDailyStreak = () => {
  const xpData = getXPData();
  const today = new Date().toDateString();
  
  if (xpData.lastPlayDate === today) {
    return xpData.dailyStreak;
  }
  
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toDateString();
  
  if (xpData.lastPlayDate === yesterdayStr) {
    xpData.dailyStreak += 1;
  } else {
    xpData.dailyStreak = 1;
  }
  
  xpData.lastPlayDate = today;
  saveXPData(xpData);
  
  return xpData.dailyStreak;
};

export const unlockNextLevel = (difficulty, currentLevel) => {
  const progress = getProgress();
  if (currentLevel >= progress[difficulty].unlockedLevel) {
    progress[difficulty].unlockedLevel = Math.min(currentLevel + 1, 10);
    saveProgress(progress);
  }
  return progress;
};

export const saveLevelScore = (difficulty, level, moves, timeUsed, perfect = false, combo = 0) => {
  const progress = getProgress();
  const levelKey = `level${level}`;
  const currentScore = progress[difficulty].levelScores[levelKey];
  
  const newScore = { moves, timeUsed, perfect, combo, timestamp: Date.now() };
  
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

export const getStats = () => {
  const saved = localStorage.getItem(STATS_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return {
    totalGames: 0,
    totalTime: 0,
    totalMoves: 0,
    perfectGames: 0,
    averageAccuracy: 0,
    recentSessions: [],
  };
};

export const updateStats = (moves, timeUsed, perfect, totalPairs) => {
  const stats = getStats();
  
  stats.totalGames += 1;
  stats.totalTime += timeUsed;
  stats.totalMoves += moves;
  if (perfect) stats.perfectGames += 1;
  
  const accuracy = (totalPairs / moves) * 100;
  stats.averageAccuracy = ((stats.averageAccuracy * (stats.totalGames - 1)) + accuracy) / stats.totalGames;
  
  // Keep last 10 sessions for trend analysis
  stats.recentSessions.push({
    moves,
    timeUsed,
    perfect,
    accuracy,
    timestamp: Date.now(),
  });
  
  if (stats.recentSessions.length > 10) {
    stats.recentSessions.shift();
  }
  
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  return stats;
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

export const calculateFocusScore = () => {
  const stats = getStats();
  
  if (stats.recentSessions.length < 2) {
    return { score: 50, trend: 'neutral', message: 'Keep playing to track your progress!' };
  }
  
  const recent = stats.recentSessions.slice(-5);
  const avgAccuracy = recent.reduce((sum, s) => sum + s.accuracy, 0) / recent.length;
  const avgTime = recent.reduce((sum, s) => sum + s.timeUsed, 0) / recent.length;
  
  // Compare with previous sessions
  const older = stats.recentSessions.slice(0, Math.min(5, stats.recentSessions.length - 5));
  if (older.length === 0) {
    return { score: Math.min(avgAccuracy, 100), trend: 'neutral', message: 'Building your baseline...' };
  }
  
  const oldAvgAccuracy = older.reduce((sum, s) => sum + s.accuracy, 0) / older.length;
  const improvement = ((avgAccuracy - oldAvgAccuracy) / oldAvgAccuracy) * 100;
  
  let trend = 'neutral';
  let message = 'Your performance is steady.';
  
  if (improvement > 5) {
    trend = 'up';
    message = `Your accuracy improved by ${Math.round(improvement)}% recently!`;
  } else if (improvement < -5) {
    trend = 'down';
    message = `Take a break and come back refreshed!`;
  }
  
  return {
    score: Math.min(Math.round(avgAccuracy), 100),
    trend,
    message,
    improvement: Math.round(improvement),
  };
};

// Achievement system
const ACHIEVEMENTS_KEY = 'memorymaster-achievements';

export const getAchievements = () => {
  const saved = localStorage.getItem(ACHIEVEMENTS_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return [];
};

export const saveAchievement = (achievementId) => {
  const achievements = getAchievements();
  if (!achievements.includes(achievementId)) {
    achievements.push(achievementId);
    localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(achievements));
    return true;
  }
  return false;
};

export const checkAchievements = (gameData) => {
  const { isPerfect, timeUsed, moves, combo, timeLeft, totalTime } = gameData;
  const achievements = [];
  const unlockedAchievements = getAchievements();
  
  // Perfect Memory
  if (isPerfect && !unlockedAchievements.includes('perfect-memory')) {
    saveAchievement('perfect-memory');
    achievements.push({
      id: 'perfect-memory',
      icon: '🎯',
      title: 'Perfect Memory!',
      subtitle: 'Zero mistakes in a level',
      xp: 100,
    });
  }
  
  // Fast Thinker
  if (timeUsed < 30 && !unlockedAchievements.includes('fast-thinker')) {
    saveAchievement('fast-thinker');
    achievements.push({
      id: 'fast-thinker',
      icon: '⚡',
      title: 'Fast Thinker',
      subtitle: 'Completed under 30 seconds',
      xp: 50,
    });
  }
  
  // Combo Master
  if (combo >= 5 && !unlockedAchievements.includes('combo-master')) {
    saveAchievement('combo-master');
    achievements.push({
      id: 'combo-master',
      icon: '🔥',
      title: 'Combo Master',
      subtitle: '5+ consecutive matches',
      xp: 75,
    });
  }
  
  // Time Master
  if (timeLeft > totalTime * 0.7 && !unlockedAchievements.includes('time-master')) {
    saveAchievement('time-master');
    achievements.push({
      id: 'time-master',
      icon: '⏱️',
      title: 'Time Master',
      subtitle: 'Finished with 70%+ time remaining',
      xp: 50,
    });
  }
  
  // Check streak achievements
  const xpData = getXPData();
  if (xpData.dailyStreak >= 7 && !unlockedAchievements.includes('streak-genius')) {
    saveAchievement('streak-genius');
    achievements.push({
      id: 'streak-genius',
      icon: '🔥',
      title: 'Streak Genius',
      subtitle: '7-day login streak',
      xp: 200,
    });
  }
  
  return achievements;
};
