// Sound effects system

class SoundManager {
  constructor() {
    this.sounds = {};
    this.enabled = true;
    this.volume = 0.3;
    this.loadSettings();
  }

  loadSettings() {
    const settings = localStorage.getItem('memorymaster-settings');
    if (settings) {
      const parsed = JSON.parse(settings);
      this.enabled = parsed.soundEnabled !== false;
    }
  }

  playTone(frequency, duration = 150, type = 'sine') {
    if (!this.enabled) return;
    
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = frequency;
      oscillator.type = type;
      
      gainNode.gain.setValueAtTime(this.volume, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + duration / 1000);
    } catch (error) {
      console.error('Error playing sound:', error);
    }
  }

  // Predefined sound effects
  cardFlip() {
    this.playTone(400, 100, 'sine');
  }

  matchSuccess() {
    // Happy ascending chime
    this.playTone(523.25, 80); // C5
    setTimeout(() => this.playTone(659.25, 80), 80); // E5
    setTimeout(() => this.playTone(783.99, 120), 160); // G5
  }

  matchFail() {
    this.playTone(200, 100, 'triangle');
  }

  buttonTap() {
    this.playTone(600, 80, 'sine');
  }

  levelComplete() {
    // Victory melody
    const notes = [
      { freq: 523.25, delay: 0 },    // C5
      { freq: 659.25, delay: 100 },  // E5
      { freq: 783.99, delay: 200 },  // G5
      { freq: 1046.50, delay: 300 }, // C6
    ];
    notes.forEach(note => {
      setTimeout(() => this.playTone(note.freq, 150), note.delay);
    });
  }

  splash() {
    this.playTone(800, 200, 'sine');
    setTimeout(() => this.playTone(1000, 150, 'sine'), 100);
  }

  whoosh() {
    // Slide whoosh effect
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(1000, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.2);
    oscillator.type = 'sawtooth';
    
    gainNode.gain.setValueAtTime(this.volume * 0.5, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
  }

  setEnabled(enabled) {
    this.enabled = enabled;
  }

  setVolume(volume) {
    this.volume = Math.max(0, Math.min(1, volume));
  }
}

export const soundManager = new SoundManager();
