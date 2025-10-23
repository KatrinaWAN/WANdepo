// Cognitive training modes configuration

export const COGNITIVE_MODES = {
  pattern: {
    id: 'pattern',
    name: 'Pattern Memory',
    description: 'Flash pattern memorization and reproduction',
    icon: '🧩',
    unlockLevel: 10,
    flashDuration: 2000, // 2 seconds to memorize pattern
    xpMultiplier: 1.5,
  },
  sequence: {
    id: 'sequence',
    name: 'Sequence Recall',
    description: 'Click cards in numbered order',
    icon: '🔢',
    unlockLevel: 12,
    sequenceLength: 4, // Start with 4 items
    xpMultiplier: 1.3,
  },
  sound: {
    id: 'sound',
    name: 'Sound Memory',
    description: 'Match cards by their unique tones',
    icon: '🔊',
    unlockLevel: 15,
    toneNotes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'],
    xpMultiplier: 1.4,
  },
  calm: {
    id: 'calm',
    name: 'Calm Mode',
    description: 'Relax and focus without pressure',
    icon: '🧘',
    unlockLevel: 0, // Always unlocked
    noTimer: true,
    xpMultiplier: 0.8, // Slower XP gain
  },
};

// Sound frequencies for Sound Memory Mode
export const TONE_FREQUENCIES = {
  'C4': 261.63,
  'D4': 293.66,
  'E4': 329.63,
  'F4': 349.23,
  'G4': 392.00,
  'A4': 440.00,
  'B4': 493.88,
  'C5': 523.25,
};

// Generate tone using Web Audio API
export const playTone = (note, duration = 300) => {
  if (!TONE_FREQUENCIES[note]) return;
  
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = TONE_FREQUENCIES[note];
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration / 1000);
  } catch (error) {
    console.error('Error playing tone:', error);
  }
};
