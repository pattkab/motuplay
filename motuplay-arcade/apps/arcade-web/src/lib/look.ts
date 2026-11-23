export interface CabinetLook {
  a: string;
  b: string;
  mark: string;
}

const LOOK: Record<string, CabinetLook> = {
  'tiny-wheels': { a: '#ffe14a', b: '#ff2ad4', mark: '🚌' },
  'boda-rush': { a: '#ffb020', b: '#00f5ff', mark: '🏍️' },
  'highway-rush': { a: '#ff2a4a', b: '#ffb020', mark: '🛣️' },
  'monster-stunts': { a: '#b6ff2a', b: '#00f5ff', mark: '🚛' },
  'traffic-tangle': { a: '#3ddcff', b: '#8b5cff', mark: '🚦' },
  'safari-rush': { a: '#ffb020', b: '#d6ff3f', mark: '🦁' },
  'arrow-escape': { a: '#c084fc', b: '#ff2ad4', mark: '🏹' },
  'sort-master': { a: '#00f5ff', b: '#3dff9a', mark: '🧪' },
  'fruit-merge': { a: '#ff4d6d', b: '#ffe14a', mark: '🍉' },
  'block-mania': { a: '#ffe14a', b: '#ff5a1f', mark: '🧱' },
  'bubble-pop': { a: '#ff2ad4', b: '#3ddcff', mark: '🫧' },
  'street-food-tycoon': { a: '#ffe14a', b: '#ff5a1f', mark: '🌯' },
  'penalty-kings': { a: '#3dff9a', b: '#ffe14a', mark: '⚽' },
  'basketball-blitz': { a: '#ff5a1f', b: '#ffe14a', mark: '🏀' },
  'word-safari': { a: '#3dff9a', b: '#00f5ff', mark: '🔤' }
};

export function lookFor(slug: string): CabinetLook {
  return LOOK[slug] ?? { a: '#ff2ad4', b: '#00f5ff', mark: '🎮' };
}
