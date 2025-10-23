// Progressive level configurations with varying grid sizes
export const LEVEL_CONFIGS = {
  easy: [
    { level: 1, rows: 2, cols: 3, timeLimit: 60, name: "Easy Level 1", xp: 50 },
    { level: 2, rows: 3, cols: 4, timeLimit: 90, name: "Easy Level 2", xp: 75 },
    { level: 3, rows: 4, cols: 4, timeLimit: 100, name: "Easy Level 3", xp: 100 },
    { level: 4, rows: 4, cols: 5, timeLimit: 120, name: "Easy Level 4", xp: 125 },
    { level: 5, rows: 4, cols: 6, timeLimit: 140, name: "Easy Level 5", xp: 150 },
    { level: 6, rows: 4, cols: 6, timeLimit: 130, name: "Easy Level 6", xp: 175 },
    { level: 7, rows: 4, cols: 6, timeLimit: 120, name: "Easy Level 7", xp: 200 },
    { level: 8, rows: 4, cols: 6, timeLimit: 110, name: "Easy Level 8", xp: 225 },
    { level: 9, rows: 4, cols: 6, timeLimit: 100, name: "Easy Level 9", xp: 250 },
    { level: 10, rows: 4, cols: 6, timeLimit: 90, name: "Easy Level 10", xp: 300 },
  ],
  medium: [
    { level: 1, rows: 4, cols: 4, timeLimit: 120, name: "Medium Level 1", xp: 100 },
    { level: 2, rows: 4, cols: 5, timeLimit: 140, name: "Medium Level 2", xp: 125 },
    { level: 3, rows: 5, cols: 5, timeLimit: 160, name: "Medium Level 3", xp: 150 },
    { level: 4, rows: 5, cols: 6, timeLimit: 180, name: "Medium Level 4", xp: 175 },
    { level: 5, rows: 6, cols: 6, timeLimit: 200, name: "Medium Level 5", xp: 200 },
    { level: 6, rows: 6, cols: 6, timeLimit: 185, name: "Medium Level 6", xp: 225 },
    { level: 7, rows: 6, cols: 6, timeLimit: 170, name: "Medium Level 7", xp: 250 },
    { level: 8, rows: 6, cols: 6, timeLimit: 160, name: "Medium Level 8", xp: 275 },
    { level: 9, rows: 6, cols: 6, timeLimit: 150, name: "Medium Level 9", xp: 300 },
    { level: 10, rows: 6, cols: 6, timeLimit: 140, name: "Medium Level 10", xp: 350 },
  ],
  hard: [
    { level: 1, rows: 4, cols: 6, timeLimit: 180, name: "Hard Level 1", xp: 150 },
    { level: 2, rows: 5, cols: 6, timeLimit: 200, name: "Hard Level 2", xp: 175 },
    { level: 3, rows: 6, cols: 6, timeLimit: 220, name: "Hard Level 3", xp: 200 },
    { level: 4, rows: 6, cols: 7, timeLimit: 240, name: "Hard Level 4", xp: 250 },
    { level: 5, rows: 7, cols: 7, timeLimit: 280, name: "Hard Level 5", xp: 300 },
    { level: 6, rows: 7, cols: 7, timeLimit: 260, name: "Hard Level 6", xp: 325 },
    { level: 7, rows: 7, cols: 7, timeLimit: 240, name: "Hard Level 7", xp: 350 },
    { level: 8, rows: 7, cols: 7, timeLimit: 220, name: "Hard Level 8", xp: 375 },
    { level: 9, rows: 7, cols: 7, timeLimit: 200, name: "Hard Level 9", xp: 400 },
    { level: 10, rows: 7, cols: 7, timeLimit: 180, name: "Hard Level 10", xp: 500 },
  ],
};

// Game modes
export const GAME_MODES = {
  classic: {
    id: 'classic',
    name: 'Classic Mode',
    description: 'Standard memory matching game',
    icon: '🎯',
    unlockLevel: 0,
  },
  focus: {
    id: 'focus',
    name: 'Focus Mode',
    description: 'Cards shown briefly, then hidden',
    icon: '🧠',
    unlockLevel: 3,
    previewTime: 3000,
  },
  mirror: {
    id: 'mirror',
    name: 'Mirror Mode',
    description: 'Grid mirrored horizontally',
    icon: '🪞',
    unlockLevel: 5,
  },
  speed: {
    id: 'speed',
    name: 'Speed Mode',
    description: 'Timer drops faster',
    icon: '⚡',
    unlockLevel: 7,
    timeMultiplier: 0.7,
  },
  calm: {
    id: 'calm',
    name: 'Calm Mode',
    description: 'Relax and focus without pressure',
    icon: '🧘',
    unlockLevel: 0,
    noTimer: true,
    xpMultiplier: 0.8,
  },
  pattern: {
    id: 'pattern',
    name: 'Pattern Memory',
    description: 'Memorize and reproduce patterns',
    icon: '🧩',
    unlockLevel: 10,
    flashDuration: 2000,
    xpMultiplier: 1.5,
  },
  sequence: {
    id: 'sequence',
    name: 'Sequence Recall',
    description: 'Click cards in numbered order',
    icon: '🔢',
    unlockLevel: 12,
    sequenceLength: 4,
    xpMultiplier: 1.3,
  },
  sound: {
    id: 'sound',
    name: 'Sound Memory',
    description: 'Match cards by their unique tones',
    icon: '🔊',
    unlockLevel: 15,
    xpMultiplier: 1.4,
  },
};

// Icon packs
export const ICON_PACKS = {
  emoji: {
    id: 'emoji',
    name: 'Emoji Pack',
    unlockLevel: 0,
    icons: [
      "🎮", "🎯", "🎨", "🎭", "🎪", "🎸", "🎹", "🎺",
      "🎻", "🎬", "🎤", "🎧", "🎲", "🎰", "🎳", "🎾",
      "⚽", "🏀", "🏈", "⚾", "🎱", "🏐", "🏓", "🏸",
    ],
  },
  animals: {
    id: 'animals',
    name: 'Animals Pack',
    unlockLevel: 5,
    icons: [
      "🐶", "🐱", "🐭", "🐹", "🐰", "🦊", "🐻", "🐼",
      "🐨", "🐯", "🦁", "🐮", "🐷", "🐸", "🐵", "🐒",
      "🐔", "🐧", "🐦", "🐤", "🐣", "🐥", "🦆", "🦉",
    ],
  },
  space: {
    id: 'space',
    name: 'Space Pack',
    unlockLevel: 10,
    icons: [
      "🚀", "🛸", "🛫", "🌌", "🌍", "🌎", "🌏", "🌑",
      "🌒", "🌓", "🌔", "⭐", "🌟", "✨", "💫", "☄️",
      "🪐", "👽", "👾", "🔭", "🔮", "📡", "🛰️", "☀️",
    ],
  },
  shapes: {
    id: 'shapes',
    name: 'Shapes Pack',
    unlockLevel: 15,
    icons: [
      "⭕", "🔴", "🔵", "🟠", "🟡", "🟢", "🟣", "🟤",
      "⚫", "⚪", "🔺", "🔸", "🔹", "🔶", "🔷", "🔳",
      "◼️", "◻️", "◾", "◽", "▪️", "▫️", "🔲", "🔱",
    ],
  },
};
