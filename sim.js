(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.RiftSim=api})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const MAPS=[
{id:0,name:'灰港·封锁码头',en:'GREY HARBOR',desc:'仓库 / 集装箱 / 三至四层调度楼',level:1,ground:[.31,.33,.30],wall:[.49,.52,.48],accent:[.14,.42,.39],sky:[.55,.61,.60],size:126,area:'工业港区'},
{id:1,name:'松岭·高山哨站',en:'PINE RIDGE',desc:'林地 / 岩山 / 山间木屋及瞭望站',level:2,ground:[.31,.37,.25],wall:[.45,.40,.30],accent:[.49,.52,.28],sky:[.62,.73,.79],size:140,area:'开阔山地'},
{id:2,name:'黑脉·地下矿洞',en:'BLACK VEIN',desc:'地下岩洞 / 矿道 / 轨道及机械平台',level:4,ground:[.23,.19,.16],wall:[.34,.28,.24],accent:[.84,.54,.24],sky:[.11,.10,.085],size:154,area:'地下矿脉'},
{id:3,name:'铁穹·监狱',en:'IRON DOME',desc:'牢房 / 围栏 / 四层监区与岗楼',level:6,ground:[.43,.44,.40],wall:[.52,.53,.49],accent:[.64,.38,.21],sky:[.54,.62,.66],size:168,area:'多层监狱'},
{id:4,name:'星火·能源禁区',en:'REACTOR ZONE',desc:'冷却塔 / 反应堆厂房 / 五层工程楼',level:8,ground:[.36,.39,.36],wall:[.50,.55,.51],accent:[.83,.64,.25],sky:[.53,.64,.64],size:180,area:'核电站'},
{id:5,name:'天穹·航天城',en:'ORBITAL CITY',desc:'发射平台 / 运载火箭 / 高层任务控制中心',level:10,ground:[.36,.37,.41],wall:[.52,.57,.61],accent:[.34,.68,.86],sky:[.52,.65,.79],size:192,area:'航天城'}];
const WEAPONS={
pistol:{name:'P-9 手枪',damage:24,rate:.30,mag:12,range:33,style:'pistol'},compact:{name:'K-12 紧凑手枪',damage:29,rate:.28,mag:15,range:36,style:'pistol'},smg:{name:'V-18 冲锋枪',damage:17,rate:.10,mag:30,range:32,style:'smg'},vector:{name:'VX-45 短管冲锋枪',damage:20,rate:.085,mag:28,range:30,style:'smg'},rifle:{name:'R-47 突击步枪',damage:35,rate:.20,mag:30,range:64,style:'rifle'},carbine:{name:'C-5 战术卡宾枪',damage:32,rate:.16,mag:30,range:60,style:'rifle'},battle:{name:'BR-7 重型步枪',damage:47,rate:.33,mag:20,range:72,style:'rifle'},scatter:{name:'S-8 霰弹枪',damage:62,rate:.68,mag:8,range:20,style:'shotgun'},pump:{name:'M-6 泵动霰弹枪',damage:76,rate:.85,mag:6,range:23,style:'shotgun'},marksman:{name:'D-24 精确射手',damage:67,rate:.48,mag:12,range:85,style:'sniper'},sniper:{name:'L-90 狙击枪',damage:100,rate:1.15,mag:5,range:110,style:'sniper'},lmg:{name:'LM-60 轻机枪',damage:30,rate:.16,mag:60,range:64,style:'lmg'}};
const QUIZ=[
['English','Which word is a noun?',['Run','Beautiful','Apple','Quickly'],2],['English','Choose the correct sentence.',['She are happy.','She is happy.','She be happy.','She am happy.'],1],['English','What is the opposite of “early”?',['Late','Fast','Near','Long'],0],['English','Which word is plural?',['Child','Book','Mouse','Children'],3],['English','What is the past tense of “go”?',['Goed','Gone','Went','Going'],2],['Math','What is 12 × 8?',['84','96','108','86'],1],['Math','What is 3/4 of 20?',['10','12','15','16'],2],['Math','How many minutes are in 2 hours?',['60','100','120','200'],2],['Math','What is 144 ÷ 12?',['11','12','13','14'],1],['Math','A square has a side of 7 cm. What is its perimeter?',['14 cm','21 cm','28 cm','49 cm'],2],['Math','Which number is a prime number?',['9','15','17','21'],2],['Science','Which planet is closest to the Sun?',['Earth','Venus','Mercury','Mars'],2],['Science','What do plants need to make food?',['Sunlight','Plastic','Salt','Sand'],0],['Science','What is the freezing point of water?',['0°C','10°C','50°C','100°C'],0],['Science','Which organ pumps blood?',['Lungs','Heart','Brain','Stomach'],1],['Science','Which gas do humans need to breathe?',['Helium','Oxygen','Carbon dioxide','Hydrogen'],1],['History','Who was the first person to walk on the Moon?',['Neil Armstrong','Isaac Newton','Albert Einstein','Marco Polo'],0],['History','Where were the ancient pyramids of Giza built?',['Greece','Egypt','Italy','India'],1],['History','What did the Silk Road connect?',['Asia and Europe','Africa and Australia','North and South America','Only Japan'],0],['History','Which civilization built the Colosseum?',['Ancient Rome','Ancient China','Ancient Egypt','Ancient Maya'],0],['English','Choose a synonym for “big”.',['Small','Tiny','Large','Slow'],2],['Science','What force pulls objects toward Earth?',['Magnetism','Gravity','Light','Sound'],1],['Math','What is 25% of 80?',['10','15','20','25'],2],['History','Which device did Gutenberg help popularize in Europe?',['Telephone','Printing press','Airplane','Radio'],1]];
const ARMOR={light:{name:'轻型护甲',en:'Light armor vest',hp:45,price:180,desc:'A lightweight vest absorbs the first incoming damage.'},medium:{name:'战术护甲',en:'Tactical plate carrier',hp:85,price:350,desc:'Reinforced plates provide balanced protection.'},heavy:{name:'重型护甲',en:'Heavy armor suit',hp:140,price:620,desc:'A heavy protective suit absorbs a large amount of damage.'}};
const LOOT=[['古董金币',105,'Antique gold coin','A rare coin from an old collection.'],['加密硬盘',140,'Encrypted hard drive','A protected drive storing valuable data.'],['电子组件',55,'Electronic components','Small circuits used to repair equipment.'],['测距模块',120,'Rangefinder module','An optical module for measuring distance.'],['密封样本',95,'Sealed sample','A carefully sealed laboratory sample.'],['稀有晶体',180,'Rare crystal','A polished crystal with an unusual color.'],['机械零件',65,'Machine parts','Precision metal parts ready for reuse.'],['银质怀表',130,'Silver pocket watch','A working watch with a silver case.'],['精密镜头',150,'Precision lens','A clear optical lens for scientific instruments.']];
const GUN_EN={pistol:'Compact sidearm',compact:'Compact tactical pistol',smg:'Light submachine gun',vector:'Fast submachine gun',rifle:'Assault rifle',carbine:'Tactical carbine',battle:'Heavy battle rifle',scatter:'Close-range shotgun',pump:'Pump-action shotgun',marksman:'Precision marksman rifle',sniper:'Long-range sniper rifle',lmg:'Light machine gun'};
const TYPES=[
{type:'scout',name:'快速侦察兵',hp:55,speed:3.4,damage:7,cool:1.7,range:18,attack:'burst'},
{type:'rifleman',name:'装甲巡逻兵',hp:95,speed:2.1,damage:11,cool:2.3,range:26,attack:'rifle'},
{type:'heavy',name:'重装机枪手',hp:180,speed:1.1,damage:18,cool:2.7,range:23,attack:'burst'},
{type:'marksman',name:'远程狙击手',hp:70,speed:1.4,damage:28,cool:4.2,range:50,attack:'sniper'},
{type:'dog',name:'巡逻犬',hp:48,speed:5.1,damage:15,cool:1.1,range:2.1,attack:'melee'},
{type:'drone',name:'攻击无人机',hp:65,speed:3.7,damage:12,cool:2.0,range:24,attack:'plasma'},
{type:'flamer',name:'喷火重装兵',hp:145,speed:1.9,damage:12,cool:.8,range:9,attack:'flame'},
{type:'cannon',name:'火炮机器人',hp:220,speed:.75,damage:36,cool:4.6,range:38,attack:'shell'},
{type:'shock',name:'电弧机兵',hp:125,speed:2.7,damage:20,cool:2.3,range:13,attack:'shock'},
{type:'boss',name:'区域首领',hp:340,speed:1.7,damage:42,cool:3.4,range:34,attack:'shell'}];
const GUN_PRICES=Object.fromEntries(Object.keys(WEAPONS).map((k,i)=>[k,[100,150,230,300,320,340,430,260,330,520,650,610][i]]));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),dist3=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z,(a.y||0)-(b.y||0));
function rng(seed){let x=seed>>>0;return()=>{x=(x+0x6D2B79F5)>>>0;let t=x;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
function inside(b,x,z,r=0){return Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.d/2+r}
function terrain(w,x,z){if(w.mapId!==1)return 0;let s=w.size;return Math.max(0,Math.sin(x*.048+1)*Math.sin(z*.057)*1.55+Math.sin(x*.105+z*.048)*.55+1.13)}
function floorAt(w,x,z,y=99){let h=terrain(w,x,z);for(const a of w.surfaces){if(!inside(a,x,z,.03))continue;const v=a.ramp?a.y+a.rise*clamp((z-(a.z-a.d/2))/a.d,0,1):a.y;if(v<=y+.62&&v>h)h=v}return h}
// AABB sweep with exact slab intersection. A single collision representation is used for movement, NPCs, projectiles and hitscan.
const colliderCache=new WeakMap();
function propBounds(q){let {type,x,z,w,d,h,y}=q;const b=(a,c,ww,dd,hh,yy)=>({x:a,z:c,w:ww,d:dd,h:hh,y:yy,solid:true,material:'prop'});if(['tree'].includes(type))return[b(x,z,.48,.48,h,y),b(x,z,w*.80,d*.85,h*.68,y+h*.23)];if(type==='mineFrame')return[b(x-w/2,z,.40,.46,h,y),b(x+w/2,z,.40,.46,h,y),b(x,z,w+.5,.50,.38,y+h)];if(type==='lamp')return[b(x,z,.21,.21,h,y),b(x,z+.44,.33,1.1,.20,y+h-.11)];if(type==='tower')return[-1,1].flatMap(a=>[-1,1].map(c=>b(x+a*1.6,z+c*1.6,.27,.27,h,y))).concat([b(x,z,4.6,4.6,2.2,y+h*.67)]);if(type==='fence')return[b(x,z,w,.28,h,y)];if(['sign','mountain'].includes(type))return type==='mountain'?[b(x,z,w*.78,d*.78,h*.85,y)]:[b(x,z,w,d,h,y)];if(['cooling','reactor','rocket','dish','tank','pipe','crane','solar'].includes(type))return[b(x,z,w,d,h,y)];return[b(x,z,w,d,h,y)]}
function staticColliders(w){let cache=colliderCache.get(w.blocks);if(!cache){let a=w.blocks.concat((w.decor||[]).flatMap(propBounds));for(const q of w.blocks){if(q.material.startsWith('container'))a.push({...q,d:q.d+.18,w:q.w+.10});if(q.material==='warehouse')a.push({...q,y:q.y+q.h,w:q.w+.4,d:q.d+.4,h:.24});}let grid=new Map(),size=8;
 const add=(x,z,ww,dd,h,y)=>a.push({x,z,w:ww,d:dd,h,y,material:'prop'});
 if(w.mapId!==1){add(0,w.size/2,.4,w.size,3,0);add(w.size,w.size/2,.4,w.size,3,0);add(w.size/2,0,w.size,.4,3,0);add(w.size/2,w.size,w.size,.4,3,0)}
 if(w.mapId===2)add(w.size/2,w.size/2,w.size,w.size,2,15);
 add(w.lever.x,w.lever.z,1.2,.8,1.24,w.lever.y||0);add(w.lever.x,w.lever.z,.18,.18,5,w.lever.y||0);
 for(const x of [-4,4])add(w.extract.x+x,w.extract.z,.24,.24,3.5,w.extract.y||0);
 add(w.extract.x,w.extract.z,8,.21,.19,(w.extract.y||0)+3.405);
 for(const q of a)for(let x=Math.floor((q.x-q.w/2)/size);x<=Math.floor((q.x+q.w/2)/size);x++)for(let z=Math.floor((q.z-q.d/2)/size);z<=Math.floor((q.z+q.d/2)/size);z++){let k=x+':'+z;if(!grid.has(k))grid.set(k,[]);grid.get(k).push(q)}
 cache={a,grid,size};colliderCache.set(w.blocks,cache)}return cache.a}
function itemBounds(i){return{x:i.x,z:i.z,w:i.kind==='weapon'?1.61:1.08,d:.82,h:i.kind==='safe'?1.30:.70,y:i.y||0,material:'loot',solid:true}}
function nearObstacles(w,x0,x1,z0,z1){staticColliders(w);let {grid,size}=colliderCache.get(w.blocks),set=new Set();for(let x=Math.floor(x0/size);x<=Math.floor(x1/size);x++)for(let z=Math.floor(z0/size);z<=Math.floor(z1/size);z++)for(const q of grid.get(x+':'+z)||[])set.add(q);for(const i of w.items||[])if(!i.taken&&i.x>=x0-1&&i.x<=x1+1&&i.z>=z0-1&&i.z<=z1+1)set.add(itemBounds(i));return set}
function blocked(w,x,z,r=.36,y=terrain(w,x,z)){if(x<r+1||z<r+1||x>w.size-r-1||z>w.size-r-1)return true;for(const b of nearObstacles(w,x-r,x+r,z-r,z+r))if(b.material!=='stair'&&b.material!=='railmark'&&b.material!=='floorpaint'&&y+1.50>b.y+.02&&y+.16<b.y+b.h&&inside(b,x,z,r))return true;return false}
function rayBox(a,b,box){let lo=0,hi=1;for(const k of ['x','y','z']){const min=k==='y'?box.y:box[k]-(k==='x'?box.w:box.d)/2,max=k==='y'?box.y+box.h:box[k]+(k==='x'?box.w:box.d)/2,v=b[k]-a[k];if(Math.abs(v)<1e-9){if(a[k]<min||a[k]>max)return null;continue}let t=(min-a[k])/v,u=(max-a[k])/v;if(t>u)[t,u]=[u,t];lo=Math.max(lo,t);hi=Math.min(hi,u);if(lo>hi)return null}return lo>=0&&lo<=1?lo:null}
function firstObstacle(w,a,b){let best=1;for(const q of nearObstacles(w,Math.min(a.x,b.x),Math.max(a.x,b.x),Math.min(a.z,b.z),Math.max(a.z,b.z))){if(q.material==='floorpaint'||q.material==='railmark')continue;if(Math.max(a.x,b.x)<q.x-q.w/2||Math.min(a.x,b.x)>q.x+q.w/2||Math.max(a.z,b.z)<q.z-q.d/2||Math.min(a.z,b.z)>q.z+q.d/2)continue;let t=rayBox(a,b,q);if(t!==null&&t<best)best=t}
 if(w.mapId!==1&&a.y>0&&b.y<0)best=Math.min(best,a.y/(a.y-b.y));if(w.mapId===1){let n=Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/.32);for(let j=1;j<n;j++){let t=j/n;if(t>=best)break;let x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t,y=a.y+(b.y-a.y)*t;if(y<terrain(w,x,z)+.02){best=t;break}}}return best}
function eye(p){return{x:p.x,y:(p.y||0)+(p.type==='dog'?.65:p.type==='drone'?2.4:p.crouch?1.08:1.52),z:p.z}}
function center(p){return{x:p.x,y:(p.y||0)+(p.type==='dog'?.55:p.type==='drone'?2.4:p.crouch?.85:1.25),z:p.z}}
function clearLine(w,a,b){return firstObstacle(w,eye(a),center(b))>=.999}
function walk(w,p,dx,dz,r=.32){let n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.14));for(let j=0;j<n;j++)for(const [a,b]of [[dx/n,0],[0,dz/n]]){let x=p.x+a,z=p.z+b,h=floorAt(w,x,z,p.y||0);if(h<=(p.y||0)+.62&&!blocked(w,x,z,r,h)){p.x=x;p.z=z;p.y=h}}}
function effect(w,kind,a,b,life=.22,owner='',extra={}){w.effects.push({id:++w.fxSeq,kind,a,b,life,max:life,owner,...extra});if(w.effects.length>36)w.effects.shift()}
function lerp(a,b,t){return{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:a.z+(b.z-a.z)*t}}
function createWorld(seed,mapId=0,online=false){
 const m=MAPS[mapId]||MAPS[0],R=rng(seed),size=m.size,blocks=[],items=[],enemies=[],surfaces=[],decor=[],buildings=[];
 const spawn={x:8,z:8},lever={x:size*.53,z:size*.46},extract={x:size-10,z:size-10};
 const w={v:3,seed,mapId:m.id,online,size,blocks,items,enemies,surfaces,decor,buildings,spawn,players:{},lever,extract,time:600,evac:0,evacExpired:false,seq:0,events:[],mission:null,projectiles:[],effects:[],fxSeq:0};
 const Y=(x,z)=>terrain(w,x,z);
 function reserved(x,z,r=10){return [spawn,lever,extract].some(p=>Math.hypot(x-p.x,z-p.z)<r)}
 function box(x,z,ww,dd,h,y=Y(x,z),material='concrete',solid=true){blocks.push({x,z,w:ww,d:dd,h,y,material,solid});return blocks.at(-1)}
 function prop(type,x,z,ww,dd,h,y=Y(x,z),color){decor.push({type,x,z,w:ww,d:dd,h,y,color})}
 const color=()=>Math.floor(R()*6);
 function building(x,z,n,style='concrete'){
  const bw=15,bd=17,base=Y(x,z),fl=3.25;for(let j=blocks.length-1;j>=0;j--)if(Math.abs(blocks[j].x-x)<(blocks[j].w/2+15)&&Math.abs(blocks[j].z-z)<(blocks[j].d/2+11))blocks.splice(j,1);for(let j=decor.length-1;j>=0;j--)if(Math.abs(decor[j].x-x)<15&&Math.abs(decor[j].z-z)<11)decor.splice(j,1);const building={x,z,w:bw,d:bd,y:base,floors:n,style};buildings.push(building);
  for(let f=0;f<n;f++){let y=base+f*fl;
   surfaces.push({x,z,w:bw,d:bd,y});
   if(f>0)box(x,z,bw,bd,.16,y-.16,'floor',false);
   // West wall with high window bands, north and south walls split into open doorways.
   box(x-bw/2,z,.28,bd,1.0,y,style);box(x-bw/2,z,.28,bd,.70,y+2.4,style);
   for(let dz=-7.9;dz<8;dz+=3.8)box(x-bw/2,z+dz,.30,.38,2.4,y,style);
   for(let dz of [-bd/2,bd/2]){box(x-4.5,z+dz,6,.28,3.1,y,style);box(x+4.5,z+dz,6,.28,3.1,y,style);box(x,z+dz,3,.28,.72,y+2.38,style)}
   // Open stair-side frontage; stair exits are real walkable platforms.
   for(let dz of [-7.8,0,7.8])box(x+bw/2,z+dz,.36,.38,3.1,y,style);
   box(x+bw/2,z,.24,bd,.50,y+2.6,style);
   box(x-3,z-3,3.5,.22,1.8,y,'partition');if(m.id===3){for(let j=-5.5;j<6;j+=4){box(x-4,z+j,6.5,.17,2.7,y,'concrete');for(let k=0;k<5;k++)box(x-.8,z+j+.35+k*.60,.08,.10,2.45,y,'metal',true)}prop('bunk',x-5,z+2,1.0,2.0,1.7,y)}
   prop('desk',x-4,z+4,2,1,1,y);prop('shelf',x+1,z-5,2.2,.65,1.8,y);
   // Two separate parallel flights, one direction per level, with generous head clearance.
   const landZ=z+(f%2?7.1:-7.1),land={x:x+10.75,z:landZ,w:7.1,d:1.9,y};surfaces.push(land);if(f>0)box(land.x,land.z,land.w,land.d,.20,y-.20,'floor',false);
   if(f<n-1){const lane=x+(f%2?12.65:9.10),rise=f%2?-fl:fl,start=f%2?y+fl:y;
    surfaces.push({x:lane,z,w:3.05,d:12.4,y:start,ramp:true,rise});
    for(let k=0;k<20;k++){let zz=z-6.2+(k+.5)*12.4/20,yy=start+rise*(k+.5)/20;box(lane,zz,3.05,12.4/20+.025,.19,yy-.19,'stair',false)}
    for(let k=0;k<=8;k++){let zz=z-6.2+k*12.4/8,yy=start+rise*k/8;for(let a of [-1.47,1.47])box(lane+a,zz,.10,.10,.95,yy,'metal',true)}
    for(let k=0;k<12;k++){let zz=z-6.2+(k+.5)*12.4/12,yy=start+rise*(k+.5)/12;box(lane+1.47,zz,.09,12.4/12,.10,yy+.92,'metal',true)}
   }

  }
  box(x,z,bw+.6,bd+.6,.24,base+n*fl,'roof',false);
  prop('sign',x,z-bd/2-.2,4,.15,.7,base+2.4);
 }
 if(m.id===0){
  // Alternating rows of corrugated freight containers, storage sheds and open roads.
  for(let x=23;x<size-12;x+=16)for(let z=18;z<size-18;z+=16){if(reserved(x,z,14)||R()<.25)continue;const a=x+(R()-.5)*2,b=z+(R()-.5)*3;if(R()<.65){box(a,b,5.8,3.1,3.1,0,'container'+color());if(R()<.32)box(a,b,5.8,3.1,3.1,3.1,'container'+color(),false)}else{box(a,b,8,7,4.5,0,'warehouse');prop('vent',a,b,1.2,1,1,4.5)}}
  building(29,26,4,'concrete');building(size*.73,size*.68,4,'brick');building(34,99,3,'warehouse');
  for(let i=0;i<7;i++)prop('lamp',17+i*15,13,1,1,7,0);
  for(let i=0;i<7;i++)prop('vehicle',14+i*14,43,2.4,4.8,1.7,0,color());
 }else if(m.id===1){
  for(let i=0;i<135;i++){let x=9+R()*(size-18),z=9+R()*(size-18);if(reserved(x,z,10))continue;if(R()<.72){prop('tree',x,z,2.2+R()*2,2.5,5+R()*5,Y(x,z));box(x,z,.44,.44,2.2,Y(x,z),'wood',true)}else{let q=2+R()*4;prop('rock',x,z,q,q*.85,q*.65,Y(x,z));box(x,z,q*.62,q*.55,q*.38,Y(x,z),'rock',true)}}
  for(let i=0;i<6;i++){let x=23+i*17,z=25+R()*5;if(!reserved(x,z))box(x,z,7.2,5.6,3.3,Y(x,z),'wood')}
  building(size*.72,size*.57,4,'wood');building(35,104,3,'wood');
  for(let i=0;i<8;i++)prop('mountain',5+R()*(size-10),i%2?size+6:-7,20+R()*18,22,12+R()*19,0);
 }else if(m.id===2){
  // Huge interconnected underground chambers, true rock partitions, rails and supports.
  for(let x=20;x<size-12;x+=24)for(let z=19;z<size-14;z+=23){if(reserved(x,z,15)||R()<.22)continue;const a=x+(R()-.5)*4,b=z+(R()-.5)*3,ww=8+R()*7,dd=9+R()*7;box(a,b,ww,dd,7,0,'rock');prop('rock',a,b,ww+1,dd+1,7.5,0)}
  for(let z=12;z<size-10;z+=13){prop('mineFrame',12,z,7,1,5.8,0);prop('mineFrame',size*.49,z,8,1,6.5,0);if(z%2)prop('lamp',15,z,1,1,3.5,0)}
  for(let a of [10,14,size*.49-1.5,size*.49+1.5])box(a,size/2,.11,size-4,.12,0,'rail',false);
  for(let z=5;z<size;z+=2.2)box(12,z,5,.27,.1,0,'wood',false);
  for(let i=0;i<9;i++)prop('minecart',8+R()*16,32+R()*(size-49),2.3,3,1,0);
  building(size*.73,size*.72,4,'metal');building(36,107,3,'metal');
 }else if(m.id===3){
  for(let x of [32,66,102,136])for(let z of [28,68,111,143]){if(reserved(x,z,13)||R()<.27)continue;if(z===28||x===66||x===136)building(x,z,3+(R()<.5?1:0),'concrete');else{box(x,z,12,5,3.3,0,'brick');for(let i=0;i<3;i++)prop('fence',x-6+i*6,z+5,6,.15,2.8,0)}}
  for(let x=14;x<size-10;x+=10){prop('fence',x,15,10,.2,3.1,0);if(x>20)box(x,15,9.8,.18,2.8,0,'fence')}
  for(let a of [[18,18],[size-18,18],[18,size-18],[size-18,size-18]])prop('tower',a[0],a[1],4,4,9,0);
 }else if(m.id===4){
  // Fictional power complex: cooling tower silhouettes, utility trenches, reactor domes and engineering blocks.
  for(let k=0;k<4;k++){let x=40+k*36,z=43+(k%2)*36;prop('cooling',x,z,23,23,34,0);prop('tank',x,z+27,8,8,10,0)}
  for(let x of [25,70,115,155])for(let z of [22,115,151])if(!reserved(x,z,14))building(x,z,4+(R()<.6?1:0),'concrete');
  for(let x of [36,140])prop('reactor',x,90,21,21,19,0);
  for(let z=20;z<size-14;z+=15)prop('pipe',13,z,3,10,2.3,0);
 }else{
  // Space port: two launchpads and rockets, mission control, workshops, radar and solar arrays.
  for(let a of [[43,45],[146,145]]){prop('rocket',a[0],a[1],11,11,41,0);box(a[0],a[1],24,24,.20,0,'floor',false);surfaces.push({x:a[0],z:a[1],w:24,d:24,y:.20});prop('tower',a[0]+16,a[1],5,5,24,0)}
  for(let x of [28,75,125,166])for(let z of [22,103,169])if(!reserved(x,z,15))building(x,z,4+(R()<.6?2:0),'metal');
  for(let i=0;i<4;i++){prop('dish',25+i*35,70,9,9,9,0);prop('solar',25+i*35,82,10,4,2.4,0)}
  for(let x of [20,80,135])box(x,135,12,9,6,0,'warehouse');
 }
 // Leave the guaranteed starter chest and objective markers in clear ground.
 w.lever.y=Y(lever.x,lever.z);w.extract.y=Y(extract.x,extract.z);
 function spot(min=0){for(let i=0;i<1500;i++){const p={x:4+R()*(size-8),z:4+R()*(size-8)};p.y=Y(p.x,p.z);if(!blocked(w,p.x,p.z,1.1,p.y)&&!items.some(i=>dist3(i,p)<2.0)&&dist(p,spawn)>min&&!reserved(p.x,p.z,3))return p}return{x:10,z:9,y:Y(10,9)}}
 const guns=Object.keys(WEAPONS),armorKeys=Object.keys(ARMOR);
 function lootAt(p,id,force){const q=R(),v=LOOT[Math.floor(R()*LOOT.length)],kind=force||(q<.20?'weapon':q<.36?'med':q<.49?'ammo':q<.64?'armor':'valuable');const names={weapon:'武器箱',med:'急救包箱',ammo:'弹药箱',armor:'护甲箱',safe:'加密保险箱',valuable:v[0]},weapon=guns[Math.floor(R()*guns.length)],armor=armorKeys[Math.floor(R()*armorKeys.length)];return {...p,id,kind,name:names[kind],en:v[2],description:v[3],value:kind==='safe'?1200+Math.floor(R()*1800)+m.id*400:kind==='valuable'?v[1]:20,weapon,armor,quiz:Math.floor(R()*QUIZ.length),taken:false}}
 items.push({...lootAt({x:10,z:9,y:Y(10,9)},'c0','weapon'),weapon:'rifle'});items.push(lootAt({x:7,z:11,y:Y(7,11)},'c1','med'));items.push(lootAt({x:12,z:12,y:Y(12,12)},'c2','safe'));items.push(lootAt({x:13.6,z:8,y:Y(13.6,8)},'c3','armor'));
 for(let i=4;i<62+m.id*8;i++)items.push(lootAt(spot(4),'c'+i));
 let ix=100,safeSlots=[];for(const b of buildings)for(let f=0;f<b.floors;f++){const y=b.y+f*3.25,places=[{x:b.x-4.6,z:b.z+1,y},{x:b.x+3,z:b.z-4,y},{x:b.x+3,z:b.z+3,y}];const good=places.filter(p=>!blocked(w,p.x,p.z,1,p.y));if(good.length){if(f===b.floors-1)safeSlots.push(good[0]);else items.push(lootAt(good[0],'c'+ix++,'valuable'));if(good[1])items.push(lootAt(good[1],'c'+ix++,f%2?'med':'weapon'))}}
 let questionStart=Math.floor(R()*QUIZ.length);items[2].quiz=questionStart;
 for(let i=1;i<10;i++){let spotP=i<=6&&safeSlots.length?safeSlots.shift():spot(14);items.push({...lootAt(spotP,'safe'+i,'safe'),quiz:(questionStart+i*2)%QUIZ.length})}
 // Different enemy archetypes and difficulty; guarantee every special type on each map.
 for(let i=0;i<18+m.id*6;i++){let p=spot(46),t=TYPES[i<9?i:Math.floor(R()*9)],hp=t.hp+m.id*9;enemies.push({...p,id:'e'+i,name:t.name,type:t.type,boss:false,hp,maxHp:hp,yaw:R()*6.28,cool:R()*4,phase:R()*6,alive:true,attack:t.attack})}
 let bp=spot(60),hp=340+m.id*85;enemies.push({...bp,id:'boss',name:['港区指挥官','山岭猎手','矿区重装队长','监狱典狱长','反应堆机甲','航天城哨兵'][m.id],type:'boss',boss:true,hp,maxHp:hp,yaw:0,cool:2,phase:0,alive:true,attack:'shell'});
 const missions=[{type:'loot',target:6,label:'搜索 6 个物资箱'},{type:'kill',target:4,label:'击败 4 个敌人'},{type:'boss',target:1,label:'击败区域首领'},{type:'value',target:400,label:'收集价值 400 的物资'},{type:'safe',target:2,label:'解锁 2 个保险箱'}];w.mission=missions[Math.floor(R()*missions.length)];return w;
}
function addPlayer(w,id,name='探员',weapon='pistol',loadout={}){
 const n=Object.keys(w.players).length,key=WEAPONS[weapon]?weapon:'pistol',armor=ARMOR[loadout.armor]?loadout.armor:null,bot=!!loadout.bot;
 let x=8+(n%4)*1.05,z=8+Math.floor(n/4)*1.03;
 if(bot){let side=n%2?1:-1;x=12+(n%4)*4;z=18+(n%3)*4;if(blocked(w,x,z,.45,floorAt(w,x,z))){x=8+(n%3)*1.1;z=7+(n%2)*1.2}}
 let inv={};inv[key]={ammo:WEAPONS[key].mag,reserve:WEAPONS[key].mag*4+clamp(Number(loadout.ammo)||0,0,240)};if(key!=='pistol')inv.pistol={ammo:12,reserve:36};
 const p={id,name:String(name).slice(0,18),x,z,y:floorAt(w,x,z),yaw:Math.PI/4,pitch:0,hp:100,maxHp:100,armor:armor?ARMOR[armor].hp:0,maxArmor:armor?ARMOR[armor].hp:0,armorType:armor,weapon:key,ammo:inv[key].ammo,reserve:inv[key].reserve,weapons:inv,med:1+clamp(Number(loadout.med)||0,0,8),value:0,loot:0,safes:0,kills:0,boss:0,items:[],inventory:[],alive:true,extracted:false,done:false,fireCd:0,reloadCd:0,hit:0,armorHit:0,result:null,input:{},speed:0,step:0,stamina:100,quiz:null,bot,ai:0,lastInspect:null,recoil:0,spawnShield:bot?0:10};
 w.players[id]=p;return p}
