using System;
using UnityEngine;
using TinyWheels.Core;

namespace TinyWheels.Monetization
{
    public class AdsService : MonoBehaviour, IAdsService
    {
        // Safe compliant default: disabled by default as per specification
        [SerializeField] private bool areAdsEnabled = false;

        public bool IsInitialized { get; private set; } = false;
        public bool AreAdsEnabled => areAdsEnabled && (SaveManager.Instance == null || !SaveManager.Instance.Data.hasRemovedAds);
        public bool IsRewardedAdAvailable => AreAdsEnabled;

        public void Initialize(bool enableAds)
        {
            areAdsEnabled = enableAds;
            IsInitialized = true;
            Debug.Log($"[AdsService] Initialized. Ads active: {AreAdsEnabled}. Compliance status: Child-Safe (Non-personalized, COPPA compliant).");
        }

        public void ShowInterstitial(string placement, Action onClosed)
        {
            if (!AreAdsEnabled)
            {
                onClosed?.Invoke();
                return;
            }

            Debug.Log($"[AdsService] Simulated Child-Safe Interstitial displayed for placement: {placement}");
            onClosed?.Invoke();
        }

        public void ShowRewarded(string placement, Action onRewarded, Action onClosed)
        {
            if (!AreAdsEnabled)
            {
                Debug.LogWarning("[AdsService] Rewarded ads currently disabled.");
                onClosed?.Invoke();
                return;
            }

            Debug.Log($"[AdsService] Simulated Child-Safe Rewarded Ad completed for: {placement}");
            onRewarded?.Invoke();
            onClosed?.Invoke();
        }
    }
}
