'use strict';
const {sin,cos,PI,abs,min,max,floor,hypot}=Math,TAU=PI*2;
const mix=(a,b,u)=>a+(b-a)*u,cl=x=>min(1,max(0,x)),smooth=x=>cl(x)**2*(3-2*cl(x));
const $=id=>document.getElementById(id);
const to2=n=>String(n).padStart(2,'0'),points=n=>Math.floor(n).toLocaleString('zh-CN'),timeFmt=t=>to2(floor(t/60))+':'+to2(floor(t)%60);
const face='"Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif';
const tall=()=>innerHeight>innerWidth*.96;
const handDevice=matchMedia('(pointer:coarse)').matches;
const rootURL='__SITE__';
const localCopy=location.protocol==='file:';
let safeTop=0,safeBottom=0;
function project(g,cam,X,Y,Z,w,h){
 const [cx,cy]=cam.camera;
 const z=max(.01,Z+cam.base),x=X+cam.bend*max(0,z-21)**2-cx,y=Y-cy-cam.tilt*z;
 const q=h*.5*cam.lens/z,l=cos(cam.roll),s=sin(cam.roll);
 return [w*.5+q*(x*l-y*s),h*.5-q*(x*s+y*l),q]
}
function signature(c){
 return (c.mode===2?'∞':to2(c.level+1)+' / 12')+' · '+words[c.kind][0];
}
function itemName(g){
 let k=g.kind,n=g.maxBoss-g.bossHP;
 if(k==='race')return '剩余 '+Math.ceil(g.bossHP)+' m';
 if(k==='scout')return '第 '+g.wave+' / 5 波';
 if(k==='last'&&g.targets[2]?.shield)return '翼核 '+g.targets.slice(0,2).filter(o=>o.hp).length+' 个';
 if(champions.includes(k))return '耐久 '+Math.ceil(g.bossHP/g.maxBoss*100)+'%';
 return n+' / '+g.maxBoss
}
function promptFor(g){
 if(g.kill)return ['任务达成','#82fff0'];
 let near=g.items.find(o=>o.type==='fence'&&!o.done);
 if(near){
  let eta=max(0,(near.z-1.33)/g.v);
  if(eta<1.36){
   let ready=eta<.5&&g.cd<=0;
   return [g.dash>0?'冲刺中':ready?'现在破墙':g.cd>eta?g.energy>=100?'超载破墙':'冲刺冷却中':'红墙  '+eta.toFixed(1)+' s',ready?'#70fff9':'#ff936e']
  }
 }
 if(g.target!==null){
  const d=min(...g.lasers.map(x=>abs(g.x-x)));
  const clear=d>(g.net?1.93:1.38);
  if(clear)return g.kind==='relay'&&g.cd<=g.laser&&g.laser>.38?['进入红线等待反击','#ffd371']:['已离开红线','#8bfff2'];
  let now=g.laser<(g.skills.guard?.59:.45);
  let tip=g.dash>=g.laser?'反击就位':g.cd>g.laser?'横移躲避':now&&g.cd<=0?'现在反击':'激光锁定  '+g.laser.toFixed(1);
  return [tip,now&&g.cd<=0?'#5efff0':'#ff6883']
 }
 if(g.display>0)return [g.msg,['#61ffeb','#ff6b83','#ffdc6d'][g.accent]];
 if(g.echoTime>0)return [g.echo,'#afffc5'];
 if(g.elapsed<3.1)return [goalTips[g.kind],'#abfff0'];
 if(g.kind==='rush'&&g.cd>0&&g.items.some(o=>o.type==='charge'&&!o.done&&o.z<63))return ['捡电池重置冲刺','#8bfff2'];
 if(g.kind==='truck'&&g.targets[0]?.hp>0&&g.targets[0].z<16.8&&g.cd<=0)return ['对准黄箭头冲撞','#ffdb60'];
 if(g.kind==='shell')return g.open>0?['破防  '+g.open.toFixed(1)+' s','#ffd371']:['穿门或反弹破防','#8defff'];
 if(g.kind==='twins'&&g.twinTime<.77&&g.targets.every(o=>o.hp>0))return ['即将换盾','#ffd371'];
 if(g.kind==='last'&&g.targets[2]?.shield)return ['先击破两侧翼核','#ffc47e'];
 return null
}
const goalTips={scout:'左右移动 · 对准自动开火',gate:'穿过青色门收集密钥',truck:'锁定车尾 · 冲刺撞击',twins:'追击没有蓝盾的核心',rescue:'击落无人机 · 保护信使',relay:'红线内冲刺反弹',rush:'等红墙接近再冲刺',masks:'寻找金眼真身',race:'踩加速带 · 抢先冲线',shell:'穿蓝环破防',siege:'优先拦截最近的飞弹',last:'先拆两翼再打核心'};
//NEXT
