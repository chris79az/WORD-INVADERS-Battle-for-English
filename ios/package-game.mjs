import { cpSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Run after scripts/build.mjs. Only the files shipped by the web build enter the app.
const game = join('ios', 'Game');
cpSync('dist', game, { recursive: true });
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
    } else if (entry.name.endsWith('.png') || entry.name.endsWith('.webp')) {
      const type = entry.name.endsWith('.png') ? 'png' : 'webp';
      textures[path] = 'data:image/' + type + ';base64,' + readFileSync(join(game, path)).toString('base64');
    }
  }
}
embedTextures('assets');

const script = '<script>window.wordInvadersTextures=' + JSON.stringify(textures) + ';</script>';
writeFileSync(html, page.replace('</head>', script + '\n</head>'));
