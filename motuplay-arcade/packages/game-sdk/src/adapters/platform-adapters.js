/**
 * MotuPlay Platform Adapters
 * Allows games built with MotuPlay SDK to seamlessly export to
 * CrazyGames, Poki, GamePix, and Standalone Web.
 */

(function (global) {
  'use strict';

  var PlatformAdapters = {
    detectPlatform: function () {
      if (typeof window.CrazyGames !== 'undefined') return 'crazygames';
      if (typeof window.PokiSDK !== 'undefined') return 'poki';
      if (typeof window.GamePix !== 'undefined') return 'gamepix';
      return 'motuplay';
    },

    bridge: function (motuPlayInstance) {
      var platform = this.detectPlatform();
      console.log('[MotuPlay Platform Adapter] Active platform bridge:', platform);

      if (platform === 'crazygames') {
        motuPlayInstance.requestAd = function () {
          return new Promise(function (resolve) {
            if (window.CrazyGames.SDK && window.CrazyGames.SDK.ad) {
              window.CrazyGames.SDK.ad.requestAd('midgame', {
                adFinished: function () { resolve({ status: 'completed' }); },
                adError: function () { resolve({ status: 'failed' }); }
              });
            } else {
              resolve({ status: 'bypassed' });
            }
          });
        };
      } else if (platform === 'poki') {
        motuPlayInstance.requestAd = function () {
          return new Promise(function (resolve) {
            if (window.PokiSDK) {
              window.PokiSDK.commercialBreak().then(function () {
                resolve({ status: 'completed' });
              }).catch(function () {
                resolve({ status: 'bypassed' });
              });
            } else {
              resolve({ status: 'bypassed' });
            }
          });
        };
      }
    }
  };

  global.MotuPlayAdapters = PlatformAdapters;
})(typeof window !== 'undefined' ? window : this);
