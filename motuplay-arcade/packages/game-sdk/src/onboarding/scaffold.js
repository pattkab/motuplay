#!/usr/bin/env node
/**
 * MotuPlay Arcade — Game Onboarding CLI Tool
 * Usage: npm run game:create <slug> <title> <category>
 */

const fs = require('fs');
const path = require('path');

const slug = process.argv[2];
const title = process.argv[3] || 'New MotuPlay Game';
const category = process.argv[4] || 'casual';

if (!slug) {
  console.error('Usage: npm run game:create <slug> "<title>" "<category>"');
  process.exit(1);
}

const targetDir = path.resolve(__dirname, '../../../../games', slug);

if (fs.existsSync(targetDir)) {
  console.error(`Error: Directory already exists for game: ${targetDir}`);
  process.exit(1);
}

fs.mkdirSync(targetDir, { recursive: true });

const htmlTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>${title} — MotuPlay Arcade</title>
  <meta name="motuplay:game-id" content="${slug}">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; user-select: none; }
    body, html { width: 100%; height: 100%; overflow: hidden; background: #0B1020; font-family: sans-serif; color: #FFF; }
    #canvas-container { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
    canvas { background: #151B2E; border-radius: 12px; box-shadow: 0 8px 24px rgba(0,0,0,0.5); }
  </style>
</head>
<body>
  <div id="canvas-container">
    <canvas id="gameCanvas" width="800" height="600"></canvas>
  </div>
  <script src="/sdk/motuplay-sdk.js"></script>
  <script>
    window.addEventListener('DOMContentLoaded', () => {
      if (typeof MotuPlay !== 'undefined') {
        MotuPlay.init({ gameId: '${slug}' }).then(() => {
          MotuPlay.gameReady();
        });
      }
      console.log('${title} initialized.');
    });
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(targetDir, 'index.html'), htmlTemplate, 'utf8');

const manifestTemplate = {
  id: slug,
  title: title,
  slug: slug,
  version: "1.0.0",
  category: category,
  tags: [category, "html5", "motuplay"],
  engine: "html5-canvas",
  orientation: "responsive",
  supportsMobile: true,
  supportsDesktop: true,
  status: "in-development",
  featured: false,
  monetizationEnabled: false,
  publisher: "Potentia Motus Games",
  developer: "Potentia Motus Ventures Ltd",
  releaseDate: new Date().toISOString().split('T')[0],
  lastUpdated: new Date().toISOString().split('T')[0],
  entryPoint: `/playables/${slug}/index.html`
};

fs.writeFileSync(path.join(targetDir, 'manifest.json'), JSON.stringify(manifestTemplate, null, 2), 'utf8');

console.log(`✅ Successfully scaffolded new game: ${title} in games/${slug}`);
console.log(`🎮 Start developing in games/${slug}/index.html`);
