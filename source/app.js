const disp=$('display'),hud=disp.getContext('2d'),song=$('music'),keys=new Set();
let cvs=$('city'),render,quality=1,slow=0,dirty=true,previous=0,fixed=0;
let bus=null,audio=null,speaker=null,soundOff=false,muted=!!read('mute'),low=!!read('low');
let chosenMode=0,seed=freshId(),gameplay='series',invitation=null,duel=null,sharedSeed=null,levelData=null;
let page='home',view=0,liveRun=fresh(config(58191,0),true),countdown=0,restore=null;
let hand=null,dest=0,fire=false,ult=false,tape=null,lastTape=read('replay'),result=null;
let returnWatch=null,watchTape=null,reader=null,playing=false,preview=false,pos=0,rate=1,saving=null;
let saves=[0,1,2].map(m=>{let s=read('m'+m);return s&&checkRun(s.run)&&s.run.mode===m?s:null});
let medals=read('garage',{}),records=read('high',{}),duels=read('duels',{}),lastStage=read('recent',null);
if(!goodTape(lastTape))lastTape=null;
let toastId;
const cameras=['追车视角','驾驶视角','导演视角'],chapters=['雨城突围','失控回廊','日蚀终局'];
const extraM=['每站存档 · 击破三大首领','五格装甲 · 一命到底 · 过站不自动修复','穿过十二站后继续挑战 · 一命到底'];
const smallMode=()=>handDevice||innerWidth<700;
const icon=s=>'<svg aria-hidden="true"><use href="#'+s+'"/></svg>';
const act=(id,label,kind='')=>'<button id="'+id+'" class="'+kind+'">'+label+'</button>';
const topAction=(id,label)=>act(id,label,'primary');
const actions=(...html)=>'<div class="actions">'+html.join('')+'</div>';
const lineup=(...html)=>'<div class="lineup">'+html.join('')+'</div>';
const hints=s=>'<p class="hint">'+s+'</p>';
const paragraph=s=>'<p>'+s+'</p>';
const stats=a=>'<div class="result">'+a.map(([s,k])=>'<div><b>'+s+'</b><small>'+k+'</small></div>').join('')+'</div>';
const rowStat=(k,v)=>'<div class="kv"><span>'+k+'</span><b>'+v+'</b></div>';
const tagGear=c=>'<div class="tags">'+c.gear.map(k=>'<span>'+mods[k][0]+'</span>').join('')+'</div>';
const chapter=c=>c.level>=12?'无尽扇区 '+to2(c.level-11):'第'+'一二三'[floor(c.level/4)]+'章 · '+chapters[floor(c.level/4)];
const modeTag=c=>modes[c.mode]+' / '+code(c);
const medalsText=n=>'★'.repeat(n)+'☆'.repeat(3-n);
const ss=n=>Number(n).toFixed(2)+' s';
const si=n=>to2(n+1);
const selectBtn=(id,fn)=>{if($(id))$(id).onclick=fn};
const onEnter=(id,fn)=>$(id).onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();fn()}};
function road(c,passed=false){
 if(c.level>=12)return '';
 return '<div class="rail" aria-label="第'+(c.level+1)+'站">'+Array.from({length:12},(_,i)=>'<i class="'+(i<c.level||i===c.level&&passed?'done':i===c.level?'active':'')+'"></i>').join('')+'</div>'
}
function notify(s,ms=2150){
 clearTimeout(toastId);$('notice').hidden=false;$('notice').textContent=s;
 toastId=setTimeout(()=>$('notice').hidden=true,ms)
}
function popup(kicker,title,body,closer,type=''){
 const p=$('panel');restore=closer||null;
 p.dataset.type=type;p.innerHTML='<div class="heading"><div><div class="kicker">'+kicker+'</div><h2 id="headline">'+title+'</h2></div>'+
  (closer?'<button class="icon" id="close" aria-label="返回">'+icon('xicon')+'</button>':'')+'</div>'+body;
 $('veil').hidden=false;$('topline').hidden=true;
 p.scrollTop=0;p.focus({preventScroll:true});selectBtn('close',closer)
}
function closePanel(){
 restore=null;$('veil').hidden=true;$('topline').hidden=false;$('panel').innerHTML=''
}
function scene(name){
 page=name;closePanel();keys.clear();hand=null;dirty=true;fixed=0;previous=0;
 const run=name==='run',watch=name==='watch',home=name==='home';
 $('home').hidden=!home;$('brand').hidden=!home;$('drive').hidden=!run;$('pad').hidden=!run;
 $('cam').hidden=!run&&!watch;$('pause').hidden=!run;$('opts').hidden=!home;
 $('topline').classList.toggle('inplay',!home);
 $('watch').hidden=!watch;$('count').hidden=true;
 if(!run&&!watch)music(false)
}
function loadSlot(m=chosenMode){
 const s=saves[m];
 return s&&(!sharedSeed||m!==sharedSeed.mode||s.run.id===sharedSeed.id)?s:null
}
function keep(c,pending=false){
 const s={run:duplicate(c),pending};saves[c.mode]=s;
 if(!write('m'+c.mode,s))notify('此浏览器暂时无法保存进度，请保持页面打开',3200)
}
function forget(m){saves[m]=null;write('m'+m,null)}
function menuConfig(){
 return invitation?.start||loadSlot()?.run||config(sharedSeed&&chosenMode===sharedSeed.mode?sharedSeed.id:seed,chosenMode)
}
function updateHome(){
 let c=menuConfig(),slot=loadSlot(),d=invitation;
 $('normalMenu').hidden=!!d;$('duelMenu').hidden=!d;
 $('select').textContent=d?'普通远征':sharedSeed?'退出同码':'挑战码';
 $('sub').textContent=d?'单站对决 · 追上好友的影车':'三章 · 十二站 · 一场雨夜追击';
 $('launch').textContent=d?'挑战好友':slot?slot.pending?'选择改装':'继续'+modes[c.mode]:sharedSeed?'同码出发':'开始'+modes[chosenMode];
 $('invite').innerHTML=icon('shareicon')+(d?'转发':'邀好友');
 if(d){
  $('duelMenu').innerHTML='<b>第 '+si(c.level)+' 站 · '+words[c.kind][0]+'</b>好友 '+points(d.score)+' 分　'+ss(d.frames/60)+'　'+code(c)
 }else{
  for(const el of document.querySelectorAll('[data-m]'))el.setAttribute('aria-pressed',String(+el.dataset.m===chosenMode));
  $('rule').textContent=slot?'第 '+si(c.level)+' 站 · '+words[c.kind][0]+'　'+points(c.score)+' 分':sharedSeed?code(c)+'　同一路线起点 · 各自选择改装':extraM[chosenMode]
 }
}
function home(){
 scene('home');duel=null;gameplay='series';view=0;
 liveRun=fresh(config(58191,0),true);
 if(invitation)liveRun.scene=words[invitation.start.kind][4];
 updateHome()
}
function readLink(){
 let params=new URLSearchParams(location.hash.slice(1));
 let v=params.get('v'),cc=params.get('c');
 invitation=v?unpackTicket(v):null;
 sharedSeed=!invitation&&cc?parseCode(cc):null;
 chosenMode=invitation?.start.mode??sharedSeed?.mode??chosenMode;
 if((v&&!invitation)||(cc&&!sharedSeed&&!invitation))notify('挑战链接不完整，已切换到普通入口',3600)
}
function clearLink(){
 sharedSeed=null;invitation=null;
 try{history.replaceState(null,'',location.href.split('#')[0])}catch{}
}
function launch(){
 audioStart();
 if(invitation){brief(invitation.start,'friend',home,invitation);return}
 const slot=loadSlot(),c=menuConfig();
 if(slot?.pending){pickParts(c,home);return}
 if(!slot&&saves[chosenMode]){
  replaceRun(c,home);return
 }
 brief(c,'series',home)
}
function replaceRun(c,back){
 const other=saves[c.mode];
 if(!other){brief(c,'series',back);return}
 popup('新路线  /  '+code(c),'切换这份存档？',
  paragraph('你在'+modes[c.mode]+'模式已有一份存档，进度是第 '+si(other.run.level)+' 站「'+words[other.run.kind][0]+'」。开始新路线会替换这份进度。')+
  hints('个人最高分、已解锁的练习关和其他模式的进度都会保留。')+
  actions(act('cancel','保留存档'),topAction('yes','开始新路线')),back);
 selectBtn('cancel',back);selectBtn('yes',()=>brief(c,'series',back))
}
function brief(c,kind='series',back=home,friend=null){
 const first=c.level===0,duelling=kind==='friend',practise=kind==='practice';
 const hint=smallMode()?'手指左右滑动控制方向。':'按 A / D 或左右方向键移动，也可移动鼠标。';
 const tutorial=first?'<div class="ins"><div><b>移动</b><span>'+hint+'对准目标后会自动开火。</span></div>'+
 '<div><b>冲刺</b><span>躲开红线，或在提示 <em>现在反击</em> 时'+(smallMode()?'点反击':'按空格')+'反弹激光。</span></div>'+
 '<div><b>超载</b><span>捡青色晶体充能。满格后'+(smallMode()?'点超载':'按 X')+'清障，短时提高火力。</span></div></div>':'';
 const extra=duelling?paragraph('<span class="pink">好友影车</span>　'+points(friend.score)+' 分 · '+ss(friend.frames/60))+hints('相同装备、装甲与初始能量。先比分数，同分看用时。影车只展示路线，不参与碰撞。'):practise?hints('单站练习从首次解锁时的配置开始，不会改变远征存档。'):first?hints(extraM[c.mode]):'';
 popup((duelling?'好友挑战':practise?'单站练习':chapter(c))+'　/　'+code(c),
  si(c.level)+'　'+words[c.kind][0],
  road(c)+paragraph('<em>'+words[c.kind][1]+'</em>　'+(first?'清空五波无人机，打开通往内城的道路。':words[c.kind][2]))+extra+tutorial+
  (first?'':rowStat('装甲　'+c.hp+' / '+capacity(c),'超载　'+c.charges+'%')+(c.gear.length?'<h3>已装备</h3>'+tagGear(c):''))+
  actions(topAction('go',first?'驶入雨城':'进入战斗'))+(first&&c.mode===0&&kind==='series'?lineup(act('preview','先看驾驶演示','plain')):''),back,duelling?'duel':'');
 selectBtn('go',()=>begin(c,kind,friend));
 selectBtn('preview',()=>watchRun(demoTape(c),true,()=>brief(c,kind,back,friend)))
}
function begin(c,kind='series',friend=null){
 audioStart();gameplay=kind;duel=friend;
 levelData=duplicate(c);liveRun=fresh(levelData);
 if(kind==='series'){
  if(c.mode===0)keep(c);else forget(c.mode);
  if(!medals[c.kind]){
   medals[c.kind]={start:duplicate(c),stars:0};write('garage',medals)
  }
 }
 view=0;dest=0;fire=false;ult=false;tape=newTape(levelData);result=null;
 scene('run');ready(.88);music(true)
}
function ready(seconds){
 countdown=seconds;previous=0;fixed=0;keys.clear();hand=null;
 $('count').textContent='准备';$('count').hidden=false
}
function pickParts(c,back=home,selection=null,direction=null){
 const pool=draft(c),routes=exits(c),multiple=routes.length>1;
 let perk=selection,path=direction||routes[0];
 const cNext=si(c.level+1);
 const choices=pool.map(k=>{
  const [name,hint,,mark]=mods[k]||singleUse[k];
  return '<button class="pick" data-perk="'+k+'" aria-pressed="false"><span class="glyph">'+mark+'</span><span><b>'+name+'</b><small>'+hint+'</small></span></button>'
 }).join('');
 const paths=routes.map(k=>'<button class="pick" data-path="'+k+'"><span><b>'+words[k][0]+'</b><small>'+words[k][1]+'</small></span></button>').join('');
 popup('第 '+cNext+' 站　/　'+modeTag(c),'选择一项改装',road(c,true)+
 '<div class="choices">'+choices+'</div>'+(multiple?'<h3>选择下一条路线</h3><div class="choices path">'+paths+'</div>':'<h3>下一站　'+words[path][0]+'</h3>')+
 '<p id="description" class="hint"></p><div id="forecast" class="kicker"></div>'+
 actions(topAction('proceed','选好改装再出发'))+lineup(act('check','查看车库','plain'),act('later','保存并返回','plain')),back);
 function sync(){
  document.querySelectorAll('[data-perk]').forEach(e=>e.setAttribute('aria-pressed',String(e.dataset.perk===perk)));
  document.querySelectorAll('[data-path]').forEach(e=>e.setAttribute('aria-pressed',String(e.dataset.path===path)));
  $('description').textContent=words[path][2];
  let plan=onward(c,perk,path);
  $('forecast').textContent='出发装甲 '+plan.hp+' / '+capacity(plan)+'　超载 '+plan.charges+'%';
  $('proceed').disabled=!perk;$('proceed').textContent=perk?'前往'+words[path][0]:'选好改装再出发'
 }
 document.querySelectorAll('[data-perk]').forEach(e=>e.onclick=()=>{perk=e.dataset.perk;sound('cell');sync()});
 document.querySelectorAll('[data-path]').forEach(e=>e.onclick=()=>{path=e.dataset.path;sound('swap');sync()});
 sync();
 selectBtn('proceed',()=>{if(perk)begin(onward(c,perk,path))});
 selectBtn('later',home);
 selectBtn('check',()=>garage(c,()=>pickParts(c,back,perk,path)))
}
function garage(c,back){
 let info=c.gear.map(k=>'<div class="kv"><b>'+mods[k][0]+'</b><span>'+mods[k][1]+'</span></div>').join('');
 popup('车库  /  '+modeTag(c),'本轮改装',stats([[c.hp+'/'+capacity(c),'装甲'],[c.charges+'%','超载'],[c.gear.length,'已装备']])+(info||hints('通过第一站后，可以从三项改装中选择一项。'))+
  hints('改装在本轮所有后续关卡生效。')+actions(topAction('return','返回')),back);selectBtn('return',back)
}
function levelFinished(){
 const g=liveRun,c=g.c,win=g.mode===3,series=gameplay==='series',finale=win&&c.mode!==2&&c.level===11;
 let best=false,stat=win?summarize(g):null;
 tape.series=series;lastTape=tape;
 write('replay',lastTape);
 let personal=0;
 if(series){
  if(win){
   let award=stat.details[stat.details.length-1];
   let record=medals[c.kind]||{start:c,stars:0};
   record.stars=max(award.stars,record.stars);record.fast=min(award.seconds,record.fast||Infinity);
   record.best=max(g.score,record.best||0);
   medals[c.kind]=record;write('garage',medals);
   if(!finale)keep(stat,true);else forget(c.mode)
  }else if(c.mode===0)keep(c);else forget(c.mode);
  let total=win?stat.score:c.score+g.score;
  const bestRun=records[c.mode];
  if(!bestRun||total>bestRun.score){
   records[c.mode]={score:total,id:c.id,level:c.level+1,stars:win?stat.stars:c.stars,victory:finale,time:c.elapsed+g.elapsed};
   write('high',records);best=!!bestRun
  }
  const most=code(c);
  if(!duels[most]||duels[most].score<total){
   delete duels[most];duels[most]={score:total,stage:c.level+1};
   if(Object.keys(duels).length>80)delete duels[Object.keys(duels)[0]];
   write('duels',duels)
  }
  lastStage={run:stat||c,won:win,finale,points:total};write('recent',lastStage);
  personal=duels[most].score
 }else if(win&&gameplay==='practice'){
  let m=medals[c.kind];if(m){m.practice=max(m.practice||0,g.score);write('garage',medals)}
 }
 result={g,c,win,series,finale,stat,best,personal,t:tape,ghost:duel,type:gameplay};
 scene('result');showResult()
}
function showResult(){
 const {g,c,win,series,finale,stat,best,personal,t,ghost,type}=result;
 const award=stat?.details[stat.details.length-1];
 const lead=ghost&&(g.score>ghost.score||g.score===ghost.score&&t.frames<ghost.frames);
 const tie=ghost&&g.score===ghost.score&&t.frames===ghost.frames;
 let title=!win?g.end:ghost?tie?'势均力敌':lead?'超越好友':'好友领先':!series?'练习完成':finale?'黑日已坠落':c.level===11?'进入无尽扇区':c.level%4===3&&c.level<11?'章节突破':'通过 '+words[c.kind][0];
 let caption=!series?(ghost?'好友对决':'单站练习')+'　/　'+words[c.kind][0]:finale?'十二站全通　/　'+code(c):si(c.level)+'　/　'+modeTag(c);
 let retry=!series||c.mode===0;
 let details='';
 if(win){
  details='<div class="kv"><b class="gold">'+medalsText(award.stars)+'</b><span>过关 · '+(g.loss?'受伤 '+g.loss+' 次':'无伤')+' · '+(g.clock>g.maxTime*.28?'极速':'未达极速')+'</span></div>'
 }else{
  const tip=g.kind==='race'?'每次拾取加速带还能缩短冲刺冷却，开局就能冲刺。':g.kind==='rush'?'拿青色电池重置冷却，等红墙快撞到车头再冲刺。':g.lastHurt==='激光命中'?'红线锁定后可以横移。想反击就留在红线上，等冲刺按钮变白。':g.lastHurt==='撞上路障'?'看底部三条车道提示，移到青色一侧。来不及时，冲刺也能撞碎路障。':words[g.kind][2];
  details=paragraph(tip)
 }
 if(ghost)details+=rowStat('好友成绩',points(ghost.score)+' 分 · '+ss(ghost.frames/60));
 if(series){
  details+=rowStat(best?'刷新本机最高分':'本轮积分',points(c.score+g.score));
  if(finale)details+=paragraph('<em>天刑信号消失。雨城第一次看见日出。</em>')+stats([[stat.stars+'/36','星章'],[stat.parries,'完美反击'],[timeFmt(stat.elapsed),'战斗用时']]);
  else if(!win)details+=hints(retry?'可从本站起点重试，装备和入场状态保持不变。':'本轮结束。个人纪录和已解锁的练习关已保留。');
  else details+=hints('下一站已解锁。'+(savedOK?'进度已保存在这个浏览器。':'请保持页面打开，当前无法存档。'))
 }
 const primary=win&&series&&!finale?'选择改装 · 下一站':finale?'远征战报':retry?win?'再跑一次':'重试本站':'开始新一轮';
 popup(caption,title,(series?road(c,win):'')+
  stats([[points(g.score),'本站积分'],[ss(g.elapsed),'本站用时'],[g.parries,'完美反击']])+details+
  actions(topAction('continue',primary))+
  lineup(act('replay','看回放'),act('battle',win?'挑战我这关':'分享挑战'),act('scorecard','战绩卡'))+
  lineup(act('end','返回首页','plain')),home,win?ghost?'duel':'win':'lose');
 selectBtn('continue',()=>{
  if(finale&&series){report(stat,showResult);return}
  if(win&&series){pickParts(stat,showResult);return}
  if(retry){begin(c,type,ghost);return}
  if(!sharedSeed)seed=freshId();
  brief(config(sharedSeed?.id??seed,c.mode),'series',home)
 });
 selectBtn('replay',()=>watchRun(t,false,showResult));
 selectBtn('battle',()=>share(win?ghostUrl(t):challengeUrl(c),c,showResult,win?t:null));
 selectBtn('scorecard',()=>scoreCard(c,t,showResult,series));
 selectBtn('end',home)
}
function report(c,back){
 const scorelist=c.details.slice(0,12).map((d,i)=>rowStat(si(i)+'　'+words[c.history[i]][0],'<span class="gold">'+medalsText(d.stars)+'</span>　'+points(d.score))).join('');
 popup('远征战报  /  '+code(c),points(c.score)+' 分',stats([[c.stars+'/36','星章'],[timeFmt(c.elapsed),'战斗用时'],[c.streak,'最高连击']])+scorelist+
  actions(topAction('again','邀请好友同码挑战'))+lineup(act('end','返回首页','plain')),back);
 selectBtn('again',()=>share(challengeUrl(c),c,()=>report(c,back)));selectBtn('end',home)
}
function help(back=home){
 let hand=smallMode();
 popup('驾驶手册  /  2099','怎么玩',
 '<div class="ins">'+[
 ['移动',hand?'在路面左右滑动。点一下要去的车道也能换道。':'移动鼠标，或用 A / D、左右方向键控制车辆。'],
 ['开火','让车对准发亮的核心自动开火。蓝色护盾会挡住子弹。'],
 ['冲刺','红线锁定后横移躲开，或留在线上，等提示变青时'+(hand?'点冲刺':'按空格')+'反弹。冲刺还可撞碎路障。'],
 ['超载','捡青色晶体充能、缩短冲刺冷却。满格'+(hand?'点超载':'按 X 或 Shift')+'提高火力，清掉附近路障。'],
 ['路线','每过一站，三选一改装。三处分岔决定先后顺序，十二站都要打。'],
 ['星章','过关、无伤、结束时剩余时间超过 28%，各得一星。'],
 ['好友','同码可从同一起点远征。过关后点「挑战我这关」，好友能对战你的影车。']
 ].map(([k,v])=>'<div><b>'+k+'</b><span>'+v+'</span></div>').join('')+'</div>'+
 hints(hand?'点右上角暂停可查看本站目标和装备。':'按 P 或 Esc 暂停，V 切换视角。')+
 actions(topAction('trial','看驾驶演示'),act('dismiss','返回')),back);
 selectBtn('dismiss',back);selectBtn('trial',()=>watchRun(demoTape(menuConfig()),true,()=>help(back)))
}
function scores(){
 let c=menuConfig(),r=records[chosenMode],last=lastTape,rec=lastStage;
 const count=kinds.filter(k=>medals[k]?.start).length;
 const stars=kinds.reduce((s,k)=>s+(medals[k]?.stars||0),0);
 let resultInfo=last?'<h3>最近一战　'+words[last.start.kind][0]+'</h3>'+hints(points(last.score)+' 分　'+ss(last.frames/60)+'　'+code(last.start))+
 lineup(act('replay','看回放'),last.won?act('fight','挑战我这关'):act('demo','驾驶演示'),act('scorecard','战绩卡')):'';
 let unlocked=kinds.filter(k=>checkRun(medals[k]?.start)).sort((a,b)=>medals[a].start.level-medals[b].start.level);
 let gallery=unlocked.map(k=>'<button class="pick" data-train="'+k+'"><span><b>'+words[k][0]+'</b><small>'+medalsText(medals[k].stars)+'　'+words[k][3]+'</small></span></button>').join('');
 popup('本机战绩  /  '+modes[chosenMode],'车手档案',stats([[points(r?.score||0),'模式最高分'],[count+'/12','已解锁'],[stars+'/36','最佳星章']])+
 (r?rowStat('最高分路线',code({mode:c.mode,id:r.id})+' · '+(r.victory?'通关':'第 '+si(r.level-1)+' 站')):'')+
 (duels[code(c)]?rowStat(code(c)+' 最佳',points(duels[code(c)].score)):'')+
 resultInfo+(rec?.finale?lineup(act('all','查看全程战报')):'')+
 (!count&&!last?hints('开始远征后，每个到达过的站点都会解锁单站练习。')+actions(topAction('demo','看驾驶演示')):'')+
 (count?'<h3>单站练习</h3><div class="choices path">'+gallery+'</div>':'')+
 hints(savedOK?'进度与回放只保存在本机的当前浏览器。':'当前浏览器无法存档，关闭页面后进度可能丢失。')+
 lineup(act('prev','返回首页','plain')),home);
 selectBtn('prev',home);
 selectBtn('replay',()=>watchRun(last,false,scores));
 selectBtn('fight',()=>share(ghostUrl(last),last.start,scores,last));
 selectBtn('scorecard',()=>scoreCard(last.start,last,scores,last.series!==false));
 selectBtn('all',()=>report(rec.run,scores));
 selectBtn('demo',()=>watchRun(demoTape(c),true,scores));
 for(let btn of document.querySelectorAll('[data-train]'))btn.onclick=()=>{
  let m=medals[btn.dataset.train];let x={...m.start,score:0,elapsed:0,history:[],details:[],streak:0,stars:0,parries:0,kills:0};
  brief(x,'practice',scores)
 }
}
function codes(){
 let c=menuConfig();
 popup('同码挑战  /  '+modes[c.mode],'挑战码',
  rowStat('当前路线',code(c))+hints('和朋友使用同一个码，迎战相同的敌人和路障。路线与装备由你自己选。')+
  '<div class="lineup"><input id="challenge" type="text" maxlength="8" inputmode="text" autocapitalize="characters" spellcheck="false" placeholder="例如 N-20990" aria-label="输入挑战码">'+topAction('join','加入')+'</div>'+
  '<h3>今日路线</h3>'+rowStat('每日更新 · 北京时间',code(config(dayId(),c.mode)))+
  lineup(act('today','挑战今日路线'),act('random','随机新路线'))+
  actions(topAction('same','邀请好友同码出发'))+
  hints('N 远征　X 极限　E 无尽。仅输入五位数字时沿用当前模式。'),home);
 const accept=run=>{
  if(!run){notify('请输入五位数字，如 N-20990');return}
  clearLink();sharedSeed=run;chosenMode=run.mode;updateHome();launch()
 };
 selectBtn('join',()=>accept(parseCode($('challenge').value,c.mode)));onEnter('challenge',()=>$('join').click());
 selectBtn('today',()=>accept(config(dayId(),c.mode)));
 selectBtn('random',()=>{
  const run=config(freshId(),c.mode);
  if(saves[c.mode])replaceRun(run,codes);else accept(run)
 });
 selectBtn('same',()=>share(challengeUrl(c),c,codes))
}
async function copyUrl(url){
 try{await navigator.clipboard.writeText(url);notify('链接已复制，可以发给朋友了');return true}
 catch{
  let ok=false;
  if($('shareurl')){
   $('shareurl').focus();$('shareurl').select();$('shareurl').setSelectionRange(0,url.length);
   try{ok=document.execCommand('copy')}catch{}
  }
  notify(ok?'链接已复制，可以发给朋友了':'请长按链接复制');return ok
 }
}
function share(url,c,back=home,t=null){
 const ghost=!!t,description=ghost?words[c.kind][0]+'　'+points(t.score)+' 分 · '+ss(t.frames/60):'同码远征　'+code(c);
 const personal=duels[code(c)];
 const txt=ghost?'这是我在「'+words[c.kind][0]+'」跑出的 '+points(t.score)+' 分，来追我的影车！':'一起玩天刑追猎，挑战码 '+code(c)+(personal?'，我的最高分 '+points(personal.score)+'！':'。');
 popup(ghost?'单站对决  /  '+code(c):'天刑追猎  /  '+modes[c.mode],ghost?'挑战这条轨迹':'邀请好友',
 paragraph('<em>'+description+'</em>')+hints(ghost?'对方打开链接后，会从本站出发，看见你的粉色影车。链接含轨迹，请完整转发。':'朋友点开链接，从第一站开始。相同挑战码随时可以再玩。')+
 '<input readonly id="shareurl" aria-label="分享链接">'+actions(topAction('copy','复制链接'),navigator.share?act('native','系统分享'):'')+
 (ghost?lineup(act('seedOnly','改发同码短链接'),act('viewCard','战绩卡')):lineup(act('base','只发游戏首页'),act('qr','扫码邀请'))),back,ghost?'duel':'');
 $('shareurl').value=url;
 $('shareurl').onclick=e=>e.currentTarget.select();
 const bind=()=>selectBtn('native',async()=>{try{await navigator.share({title:'天刑追猎 · 霓虹远征',text:url===rootURL+'/'?'点开一起玩天刑追猎！':txt,url})}catch(e){if(e.name!=='AbortError')copyUrl(url)}});
 bind();selectBtn('copy',()=>copyUrl(url));selectBtn('seedOnly',()=>share(challengeUrl(c),c,back));
 selectBtn('base',()=>{url=rootURL+'/';$('shareurl').value=url;copyUrl(url)});
 selectBtn('qr',()=>scoreCard(c,null,()=>share(challengeUrl(c),c,back),false));
 selectBtn('viewCard',()=>scoreCard(c,t,()=>share(url,c,back,t),t.series!==false))
}
const qrTiles=__TILES__;
function drawQR(ctx,c,x,y,sz){
 const chars=code(c).replace('-','');
 const source=Array.from(atob(qrTiles[0]),s=>s.charCodeAt(0));
 for(let i=0;i<6;i++){
  const key=i===0?short.indexOf(chars[i]):Number(chars[i]),tile=qrTiles[i+1][key];
  if(!tile)continue;
  const bit=atob(tile);
  for(let j=0;j<bit.length;j++)source[j]^=bit.charCodeAt(j)
 }
 ctx.fillStyle='#fff';ctx.fillRect(x,y,41*sz,41*sz);ctx.fillStyle='#05081c';
 for(let i=0;i<1089;i++)if((source[i>>3]>>(7-(i%8)))&1)ctx.fillRect(x+(4+i%33)*sz,y+(4+floor(i/33))*sz,sz,sz)
}
async function cardPNG(c,t,series){
 const a=document.createElement('canvas');a.width=900;a.height=1380;
 let ctx=a.getContext('2d');ctx.fillStyle='#050820';ctx.fillRect(0,0,900,1380);
 const art=new Image();art.src='__ART__';
 try{if(!localCopy||art.src.startsWith('data:')){await art.decode();ctx.drawImage(art,0,-160,900,1600)}}catch{}
 let grad=ctx.createLinearGradient(0,0,0,1380);
 [[0,'#02051cf5'],[.24,'#02031a53'],[.46,'#060a2300'],[.7,'#05051bf1'],[1,'#05051b']].forEach(v=>grad.addColorStop(...v));
 ctx.fillStyle=grad;ctx.fillRect(0,0,900,1380);
 const type=(s,x,y,z,col='#f6f8ff',align='left',mono=false)=>{
  ctx.font='900 '+z+'px '+(mono?'Consolas, monospace':face);ctx.textAlign=align;ctx.fillStyle=col;ctx.fillText(s,x,y,798)
 };
 type('NIGHT RUN    /    2099',450,82,32,'#61fff2','center',true);
 ctx.save();ctx.transform(1,0,-.17,1,37,0);
 type('天刑追猎',456,220,132,'#ff276b','center');type('天刑追猎',444,211,132,'#35e7ff','center');type('天刑追猎',450,215,132,'#ffffff','center');
 ctx.restore();
 type('霓 虹 远 征',450,290,41,'#fff','center');
 if(t){
  type((series?modes[c.mode]:'单站挑战')+'　/　第 '+si(c.level)+' 站 · '+words[c.kind][0],61,812,36,'#7dfff5');
  type(points(t.score),54,936,114,'white','left',true);
  type(t.won?'本站完成':'本站挑战',844,890,35,'#ff86a8','right');
  type(ss(t.frames/60),844,945,42,'#fff','right',true)
 }else{
  type('三章　十二站　三场首领战',58,830,43,'#9dfff4');
  type('今晚，谁能冲出雨城？',54,940,73)
 }
 ctx.fillStyle='#66ffef';ctx.fillRect(59,994,782,3);
 drawQR(ctx,c,554,1038,7);
 type('扫码加入同码挑战',58,1105,39);
 type(code(c),54,1208,81,'#63fff2','left',true);
 type('从第一站出发，一起比分数',59,1291,31,'#c4d5eb');
 return a.toDataURL('image/png')
}
async function scoreCard(c,t,back,series){
 popup('同码邀请　/　'+code(c),t?'战绩卡':'同码挑战卡','<img id="card" alt="天刑追猎同码挑战卡">'+
 hints('长按图片可保存或转发。扫码从第一站开始，单关影车请另发挑战链接。')+
 actions(topAction('cardshare','保存图片'),act('urlonly','复制链接')),back);
 const img=$('card');
 $('cardshare').disabled=true;
 const src=await cardPNG(c,t,series);
 if(img!==$('card'))return;
 img.src=src;
 let file;
 try{
  const arr=Uint8Array.from(atob(src.split(',')[1]),s=>s.charCodeAt(0));
  file=new File([arr],'天刑追猎-'+code(c)+'.png',{type:'image/png'})
 }catch{}
 let native=file&&navigator.canShare?.({files:[file]});
 $('cardshare').disabled=false;
 $('cardshare').textContent=native?'分享图片':'保存图片';
 selectBtn('cardshare',async()=>{
  if(native){try{await navigator.share({files:[file],title:'天刑追猎 · 霓虹远征'});return}catch(e){if(e.name==='AbortError')return}}
  const dl=document.createElement('a');dl.href=src;dl.download='天刑追猎-'+code(c)+'.png';dl.click()
 });
 selectBtn('urlonly',async()=>{if(!await copyUrl(challengeUrl(c)))share(challengeUrl(c),c,back)})
}
function settings(){
 let fullscreen=!!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen);
 popup('驾驶偏好  /  2099','游戏设置',
  rowStat('声音',act('volume',muted?'已关闭':'已开启'))+
  rowStat('画面',act('graphics',low||!render.gl?'流畅模式':'霓虹立体'))+
  (fullscreen?rowStat('屏幕',act('full',document.fullscreenElement||document.webkitFullscreenElement?'退出全屏':'进入全屏')):'')+
  hints('流畅模式使用轻量画面，适合发热、掉帧或显示异常的手机。')+
  hints('进度和回放保存在当前浏览器，更换设备或清除网站数据后不会同步。')+
  actions(topAction('ok','完成')),home);
 selectBtn('volume',()=>{toggleMute();settings()});
 selectBtn('graphics',()=>{
  low=render.gl;write('low',low);createRenderer();fit();settings()
 });
 selectBtn('ok',home);
 selectBtn('full',async()=>{
  try{
   if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
   else await (document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen).call(document.documentElement);
   settings()
  }catch{notify('当前浏览器不支持全屏')}
 })
}
function pauseRun(){
 if(page!=='run'||liveRun.mode!==1)return;
 fire=false;ult=false;scene('pause');pauseMenu()
}
function pauseMenu(){
 const c=levelData,saveAllowed=gameplay!=='series'||c.mode===0;
 popup(chapter(c)+'  /  '+code(c),'已暂停',paragraph('<em>'+words[c.kind][0]+'</em>　'+words[c.kind][2])+
 stats([[points(liveRun.score),'本站积分'],[liveRun.hp+'/'+capacity(c),'装甲'],[timeFmt(liveRun.clock),'剩余时间']])+
 (saveAllowed?'':hints('本模式只有一次机会，退出本站会结束本轮。'))+
 actions(topAction('resume','继续驾驶'))+
 lineup(act('tip','怎么玩'),act('items','改装详情'),act('audioBtn',muted?'打开声音':'关闭声音'))+
 lineup(saveAllowed?act('restart','重试本站'):'',act('quit','返回首页')),resumeRun);
 selectBtn('resume',resumeRun);
 selectBtn('tip',()=>help(pauseMenu));
 selectBtn('items',()=>garage({...c,hp:liveRun.hp,charges:floor(liveRun.energy)},pauseMenu));
 selectBtn('restart',()=>begin(c,gameplay,duel));
 selectBtn('audioBtn',()=>{toggleMute();pauseMenu()});
 selectBtn('quit',()=>{
  if(saveAllowed){home();return}
  popup(modeTag(c),'结束本轮？',paragraph('现在离开，这一轮的进度将结束。')+actions(act('no','继续驾驶'),topAction('yes','结束本轮')),pauseMenu,'lose');
  selectBtn('no',resumeRun);selectBtn('yes',home)
 })
}
function resumeRun(){scene('run');dest=liveRun.x;ready(.72);music(true)}
//NEXT
