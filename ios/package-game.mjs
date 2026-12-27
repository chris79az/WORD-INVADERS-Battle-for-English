import { cpSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Run after scripts/build.mjs. Only the files shipped by the web build enter the app.
const game = join('ios', 'Game');
cpSync('dist', game, { recursive: true });
cpSync('ios/cockpit.css', join(game, 'cockpit.css'));
cpSync('ios/flight.js', join(game, 'flight.js'));
cpSync('ios/Artwork', join(game, 'assets', 'cockpit'), { recursive: true });
const html = join(game, 'index.html');
const page = readFileSync(html, 'utf8').replaceAll('../assets/', 'assets/');

// WKWebView can load CSS images from file://, but Phaser's XHR texture loader
// cannot reliably read local files. Data URLs use Phaser's image-element path.
const textures = {};
const cssOnly = new Set(['assets/cockpit/canopy.png', 'assets/cockpit/hud-frame.png', 'assets/cockpit/radar-frame.png']);
function embedTextures(directory) {
  for (const entry of readdirSync(join(game, directory), { withFileTypes: true })) {
    const path = directory + '/' + entry.name;
    if (entry.isDirectory()) {
      embedTextures(path);
    } else if (!cssOnly.has(path) && (entry.name.endsWith('.png') || entry.name.endsWith('.webp'))) {
      const type = entry.name.endsWith('.png') ? 'png' : 'webp';
      textures[path] = 'data:image/' + type + ';base64,' + readFileSync(join(game, path)).toString('base64');
    }
  }
}
embedTextures('assets');

const script = '<script>window.wordInvadersTextures=' + JSON.stringify(textures) + ';</script>';
const mobilePage = page.replace('<html lang="de">', '<html lang="de" class="iphone">')
  .replace('</head>', script + '\n<script src="flight.js"></script>\n</head>')
  .replace('</style>\n  <div class="shell">', '</style>\n  <link rel="stylesheet" href="cockpit.css">\n  <div class="shell">')
  .replace('<header class="cockpit" aria-label="Word Invaders">', '<header class="cockpit" aria-label="Word Invaders">\n      <div class="ios-brand" aria-hidden="true"><span>WORD</span><strong>INVADERS</strong></div>')
  .replace('<div class="score">', '<div class="ios-hud">\n      <div class="score">')
  .replace('<button type="button" class="pause"', '</div>\n      <button type="button" class="pause"')
  .replace("Math.min(6.5,36/counter.textContent.length)+'cqw'", "Math.min(5.1,30/counter.textContent.length)+'cqw'")
  .replace("Math.min(8.7,Math.max(3.2,85/current[0].length))+'cqw'", "Math.min(6.5,Math.max(2.7,62/current[0].length))+'cqw'");
writeFileSync(html, mobilePage);
