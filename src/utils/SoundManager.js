export class SoundManager {
  constructor() {
    this.soundEnabled = true;
    this.audioContext = null;
    this.initAudioContext();
  }

  initAudioContext() {
    try {
      const audioContext = window.AudioContext || window.webkitAudioContext;
      this.audioContext = new audioContext();
    } catch (e) {
      console.log('Web Audio API not supported');
    }
  }

  playTone(frequency, duration, type = 'sine') {
    if (!this.soundEnabled || !this.audioContext) return;

    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = type;

      gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + duration);
    } catch (e) {
      console.log('Error playing tone:', e);
    }
  }

  playFlipSound() {
    this.playTone(800, 0.1);
  }

  playMatchSound() {
    if (!this.soundEnabled || !this.audioContext) return;
    const frequencies = [523.25, 659.25, 783.99];
    frequencies.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.15, 'sine'), i * 100);
    });
  }

  playMismatchSound() {
    this.playTone(300, 0.2, 'sine');
  }

  playTurnSound() {
    this.playTone(700, 0.08);
  }

  playWinSound() {
    if (!this.soundEnabled || !this.audioContext) return;
    const frequencies = [523.25, 659.25, 783.99, 1046.50];
    frequencies.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.2, 'sine'), i * 120);
    });
  }

  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
  }
}
