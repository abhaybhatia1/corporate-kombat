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
    const accent = config.accent || 'hi-IN';

    if (!this.voices || this.voices.length === 0) {
      if ('speechSynthesis' in window) {
        this.voices = window.speechSynthesis.getVoices();
      }
    }

    // 1. Look for matching language/accent first (e.g. hi-IN or en-IN)
    let matched = this.voices.filter(v => v.lang.includes('hi') || v.lang.includes('IN'));

    if (gender === 'female') {
      const femaleMatch = matched.find(v => 
        v.name.toLowerCase().includes('female') || 
        v.name.toLowerCase().includes('zira') || 
        v.name.toLowerCase().includes('heera') || 
        v.name.toLowerCase().includes('neerja') ||
        v.name.toLowerCase().includes('veena')
      );
      if (femaleMatch) return femaleMatch;
    } else {
      const maleMatch = matched.find(v => 
        v.name.toLowerCase().includes('male') || 
        v.name.toLowerCase().includes('david') || 
        v.name.toLowerCase().includes('prabhat') || 
        v.name.toLowerCase().includes('ravi')
      );
      if (maleMatch) return maleMatch;
    }

    if (matched.length > 0) return matched[0];

    // 2. Fallback to English general voices
    const enVoices = this.voices.filter(v => v.lang.startsWith('en'));
    if (gender === 'female') {
      const f = enVoices.find(v => v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('zira') || v.name.toLowerCase().includes('susan'));
      if (f) return f;
    }
    return enVoices[0] || this.voices[0] || null;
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
      if (this.subtitleCallback) {
        const charName = CHARACTER_DIALOGUES[characterKey]?.name || characterKey;
        this.subtitleCallback(charName, line);
      }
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
    const charName = charData?.name || characterKey;
    const config = charData?.voiceConfig || { pitch: 1.0, rate: 1.0 };

    // Emit subtitle to UI HUD
    if (this.subtitleCallback) {
      this.subtitleCallback(charName, line, characterKey);
    }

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
      utterance.pitch = config.pitch || 1.0;
      utterance.rate = config.rate || 1.0;
      utterance.volume = this.volume;

      utterance.onend = () => {
        this.currentSpeaker = null;
        if (onEnd) onEnd();
      };

      utterance.onerror = (e) => {
        // Fallback procedural voice if blocked by browser policy
        this.fallbackProceduralVocal(config.pitch, priority);
        if (onEnd) onEnd();
      };

      this.currentSpeaker = characterKey;
      // Play procedural formant accent immediately so there is zero delay in audible audio
      this.fallbackProceduralVocal(config.pitch, priority);
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      this.fallbackProceduralVocal(config.pitch, priority);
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
    const line = CROWD_CHEERS[Math.floor(Math.random() * CROWD_CHEERS.length)];
    soundFX.playCrowdCheer();
    if (this.subtitleCallback) {
      this.subtitleCallback("Cheering Colleagues", line, "crowd");
    }

    // Light synthetic vocal shout
    if ('speechSynthesis' in window && Math.random() < 0.4) {
      try {
        const u = new SpeechSynthesisUtterance(line);
        u.pitch = 1.3;
        u.rate = 1.25;
        u.volume = 0.5 * this.volume;
        window.speechSynthesis.speak(u);
      } catch (e) {}
    }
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
