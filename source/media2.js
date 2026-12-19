__AUDIOFX__
function muteUI(){
 $('muter').innerHTML=icon(muted?'quiet':'speaker');
 const s=muted?'开启声音':'静音';$('muter').title=s;$('muter').setAttribute('aria-label',s)
}
function toggleMute(){
 muted=!muted;write('mute',muted);muteUI();
 if(bus)bus.gain.value=muted?0:.8;
 music(page==='run'||page==='watch'&&playing);
 if(!muted){audioStart();sound('cell')}
}
const buttons=['seek','play','rate','back','muter','cam'];
function watchRun(record,demo,back){
 let before=page,old=view;
 returnWatch=()=>{playing=false;watchTape=null;reader=null;view=old;scene(before);back()};
 preview=demo;watchTape=record;reader=director(record);view=0;rate=1;playing=true;pos=0;
 $('seek').max=record.seq.length;$('seek').value=0;$('rate').textContent='1×';$('play').textContent='暂停';$('download').hidden=true;
 $('notice').hidden=true;scene('watch');music(true)
}
function toggleReplay(){
 if(saving)return;
 if(playing)playing=false;
 else{if(pos>=watchTape.seq.length)pos=0;playing=true}
 $('play').textContent=playing?'暂停':'播放';music(playing);dirty=true
}
function drawWatch(quiet=false){
 let g=reader(pos,quiet);show(g);
 $('seek').value=floor(pos);$('reading').textContent=(pos/60).toFixed(1)+' / '+(watchTape.seq.length/60).toFixed(1)+'s'
}
$('back').onclick=()=>{if(!saving)returnWatch()};
$('play').onclick=toggleReplay;
$('rate').onclick=()=>{rate=rate===1?.5:rate===.5?.25:rate===.25?2:1;$('rate').textContent=rate+'×'};
$('seek').oninput=e=>{
 if(saving)return;
 if(playing)toggleReplay();
 pos=Number(e.currentTarget.value);drawWatch(true)
};
__MOVIE__
function watchTick(stamp,dt){
 if(saving){
  pos=clip((stamp-saving.start)*.06,0,watchTape.seq.length);
  $('export').textContent='取消 '+floor(100*pos/watchTape.seq.length)+'%';
 }else if(playing)pos=min(watchTape.seq.length,pos+dt*60*rate);
 drawWatch();
 if(pos>=watchTape.seq.length&&playing){
  playing=false;music(false);$('play').textContent='重播';
  if(saving?.writer.state==='recording')saving.writer.stop()
 }
}
//NEXT
