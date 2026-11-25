/**
 * MotuPlay Universal Audio Manager v2.0
 * High-fidelity, zero-dependency Web Audio procedural audio synthesis engine.
 * Fully compliant with browser autoplay restrictions, volume persistence, and tab visibility lifecycles.
 * Copyright (c) 2026 Potentia Motus Ventures Ltd / Potentia Motus Games
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'MotuPlay_audio_settings_v2';

  var MotuAudio = {
    ctx: null,
    masterGain: null,
    sfxGain: null,
    musicGain: null,
    isMuted: false,
    masterVolume: 1.0,
    sfxVolume: 0.9,
    musicVolume: 0.7,
    isInitialized: false,
    _activeLoops: {},
    _bgmStep: 0,
    _bgmTimer: null,
    _bgmStyle: null,

    init: function () {
      if (this.isInitialized && this.ctx) {
        if (this.ctx.state === 'suspended') {
          this.ctx.resume();
        }
        return;
      }

      var AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;

      this.ctx = new AudioContext();

      // Master -> SFX & Music routing
      this.masterGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();

      this.sfxGain.connect(this.masterGain);
      this.musicGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.loadSettings();
      this.applyGains();

      this.isInitialized = true;

      // Handle visibility change
      var self = this;
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
          if (self.ctx && self.ctx.state === 'running') self.ctx.suspend();
        } else {
          if (self.ctx && self.ctx.state === 'suspended' && !self.isMuted) self.ctx.resume();
        }
      });
    },

    ensureContext: function () {
      if (!this.ctx) this.init();
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    },

    loadSettings: function () {
      try {
        var raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          var data = JSON.parse(raw);
          if (typeof data.isMuted === 'boolean') this.isMuted = data.isMuted;
          if (typeof data.masterVolume === 'number') this.masterVolume = data.masterVolume;
          if (typeof data.sfxVolume === 'number') this.sfxVolume = data.sfxVolume;
          if (typeof data.musicVolume === 'number') this.musicVolume = data.musicVolume;
        }
      } catch (e) {}
    },

    saveSettings: function () {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          isMuted: this.isMuted,
          masterVolume: this.masterVolume,
          sfxVolume: this.sfxVolume,
          musicVolume: this.musicVolume
        }));
      } catch (e) {}
    },

    applyGains: function () {
      if (!this.ctx) return;
      var now = this.ctx.currentTime;
      var master = this.isMuted ? 0 : this.masterVolume;
      this.masterGain.gain.setValueAtTime(master, now);
      this.sfxGain.gain.setValueAtTime(this.sfxVolume, now);
      this.musicGain.gain.setValueAtTime(this.musicVolume, now);
    },

    setMasterVolume: function (vol) {
      this.masterVolume = Math.max(0, Math.min(1, vol));
      this.applyGains();
      this.saveSettings();
    },

    setSfxVolume: function (vol) {
      this.sfxVolume = Math.max(0, Math.min(1, vol));
      this.applyGains();
      this.saveSettings();
    },

    setMusicVolume: function (vol) {
      this.musicVolume = Math.max(0, Math.min(1, vol));
      this.applyGains();
      this.saveSettings();
    },

    toggleMute: function () {
      this.isMuted = !this.isMuted;
      this.applyGains();
      this.saveSettings();
      return this.isMuted;
    },

    // --- PROCEDURAL SOUND EFFECTS ---

    playCoin: function () {
      this.ensureContext();
      if (!this.ctx) return;
      var now = this.ctx.currentTime;
      var osc = this.ctx.createOscillator();
      var gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(987.77, now); // B5
      osc.frequency.setValueAtTime(1318.51, now + 0.07); // E6
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.22);
    },

    playHorn: function () {
      this.ensureContext();
      if (!this.ctx) return;
      var now = this.ctx.currentTime;
      var self = this;
      [440, 554.37].forEach(function (f) {
        var osc = self.ctx.createOscillator();
        var gain = self.ctx.createGain();
        osc.connect(gain);
        gain.connect(self.sfxGain);
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f, now);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
        osc.start(now);
        osc.stop(now + 0.32);
      });
    },

    playImpact: function (intensity) {
      this.ensureContext();
      if (!this.ctx) return;
      intensity = intensity || 1.0;
      var now = this.ctx.currentTime;
      var osc = this.ctx.createOscillator();
      var gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(140 * intensity, now);
      osc.frequency.exponentialRampToValueAtTime(35, now + 0.25);
      gain.gain.setValueAtTime(Math.min(0.4 * intensity, 0.6), now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    },

    playJump: function () {
      this.ensureContext();
      if (!this.ctx) return;
      var now = this.ctx.currentTime;
      var osc = this.ctx.createOscillator();
      var gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(560, now + 0.22);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.22);
    },

    playPowerUp: function () {
      this.ensureContext();
      if (!this.ctx) return;
      var now = this.ctx.currentTime;
      var self = this;
      [330, 440, 554, 659, 880].forEach(function (freq, i) {
        var osc = self.ctx.createOscillator();
        var gain = self.ctx.createGain();
        osc.connect(gain);
        gain.connect(self.sfxGain);
        var t = now + i * 0.06;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.18, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
        osc.start(t);
        osc.stop(t + 0.18);
      });
    },

    playFanfare: function () {
      this.ensureContext();
      if (!this.ctx) return;
      var now = this.ctx.currentTime;
      var self = this;
      var notes = [523.25, 659.25, 783.99, 1046.50];
      notes.forEach(function (freq, idx) {
        var osc = self.ctx.createOscillator();
        var gain = self.ctx.createGain();
        osc.connect(gain);
        gain.connect(self.sfxGain);
        var t = now + idx * 0.14;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.25, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
        osc.start(t);
        osc.stop(t + 0.32);
      });
    },

    playPop: function (pitchMult) {
      this.ensureContext();
      if (!this.ctx) return;
      pitchMult = pitchMult || 1.0;
      var now = this.ctx.currentTime;
      var osc = this.ctx.createOscillator();
      var gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(400 * pitchMult, now);
      osc.frequency.exponentialRampToValueAtTime(120 * pitchMult, now + 0.08);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    },

    playMerge: function (scaleStep) {
      this.ensureContext();
      if (!this.ctx) return;
      var scale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99, 880.00, 1046.50];
      var freq = scale[Math.min(scaleStep || 0, scale.length - 1)];
      var now = this.ctx.currentTime;
      var osc = this.ctx.createOscillator();
      var gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.28);
    },

    playSizzle: function () {
      this.ensureContext();
      if (!this.ctx) return;
      var now = this.ctx.currentTime;
      // Synthesize noise for frying pan
      var bufferSize = this.ctx.sampleRate * 0.4;
      var buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      var data = buffer.getChannelData(0);
      for (var i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.2;
      }
      var noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      var filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(2800, now);
      filter.Q.setValueAtTime(1.5, now);

      var gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);

      noise.start(now);
      noise.stop(now + 0.4);
    },

    playChop: function () {
      this.ensureContext();
      if (!this.ctx) return;
      var now = this.ctx.currentTime;
      var osc = this.ctx.createOscillator();
      var gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.exponentialRampToValueAtTime(90, now + 0.05);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.05);
    },

    playSwish: function () {
      this.ensureContext();
      if (!this.ctx) return;
      var now = this.ctx.currentTime;
      var bufferSize = this.ctx.sampleRate * 0.18;
      var buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      var data = buffer.getChannelData(0);
      for (var i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.25;
      }
      var noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      var filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(1800, now);

      var gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);

      noise.start(now);
      noise.stop(now + 0.18);
    },

    playWhistle: function () {
      this.ensureContext();
      if (!this.ctx) return;
      var now = this.ctx.currentTime;
      var self = this;
      [2400, 2650].forEach(function (f) {
        var osc = self.ctx.createOscillator();
        var gain = self.ctx.createGain();
        osc.connect(gain);
        gain.connect(self.sfxGain);
        osc.frequency.setValueAtTime(f, now);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.setValueAtTime(0.12, now + 0.22);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      });
    },

    playClick: function () {
      this.ensureContext();
      if (!this.ctx) return;
      var now = this.ctx.currentTime;
      var osc = this.ctx.createOscillator();
      var gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.03);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
      osc.start(now);
      osc.stop(now + 0.03);
    },

    // --- CONTINUOUS ENGINE AUDIO ---
    createEngine: function (baseFreq) {
      this.ensureContext();
      if (!this.ctx) return null;
      baseFreq = baseFreq || 55;

      var osc = this.ctx.createOscillator();
      var filter = this.ctx.createBiquadFilter();
      var gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(baseFreq, this.ctx.currentTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(240, this.ctx.currentTime);

      gain.gain.setValueAtTime(0, this.ctx.currentTime);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);
      osc.start();

      return {
        osc: osc,
        filter: filter,
        gain: gain,
        baseFreq: baseFreq,
        update: function (speedRatio, accel) {
          if (!MotuAudio.ctx) return;
          var now = MotuAudio.ctx.currentTime;
          var targetFreq = baseFreq + speedRatio * 90 + (accel ? 25 : 0);
          var targetFilter = 200 + speedRatio * 450 + (accel ? 120 : 0);
          var targetGain = 0.08 + speedRatio * 0.12 + (accel ? 0.06 : 0);

          osc.frequency.setTargetAtTime(targetFreq, now, 0.06);
          filter.frequency.setTargetAtTime(targetFilter, now, 0.06);
          gain.gain.setTargetAtTime(targetGain, now, 0.06);
        },
        stop: function () {
          try {
            gain.gain.setValueAtTime(0, MotuAudio.ctx.currentTime);
            osc.stop(MotuAudio.ctx.currentTime + 0.05);
          } catch (e) {}
        }
      };
    },

    // --- PROCEDURAL BGM THEMES ---
    startBGM: function (theme) {
      this.ensureContext();
      if (!this.ctx || this._bgmTimer) return;
      this._bgmStyle = theme || 'arcade';
      this._bgmStep = 0;
      this._tickBGM();
    },

    stopBGM: function () {
      if (this._bgmTimer) {
        clearTimeout(this._bgmTimer);
        this._bgmTimer = null;
      }
    },

    _tickBGM: function () {
      if (!this.ctx || this.isMuted) {
        var self = this;
        this._bgmTimer = setTimeout(function () { self._tickBGM(); }, 250);
        return;
      }

      var melody;
      if (this._bgmStyle === 'chill') {
        melody = [330, 0, 392, 0, 440, 0, 392, 0, 330, 0, 294, 0, 330, 0, 0, 0];
      } else if (this._bgmStyle === 'driving') {
        melody = [130, 130, 260, 130, 195, 130, 260, 195, 164, 164, 329, 164, 246, 164, 329, 246];
      } else {
        // Arcade upbeat
        melody = [523, 0, 659, 523, 784, 0, 659, 0, 587, 0, 698, 587, 523, 659, 784, 1046];
      }

      var freq = melody[this._bgmStep % melody.length];
      var now = this.ctx.currentTime;
      if (freq > 0) {
        var osc = this.ctx.createOscillator();
        var gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.musicGain);

        osc.type = this._bgmStyle === 'driving' ? 'sawtooth' : 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        var targetGain = this._bgmStyle === 'driving' ? 0.06 : 0.08;
        gain.gain.setValueAtTime(targetGain, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.22);
      }

      this._bgmStep++;
      var self = this;
      var tempo = this._bgmStyle === 'chill' ? 320 : (this._bgmStyle === 'driving' ? 180 : 220);
      this._bgmTimer = setTimeout(function () {
        self._tickBGM();
      }, tempo);
    }
  };

  // Bind initial interaction listener
  function onFirstGesture() {
    MotuAudio.init();
    window.removeEventListener('pointerdown', onFirstGesture);
    window.removeEventListener('keydown', onFirstGesture);
  }
  if (typeof window !== 'undefined') {
    window.addEventListener('pointerdown', onFirstGesture, { once: true });
    window.addEventListener('keydown', onFirstGesture, { once: true });
  }

  global.MotuAudio = MotuAudio;
})(typeof window !== 'undefined' ? window : this);
