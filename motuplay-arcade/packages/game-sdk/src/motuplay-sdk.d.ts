/**
 * TypeScript Type Definitions for MotuPlay SDK v1.0.0
 */

export interface PlatformInfo {
  sdkVersion: string;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  language: string;
  isStandalone: boolean;
}

export interface SoundSettings {
  isMuted?: boolean;
  sfxVolume?: number;
  musicVolume?: number;
}

export interface GameInitConfig {
  gameId: string;
  onPause?: () => void;
  onResume?: () => void;
  onMute?: (muted: boolean) => void;
}

export interface GameOverData {
  score: number;
  level?: number | string;
  success?: boolean;
}

export interface LevelCompleteData {
  level: number | string;
  stars?: number;
  score?: number;
}

export interface AdResult {
  status: 'completed' | 'bypassed' | 'failed';
  reason?: string;
}

export interface RewardedAdResult {
  rewarded: boolean;
  testMode?: boolean;
}

export interface MotuPlaySDK {
  version: string;
  isInitialized: boolean;
  gameId: string | null;
  isMuted: boolean;
  sfxVolume: number;
  musicVolume: number;
  isPaused: boolean;

  init(config: GameInitConfig): Promise<PlatformInfo>;
  gameReady(): void;
  gameStart(): void;
  gamePause(): void;
  gameResume(): void;
  gameOver(data: GameOverData): void;
  levelComplete(data: LevelCompleteData): void;
  submitScore(score: number): number;
  saveProgress(key: string, value: any): boolean;
  loadProgress<T = any>(key: string, defaultValue?: T): T;
  setSound(settings: SoundSettings): void;
  getSettings(): Required<SoundSettings>;
  requestAd(placement?: string): Promise<AdResult>;
  requestRewardedAd(rewardType?: string): Promise<RewardedAdResult>;
  returnToArcade(): void;
  getPlatformInfo(): PlatformInfo;

  on(event: string, callback: (data?: any) => void): void;
  off(event: string, callback: (data?: any) => void): void;
}

declare global {
  interface Window {
    MotuPlay: MotuPlaySDK;
  }
  const MotuPlay: MotuPlaySDK;
}

export default MotuPlay;
