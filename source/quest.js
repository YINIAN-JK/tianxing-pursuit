const clip=(x,a,b)=>min(b,max(a,x)),lane=3.78,STEP=1/60;
const words={
 scout:['霓虹前哨','击落无人机','跟住无人机让武器自动开火。红线锁定后横移，或在最后一刻冲刺反击。','清剿',0],
 gate:['潮汐长桥','穿过青色门','穿过门内的菱形获得密钥。闪躲路障，攒满能量后超载可磁吸附近的密钥。','夺钥',1],
 truck:['铸铁隧道','摧毁装甲车','贴近车尾持续开火。车尾出现黄色箭头时冲刺撞击，能一击摧毁。','截车',2],
 twins:['双子环城','击破双子','两台机械轮流举盾。追击发亮的核心，反弹激光可以直接打穿护盾。','双子',3],
 relay:['雷鸣高架','反射炮击','留在红线内，冲刺键变成「反击」就点。反弹获得两格电荷，也能拾取金色电池补充。','反射',1],
 rescue:['无灯港','护送信使','击落紫色无人机，阻止它们打伤信使。收集绿色补给能修好信使。','护送',3],
 shell:['穹顶熔炉','击破铁壁','穿过蓝环或反弹激光，打开装甲。抓住暴露时间集火，超载也能破防。','破甲',2],
 last:['黑日之心','击毁天刑','先拆两侧的翼核，再击破主核心。日蚀时小心横扫全路的封锁网。','决战',4],
 race:['云端竞速','抢先冲线','压过地面的青色加速带，配合冲刺超过金色对手。终点只认第一名。','竞速',1],
 masks:['幻影市集','找出真身','三台幻影只有金色眼睛有实体。看准真身换位，摧毁全部幻影。','识破',0],
 rush:['红莲甬道','冲碎红墙','先捡青色电池重置冲刺，等冲刺键变成「破墙」就点。红墙横跨全路，无法绕开。','破壁',2],
 siege:['天际防线','拦截追踪弹','对准空中的飞弹，在它们抵达前击碎。漏过四枚飞弹，防线就会崩溃。','拦截',4]
};
const mods={
 guns:['双联机炮','主炮射速提高 25%','火力','✦'],
 seek:['广角瞄具','自动锁定范围增加 38%','火力','◎'],
 missile:['蜂群导弹','每 8 发炮弹追加 4 点追击伤害','火力','↟'],
 armor:['复合装甲','装甲上限 +2，立即修复 3 格','生存','⬡'],
 siphon:['纳米修复','每 3 枚晶体额外修复 1 格','生存','✚'],
 shield:['相位护罩','每站前两次受击免伤','生存','◇'],
 magnet:['引力线圈','扩大拾取范围，每次拾取额外充能 6%','超载','⊕'],
 battery:['备用电池','过站额外充能 45%，超载延长 2 秒','超载','ϟ'],
 pulse:['电弧爆发','超载攻击翻倍并修复 1 格装甲','超载','✳'],
 dash:['脉冲引擎','冲刺冷却缩短 27%','反击','»'],
 guard:['镜面偏转','反击窗口延长 0.15 秒，反射伤害 +4','反击','⟲'],
 rage:['裂变回路','完美反击时额外充能 22%，主炮加速 3 秒','反击','⚡'],
 combo:['连击回能','每 5 次连击充能 18%，一次受击保住连击','超载','Ⅴ'],
 hull:['收割装甲','每击毁 4 个目标修复一格，冲碎路障也算','生存','⬢'],
 ram:['破城锤','穿过路障时重置冲刺并向目标发射冲击弹','反击','⋙'],
 volt:['雷击弹','拾取晶体或穿过光门时攻击当前目标','火力','ϟ']
};
const kinds=Object.keys(words),champions=['twins','shell','last'];
const modes=['远征','极限','无尽'],short=['N','X','E'];
function rand32(n){n=(Math.imul(n^(n>>>16),0x21f0aaad));n=Math.imul(n^(n>>>15),0x735a2d97);return ((n^(n>>>15))>>>0)/4294967296}
function next(g){return rand32(g.rnd+=0x9e3779b9)}
function config(id,mode){
 return {id,mode,level:0,kind:'scout',gear:[],hp:mode===1?5:7,score:0,charges:0,elapsed:0,streak:0,parries:0,kills:0,stars:0,history:[],details:[]}
}
function code(c){return short[c.mode]+'-'+String(c.id).padStart(5,'0')}
function capacity(c){return (c.mode===1?5:7)+2*Number(c.gear.includes('armor'))}
function exits(c){
 let n=c.level+1;
 if(n===1)return ['gate','truck'];
 if(n===2)return ['race'];
 if(n===3)return ['twins'];
 if(n===4)return ['relay','rescue'];
 if(n===5)return ['masks','rush'];
 if(n===6)return [c.history.includes('gate')?'truck':'gate'];
 if(n===7)return ['shell'];
 if(n===8)return [c.history.includes('rush')?'masks':'rush'];
 if(n===9)return [c.history.includes('relay')?'rescue':'relay'];
 if(n===10)return ['siege'];
 if(n===11)return ['last'];
 let a=(c.id+7*n)%kinds.length,b=(a+3+floor(rand32(c.id+n*43)*3))%kinds.length;
 return [kinds[a],kinds[b]].map((k,i)=>k===c.kind?kinds[(i?a+2:a+1)%kinds.length]:k)
}
function draft(c){
 let pool=Object.keys(mods).filter(k=>!c.gear.includes(k));
 pool=pool.map((name,i)=>[name,rand32(c.id*423+c.level*1777+331*i)]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
 let hand=[],cats=new Set();
 for(let k of pool)if(!cats.has(mods[k][2])){hand.push(k);cats.add(mods[k][2])}
 return [...new Set([...hand,...pool,'heal','surge','chips'])].slice(0,3)
}
const singleUse={
 heal:['战地修补','装甲回满','补给','✚'],
 surge:['满额电容','充能至 100%','补给','ϟ'],
 chips:['悬赏加码','立即获得 2500 分','悬赏','☆']
};
function onward(c,upgrade,route){
 let t={...c,gear:c.gear.slice(),level:c.level+1,kind:route};
 if(mods[upgrade])t.gear.push(upgrade);
 let repair=t.mode===1?0:t.mode===0?2:1;
 t.hp=min(capacity(t),max(t.mode===0?4:1,t.hp+repair)+(upgrade==='armor'?3:0));
 t.charges=min(100,t.charges+(t.gear.includes('battery')?45:0));
 if(upgrade==='heal')t.hp=capacity(t);
 if(upgrade==='surge')t.charges=100;
 if(upgrade==='chips')t.score+=2500;
 return t
}
let sound=()=>{};
function fresh(c=config(35107,0),attract=false){
 const kind=c.kind,n=c.level,hard=c.mode===1,late=max(0,n-11);
 let mult=(hard?1.09:1)*(1+min(1.12,late*.052));
 let hp=[142,15,8,232,17,10,267,398,2240,11,10,23][kinds.indexOf(kind)];
 if(n>=6&&['gate','truck','relay','rescue','rush','masks'].includes(kind))hp*=1.24;
 let maxBoss=Math.ceil(hp*mult);
 let duration=[90,60,83,99,80,79,103,135,84,85,70,85][kinds.indexOf(kind)];
 if(n>=6&&!champions.includes(kind))duration+=15;
 if(late)duration*=1+min(.94,late*.046);
 const skills=Object.fromEntries(c.gear.map(k=>[k,1]));
 let g={mode:attract?0:1,c,kind,skills,maxBoss,bossHP:maxBoss,maxTime:duration,clock:duration,hard,danger:min(5,n*.254+(hard?1.05:0)+late*.22),
 rnd:c.id*1337+101*(n+1)+kinds.indexOf(kind)*710,elapsed:0,t:0,m:(c.id%27)*16+12,x:0,v:28,bank:0,dash:0,cd:0,period:skills.dash?2.37:3.25,
 hp:c.hp,hpMax:capacity(c),shield:skills.shield?2:0,energy:c.charges,ult:0,emp:0,hasted:0,heal:0,hit:0,shock:0,slow:0,flash:0,
 bx:0,by:5.3,bz:14,aim:0,rapid:0,hits:0,streak:0,best:0,score:0,parries:0,dodges:0,loss:0,kills:0,tag:0,destroyed:0,kill:0,
 laser:3.7,lasers:[],burst:0,charge:0,shooter:-1,target:null,attack:0,wave:0,spawn:1.4,order:0,stage:0,breach:0,net:0,
 open:0,targets:[],items:[],shots:[],sparks:[],msg:'',display:0,accent:'',lastSafe:0,remaining:0,cargo:5,
 scene:words[kind][4],nextWave:0,enemyTimer:0,warning:0,impact:0,solo:0,lastHurt:'',twinTime:4.65,goal:0,
 location:rand32(c.id*1234+n)*3.6,focus:-1,spawnSide:1,echo:'',echoTime:0,cleared:0,
 slip:0,lead:-42,track:0,drag:0,breaker:0,pressure:0,comboStep:0,comboHeld:false,
 };
 if(!attract)initEnemy(g);
 return g
}
function foe(type,x,y,z,hp,extra={}){
 return {type,x,y,z,hp,max:hp,hit:0,dead:0,x0:x,y0:y,z0:z,age:0,latch:0,shield:0,direction:0,phase:0,...extra}
}
function initEnemy(g){
 let n=g.maxBoss;
 if(g.kind==='scout'){
  g.remaining=n;
  spawnScout(g);g.laser=4.7
 }else if(g.kind==='twins'){
  let a=floor(n/2);
  g.targets=[foe('twin',-3.27,5,15,a,{direction:-1}),foe('twin',3.27,5,15,n-a,{direction:1,shield:1})];
  g.laser=2.6
 }else if(g.kind==='last'){
  let h=floor(n*.185);
  g.targets=[foe('node',-3.8,5.25,15,h,{direction:-1}),foe('node',3.8,5.25,15,h,{direction:1}),foe('boss',0,6.2,16,n-h*2,{shield:1})];
  g.laser=2.4
 }else if(g.kind==='shell'){g.targets=[foe('shell',0,5.7,16,n,{shield:1})];g.spawn=.8;g.laser=3.5}
 else if(g.kind==='truck'){g.enemyTimer=0;g.spawn=1.6;g.laser=5.4}
 else if(g.kind==='rescue'){g.enemyTimer=.6;g.spawn=2.4;g.laser=6}
 else if(g.kind==='relay'){g.laser=1.4;g.spawn=1.1}
 else if(g.kind==='gate'){g.spawn=.65;g.laser=6.75}
 else if(g.kind==='race'){g.spawn=.25;g.laser=7.4}
 else if(g.kind==='rush'){g.spawn=.7;g.laser=5.7}
 else if(g.kind==='siege'){g.spawn=2.4;g.laser=7.7;g.cargo=4}
 else if(g.kind==='masks'){g.spawn=2;g.laser=4.7}
}
function spawnScout(g){
 let w=g.wave++,k=w<2?2:3;
 let slots=[[-1,0],[1,0],[-1,1,0],[0,1,-1],[-1,0,1]][w];
 g.targets=[];
 for(let i=0;i<k;i++){
  let hp=floor(g.remaining/([13,11,9,6,3][w]-i));
  g.remaining-=hp;
  let x=slots[i]*lane*(g.c.id%2?1:-1);
  g.targets.push(foe('scout',x,4.35+i*.45,12+i*2,hp,{phase:next(g)*6,direction:slots[i]}))
 }
}
function toast(g,s,life=.9,color=0){g.msg=s;g.display=life;g.accent=color}
function sparks(g,x,y,z,n,color=0){
 for(let i=0;i<n;i++){
  let a=i*2.4+g.t*3.4,k=3+10*abs(sin(14*a));
  g.sparks.push([x,y,z,k*cos(a),k*sin(a),-3-9*abs(cos(7*a)),.29+.39*abs(cos(a*39)),color])
 }
 if(g.sparks.length>160)g.sparks.splice(0,g.sparks.length-160)
}
function power(g,v){
 if(g.ult<=0&&g.energy<100){
  g.energy=clip(g.energy+v,0,100);
  if(g.energy>=100){g.echo='超载就绪';g.echoTime=1.1;sound('charged')}
 }
}
function gain(g,n){g.score+=Math.round(n*(1+.05*min(12,g.streak)))}
function progress(g,n){g.bossHP=max(0,g.bossHP-n)}
function hurt(g,why){
 if(g.hit>0||g.dash>0||g.emp>.13||g.hp<=0)return;
 if(g.shield>0){g.shield--;g.hit=1.18;toast(g,'护罩抵消',.7);sound('block');return}
 g.hp--;g.hit=1.54;g.shock=.67;g.slow=.125;g.loss++;g.lastHurt=why;
 if(g.skills.combo&&!g.comboHeld)g.comboHeld=true;else g.streak=0;
 if(g.kind==='race')g.drag=1.12;
 if(g.kind==='relay'&&why==='激光命中'||g.kind==='rush'&&why==='撞上路障'){
  why=g.t-(g.lastDash??-20)<1.23?'冲刺早了':g.cd>0?'冲刺未冷却':'错过冲刺时机'
 }
 sparks(g,g.x,.93,1,25,1);toast(g,why+'  −1',1.03,1);sound('ouch')
}
function patch(g){
 if(g.hp<g.hpMax){g.hp++;g.echo='装甲修复  +1';g.echoTime=.9}
}
function damage(g,o,n,pierce=false){
 if(!o||o.hp<=0)return;
 if(o.shield&&!pierce)return;
 let value=min(o.hp,n);
 o.hit=.09;o.hp-=value;
 if(!['truck','hunter','mask','rocket'].includes(o.type))progress(g,value);
 gain(g,value*9);sparks(g,o.x,o.y,o.z,3+min(value*2,17),pierce?2:0);
 if(o.hp<=0){
  g.kills++;g.streak++;g.best=max(g.best,g.streak);gain(g,230);power(g,7);
  sparks(g,o.x,o.y,o.z,32,1);g.shock=.16;
  if(o.type==='truck'||o.type==='hunter'){
   progress(g,1);g.enemyTimer=.59;
   toast(g,o.type==='truck'?'目标摧毁':'信使安全',.65)
  }
  if(o.type==='mask'){progress(g,1);g.enemyTimer=.56;toast(g,'幻影粉碎',.65);for(let other of g.targets)other.hp=0}
  if(o.type==='rocket'){progress(g,1);toast(g,'成功拦截',.5)}
  if(o.type==='node')toast(g,'翼核击破');
  if(o.type==='twin')toast(g,'双子失联 · 狂暴');
  if(g.bossHP>0)sound('crash')
 }
}
function expose(g,d){
 if(g.kind!=='shell')return;
 g.open=max(g.open,d);g.targets[0].shield=0;
 toast(g,'装甲开启 · 集火',1.04)
}
function dashMove(g){
 if(g.cd>0)return;
 g.dash=g.skills.guard?.61:.46;g.lastDash=g.t;
 g.cd=g.period;g.shock=.145;g.flash=.092;
 sound('dash');
 for(let o of g.targets){
  if(o.type==='truck'&&o.hp&&o.z<=16.8&&abs(g.x-o.x)<1.85){
   damage(g,o,99,true);toast(g,'冲撞击破  +400');gain(g,400);g.shock=.42;g.slow=.17
  }
 }
}
function overload(g){
 if(g.energy<100||g.ult>0)return;
 g.energy=0;g.ult=g.skills.battery?6.9:4.9;g.emp=.92;g.shock=.34;g.flash=.24;
 expose(g,5.6);if(g.skills.pulse)patch(g);
 for(let o of g.targets)if(!o.shield||!['boss','mask'].includes(o.type))damage(g,o,g.skills.pulse?22:11,true);
 for(let o of g.items)if(o.type==='wall'&&o.z<64){o.gone=true;sparks(g,o.x,1,o.z,13,2)}
 if(g.kind==='rescue')g.cargo=min(5,g.cargo+1);
 if(g.kind==='relay')progress(g,1);
 toast(g,'超载启动',.83,2);sound('ult')
}
function targets(g,dt){
 const t=g.t,f=sin(1.04*t+g.location),T=g.targets;
 let alive=T.filter(o=>o.hp>0).length;
 const life=g.bossHP/g.maxBoss;
 g.stage=life>.67?0:life>.33?1:2;
 const low=g.stage===2;
 g.bx=2.92*sin(t*.81+g.location)*cos(t*.41)+.58*sin(t*1.83);
 g.by=5.48+.54*sin(t*1.67)+.17*cos(4*t);g.bz=13.9+1.7*sin(t*.72);
 if(g.kind==='scout'&&alive===0&&g.remaining>0){
  g.nextWave+=dt;
  if(g.nextWave>.84){spawnScout(g);g.nextWave=0;toast(g,'机群   0'+g.wave+' / 05',.78)}
 }
 if(g.kind==='twins'){
  if(alive===2){
   g.twinTime-=dt;
   if(g.twinTime<=0){
    for(let o of T)o.shield=1-o.shield;
    g.twinTime=4.18+.5*next(g);sound('swap');toast(g,'护盾转移',.6)
   }
  }else for(let o of T)o.shield=0;
 }
 if(g.kind==='last'&&alive===1&&T[2].shield){T[2].shield=0;g.flash=.23;sound('stage');toast(g,'主核心暴露',1.1)}
 if((g.kind==='truck'||g.kind==='rescue')&&!alive&&g.bossHP>0){
  g.enemyTimer-=dt;
  if(g.enemyTimer<=0){
   let j=(g.spawnSide+1+floor(next(g)*2))%3;g.spawnSide=j;let x=(j-1)*lane;
   if(g.kind==='truck')g.targets=[foe('truck',x,1.44,72,26+floor(g.danger*1.4),{direction:j===1?(next(g)>.5?-1:1):1-j})];
   else g.targets=[foe('hunter',x,4.9,14,14+floor(g.danger),{phase:next(g)*6,latch:5.5-g.danger*.25})];
   g.wave++
  }
 }
 if(g.kind==='masks'){
  if(!alive){
   g.enemyTimer-=dt;
   if(g.enemyTimer<=0){
    g.spawnSide=(g.spawnSide+1+floor(next(g)*2))%3;
    g.targets=[-1,0,1].map((i,j)=>foe('mask',i*lane,4.95,13,11+floor(g.danger),{shield:+(j!==g.spawnSide),phase:j*2.1}));
    g.twinTime=2.95-.1*g.danger
   }
  }else if((g.twinTime-=dt)<=0){
   let hp=g.targets[g.spawnSide].hp;
   g.spawnSide=(g.spawnSide+1+floor(next(g)*2))%3;
   g.targets.forEach((o,i)=>{o.shield=+(i!==g.spawnSide);o.hp=o.shield?o.max:hp});
   g.twinTime=2.95-.1*g.danger;sound('swap')
  }
 }
 if(g.kind==='siege'){
  g.targets=T.filter(o=>o.hp>0||o.dead<.37);
  if((g.enemyTimer-=dt)<=0&&alive<2){
   g.spawnSide=(g.spawnSide+1+floor(next(g)*2))%3;
   g.targets.push(foe('rocket',(g.spawnSide-1)*lane,5,43,7,{phase:next(g)*6,latch:4.36}));
   g.enemyTimer=2.9-g.danger*.135
  }
 }
 for(let o of g.targets){
  o.age+=dt;o.hit=max(0,o.hit-dt);
  if(!o.hp){o.dead+=dt;continue}
  const age=o.age;
  if(o.type==='mask'){o.x=o.x0+.53*sin(t*1.32+o.phase);o.y=5.2+sin(t*2+o.phase)*.63;o.z=13+27*(1-smooth(age/.94))}
  if(o.type==='rocket'){
   o.latch-=dt;o.x=o.x0+.46*sin(3*t+o.phase);o.y=1.1+o.latch*.89;o.z=2+9.55*o.latch;
   if(o.latch<=0){o.hp=0;g.cargo--;g.impact=.39;toast(g,'防线受损',1,1);sound('ouch')}
  }
  if(o.type==='scout'){
   o.z=o.z0+.88*cos(t+o.phase)+25*(1-smooth(age/.86));
   o.x=o.x0+(.36+.14*g.wave)*sin(1.32*t+o.phase);
   o.y=o.y0+.56*sin(t*1.94+o.phase)
  }
  if(o.type==='hunter'){
   o.x=o.x0+.89*sin(t*1.52+o.phase);o.z=o.z0+25*(1-smooth(age/1));
   o.y=o.y0+.62*cos(2.3*t);
   o.latch-=dt;
   if(o.latch<=0){
    o.latch=3.65;g.cargo--;g.streak=0;g.impact=.47;
    toast(g,'信使受击  −1',1,1);sound('ouch')
   }
  }
  if(o.type==='truck'){
   o.z=max(7.65,o.z-dt*(13+max(0,g.v-38)*.56));
   if(o.z<24)o.latch+=dt;
   o.x=o.x0+o.direction*lane*smooth((o.latch-2.02)/1.22);
   if(o.latch>6.6){hurt(g,'脱逃冲撞');o.hp=0;g.enemyTimer=.15}
  }
  if(o.type==='twin'){
   o.x=alive===2?o.x0+.775*sin(1.43*t+o.direction):mix(o.x,4.1*f,cl(dt*4.12));
   o.y=5.15+o.direction*.75*sin(t*1.47);
   o.z=14.58+o.direction*1.48*sin(.96*t)
  }
if(o.type==='shell'){
    o.shield=+(g.open<=0);o.x=f*2.73+.6*cos(2*t);o.z=14.67+cos(.86*t);o.y=5.36+.37*cos(2*t)
  }
  if(o.type==='node'){
   o.x=3.43*o.direction+.61*sin(t*1.8);o.y=5.61+o.direction*.78*cos(t*1.33);
   o.z=14.88+1.16*o.direction*cos(t*1.08)
  }
  if(o.type==='boss'){
   o.x=g.bx*(o.shield?.24:low?1.28:1);
   o.z=g.bz+(o.shield?2:0);o.y=g.by+(o.shield?.66:0)
  }
 }
}
function shoot(g){
 g.focus=-1;g.aim=0;
 let best=100;
 for(let i=0;i<g.targets.length;i++){
  let o=g.targets[i];
  if(!o.hp||o.shield||o.z>56)continue;
  let d=abs(g.x-o.x);
  if(d<best){best=d;g.focus=i}
 }
 if(g.focus===-1)return;
 let o=g.targets[g.focus];
 let r=(g.skills.seek?1.84:1.34)+(g.ult>0?1.84:0);
 g.aim=cl((r+.38-best)*3);
 if(best<=r&&g.rapid<=0){
   g.rapid=.217/(g.skills.guns?1.25:1)/(g.ult>0?1.73:g.hasted>0?1.35:1);
   let big=g.skills.missile&&((g.hits+1)%8===0);
   g.shots.push({x:g.x,X:o.x,Y:o.y,Z:o.z,age:0,big});
   g.hits++;damage(g,o,big?5:1);
   power(g,.72);sound('gun')
 }
}
function lock(g){
 let a=g.attack;
 let wait=(g.kind==='relay'?1.45:1.5)-.099*g.danger-.066*g.stage;
 g.charge=max(.87,wait);g.laser=g.charge;g.target=clip(g.x,-4.52,4.52);
 g.lasers=[g.target];g.net=0;
 let duel=g.kind==='twins'||g.kind==='last'||g.kind==='shell'||g.c.level>=5;
 if(duel&&a%3===1){
   g.lasers.push(g.target>0?min(-1.6,g.target-3.5):max(1.6,g.target+3.5))
 }
 if(duel&&g.kind!=='rush'&&(a%4===2||g.kind==='last'&&g.stage===2&&a%2===1)){
   let safe=(floor(next(g)*2)+(g.x>lane/2?0:g.x<-lane/2?1:0));
   if(abs(g.x)<=lane/2)safe=safe===0?0:2;
   g.lasers=[-lane,0,lane].filter((x,i)=>i!==safe);g.net=1;
 }
 g.shooter=g.targets.findIndex(o=>o.hp>0&&!o.shield);
 sound('lock')
}
function beamHit(g){
 const d=min(...g.lasers.map(x=>abs(g.x-x)));
 let hitRadius=g.net?1.93:1.38;
 g.reflected=g.dash>0&&d<hitRadius+.18;g.burst=.34;
 g.attack++;g.target=null;
 g.laser=max(1.34,(g.kind==='gate'||g.kind==='rescue'||g.kind==='truck'?4.54:g.kind==='relay'?2.48:3.3)-.22*g.danger-.18*g.stage);
 if(g.reflected){
  g.parries++;g.streak++;g.best=max(g.best,g.streak);g.flash=.295;g.shock=.36;g.slow=.27;
  let o=g.targets.find(o=>o.hp>0&&!o.shield)||g.targets.find(o=>o.hp);
  if(g.kind==='shell')expose(g,3.45);
  if(g.kind==='relay')progress(g,2);
  if(g.skills.rage)g.hasted=3;
  damage(g,o,g.skills.guard?12:8,true);
  power(g,g.skills.rage?39:17);gain(g,620);
  toast(g,'完美反击',.95,2);sound('parry')
 }else if(d<hitRadius)hurt(g,'激光命中');
 else{
  g.dodges++;gain(g,110);power(g,4);sound('miss');
  if(d<hitRadius+.48){gain(g,235);toast(g,'极限闪避',.64)}
 }
}
function spawnLoot(g){
 let j=g.order++,k=g.kind;
 let chosen=(g.lastSafe+1+floor(2*next(g)))%3;
 if(k==='rush'){
  g.lastSafe=chosen;
  g.items.push({x:j%2?0:(chosen-1)*lane,z:84,type:j%2?'fence':'charge'});
  g.spawn=j%2?1.82:1.76;
  return
 }
 if(j===0&&k==='scout')chosen=1;
 if(k==='truck'&&g.targets[0]?.hp>0){
  let truckLane=1+Math.round(g.targets[0].x/lane);
  if(chosen===truckLane)chosen=(chosen+1)%3
 }
 if(abs(chosen-g.lastSafe)===2&&k==='gate'&&j%4!==2)chosen=1;
 g.lastSafe=chosen;
 let loot=k==='race'?'pad':k==='gate'||k==='shell'?'gate':k==='rescue'&&j%2===1?'repair':k==='relay'&&j%2===0?'key':'cell';
 let far=k==='gate'?88:91;
 let avoid=k==='truck'||k==='scout'&&j<2;
 let density=min(.96,.52+.094*g.danger+.071*g.stage);
 let wallcount=0,openOther=floor(next(g)*2);
 for(let i=0;i<=2;i++){
   let x=(i-1)*lane;
   if(i===chosen)g.items.push({x,z:far,type:loot});
   else if(!avoid&&(next(g)<density||wallcount===0&&j%3===2)){
    g.items.push({x,z:far,type:'wall'});wallcount++
   }else if(avoid&&k==='truck'&&abs(x-(g.targets[0]?.x??0))>2.3&&openOther===0&&wallcount===0){
    g.items.push({x,z:far,type:'wall'});wallcount++
   }else if(k!=='gate'&&k!=='truck'&&j%4===3&&next(g)>.5){
    g.items.push({x,z:far,type:'gold'})
   }
 }
 let cycle=k==='race'?2.24:k==='gate'?1.93:k==='relay'?3.28:k==='shell'?3.92:k==='rescue'?3.6:k==='truck'?3.3:3.6;
 g.spawn=max(1.39,cycle-.153*g.danger-.125*g.stage+next(g)*.32);
 if(g.c.level<1&&j<2)g.spawn=4.04
}
function obtain(g,o){
 let type=o.type;
 if(type==='pad'){g.slip=1.38;toast(g,'尾流加速',.77);sound('dash')}
 if(type==='charge'){g.cd=0;toast(g,'冲刺已重置',.6)}
 if(type==='gold'){
   gain(g,750);g.streak++;toast(g,'悬赏币',.6);sound('cell');return
 }
 g.tag++;g.heal++;g.streak++;g.best=max(g.best,g.streak);gain(g,155);
 if(type==='gate'){
   if(g.kind==='gate'){progress(g,1);toast(g,'密钥  +1',.48)}
   else if(g.kind==='shell')expose(g,3.05)
 }
 if(type==='key'){progress(g,1);toast(g,'电荷  +1',.55)}
 if(type==='repair'){
  g.cargo=min(5,g.cargo+1);toast(g,'信使补给',.7)
 }
 g.cd=max(0,g.cd-1.65);
 power(g,g.skills.magnet?19:13);
 if(g.heal%5===0)patch(g);
 if(g.skills.siphon&&g.heal%3===0)patch(g);
 if(g.skills.volt)damage(g,g.targets.find(o=>o.hp&&!o.shield),4);
 sound('cell')
}
function pickupStep(g,dt){
 for(let o of g.items){
  o.z-=g.v*dt;
  if(o.done||o.z>1.33)continue;
  o.done=true;
  let d=abs(g.x-o.x),block=o.type==='wall'||o.type==='fence';
  let radius=o.type==='fence'?15:block?1.72:g.ult>0?5.26:g.skills.magnet?2.35:1.62;
  if(d<radius){
   if(block){
    if(g.dash>0||g.emp>.12){
     g.streak++;gain(g,360);power(g,5);g.destroyed++;sound('crash');
     if(o.type==='fence'){progress(g,1);toast(g,'红墙击破');g.shock=.26}
     if(g.skills.ram){g.cd=0;damage(g,g.targets.find(s=>s.hp&&!s.shield),6)}
    }else hurt(g,'撞上路障')
   }else obtain(g,o);
   o.gone=true;sparks(g,o.x,1.12,1.9,19,block?1:2)
  }else if(block&&d<2.18){power(g,5);gain(g,90)}
 }
 g.items=g.items.filter(o=>!o.gone&&o.z>-4)
}
function advance(g,input,dt){
 if(g.mode>=3)return;
 let live=g.mode===1;
 g.slow=max(0,g.slow-dt);
 let d=dt*(g.slow>0?.43:1);
 g.t+=d;
 if(live)g.elapsed+=dt;
 if(g.mode===2){g.kill+=dt;if(g.kill>1.22+(g.kind==='last'?.98:0))g.mode=3}
 for(let k of ['dash','cd','burst','hit','display','rapid','open','emp','ult','echoTime','hasted','impact','slip','drag'])g[k]=max(0,g[k]-d);
 g.shock*=Math.exp(-d*6);g.flash*=Math.exp(-d*10);
 let goal=live?input.x:0;
 g.x=mix(g.x,clip(goal,-4.72,4.72),1-Math.exp(-d*(g.dash>0?18:12.5)));
 g.bank=mix(g.bank,clip((goal-g.x)*.146,-.215,.215),1-Math.exp(-d*9));
 g.v=mix(g.v,g.dash>0?79:g.kill?21:g.drag>0?22:37+g.stage*3+g.danger*1.6+(g.ult>0?4:0)+(g.slip>0?17:0),1-Math.exp(-d*7));
 g.m+=d*g.v;
 for(let p of g.sparks){
  p[0]+=p[3]*d;p[1]+=p[4]*d;p[2]+=p[5]*d;p[4]-=d*11;p[6]-=d
 }
 g.sparks=g.sparks.filter(p=>p[6]>0&&p[1]>.09);
 g.shots=g.shots.filter(s=>(s.age+=d)<.15);
 if(!live)return;
 targets(g,d);
 if(input.fire)dashMove(g);
 if(input.ult)overload(g);
 g.clock=max(0,g.maxTime-g.elapsed);
 g.laser-=d;g.spawn-=d;
 if(g.laser<=0){
  if(g.target!==null)beamHit(g);
  else if(g.kind==='rush'&&(g.order%2!==0||g.items.some(o=>o.type==='fence'&&!o.done)))g.laser=.15;
  else lock(g)
 }
 if(g.spawn<=0)spawnLoot(g);
 pickupStep(g,d);
 if(g.kind==='race'){
  g.track+=g.v*d;g.lead+=(g.v-47.5-1.88*g.danger-2*sin(g.t*.87))*d;
  g.bossHP=max(0,g.maxBoss-g.track)
 }
 if(g.skills.hull&&floor((g.kills+g.destroyed)/4)>g.breaker){g.breaker++;patch(g)}
 if(g.skills.combo&&g.streak>0&&floor(g.streak/5)>g.comboStep){g.comboStep++;power(g,18)}
 if(!g.streak)g.comboStep=0;
 shoot(g);
 power(g,d*.71);
 if(g.kind==='race'&&g.track-g.lead>=g.maxBoss&&g.lead<=0){
  g.mode=4;g.end='对手先到';sound('loss')
 }else if(g.bossHP<=0&&g.hp>0&&g.cargo>0){
  g.mode=2;g.kill=.001;g.flash=.48;g.shock=.79;g.slow=.4;g.items=[];g.target=null;g.burst=0;
  g.score+=floor(g.clock)*42+g.hp*295+(g.loss===0?1800:0);
  sparks(g,g.bx,g.by,g.bz,119,1);sound('win')
 }else if(g.cargo<=0||g.hp<=0||g.clock<=0){
  g.mode=4;g.end=g.cargo<=0?(g.kind==='siege'?'防线失守':'信使坠毁'):g.clock<=0?'时间耗尽':'装甲耗尽';sound('loss')
 }
}
function summarize(g){
 const c=g.c,stars=1+Number(g.loss===0)+Number(g.clock>g.maxTime*.28);
 return {...c,hp:g.hp,score:c.score+g.score,charges:floor(g.energy),elapsed:c.elapsed+g.elapsed,
  streak:max(c.streak,g.best),parries:c.parries+g.parries,kills:c.kills+g.kills,stars:c.stars+stars,
  history:[...c.history,c.kind],details:[...c.details,{seconds:g.elapsed,damage:g.loss,score:g.score,stars}]}
}
//NEXT
