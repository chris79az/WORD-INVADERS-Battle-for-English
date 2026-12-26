// Stellt genau das zusammen, was Cloudflare ausliefert: die aktuelle Demo und ihre Grafiken.
import {cpSync,rmSync,mkdirSync} from 'node:fs';
rmSync('dist',{recursive:true,force:true});
mkdirSync('dist');
cpSync('demo/index.html','dist/index.html');
cpSync('assets/ships','dist/assets/ships',{recursive:true});
