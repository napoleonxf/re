'use strict';
// Local/optional standalone Node.js server. Public Pages clients use the default hosted API.
const http=require('node:http'),path=require('node:path'),fs=require('node:fs'),S=require('./docs/sim.js'),makeRooms=require('./room-core.cjs');
const rooms=new Map(),PORT=Number(process.argv.includes('--port')?process.argv[process.argv.indexOf('--port')+1]:process.env.PORT||8787),origin=process.env.ALLOWED_ORIGIN||'*',root=path.join(__dirname,'docs');
const storage={async get(code){return rooms.get(code)||null},async put(code,rev,state,t){const old=rooms.get(code);if((old?.rev??null)!==rev)return false;rooms.set(code,{rev:(rev??-1)+1,state,t});return true}};
const api=makeRooms(S,storage),mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.webmanifest':'application/manifest+json','.json':'application/json'};
function json(res,status,body){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, GET, OPTIONS','Access-Control-Allow-Headers':'Content-Type'});res.end(status===204?'':JSON.stringify(body))}
async function read(req){let d='';for await(const c of req){d+=c;if(d.length>8192)throw Error('请求太大')}return JSON.parse(d||'{}')}
const server=http.createServer(async(req,res)=>{try{if(req.method==='OPTIONS')return json(res,204,{});const u=new URL(req.url,'http://localhost');if(u.pathname==='/health')return json(res,200,{ok:true,rooms:rooms.size,maxPlayers:12,version:'0.3'});
 if(u.pathname.startsWith('/api/')&&req.method==='POST'){const r=await api.process(u.pathname,await read(req));return json(res,r.status,r.body)}
 if(req.method==='GET'){const fil=path.resolve(root,'.'+decodeURIComponent(u.pathname==='/'?'/index.html':u.pathname));if(!fil.startsWith(root+path.sep))return json(res,403,{error:'forbidden'});if(fs.existsSync(fil)&&fs.statSync(fil).isFile()){res.writeHead(200,{'Content-Type':mime[path.extname(fil)]||'application/octet-stream'});return fs.createReadStream(fil).pipe(res)}}
 return json(res,404,{error:'not found'})
 }catch(e){return json(res,400,{error:e.message})}});
setInterval(()=>{let t=Date.now();for(const [k,r]of rooms)if(t-r.t>900000)rooms.delete(k)},60000).unref();
server.listen(PORT,'0.0.0.0',()=>console.log('RIFT multiplayer server (v0.3) running on port '+PORT));
