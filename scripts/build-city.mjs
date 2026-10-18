import { build } from 'esbuild';
import { copyFile, mkdir } from 'node:fs/promises';
await build({entryPoints:['frontend/city/main.js'],bundle:true,format:'esm',target:['chrome110','edge110','firefox115','safari16'],outfile:'static/city.bundle.js',minify:true,legalComments:'eof'});
await mkdir('static/licenses',{recursive:true});
await copyFile('node_modules/three/LICENSE','static/licenses/three.txt');
console.log('City built. Windows users do not need Node.js; launch.bat serves the committed bundle.');
