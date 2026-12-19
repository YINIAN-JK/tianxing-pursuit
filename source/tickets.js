const storeKey='tx.nr2099.exp.2.';
let savedOK=true;
const duplicate=v=>window.structuredClone?structuredClone(v):JSON.parse(JSON.stringify(v));
function read(key,otherwise=null){
 try{const s=localStorage.getItem(storeKey+key);return s?JSON.parse(s):otherwise}catch{savedOK=false;return otherwise}
}
function write(key,value){
 try{if(value==null)localStorage.removeItem(storeKey+key);else localStorage.setItem(storeKey+key,JSON.stringify(value));return true}
 catch{savedOK=false;return false}
}
function freshId(){return floor(Math.random()*100000)}
function dayId(){let day=floor((Date.now()+28800000)/86400000);return floor(rand32(day*379)*100000)}
function parseCode(text,m=0){
 const match=String(text).trim().toUpperCase().match(/^([NXE])?[- ]?(\d{5})$/);
 if(!match)return null;
 return config(Number(match[2]),match[1]?short.indexOf(match[1]):m)
}
function checkRun(c){
 return !!(c&&Number.isInteger(c.id)&&c.id>=0&&c.id<100000&&[0,1,2].includes(c.mode)&&kinds.includes(c.kind)&&Number.isInteger(c.level)&&c.level>=0&&
 Array.isArray(c.gear)&&c.gear.length<=16&&c.gear.every(k=>Object.hasOwn?Object.hasOwn(mods,k):Object.prototype.hasOwnProperty.call(mods,k))&&
 Array.isArray(c.details)&&Array.isArray(c.history)&&c.history.every(k=>kinds.includes(k))&&Number.isFinite(c.hp)&&c.hp>0&&c.hp<=capacity(c)&&Number.isFinite(c.charges)&&c.charges>=0&&c.charges<=100)
}
function goodTape(t){return t&&checkRun(t.start)&&t.seq instanceof Array&&t.seq.length>0&&t.seq.length<20000&&t.seq.every(i=>Number.isInteger(i)&&i>=0&&i<=37763)}
// A challenge contains only the station setup, final score and a compact horizontal trace.
const gearNames=Object.keys(mods);
function stampTicket(s){
 let v=499;
 for(let i=0;i<s.length;i++)v=(v*31+s.charCodeAt(i))%65521;
 return v.toString(36)
}
function duelTicket(t){
 if(!t||!t.won||!t.trace?.length)return '';
 const c=t.start,mask=c.gear.reduce((a,s)=>a|(1<<gearNames.indexOf(s)),0);
 const spacing=max(1,Math.ceil(t.trace.length/580));
 let pos='';
 for(let i=0;i<t.trace.length;i+=spacing)pos+=String.fromCharCode(t.trace[i]);
 const tail=btoa(pos).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'');
 let data=[1,c.id,c.mode,c.level,kinds.indexOf(c.kind),mask,c.hp,c.charges,t.score,t.frames,spacing].map(x=>x.toString(36)).join('.')+'.'+tail;
 return data+'.'+stampTicket(data)
}
function unpackTicket(full){
 try{
  if(!full||full.length>900||!/^[A-Za-z0-9._-]+$/.test(full))return null;
  const data=full.split('.');
  if(data.length!==13||data.pop()!==stampTicket(full.slice(0,full.lastIndexOf('.'))))return null;
  let tail=data.pop().replace(/-/g,'+').replace(/_/g,'/');
  if(data.some(s=>!/^[0-9a-z]{1,6}$/.test(s)))return null;
  const [format,id,mode,level,which,mask,hp,charges,score,frames,spacing]=data.map(s=>parseInt(s,36));
  if(format!==1||mask>=65536||score>9999999||frames>19100||frames<15||spacing<1||spacing>9||level>9999)return null;
  let c=config(id,mode);
  Object.assign(c,{level,kind:kinds[which],gear:gearNames.filter((s,i)=>mask&(1<<i)),hp,charges});
  if(!checkRun(c)||c.gear.length>level||mode!==2&&level>11)return null;
  let path=Array.from(atob(tail),v=>v.charCodeAt(0)/255*9.44-4.72);
  if(path.length!==Math.ceil(Math.ceil(frames/6)/spacing)||path.length>580)return null;
  return {start:c,score,frames,spacing:spacing*6,path,ticket:full}
 }catch{return null}
}
function markerAt(duel,n){
 if(!duel)return null;
 const {path,score,frames,spacing}=duel,f=n/spacing,i=min(floor(f),path.length-1);
 return {score,marker:n<frames?{x:mix(path[i],path[min(i+1,path.length-1)],f-floor(f))}:null}
}
function challengeUrl(c){return rootURL+'/#c='+code(c)}
function ghostUrl(t){const v=duelTicket(t);return v?rootURL+'/#v='+v:''}
function encode(input){return Math.round((clip(input.x,-4.72,4.72)+4.72)*1000)*4+Number(!!input.fire)+2*Number(!!input.ult)}
function decode(i){return {x:floor(i/4)/1000-4.72,fire:(i&1)!==0,ult:(i&2)!==0}}
function newTape(c){return {start:duplicate(c),seq:[],trace:[],frames:0,won:false,score:0}}
function recordTick(t,g,input){
 const i=encode(input);
 if(g.mode===1){
  if(t.frames%6===0)t.trace.push(Math.round((g.x+4.72)/9.44*255));
  t.frames++
 }
 t.seq.push(i);advance(g,decode(i),STEP);
 if(g.mode>=3){t.won=g.mode===3;t.score=g.score}
}
function director(t){
 const seq=t.seq;
 let frame=0,sim=fresh(t.start),index=new Map([[0,duplicate(sim)]]);
 return (at,quiet=false)=>{
  let n=clip(floor(at),0,seq.length);
  if(n<frame||n>frame+60){
   let key=floor(n/60)*60;
   while(!index.has(key)&&key>0)key-=60;
   sim=duplicate(index.get(key));frame=key
  }
  soundOff=quiet||n-frame>9;
  while(frame<n){
   advance(sim,decode(seq[frame++]),STEP);
   if(frame%60===0&&!index.has(frame))index.set(frame,duplicate(sim))
  }
  soundOff=false;return sim
 }
}
function demoTape(c){
 soundOff=true;
 let t=newTape(c),g=fresh(c);
 for(let i=0;i<19000&&g.mode<3;i++)recordTick(t,g,assist(g));
 soundOff=false;return t
}
//NEXT