function bots(w,count){for(let i=0;i<clamp(Math.floor(count)||0,0,7);i++)addPlayer(w,'bot'+i,'虚拟探员 '+(i+1),['smg','carbine','pistol','rifle','scatter','marksman','battle'][i],{bot:true,armor:i%2?'light':null});}
function storeWeapon(p){if(p.weapons&&p.weapon)p.weapons[p.weapon]={ammo:p.ammo,reserve:p.reserve}}
function switchWeapon(w,p,key){if(!p.weapons?.[key]||p.weapon===key)return;storeWeapon(p);p.weapon=key;p.ammo=p.weapons[key].ammo;p.reserve=p.weapons[key].reserve;p.reloadCd=0;p.fireCd=.28;event(w,p,'info','装备 '+WEAPONS[key].name)}
function event(w,p,kind,text){w.events.push({seq:++w.seq,pid:p?.id||'*',kind,text});if(w.events.length>24)w.events.shift()}
function missionProgress(w,p){return w.mission.type==='loot'?p.loot:w.mission.type==='kill'?p.kills:w.mission.type==='value'?p.value:w.mission.type==='safe'?p.safes:p.boss}
function finish(w,p,success,reason){if(p.done)return;p.done=true;p.extracted=success;p.alive=false;const complete=missionProgress(w,p)>=w.mission.target;const xp=success?100+Math.floor(p.value*.45)+p.kills*22+p.boss*90+(complete?150:0):0;p.result={success,reason,value:success?p.value:0,xp,loot:p.loot,kills:p.kills,boss:p.boss,safes:p.safes,missionDone:complete,inventory:success?p.inventory:[],weapons:success?Object.keys(p.weapons):[],armorType:success?p.armorType:null,armor:success?p.armor:0};event(w,p,success?'success':'dead',reason)}
function damage(w,p,amount,attacker){if(p.quiz||!p.alive||p.spawnShield>0)return false;let absorbed=Math.min(p.armor||0,amount);if(absorbed){p.armor-=absorbed;p.armorHit=.55;event(w,p,'armor','护甲吸收 '+Math.round(absorbed)+' 点伤害');if(p.armor<=0)event(w,p,'danger','护甲已破损！')}const rest=amount-absorbed;if(rest>0){p.hp=Math.max(0,p.hp-rest);p.hit=.32}if(p.hp<=0)finish(w,p,false,'生命值耗尽，撤离失败');return true}
function nearestAction(w,p){let candidate=null,d=2.8;for(const item of w.items){const v=dist3(p,item);if(!item.taken&&Math.abs((p.y||0)-(item.y||0))<1.4&&v<d){d=v;candidate={type:item.kind==='safe'?'safe':'loot',target:item,text:item.kind==='safe'?'解锁英文保险箱':'搜索 '+item.name}}}
 if(!w.evac&&!w.evacExpired&&dist3(p,w.lever)<3.6)candidate={type:'lever',text:'拉闸 · 启动撤离'};
 if(w.evac>0&&dist3(p,w.extract)<5.0)candidate={type:'extract',text:'进入撤离 · 完成对局'};return candidate}
