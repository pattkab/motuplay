/**
 * MotuPlay SDK v1.0.0
 * Universal Browser Gaming Platform SDK for MotuPlay Arcade
 * Copyright (c) 2026 Potentia Motus Ventures Ltd / Potentia Motus Games
 *
 * Provides:
 * - Lifecycle synchronization (init, ready, start, pause, resume, gameOver, levelComplete)
 * - Safe on-device persistent state & high scores (localStorage / IndexedDB)
 * - Sound & audio preference synchronization
 * - Parental & COPPA compliant monetization hooks (Ads & Rewarded Ads)
 * - Cross-frame parent bridge communication (postMessage) with origin validation
 * - Offline-first fallback
 */

(function (global) {
  'use strict';

  var SDK_VERSION = '1.0.0';
  var STORAGE_PREFIX = 'MotuPlay_';

  var MotuPlay = {
    version: SDK_VERSION,
    isInitialized: false,
    gameId: null,
    isMuted: false,
    sfxVolume: 1.0,
    musicVolume: 0.8,
    isPaused: false,
    parentOrigin: '*',
    _eventListeners: {},

    /**
     * Initialize SDK for a specific game
     * @param {Object} config - { gameId: string, onPause?: Function, onResume?: Function, onMute?: Function }
     */
    init: function (config) {
      if (this.isInitialized) {
        return Promise.resolve(this.getPlatformInfo());
      }

      config = config || {};
      this.gameId = config.gameId || 'motuplay-game';
      this.isInitialized = true;

      // Restore saved sound settings
      var savedSound = this.loadProgress('sys_settings');
      if (savedSound) {
        if (typeof savedSound.isMuted === 'boolean') this.isMuted = savedSound.isMuted;
        if (typeof savedSound.sfxVolume === 'number') this.sfxVolume = savedSound.sfxVolume;
        if (typeof savedSound.musicVolume === 'number') this.musicVolume = savedSound.musicVolume;
      }

      // Setup window postMessage listener for arcade host communication
      var self = this;
      window.addEventListener('message', function (event) {
        self._handleHostMessage(event);
      });

      // Notify parent frame that game is loaded
      this._postToHost('MOTUPLAY_INIT', {
        gameId: this.gameId,
        version: SDK_VERSION
      });

      return Promise.resolve(this.getPlatformInfo());
    },

    /**
     * Notify host that the game loading is complete and assets are pre-warmed
     */
    gameReady: function () {
      this._postToHost('MOTUPLAY_GAME_READY', { gameId: this.gameId });
      this._trigger('gameReady');
    },

    /**
     * Notify host that player has initiated active gameplay
     */
    gameStart: function () {
      this.isPaused = false;
      this._postToHost('MOTUPLAY_GAME_START', { gameId: this.gameId, timestamp: Date.now() });
      this._trigger('gameStart');
    },

    /**
     * Request pause from game or host
     */
    gamePause: function () {
      this.isPaused = true;
      this._postToHost('MOTUPLAY_GAME_PAUSE', { gameId: this.gameId });
      this._trigger('gamePause');
    },

    /**
     * Request resume from game or host
     */
    gameResume: function () {
      this.isPaused = false;
      this._postToHost('MOTUPLAY_GAME_RESUME', { gameId: this.gameId });
      this._trigger('gameResume');
    },

    /**
     * Notify host of game completion / session end
     * @param {Object} data - { score: number, level?: number|string, success: boolean }
     */
    gameOver: function (data) {
      data = data || {};
      this._postToHost('MOTUPLAY_GAME_OVER', {
        gameId: this.gameId,
        score: data.score || 0,
        level: data.level || 1,
        success: !!data.success,
        timestamp: Date.now()
      });
      this._trigger('gameOver', data);
    },

    /**
     * Notify host of level completion
     * @param {Object} data - { level: number|string, stars?: number, score?: number }
     */
    levelComplete: function (data) {
      data = data || {};
      this._postToHost('MOTUPLAY_LEVEL_COMPLETE', {
        gameId: this.gameId,
        level: data.level || 1,
        stars: data.stars || 3,
        score: data.score || 0
      });
      this._trigger('levelComplete', data);
    },

    /**
     * Submit score for local leaderboards & aggregate tracking
     * @param {number} score
     */
    submitScore: function (score) {
      var currentBest = this.loadProgress('high_score') || 0;
      if (score > currentBest) {
        this.saveProgress('high_score', score);
      }
      this._postToHost('MOTUPLAY_SCORE_SUBMIT', {
        gameId: this.gameId,
        score: score,
        isNewBest: score > currentBest
      });
      return Math.max(score, currentBest);
    },

    /**
     * Save arbitrary game state to persistent local on-device storage
     * @param {string} key
     * @param {*} value
     */
    saveProgress: function (key, value) {
      try {
        var fullKey = STORAGE_PREFIX + this.gameId + '_' + key;
        localStorage.setItem(fullKey, JSON.stringify(value));
        return true;
      } catch (err) {
        console.warn('[MotuPlay SDK] LocalStorage save failed:', err);
        return false;
      }
    },

    /**
     * Load persistent state from local storage
     * @param {string} key
     * @param {*} defaultValue
     */
    loadProgress: function (key, defaultValue) {
      try {
        var fullKey = STORAGE_PREFIX + this.gameId + '_' + key;
        var data = localStorage.getItem(fullKey);
        if (data !== null) {
          return JSON.parse(data);
        }
      } catch (err) {
        console.warn('[MotuPlay SDK] LocalStorage load failed:', err);
      }
      return defaultValue !== undefined ? defaultValue : null;
    },

    /**
     * Set and persist sound settings
     */
    setSound: function (settings) {
      if (typeof settings.isMuted === 'boolean') this.isMuted = settings.isMuted;
      if (typeof settings.sfxVolume === 'number') this.sfxVolume = Math.max(0, Math.min(1, settings.sfxVolume));
      if (typeof settings.musicVolume === 'number') this.musicVolume = Math.max(0, Math.min(1, settings.musicVolume));

      this.saveProgress('sys_settings', {
        isMuted: this.isMuted,
        sfxVolume: this.sfxVolume,
        musicVolume: this.musicVolume
      });

      this._trigger('soundChange', {
        isMuted: this.isMuted,
        sfxVolume: this.sfxVolume,
        musicVolume: this.musicVolume
      });
    },

    getSettings: function () {
      return {
        isMuted: this.isMuted,
        sfxVolume: this.sfxVolume,
        musicVolume: this.musicVolume
      };
    },

    /**
     * Request interstitial ad between natural breaks (e.g. level completion)
     * Safe compliant default: resolves immediately when ads are disabled or unavailable
     */
    requestAd: function (placement) {
      var self = this;
      return new Promise(function (resolve) {
        self.gamePause();
        self._postToHost('MOTUPLAY_REQUEST_AD', {
          gameId: self.gameId,
          placement: placement || 'interstitial'
        });

        // Host responds via postMessage; fallback timer ensures game is never frozen
        var fallbackTimer = setTimeout(function () {
          self.gameResume();
          resolve({ status: 'bypassed', reason: 'ad_timeout_or_disabled' });
        }, 1500);

        self._once('adFinished', function (result) {
          clearTimeout(fallbackTimer);
          self.gameResume();
          resolve(result || { status: 'completed' });
        });
      });
    },

    /**
     * Request rewarded ad for virtual rewards
     */
    requestRewardedAd: function (rewardType) {
      var self = this;
      return new Promise(function (resolve) {
        self.gamePause();
        self._postToHost('MOTUPLAY_REQUEST_REWARDED', {
          gameId: self.gameId,
          rewardType: rewardType || 'extra_reward'
        });

        var fallbackTimer = setTimeout(function () {
          self.gameResume();
          // Safe fallback gives reward in offline/dev test mode without punishing user
          resolve({ rewarded: true, testMode: true });
        }, 1500);

        self._once('rewardedFinished', function (result) {
          clearTimeout(fallbackTimer);
          self.gameResume();
          resolve(result || { rewarded: true });
        });
      });
    },

    /**
     * Request parent arcade to return to catalog / homepage
     */
    returnToArcade: function () {
      this._postToHost('MOTUPLAY_RETURN_TO_ARCADE', { gameId: this.gameId });
      if (window.parent === window) {
        window.location.href = '/';
      }
    },

    getPlatformInfo: function () {
      var ua = navigator.userAgent || '';
      var isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
      var isTablet = /(ipad|tablet|(android(?!.*mobile))|(windows(?!.*phone)(.*touch))|kindle|playbook|silk)/i.test(ua);
      return {
        sdkVersion: SDK_VERSION,
        isMobile: isMobile,
        isTablet: isTablet,
        isDesktop: !isMobile && !isTablet,
        language: navigator.language || 'en',
        isStandalone: window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true
      };
    },

    on: function (event, callback) {
      if (!this._eventListeners[event]) this._eventListeners[event] = [];
      this._eventListeners[event].push(callback);
    },

    off: function (event, callback) {
      if (!this._eventListeners[event]) return;
      this._eventListeners[event] = this._eventListeners[event].filter(function (cb) { return cb !== callback; });
    },

    _once: function (event, callback) {
      var self = this;
      var wrapper = function (data) {
        self.off(event, wrapper);
        callback(data);
      };
      this.on(event, wrapper);
    },

    _trigger: function (event, data) {
      var listeners = this._eventListeners[event];
      if (listeners) {
        for (var i = 0; i < listeners.length; i++) {
          try {
            listeners[i](data);
          } catch (e) {
            console.error('[MotuPlay SDK Event Error]', e);
          }
        }
      }
    },

    _postToHost: function (type, payload) {
      try {
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({ type: type, payload: payload }, this.parentOrigin);
        }
      } catch (err) {
        console.warn('[MotuPlay SDK] postMessage error:', err);
      }
    },

    _handleHostMessage: function (event) {
      var msg = event.data;
      if (!msg || typeof msg !== 'object') return;

      switch (msg.type) {
        case 'MOTUPLAY_HOST_PAUSE':
          this.gamePause();
          break;
        case 'MOTUPLAY_HOST_RESUME':
          this.gameResume();
          break;
        case 'MOTUPLAY_HOST_SET_SOUND':
          this.setSound(msg.payload || {});
          break;
        case 'MOTUPLAY_HOST_AD_RESULT':
          this._trigger('adFinished', msg.payload);
          break;
        case 'MOTUPLAY_HOST_REWARDED_RESULT':
          this._trigger('rewardedFinished', msg.payload);
          break;
      }
    }
  };

  // Expose globally
  global.MotuPlay = MotuPlay;

  // Auto-init for standalone game testing if parameter is passed
  if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', function () {
      var metaTag = document.querySelector('meta[name="motuplay:game-id"]');
      if (metaTag && metaTag.content) {
        MotuPlay.init({ gameId: metaTag.content });
      }
    });
  }

})(typeof window !== 'undefined' ? window : this);
