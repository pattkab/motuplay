/**
 * MotuPlay Universal Game Shell v2.0
 * Standardized, unobtrusive player experience overlay.
 * Controls, Pause/Resume, Audio & Graphics Quality settings, Fullscreen, and Interactive Tutorials.
 * Copyright (c) 2026 Potentia Motus Ventures Ltd / Potentia Motus Games
 */
(function (global) {
  'use strict';

  var QUALITY_STORAGE_KEY = 'MotuPlay_quality_pref_v2';
  var TUTORIAL_STORAGE_KEY = 'MotuPlay_tutorial_completed_';

  var SVG_ICONS = {
    pause: '<svg viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
    audioOn: '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>',
    audioOff: '<svg viewBox="0 0 24 24"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73 4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>',
    settings: '<svg viewBox="0 0 24 24"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>',
    fullscreen: '<svg viewBox="0 0 24 24"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>',
    exitFullscreen: '<svg viewBox="0 0 24 24"><path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-14v3h3v2h-5V5h2z"/></svg>'
  };

  var MotuShell = {
    gameId: 'motuplay-game',
    isPaused: false,
    quality: 'medium', // low, medium, high, ultra
    _qualityListeners: [],
    _pauseListeners: [],
    _resumeListeners: [],

    init: function (config) {
      config = config || {};
      this.gameId = config.gameId || 'motuplay-game';

      // Detect & load graphics preference
      this.quality = this.detectOptimalQuality();

      // Ensure Audio engine is loaded
      if (global.MotuAudio) {
        global.MotuAudio.init();
      }

      this.injectStyles();
      this.injectHUD();
      this.injectModals();
      this.bindWindowEvents();
    },

    detectOptimalQuality: function () {
      try {
        var saved = localStorage.getItem(QUALITY_STORAGE_KEY);
        if (saved && ['low', 'medium', 'high', 'ultra'].indexOf(saved) !== -1) {
          return saved;
        }
      } catch (e) {}

      // Heuristic auto-detection
      var cores = navigator.hardwareConcurrency || 4;
      var dpr = window.devicePixelRatio || 1;
      var memory = navigator.deviceMemory || 4;

      if (cores <= 2 || memory < 3) return 'low';
      if (cores >= 8 && dpr >= 2 && memory >= 8) return 'high';
      return 'medium';
    },

    setQuality: function (q) {
      if (['low', 'medium', 'high', 'ultra'].indexOf(q) === -1) return;
      this.quality = q;
      try {
        localStorage.setItem(QUALITY_STORAGE_KEY, q);
      } catch (e) {}

      // Update segmented UI
      var buttons = document.querySelectorAll('.mp-quality-btn');
      buttons.forEach(function (btn) {
        btn.classList.toggle('is-active', btn.dataset.quality === q);
      });

      this._qualityListeners.forEach(function (fn) {
        try { fn(q); } catch (e) {}
      });
    },

    getQuality: function () {
      return this.quality;
    },

    getQualityConfig: function () {
      switch (this.quality) {
        case 'low':
          return { dpr: 1.0, shadowMap: false, shadowSize: 512, particles: 0.35, resolutionScale: 0.85 };
        case 'high':
          return { dpr: Math.min(window.devicePixelRatio || 1, 1.75), shadowMap: true, shadowSize: 2048, particles: 1.0, resolutionScale: 1.0 };
        case 'ultra':
          return { dpr: Math.min(window.devicePixelRatio || 1, 2.0), shadowMap: true, shadowSize: 2048, particles: 1.4, resolutionScale: 1.0 };
        case 'medium':
        default:
          return { dpr: Math.min(window.devicePixelRatio || 1, 1.25), shadowMap: true, shadowSize: 1024, particles: 0.7, resolutionScale: 1.0 };
      }
    },

    onQualityChange: function (fn) {
      this._qualityListeners.push(fn);
    },

    injectStyles: function () {
      if (document.getElementById('mp-shell-styles')) return;
      var link = document.createElement('link');
      link.id = 'mp-shell-styles';
      link.rel = 'stylesheet';
      link.href = '/sdk/motuplay-shell.css';
      document.head.appendChild(link);
    },

    injectHUD: function () {
      if (document.getElementById('mp-shell-hud')) return;
      var hud = document.createElement('div');
      hud.id = 'mp-shell-hud';
      hud.className = 'mp-shell-hud';

      hud.innerHTML = [
        '<button id="mp-btn-pause" class="mp-btn-icon" title="Pause" aria-label="Pause Game">' + SVG_ICONS.pause + '</button>',
        '<button id="mp-btn-audio" class="mp-btn-icon" title="Sound" aria-label="Toggle Audio">' + SVG_ICONS.audioOn + '</button>',
        '<button id="mp-btn-settings" class="mp-btn-icon" title="Settings" aria-label="Game Settings">' + SVG_ICONS.settings + '</button>',
        '<button id="mp-btn-fs" class="mp-btn-icon" title="Fullscreen" aria-label="Toggle Fullscreen">' + SVG_ICONS.fullscreen + '</button>'
      ].join('');

      document.body.appendChild(hud);

      // Event handlers
      var self = this;
      document.getElementById('mp-btn-pause').addEventListener('click', function () {
        self.togglePause();
      });

      document.getElementById('mp-btn-audio').addEventListener('click', function () {
        if (global.MotuAudio) {
          var muted = global.MotuAudio.toggleMute();
          self.updateAudioIcon(muted);
        }
      });

      document.getElementById('mp-btn-settings').addEventListener('click', function () {
        self.openModal('mp-settings-modal');
      });

      document.getElementById('mp-btn-fs').addEventListener('click', function () {
        self.toggleFullscreen();
      });
    },

    injectModals: function () {
      if (document.getElementById('mp-shell-modals')) return;
      var container = document.createElement('div');
      container.id = 'mp-shell-modals';

      var currentAudio = global.MotuAudio || { masterVolume: 1, sfxVolume: 0.9, musicVolume: 0.7 };

      container.innerHTML = [
        // 1. Pause Modal
        '<div id="mp-pause-modal" class="mp-modal-backdrop">',
        '  <div class="mp-modal-card">',
        '    <h2 class="mp-modal-title">Game <span>Paused</span></h2>',
        '    <button class="mp-btn-action" id="mp-pause-resume">Resume</button>',
        '    <button class="mp-btn-secondary" id="mp-pause-restart">Restart</button>',
        '    <button class="mp-btn-secondary" id="mp-pause-settings">Audio & Graphics</button>',
        '    <button class="mp-btn-secondary" id="mp-pause-home">Exit to Arcade</button>',
        '  </div>',
        '</div>',

        // 2. Settings Modal
        '<div id="mp-settings-modal" class="mp-modal-backdrop">',
        '  <div class="mp-modal-card">',
        '    <div class="mp-modal-title">',
        '      <span>Settings</span>',
        '      <button class="mp-modal-close" id="mp-settings-close">✕</button>',
        '    </div>',
        '    <div class="mp-setting-row">',
        '      <span>Graphics</span>',
        '      <div class="mp-segmented">',
        '        <button class="mp-segmented-btn mp-quality-btn" data-quality="low">Low</button>',
        '        <button class="mp-segmented-btn mp-quality-btn" data-quality="medium">Med</button>',
        '        <button class="mp-segmented-btn mp-quality-btn" data-quality="high">High</button>',
        '        <button class="mp-segmented-btn mp-quality-btn" data-quality="ultra">Ultra</button>',
        '      </div>',
        '    </div>',
        '    <div class="mp-setting-row">',
        '      <span>Master Volume</span>',
        '      <input type="range" class="mp-slider" id="mp-vol-master" min="0" max="1" step="0.05" value="' + currentAudio.masterVolume + '">',
        '    </div>',
        '    <div class="mp-setting-row">',
        '      <span>Sound Effects</span>',
        '      <input type="range" class="mp-slider" id="mp-vol-sfx" min="0" max="1" step="0.05" value="' + currentAudio.sfxVolume + '">',
        '    </div>',
        '    <div class="mp-setting-row">',
        '      <span>Music</span>',
        '      <input type="range" class="mp-slider" id="mp-vol-music" min="0" max="1" step="0.05" value="' + currentAudio.musicVolume + '">',
        '    </div>',
        '    <button class="mp-btn-action" id="mp-settings-done">Save & Close</button>',
        '  </div>',
        '</div>'
      ].join('');

      document.body.appendChild(container);

      var self = this;
      // Pause handlers
      document.getElementById('mp-pause-resume').addEventListener('click', function () {
        self.resumeGame();
      });
      document.getElementById('mp-pause-restart').addEventListener('click', function () {
        self.closeModal('mp-pause-modal');
        if (typeof restartPlay === 'function') restartPlay();
        else window.location.reload();
      });
      document.getElementById('mp-pause-settings').addEventListener('click', function () {
        self.closeModal('mp-pause-modal');
        self.openModal('mp-settings-modal');
      });
      document.getElementById('mp-pause-home').addEventListener('click', function () {
        if (global.MotuPlay) global.MotuPlay.returnToArcade();
        else window.location.href = '/';
      });

      // Settings handlers
      document.getElementById('mp-settings-close').addEventListener('click', function () {
        self.closeModal('mp-settings-modal');
      });
      document.getElementById('mp-settings-done').addEventListener('click', function () {
        self.closeModal('mp-settings-modal');
      });

      // Quality selector
      var qualityButtons = document.querySelectorAll('.mp-quality-btn');
      qualityButtons.forEach(function (btn) {
        if (btn.dataset.quality === self.quality) btn.classList.add('is-active');
        btn.addEventListener('click', function () {
          self.setQuality(btn.dataset.quality);
        });
      });

      // Volume sliders
      document.getElementById('mp-vol-master').addEventListener('input', function (e) {
        if (global.MotuAudio) global.MotuAudio.setMasterVolume(parseFloat(e.target.value));
      });
      document.getElementById('mp-vol-sfx').addEventListener('input', function (e) {
        if (global.MotuAudio) global.MotuAudio.setSfxVolume(parseFloat(e.target.value));
      });
      document.getElementById('mp-vol-music').addEventListener('input', function (e) {
        if (global.MotuAudio) global.MotuAudio.setMusicVolume(parseFloat(e.target.value));
      });
    },

    bindWindowEvents: function () {
      var self = this;

      // Auto pause on visibility lost
      document.addEventListener('visibilitychange', function () {
        if (document.hidden && !self.isPaused) {
          self.pauseGame();
        }
      });

      // Keyboard Esc for pause
      window.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          self.togglePause();
        }
      });
    },

    togglePause: function () {
      if (this.isPaused) this.resumeGame();
      else this.pauseGame();
    },

    pauseGame: function () {
      this.isPaused = true;
      document.getElementById('mp-btn-pause').innerHTML = SVG_ICONS.play;
      this.openModal('mp-pause-modal');
      if (global.MotuPlay) global.MotuPlay.gamePause();
      this._pauseListeners.forEach(function (fn) { try { fn(); } catch (e) {} });
    },

    resumeGame: function () {
      this.isPaused = false;
      document.getElementById('mp-btn-pause').innerHTML = SVG_ICONS.pause;
      this.closeModal('mp-pause-modal');
      this.closeModal('mp-settings-modal');
      if (global.MotuPlay) global.MotuPlay.gameResume();
      this._resumeListeners.forEach(function (fn) { try { fn(); } catch (e) {} });
    },

    onPause: function (fn) { this._pauseListeners.push(fn); },
    onResume: function (fn) { this._resumeListeners.push(fn); },

    openModal: function (id) {
      var modal = document.getElementById(id);
      if (modal) modal.classList.add('is-active');
    },

    closeModal: function (id) {
      var modal = document.getElementById(id);
      if (modal) modal.classList.remove('is-active');
    },

    updateAudioIcon: function (isMuted) {
      var btn = document.getElementById('mp-btn-audio');
      if (btn) btn.innerHTML = isMuted ? SVG_ICONS.audioOff : SVG_ICONS.audioOn;
    },

    toggleFullscreen: function () {
      var elem = document.documentElement;
      var fsBtn = document.getElementById('mp-btn-fs');
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        if (elem.requestFullscreen) elem.requestFullscreen();
        else if (elem.webkitRequestFullscreen) elem.webkitRequestFullscreen();
        if (fsBtn) fsBtn.innerHTML = SVG_ICONS.exitFullscreen;
      } else {
        if (document.exitFullscreen) document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        if (fsBtn) fsBtn.innerHTML = SVG_ICONS.fullscreen;
      }
    },

    // --- INTERACTIVE TUTORIAL TOAST SYSTEM ---
    showTutorial: function (stepId, actionText, autoDismissMs) {
      var fullKey = TUTORIAL_STORAGE_KEY + this.gameId + '_' + stepId;
      if (localStorage.getItem(fullKey)) return; // Already completed

      var existing = document.getElementById('mp-tutorial-toast');
      if (existing) existing.remove();

      var toast = document.createElement('div');
      toast.id = 'mp-tutorial-toast';
      toast.className = 'mp-tutorial-toast';
      toast.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg><span>' + actionText + '</span>';

      document.body.appendChild(toast);

      function dismiss() {
        if (toast && toast.parentNode) {
          toast.remove();
          try { localStorage.setItem(fullKey, '1'); } catch (e) {}
        }
      }

      // Auto dismiss on first user interaction
      window.addEventListener('keydown', dismiss, { once: true });
      window.addEventListener('pointerdown', dismiss, { once: true });

      if (autoDismissMs) {
        setTimeout(dismiss, autoDismissMs);
      }
    }
  };

  global.MotuShell = MotuShell;
})(typeof window !== 'undefined' ? window : this);
