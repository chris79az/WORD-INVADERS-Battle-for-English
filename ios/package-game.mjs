import { cpSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Run after scripts/build.mjs. Only the files shipped by the web build enter the app.
const game = join('ios', 'Game');
cpSync('dist', game, { recursive: true });
const html = join(game, 'index.html');
writeFileSync(html, readFileSync(html, 'utf8').replaceAll('../assets/', 'assets/'));
