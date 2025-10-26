// Theme system with Dark/Light mode support

const THEME_KEY = 'memorymaster-theme';

export const THEMES = {
  dark: {
    id: 'dark',
    name: 'Dark Mode',
    background: 'linear-gradient(135deg, hsl(240 40% 12%), hsl(260 45% 18%), hsl(270 40% 22%))',
    cardBg: 'rgba(255, 255, 255, 0.05)',
    cardBorder: 'rgba(255, 255, 255, 0.1)',
    textPrimary: 'hsl(0 0% 98%)',
    textSecondary: 'hsl(240 5% 65%)',
    accent: 'hsl(270 70% 60%)',
    accentLight: 'hsl(270 70% 70%)',
    success: 'hsl(142 71% 45%)',
    warning: 'hsl(38 92% 50%)',
    error: 'hsl(0 84% 60%)',
  },
  light: {
    id: 'light',
    name: 'Light Mode',
    background: 'linear-gradient(135deg, hsl(250 60% 92%), hsl(240 50% 95%), hsl(230 55% 97%))',
    cardBg: 'rgba(255, 255, 255, 0.8)',
    cardBorder: 'rgba(0, 0, 0, 0.1)',
    textPrimary: 'hsl(240 20% 15%)',
    textSecondary: 'hsl(240 10% 45%)',
    accent: 'hsl(270 70% 50%)',
    accentLight: 'hsl(270 70% 60%)',
    success: 'hsl(142 71% 35%)',
    warning: 'hsl(38 92% 40%)',
    error: 'hsl(0 84% 50%)',
  },
};

export const getStoredTheme = () => {
  const stored = localStorage.getItem(THEME_KEY);
  if (stored && (stored === 'dark' || stored === 'light')) {
    return stored;
  }
  
  // Auto-detect system preference
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    return 'light';
  }
  
  return 'dark'; // Default
};

export const setStoredTheme = (theme) => {
  localStorage.setItem(THEME_KEY, theme);
};

export const applyTheme = (themeId) => {
  const theme = THEMES[themeId];
  const root = document.documentElement;
  
  root.style.setProperty('--theme-background', theme.background);
  root.style.setProperty('--theme-card-bg', theme.cardBg);
  root.style.setProperty('--theme-card-border', theme.cardBorder);
  root.style.setProperty('--theme-text-primary', theme.textPrimary);
  root.style.setProperty('--theme-text-secondary', theme.textSecondary);
  root.style.setProperty('--theme-accent', theme.accent);
  root.style.setProperty('--theme-accent-light', theme.accentLight);
  root.style.setProperty('--theme-success', theme.success);
  root.style.setProperty('--theme-warning', theme.warning);
  root.style.setProperty('--theme-error', theme.error);
  
  // Add theme class to body
  document.body.className = `theme-${themeId}`;
};
