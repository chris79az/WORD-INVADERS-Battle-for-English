import { cpSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Run after scripts/build.mjs. Only the files shipped by the web build enter the app.
const game = join('ios', 'Game');
cpSync('dist', game, { recursive: true });
cpSync('ios/cockpit.css', join(game, 'cockpit.css'));
cpSync('ios/flight.js', join(game, 'flight.js'));
cpSync('ios/boss.js', join(game, 'boss.js'));
cpSync('ios/Artwork', join(game, 'assets', 'cockpit'), { recursive: true });
const html = join(game, 'index.html');
const page = readFileSync(html, 'utf8').replaceAll('../assets/', 'assets/');

// WKWebView can load CSS images from file://, but Phaser's XHR texture loader
// cannot reliably read local files. Data URLs use Phaser's image-element path.
const textures = {};
const cssOnly = new Set(['assets/cockpit/canopy.png', 'assets/cockpit/hud-frame.png', 'assets/cockpit/radar-frame.png', 'assets/cockpit/console-top.webp', 'assets/cockpit/console-glass.webp', 'assets/cockpit/console-base.webp', 'assets/cockpit/space.png']);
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
let mobilePage = page.replace('<html lang="de">', '<html lang="de" class="iphone">')
  .replace('</head>', script + '\n<script src="flight.js"></script>\n<script src="boss.js"></script>\n</head>')
  .replace('</style>\n  <div class="shell">', '</style>\n  <link rel="stylesheet" href="cockpit.css">\n  <div class="shell">')
  .replace('<header class="cockpit" aria-label="WORD INVADERS – Battle for English">', '<header class="cockpit" aria-label="WORD INVADERS – Battle for English">\n      <div class="ios-brand" aria-hidden="true"><span>WORD</span><strong>INVADERS</strong><small>Battle for English</small></div>')
  .replace('<div class="score">', '<div class="ios-hud">\n      <div class="score">')
  .replace('<button type="button" class="pause"', '</div>\n      <button type="button" class="pause"')
  .replace("Math.min(6.5,36/counter.textContent.length)+'cqw'", "Math.min(5.1,30/counter.textContent.length)+'cqw'")
  .replace("Math.min(8.7,Math.max(3.2,85/current[0].length))+'cqw'", "Math.min(6.5,Math.max(2.7,62/current[0].length))+'cqw'");
// Deterministic fixtures are injected exclusively into the dedicated simulator
// package. The offline native GameAPI selects a scene via the UI test's launch
// environment; no preview controls or fixtures are shipped to TestFlight/Web.
if (process.env.WORD_INVADERS_SNAPSHOT === '1') {
  function inject(anchor, replacement) {
    if (mobilePage.split(anchor).length !== 2) throw new Error('Snapshot fixture anchor missing/ambiguous: ' + anchor);
    mobilePage = mobilePage.replace(anchor, replacement);
  }
  const sceneAnchor = 'const flight=window.iphoneFlight;';
  inject(sceneAnchor, sceneAnchor + `
    const snapshotScene=window.wordInvadersSnapshotScene;
    function prepareSnapshotScene(){
      if(!snapshotScene||snapshotScene==='start')return;
      if(profile)throw Error('Snapshot must use guest mode');

      // Populate the real engine with a reproducible example word and scene.
      words=[exampleWords[0]];
      start();
      candidates=['wall'];
      spawnWord();
      if(!pickup)throw Error('Snapshot capsule missing');
      pickup.x=pickup.base=W/2;
      pickup.y=H*.31;
      spawnEnemy(ENEMY_LANES[0],'standard',false);
      spawnEnemy(ENEMY_LANES[4],'standard',false);
      enemies[0].y=H*.12;enemies[1].y=H*.20;
      shots=[{x:ship.x,y:H*.58,powered:false},{x:ship.x,y:H*.68,powered:false}];
      clock=1;

      if(snapshotScene==='correction'||snapshotScene==='feedback'){
        // Use the real collision and correction code with a synthetic guest pickup.
        pickup.x=ship.x;pickup.y=ship.y-DOCK_Y;
        checkWord(ship.x,ship.y);
        if(snapshotScene==='feedback')resolveChallenge('Wand');
      }
    }
  `);
  inject("function pause(){\n      if(state!=='play')return;",
    "function pause(){\n      if(snapshotScene||state!=='play')return;");
  const ready = "profileReady=true;el('start').disabled=false;showProfileOptions();profileStatus();";
  inject(ready, ready + '\n            prepareSnapshotScene();');
  // Freeze only the four fixture views, so screenshot timing cannot change the
  // word, lose lives, or cause a pause. An ordinary simulator launch is untouched.
  inject("if(state==='play')update(dt);", "if(state==='play'&&!snapshotScene)update(dt);");
}
writeFileSync(html, mobilePage);
