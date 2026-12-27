import { GameManifest } from './schema';

export const GAME_REGISTRY: GameManifest[] = [
  {
    id: 'tiny-wheels',
    title: 'Tiny Wheels: City Rush',
    slug: 'tiny-wheels',
    version: '1.0.0',
    tagline: 'Drive. Dodge. Collect. Upgrade. Race Again!',
    category: 'driving',
    tags: ['driving', 'racing', '3d', 'school-bus', 'cars', 'arcade', 'kids', 'family'],
    engine: 'threejs',
    orientation: 'portrait',
    supportsMobile: true,
    supportsDesktop: true,
    status: 'published',
    featured: true,
    monetizationEnabled: false,
    publisher: 'Potentia Motus Games',
    developer: 'Potentia Motus Ventures Ltd',
    releaseDate: '2026-11-20',
    lastUpdated: '2026-11-21',
    assetSizeApprox: '650 KB',
    ratingAverage: 4.9,
    ratingCount: 1240,
    entryPoint: '/playables/tiny-wheels/index.html',
    thumbnail: '/images/games/tiny-wheels-thumb.webp',
    coverImage: '/images/games/tiny-wheels-cover.webp',
    screenshots: [
      '/images/games/tiny-wheels-screen1.webp',
      '/images/games/tiny-wheels-screen2.webp',
      '/images/games/tiny-wheels-screen3.webp'
    ],
    shortDescription: 'Flagship 3D arcade driving game! Pick up cartoon passengers in the Sunny School Bus, dodge road hazards, collect coins, and race against AI rivals.',
    fullDescription: 'Tiny Wheels: City Rush is a cheerful 3D arcade driving game featuring vibrant cartoon cities, five miniature vehicles, and three exciting game modes: School Bus Adventure, Endless City Dash, and Mini Racing Championship. Maneuver across three lanes, collect shiny coins and power-ups (Coin Magnet, Protective Shield, Speed Boost, and 2x Multiplier), and upgrade your vehicle stats in the 3D garage.',
    controls: [
      { device: 'keyboard', action: 'Steer Left / Right', keys: ['A / D', 'Arrow Left / Right'] },
      { device: 'keyboard', action: 'Honk Horn', keys: ['H'] },
      { device: 'touch', action: 'Steer & Honk', keys: ['On-screen buttons', 'Horizontal Swipe'] }
    ],
    tips: [
      'In School Bus Adventure, pull completely into the green bus stop zone in the right lane to pick up students.',
      'Grab the blue Shield power-up to absorb an obstacle hit without losing vehicle health.',
      'Upgrade Handling first in the Garage to make lane switches faster and sharper!'
    ],
    features: [
      '3 Game Modes: School Bus Adventure, Endless City Dash, Mini Racing Championship',
      'Five vehicles including a school bus, rescue engine and monster truck',
      'Interactive 3D Garage with upgrades for Speed, Acceleration, and Handling',
      'Parental Gate protection and family-friendly gameplay'
    ]
  },
  {
    id: 'boda-rush',
    title: 'Boda Rush: City Rider',
    slug: 'boda-rush',
    version: '1.0.0',
    tagline: 'Weave through city traffic and deliver express packages!',
    category: 'racing',
    tags: ['motorcycle', 'racing', 'traffic', 'delivery', 'arcade', 'boda-boda'],
    engine: 'html5-canvas',
    orientation: 'responsive',
    supportsMobile: true,
    supportsDesktop: true,
    status: 'published',
    featured: true,
    monetizationEnabled: false,
    publisher: 'Potentia Motus Games',
    developer: 'Potentia Motus Ventures Ltd',
    releaseDate: '2026-11-21',
    lastUpdated: '2026-11-21',
    assetSizeApprox: '280 KB',
    ratingAverage: 4.8,
    ratingCount: 890,
    entryPoint: '/playables/boda-rush/index.html',
    thumbnail: '/images/games/boda-rush-thumb.webp',
    coverImage: '/images/games/boda-rush-cover.webp',
    screenshots: ['/images/games/boda-rush-screen1.webp'],
    shortDescription: 'Hop on your nimble boda-boda motorcycle, weave through lively city streets, deliver packages on time, and upgrade your bike.',
    fullDescription: 'Boda Rush: City Rider puts you in the driver seat of an urban delivery motorcycle! Navigate bustling streets, dodge commuter minibuses, speed over ramps, and collect coins while racing against the delivery countdown. Customize your rider helmet, unlock faster bikes, and master city shortcuts.',
    controls: [
      { device: 'keyboard', action: 'Steer Left / Right', keys: ['A / D', 'Arrow Left / Right'] },
      { device: 'keyboard', action: 'Turbo Boost', keys: ['Space / W / Up Arrow'] },
      { device: 'touch', action: 'Steer & Boost', keys: ['On-screen pedals', 'Touch Drag'] }
    ],
    tips: [
      'Near-miss passes around larger trucks grant instant mini turbo boosts!',
      'Watch out for road potholes—tap boost right before them to bunny hop over.',
      'Deliver packages before the green timer expires for double coin rewards.'
    ],
    features: [
      'Express package delivery missions across distinct city districts',
      'Responsive motorcycle physics with smooth lane weaving',
      'Custom helmets, bikes, and cosmetic exhaust trails',
      'Optimized 60 FPS performance on all mobile devices'
    ]
  },
  {
    id: 'highway-rush',
    title: 'Highway Rush',
    slug: 'highway-rush',
    version: '1.0.0',
    tagline: 'High-speed endless highway racing with dynamic traffic!',
    category: 'racing',
    tags: ['highway', 'racing', 'arcade', 'cars', 'endless', 'speed'],
    engine: 'html5-canvas',
    orientation: 'responsive',
    supportsMobile: true,
    supportsDesktop: true,
    status: 'published',
    featured: true,
    monetizationEnabled: false,
    publisher: 'Potentia Motus Games',
    developer: 'Potentia Motus Ventures Ltd',
    releaseDate: '2026-11-21',
    lastUpdated: '2026-11-21',
    assetSizeApprox: '220 KB',
    ratingAverage: 4.7,
    ratingCount: 650,
    entryPoint: '/playables/highway-rush/index.html',
    thumbnail: '/images/games/highway-rush-thumb.webp',
    coverImage: '/images/games/highway-rush-cover.webp',
    screenshots: ['/images/games/highway-rush-screen1.webp'],
    shortDescription: 'Sprint down multi-lane freeways at blistering speeds! Weave past dense traffic, collect fuel cans and coins, and set new distance records.',
    fullDescription: 'Highway Rush delivers pure arcade driving adrenaline. Change lanes with split-second precision, slipstream behind fast cars for speed boosts, and survive rush hour as day turns into dusk and night across beautiful scenic highways.',
    controls: [
      { device: 'keyboard', action: 'Lane Change', keys: ['A / D', 'Arrow Left / Right'] },
      { device: 'keyboard', action: 'Brake / Accelerate', keys: ['W / S', 'Up / Down'] },
      { device: 'touch', action: 'Steer', keys: ['Touch Left/Right sides of screen'] }
    ],
    tips: [
      'Keep an eye on oncoming brake lights to anticipate traffic slowdowns.',
      'Slipstream directly behind vehicles to recharge your nitro gauge.',
      'Collect yellow fuel canisters to keep your engine running at peak speed.'
    ],
    features: [
      '5-lane high-speed traffic simulation with intelligent AI drivers',
      'Dynamic day, sunset, and night lighting transitions',
      'Nitro boost multiplier for insane top speeds',
      'Personal distance high scores saved locally'
    ]
  },
  {
    id: 'monster-stunts',
    title: 'Monster Stunts',
    slug: 'monster-stunts',
    version: '1.0.0',
    tagline: 'Defy gravity with giant monster trucks and mega ramps!',
    category: 'driving',
    tags: ['monster-truck', 'physics', 'stunts', 'driving', 'jumps'],
    engine: 'html5-canvas',
    orientation: 'landscape',
    supportsMobile: true,
    supportsDesktop: true,
    status: 'published',
    featured: false,
    monetizationEnabled: false,
    publisher: 'Potentia Motus Games',
    developer: 'Potentia Motus Ventures Ltd',
    releaseDate: '2026-11-21',
    lastUpdated: '2026-11-21',
    assetSizeApprox: '260 KB',
    ratingAverage: 4.8,
    ratingCount: 520,
    entryPoint: '/playables/monster-stunts/index.html',
    thumbnail: '/images/games/monster-stunts-thumb.webp',
    coverImage: '/images/games/monster-stunts-cover.webp',
    screenshots: ['/images/games/monster-stunts-screen1.webp'],
    shortDescription: 'Crush obstacles, launch off massive stunt ramps, balance your monster truck mid-air, and stick thrilling landings!',
    fullDescription: 'Take control of roaring big-wheel monster trucks! Conquer roller-coaster stunt tracks filled with giant loops, crumbling bridges, exploding barrel piles, and sheer cliffs. Balance pitch in mid-air to land cleanly on all four massive wheels.',
    controls: [
      { device: 'keyboard', action: 'Gas / Reverse', keys: ['W / S', 'Up / Down'] },
      { device: 'keyboard', action: 'Pitch Air Balance', keys: ['A / D', 'Left / Right'] },
      { device: 'touch', action: 'Drive & Tilt', keys: ['On-screen pedals & balance arrows'] }
    ],
    tips: [
      'Level out your truck before hitting the ground to avoid bouncing out of control.',
      'Performing full backflips mid-air grants 500 bonus stunt points.',
      'Use gentle throttle on steep suspension bridges to maintain tire grip.'
    ],
    features: [
      '2D ragdoll and spring suspension physics',
      'Air flip detection and combo stunt scoring',
      'Multiple monster truck bodies and custom oversized rims',
      'Gentle, humorous cartoon-style wipeouts'
    ]
  },
  {
    id: 'traffic-tangle',
    title: 'Traffic Tangle: Gridlock Escape',
    slug: 'traffic-tangle',
    version: '1.0.0',
    tagline: 'Untangle congested parking lots and clear the road!',
    category: 'puzzle',
    tags: ['puzzle', 'logic', 'traffic', 'brain', 'cars', 'casual'],
    engine: 'html5-canvas',
    orientation: 'responsive',
    supportsMobile: true,
    supportsDesktop: true,
    status: 'published',
    featured: true,
    monetizationEnabled: false,
    publisher: 'Potentia Motus Games',
    developer: 'Potentia Motus Ventures Ltd',
    releaseDate: '2026-11-21',
    lastUpdated: '2026-11-21',
    assetSizeApprox: '180 KB',
    ratingAverage: 4.9,
    ratingCount: 1450,
    entryPoint: '/playables/traffic-tangle/index.html',
    thumbnail: '/images/games/traffic-tangle-thumb.webp',
    coverImage: '/images/games/traffic-tangle-cover.webp',
    screenshots: ['/images/games/traffic-tangle-screen1.webp'],
    shortDescription: 'Slide cars, trucks, and buses to clear the path for the red sports car to escape the jam! Handcrafted and guaranteed solvable puzzles.',
    fullDescription: 'Traffic Tangle is a satisfying logic puzzle game. Vehicles can only slide forward or backward along their orientation. Figure out the exact sequence to free trapped cars from packed parking lots and chaotic intersections. Features 50 progressive levels with undo and hint assistance.',
    controls: [
      { device: 'mouse', action: 'Select & Slide Vehicle', keys: ['Click & Drag'] },
      { device: 'touch', action: 'Slide Vehicle', keys: ['Touch & Swipe'] }
    ],
    tips: [
      'Identify which large truck is blocking the exit first and work backwards.',
      'Remember you have unlimited Undos, so feel free to experiment!',
      'Plan your moves ahead to beat the 3-star minimum move threshold.'
    ],
    features: [
      '50 progressively challenging, verified solvable puzzles',
      'Instant Undo button and step counter',
      'Cheerful sound effects and victory horn celebrations',
      'Zero time pressure—play and relax at your own pace'
    ]
  },
  {
    id: 'safari-rush',
    title: 'Safari Rush',
    slug: 'safari-rush',
    version: '1.0.0',
    tagline: 'Jump, slide and sprint through African savannah landscapes!',
    category: 'action',
    tags: ['runner', 'action', 'safari', 'endless', 'jump', 'animals'],
    engine: 'html5-canvas',
    orientation: 'responsive',
    supportsMobile: true,
    supportsDesktop: true,
    status: 'published',
    featured: false,
    monetizationEnabled: false,
    publisher: 'Potentia Motus Games',
    developer: 'Potentia Motus Ventures Ltd',
    releaseDate: '2026-11-21',
    lastUpdated: '2026-11-21',
    assetSizeApprox: '240 KB',
    ratingAverage: 4.7,
    ratingCount: 480,
    entryPoint: '/playables/safari-rush/index.html',
    thumbnail: '/images/games/safari-rush-thumb.webp',
    coverImage: '/images/games/safari-rush-cover.webp',
    screenshots: ['/images/games/safari-rush-screen1.webp'],
    shortDescription: 'Sprint across golden savannah plains! Leap over ancient fallen acacia trunks, slide under low branches, and collect precious safari gems.',
    fullDescription: 'Safari Rush is an energetic side-scrolling endless runner set in breathtaking nature reserves. Dodge friendly wildlife crossings, jump across river rocks, and grab stamina fruit to keep sprinting as sunset bathes the landscape in warm amber hues.',
    controls: [
      { device: 'keyboard', action: 'Jump', keys: ['W', 'Arrow Up', 'Space'] },
      { device: 'keyboard', action: 'Slide', keys: ['S', 'Arrow Down'] },
      { device: 'touch', action: 'Jump / Slide', keys: ['Swipe Up to Jump', 'Swipe Down to Slide'] }
    ],
    tips: [
      'Double tap jump to perform an acrobatic double leap over wide rock chasms.',
      'Slide early when approaching low thorn branches to stay safely under them.',
      'Collect golden sun medallions for temporary invincibility.'
    ],
    features: [
      'Dynamic parallax savannah backdrop with baobab trees and wildlife silhouettes',
      'Responsive jump, double jump, and slide mechanics',
      'Coin magnet and shield power-up boosts',
      'Smooth performance across all browsers'
    ]
  },
  {
    id: 'arrow-escape',
    title: 'Arrow Escape: Untangle!',
    slug: 'arrow-escape',
    version: '1.0.0',
    tagline: 'Tap arrows in the correct order to clear the board!',
    category: 'puzzle',
    tags: ['puzzle', 'logic', 'arrows', 'brain', 'satisfying', 'casual'],
    engine: 'html5-canvas',
    orientation: 'responsive',
    supportsMobile: true,
    supportsDesktop: true,
    status: 'published',
    featured: true,
    monetizationEnabled: false,
    publisher: 'Potentia Motus Games',
    developer: 'Potentia Motus Ventures Ltd',
    releaseDate: '2026-11-21',
    lastUpdated: '2026-11-21',
    assetSizeApprox: '150 KB',
    ratingAverage: 4.9,
    ratingCount: 1680,
    entryPoint: '/playables/arrow-escape/index.html',
    thumbnail: '/images/games/arrow-escape-thumb.webp',
    coverImage: '/images/games/arrow-escape-cover.webp',
    screenshots: ['/images/games/arrow-escape-screen1.webp'],
    shortDescription: 'A delightfully satisfying logic puzzle! Tap directional arrows whose exit path is clear. Untangle dense clusters without causing collisions.',
    fullDescription: 'Arrow Escape is an addictive spatial puzzle game. Each arrow points Up, Down, Left, or Right. An arrow can only fly off the board if no other arrow blocks its flight path. Think through the clearance chain, tap in harmony, and watch the whole puzzle untangle in a flurry of satisfying chimes!',
    controls: [
      { device: 'mouse', action: 'Select Arrow', keys: ['Left Click'] },
      { device: 'touch', action: 'Select Arrow', keys: ['Tap on Arrow'] }
    ],
    tips: [
      'Look for outermost arrows pointing away from the center—they are always free to leave first.',
      'If an arrow bumps another, it bounces back safely without penalty, so you can test moves freely.',
      'Clearing 3 arrows in rapid succession triggers a combo chime and bonus stars.'
    ],
    features: [
      'Dozens of procedural and handcrafted levels verified with algorithmic solvers',
      'Satisfying whoosh animations and harmonic musical chimes on arrow release',
      'Undo and Hint capabilities',
      'Infinite replayability with clean minimalist visuals'
    ]
  },
  {
    id: 'sort-master',
    title: 'Sort Master: Color Match',
    slug: 'sort-master',
    version: '1.0.0',
    tagline: 'Pour and sort vibrant colors into matching test tubes!',
    category: 'puzzle',
    tags: ['puzzle', 'sorting', 'color-sort', 'brain', 'relaxing', 'casual'],
    engine: 'html5-canvas',
    orientation: 'responsive',
    supportsMobile: true,
    supportsDesktop: true,
    status: 'published',
    featured: false,
    monetizationEnabled: false,
    publisher: 'Potentia Motus Games',
    developer: 'Potentia Motus Ventures Ltd',
    releaseDate: '2026-11-21',
    lastUpdated: '2026-11-21',
    assetSizeApprox: '160 KB',
    ratingAverage: 4.8,
    ratingCount: 1120,
    entryPoint: '/playables/sort-master/index.html',
    thumbnail: '/images/games/sort-master-thumb.webp',
    coverImage: '/images/games/sort-master-cover.webp',
    screenshots: ['/images/games/sort-master-screen1.webp'],
    shortDescription: 'The classic relaxing water and ball sorting puzzle! Pour colored liquids into flasks until each vessel holds a single uniform color.',
    fullDescription: 'Sort Master provides hours of calm, meditative puzzle-solving. Tap a tube to select its top liquid layer, then tap an eligible tube with matching color and spare room to pour. Features color-blind friendly icons, unlimited undo, and gentle bubbling audio.',
    controls: [
      { device: 'mouse', action: 'Select / Pour Tube', keys: ['Click on Tube'] },
      { device: 'touch', action: 'Select / Pour Tube', keys: ['Tap on Tube'] }
    ],
    tips: [
      'Keep one empty test tube in reserve as your temporary sorting workspace.',
      'Prioritize completing tubes that already have 2 or 3 matching layers at the bottom.',
      'Use the Color-Blind mode toggle in settings to overlay geometric shapes onto colors.'
    ],
    features: [
      'Relaxing liquid pouring physics and gentle water droplet audio',
      'Unlimited Undo and Add Tube assist options',
      'Color-blind accessible indicators on all liquids',
      'No timers or penalties—pure relaxation'
    ]
  },
  {
    id: 'fruit-merge',
    title: 'Fruit Merge: Juicy Watermelon',
    slug: 'fruit-merge',
    version: '1.0.0',
    tagline: 'Drop, bounce and merge juicy fruits to create the Giant Watermelon!',
    category: 'puzzle',
    tags: ['merge', 'physics', 'fruit', 'suika', 'puzzle', 'casual'],
    engine: 'html5-canvas',
    orientation: 'portrait',
    supportsMobile: true,
    supportsDesktop: true,
    status: 'published',
    featured: true,
    monetizationEnabled: false,
    publisher: 'Potentia Motus Games',
    developer: 'Potentia Motus Ventures Ltd',
    releaseDate: '2026-11-21',
    lastUpdated: '2026-11-21',
    assetSizeApprox: '210 KB',
    ratingAverage: 4.9,
    ratingCount: 2300,
    entryPoint: '/playables/fruit-merge/index.html',
    thumbnail: '/images/games/fruit-merge-thumb.webp',
    coverImage: '/images/games/fruit-merge-cover.webp',
    screenshots: ['/images/games/fruit-merge-screen1.webp'],
    shortDescription: 'Drop delicious fruits into the box! When two identical fruits collide, they merge into a bigger, juicier fruit. Can you craft the Giant Watermelon?',
    fullDescription: 'Fruit Merge is a viral physics drop-and-merge sensation. Drop cherries, strawberries, oranges, and apples into the container. Plan your drops so identical fruits touch and merge up the evolution ladder: Cherry -> Strawberry -> Grape -> Orange -> Apple -> Pear -> Peach -> Pineapple -> Melon -> Giant Watermelon!',
    controls: [
      { device: 'mouse', action: 'Aim & Drop Fruit', keys: ['Move Mouse & Click'] },
      { device: 'touch', action: 'Aim & Drop Fruit', keys: ['Drag to Aim & Release'] }
    ],
    tips: [
      'Keep large fruits (like Pineapples and Melons) organized on one side of the container.',
      'Do not let small fruits get buried underneath giant fruits, or you will run out of space.',
      'Watch the next fruit indicator at the top to plan your chain reactions.'
    ],
    features: [
      'Original cheerful fruit illustrations with bouncy spring physics',
      'Combos and chain reactions with juicy splash particle effects',
      'Persistent local high-score tracking',
      'Warning dotted line when container is nearing capacity'
    ]
  },
  {
    id: 'block-mania',
    title: 'Block Mania: Grid Puzzle',
    slug: 'block-mania',
    version: '1.0.0',
    tagline: 'Fit wooden and jewel blocks on the 8x8 grid to clear full lines!',
    category: 'puzzle',
    tags: ['blocks', 'grid', 'puzzle', 'tetris-like', 'brain', 'casual'],
    engine: 'html5-canvas',
    orientation: 'responsive',
    supportsMobile: true,
    supportsDesktop: true,
    status: 'published',
    featured: false,
    monetizationEnabled: false,
    publisher: 'Potentia Motus Games',
    developer: 'Potentia Motus Ventures Ltd',
    releaseDate: '2026-11-21',
    lastUpdated: '2026-11-21',
    assetSizeApprox: '170 KB',
    ratingAverage: 4.8,
    ratingCount: 890,
    entryPoint: '/playables/block-mania/index.html',
    thumbnail: '/images/games/block-mania-thumb.webp',
    coverImage: '/images/games/block-mania-cover.webp',
    screenshots: ['/images/games/block-mania-screen1.webp'],
    shortDescription: 'Place varied polyomino block shapes onto the board. Form complete horizontal rows or vertical columns to blast them away and keep your board clean!',
    fullDescription: 'Block Mania is a timeless brain trainer. Receive three block shapes at a time and fit them into an 8x8 grid. Unlike falling block games, there is no gravity—you decide where each piece fits. Clear multiple rows and columns simultaneously to trigger massive combo multipliers.',
    controls: [
      { device: 'mouse', action: 'Drag & Drop Blocks', keys: ['Click & Drag to Grid'] },
      { device: 'touch', action: 'Drag & Drop Blocks', keys: ['Touch & Drag to Grid'] }
    ],
    tips: [
      'Always leave a 3x3 open square somewhere on your board for the giant square piece.',
      'Clearing horizontal and vertical lines in the same move yields 3x combo points.',
      'Place awkward long pieces along the outer borders when possible.'
    ],
    features: [
      'Endless high-score mode and daily challenge boards',
      'Satisfying wooden thud and crystal chime clearing effects',
      'Smooth drag-and-drop with fingertip vertical offset for mobile clarity',
      'Smart game-over prevention checks'
    ]
  },
  {
    id: 'bubble-pop',
    title: 'Bubble Pop: Forest Adventure',
    slug: 'bubble-pop',
    version: '1.0.0',
    tagline: 'Aim, match 3 colors, and burst cascading bubble clusters!',
    category: 'casual',
    tags: ['bubble-shooter', 'match-3', 'casual', 'arcade', 'aim'],
    engine: 'html5-canvas',
    orientation: 'responsive',
    supportsMobile: true,
    supportsDesktop: true,
    status: 'published',
    featured: false,
    monetizationEnabled: false,
    publisher: 'Potentia Motus Games',
    developer: 'Potentia Motus Ventures Ltd',
    releaseDate: '2026-11-21',
    lastUpdated: '2026-11-21',
    assetSizeApprox: '230 KB',
    ratingAverage: 4.7,
    ratingCount: 760,
    entryPoint: '/playables/bubble-pop/index.html',
    thumbnail: '/images/games/bubble-pop-thumb.webp',
    coverImage: '/images/games/bubble-pop-cover.webp',
    screenshots: ['/images/games/bubble-pop-screen1.webp'],
    shortDescription: 'Point your cannon and fire colored bubbles! Match 3 or more of the same color to burst clusters and prevent the ceiling from descending.',
    fullDescription: 'Bubble Pop: Forest Adventure is a bright, responsive bubble shooting arcade game. Use the dotted trajectory guide to bank shots off walls and drop huge dangling bubble clusters with single tactical pops.',
    controls: [
      { device: 'mouse', action: 'Aim & Shoot', keys: ['Move Mouse & Click'] },
      { device: 'touch', action: 'Aim & Shoot', keys: ['Touch & Drag to Aim, Release to Fire'] }
    ],
    tips: [
      'Bank your shots off the left and right walls to reach high, blocked clusters.',
      'Dislodging the top root connection of a cluster drops all attached bubbles underneath!',
      'Tap the shooter cannon to swap between your active and upcoming bubble color.'
    ],
    features: [
      'Predictive wall-bounce aiming guide',
      'Special rainbow and bomb power-up bubbles',
      'Dozens of vibrant bubble levels with star scoring',
      'Popping sound effects in pentatonic scale'
    ]
  },
  {
    id: 'street-food-tycoon',
    title: 'Street Food Tycoon: Rolex Express',
    slug: 'street-food-tycoon',
    version: '1.0.0',
    tagline: 'Cook famous street food, serve hungry customers, and build your food empire!',
    category: 'simulation',
    tags: ['cooking', 'tycoon', 'simulation', 'time-management', 'street-food', 'rolex'],
    engine: 'html5-canvas',
    orientation: 'responsive',
    supportsMobile: true,
    supportsDesktop: true,
    status: 'published',
    featured: true,
    monetizationEnabled: false,
    publisher: 'Potentia Motus Games',
    developer: 'Potentia Motus Ventures Ltd',
    releaseDate: '2026-11-21',
    lastUpdated: '2026-11-21',
    assetSizeApprox: '290 KB',
    ratingAverage: 4.9,
    ratingCount: 1850,
    entryPoint: '/playables/street-food-tycoon/index.html',
    thumbnail: '/images/games/street-food-tycoon-thumb.webp',
    coverImage: '/images/games/street-food-tycoon-cover.webp',
    screenshots: ['/images/games/street-food-tycoon-screen1.webp'],
    shortDescription: 'Master the art of street-food cooking! Roll up Uganda’s famous Rolex (warm chapati with fried eggs and tomatoes), fry golden samosas, and pour fruit juices.',
    fullDescription: 'Street Food Tycoon brings the warmth and energy of urban street food stalls to life! Welcome diverse customers, prepare authentic recipes with fresh ingredients on the sizzling griddle, collect virtual coins, and upgrade your stand with more fryers, fresh toppings, and new stalls.',
    controls: [
      { device: 'mouse', action: 'Prep & Serve Food', keys: ['Click Ingredients & Plates'] },
      { device: 'touch', action: 'Prep & Serve Food', keys: ['Tap Ingredients & Plates'] }
    ],
    tips: [
      'Start frying eggs ahead of time during busy lunch rushes to assemble Rolexes faster.',
      'Keep your customers happy by serving drinks first while their food sizzles on the grill.',
      'Upgrade your frying pan first to cook two chapatis at the same time.'
    ],
    features: [
      'Original authentic street recipes: Rolex, Chapati, Samosas, and Fresh Mango Juice',
      'Dynamic customer patience meter and tip multipliers',
      'Stall upgrades: faster stoves, premium toppings, and neon decorations',
      'Family-friendly business simulation with zero real-money pressure'
    ]
  },
  {
    id: 'penalty-kings',
    title: 'Penalty Kings: Football Cup',
    slug: 'penalty-kings',
    version: '1.0.0',
    tagline: 'Swipe to curve the ball past the keeper and score the championship winner!',
    category: 'sports',
    tags: ['football', 'soccer', 'sports', 'penalty', 'tournament'],
    engine: 'html5-canvas',
    orientation: 'responsive',
    supportsMobile: true,
    supportsDesktop: true,
    status: 'published',
    featured: true,
    monetizationEnabled: false,
    publisher: 'Potentia Motus Games',
    developer: 'Potentia Motus Ventures Ltd',
    releaseDate: '2026-11-21',
    lastUpdated: '2026-11-21',
    assetSizeApprox: '270 KB',
    ratingAverage: 4.8,
    ratingCount: 1390,
    entryPoint: '/playables/penalty-kings/index.html',
    thumbnail: '/images/games/penalty-kings-thumb.webp',
    coverImage: '/images/games/penalty-kings-cover.webp',
    screenshots: ['/images/games/penalty-kings-screen1.webp'],
    shortDescription: 'Experience the electric tension of a penalty shootout! Swipe your finger or mouse to curve shots into top corners, then put on gloves to save shots as the goalkeeper.',
    fullDescription: 'Step onto the penalty spot under stadium floodlights in Penalty Kings! Curve, dip, and blast shots past nimble AI goalkeepers. Play both Striker and Goalkeeper rounds in tournament knockout brackets. Win trophies and unlock custom football kits.',
    controls: [
      { device: 'mouse', action: 'Curve Shot / Dive Keeper', keys: ['Click & Flick Mouse'] },
      { device: 'touch', action: 'Curve Shot / Dive Keeper', keys: ['Flick / Swipe on Screen'] }
    ],
    tips: [
      'Curving your swipe trajectory in an arc curves the ball around the keeper’s reach.',
      'As goalkeeper, watch the striker’s run-up direction before committing your dive.',
      'Aim for the top corner crossbar postage stamps for unsaveable goals.'
    ],
    features: [
      'Realistic swipe curve ball physics and trajectory detection',
      'Dual gameplay: play as both penalty shooter and goalkeeper',
      'Championship knockout cup ladder with golden trophies',
      'Roaring stadium crowd audio and referee whistles'
    ]
  },
  {
    id: 'basketball-blitz',
    title: 'Basketball Blitz: 3-Point Jam',
    slug: 'basketball-blitz',
    version: '1.0.0',
    tagline: 'Sink swishes from downtown in fast-paced 60-second shootouts!',
    category: 'sports',
    tags: ['basketball', 'sports', 'arcade', 'shooting', 'swish'],
    engine: 'html5-canvas',
    orientation: 'responsive',
    supportsMobile: true,
    supportsDesktop: true,
    status: 'published',
    featured: false,
    monetizationEnabled: false,
    publisher: 'Potentia Motus Games',
    developer: 'Potentia Motus Ventures Ltd',
    releaseDate: '2026-11-21',
    lastUpdated: '2026-11-21',
    assetSizeApprox: '220 KB',
    ratingAverage: 4.8,
    ratingCount: 940,
    entryPoint: '/playables/basketball-blitz/index.html',
    thumbnail: '/images/games/basketball-blitz-thumb.webp',
    coverImage: '/images/games/basketball-blitz-cover.webp',
    screenshots: ['/images/games/basketball-blitz-screen1.webp'],
    shortDescription: 'Grab the rock and step beyond the arc! Swipe to calculate distance and arc, chain consecutive clean swishes, and ignite the ball in fire combo mode.',
    fullDescription: 'Basketball Blitz is an addictive hoop shootout. Test your shooting touch in 60-second time attacks, moving hoop challenges, and consecutive swish streak competitions. Earn fire balls that score double points when you sink shots without touching the rim.',
    controls: [
      { device: 'mouse', action: 'Aim & Shoot', keys: ['Click, Pull Back & Release'] },
      { device: 'touch', action: 'Aim & Shoot', keys: ['Touch, Drag Arc & Release'] }
    ],
    tips: [
      'Clean "swishes" that touch nothing but net award double points and extra time.',
      'Three consecutive makes activate On-Fire mode with flame trails and 3x multiplier.',
      'Account for moving hoop velocity by leading your shot slightly ahead of the rim.'
    ],
    features: [
      'Accurate ball trajectory and backboard rim rebound physics',
      'On-Fire streak mode with flaming ball particle effects',
      'Unlockable courts (Venice Beach, Tokyo Rooftop, Urban Asphalt)',
      'Local streak high scores'
    ]
  },
  {
    id: 'word-safari',
    title: 'Word Safari: Explorer',
    slug: 'word-safari',
    version: '1.0.0',
    tagline: 'Connect letters to discover hidden words across nature expeditions!',
    category: 'brain',
    tags: ['word', 'puzzle', 'brain', 'vocabulary', 'spelling', 'educational'],
    engine: 'html5-canvas',
    orientation: 'responsive',
    supportsMobile: true,
    supportsDesktop: true,
    status: 'published',
    featured: false,
    monetizationEnabled: false,
    publisher: 'Potentia Motus Games',
    developer: 'Potentia Motus Ventures Ltd',
    releaseDate: '2026-11-21',
    lastUpdated: '2026-11-21',
    assetSizeApprox: '210 KB',
    ratingAverage: 4.9,
    ratingCount: 1150,
    entryPoint: '/playables/word-safari/index.html',
    thumbnail: '/images/games/word-safari-thumb.webp',
    coverImage: '/images/games/word-safari-cover.webp',
    screenshots: ['/images/games/word-safari-screen1.webp'],
    shortDescription: 'Swipe your finger across letter wheels to spell out hidden crosswords. Expand your vocabulary while exploring stylized wilderness chapters.',
    fullDescription: 'Word Safari combines word search discovery with crossword mechanics. Connect scrambled letters in the circular dial to fill in the crossword grid above. Discover bonus hidden words to earn gold compasses and unlock nature trivia facts.',
    controls: [
      { device: 'mouse', action: 'Connect Letters', keys: ['Click & Drag Across Letters'] },
      { device: 'touch', action: 'Connect Letters', keys: ['Swipe Path Across Letters'] }
    ],
    tips: [
      'Look for short 3-letter common words first to unlock cross-letter clues for longer words.',
      'Finding valid bonus words not on the crossword grid rewards bonus coins.',
      'Tap the Shuffle button if you get stuck to see the letter circle from a fresh angle.'
    ],
    features: [
      'Over 60 progressive expedition levels with validated age-appropriate vocabulary',
      'Shuffle and Compass Hint assistance tools',
      'Calming ambient nature birdsong and wooden tile audio',
      'Educational wildlife facts on chapter completion'
    ]
  },

  {
    "id": "star-patrol",
    "title": "Star Patrol",
    "slug": "star-patrol",
    "version": "1.0.0",
    "tagline": "Pilot a starfighter through an accelerating asteroid belt",
    "category": "action",
    "tags": [
      "space",
      "survival",
      "shooter"
    ],
    "engine": "html5-canvas",
    "orientation": "responsive",
    "supportsMobile": true,
    "supportsDesktop": true,
    "status": "published",
    "featured": false,
    "monetizationEnabled": false,
    "publisher": "Potentia Motus Games",
    "developer": "Potentia Motus Ventures Ltd",
    "releaseDate": "2026-12-27",
    "lastUpdated": "2026-12-27",
    "assetSizeApprox": "6 KB",
    "entryPoint": "/playables/star-patrol/index.html",
    "thumbnail": "/images/games/star-patrol-thumb.webp",
    "coverImage": "/images/games/star-patrol-cover.webp",
    "screenshots": [],
    "shortDescription": "Pilot a starfighter through an accelerating asteroid belt. Each hit earns ten points. Protect your three shields.",
    "fullDescription": "Pilot a starfighter through an accelerating asteroid belt. Each hit earns ten points. Protect your three shields. Move early to line up a shot. Your cannon fires straight ahead. When rocks arrive in pairs, aim for the open lane first.",
    "controls": [
      {
        "device": "keyboard",
        "action": "Steer",
        "keys": [
          "\u2190 \u2192",
          "A / D"
        ]
      },
      {
        "device": "touch",
        "action": "Drag to steer",
        "keys": [
          "Touch"
        ]
      }
    ],
    "tips": [
      "Move early to line up a shot. Your cannon fires straight ahead.",
      "When rocks arrive in pairs, aim for the open lane first."
    ],
    "features": [
      "Local progress",
      "Touch and keyboard controls"
    ]
  },
  {
    "id": "honey-shift",
    "title": "Honey Shift",
    "slug": "honey-shift",
    "version": "1.0.0",
    "tagline": "Light the hive by flipping groups of cells",
    "category": "brain",
    "tags": [
      "logic",
      "puzzle",
      "hexagon"
    ],
    "engine": "existing",
    "orientation": "responsive",
    "supportsMobile": true,
    "supportsDesktop": true,
    "status": "published",
    "featured": false,
    "monetizationEnabled": false,
    "publisher": "Potentia Motus Games",
    "developer": "Potentia Motus Ventures Ltd",
    "releaseDate": "2026-12-27",
    "lastUpdated": "2026-12-27",
    "assetSizeApprox": "4 KB",
    "entryPoint": "/playables/honey-shift/index.html",
    "thumbnail": "/images/games/honey-shift-thumb.webp",
    "coverImage": "/images/games/honey-shift-cover.webp",
    "screenshots": [],
    "shortDescription": "Light the hive by flipping groups of cells. Every move reverses one hexagon and all its neighbours. Solve each board to unlock the next.",
    "fullDescription": "Light the hive by flipping groups of cells. Every move reverses one hexagon and all its neighbours. Solve each board to unlock the next. A corner affects fewer cells than the centre. Tapping the same cell twice cancels the move. Try undo to test a different route.",
    "controls": [
      {
        "device": "keyboard",
        "action": "Select and flip",
        "keys": [
          "Tab",
          "Enter"
        ]
      },
      {
        "device": "touch",
        "action": "Tap a hexagon",
        "keys": [
          "Touch"
        ]
      }
    ],
    "tips": [
      "A corner affects fewer cells than the centre.",
      "Tapping the same cell twice cancels the move. Try undo to test a different route."
    ],
    "features": [
      "Local progress",
      "Touch and keyboard controls"
    ]
  }
,

  {
    "id": "seed-duel",
    "title": "Seed Duel",
    "slug": "seed-duel",
    "version": "1.0.0",
    "tagline": "Play a seed-sowing strategy match against the computer or a friend on one device",
    "category": "brain",
    "tags": [
      "mancala",
      "strategy",
      "board",
      "two players",
      "local multiplayer"
    ],
    "engine": "existing",
    "orientation": "responsive",
    "supportsMobile": true,
    "supportsDesktop": true,
    "status": "published",
    "featured": false,
    "monetizationEnabled": false,
    "publisher": "Potentia Motus Games",
    "developer": "Potentia Motus Ventures Ltd",
    "releaseDate": "2026-12-27",
    "lastUpdated": "2026-12-27",
    "assetSizeApprox": "8 KB",
    "entryPoint": "/playables/seed-duel/index.html",
    "thumbnail": "/images/games/seed-duel-thumb.webp",
    "coverImage": "/images/games/seed-duel-cover.webp",
    "screenshots": [],
    "shortDescription": "Play a seed-sowing strategy match against the computer or a friend on one device. Empty either row to finish the match. The remaining seeds go to their owners.",
    "fullDescription": "Play a seed-sowing strategy match against the computer or a friend on one device. Empty either row to finish the match. The remaining seeds go to their owners. The lower row moves right, the upper row moves left. Aim to drop your final seed in your own bank for an extra turn. Land in an empty bowl on your side to capture seeds from the opposite bowl.",
    "controls": [
      {
        "device": "keyboard",
        "action": "Choose",
        "keys": [
          "Tab",
          "Enter"
        ]
      },
      {
        "device": "touch",
        "action": "Choose a bowl",
        "keys": [
          "Tap"
        ]
      }
    ],
    "tips": [
      "The lower row moves right, the upper row moves left.",
      "Aim to drop your final seed in your own bank for an extra turn.",
      "Land in an empty bowl on your side to capture seeds from the opposite bowl."
    ],
    "features": [
      "Computer opponent",
      "Two players on one device"
    ]
  },
  {
    "id": "capital-flight",
    "title": "Capital Flight",
    "slug": "capital-flight",
    "version": "1.0.0",
    "tagline": "Explore Africa in ten questions",
    "category": "brain",
    "tags": [
      "africa",
      "geography",
      "quiz",
      "daily",
      "capitals"
    ],
    "engine": "existing",
    "orientation": "responsive",
    "supportsMobile": true,
    "supportsDesktop": true,
    "status": "published",
    "featured": false,
    "monetizationEnabled": false,
    "publisher": "Potentia Motus Games",
    "developer": "Potentia Motus Ventures Ltd",
    "releaseDate": "2026-12-27",
    "lastUpdated": "2026-12-27",
    "assetSizeApprox": "8 KB",
    "entryPoint": "/playables/capital-flight/index.html",
    "thumbnail": "/images/games/capital-flight-thumb.webp",
    "coverImage": "/images/games/capital-flight-cover.webp",
    "screenshots": [],
    "shortDescription": "Explore Africa in ten questions. Each day brings a new route through African capitals. Practice mode gives you a different set of questions on demand.",
    "fullDescription": "Explore Africa in ten questions. Each day brings a new route through African capitals. Practice mode gives you a different set of questions on demand. Look at the correct answer after each stop. Come back after midnight UTC for the next daily route.",
    "controls": [
      {
        "device": "keyboard",
        "action": "Choose",
        "keys": [
          "Tab",
          "Enter"
        ]
      },
      {
        "device": "touch",
        "action": "Select an answer",
        "keys": [
          "Tap"
        ]
      }
    ],
    "tips": [
      "Look at the correct answer after each stop.",
      "Come back after midnight UTC for the next daily route."
    ],
    "features": [
      "Daily challenge",
      "Practice rounds",
      "Local daily best"
    ]
  }

];

export function getGameBySlug(slug: string): GameManifest | undefined {
  return GAME_REGISTRY.find(g => g.slug === slug);
}

export function getGamesByCategory(category: string): GameManifest[] {
  return GAME_REGISTRY.filter(g => g.category === category);
}

export function getFeaturedGames(): GameManifest[] {
  return GAME_REGISTRY.filter(g => g.featured);
}
