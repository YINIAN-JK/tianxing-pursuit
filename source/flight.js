const $=id=>document.getElementById(id);
const disp=$('display'),hud=disp.getContext('2d'),song=$('music'),keys=new Set();
let liveRun=fresh(), page='title', prevPage='title', view=0, playing=true, quality=1, slow=0, previous=0, fixed=0, dirty=true;
let dest=0,fire=false,hand=null, best=0,muted=false, bus=null, audio=null, speaker=null;
let saving=null, preview=false, pos=0, rate=1, tape=null, reader=null, lastTape=null, soundOff=false;
const cameras=['追车视角','驾驶视角','导演视角'],step=1/60;
const storeKey='tianxing.2099.v1';
const isTouch=matchMedia('(pointer:coarse)').matches;
const intro=$('desc').innerHTML,buttons=['seek','play','rate','back','muter','full'];
let toastId;
function notify(s){
 clearTimeout(toastId);$('notice').hidden=false;$('notice').textContent=s;
 toastId=setTimeout(()=>$('notice').hidden=true,2400)
}
function audioStart(){
 try{
  if(!audio){
   audio=new (window.AudioContext||window.webkitAudioContext)();
   bus=audio.createGain();speaker=audio.createDynamicsCompressor();
   bus.connect(speaker);speaker.connect(audio.destination);
   const bg=audio.createMediaElementSource(song);bg.connect(bus);song.volume=.49
  }
  audio.resume().catch(()=>{});bus.gain.value=muted?0:.8
 }catch{}
}
function music(yes){
 if(!yes||muted){song.pause();return}
 audioStart();song.play().catch(()=>{})
}
function ping(a,b,d,vol=.11,type='sine',offset=0){
 if(!audio||!bus||muted||soundOff)return;
 let time=audio.currentTime+offset;
 const o=audio.createOscillator(),gain=audio.createGain();
 o.type=type;o.frequency.setValueAtTime(a,time);o.frequency.exponentialRampToValueAtTime(b,time+d);
 gain.gain.setValueAtTime(.0001,time);gain.gain.exponentialRampToValueAtTime(vol,time+.006);gain.gain.exponentialRampToValueAtTime(.0001,time+d);
 o.connect(gain);gain.connect(bus);o.start(time);o.stop(time+d+.02)
}
sound=id=>{
 if(muted||soundOff)return;
 switch(id){
 case 'gun':ping(890,190,.136,.047,'triangle');break;
 case 'cell':ping(760,1430,.34,.16);ping(1490,1650,.33,.1,'sine',.08);break;
 case 'dash':ping(115,1060,.52,.19,'triangle');ping(90,41,.47,.31);break;
 case 'lock':for(let i=0;i<3;i++)ping(580,560,.121,.15,'sine',i*.16);break;
 case 'ouch':case 'crash':ping(164,29,.39,.25,'sawtooth');ping(90,32,.64,.24);break;
 case 'stage':ping(52,288,.75,.24,'triangle');break;
 case 'miss':ping(275,73,.23,.14);break;
 case 'parry':ping(99,36,.83,.54);[466,698,932,1396].forEach((v,i)=>ping(v,v*1.004,.68,.2,'sine',i*.046));break;
 case 'loss':ping(205,36,1.56,.22,'triangle');break;
 case 'win':ping(99,28,1.9,.43,'sawtooth');[293,349,440,523,587,880].forEach((v,i)=>ping(v,v,1.78,.19,'triangle',.19*i));break
 }
};
function fit(){
 if(saving)return;
 const k=min(1.75,devicePixelRatio,Math.sqrt(1780000/max(1,innerWidth*innerHeight)))*quality;
 const h=min(devicePixelRatio,2);
 disp.width=Math.round(innerWidth*h);disp.height=Math.round(innerHeight*h);
 resize(max(64,Math.round(innerWidth*k)),max(64,Math.round(innerHeight*k)));dirty=true
}
// One signed steering coordinate and one pulse flag per physics tick.
function encode(x,pulse){return Math.round(clip(x,-4.72,4.72)*1000+4720)*2+Number(pulse)}
function decode(i){return {x:floor(i/2)/1000-4.72,fire:(i&1)!==0}}
const duplicate=g=>typeof structuredClone==='function'?structuredClone(g):JSON.parse(JSON.stringify(g));
function director(seq){
 let frame=0,sim=fresh(1),index=new Map([[0,duplicate(sim)]]);
 return (at,quiet=false)=>{
  let n=clip(floor(at),0,seq.length);
  if(n<frame||n>frame+60){
   let key=floor(n/60)*60;
   while(!index.has(key))key-=60;
   sim=duplicate(index.get(key));frame=key
  }
  soundOff=quiet||n-frame>9;
  while(frame<n){
   advance(sim,decode(seq[frame++]),step);
   if(frame%60===0&&!index.has(frame))index.set(frame,duplicate(sim))
  }
  soundOff=false;return sim
 }
}
function demonstration(){
 soundOff=true;
 let seq=[],g=fresh(1);
 while(g.mode<3&&seq.length<4210){
  let x=g.bx+.5*sin(g.t*3),pulse=false;
  if(g.target!==null&&g.laser<.68){x=g.target;pulse=g.laser<.172&&g.cd===0}
  else if(g.items.some(o=>o.z<26&&o.z>1.55)){
   let j=g.items.find(o=>o.pickup&&!o.done&&o.z<26);
   if(j)x=j.x
  }
  const value=encode(x,pulse);seq.push(value);advance(g,decode(value),step)
 }
 soundOff=false;return seq
}
try{
 const meta=JSON.parse(localStorage.getItem(storeKey)||'{}');
 if(Array.isArray(meta.last)&&meta.last.length>0&&meta.last.length<4400&&meta.last.every(i=>Number.isInteger(i)&&i>=0&&i<=18880))lastTape=meta.last;
 best=Number(meta.top)||0
}catch{}
function setScreen(next){
 page=next;dirty=true;previous=0;fixed=0;keys.clear();hand=null;fire=false;
 const active=page==='run',replay=page==='watch',pause=page==='pause',title=page==='title',done=page==='results';
 $('tools').hidden=!replay;
 $('panel').hidden=active||replay;
 $('pause').hidden=!active;$('boost').hidden=!active;
 $('cam').hidden=!(active||replay);$('cam').textContent=cameras[view];
 $('again').hidden=!pause;$('watch').hidden=!(title||done);
 $('watch').textContent=title?'观看演示':'回放本局';
 $('last').hidden=!(title&&lastTape);
 $('home').hidden=!(pause||done);
 $('record').textContent=best?'个人最高分   '+best.toLocaleString('zh-CN'):'A / D  转向    ·    V  切换视角    ·    P  暂停';
 if(isTouch&&!best)$('record').textContent='按住路面左右滑动，点右下角冲刺';
 if(title||pause){
  $('kicker').textContent=pause?'RUN  /  PAUSED':'NIGHT RUN  /  2099';
  $('title').textContent=pause?'暂停追猎':'天刑追猎';
  $('desc').innerHTML=intro;
  $('launch').textContent=pause?'继续追猎  ❯':'开始追猎  ❯'
 }
 if(done){
  const won=liveRun.mode===3;
  $('kicker').textContent=won?'TARGET DOWN   /   CLEAR':'RUN ENDED   /   2099';
  $('title').textContent=won?'追猎成功':liveRun.end;
  let note=won?'用时 '+(65-liveRun.clock).toFixed(1)+' 秒　剩余装甲 '+liveRun.hp:'目标剩余 '+Math.ceil(liveRun.bossHP/maxHP*100)+'%　'+(liveRun.hp?'对准核心自动开火':'红线最后半秒冲刺反弹');
  $('desc').innerHTML='<b>'+liveRun.score.toLocaleString('zh-CN')+' 分</b>　'+note+'<br>最高连击 '+liveRun.best+'　完美反击 '+liveRun.parries+'　晶体 '+liveRun.tag;
  $('launch').textContent='再战一局  ❯'
 }
 music(active||replay&&playing)
}
function start(){
 liveRun=fresh(1);view=0;dest=0;tape=[];
 song.currentTime=0;setScreen('run');ping(300,900,.31,.12,'triangle')
}
function endRun(){
 best=max(best,liveRun.score);lastTape=tape;
 try{localStorage.setItem(storeKey,JSON.stringify({top:best,last:tape}))}catch{}
 setScreen('results')
}
function replay(seq,auto=false){
 preview=auto;prevPage=page;tape=seq;reader=director(tape);view=0;rate=1;playing=true;pos=0;
 $('seek').max=tape.length;$('seek').value=0;$('rate').textContent='1×';$('play').textContent='暂停';$('download').hidden=true;
 $('notice').hidden=true;setScreen('watch');song.currentTime=0;
 if(preview)notify('自动驾驶演示 · 按 V 换机位')
}
function stopRun(){if(page==='run'&&liveRun.mode===1)setScreen('pause')}
function toggleReplay(){
 if(playing)playing=false;
 else{if(pos>=tape.length)pos=0;playing=true}
 $('play').textContent=playing?'暂停':'播放';music(playing);dirty=true
}
$('launch').onclick=()=>page==='pause'?setScreen('run'):start();
$('watch').onclick=()=>page==='title'?replay(demonstration(),true):replay(lastTape);
$('again').onclick=start;$('last').onclick=()=>replay(lastTape);
$('pause').onclick=stopRun;
$('home').onclick=()=>{liveRun=fresh();setScreen('title')};
$('back').onclick=()=>{if(!saving)setScreen(prevPage)};
$('muter').onclick=()=>{
 muted=!muted;
 if(bus)bus.gain.value=muted?0:.8;
 $('muter').textContent=muted?'声音关':'声音开';$('muter').setAttribute('aria-pressed',!muted);
 music(page==='run'||page==='watch'&&playing)
};
$('muter').setAttribute('aria-pressed',true);
$('cam').onclick=()=>{
 view=(view+1)%3;$('cam').textContent=cameras[view];dirty=true
};
$('play').onclick=toggleReplay;
$('rate').onclick=()=>{rate=rate===1?.5:rate===.5?.25:1;$('rate').textContent=rate+'×'};
$('seek').oninput=e=>{
 if(saving)return;
 if(playing)toggleReplay();
 pos=+e.target.value;reader(pos,true);dirty=true
};
$('full').hidden=!document.fullscreenEnabled;
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{notify('当前窗口不支持全屏')}};
document.onfullscreenchange=()=>$('full').textContent=document.fullscreenElement?'退出':'全屏';
function dash(){
 if(page==='run'&&liveRun.mode===1&&liveRun.cd<=0)fire=true
}
$('boost').onpointerdown=e=>{e.preventDefault();dash()};
$('boost').onclick=e=>{if(!e.detail)dash()};
const surface=$('touch');
function move(e){dest=clip((e.clientX/innerWidth-.5)*11,-4.72,4.72)}
surface.onpointerdown=e=>{
 if(page!=='run'||hand!==null||e.button!==0)return;
 hand=e.pointerId;surface.setPointerCapture(hand);move(e)
};
surface.onpointermove=e=>{if(e.pointerId===hand)move(e)};
surface.onlostpointercapture=e=>{if(e.pointerId===hand)hand=null};
surface.oncontextmenu=e=>e.preventDefault();
window.onkeydown=e=>{
 const k=e.code;
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.target.tagName==='INPUT'&&k!=='KeyV'&&k!=='Escape')return;
 if(k==='Space'&&(page==='run'||page==='watch'))e.preventDefault();
 keys.add(k);if(e.repeat)return;
 if(k==='KeyV'&&(page==='watch'||page==='run'))$('cam').click();
 if(k==='KeyP'||k==='Escape'){
  if(page==='pause')setScreen('run');
  else if(page==='watch'&&!saving)k==='Escape'?setScreen(prevPage):toggleReplay();
  else stopRun()
 }
 if(k==='Space'){
  if(page==='run')dash();
  if(page==='watch'&&!saving)toggleReplay()
 }
 if(k==='Enter'&&e.target.tagName!=='BUTTON'&&!$('panel').hidden)$('launch').click()
};
window.onkeyup=e=>keys.delete(e.code);
window.addEventListener('blur',()=>{keys.clear();hand=null;stopRun()});
document.onvisibilitychange=()=>{
 if(document.hidden){
  stopRun();
  if(saving)cancelMovie();
  else if(page==='watch'&&playing)toggleReplay();
  music(false)
 }
 previous=0
};
function show(g){
 hud.clearRect(0,0,disp.width,disp.height);
 paint(g,page==='title'||page==='results'?0:view);
 if(page==='run'||page==='watch'){
  overlay(hud,g,disp.width,disp.height,!!saving);
  if(page==='watch'){
    hud.save();let px=disp.height*(saving?.019:.023);
    hud.font='bold '+px+'px "Microsoft YaHei"';
    hud.fillStyle='#a0fff5';hud.textAlign='center';hud.shadowColor='black';hud.shadowBlur=6;
    hud.fillText((preview?'自动驾驶演示':'天刑追猎 · 本局回放')+'   /   '+cameras[view],disp.width*.5,disp.height*(saving?.864:disp.width<disp.height*1.12?.216:.18),disp.width*.8);
    hud.restore()
  }
 }
 if(saving){
  const a=saving.ctx;
  a.drawImage(cvs,0,0);a.drawImage(disp,0,0)
 }
}
function drawWatch(quiet=false){
 let g=reader(pos,quiet);show(g);
 $('seek').value=floor(pos);
 $('reading').textContent=(pos/60).toFixed(1)+' / '+(tape.length/60).toFixed(1)+'s'
}
function simTick(){
 if(keys.has('KeyA')||keys.has('ArrowLeft'))dest-=step*10.9;
 if(keys.has('KeyD')||keys.has('ArrowRight'))dest+=step*10.9;
 dest=clip(dest,-4.72,4.72);
 let value=encode(dest,fire);fire=false;
 tape.push(value);advance(liveRun,decode(value),step);
 if(liveRun.mode>=3)endRun()
}
const canRecord=typeof MediaRecorder!=='undefined'&&typeof HTMLCanvasElement.prototype.captureStream==='function';
$('export').hidden=!canRecord;
function finishMovie(job,error=false){
 if(saving!==job)return;
 saving=null;
 for(let tr of job.stream.getTracks())tr.stop();
 if(job.dest&&speaker)try{speaker.disconnect(job.dest)}catch{}
 document.body.classList.remove('saving');
 for(let b of buttons)$(b).disabled=false;
 $('export').textContent='导出竖屏';playing=false;music(false);$('play').textContent='播放';
 pos=job.before;rate=job.oldRate;fit();
 if(error||job.cancelled||!job.data.length){notify(job.cancelled?'已取消导出':'当前浏览器未能导出，可用桌面版 Chrome 或 Edge');return}
 let mp4=job.writer.mimeType.includes('mp4');
 let url=URL.createObjectURL(new Blob(job.data,{type:mp4?'video/mp4':'video/webm'}));
 let dl=$('download');if(dl.href.startsWith('blob:'))URL.revokeObjectURL(dl.href);
 dl.href=url;dl.download='天刑追猎-'+(preview?'演示':'我的战斗')+'-'+Date.now()+(mp4?'.mp4':'.webm');
 dl.hidden=false;dl.click();notify('竖屏视频已生成，可点击“保存”重新下载')
}
function cancelMovie(){
 if(!saving)return;
 saving.cancelled=true;
 if(saving.writer?.state==='recording')saving.writer.stop();else finishMovie(saving)
}
function exportMovie(){
 if(saving){cancelMovie();return}
 let job;
 try{
  audioStart();
  const out=document.createElement('canvas');out.width=720;out.height=1280;
  const stream=out.captureStream(30);
  job={stream,before:pos,oldRate:rate,ctx:out.getContext('2d',{alpha:false}),data:[],cancelled:false};
  saving=job;
  if(speaker&&!muted){
   job.dest=audio.createMediaStreamDestination();speaker.connect(job.dest);
   stream.addTrack(job.dest.stream.getAudioTracks()[0])
  }
  const audioTrack=stream.getAudioTracks().length>0;
  const types=[audioTrack?'video/mp4;codecs=avc1.42E01F,mp4a.40.2':'video/mp4;codecs=avc1.42E01F','video/webm;codecs=vp8,opus','video/webm;codecs=vp9,opus','video/webm','video/mp4'];
  for(let mimeType of types){
   if(!MediaRecorder.isTypeSupported(mimeType))continue;
   try{job.writer=new MediaRecorder(stream,{mimeType,videoBitsPerSecond:8800000,audioBitsPerSecond:160000});break}catch{}
  }
  if(!job.writer)throw Error('encoder');
  job.writer.ondataavailable=e=>{if(e.data.size>0)job.data.push(e.data)};
  job.writer.onstop=()=>finishMovie(job);
  job.writer.onerror=()=>finishMovie(job,true);
  document.body.classList.add('saving');
  for(let b of buttons)$(b).disabled=true;
  $('download').hidden=true;$('export').textContent='取消导出';
  resize(720,1280);disp.width=720;disp.height=1280;
  pos=0;rate=1;playing=true;drawWatch(true);
  song.currentTime=0;music(true);previous=0;job.writer.start(1000);job.start=performance.now();
 }catch{
  if(job)finishMovie(job,true);else notify('当前浏览器不支持视频导出')
 }
}
$('export').onclick=exportMovie;
function loop(stamp){
 requestAnimationFrame(loop);
 let dt=previous?clip((stamp-previous)*.001,0,.15):0;previous=stamp;
 if(document.hidden||(!dirty&&(page==='pause'||page==='results'||(page==='watch'&&!playing))))return;
 dirty=false;
 if(page==='watch'){
  if(saving){
   pos=clip((stamp-saving.start)*.06,0,tape.length);
   $('export').textContent='取消 '+floor(100*pos/tape.length)+'%';
  }else if(playing)pos=min(tape.length,pos+dt*60*rate);
  drawWatch();
  if(pos>=tape.length&&playing){
   playing=false;music(false);$('play').textContent='重播';
   if(saving?.writer.state==='recording')saving.writer.stop()
  }
  return
 }
 if(page==='title')advance(liveRun,{x:0,fire:false},dt*.68);
 if(page==='run'){
  if(dt>.037)slow++;else slow=max(0,slow-.6);
  if(slow>18&&quality>.57){quality*=.8;fit();slow=0}
  fixed+=dt;
  while(fixed>=step&&page==='run'){fixed-=step;simTick()}
  $('boost').disabled=liveRun.cd>0||liveRun.mode!==1;
  $('boost').textContent=liveRun.cd>0?liveRun.cd.toFixed(1)+' s':'冲刺 ❯❯'
 }
 show(liveRun)
}
let fitId;
window.onresize=()=>{clearTimeout(fitId);fitId=setTimeout(fit,95)};
cvs.addEventListener('webglcontextlost',e=>{e.preventDefault();stopRun();notify('画面暂时中断，正在恢复')});
cvs.addEventListener('webglcontextrestored',()=>location.reload());
setScreen('title');fit();requestAnimationFrame(loop);
//NEXT
