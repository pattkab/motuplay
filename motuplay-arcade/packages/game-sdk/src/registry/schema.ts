/**
 * MotuPlay Game Registry Schema
 */

export type GameCategory =
  | 'driving'
  | 'racing'
  | 'puzzle'
  | 'action'
  | 'sports'
  | 'brain'
  | 'casual'
  | 'simulation'
  | 'adventure';

export type GameStatus =
  | 'draft'
  | 'in-development'
  | 'testing'
  | 'ready'
  | 'published'
  | 'maintenance'
  | 'archived';

export type GameEngine = 'threejs' | 'phaser' | 'html5-canvas' | 'webgl' | 'existing';

export interface GameControlItem {
  device: 'keyboard' | 'mouse' | 'touch' | 'gamepad';
  action: string;
  keys: string[];
}

export interface GameManifest {
  id: string;
  title: string;
  slug: string;
  version: string;
  tagline: string;
  category: GameCategory;
  tags: string[];
  engine: GameEngine;
  orientation: 'portrait' | 'landscape' | 'responsive';
  supportsMobile: boolean;
  supportsDesktop: boolean;
  status: GameStatus;
  featured: boolean;
  monetizationEnabled: boolean;
  publisher: string;
  developer: string;
  releaseDate: string;
  lastUpdated: string;
  assetSizeApprox: string;
  ratingAverage?: number;
  ratingCount?: number;
  entryPoint: string; // e.g. "/games/tiny-wheels/index.html"
  thumbnail: string;  // e.g. "/games/tiny-wheels/thumbnail.webp"
  coverImage: string;
  screenshots: string[];
  shortDescription: string;
  fullDescription: string;
  controls: GameControlItem[];
  tips: string[];
  features: string[];
}
