'use strict';
function gpuRenderer(cvs,gl){
let seed=731;
function rnd(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const pick=a=>a[floor(rnd()*a.length)],mix=(a,b,u)=>a+(b-a)*u,cl=x=>min(1,max(0,x)),smooth=x=>cl(x)**2*(3-2*cl(x));
const colors=['#ff215b','#19faff','#ff478e','#ffae55','#66bbff','#f732ff','#93fff2','#ff4229'];
const signs=['霓虹','长夜電玩','雾都','落日唱片','义体诊所','磁浮','梦境旅社','極速','夜航','不夜城','山海','零点酒场','电波','九龙','光年','無界'];
function atlas(){
 let a=document.createElement('canvas');a.width=2048;a.height=2048;
 let c=a.getContext('2d');
 c.scale(.5,.5);
 function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function txt(str,x,y,size,ink,font='Microsoft YaHei',heavy=900){
  c.fillStyle=ink;c.font=heavy+' '+size+'px "'+font+'",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(str,x,y)
 }
 rect(0,0,4096,4096,'#030512');
 for(let i=0;i<8;i++){
  c.save();c.translate(i*512,0);
  let w=[32,64,32,16,32,64,32,64][i],h=pick([32,64,32]),tone=pick(['#91dcff','#759cff','#ff813c','#ffa6b9','#34dedf']);
  for(let y=0;y<1024;y+=h){
   let k=rnd()*.6;
   rect(0,y,512,h,pick(['#07091b','#070719','#0c0d23','#081026']));
   rect(0,y,512,2,'#262645');
   for(let x=0;x<512;x+=w){
    let l=rnd(),lit=l<k*.75;
    rect(x+1,y+4,w-3,h*.73,'#010210');
    c.globalAlpha=lit?.15+rnd()*.72:.018+rnd()*.042;
    rect(x+2,y+5,w-4,h*.67,lit&&rnd()<.22?pick(colors):tone);
    if(lit)rect(x+3,y+5,w-6,2,'#ffffff');
    c.globalAlpha=1;
    if(rnd()<.5)rect(x+1,y+4,w-3,h*rnd()*.39,'#060619bb');
    rect(x+w*.5,y,2,h,'#0a1020');if(w>32)rect(x+2,y+h*.58,w-4,2,'#010511e0');
    if(!lit&&rnd()<.4)rect(x+4,y+h*.7,5,2,pick(colors));
   }
  }
  if(i%2)for(let k=0;k<6;k++){let x=floor(rnd()*16)*32;rect(x,0,6,1024,'#050813');rect(x,0,1,1024,'#2e3456')}
  c.restore()
 }
 for(let i=0;i<16;i++){
   c.save();c.translate(256*i,1024);let color=colors[i%8],s=signs[i];
   rect(0,0,256,1024,'#04031a');rect(8,8,240,1008,color);rect(13,13,230,998,'#100723');
   c.fillStyle=color;c.globalAlpha=.16;c.fillRect(16,16,224,992);c.globalAlpha=1;
   txt('N° '+(10+i*3),128,61,36,color,'Consolas');
   c.shadowColor=color;c.shadowBlur=22;
   for(let j=0;j<s.length;j++){
    let y=114+786*(j+.5)/s.length;
    txt(s[j],128,y,196,color);txt(s[j],128,y,186,i%3?'#fff9ee':color)
   }
   c.shadowBlur=0;
   for(let j=0;j<20;j++)rect(30+j*10,930,3+rnd()*4,40,color);
   c.restore()
 }
for(let i=0;i<8;i++){
   c.save();c.translate(i*512,2048);
   let col=colors[i];rect(0,0,512,512,col);rect(9,9,494,494,'#080821');
   c.shadowColor=col;c.shadowBlur=18;
   if(i===0||i===4){
     rect(12,12,488,488,col);c.shadowBlur=0;
     function fill(d,f){c.fillStyle=f;c.fill(new Path2D(d))}
     fill('M0 180 Q150 93 320 153L500 228Q163 130 0 221Z','#191137');
     let shape=new Path2D('M18 324 Q165 144 469 252 Q324 451 18 324');
     c.fillStyle='#fffbe7';c.fill(shape);c.save();c.clip(shape);
     for(let j=0;j<5;j++){c.fillStyle=['#100c29',col,'#111334',col,'#111234'][j];c.beginPath();c.arc(263,264,[119,109,84,75,50][j],0,TAU);c.fill()}
     rect(180,235,54,21,'white');rect(304,314,16,16,'white');c.restore();
     fill('M0 334 Q150 127 405 229 L500 191 L454 233 L512 219 L460 267 Q205 149 0 334','#100523');
     for(let k=0;k<5;k++)fill('M'+(k*64)+' 0 l74 0 -'+(64+k*18)+' '+(100+100*rnd())+'Z','#10072e');
     txt('夢  境  接  入',256,449,49,'#110926');
   }else{
     txt(['','24H','電','速','','遊','夜','通'][i],256,216,i===1?233:364,col);
     txt(['','OPEN','POWER','N I T R O','','ARCADE','NOCTURNE','LINK'][i],256,443,59,'white','Arial')
   }
   c.shadowBlur=0;for(let y=0;y<512;y+=5)rect(0,y,512,1,'#00002568');c.restore()
 }
 for(let i=0;i<4;i++){
  c.save();c.translate(i*1024,2560);rect(0,0,1024,256,'#050822');
  let col=colors[i*2+1];rect(5,5,1014,246,col);rect(12,12,1000,232,'#0b0722');
  txt(['>>>   夜 行 区   >>>','雾都  /  ２０９９','NX — 07','磁 悬 浮 专 道'][i],512,125,112,col);c.restore()
 }
 return a
}
const tile=i=>i<8?[512*i,0,512,1024]:i<24?[(i-8)*256,1024,256,1024]:i<32?[(i-24)*512,2048,512,512]:[(i-32)*1024,2560,1024,256];
let verts=[],meshes=[];
function flush(){
 let vao=gl.createVertexArray();gl.bindVertexArray(vao);let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);
 for(let [i,n,o] of [[0,3,0],[1,2,3],[2,3,5],[3,1,8],[4,2,9]]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,44,o*4)}
 let mesh=[vao,verts.length/11];verts=[];meshes.push(mesh);return mesh
}
const ink=[.018,.016,.055],steel=[.052,.055,.105],red=[2.8,.035,.19],pink=[2.25,.036,.65],ice=[.04,1.85,2.25],gold=[1.8,.48,.11],white=[1.4,1.65,2.1],blue=[.09,.36,2.1],lilac=[.7,.16,1.25];
const light=[red,pink,ice,ice,blue,white,gold,lilac];
function mul(a,x){return a.map(v=>v*x)}
function quad(a,b,c,d,col=ink,id=-1){
 let [x,y,w,h]=id<0?[0,0,1,1]:tile(id);
 function v(p,i,j){verts.push(...p,(x+2+(w-4)*i)/4096,(y+2+(h-4)*j)/4096,...col,id,i,j)}
 v(a,0,0);v(b,1,0);v(c,1,1);v(a,0,0);v(c,1,1);v(d,0,1)
}
function front(x,y,z,w,h,col,id=-1){quad([x-w/2,y+h,z],[x+w/2,y+h,z],[x+w/2,y,z],[x-w/2,y,z],col,id)}
function side(x,y,z,w,h,col,id=-1){if(x>0&&id>=0)w=-w;quad([x,y+h,z-w/2],[x,y+h,z+w/2],[x,y,z+w/2],[x,y,z-w/2],col,id)}
function flat(x,y,z,w,d,col){quad([x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2],col)}
function block(x,y,z,w,h,d,col,id=-1){
 front(x,y,z,w,h,col,id);
 side(x-Math.sign(x)*w*.5,y,z+d*.5,d,h,mul(col,.78),id);
 flat(x,y,z+d/2,w,d,mul(col,1.25));flat(x,y-h*.0001,z+d/2,w,d,mul(col,.45))
}
function wire(a,b,r,col){
 let [x,y,z]=a,[u,v,w]=b;
 quad([x,y+r,z],[u,v+r,w],[u,v-r,w],[x,y-r,z],col);
 if(abs(y-v)>abs(x-u))quad([x+r,y,z],[u+r,v,w],[u-r,v,w],[x-r,y,z],col)
}
const size=576;
function roadMesh(){
 // Contiguous ranges let the renderer skip every block behind the camera or past the fog.
 const bands=Array.from({length:24},()=>[]),starts=[];
 for(let i=0;i<verts.length;i+=66){
  const z=min(verts[i+2],verts[i+13],verts[i+24],verts[i+57]);
  bands[clip(floor(z/24),0,23)].push(i)
 }
 const data=new Float32Array(verts.length);let at=0;
 for(let band of bands){
  starts.push(at/11);
  for(let i of band)for(let j=i;j<i+66;j++)data[at++]=verts[j]
 }
 starts.push(at/11);verts=data;
 const mesh=flush();mesh.push(starts);return mesh
}
function drawRoad([vao,count,bands],offset){
 let start=bands[clip(floor((-offset-31)/24),0,24)];
 let end=bands[clip(Math.ceil((176-offset)/24),0,24)];
 if(end<=start)return;
 gl.uniform1f(meshProg.loc.distZ,offset);gl.bindVertexArray(vao);gl.drawArrays(gl.TRIANGLES,start,end-start)
}
function city(){
 for(let s of [-1,1])for(let j=0;j<36;j++){
  let z=j*16+3+rnd()*2,dx=10.5+rnd()*3,w=9+rnd()*7,x=s*(dx+w/2),edge=s*dx,h=24+rnd()*53,d=12.8+rnd()*2;
  let col=pick(light),col2=pick(light),street=pick(light),tx=floor(8*rnd());
  for(let b=0;b<h;b+=22)block(x,b,z,w,22,d,[.58,.61,.82],(tx+b/22)%8);
  for(let i=0;i<6;i++){
   let y=4+i*4.35;
   side(edge-s*.08,y,z+d/2,d,.16,steel);
   if(rnd()<.5)side(edge-s*.1,y+.17,z+d/2,d,.052,mul(col,.75));
   if(rnd()<.5)front(x,y,z-.08,w,.08,mul(col2,.77))
  }
  for(let a of [0,1,2]){
    front(edge+s*(.2+a*.22),.2,z-.07,.096,h,mul(col,a===0?.75:.18));
    side(edge-s*.15,.2,z+3+a*.34,.16,19,mul(street,a===1?.7:.1));
  }
  let t=9+rnd()*13,y=4+rnd()*8,id=8+floor(rnd()*16);
  block(edge-s*1.9,y-.15,z-.5,t*.258+.27,t+.3,.52,steel);
  front(edge-s*1.9,y,z-.54,t*.258,t,[1.55,1.46,1.65],id);
  if(j%3!==2)front(x+s*1.4,4+rnd()*12,z-.25,w*.81,w*.81,[1.35,1.35,1.35],24+(j+(s>0?2:0))%8);
  side(edge-s*.24,5,z+9,9,9,[1.2,1.2,1.35],24+floor(8*rnd()));
  for(let m=0;m<3;m++){
   let az=z+m*5;
   block(s*(dx-.65),0,az,2.65,4.4,4.9,ink);
   side(s*(dx-2.02),.35,az+2.5,4.8,3.04,[.98,1,1.38],floor(8*rnd()));
   side(s*(dx-2.04),3.42,az+2.5,4.8,1.14,[1.6,1.6,1.6],32+floor(4*rnd()));
   side(s*(dx-2.09),.43,az+2.5,4.9,.12,col);
   front(s*(dx-2.15),0,az,.26,4.68,steel);
   side(s*7.8,.32,az+2.48,4.85,.12,street)
  }
  side(s*7.84,0,z+7.5,16,.28,steel);
  side(s*7.9,.72,z+7.5,16,.08,mul(col2,.78));
  front(s*7.91,0,z+2,.16,1.09,steel);front(s*7.91,.8,z+1.98,.15,.23,white);
for(let k=0;k<2;k++){
   let xx=s*(22+24*k+rnd()*19),zz=z+rnd()*5,H=35+rnd()*95;
   for(let a=0;a<H;a+=34)block(xx,a,zz,17,34,18,[.35,.42,.68],floor(8*rnd()));
   front(xx-s*7.9,0,zz-.08,.27,H,col2);front(xx,H,zz,.15,13,steel);front(xx,H+13,zz,.44,.56,red)
  }
  if(j%4===2&&s===1){
    const yy=17+rnd()*14;
    for(let k=0;k<4;k++){
     let last;
     for(let m=0;m<=12;m++){
      let a=m/6-1,p=[a*15,yy+(4+k*.61)*a*a+k*.36,z+k*1.1+a*2];
      if(last)wire(last,p,.046,ink);last=p
     }
    }
  }
 }
 for(let i=0;i<6;i++){
  let z=48+96*i,y=9+(i%3)*2;
  front(0,y,z,32,1.6,ink);flat(0,y,z+1.7,32,3.4,steel);
  for(let j=0;j<6;j++)front(0,y+.19*j,z-.06,30,.055,j===1?ice:steel);
  for(let j=0;j<17;j++){
   front(j*1.65-13,y+1.26,z,.08,1.2,steel);flat(0,y-.06,z+.17*j,16,.11,j%6===0?pink:ink)
  }
  front(0,y+2.4,z,30,.13,pink);
  front(0,y-.35,z-.2,8,2,[1.6,1.6,1.6],32+(i%2));
  for(let s of [-1,1]){
   front(s*7.52,0,z,.58,y,steel);front(s*7.52,.32,z-.1,.14,y-.55,pink);
   wire([s*7.52,y-2.3,z],[s*5.3,y,z],.21,steel);
   for(let k=0;k<3;k++)front(s*(4.5+k*.9),y+.42,z-.25,.59,.28,k===0?gold:ice)
  }
 }
 return roadMesh()
}
const town=city();
function express(tunnel){
 for(let j=0;j<48;j++){
  let z=j*12;
  for(let s of [-1,1]){
   side(7.72*s,0,z+6,12,.48,steel);
   side(7.69*s,.43,z+6,11.7,.11,tunnel?gold:ice);
   side(7.82*s,.91,z+6,11.6,.08,tunnel?hot:blue);
   front(7.78*s,0,z,.23,1.28,chromeTone);
   if(tunnel){
    side(8.07*s,.12,z+6,12,11,[.24,.26,.3],j%5);
    side(8.04*s,1.51,z+6,12,.36,steel);side(8.03*s,1.78,z+6,12,.09,gold);
    side(8.03*s,8.78,z+6,12,.16,ice);
    for(let k=0;k<5;k++)wire([7.78*s,1.6,z+3+k],[7.78*s,3,z+4+k],.115,hot);
    front(s*7.85,0,z,.48,11,metalTone);front(s*7.65,1,z-.02,.065,9,ice);
    wire([7.64*s,7.12,z],[4.85*s,10.6,z],.3,metalTone);
    wire([7.56*s,7.12,z-.19],[4.76*s,10.6,z-.19],.07,gold);
    if(j%4===0)side(s*7.74,4,z+6,6,3,[1,1,1],33)
   }else{
    let levels=2+floor(rnd()*4);
    for(let k=0;k<levels;k++){
     let x=s*(24+22*k),h=2+rnd()**1.4*24;
     block(x,-5,z,10,h,10,[.36,.42,.65],floor(rnd()*7));
     front(x,h-5,z,.14,2,steel);front(x,h-3,z,.17,.22,red)
    }
    if(j%9===3){
     front(s*8.6,0,z,1.2,29,metalTone);front(s*8.62,1,z-.02,.24,28,ice);
     for(let i=0;i<6;i++){
       wire([s*8.6,28-i*2,z],[s*8.6,1,z+25-i*2],.081,white);
       wire([s*8.6,28-i*2,z],[s*8.6,1,z-25+i*2],.081,white)
     }
     if(s===1){front(0,20,z,16,1,metalTone);front(0,20.18,z-.09,16,.16,ice)}
    }
   }
  }
  if(tunnel){
   flat(0,10.62,z+6,16.1,12,metalTone);
   for(let m of [-4,-2,2,4])flat(m,10.53,z+5.6,.21,9.4,m%4===0?gold:ice);
   for(let n=0;n<6;n++)flat(0,10.43,z+n*2,15.9,.28,steel)
  }
 }
 return roadMesh()
}
const chromeTone=[.13,.16,.225],metalTone=[.049,.044,.079];
function car(){
 const gun=[.058,.048,.11],dark=[.009,.009,.023],rim=[.19,.16,.28];
 const shape=[[-2.1,1.16,.72],[-1.64,1.32,.86],[-.96,1.27,.92],[.24,1.22,1.28],[1.02,1.24,1.07],[1.7,1.29,.74],[2.36,1.05,.48]];
 function slice([z,w,h],s){return [[0,.04,z],[s*w*.85,.035,z],[s*w,.24,z],[s*w,.62,z],[s*w*.85,min(h,.79),z],[s*w*.68,h,z],[0,h,z]]}
 for(let s of [-1,1]){
  for(let i=1;i<shape.length;i++){
   let a=slice(shape[i-1],s),b=slice(shape[i],s);
   for(let j=0;j<6;j++)quad(a[j],a[j+1],b[j+1],b[j],[dark,gun,ink,rim,jm(i),i===3||i===4?dark:gun][j]);
   wire(a[3],b[3],.015,s>0?ice:pink);wire(a[5],b[5],.014,mul(s>0?ice:pink,.75))
  }
  function jm(i){return i===3||i===4?ink:gun}
  for(let j=0;j<7;j++){
    let t=j/7;flat(s*.41,.94+t*.36,-.95+1.2*t,.8,.088,j===0?red:steel)
  }
  for(let x of [.73,1.04])block(s*x,.62,-2.14,.062,.37,.17,steel);
  flat(s*.73,.998,-2.041,1.45,.33,gun);
  front(s*.73,.975,-2.21,1.46,.044,red);
  side(s*1.434,.93,-2.07,.52,.16,gun);
  for(let k=0;k<2;k++){
    front(s*.82,.484+k*.09,-2.142,.78,.054,red);
    front(s*.82,.51+k*.09,-2.148,.76,.013,[3,1.05,1.17])
  }
  for(let i=0;i<5;i++)front(s*(.52+i*.15),.44,-2.15,.025,.19,dark);
  front(s*.77,.04,-2.16,.74,.28,steel);front(s*.77,.062,-2.17,.68,.236,dark);
  for(let i=0;i<5;i++)front(s*(.53+i*.12),.097,-2.18,.086,.15,ice);
  front(s*1.16,.13,-1.97,.19,.47,ink);
  front(s*1.164,.164,-1.98,.08,.31,red);
  flat(s*.74,.021,-1.9,.7,1.35,ink);
 }
 front(0,.04,-2.1,2.24,.66,dark);front(0,.68,-2.13,2.31,.036,red);
 front(0,.31,-2.14,.62,.19,[1.8,1.7,1.7],34);
 for(let i=-4;i<=4;i++)front(i*.078,.015,-2.15,.018,.21,rim);
 return flush()
}
const racer=car();
function traffic(){
 front(0,.06,-1.6,2,.71,ink);front(0,.74,-1.46,1.56,.32,steel);
 flat(0,.73,.1,2,3.4,steel);flat(0,1.05,-.06,1.56,2.8,ink);
 for(let s of [-1,1]){
  side(s,.05,.1,3.4,.7,steel);side(s*.79,.74,-.06,2.8,.3,ink);
  front(s*.62,.5,-1.62,.69,.14,red);front(s*.57,.19,-1.64,.46,.07,ice);
  side(s*1.01,.23,.1,3.4,.046,ice);
 }
 front(0,.33,-1.64,.38,.16,white);return flush()
}
const drones=traffic();
const VS=String.raw`#version 300 es
precision highp float;
layout(location=0) in vec3 P;
layout(location=1) in vec2 U;
layout(location=2) in vec3 K;
layout(location=3) in float I;
layout(location=4) in vec2 B;
out vec2 uv;out vec3 col;flat out float id;out vec2 edge;out float depth;out vec3 world;
uniform vec3 camera,body;uniform float lean,roll,tilt,aspect,lens,distZ,mirror;
uniform int obj;
uniform mat3 pose;
uniform vec3 dye;
uniform float bend;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
 vec3 p=P;
 if(obj==1){p.xy=rot(lean)*p.xy;p.xz=rot(-lean*.83)*p.xz;p+=body;}
 else if(obj==2){p=pose*p+body;}
 else p.z+=distZ;
 p.x+=bend*pow(max(0.,p.z-21.),2.);
 world=p;p.y*=mirror;p-=camera;
 depth=p.z;p.y-=tilt*p.z;
 p.xy=rot(roll)*p.xy;
 gl_Position=vec4(p.x*lens/aspect,p.y*lens,p.z*1.001-.32,p.z);
 uv=U;col=obj==2?K*dye:K;id=I;edge=B;
}
`;
const FS=`#version 300 es
precision highp float;
precision highp int;
in vec2 uv;in vec3 col;flat in float id;in vec2 edge;in float depth;in vec3 world;
out vec4 frag;uniform float time,phase;uniform int obj;uniform sampler2D tex;
void main(){
 vec3 c=col;
 if(id>=0.0){
  c*=texture(tex,uv).rgb;
  if(id>7.5)c*=.94+.085*sin(uv.y*850.-time*11.);
 }
 vec2 sl=min(edge,1.-edge)/max(fwidth(edge),vec2(.00005));
 float ed=1.-smoothstep(.4,1.42,min(sl.x,sl.y));
 if(phase<1.){
  vec3 ghost=vec3(.002,.009,.026)+ed*vec3(.09,.72,.88)*.79;
  c=mix(ghost,c,smoothstep(.0,.83,phase-.16*sin(world.z*.12)));
 }
 if(obj==1){
  c+=vec3(.12,.024,.065)*max(-world.x+body.x,0.)+vec3(.01,.08,.17)*max(world.x-body.x,0.);
 }
 float a=1.-exp(-.0095*depth);
 vec3 fog=mix(vec3(.22,.061,.235),vec3(.045,.071,.183),smoothstep(0.,36.,world.y));
 fog+=vec3(.28,.055,.012)*exp(-abs(world.x)*.06);
 frag=vec4(mix(c,fog,a)*smoothstep(151.,112.,depth),1.-smoothstep(112.,151.,depth));
}`.replace('uniform int obj;', 'uniform int obj;uniform vec3 body;').replace('smoothstep(151.,112.,depth)','(1.-smoothstep(112.,151.,depth))');
const SCREEN=`#version 300 es
out vec2 uv;
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(2.*p-1.,0.,1.);}`;
const ENV=`#version 300 es
precision highp float;
in vec2 uv;out vec4 frag;
uniform sampler2D scene,bloom,small;
uniform float time,aspect,lens,roll,tilt,speed,boost,phase,wet,storm,bend,sceneID;
uniform vec3 camera,body;
const vec3 cyan=vec3(.025,.73,1.),mag=vec3(1.,.018,.22);
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float hash(vec2 a){vec3 p=fract(a.xyx*vec3(.1031,.103,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float nz(vec2 a){vec2 i=floor(a),f=fract(a);f*=f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
`;
const COMPOSE=ENV+`
void main(){
 vec2 ratio=vec2(aspect,1.),p=rot(-roll)*((uv*2.-1.)*ratio/lens);p.y+=tilt;
 vec2 q=p-vec2(bend*32.,.319);float d=length(q);
 vec3 sky=mix(vec3(.95,.165,.26),vec3(.216,.038,.283),smoothstep(.03,.39,p.y));
 sky=mix(sky,vec3(.012,.016,.091),smoothstep(.31,.97,p.y));
 float cl=nz(p*vec2(5,19)+time*.013)+.37*nz(p*vec2(11.,46.))+.15*nz(p*vec2(19,90));
 sky+=vec3(.18,.042,.12)*cl*cl;
 sky+=vec3(.92,.175,.042)*exp(-d*7.);
 float sun=(1.-smoothstep(.156,.158,d))*max(smoothstep(-.017,-.013,q.y),smoothstep(.1,.22,fract(q.y*51.))+.21);
 sky=mix(sky,mix(vec3(1.,.09,.09),vec3(1.6,.92,.42),smoothstep(-.13,.17,q.y)),min(1.,sun));
 sky+=vec3(.9,.31,.19)*exp(-abs(d-.181)*550.);
 float orbit=atan(q.y,q.x);
 float crack=abs(d-.228-.012*sin(orbit*8.+time*1.3)-.009*sin(orbit*13.-time*1.7)-.009*cl);
 vec3 disk=vec3(.24,.77,1.)*(.68+.32*sin(orbit*65.+time*2.))*exp(-crack*82.);
 disk+=vec3(.85,.14,1.05)*exp(-abs(d-.209)*21.);
 disk+=vec3(.22,.07,.51)*cl*1.55;
 disk*=smoothstep(.145,.19,d);
 disk+=vec3(.91,.74,1.)*exp(-abs(d-.174)*365.);
 if(sceneID==1.||sceneID==3.){
   float moon=1.-smoothstep(.144,.147,length(q*vec2(1.,.985)));
   vec3 base=sceneID==1.?vec3(.033,.23,.46):vec3(.16,.022,.36);
   sky=mix(base,vec3(.004,.01,.083),smoothstep(.05,.73,p.y));
   sky+=vec3(.51,.55,1.)*exp(-9.*d)+vec3(.18,.2,.4)*cl*cl;
   sky+=vec3(.12,.51,.49)*exp(-abs(q.y-.2-.12*sin(q.x*3.+time*.2))*10.)*cl;
   sky=mix(sky,vec3(.52,.86,1.)*(.77+.36*cl),moon);
   sky+=vec3(.45,1.,1.)*exp(-abs(length(vec2(q.x,(q.y+q.x*.36)*6.))-.255)*140.);
   sky+=step(.998,hash(floor(p*420.)))*vec3(.8);
 }
 sky=mix(sky,disk,storm);
 sky*=mix(.22,1.,phase);
 vec2 off=vec2(0);
 float f=max(.0001,-p.y),z=camera.y/f,x=camera.x+z*p.x;
 x-=bend*pow(max(0.,z-21.),2.);
 vec2 pos=vec2(x,z+speed);
 if(p.y<0.){
  float rip=nz(pos*vec2(2.3,17.))-.5;
  off=vec2(.006*rip/aspect,.024*rip+.021*(nz(pos*vec2(4.,.9))-.5))*(.35+min(1.,f*3.));
 }
 vec4 s=texture(scene,uv+off);
 vec3 c=s.rgb+sky*(1.-s.a);
 if(p.y<0.){
  float fog=1.-smoothstep(17.,136.,z);
  float mark=abs(abs(x)-3.5);
  float asphalt=nz(pos*vec2(.8,3.2));
  c=c*(.25+.33*asphalt)*vec3(.87,.9,1.)*wet+vec3(.015,.019,.048);
  c+=vec3(.2,.04,.12)*exp(-abs(x)*.4)*.4;
  float lines=(1.-smoothstep(.041,.065,mark))*step(.53,fract(pos.y*.098));
  c+=fog*(vec3(.47,.65,.82)*lines+mix(mag,cyan,step(0.,x))*1.38*(1.-smoothstep(.06,.1,abs(abs(x)-7.32))))*phase;
  c+=vec3(.05,.11,.23)*exp(-abs(x-body.x)*1.5)*exp(-abs(z-body.z-3.)*.4);
  c*=1.-.57*exp(-dot(vec2(x-body.x,z-body.z)*vec2(.6,.3),vec2(x-body.x,z-body.z)));
 }
if(p.y>=0.)c=sky;
 frag=vec4(c,1);
}`;
const BLUR=ENV+`
uniform vec2 stepUV;uniform float limit;
void main(){
 vec3 c=vec3(0.);
 for(int i=-5;i<=5;i++){
   float ft=float(i);
   vec3 v=texture(scene,uv+stepUV*ft).rgb;
   c+=max(v-limit,vec3(0.))*exp(-ft*ft*.081)*.17;
 }
 frag=vec4(c,1.);
}`;
const GRADE=ENV+`
uniform float flash,lean,damage,warp;
vec2 project(vec3 pp){
 pp-=camera;return rot(roll)*(pp.xy/pp.z-vec2(0.,tilt))*lens*.5;
}
vec2 nozzle(float s,float h,float z){
 vec3 pp=vec3(.77*s,h,z);
 pp.xy=rot(lean)*pp.xy;pp.xz=rot(-lean*.83)*pp.xz;
 return project(pp+body);
}
void main(){
 vec2 q=uv-.5;
 vec2 a=q*vec2(aspect,1.);
 vec2 p=rot(-roll)*a*2./lens;p.y+=tilt;
 vec2 v=uv;
 float r=length(a);
 vec2 shift=q*(.0014+.004*boost)*r;
 vec3 c=texture(scene,v).rgb;
 c.r=texture(scene,v+shift).r;c.b=texture(scene,v-shift).b;
 vec3 halo=texture(bloom,v).rgb;
 c+=halo*.64+texture(small,v).rgb*.94;
 if(boost>.005){
  vec3 streak=vec3(0.);
  for(int j=1;j<8;j++)streak+=texture(bloom,v-q*.023*float(j)).rgb;
  c+=streak*.26*boost*smoothstep(.12,.53,r);
 }
 if(body.z>2.)for(int i=-1;i<=1;i+=2){
  float side=float(i);
  vec2 tip=nozzle(side,.171,-2.185);
  vec2 dxy=a-tip;
  vec2 axis=normalize(tip-project(vec3(body.x-.9*lean,body.y+.25,body.z+7.)));
  float v=dot(dxy,axis),h=abs(dot(dxy,vec2(-axis.y,axis.x)));
  float w=lens*.029/(body.z-2.)*5.3;
  float burn=max(0.,v)/(.042+boost*.265);
  float jet=exp(-burn*1.56)*smoothstep(-.007,.0,v);
  float tail=exp(-pow(h/(w*(1.+burn*.24)),2.));
  c+=jet*tail*mix(vec3(.015,.48,1.45),vec3(.042,1.3,2.4),boost);
  c+=jet*exp(-h*415.)*vec3(.61,1.8,1.9);
  c+=.65*exp(-length(dxy)*36.)*cyan;
  vec2 brake=a-nozzle(side,.542,-2.14);
  c+=vec3(1.,.0,.073)*(.69*exp(-length(brake)*31.)+.52*exp(-abs(brake.x)*12.-abs(brake.y)*610.));
 }
 vec2 center=project(vec3(0.,0.,2000.));
 vec2 ra=a-center;
 float theta=atan(ra.y,ra.x);
 for(int i=0;i<3;i++){
  float b=float(i),u=theta*(68.+b*29.);
  float R=length(ra);
  float k=hash(vec2(floor(u),b));
  float seg=fract(log(.03+R)*1.7-time*(1.65+k*1.2+b*.35)-speed*.029+k*43.);
  float dash=smoothstep(.891-.16*boost,.995,seg)*(1.-smoothstep(.0,.038,abs(fract(u)-.5)));
  c+=mix(cyan,vec3(1.,.44,.62),k)*dash*smoothstep(.06,.44,R)*(.22+boost*1.18);
 }
 c*=.95+boost*.1;
 c=1.-exp(-c*1.31);
 c=pow(c,vec3(1.23,1.17,1.08));
 c*=1.-.44*smoothstep(.23,1.17,r);
 c+=(hash(gl_FragCoord.xy+fract(time)*160.)-.5)*.029;
 c=mix(c,c.brg*vec3(1.05,.94,1.1),storm*.21);
 c+=vec3(.74,0.,.043)*damage*smoothstep(.15,.57,r);
 c+=vec3(.0,.54,.88)*warp*smoothstep(.14,.59,r);
 frag=vec4(c+flash,1);
}`;
function program(vs,fs){
 let p=gl.createProgram();
 for(let [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
  let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
  gl.attachShader(p,s)
 }
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 let loc={};for(let j=0;j<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);j++){let n=gl.getActiveUniform(p,j).name;loc[n]=gl.getUniformLocation(p,n)}
 return {p,loc}
}
let meshProg=program(VS,FS),street=program(SCREEN,COMPOSE),blurProg=program(SCREEN,BLUR),grade=program(SCREEN,GRADE);
function texture(){
 let t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
 for(let k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 return t
}
const glyph=texture();
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas());gl.generateMipmap(gl.TEXTURE_2D);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
let layers=[],width,height;
function target(w,h,z=false){
 let tex=texture(),fb=gl.createFramebuffer(),db;
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
 if(z){
 db=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,db);
 gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,db)
 }
 layers.push({tex,fb,db,w,h})
}
function resize(w,h){
 for(let {tex,fb,db} of layers){gl.deleteTexture(tex);gl.deleteFramebuffer(fb);if(db)gl.deleteRenderbuffer(db)}
 layers=[];width=cvs.width=w;height=cvs.height=h;
 target(w>>1,h>>1,true);target(w,h,true);target(w>>2,h>>2);target(w>>2,h>>2);target(w>>4,h>>4);target(w>>4,h>>4)
}
function bind(i){let a=layers[i];gl.bindFramebuffer(gl.FRAMEBUFFER,a?a.fb:null);gl.viewport(0,0,a?a.w:width,a?a.h:height)}
let params={};
function use({p,loc},textures={},extra={}){
 gl.useProgram(p);
 let unit=0;
 for(let [n,l] of Object.entries(loc)){
  let v=extra[n]??params[n];
  if(n in textures){
   gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,textures[n]);gl.uniform1i(l,unit++)
  }else if(v!=null){
   if(typeof v==='number')gl.uniform1f(l,v);
   else if(v.length===2)gl.uniform2fv(l,v);else gl.uniform3fv(l,v)
  }
 }
}
function post(prog,dest,source,values={},more={}){
 bind(dest);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
 use(prog,{scene:layers[source].tex,...more},values);gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLES,0,3)
}
function mesh([vao,n]){gl.bindVertexArray(vao);gl.drawArrays(gl.TRIANGLES,0,n)}
function objects(mirror){
 gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 use(meshProg,{tex:glyph},{mirror});
 let {obj,distZ}=meshProg.loc;
 gl.uniform1i(obj,0);
 let offset=-(params.speed%size),path=params.sceneID===1?bridge:params.sceneID===2?tube:town;
 drawRoad(path,offset);
 if(offset< -size+176)drawRoad(path,offset+size);
 gl.uniform1i(obj,1);
 if(!params.pov)mesh(racer);
 gl.uniform1i(obj,2);drawActors(mirror)
}
function render(shot){
 params=shot;
 bind(0);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);objects(-1);
 post(street,1,0);objects(1);
 let pass=(i,j,dx,dy,t)=>post(blurProg,j,i,{stepUV:[dx/width,dy/height],limit:t});
 pass(1,2,2.3,0,.47);pass(2,3,0,3.5,0);pass(3,4,10,0,0);pass(4,5,0,13,0);
 post(grade,-1,1,{},{bloom:layers[3].tex,small:layers[5].tex})
}
const chrome=[.125,.15,.24],metal=[.054,.055,.11],ivory=[.56,.57,.61],pure=[1,1,1],hot=[2.55,.085,.09];
function panel(points,z,thick,color,shade=metal){
 const a=points.map(([x,y])=>[x,y,z]),b=points.map(([x,y])=>[x,y,z+thick]);
 for(let i=1;i<a.length-1;i++)quad(a[0],a[i],a[i+1],a[0],color);
 for(let i=0;i<a.length;i++){let j=(i+1)%a.length;quad(a[i],a[j],b[j],b[i],shade)}
}
function disk(r1,r2,z1,z2,n,color,broken=1,offset=0){
 for(let i=0;i<n;i++){
  let a=TAU*i/n+offset,b=a+broken*TAU/n;
  quad([r1*cos(a),r1*sin(a),z1],[r1*cos(b),r1*sin(b),z1],[r2*cos(b),r2*sin(b),z2],[r2*cos(a),r2*sin(a),z2],typeof color==='function'?color(i):color)
 }
}
function mainHull(){
 disk(2.02,2.07,.24,1.7,12,steel);
 disk(2.04,1.55,.24,-.52,12,i=>i%2?chrome:metal);
 disk(1.58,1.35,-.51,-.16,48,ink);
 disk(1.35,.01,-.16,-.15,36,ink);
 for(let s of [-1,1]){
  let poly=(p,z,t,col)=>panel(p.map(([x,y])=>[x*s,y]),z,t,col);
  poly([[.45,1.66],[2.61,2.35],[2.2,1.28],[1.83,.84]],-.51,1.3,steel);
  poly([[1.5,1.52],[2.52,2.24],[1.96,1.36]],-.52,.18,hot);
  poly([[1.52,.2],[2.6,.69],[2.08,-1.38],[.74,-2.12]],-.51,1.8,metal);
  poly([[1.62,-.16],[2.31,.33],[1.87,-1.25],[1.07,-1.59]],-.53,.1,chrome);
  for(let i=0;i<5;i++)front(s*(1.9-i*.076),-.34-i*.18,-.61,.36,.074,i%2?ink:red)
 }
 return flush()
}
function wing(){
 panel([[0,.61],[2.35,1.12],[4.8,.73],[2.34,-.94],[.32,-.55]],0,1.34,metal);
 panel([[0,.35],[2.14,.9],[3.84,.83],[1.97,-.34],[.36,-.45]],-.14,.15,chrome);
 panel([[.08,.02],[2.1,.37],[3.87,.8],[2.04,.12]],-.23,.1,hot);
 panel([[.6,.53],[1.64,1.29],[5.3,1.41],[2.18,.76]],-.22,.5,ivory);
 panel([[1.36,1],[5.83,1.78],[5.13,1.22],[1.45,.85]],-.29,.6,steel);
 panel([[1.82,1.02],[5.81,1.76],[3.6,1.21]],-.31,.1,red);
 for(let j=0;j<5;j++){
  let x=1.2+j*.56,y=-.39+j*.234;
  panel([[x,y],[x+.49,y+.2],[x+1.92,y-.74],[x+.34,y-.89]],.08,.44,chrome);
  panel([[x+.13,y],[x+.24,y],[x+.44,y-.8],[x+.34,y-.86]],.04,.06,red);
  front(x+.42,y-.28,-.22,.31,.066,gold)
 }
 for(let i=0;i<7;i++)front(.32+i*.14,.37+i*.041,-.38,.081,.21,ink);
 disk(.675,.45,-.49,-.67,10,metal);disk(.45,.39,-.67,-.68,16,red,.8);disk(.39,.0,-.68,-.69,12,ink);
 return flush()
}
const shell=mainHull(),blade=wing();
disk(1.71,1.58,-.65,-.72,24,red,.75);
disk(1.48,1.17,-.78,-.83,12,i=>i%2===0?chrome:ivory,.82);
disk(1.15,1.09,-.82,-.84,48,gold,.6);
disk(.97,.57,-.86,-.66,9,metal,.9);disk(.91,.85,-.89,-.92,18,red,.75);
const bezel=flush();
disk(1,.0,0,0,32,pure);const ball=flush();
disk(1,.973,0,.02,72,pure);const circle=flush();
disk(1,.937,0,.01,40,pure,.53);const scaleRing=flush();
front(0,-.5,-.5,1,1,pure);front(0,-.5,.5,1,1,pure);
side(-.5,-.5,0,1,1,pure);side(.5,-.5,0,1,1,pure);
flat(0,-.5,0,1,1,pure);flat(0,.5,0,1,1,pure);
const brick=flush();
panel([[0,1],[.76,0],[0,-1],[-.76,0]],-.04,.1,pure);const shard=flush();
const ident=new Float32Array(9);
function place(geo,x,y,z,sx=1,sy=sx,sz=sx,col=pure,a=0,pitch=0){
 const l=meshProg.loc,c=cos(a),s=sin(a),p=cos(pitch),q=sin(pitch);
 ident.set([c*sx,s*sx,0,-s*p*sy,c*p*sy,q*sy,s*q*sz,-c*q*sz,p*sz]);
 gl.uniformMatrix3fv(l.pose,false,ident);gl.uniform3f(l.body,x,y,z);gl.uniform3fv(l.dye,col);mesh(geo)
}
function beam(x,y,z,X,Y,Z,w,col){
 const l=meshProg.loc,dx=X-x,dy=Y-y,dz=Z-z,d=hypot(dx,dz)||1,k=hypot(dx,dy,dz)||1;
 ident.set([w*dz/d,0,-w*dx/d,-w*dx*dy/d/k,w*d/k,-w*dz*dy/d/k,dx,dy,dz]);
 gl.uniformMatrix3fv(l.pose,false,ident);gl.uniform3f(l.body,(x+X)/2,(y+Y)/2,(z+Z)/2);gl.uniform3fv(l.dye,col);mesh(brick)
}
const tube=express(true),bridge=express(false);
const mint=[.13,1.9,.62],yellow=[2.4,1.3,.053],cyanLite=[.19,.87,.99],violet=[.92,.16,2.55];
const solidRed=[2.1,.046,.055];
let game;
function box(x,y,z,w,h,d,c,a=0){place(brick,x,y,z,w,h,d,c,a)}
function jet(x,y,z,col=ice){
 for(let i of [-1,1]){box(x+i*.72,y,z-.17,.42,.19,.13,col);box(x+i*.72,y,z-.63,.28,.126,1.07,mul(col,.41))}
}
function obstacle(o,pz,t){
 let x=o.x,z=o.z+pz,y=1.18,k=o.type;
 if(k==='wall'){
  box(x,.71,z,2.87,1.42,1.04,metal);
  for(let i of [-1,1]){
   box(x,.73,z-.56,.155,1.64,.1,hot,.86*i);
   box(x+i*1.28,.71,z-.55,.12,1.37,.11,red)
  }
  box(x,1.45,z,2.76,.1,1.05,red)
 }else if(k==='gate'){
  place(circle,x,1.62,z,1.89,1.79,1,ice);
  place(scaleRing,x,1.62,z,2.1,2,1,blue,t*1.2);
  for(let i of [-1,1])box(x+i*1.83,1.32,z,.18,2.62,.31,ice);
  place(shard,x,1.49,z,.71,.86,1,ice);
  place(shard,x,1.49,z-.08,.49,.61,1,ink)
 }else if(k==='pad'){
  for(let i=0;i<4;i++)for(let s of [-1,1])beam(x,.085,z+1.23+i*1.52,x+s*1.54,.085,z+i*1.52,.24,i%2?ice:white);
  for(let i of [-1,1]){box(x+1.59*i,.055,z+2.85,.08,.093,6.5,ice);box(x+1.59*i,.49,z,.096,.93,.15,ice)}
 }else if(k==='fence'){
  for(let i=0;i<5;i++){
   let v=-6.25+i*3.12;
   box(v,.76,z,3.11,1.49,.69,metal);
   for(let j of [-1,1])box(v+j*.34,.8,z-.42,.21,1.43,.12,hot,.62*j)
  }
  box(0,1.57,z,15.6,.2,.61,red);
  box(0,.12,z-.42,15.6,.096,.12,gold)
 }else{
  let c=k==='repair'?mint:k==='gold'||k==='key'?yellow:k==='charge'?lilac:ice;
  let s=k==='gold'?.71:1;
  y+=.16*sin(t*3+x);
  place(scaleRing,x,y,z,s*1.07,s*1.07,1,c,t*1.14);
  if(k==='repair'){for(let a of [0,PI/2])box(x,y,z,.33,1.55,.21,c,a)}
  else{
   place(shard,x,y,z,.78*s,.89*s,1,c,-.087*sin(5*t));
   place(shard,x,y,z-.071,.48*s,.57*s,1,ink);
   place(shard,x,y,z-.141,.19*s,.28*s,1,white)
  }
 }
}
function eye(x,y,z,k,col,a){
 place(ball,x,y,z,k,k,1,ink);
 place(circle,x,y,z-.03,k*.91,k*.91,1,col);
 place(ball,x,y,z-.08,k*.69,k*.69,1,col);
 place(ball,x,y,z-.12,k*.32,k*.52,1,ink);
 place(shard,x,y,z-.15,k*.23,k*.45,1,white,a*.22)
}
function boss(o,g){
 let x=o.x,y=o.y,z=params.base+o.z,t=g.t,c=o.shield?blue:o.hit>0?white:o.type==='shell'?yellow:o.type==='twin'?violet:o.type==='node'?gold:hot;
 let u=o.hit>0?1.54:1,tw=o.type==='twin',arm=o.type==='shell',sz=tw?.72:1;
 const spin=g.t*.83+.27*sin(g.t*3);
 if(o.type==='node'){
   place(bezel,x,y,z,.81,.81,.8,pure,-spin);
   place(scaleRing,x,y,z-.52,1.61,1.61,1,c,spin);
   eye(x,y,z-.83,.85,c,-spin);
   let b=g.targets[2];
   beam(b.x,b.y,params.base+b.z,x,y,z,.16,red);
   return
 }
 place(shell,x,y,z,sz,sz,sz,[u,u,u],.11*sin(t*2));
 if(arm){
   for(let j=0;j<8;j++){
     let a=j*PI/4+t*.43,r=2.46+(o.shield?0:.64);
     let q=x+cos(a)*r,v=y+sin(a)*r;
     box(q,v,z,1.06,1.93,1.8,chrome,a);box(q,v,z-1,.18,1.66,.19,c,a)
   }
   for(let j of [-1,1]){
    box(x+j*4.66,y,z+.36,2.25,4.1,3,steel,-j*.16);box(x+j*4.62,y,z-1.18,1.93,2.64,.12,chrome,-j*.16);
    for(let i=-2;i<=2;i++)box(x+j*4.62,y+.45*i,z-1.28,1.67,.139,.13,c,j*.21)
   }
 }else{
   for(let i of [-1,1])for(let j of [-1,1]){
    let tilt=i*j*(.31+.16*cos(t*1.9)+(g.target!==null?.2:0));
    let k=tw?.56:j===1?1:.78;
    if(tw&&i!==o.direction)k*=.29;
    if(!tw&&g.targets.length===3&&g.targets[i<0?0:1].hp===0)k*=.58;
    place(blade,x+1.73*sz*i,y+j*.54,z+.27,i*k,j*k,sz,tw?[.45,.68,1.7]:pure,tilt,.12*sin(t*2.1)*j)
   }
 }
 place(bezel,x,y,z,sz,sz,sz,pure,spin);
 place(scaleRing,x,y,z-.34,2.21*sz,2.21*sz,1,c,-spin*.7);
 eye(x,y,z-.87,.91*sz,c,spin);
 if(o.shield){
  place(circle,x,y,z-1.1,1.94*sz,1.94*sz,1,blue);
  for(let j=-2;j<=2;j++)box(x,y+j*.5*sz,z-1.15,2.56*sz,.059,.1,cyanLite,.22)
 }
}
function drawTarget(g,o){
 let x=o.x,y=o.y,z=params.base+o.z,t=g.t,a=sin(t*4+o.phase);
 if(['twin','shell','node','boss'].includes(o.type)){boss(o,g);return}
 if(o.type==='truck'){
  place(drones,x,y-.98,z,1.35,1.98,1.34,[1,.67,.63]);
  box(x,1.55,z-1.96,2.4,2.26,.52,chrome);
  box(x,1.55,z-2.26,2.26,2.1,.2,ink);
  for(let s of [-1,1]){box(x+s*1.19,y,z-2.38,.122,2.1,.14,red);
   for(let i=0;i<3;i++)box(x+s*.33,y+.44-i*.52,z-2.43,.15,.91,.12,o.z<16.8?yellow:red,s*.91)}
  jet(x,.72,z-2.22,hot);return
 }
 if(o.type==='rocket'){
  place(shard,x,y,z,.72,1.29,1,hot,a*.14);
  place(ball,x,y,z-.14,.38,.38,.08,yellow);place(scaleRing,x,y,z-.2,1.1,1.1,1,hot,t*3);
  beam(x,y,z,x,y+.64,z+6,.22,red);return
 }
 let mask=o.type==='mask',c=o.hit>0?white:mask?(o.shield?blue:yellow):o.type==='hunter'?violet:hot;
 place(shell,x,y,z,.56,.51,.56,[1,1,1],a*.16);
 for(let i of [-1,1]){
  box(x+i*1.14,y,z,.4,1.64,.87,steel,i*(mask?.5:.23));
  box(x+i*1.14,y,z-.512,.15,1.51,.12,c,i*(mask?.5:.23))
 }
 eye(x,y,z-.68,.79,c,a);
 place(scaleRing,x,y,z-.65,1.25,1.25,1,c,t*.87)
}
function drawActors(mirror){
 const g=game,px=g.x,pz=params.base,t=g.t;
 let x=g.bx,y=g.by,z=g.bz+pz;
 if(g.mode===0){
  boss({type:'boss',x:.58*sin(t*.83),y:5.76+.41*sin(t*1.5),z:13.42,shield:0},g)
 }
 if(!g.kill){
  for(let i=0;i<g.targets.length;i++){
   const o=g.targets[i];
   if(o.hp<=0)continue;
   drawTarget(g,o);
   let xx=o.x,yy=o.y,zz=pz+o.z-1.4;
   if(g.focus===i&&g.aim>.15){
    let r=o.type==='truck'?1.4:champions.includes(g.kind)?1.64:1.02;
    for(let s of [-1,1])for(let j of [-1,1]){
      box(xx+r*s,yy+r*j,zz,.54,.067,.06,ice);box(xx+(r+.23)*s,yy+(r-.22)*j,zz,.06,.47,.065,ice)
    }
   }
   if(o.type==='mask'&&!o.shield){
    for(let i of [-1,1])box(xx+i*.22,yy+1.84,zz,.14,.73,.09,yellow,-i*.74)
   }
   if(o.type==='hunter'&&o.latch<1.97){
     beam(xx,yy,zz,g.x*.68,2.14,pz+7,.05+g.impact*.36,violet)
   }
  }
  if(!g.targets.length&&g.mode>0){
   let s=g.kind==='relay'?1:.69;
   place(bezel,x,y,z,s,s,s,pure,t*.65);eye(x,y,z-.91,s*.78,g.target===null?blue:red,t);
   for(let j of [-1,1])place(blade,x+j*1.12*s,y,z+.2,j*.56*s,.48*s,.54,[.3,.56,1.14],j*.13)
  }
  if(g.kind==='rescue'){
   place(drones,g.x*.68,1.71,pz+7,.97,.97,1,[.51,2.1,1.8]);
   box(g.x*.68,2.18,pz+5.28,1.81,.75,.13,ink);
   for(let i of [0,PI/2])box(g.x*.68,2.18,pz+5.18,.16,.63,.13,mint,i)
  }
  if(g.kind==='race'){
   let distance=pz-g.lead;
   if(distance>1&&distance<150){
    place(racer,-3.4*cos(g.t*.77),.56,distance,1,1,1,[1.65,1.28,.08],.12*cos(g.t));
    box(-3.4*cos(g.t*.77),1.65,distance,2.41,.14,.18,yellow)
   }
   if(g.bossHP<130){
    let v=pz+g.bossHP;
    for(let s of [-1,1])box(s*7.12,3.7,v,.35,7.5,.49,ice);
    for(let i=0;i<24;i++)for(let j=0;j<2;j++)box(-6.9+i*.6,7+j*.6,v,.61,.61,.45,(i+j)%2?white:ink)
   }
  }
 }else{
  let k=g.kill;
  if(champions.includes(g.kind))for(let i=0;i<10;i++){
   let r=i*2.4,d=2.3+7*k;
   place(blade,x+d*cos(r),y+d*sin(r)-5*k*k,z+6*cos(r*2)*k,.65,.63,.61,metal,r+2*k,i+k)
  }
  if(k<1.5){
   let rr=1+9*k;
   place(circle,x,y,z-1,rr,rr,1,ice);place(scaleRing,x,y,z-1.1,rr*.8,rr*.8,1,gold,k*2);
   if(k<.57)place(ball,x,y,z,5*sin(k/.57*PI),5*sin(k/.57*PI),1,white)
  }
 }
 for(let o of g.items)obstacle(o,pz,t);
 if(g.target!==null||g.burst){
  let src=g.targets[g.shooter];
  let from=src&&src.hp?[src.x,src.y,pz+src.z-1]:[x,y,z-.91];
  for(let l of g.lasers){
   let c=g.burst&&g.reflected?ice:hot;
   beam(...from,l,.76,pz,.049+.095*cl(1-g.laser/g.charge)+.88*g.burst,c);
   for(let side of [-1,1]){
    let off=g.net?1.87:1.36;
    box(l+side*off,.073,pz+5,.095,.044,18,c);
    for(let i=0;i<6;i++)box(l+side*(off-.25),.081,pz-2+(i+t*5%1)*2.25,.55,.03,.22,c)
   }
   let rr=max(.43,1.38*cl(g.laser/g.charge));place(circle,l,.11,pz,rr,rr,1,c,0,PI*.5)
  }
 }
 for(let s of g.shots)for(let j of [-1,1]){
  let q=s.age/.15,start=s.x+.74*j,a=max(0,q-.29);
  beam(mix(start,s.X,a),mix(1.13,s.Y,a),mix(pz+1,s.Z+pz-1,a),mix(start,s.X,q),mix(1.13,s.Y,q),mix(pz+1,s.Z+pz-1,q),s.big?.232:.127,s.big?yellow:ice)
 }
 if(g.dash>0||g.hit>.4||g.ult>0)for(let i=0;i<3;i++){
  const a=t*6+i*PI/3;
  place(scaleRing,px,1.01,pz,1.95,2.63,1,g.dash>0?ice:g.ult>0?violet:red,a,.97)
 }
 if(g.emp>0){
  let r=1+22*(1-g.emp);
  place(circle,px,1,pz,r,r,.27,ice,0,PI*.5);place(circle,px,2,pz+r*.71,r*.61,r*.61,1,violet,t)
 }
 if(mirror>0)for(let p of g.sparks){
   let [X,Y,Z,vx,vy,vz,w,col]=p;
   beam(X,Y,pz+Z,X+vx*.048,Y+vy*.048,pz+Z+vz*.048,min(.08,w*.4),[ice,gold,mint][col])
 }
}
function paint(g,view){
 game=g;
 const mixin=g.mode===0,cam=shotParams(g,width,height,view);
 render(cam)
}
return {paint,resize,gl:true}
}
function shotParams(g,w,h,view){
 let a=w/h,port=a<1.03,t=g.t;
 let pov=view===1,dir=view===2,b=g.bank,base=pov?1.56:dir?(port?10.3:10.1):port?9.4:8.48;
 let shake=g.shock*.106,dx=sin(64*t)*shake,dy=cos(51*t)*shake;
 let camera=[g.x*(port?.82:.58)+dx,port?4.26:3.93,0];
 if(dir)camera=[g.x*.51+(port?1.2:3.12)*sin(.87*t)+dx,5.39+1.61*sin(.53*t)+dy,0];
 if(pov)camera=[g.x+dx,1.62+dy,0];
 if(!port&&g.mode===0)camera=[-4.85,3.36,0];
 let boost=cl((g.v-45)/38);
 let tilt=pov?.108:dir?-.069:port?.04:.018;
 let lens=(port?min(1.14,a*2):min(1.42,1.12*a))-.122*boost;
 let storm=g.scene===4?.94:g.stage===2&&g.kind==='twins'?.69:0;
 return {time:t,speed:g.m,boost,aspect:a,pov,base,lens,roll:b*.26+.036*g.shock*sin(61*t),tilt:tilt+dy*.035,phase:1,wet:1,
 body:[g.x,.53+.068*sin(5*t),base],camera,lean:b,flash:g.flash*.6,damage:cl((g.hit-1.18)*2.8),warp:g.dash*1.15,sceneID:g.scene,storm,bend:.00252*sin(g.m*.0038)}
}
//NEXT
