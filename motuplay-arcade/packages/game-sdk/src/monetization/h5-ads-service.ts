/**
 * Google H5 Games Ads & Monetization Service for MotuPlay Arcade
 * Reference: https://developers.google.com/ad-placement
 *
 * Compliant default: Safe disabled state until publisher credentials &
 * compliance certifications are explicitly confirmed.
 */

export interface H5AdBreakConfig {
  type: 'start' | 'pause' | 'next' | 'browse' | 'reward';
  name?: string;
  beforeAd?: () => void;
  afterAd?: () => void;
  adBreakDone?: (placementInfo: any) => void;
  beforeReward?: (showAdFn: () => void) => void;
  adDismissed?: () => void;
  adViewed?: () => void;
}

export class H5GamesAdsService {
  private static instance: H5GamesAdsService;
  private isEnabled: boolean = false;
  private isConfigured: boolean = false;
  private childDirectedTreatment: boolean = true;
  private adBreakCallback: ((config: H5AdBreakConfig) => void) | null = null;

  private constructor() {
    // Compliant default: disabled until explicitly enabled
    this.isEnabled = false;
  }

  public static getInstance(): H5GamesAdsService {
    if (!H5GamesAdsService.instance) {
      H5GamesAdsService.instance = new H5GamesAdsService();
    }
    return H5GamesAdsService.instance;
  }

  public initialize(enableAds: boolean = false, childDirected: boolean = true): void {
    this.isEnabled = enableAds;
    this.childDirectedTreatment = childDirected;

    if (!enableAds) {
      console.log('[H5GamesAdsService] Initialized in Safe Disabled Mode. Zero ad requests dispatched.');
      return;
    }

    if (typeof window !== 'undefined' && (window as any).adConfig) {
      (window as any).adConfig({
        preloadAdBreaks: 'on',
        sound: 'on',
        tagForChildDirectedTreatment: childDirected ? 1 : 0
      });
      this.isConfigured = true;
      console.log('[H5GamesAdsService] Configured with Google Ad Placement API.');
    }
  }

  /**
   * Request standard interstitial ad at natural gameplay break
   */
  public showInterstitial(placementName: string, onDone: () => void): void {
    if (!this.isEnabled || typeof window === 'undefined' || !(window as any).adBreak) {
      // Safe fallback: immediately invoke completion without disrupting gameplay
      onDone();
      return;
    }

    (window as any).adBreak({
      type: 'next',
      name: placementName,
      beforeAd: () => {
        // Pause active game audio
      },
      afterAd: () => {
        // Resume game audio
      },
      adBreakDone: () => {
        onDone();
      }
    });
  }

  /**
   * Request voluntary rewarded ad for virtual reward
   */
  public showRewarded(rewardName: string, onRewarded: () => void, onDone: () => void): void {
    if (!this.isEnabled || typeof window === 'undefined' || !(window as any).adBreak) {
      // Safe fallback for testing: grants reward without penalty
      onRewarded();
      onDone();
      return;
    }

    (window as any).adBreak({
      type: 'reward',
      name: rewardName,
      beforeReward: (showAdFn: () => void) => {
        showAdFn();
      },
      adViewed: () => {
        onRewarded();
      },
      adDismissed: () => {
        console.log('[H5GamesAdsService] User voluntarily dismissed rewarded ad.');
      },
      adBreakDone: () => {
        onDone();
      }
    });
  }

  public getIsEnabled(): boolean {
    return this.isEnabled;
  }
}

export const H5Ads = H5GamesAdsService.getInstance();
