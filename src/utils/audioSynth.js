// Procedural Romantic Ambient Melody Synthesizer using Web Audio API
// Generates soft, calming, romantic piano and chime chords so the music works instantly
// without any external audio downloads or network failures.

class RomanticMusicSynth {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.timer = null;
    this.gainNode = null;
    this.step = 0;

    // Romantic chord progression in F Major / D Minor (emotional, dreamy, loving)
    // Fmaj7 -> Dm7 -> Bbmaj7 -> Cadd9
    this.chords = [
      [174.61, 220.00, 261.63, 329.63], // Fmaj7 (F3, A3, C4, E4)
      [146.83, 220.00, 261.63, 349.23], // Dm7 (D3, A3, C4, F4)
      [116.54, 174.61, 233.08, 293.66], // Bbmaj7 (Bb2, F3, Bb3, D4)
      [130.81, 196.00, 261.63, 293.66, 392.00] // Cadd9 (C3, G3, C4, D4, G4)
    ];

    this.arpeggioNotes = [
      329.63, 349.23, 392.00, 440.00, 523.25, 587.33, 659.25, 698.46
    ];
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.setValueAtTime(0.3, this.ctx.currentTime);

      // Reverb-like filter
      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.setValueAtTime(1200, this.ctx.currentTime);

      this.gainNode.connect(this.filter);
      this.filter.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTone(freq, duration = 2.5, type = 'sine', volume = 0.15, delay = 0) {
    if (!this.ctx || !this.isPlaying) return;

    const osc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);

    // Warm harmonics
    const startTime = this.ctx.currentTime + delay;
    noteGain.gain.setValueAtTime(0.001, startTime);
    noteGain.gain.exponentialRampToValueAtTime(volume, startTime + 0.1);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(noteGain);
    noteGain.connect(this.gainNode);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.1);
  }

  playChime(freq, delay = 0) {
    if (!this.ctx || !this.isPlaying) return;
    // Layered bell chime
    this.playTone(freq, 3.0, 'sine', 0.1, delay);
    this.playTone(freq * 2, 2.0, 'sine', 0.04, delay);
  }

  tick() {
    if (!this.isPlaying) return;

    const chordIndex = Math.floor(this.step / 4) % this.chords.length;
    const currentChord = this.chords[chordIndex];

    // Play bass and warm triad on downbeats
    if (this.step % 4 === 0) {
      currentChord.forEach((note, idx) => {
        this.playTone(note, 4.0, 'sine', 0.08, idx * 0.08);
      });
    }

    // Gentle wandering melody note
    const randomMelodyNote = this.arpeggioNotes[Math.floor(Math.random() * this.arpeggioNotes.length)];
    if (Math.random() > 0.3) {
      this.playChime(randomMelodyNote, 0.2);
    }

    this.step++;
    this.timer = setTimeout(() => this.tick(), 1400);
  }

  start() {
    this.init();
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.step = 0;
    this.tick();
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  playPopSound() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const t = this.ctx.currentTime;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, t);
    osc.frequency.exponentialRampToValueAtTime(800, t + 0.12);
    gain.gain.setValueAtTime(0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.13);
  }

  playKissSound() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const t = this.ctx.currentTime;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(600, t);
    osc.frequency.exponentialRampToValueAtTime(1100, t + 0.08);
    osc.frequency.exponentialRampToValueAtTime(850, t + 0.15);
    gain.gain.setValueAtTime(0.18, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.17);
  }

  playHeartCatchSound() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const t = this.ctx.currentTime;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, t); // C5
    osc.frequency.exponentialRampToValueAtTime(659.25, t + 0.1); // E5
    gain.gain.setValueAtTime(0.25, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.22);
  }
}

export const romanticMusic = new RomanticMusicSynth();
