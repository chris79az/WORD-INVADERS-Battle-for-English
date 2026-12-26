// Stellt genau das zusammen, was Cloudflare ausliefert: die aktuelle Demo und ihre Grafiken.
import {cpSync,rmSync,mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
rmSync('dist',{recursive:true,force:true});
mkdirSync('dist');
cpSync('demo/index.html','dist/index.html');
// Keep the privately supplied reference boards' sprites in the repository library.
const referenceSprites = resolve('assets/ships/boards');
cpSync('assets/ships','dist/assets/ships',{
  recursive:true,
  filter:source=>resolve(source)!==referenceSprites,
});
