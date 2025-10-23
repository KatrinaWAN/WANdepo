// Theme configurations
export const THEMES = {
  classic: {
    id: 'classic',
    name: 'Classic Purple',
    primary: '270 70% 60%',
    primaryLight: '270 70% 70%',
    accent: '180 60% 55%',
    gradient: 'linear-gradient(135deg, hsl(270 70% 60%), hsl(250 70% 65%), hsl(220 70% 60%))',
    cardGradient: 'linear-gradient(135deg, hsl(270 70% 60%), hsl(250 70% 65%))',
  },
  neon: {
    id: 'neon',
    name: 'Neon Blue',
    primary: '200 90% 55%',
    primaryLight: '200 90% 65%',
    accent: '280 80% 60%',
    gradient: 'linear-gradient(135deg, hsl(200 90% 55%), hsl(220 85% 60%), hsl(240 80% 65%))',
    cardGradient: 'linear-gradient(135deg, hsl(200 90% 55%), hsl(220 85% 60%))',
  },
  galaxy: {
    id: 'galaxy',
    name: 'Galaxy',
    primary: '260 70% 50%',
    primaryLight: '260 70% 60%',
    accent: '320 70% 55%',
    gradient: 'linear-gradient(135deg, hsl(260 70% 50%), hsl(290 65% 55%), hsl(320 70% 55%))',
    cardGradient: 'linear-gradient(135deg, hsl(260 70% 50%), hsl(290 65% 55%))',
  },
  nature: {
    id: 'nature',
    name: 'Nature Green',
    primary: '140 60% 50%',
    primaryLight: '140 60% 60%',
    accent: '100 55% 55%',
    gradient: 'linear-gradient(135deg, hsl(140 60% 50%), hsl(160 58% 52%), hsl(180 55% 55%))',
    cardGradient: 'linear-gradient(135deg, hsl(140 60% 50%), hsl(160 58% 52%))',
  },
  retro: {
    id: 'retro',
    name: 'Retro Orange',
    primary: '25 90% 55%',
    primaryLight: '25 90% 65%',
    accent: '340 85% 60%',
    gradient: 'linear-gradient(135deg, hsl(25 90% 55%), hsl(340 85% 60%), hsl(320 80% 65%))',
    cardGradient: 'linear-gradient(135deg, hsl(25 90% 55%), hsl(340 85% 60%))',
  },
};

// Theme progression by level
export const getThemeForLevel = (difficulty, level) => {
  const themes = ['classic', 'neon', 'galaxy', 'nature', 'retro'];
  const themeIndex = Math.floor((level - 1) / 2) % themes.length;
  return THEMES[themes[themeIndex]];
};
