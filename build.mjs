import fs from 'node:fs';import path from 'node:path';
const sim=fs.readFileSync('docs/sim.js','utf8').replace(/^\(function\(root,factory\).*?function\(\)\{/s,'const S=(()=>{').replace(/\}\);\s*$/,'})();');
const core=fs.readFileSync('room-core.cjs','utf8').replace(/if\(typeof module==='object'\)module.exports=makeRooms;/,'');
const assets={};const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.webmanifest':'application/manifest+json'};
function walk(dir){for(const f of fs.readdirSync(dir)){const p=path.join(dir,f);if(fs.statSync(p).isDirectory()){walk(p);continue}const e=path.extname(f);if(!mime[e])continue;const b=fs.readFileSync(p),bin=e==='.png';assets['/'+p.slice(5)]=[mime[e],bin?'b64':'text',bin?b.toString('base64'):b.toString('utf8')]}}
walk('docs');const src=sim+'\n'+core+'\nconst ASSETS='+JSON.stringify(assets)+';\n'+fs.readFileSync('worker/handler.js','utf8');
fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist/server',{recursive:true});fs.mkdirSync('dist/.openai',{recursive:true});fs.writeFileSync('dist/server/index.js',src);fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json');console.log('Worker bundle:',src.length,'chars');
