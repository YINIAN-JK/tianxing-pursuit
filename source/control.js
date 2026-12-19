function replaceCanvas(){
 const el=document.createElement('canvas');el.id='city';el.setAttribute('aria-hidden','true');cvs.replaceWith(el);cvs=el
}
function createRenderer(){
 if(render){
  let old=cvs,gl=render.gl&&old.getContext('webgl2');
  replaceCanvas();
  try{if(gl)gl.getExtension('WEBGL_lose_context')?.loseContext()}catch{}
 }
 quality=1;slow=0;
 if(!low){
  try{
   const gl=cvs.getContext('webgl2',{antialias:false,alpha:false,depth:true,preserveDrawingBuffer:false,powerPreference:'high-performance'});
   if(!gl)throw Error('WebGL');
   render=gpuRenderer(cvs,gl);
   cvs.addEventListener('webglcontextlost',e=>{
    if(e.target!==cvs)return;e.preventDefault();
    if(saving)cancelMovie();
    pauseRun();low=true;replaceCanvas();render=flatRenderer(cvs);fit();notify('已切换到流畅模式，进度已保留')
   });return
  }catch{replaceCanvas();notify('此设备已启用流畅模式')}
 }
 render=flatRenderer(cvs)
}
function fit(){
 if(saving)return;
 const style=getComputedStyle($('veil'));
 safeTop=max(0,parseFloat(style.paddingTop)||0);safeBottom=max(0,parseFloat(style.paddingBottom)||0);
 const w=max(96,innerWidth),h=max(96,innerHeight);
 const k=min(smallMode()?1.82:1.66,devicePixelRatio,Math.sqrt((smallMode()?795000:2020000)/(w*h)))*quality;
 const hi=min(devicePixelRatio,2.1,Math.sqrt(3100000/(w*h)));
 disp.width=Math.round(w*hi);disp.height=Math.round(h*hi);
 render.resize(max(64,Math.round(w*k)),max(64,Math.round(h*k)));
 dirty=true
}
function show(g){
 hud.clearRect(0,0,disp.width,disp.height);
 const angle=page==='home'?0:view;
 render.paint(g,angle);
 if(page==='run'||page==='watch'||page==='pause'){
  const replay=page==='watch'?(preview?'自动驾驶演示':'本站回放')+' / '+cameras[view]:'';
  const marker=page==='run'&&duel?markerAt(duel,tape.frames):null;
  hudDraw(hud,g,disp.width,disp.height,shotParams(g,disp.width,disp.height,angle),marker,!!saving,replay)
 }
 if(saving){
  const a=saving.ctx;a.drawImage(cvs,0,0,720,1280);a.drawImage(disp,0,0,720,1280)
 }
}
function controls(g){
 const ready=g.cd<=0&&g.mode===1;
 const hit=g.target!==null&&g.laser<(g.skills.guard?.59:.45)&&g.lasers.some(x=>abs(x-g.x)<(g.net?2.1:1.56));
 const burst=g.items.some(o=>o.type==='fence'&&!o.done&&(o.z-1.33)/g.v<.5);
 const btn=$('boost'),over=$('over');
 btn.classList.toggle('ready',ready);btn.classList.toggle('now',ready&&(hit||burst));
 btn.style.setProperty('--v',(cl(1-g.cd/g.period)*100).toFixed(1)+'%');
 $('pulse').textContent=ready?hit?'反击':burst?'破墙':'冲刺':g.cd.toFixed(1)+'s';
 over.classList.toggle('ready',g.energy>=100&&g.mode===1);
 over.style.setProperty('--v',Math.round(g.energy)+'%');
 $('charge').textContent=g.ult>0?g.ult.toFixed(1)+'s':floor(g.energy)+'%';
 $('steer').style.setProperty('--x',((g.x+4.72)/9.44*100).toFixed(1)+'%')
}
function dashButton(kind){
 if(page!=='run'||liveRun.mode!==1)return;
 if(kind==='dash'){
  if(liveRun.cd<=.115)fire=true
 }else if(liveRun.energy>=100)ult=true;
 else if(liveRun.ult<=0){liveRun.echo='拾取晶体充能';liveRun.echoTime=.83}
}
function positionFromPointer(e){
 if(e.pointerType==='mouse')return clip((e.clientX/innerWidth-.5)*(tall()?11:18.3),-4.72,4.72);
 return clip(Math.round((e.clientX/innerWidth-.5)*3),-1,1)*lane
}
const surface=$('pad');
surface.onpointerdown=e=>{
 if(page!=='run'||hand||e.button!==0)return;
 e.preventDefault();hand={id:e.pointerId,start:e.clientX,base:dest,moved:false,time:performance.now()};
 try{surface.setPointerCapture(e.pointerId)}catch{}
 if(e.pointerType==='mouse')dest=positionFromPointer(e)
};
surface.onpointermove=e=>{
 if(page!=='run')return;
 if(e.pointerType==='mouse'&&!hand){dest=positionFromPointer(e);return}
 if(hand?.id!==e.pointerId)return;
 let dx=e.clientX-hand.start;
 if(abs(dx)>3)hand.moved=true;
 if(e.pointerType==='mouse')dest=positionFromPointer(e);
 else if(hand.moved){
  const sensitivity=9.44/min(282,innerWidth*.475);
  dest=clip(hand.base+dx*sensitivity,-4.72,4.72);
  if(abs(dest)>4.719){hand.start=e.clientX;hand.base=dest}
 }
};
surface.onpointerup=e=>{
 if(hand?.id!==e.pointerId)return;
 if(!hand.moved&&performance.now()-hand.time<330)dest=positionFromPointer(e);
 hand=null
};
surface.onpointercancel=surface.onlostpointercapture=e=>{if(hand?.id===e.pointerId)hand=null};
surface.oncontextmenu=e=>e.preventDefault();
for(let [id,kind] of [['boost','dash'],['over','over']]){
 $(id).onpointerdown=e=>{e.preventDefault();dashButton(kind)};
 $(id).onclick=e=>{if(e.detail===0)dashButton(kind)};
 $(id).oncontextmenu=e=>e.preventDefault()
}
for(const btn of document.querySelectorAll('[data-m]'))btn.onclick=()=>{
 const m=Number(btn.dataset.m);
 if(m!==chosenMode)clearLink();chosenMode=m;updateHome()
};
selectBtn('launch',launch);
selectBtn('select',()=>{if(sharedSeed||invitation){clearLink();home()}else codes()});
selectBtn('help',()=>help());selectBtn('records',scores);
selectBtn('opts',settings);selectBtn('pause',pauseRun);selectBtn('muter',toggleMute);
selectBtn('cam',()=>{view=(view+1)%3;dirty=true;notify(cameras[view],890)});
selectBtn('invite',()=>{
 const c=menuConfig();
 if(invitation)share(rootURL+'/#v='+invitation.ticket,c,home,{...invitation,won:true,series:false});
 else share(challengeUrl(c),c)
});
window.onkeydown=e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;
 let k=e.code;
 if(k==='Escape'){
  if(saving){cancelMovie();return}
  if(!$('veil').hidden){if(restore)restore();return}
  if(page==='watch')returnWatch();else pauseRun();return
 }
 if(e.target.tagName==='INPUT'&&e.target.type!=='range')return;
 if(k==='KeyP'&&page==='pause'){resumeRun();return}
 if(!$('veil').hidden){
  if(k==='Enter'&&e.target.tagName!=='BUTTON')$('panel').querySelector('button.primary:not(:disabled)')?.click();
  return
 }
 if(['Space','ArrowLeft','ArrowRight'].includes(k)&&(page==='run'||page==='watch'))e.preventDefault();
 keys.add(k);if(e.repeat)return;
 if(k==='KeyV'&&(page==='run'||page==='watch'))$('cam').click();
 if(k==='Enter'&&page==='home'&&e.target.tagName!=='BUTTON')launch();
 if(page==='run'){
  if(k==='KeyP')pauseRun();if(k==='Space')dashButton('dash');
  if(['KeyX','ShiftLeft','ShiftRight'].includes(k))dashButton('over')
 }else if(page==='watch'&&(k==='Space'||k==='KeyP'))toggleReplay()
};
window.onkeyup=e=>keys.delete(e.code);
window.addEventListener('blur',()=>{keys.clear();hand=null;pauseRun()});
document.onvisibilitychange=()=>{
 if(document.hidden){
  pauseRun();if(saving)cancelMovie();else if(page==='watch'&&playing)toggleReplay();music(false)
 }
 previous=0
};
window.onhashchange=()=>{
 if(page==='run')pauseRun();
 if(page==='home'){readLink();home()}
};
function simTick(){
 const left=keys.has('KeyA')||keys.has('ArrowLeft'),right=keys.has('KeyD')||keys.has('ArrowRight');
 dest=clip(dest+(Number(right)-Number(left))*STEP*13.72,-4.72,4.72);
 const inp={x:dest,fire:fire&&liveRun.cd<=STEP,ult};
 if(inp.fire)fire=false;
 ult=false;recordTick(tape,liveRun,inp);
 if(liveRun.mode>=3)levelFinished()
}
const calm=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
let lastHome=0;
function loop(stamp){
 requestAnimationFrame(loop);
 if(document.hidden)return;
 if(page==='home'&&!dirty&&(calm||!$('veil').hidden||stamp-lastHome<33))return;
 let dt=previous?clip((stamp-previous)*.001,0,.14):0;previous=stamp;
 if(!dirty&&(page==='pause'||page==='result'||(page==='watch'&&!playing)))return;
 dirty=false;
 if(page==='watch'){watchTick(stamp,dt);return}
 if(page==='home'){advance(liveRun,{x:0},dt*.61);lastHome=stamp}
 if(page==='run'){
  if(dt>.042)slow++;else slow=max(0,slow-.57);
  if(slow>21&&quality>.59){quality*=.81;fit();slow=0}
  if(countdown>0){
   countdown-=dt;
   $('count').textContent=countdown>.35?'准备':'出发';
   if(countdown<=0){$('count').hidden=true;fire=false;ult=false;sound('stage')}
  }else{
   fixed+=dt;
   while(fixed>=STEP&&page==='run'){fixed-=STEP;simTick()}
  }
  controls(liveRun)
 }
 show(liveRun)
}
let fitId;
window.onresize=()=>{clearTimeout(fitId);fitId=setTimeout(fit,85)};
function boot(){
 readLink();home();muteUI();createRenderer();fit();show(liveRun);
 $('splash').hidden=true;requestAnimationFrame(loop)
}
requestAnimationFrame(boot);
//NEXT
