/**
 * Google AdSense Website Configuration for MotuPlay Arcade
 * Safe environment-specific publisher configuration.
 */

export interface AdSenseConfig {
  publisherId: string;
  isEnabled: boolean;
  autoAdsEnabled: boolean;
  childDirectedTreatment: boolean;
  adUnitIds: {
    homepageHeroBanner?: string;
    gameSidebarBanner?: string;
    gameFooterLeaderboard?: string;
  };
}

export const DEFAULT_ADSENSE_CONFIG: AdSenseConfig = {
  // Compliant default: Safe disabled state. Real publisher ID will be provided upon AdSense verification.
  publisherId: 'ca-pub-0000000000000000',
  isEnabled: false,
  autoAdsEnabled: false,
  childDirectedTreatment: true,
  adUnitIds: {
    homepageHeroBanner: '0000000001',
    gameSidebarBanner: '0000000002',
    gameFooterLeaderboard: '0000000003'
  }
};
