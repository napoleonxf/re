'use strict';
const assert=require('node:assert/strict'),S=require('./docs/sim.js'),{spawn}=require('node:child_process');
const a=S.createWorld(100,0),b=S.createWorld(100,0),c=S.createWorld(101,0);
assert.deepEqual(a.blocks,b.blocks);assert.deepEqual(a.items,b.items);assert.notDeepEqual(a.items,c.items);assert.equal(Object.keys(S.WEAPONS).length,12);assert.equal(S.TYPES.length,10);assert(S.QUIZ.length>=24);
for(const [i,m] of S.MAPS.entries()){const x=S.createWorld(123,m.id);assert(x.size*x.size>=3*[72,80,88,96,103,110][i]**2);assert.equal(x.items.filter(i=>i.kind==="safe").length,10);assert(x.items.length>50);assert(x.enemies.some(e=>e.boss));assert(x.surfaces.some(s=>s.ramp));assert(x.buildings.some(b=>b.floors>2));assert(!S.blocked(x,x.extract.x,x.extract.z,.36,x.extract.y));const persisted=S.hydrate(S.snapshot(x,true));assert.deepEqual(persisted.blocks,x.blocks)}
const p=S.addPlayer(a,'p','探员','pistol',{armor:'medium'});a.enemies=[];assert.equal(a.time,600);p.x=10;p.z=9;S.setInput(a,p.id,{interact:true});S.tick(a,.05);assert.equal(p.weapon,'rifle');assert.equal(p.loot,1);assert(a.items[0].taken);
p.x=12;p.z=12;S.setInput(a,p.id,{interact:true});S.tick(a,.05);assert(p.quiz);p.spawnShield=0;assert.equal(S.damage(a,p,80),false);assert.equal(p.armor,85);assert.equal(p.hp,100);const qi=p.quiz.q;S.setInput(a,p.id,{answer:(S.QUIZ[qi][3]+1)%4});S.tick(a,.05);assert(!a.items[2].taken);
S.setInput(a,p.id,{interact:true});S.tick(a,.05);assert(p.quiz);S.setInput(a,p.id,{answer:S.QUIZ[p.quiz.q][3]});S.tick(a,.05);assert(a.items[2].taken&&p.safes===1);assert(p.lastInspect.en.includes("vault"));assert(p.lastInspect.value>=1200);S.damage(a,p,50);assert.equal(p.armor,35);assert.equal(p.hp,100);S.damage(a,p,45);assert.equal(p.armor,0);assert.equal(p.hp,90);S.setInput(a,p.id,{switch:"pistol"});S.tick(a,.05);assert.equal(p.weapon,"pistol");
p.x=7;p.z=11;p.hp=35;S.setInput(a,p.id,{interact:true});S.tick(a,.05);assert(p.med>=3&&p.hp===50);S.setInput(a,p.id,{heal:true});S.tick(a,.05);assert.equal(p.hp,95);
const stair=a.buildings[0],r=a.surfaces.filter(s=>s.ramp&&Math.abs(s.z-stair.z)<.01);
p.x=r[0].x;p.z=r[0].z-r[0].d/2;p.y=r[0].y;
S.walk(a,p,0,13.25);assert(p.y>3.2);S.walk(a,p,3.55,0);assert(Math.abs(p.x-r[1].x)<.03);S.walk(a,p,0,-14.10);assert(p.y>6.4);S.walk(a,p,-3.55,0);S.walk(a,p,0,14.10);assert(p.y>9.7);S.walk(a,p,-9.1,0);assert(Math.abs(p.x-stair.x)<.05);console.log('PASS: separate flights and landings, climb to fourth floor');
let f=S.createWorld(41,0);f.blocks=[{x:20,z:25,w:8,d:.08,h:3,y:0,material:'metal'}];f.decor=[];f.items=[];f.enemies=[];f.surfaces=[];let fP=S.addPlayer(f,'fp');fP.x=20;fP.z=23;S.walk(f,fP,0,9);assert(fP.z<25-.3);assert(S.firstObstacle(f,{x:20,y:1.5,z:23},{x:20,y:1.5,z:35})<.2);
f.enemies=[{x:20,z:29,y:0,id:'e',name:'Test',type:'scout',hp:20,alive:true,cool:50,yaw:0,phase:0}];fP.spawnShield=0;S.setInput(f,fP.id,{yaw:0,fire:true});S.tick(f,.05);assert.equal(f.enemies[0].hp,20);
f.projectiles=[{x:20,y:1.5,z:26,vx:0,vy:0,vz:-26,life:5,damage:20,kind:'shell',owner:'e'}];S.tick(f,.1);assert.equal(f.projectiles.length,0);assert.equal(fP.hp,100);
for(let n=0;n<=7;n++){let x=S.createWorld(n,0);S.addPlayer(x,'human');S.bots(x,n);assert.equal(Object.keys(x.players).length,n+1);S.tick(x,.1)}
console.log('PASS: wall sweep, blocked bullet and shell, armor, quiz shield, English inspection, 0–7 bots');
p.x=a.lever.x;p.z=a.lever.z;p.y=a.lever.y;S.setInput(a,p.id,{interact:true});S.tick(a,.05);assert(a.evac>179&&a.evac<=180);
p.x=a.extract.x;p.z=a.extract.z;p.y=a.extract.y;S.setInput(a,p.id,{interact:true});S.tick(a,.05);assert(p.result.success);assert(p.result.xp>=100);
let d=S.createWorld(222,0),q=S.addPlayer(d,'q');d.time=.03;S.tick(d,.05);assert(q.done&&!q.result.success);
d=S.createWorld(333);q=S.addPlayer(d,'q');d.evac=.03;S.tick(d,.05);assert(q.done&&!q.result.success);
d=S.createWorld(444);q=S.addPlayer(d,'q');d.enemies=[{x:8,z:13,y:0,id:'t',name:'目标',type:'scout',hp:24,maxHp:24,alive:true,cool:5,yaw:0,phase:0}];d.items=[];q.spawnShield=0;q.yaw=0;S.setInput(d,q.id,{yaw:0,pitch:0,fire:true});S.tick(d,.05);assert(!d.enemies[0].alive);assert.equal(q.kills,1);
console.log('PASS: 6 enlarged maps, 12 weapons, 10 enemy types, deterministic geometry, English safe quiz, medical kit, walkable stairs, combat, extraction and timeouts');
(async()=>{const port=18787,proc=spawn(process.execPath,['server.cjs'],{env:{...process.env,PORT:String(port)},stdio:'pipe'});try{
 await new Promise((resolve,reject)=>{proc.stdout.once('data',resolve);proc.once('error',reject);proc.once('exit',code=>reject(Error('server exited '+code)))});
 const post=async(path,b)=>{const r=await fetch('http://127.0.0.1:'+port+path,{method:'POST',headers:{'Content-Type':'application/json','Origin':'https://example.github.io'},body:JSON.stringify(b)});assert(r.ok,await r.clone().text());assert.equal(r.headers.get('access-control-allow-origin'),'*');return r.json()};
 const j1=await post('/api/join',{room:'AUTO0',auto:true,name:'PC',mapId:0,level:1,weapon:'rifle',loadout:{armor:'heavy',ammo:60}}),j2=await post('/api/join',{room:j1.room,name:'iPad',mapId:0,level:1}),j3=await post('/api/join',{room:j1.room,name:'iPhone',mapId:0,level:1});
 assert.equal(j1.world.players[j1.id].armor,140);assert.equal(j1.world.v,3);assert.equal(j1.world.seed,j2.world.seed);assert.equal(j2.world.seed,j3.world.seed);assert.equal(Object.keys(j3.world.players).length,3);
 const credentials=j=>({room:j.room,id:j.id,token:j.token}),start=j3.world.players[j1.id];await post('/api/input',{...credentials(j1),input:{mx:0,mz:1,yaw:0}});await new Promise(r=>setTimeout(r,600));
 const updated=await post('/api/input',{...credentials(j2),input:{}});assert(updated.world.players[j1.id].z>start.z+.3);
 const bad=await fetch('http://127.0.0.1:'+port+'/api/input',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...credentials(j1),token:'wrong',input:{}})});assert.equal(bad.status,404);
 const staticPage=await fetch('http://127.0.0.1:'+port+'/');assert(staticPage.ok);assert((await staticPage.text()).includes('裂隙行动'));
 await post('/api/leave',credentials(j1));const after=await post('/api/input',{...credentials(j2),input:{}});assert(!after.world.players[j1.id]);
 console.log('PASS: three distinct guest clients share room code, scene seed, player movement, session tokens, CORS, leave and PWA');
 }finally{proc.kill()}})().catch(e=>{console.error(e);process.exitCode=1});