function inspectItem(w,p,entry){p.lastInspect={...entry,seq:w.seq+1};p.inventory.push(entry);event(w,p,'inspect',entry.en)}
function pickup(w,p,i){i.taken=true;p.loot++;let entry;
 if(i.kind==='weapon'){storeWeapon(p);if(p.weapons[i.weapon])p.weapons[i.weapon].reserve+=WEAPONS[i.weapon].mag*3;else p.weapons[i.weapon]={ammo:WEAPONS[i.weapon].mag,reserve:WEAPONS[i.weapon].mag*3};if(p.weapon===i.weapon)p.reserve=p.weapons[i.weapon].reserve;else switchWeapon(w,p,i.weapon);entry={kind:'weapon',key:i.weapon,name:WEAPONS[i.weapon].name,en:GUN_EN[i.weapon],description:({pistol:'A compact backup sidearm for close-range defense.',compact:'A lightweight sidearm with a larger magazine.',smg:'A portable automatic weapon for close-range encounters.',vector:'A fast-firing compact weapon with a short receiver.',rifle:'A versatile rifle combining accuracy and a balanced fire rate.',carbine:'A light carbine with responsive handling.',battle:'A powerful heavy rifle with a smaller magazine.',scatter:'A short-range shotgun with heavy impact.',pump:'A pump-action shotgun designed for deliberate shots.',marksman:'A scoped rifle designed for precision.',sniper:'A long-range rifle with a high-power scope.',lmg:'A heavy automatic weapon with a large magazine.'}[i.weapon])+' Magazine: '+WEAPONS[i.weapon].mag+' rounds.',value:GUN_PRICES[i.weapon]}}
 else if(i.kind==='med'){p.med+=2;p.hp=Math.min(100,p.hp+15);entry={kind:'med',key:'med',name:'急救医疗包',en:'Emergency medical kit',description:'Two first-aid kits. Use a kit to restore health.',value:70}}
 else if(i.kind==='ammo'){p.reserve+=WEAPONS[p.weapon].mag*3;entry={kind:'ammo',key:'ammo',name:'备用弹药',en:'Spare ammunition',description:'A sealed supply of cartridges replenishes your reserve.',value:60}}
 else if(i.kind==='armor'){let a=ARMOR[i.armor];if(a.hp>p.armor){p.armorType=i.armor;p.armor=a.hp;p.maxArmor=a.hp}entry={kind:'armor',key:i.armor,name:a.name,en:a.en,description:a.desc,value:a.price}}
 else if(i.kind==='safe'){p.safes++;entry={kind:'safe',key:'safe',name:'保险箱财宝',en:'Locked vault treasure',description:'Correct answer! The secure vault contains rare valuables worth '+i.value+' credits.',value:i.value};event(w,p,'loot','保险箱解锁！稀有物资 +'+i.value)}
 else entry={kind:'valuable',key:i.name,name:i.name,en:i.en,description:i.description,value:i.value};
 if(entry){p.value+=entry.value;p.items.push(entry.name);inspectItem(w,p,entry);event(w,p,'loot','获得 '+entry.name)}
}
function interact(w,p){const a=nearestAction(w,p);if(!a){event(w,p,'info','靠近物资箱、拉闸点或撤离区');return}
 if(a.type==='lever'){w.evac=Math.min(180,w.time);event(w,null,'alert','撤离闸门已启动！在倒计时结束前抵达绿区');return}
 if(a.type==='extract'){finish(w,p,true,'成功撤离');return}
 if(a.type==='safe'){if(p.bot)return;p.quiz={item:a.target.id,q:a.target.quiz};p.spawnShield=0;event(w,p,'quiz','回答英文知识题以解锁');return}pickup(w,p,a.target)}
