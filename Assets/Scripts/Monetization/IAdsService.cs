using System;

namespace TinyWheels.Monetization
{
    public interface IAdsService
    {
        bool IsInitialized { get; }
        bool AreAdsEnabled { get; }
        bool IsRewardedAdAvailable { get; }
        void Initialize(bool enableAds);
        void ShowInterstitial(string placement, Action onClosed);
        void ShowRewarded(string placement, Action onRewarded, Action onClosed);
    }
}
