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
function embedTextures(directory) {
  for (const entry of readdirSync(join(game, directory), { withFileTypes: true })) {
    const path = directory + '/' + entry.name;
    if (entry.isDirectory()) {
      embedTextures(path);
    } else if (path !== 'assets/cockpit/canopy.png' && (entry.name.endsWith('.png') || entry.name.endsWith('.webp'))) {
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
  .replace('<header class="cockpit" aria-label="Word Invaders">', '<header class="cockpit" aria-label="Word Invaders">\n      <div class="ios-brand" aria-hidden="true"><span>WORD</span><strong>INVADERS</strong></div>');
writeFileSync(html, mobilePage);