function answer(w,p,i){const q=p.quiz;if(!q)return;const item=w.items.find(v=>v.id===q.item);p.quiz=null;if(!item||item.taken||dist3(p,item)>3.3)return;if(i===QUIZ[q.q][3])pickup(w,p,item);else{item.quiz=(item.quiz+1)%QUIZ.length;event(w,p,'info','答案不正确，可以再次尝试。')}}
function hitActor(w,a,b,targets,maxT=1){let target=null,best=maxT;for(const e of targets){if(!e.alive||e.quiz)continue;let r=e.type==='cannon'?.82:e.type==='dog'?.36:e.type==='drone'?.65:e.boss?.55:.37,y=e.y||0,h=e.type==='cannon'?1.65:e.type==='dog'?.95:e.type==='drone'?.48:e.crouch?1.15:1.85;if(e.type==='drone')y+=2.14;let q=rayBox(a,b,{x:e.x,z:e.z,y,w:r*2,d:r*2,h});if(q!==null&&q<best&&q>.001){target=e;best=q}}return{target,t:best}}
function fire(w,p){const gun=WEAPONS[p.weapon];if(p.fireCd>0||p.reloadCd>0||p.quiz)return;if(p.ammo<=0){reload(w,p);return}p.ammo--;p.fireCd=gun.rate;p.recoil=1;p.spawnShield=0;event(w,p,'shot','');let a=eye(p),cp=Math.cos(p.pitch||0),b={x:a.x+Math.sin(p.yaw)*cp*gun.range,z:a.z+Math.cos(p.yaw)*cp*gun.range,y:a.y+Math.sin(p.pitch||0)*gun.range};const obstacle=firstObstacle(w,a,b),targets=w.enemies.filter(e=>e.alive).concat(Object.values(w.players).filter(q=>q.id!==p.id&&q.alive&&!q.done&&(w.online||q.bot||p.bot)));const hit=hitActor(w,a,b,targets,obstacle),end=lerp(a,b,hit.t);effect(w,'tracer',a,end,.16,p.id);if(hit.t<1)effect(w,hit.target?'hit':'spark',end,end,.38,p.id);if(!hit.target)return;const t=hit.target;event(w,p,'hit','命中 '+t.name);if('input'in t){if(damage(w,t,gun.damage,p)&&t.done){p.kills++;event(w,p,'loot','击倒 '+t.name)}}else{t.hp-=gun.damage;t.flash=.17;if(t.hp<=0){t.alive=false;if(t.boss)p.boss++;else p.kills++;p.value+=t.boss?250:35;event(w,p,'loot',t.name+' 已击败')}}}
function launch(w,e,p,type){let a=eye(e),b=center(p),d=Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z)||1,speed=type==='shell'?13:28;w.projectiles.push({id:++w.fxSeq,kind:type,x:a.x,y:a.y,z:a.z,vx:(b.x-a.x)/d*speed,vy:(b.y-a.y)/d*speed,vz:(b.z-a.z)/d*speed,life:4,damage:TYPES.find(t=>t.type===e.type)?.damage||20,owner:e.id});effect(w,'muzzle',a,a,.3,e.id)}
function attack(w,e,p,t){if(p.quiz||p.spawnShield>0)return;let a=eye(e),b=center(p);if(!clearLine(w,e,p))return;if(t.attack==='shell'||t.attack==='plasma'){launch(w,e,p,t.attack)}else{effect(w,t.attack==='flame'?'flame':t.attack==='shock'?'shock':t.attack==='melee'?'slash':'tracer',a,b,t.attack==='flame'?.55:.25,e.id);damage(w,p,t.damage,e)}event(w,p,'danger',e.name+' · '+{flame:'喷火',shell:'炮弹发射',plasma:'能量弹',shock:'电弧',melee:'近身攻击',burst:'连射',sniper:'狙击',rifle:'射击'}[t.attack]);e.cool=t.cool}
function projectiles(w,dt,active){for(const q of w.projectiles){if(q.life<=0)continue;let a={x:q.x,y:q.y,z:q.z},b={x:q.x+q.vx*dt,y:q.y+q.vy*dt,z:q.z+q.vz*dt},ob=firstObstacle(w,a,b),hit=hitActor(w,a,b,active,ob);q.life-=dt;let end=lerp(a,b,hit.t);q.x=end.x;q.y=end.y;q.z=end.z;if(hit.t<1){q.life=0;effect(w,q.kind==='shell'?'explosion':'spark',end,end,.65,q.owner);if(hit.target)damage(w,hit.target,q.damage);if(q.kind==='shell')for(const p of active){if(p===hit.target||p.quiz)continue;let c=center(p),d=Math.hypot(c.x-end.x,c.y-end.y,c.z-end.z);if(d<3.6&&firstObstacle(w,end,c)>.995)damage(w,p,Math.round(q.damage*(1-d/4.0)))}}}w.projectiles=w.projectiles.filter(q=>q.life>0).slice(-24)}
function aiControl(w,p,dt){p.ai-=dt;if(p.ai>0)return;p.ai=.32;let i=p.input;i.mx=0;i.mz=1;i.sprint=false;i.fire=false;i.interact=false;i.heal=p.hp<55&&p.med>0;i.reload=p.ammo===0;let target=null,d=Infinity;for(const e of w.enemies.concat(Object.values(w.players))){if(e.id===p.id||!e.alive||e.quiz||e.spawnShield>0||('input'in e&&w.time>570))continue;let dd=dist3(p,e);if(dd<Math.min(d,30)&&clearLine(w,p,e)){d=dd;target=e}}if(target){i.yaw=Math.atan2(target.x-p.x,target.z-p.z);i.pitch=Math.atan2(center(target).y-eye(p).y,d);i.fire=true;i.mz=d>7?.5:0;return}
 let goal=w.evac>0?w.extract:w.time<245?w.lever:null;if(!goal){for(const q of w.items){if(q.taken||q.kind==='safe'||Math.abs((q.y||0)-(p.y||0))>1.4)continue;let dd=dist3(p,q);if(dd<d){d=dd;goal=q}}}if(!goal)goal=w.lever;let angle=Math.atan2(goal.x-p.x,goal.z-p.z);if(dist3(p,goal)<2.8){i.interact=true;i.mz=0}else{for(const offset of [0,.6,-.6,1.1,-1.1,1.8,-1.8,3]){let a=angle+offset,x=p.x+Math.sin(a)*1.3,z=p.z+Math.cos(a)*1.3;if(!blocked(w,x,z,.38,floorAt(w,x,z,p.y))){i.yaw=a;break}}}i.pitch=0;i.sprint=w.evac>0}
