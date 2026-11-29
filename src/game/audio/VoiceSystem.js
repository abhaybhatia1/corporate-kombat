// Dynamic Voice Acting & Speech System for Corporate Kombat

import { CHARACTER_DIALOGUES, CROWD_CHEERS } from './DialogueLines.js';
import { soundFX } from './SoundFX.js';

class VoiceSystem {
  constructor() {
    this.voices = [];
    this.initialized = false;
    this.isMuted = false;
    this.volume = 1.0;
    this.currentSpeaker = null;
    this.subtitleCallback = null;
    this.audioContext = null;
    this.lastSpokenTime = {};

    this.init();
  }

  init() {
    if (typeof window === 'undefined') return;

    const populateVoices = () => {
      if ('speechSynthesis' in window) {
        this.voices = window.speechSynthesis.getVoices();
      }
    };

    populateVoices();
    if ('speechSynthesis' in window && window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = populateVoices;
    }

    this.initialized = true;
  }

  onSubtitle(callback) {
    this.subtitleCallback = callback;
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.isMuted && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    return this.isMuted;
  }

  getVoiceForCharacter(characterKey) {
    const config = CHARACTER_DIALOGUES[characterKey]?.voiceConfig || {};
    const gender = config.gender || 'male';

    if (!this.voices || this.voices.length === 0) {
      if ('speechSynthesis' in window) {
        this.voices = window.speechSynthesis.getVoices();
      }
    }

    // Helper to identify Indian English / Hindi voice
    const isIndian = (v) => {
      const lang = (v.lang || '').toLowerCase();
      const name = (v.name || '').toLowerCase();
      return lang.includes('-in') || lang.includes('_in') || lang.startsWith('hi') ||
             name.includes('india') || name.includes('hindi') || name.includes('ravi') ||
             name.includes('heera') || name.includes('kalpana') || name.includes('hemant') ||
             name.includes('neerja') || name.includes('veena') || name.includes('rishi') ||
             name.includes('lekha') || name.includes('sangeeta') || name.includes('kavya') ||
             name.includes('prabhat');
    };

    const indianVoices = (this.voices || []).filter(isIndian);

    if (indianVoices.length > 0) {
      if (gender === 'female') {
        const female = indianVoices.find(v => {
          const n = v.name.toLowerCase();
          return n.includes('female') || n.includes('heera') || n.includes('kalpana') ||
                 n.includes('neerja') || n.includes('veena') || n.includes('lekha') ||
                 n.includes('sangeeta') || n.includes('kavya');
        });
        if (female) return female;
      } else {
        const male = indianVoices.find(v => {
          const n = v.name.toLowerCase();
          return n.includes('male') || n.includes('ravi') || n.includes('hemant') ||
                 n.includes('prabhat') || n.includes('rishi');
        });
        if (male) return male;
      }
      return indianVoices[0];
    }

    // Fallback: If no Indian voice is explicitly named, try any voice matching 'hi' or 'in'
    const fallbackIn = (this.voices || []).find(v => {
      const l = (v.lang || '').toLowerCase();
      return l.includes('in') || l.includes('hi');
    });
    if (fallbackIn) return fallbackIn;

    return this.voices?.[0] || null;
  }

  /**
   * Speak a dialogue line for a character.
   * Priority: 3 = Victory / Defeat (Immediate & overrides all)
   *           2 = Ultimate / Special move
   *           1 = Hits / Intro / Combat
   *           0 = Random taunts / crowd
   */
  speak(characterKey, line, priority = 1, onEnd = null) {
    if (this.isMuted) {
      if (onEnd) onEnd();
      return;
    }

    // Prevent spamming low priority lines from the same character within 1.2s
    const now = Date.now();
    if (priority < 2 && this.lastSpokenTime[characterKey] && now - this.lastSpokenTime[characterKey] < 1200) {
      return;
    }
    this.lastSpokenTime[characterKey] = now;

    const charData = CHARACTER_DIALOGUES[characterKey];
    const config = charData?.voiceConfig || { pitch: 1.0, rate: 1.0, accent: 'hi-IN' };

    if (!('speechSynthesis' in window)) {
      this.fallbackProceduralVocal(config.pitch, priority);
      if (onEnd) setTimeout(onEnd, 1500);
      return;
    }

    try {
      if (priority >= 2) {
        window.speechSynthesis.cancel();
      }

      const utterance = new SpeechSynthesisUtterance(line);
      utterance.voice = this.getVoiceForCharacter(characterKey);
      // Explicitly set Indian English / Hindi accent locale
      utterance.lang = config.accent || 'hi-IN';
      utterance.pitch = config.pitch || 1.0;
      utterance.rate = config.rate || 1.0;
      utterance.volume = this.volume;

      utterance.onend = () => {
        this.currentSpeaker = null;
        if (onEnd) onEnd();
      };

      utterance.onerror = (e) => {
        if (onEnd) onEnd();
      };

      this.currentSpeaker = characterKey;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      if (onEnd) onEnd();
    }
  }

  speakRandom(characterKey, category, priority = 1) {
    const list = CHARACTER_DIALOGUES[characterKey]?.[category];
    if (!list) return;

    if (Array.isArray(list)) {
      if (list.length === 0) return;
      const index = Math.floor(Math.random() * list.length);
      this.speak(characterKey, list[index], priority);
    } else if (typeof list === 'string') {
      this.speak(characterKey, list, priority);
    }
  }

  speakCrowd() {
    if (this.isMuted) return;
    soundFX.playCrowdCheer();
  }

  // Procedural formant synthesizer for rich vocal shouts
  fallbackProceduralVocal(pitchMultiplier = 1.0, priority = 1) {
    soundFX.ensureContext();
    if (!soundFX.ctx || this.isMuted) return;

    const t = soundFX.ctx.currentTime;
    const osc = soundFX.ctx.createOscillator();
    const formantFilter1 = soundFX.ctx.createBiquadFilter();
    const formantFilter2 = soundFX.ctx.createBiquadFilter();
    const gain = soundFX.ctx.createGain();

    // Formants for vowel 'A' or 'O'
    const baseFreq = 140 * pitchMultiplier;
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(baseFreq, t);
    osc.frequency.linearRampToValueAtTime(baseFreq * 1.15, t + 0.15);
    osc.frequency.linearRampToValueAtTime(baseFreq * 0.9, t + 0.35);

    formantFilter1.type = 'bandpass';
    formantFilter1.frequency.setValueAtTime(700, t);
    formantFilter1.Q.setValueAtTime(5, t);

    formantFilter2.type = 'bandpass';
    formantFilter2.frequency.setValueAtTime(1200, t);
    formantFilter2.Q.setValueAtTime(5, t);

    const dur = priority >= 2 ? 0.6 : 0.28;
    gain.gain.setValueAtTime(0.45 * this.volume, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

    osc.connect(formantFilter1);
    osc.connect(formantFilter2);
    formantFilter1.connect(gain);
    formantFilter2.connect(gain);
    gain.connect(soundFX.sfxGain);

    osc.start(t);
    osc.stop(t + dur);
  }
}

export const voiceSystem = new VoiceSystem();
