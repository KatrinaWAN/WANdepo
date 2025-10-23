// Adaptive difficulty and session management

const SESSION_KEY = 'memorymaster-session';
const PERFORMANCE_KEY = 'memorymaster-performance';
const SETTINGS_KEY = 'memorymaster-settings';

// Performance tracking for adaptive difficulty
export const trackPerformance = (accuracy, timeUsed, level) => {
  const performance = getPerformanceData();
  
  performance.recentGames.push({
    accuracy,
    timeUsed,
    level,
    timestamp: Date.now(),
  });
  
  // Keep only last 5 games for analysis
  if (performance.recentGames.length > 5) {
    performance.recentGames.shift();
  }
  
  localStorage.setItem(PERFORMANCE_KEY, JSON.stringify(performance));
  return performance;
};

export const getPerformanceData = () => {
  const saved = localStorage.getItem(PERFORMANCE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return {
    recentGames: [],
    difficultyAdjustments: 0,
  };
};

export const checkAdaptiveDifficulty = () => {
  const performance = getPerformanceData();
  
  if (performance.recentGames.length < 3) {
    return { shouldAdjust: false };
  }
  
  const last3Games = performance.recentGames.slice(-3);
  const avgAccuracy = last3Games.reduce((sum, g) => sum + g.accuracy, 0) / 3;
  
  // High performer - increase challenge
  if (avgAccuracy > 90) {
    performance.difficultyAdjustments++;
    localStorage.setItem(PERFORMANCE_KEY, JSON.stringify(performance));
    return {
      shouldAdjust: true,
      type: 'harder',
      message: 'Challenge increased — your memory is sharp!',
      timeModifier: 0.9, // 10% less time
    };
  }
  
  // Struggling - offer help
  if (avgAccuracy < 60) {
    return {
      shouldAdjust: true,
      type: 'easier',
      message: 'Take a breather — here\'s a little more time to focus.',
      timeModifier: 1.1, // 10% more time
    };
  }
  
  return { shouldAdjust: false };
};

// Session save/resume
export const saveSession = (gameState) => {
  const session = {
    ...gameState,
    savedAt: Date.now(),
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
};

export const loadSession = () => {
  const saved = localStorage.getItem(SESSION_KEY);
  if (saved) {
    const session = JSON.parse(saved);
    // Check if session is less than 24 hours old
    const hoursSinceSave = (Date.now() - session.savedAt) / (1000 * 60 * 60);
    if (hoursSinceSave < 24) {
      return session;
    }
  }
  return null;
};

export const clearSession = () => {
  localStorage.removeItem(SESSION_KEY);
};

// Settings management
export const getSettings = () => {
  const saved = localStorage.getItem(SETTINGS_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return {
    notificationsEnabled: true,
    soundEnabled: true,
    quietHoursStart: 22, // 10 PM
    quietHoursEnd: 8, // 8 AM
    adaptiveDifficulty: true,
  };
};

export const saveSettings = (settings) => {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};

// Weekly challenge
const WEEKLY_CHALLENGE_KEY = 'memorymaster-weekly';

export const getWeeklyChallenge = () => {
  const saved = localStorage.getItem(WEEKLY_CHALLENGE_KEY);
  if (saved) {
    const challenge = JSON.parse(saved);
    
    // Check if we need to reset (Monday 00:00)
    const now = new Date();
    const challengeDate = new Date(challenge.startDate);
    const daysSince = Math.floor((now - challengeDate) / (1000 * 60 * 60 * 24));
    
    // Reset if more than 7 days
    if (daysSince >= 7) {
      return createNewWeeklyChallenge();
    }
    
    return challenge;
  }
  
  return createNewWeeklyChallenge();
};

const createNewWeeklyChallenge = () => {
  const now = new Date();
  const challenge = {
    startDate: now.toISOString(),
    difficulty: ['easy', 'medium', 'hard'][Math.floor(Math.random() * 3)],
    level: Math.floor(Math.random() * 10) + 1,
    theme: ['classic', 'neon', 'galaxy', 'nature', 'retro'][Math.floor(Math.random() * 5)],
    bestScore: null,
    attempts: 0,
  };
  
  localStorage.setItem(WEEKLY_CHALLENGE_KEY, JSON.stringify(challenge));
  return challenge;
};

export const updateWeeklyChallengeScore = (moves, timeUsed) => {
  const challenge = getWeeklyChallenge();
  challenge.attempts++;
  
  if (!challenge.bestScore || moves < challenge.bestScore.moves) {
    challenge.bestScore = { moves, timeUsed, timestamp: Date.now() };
  }
  
  localStorage.setItem(WEEKLY_CHALLENGE_KEY, JSON.stringify(challenge));
  return challenge;
};

// Notification helper
export const shouldShowNotification = () => {
  const settings = getSettings();
  
  if (!settings.notificationsEnabled) {
    return false;
  }
  
  // Check quiet hours
  const now = new Date();
  const hour = now.getHours();
  
  if (hour >= settings.quietHoursStart || hour < settings.quietHoursEnd) {
    return false;
  }
  
  return true;
};

// Offline detection
export const isOnline = () => {
  return navigator.onLine;
};

export const syncOfflineData = () => {
  if (!isOnline()) {
    return { synced: false, message: 'Offline - data will sync when online' };
  }
  
  // All data is already in localStorage, so just confirm
  return { synced: true, message: 'All data synced' };
};