function reload(w,p){const gun=WEAPONS[p.weapon];if(p.reloadCd<=0&&p.ammo<gun.mag&&p.reserve>0){p.reloadCd=gun.style==='lmg'?2.2:1.25;event(w,p,'reload','装填弹药…')}}
function setInput(w,id,i){const p=w.players[id];if(!p||p.done||!i||typeof i!=='object')return;const q=p.input;for(const k of ['mx','mz','yaw','pitch'])if(Number.isFinite(i[k]))q[k]=i[k];q.fire=!!i.fire;q.sprint=!!i.sprint;q.crouch=!!i.crouch;for(const k of ['interact','reload','heal','cancelQuiz'])if(i[k])q[k]=true;if(Number.isInteger(i.answer)&&i.answer>=0&&i.answer<=3)q.answer=i.answer;if(typeof i.switch==='string'&&WEAPONS[i.switch])q.switch=i.switch}
function tick(w,dt){dt=clamp(dt,0,.1);w.effects=w.effects.filter(e=>(e.life-=dt)>0);w.time=Math.max(0,w.time-dt);if(w.evac>0){w.evac=Math.max(0,w.evac-dt);if(w.evac===0){w.evacExpired=true;event(w,null,'alert','撤离窗口已关闭')}}const active=Object.values(w.players).filter(p=>p.alive&&!p.done);
 for(const p of active){if(w.time<=0){finish(w,p,false,'对局时间结束，未能撤离');continue}if(w.evacExpired){finish(w,p,false,'撤离窗口关闭');continue}
 if(p.bot)aiControl(w,p,dt);p.spawnShield=Math.max(0,(p.spawnShield||0)-dt);p.armorHit=Math.max(0,(p.armorHit||0)-dt);p.recoil=Math.max(0,(p.recoil||0)-dt*5);const i=p.input;if(i.switch){switchWeapon(w,p,i.switch);delete i.switch}p.hit=Math.max(0,p.hit-dt);p.fireCd=Math.max(0,p.fireCd-dt);
 if(p.reloadCd>0){p.reloadCd=Math.max(0,p.reloadCd-dt);if(p.reloadCd===0){const cap=WEAPONS[p.weapon].mag-p.ammo,n=Math.min(cap,p.reserve);p.ammo+=n;p.reserve-=n;storeWeapon(p)}}
 if(Number.isFinite(i.yaw))p.yaw=i.yaw%(Math.PI*2);if(Number.isFinite(i.pitch))p.pitch=clamp(i.pitch,-1.2,1.2);
 if(i.cancelQuiz){p.quiz=null;i.cancelQuiz=false}if(Number.isInteger(i.answer)){answer(w,p,i.answer);delete i.answer}
 let mx=p.quiz?0:clamp(i.mx||0,-1,1),mz=p.quiz?0:clamp(i.mz||0,-1,1),n=Math.max(1,Math.hypot(mx,mz)),run=i.sprint&&p.stamina>2&&!i.crouch&&mz>.2,target=(i.crouch?2.0:run?6.8:4.25)*Math.min(1,Math.hypot(mx,mz));p.speed+=(target-p.speed)*Math.min(1,dt*8);p.stamina=clamp(p.stamina+(run?-15:10)*dt,0,100);p.crouch=!!i.crouch;
 const s=p.speed*dt/n,px=p.x,pz=p.z;walk(w,p,(-Math.cos(p.yaw)*mx+Math.sin(p.yaw)*mz)*s,(Math.sin(p.yaw)*mx+Math.cos(p.yaw)*mz)*s);p.step+=Math.hypot(p.x-px,p.z-pz)*2.8;
 if(i.fire&&!p.quiz)fire(w,p);if(i.interact&&!p.quiz){interact(w,p);i.interact=false}else i.interact=false;if(i.reload){reload(w,p);i.reload=false}if(i.heal){if(p.med&&p.hp<100){p.med--;p.hp=Math.min(100,p.hp+45);event(w,p,'loot','急救包使用：生命值 +45')}i.heal=false}
 }
 projectiles(w,dt,active);
 for(const e of w.enemies){if(!e.alive)continue;e.flash=Math.max(0,(e.flash||0)-dt);e.cool=Math.max(0,e.cool-dt);let near=null,d=Infinity;const t=TYPES.find(a=>a.type===e.type)||TYPES[1];for(const p of active){if(!p.alive||p.quiz||p.spawnShield>0)continue;const v=dist3(e,p);if(v<d){near=p;d=v}}if(!near)continue;
 if(d<t.range+18&&clearLine(w,e,near)){e.yaw=Math.atan2(near.x-e.x,near.z-e.z);if(d>(e.type==='dog'?1.35:t.attack==='flame'?5.3:8)){let s=t.speed*dt;walk(w,e,Math.sin(e.yaw)*s,Math.cos(e.yaw)*s,.35);e.phase+=s*3}if(d<t.range&&e.cool<=0)attack(w,e,near,t)}
 else{e.phase+=dt*.52;e.yaw+=Math.sin(e.phase)*dt*.7;let oldX=e.x,oldZ=e.z;walk(w,e,Math.sin(e.yaw)*t.speed*.31*dt,Math.cos(e.yaw)*t.speed*.31*dt,.35);if(Math.hypot(oldX-e.x,oldZ-e.z)<.001)e.yaw+=dt*2.3}
 }

 return w;
}
function snapshot(w,compact=false){let v={...w};if(compact)for(const k of ['blocks','surfaces','decor','buildings','spawn'])delete v[k];return v}
const cache=new Map();function hydrate(v){let key=v.seed+':'+v.mapId,base=cache.get(key);if(!base){base=createWorld(v.seed,v.mapId,v.online);if(cache.size>=8)cache.delete(cache.keys().next().value);cache.set(key,base)}return {...base,...v}}
return{MAPS,WEAPONS,ARMOR,GUN_EN,GUN_PRICES,QUIZ,TYPES,createWorld,addPlayer,bots,setInput,tick,snapshot,hydrate,nearestAction,missionProgress,dist,dist3,blocked,terrain,floorAt,walk,firstObstacle,rayBox,damage,clearLine,staticColliders};
});
