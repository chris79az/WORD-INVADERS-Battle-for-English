// Stellt genau das zusammen, was Cloudflare ausliefert: die aktuelle Demo und ihre Grafiken.
import {cpSync,rmSync,mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
rmSync('dist',{recursive:true,force:true});
mkdirSync('dist');
cpSync('demo/index.html','dist/index.html');
cpSync('demo/vendor','dist/vendor',{recursive:true});
// Keep the privately supplied reference boards' sprites in the repository library.
const referenceSprites = resolve('assets/ships/boards');
cpSync('assets/ships','dist/assets/ships',{
  recursive:true,
  filter:source=>resolve(source)!==referenceSprites,
});
// Von den Tafeln werden nur die eigenen Entwürfe veröffentlicht, keine Schiffe aus Filmen und Serien.
for(const file of [
  '01-standard/07-vanguard-mk4','01-standard/08-shadow-raven','01-standard/09-apex-hunter','01-standard/10-crimson-reaper',
  '02-elite/08-thunderbolt-gunship','02-elite/09-solaris-ex-9','02-elite/10-phoenix-ph-3',
  '03-bosse/08-titan-siege','03-bosse/09-drake-sentinel','03-bosse/10-goliath-dreadnought'
])cpSync(`assets/ships/boards/${file}.png`,`dist/assets/ships/boards/${file}.png`);

cpSync('assets/pickups','dist/assets/pickups',{recursive:true});
cpSync('assets/entwuerfe/demo-v22','dist/assets/v22',{recursive:true});
cpSync('assets/entwuerfe/demo-v26','dist/assets/v26',{recursive:true});
