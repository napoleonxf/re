// Generated bundle includes RiftSim, room core and the GitHub-ready PWA assets.
const cors={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'POST,GET,OPTIONS','Access-Control-Allow-Headers':'Content-Type','Cache-Control':'no-store'};
const json=(body,status=200)=>new Response(status===204?null:JSON.stringify(body),{status,headers:{...cors,'Content-Type':'application/json; charset=utf-8'}});
function storage(db){return {
 async get(code){return await db.prepare('SELECT state, rev FROM rooms WHERE code = ?').bind(code).first()},
 async put(code,rev,state,t){let x=rev===null?await db.prepare('INSERT OR IGNORE INTO rooms(code,rev,state,updated_at) VALUES (?,0,?,?)').bind(code,state,t).run():await db.prepare('UPDATE rooms SET rev=rev+1,state=?,updated_at=? WHERE code=? AND rev=?').bind(state,t,code,rev).run();return x.meta.changes===1}
}}
export default {async fetch(req,env,ctx){const path=new URL(req.url).pathname;if(req.method==='OPTIONS')return json({},204);if(path==='/health'){try{if(!env.DB)return json({ok:false,error:'room storage unavailable'},503);await env.DB.prepare('SELECT 1 AS ok FROM rooms LIMIT 1').first();return json({ok:true,version:'0.3',maxPlayers:12})}catch(e){return json({ok:false,error:'room storage unavailable'},503)}}
 if(path.startsWith('/api/')){if(req.method!=='POST')return json({error:'method not allowed'},405);if(!env.DB)return json({error:'room storage unavailable'},503);try{const s=await req.text();if(s.length>8192)return json({error:'payload too large'},413);const b=JSON.parse(s||'{}');const r=await makeRooms(S,storage(env.DB)).process(path,b);return json(r.body,r.status)}catch(e){console.error('room API',e.message);return json({error:'房间服务暂时繁忙'},503)}}
 const asset=ASSETS[path==='/'?'/index.html':path];if(!asset)return new Response('Not Found',{status:404});const [mime,type,body]=asset;return new Response(type==='b64'?Uint8Array.from(atob(body),c=>c.charCodeAt(0)):body,{headers:{'Content-Type':mime,'Cache-Control':path.endsWith('sw.js')?'no-cache':'public, max-age=60','X-Content-Type-Options':'nosniff'}})
}};
