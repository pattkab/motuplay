/**
 * Safe On-Device Local Storage & IndexedDB Adapter
 * Persists user gameplay, unlocked items, favorites, and recent play histories.
 */

export interface ArcadeUserData {
  favorites: string[];
  recentlyPlayed: { id: string; lastPlayed: number }[];
  highScores: Record<string, number>;
  soundSettings: { isMuted: boolean; sfxVolume: number; musicVolume: number };
}

const ARCADE_USER_KEY = 'MotuPlay_Arcade_User_v1';

export class ArcadeStorage {
  public static getUserData(): ArcadeUserData {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = localStorage.getItem(ARCADE_USER_KEY);
        if (raw) return JSON.parse(raw);
      }
    } catch (e) {
      console.warn('[ArcadeStorage] Load error:', e);
    }
    return {
      favorites: ['tiny-wheels'],
      recentlyPlayed: [{ id: 'tiny-wheels', lastPlayed: Date.now() }],
      highScores: {},
      soundSettings: { isMuted: false, sfxVolume: 1.0, musicVolume: 0.8 }
    };
  }

  public static saveUserData(data: ArcadeUserData): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(ARCADE_USER_KEY, JSON.stringify(data));
      }
    } catch (e) {
      console.warn('[ArcadeStorage] Save error:', e);
    }
  }

  public static toggleFavorite(gameId: string): boolean {
    const data = this.getUserData();
    const idx = data.favorites.indexOf(gameId);
    let isFav = false;
    if (idx >= 0) {
      data.favorites.splice(idx, 1);
    } else {
      data.favorites.push(gameId);
      isFav = true;
    }
    this.saveUserData(data);
    return isFav;
  }

  public static recordGameLaunch(gameId: string): void {
    const data = this.getUserData();
    data.recentlyPlayed = data.recentlyPlayed.filter(r => r.id !== gameId);
    data.recentlyPlayed.unshift({ id: gameId, lastPlayed: Date.now() });
    if (data.recentlyPlayed.length > 20) data.recentlyPlayed.pop();
    this.saveUserData(data);
  }
}
