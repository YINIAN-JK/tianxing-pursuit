window.QA={
 state(){return {g:liveRun.kind,hp:liveRun.hp,level:liveRun.c.level,prog:liveRun.c.score,goal:liveRun.bossHP,stat:liveRun.mode,n:tape?.seq.length,mode:liveRun.c.mode,page,gameplay,gear:liveRun.c.gear,code:code(liveRun.c),save:saves.map(s=>s?{level:s.run.level,pending:s.pending,code:code(s.run)}:null),clock:liveRun.elapsed,land:!!invitation,show:!!sharedSeed,graphics:render?.gl,ended:liveRun.end,won:result?.win,restore:!!restore}},
 play(seconds=300,driver='smart'){
  const g=liveRun;
  if(page!=='run')throw Error('Start a stage first');
  soundOff=true;countdown=0;$('count').hidden=true;let input;
  for(let i=0;i<seconds*60&&g.mode<3;i++){
   if(i%9===0)input=driver==='smart'?assist(g,.89):{x:0,fire:false,ult:false};
   recordTick(tape,g,input);input.fire=false;input.ult=false
  }
  soundOff=false;
  if(g.mode>=3)levelFinished();
  dirty=true;
  return this.state()
 },
 rewindCheck(){
  let t=lastTape,from=director(t),f=from(t.seq.length,true);
  const n=JSON.stringify(f);
  from(37,true);let f2=from(t.seq.length,true);
  const match=n===JSON.stringify(f2)&&f.score===t.score&&f.mode===liveRun.mode&&JSON.stringify(f)===JSON.stringify(liveRun);
  return {match,score:f.score,mode:f.mode,frames:t.frames,seconds:f.elapsed,health:f.hp}
 },
 url(){return ghostUrl(lastTape)},
 poster(t){return cardPNG(lastTape.start,lastTape,t)},
 decodeGuest(s){return !!unpackTicket(s)},
 demo(){let t=demoTape(liveRun.c);return {frames:t.frames,score:t.score,won:t.won}},
 views(){return {res:[cvs.width,cvs.height],m:location.hash.slice(0,12)}},
 launchCode(c){history.replaceState(null,'','#c='+c);readLink();home()},
 prep(mode=0,id=73581){clearLink();chosenMode=mode;seed=id;home()},
 simulateFile(n){const start={...config(78902,0),kind:kinds[n],level:n};begin(start,'practice');return this.play(2.45)},
}
//NEXT
