'use strict';
// Shared authoritative guest-room service, no accounts. Storage adapter is injected.
function makeRooms(S,storage){
 const MAX=12,now=()=>Date.now(),err=(status,error)=>({status,body:{error}}),ok=body=>({status:200,body}),clean=v=>String(v||'').toUpperCase().slice(0,16);
 function newRoom(b,t){let map=Number.isInteger(b.mapId)&&b.mapId>=0&&b.mapId<S.MAPS.length&&S.MAPS[b.mapId].level<=Number(b.level||1)?b.mapId:0;return{w:S.snapshot(S.createWorld(crypto.getRandomValues(new Uint32Array(1))[0],map,true),true),auth:{},seen:{},last:t,tick:t}}
 function advance(r,t){t=Math.max(t,r.tick);r.w=S.hydrate(r.w);let elapsed=Math.max(0,(t-r.tick)/1000);for(const [id,seen] of Object.entries(r.seen)){if(t-seen>25000){delete r.seen[id];delete r.auth[id];delete r.w.players[id]}else if(t-seen>900)S.setInput(r.w,id,{mx:0,mz:0,fire:false})}
 let sim=Math.min(1.4,elapsed),skip=elapsed-sim;if(skip>0){r.w.time=Math.max(0,r.w.time-skip);if(r.w.evac>0){r.w.evac=Math.max(0,r.w.evac-skip);if(!r.w.evac)r.w.evacExpired=true}}
 while(sim>0){let dt=Math.min(.1,sim);S.tick(r.w,dt);sim-=dt}r.tick=t}
 const active=r=>r&&r.w.time>0&&!r.w.evacExpired&&Object.values(r.w.players).some(p=>p.alive);
 async function process(path,b){
  const code=clean(b.room);if(!/^[A-Z0-9_-]{1,16}$/.test(code))return err(400,'无效房间代码');
  const t=now(),joining=path==='/api/join';
  const roomCodes=joining&&b.auto?Array.from({length:6},(_,i)=>code.slice(0,13)+'-'+(i+1)):[code];
  for(const room of roomCodes){
   for(let retry=0;retry<7;retry++){
    const row=await storage.get(room);let r=row?JSON.parse(row.state):null;
    if(r&&r.w.v!==3)r=null;if(r)advance(r,t);if(joining){if(!r||!active(r))r=newRoom(b,t);else if(r.w.time<480||r.w.evac>0||Object.keys(r.w.players).length>=MAX){if(b.auto)break;return err(409,'房间已满或此局已进入撤离阶段，请更换房间号')}
     const lv=Number(b.level||1);if(S.MAPS[r.w.mapId].level>lv)return err(403,'此地图尚未解锁，选择同等级地图或使用其他房间号');
     r.w=S.hydrate(r.w);const id=crypto.randomUUID(),token=crypto.randomUUID();S.addPlayer(r.w,id,String(b.name||'探员').slice(0,18),b.weapon,{armor:b.loadout?.armor,ammo:b.loadout?.ammo,med:b.loadout?.med});r.auth[id]=token;r.seen[id]=t;r.last=t;
     let result={id,token,room,world:S.snapshot(r.w,true)};r.w=S.snapshot(r.w,true);if(await storage.put(room,row?.rev??null,JSON.stringify(r),t))return ok(result);
    }else{
     if(!r||typeof b.id!=='string'||typeof b.token!=='string'||r.auth[b.id]!==b.token||!r.w.players[b.id])return err(404,'房间或玩家会话已失效');
     if(path==='/api/leave'){delete r.w.players[b.id];delete r.auth[b.id];delete r.seen[b.id];r.w=S.snapshot(r.w,true);if(await storage.put(room,row.rev,JSON.stringify(r),t))return ok({ok:true})}
     else if(path==='/api/input'){r.seen[b.id]=t;r.last=t;S.setInput(r.w,b.id,b.input||{});S.tick(r.w,.001);const result={world:S.snapshot(r.w,true)};r.w=S.snapshot(r.w,true);if(await storage.put(room,row.rev,JSON.stringify(r),t))return ok(result)}
     else return err(404,'未知 API')
    }
    await new Promise(resolve=>setTimeout(resolve,10+retry*10))
   }
  }
  return err(503,'房间繁忙，请稍后重试')
 }
 return{process}
}
if(typeof module==='object')module.exports=makeRooms;
