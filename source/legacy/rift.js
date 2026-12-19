'use strict';
const cvs=document.getElementById('city'), gl=cvs.getContext('webgl2',{antialias:false,alpha:false,depth:true,preserveDrawingBuffer:false});
if(!gl){document.body.innerHTML='<p style="color:white;padding:32px">请在支持 WebGL 2 的浏览器中开启图形加速，或直接观看视频版《夜驰》。</p>';throw Error('WebGL 2 unavailable')}
const {sin,cos,PI,abs,min,max,floor,hypot}=Math, TAU=PI*2;
let seed=731;
function rnd(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const pick=a=>a[floor(rnd()*a.length)],mix=(a,b,u)=>a+(b-a)*u,cl=x=>min(1,max(0,x)),smooth=x=>cl(x)**2*(3-2*cl(x));
const colors=['#ff215b','#19faff','#ff478e','#ffae55','#66bbff','#f732ff','#93fff2','#ff4229'];
const signs=['霓虹','长夜電玩','雾都','落日唱片','义体诊所','磁浮','梦境旅社','極速','夜航','不夜城','山海','零点酒场','电波','九龙','光年','無界'];
function atlas(){
 let a=document.createElement('canvas');a.width=4096;a.height=4096;
 let c=a.getContext('2d');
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
 return flush()
}
const town=city();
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
uniform float time,aspect,lens,roll,tilt,speed,boost,phase,wet,storm,bend;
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
 if(body.z>0.)for(int i=-1;i<=1;i+=2){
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
 let offset=-(params.speed%size);
 gl.uniform1f(distZ,offset);mesh(town);
 if(offset< -size+165){gl.uniform1f(distZ,offset+size);mesh(town)}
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
const lane=3.68;
const clip=(x,a,b)=>min(b,max(a,x));
let sound=()=>{},stageName=['追猎','封锁','日蚀'],maxHP=116;
function fresh(mode=0){
 return {mode,t:0,m:0,x:0,v:0,bank:0,dash:0,cd:0,hp:5,clock:65,clear:0,shots:[],sparks:[],items:[],laser:1.7,charge:0,target:null,lasers:[],burst:0,reflected:false,until:2.25,order:0,attack:0,hit:0,shock:0,spark:0,bossHP:maxHP,stage:0,kill:0,bx:0,by:5.9,bz:14,aim:0,rapid:0,streak:0,best:0,score:0,parries:0,msg:'',display:0,flash:0,tag:0,recovery:0,slow:0}
}
let game=fresh();
function label(g,msg,n=.91){g.msg=msg;g.display=n}
function bits(g,x,y,z,n,c){
 for(let i=0;i<n;i++){
  let r=i*2.399+g.t,k=3+8*abs(sin(13*r));
  g.sparks.push([x,y,z,k*cos(r),k*sin(r),-2-8*abs(cos(7*r)),.27+.43*abs(cos(r*39)),c])
 }
}
function harm(g){
 if(g.hit>0||g.dash>0)return;
 g.hp--;g.hit=1.45;g.streak=0;g.shock=.85;g.slow=.19;
 bits(g,g.x,1,0,34,gold);label(g,'装甲受损  −1');sound('ouch')
}
function strike(g,n){
 if(g.bossHP<=0)return;
 g.bossHP=max(0,g.bossHP-n);g.spark=.078;g.streak++;g.best=max(g.best,g.streak);
 g.score+=n*100+min(20,g.streak)*10;
 bits(g,g.bx,g.by,g.bz-1,n>1?42:7,n>1?ice:gold);
 if(!g.bossHP){
  g.mode=2;g.kill=.001;g.shock=1;g.flash=.85;g.slow=.55;g.target=null;g.items=[];g.burst=0;
  g.score+=g.hp*600+floor(g.clock)*80;bits(g,g.bx,g.by,g.bz,132,gold);sound('win')
 }else if(g.stage<2&&g.bossHP<=maxHP*(2-g.stage)/3){
  g.stage++;g.flash=.22;g.recovery=.62;bits(g,g.bx,g.by,g.bz,36,red);sound('stage')
 }
}
function advance(g,input,dt){
 if(g.mode===3||g.mode===4)return;
 let live=g.mode===1;
 g.slow=max(0,g.slow-dt);
 let delta=dt*(g.slow>0?.36:1);
 g.t+=delta;
 if(g.mode===2){g.kill+=dt;if(g.kill>2.42)g.mode=3}
 let t=g.t;
 for(let k of ['dash','cd','burst','hit','spark','display','rapid','recovery'])g[k]=max(0,g[k]-delta);
 g.shock*=Math.exp(-delta*5);g.flash*=Math.exp(-delta*9);
 let goal=live?input.x:0;
 if(!g.kill){
   let amp=g.stage===0?2.1:g.stage===1?3.38:3.95;
   g.bx=amp*sin(t*.88)*cos(t*.43)+.41*sin(t*2.21);
   g.by=5.35+.54*sin(t*1.67)+.17*cos(4*t);
   g.bz=13.65+1.7*sin(t*.72)-1.7*g.burst;
 }
 if(live&&input.fire&&g.cd<=0){
  g.dash=.54;g.cd=2.88;g.flash=.15;g.shock=.19;sound('dash')
 }
 let follow=1-Math.exp(-delta*(g.dash>0?19:10));
 g.x=mix(g.x,clip(goal,-4.72,4.72),follow);
 g.bank=mix(g.bank,clip((goal-g.x)*.155,-.205,.205),1-Math.exp(-delta*9));
 g.v=mix(g.v,g.dash>0?83:g.kill?24:38+g.stage*5,1-Math.exp(-delta*7));
 g.m+=delta*g.v;
 for(let p of g.sparks){
  p[0]+=p[3]*delta;p[1]+=p[4]*delta;p[2]+=p[5]*delta;p[4]-=delta*12;p[6]-=delta
 }
 g.sparks=g.sparks.filter(p=>p[6]>0&&p[1]>0);
 g.shots=g.shots.filter(s=>(s.age+=delta)<.137);
 if(!live)return;
g.clock-=dt;g.laser-=delta;g.until-=delta;
 if(g.laser<=0&&g.target===null){
  g.charge=1.48-g.stage*.18;g.laser=g.charge;
  g.target=clip(g.x,-4.4,4.4);g.lasers=[g.target];
  if(g.stage===2)g.lasers.push(g.target>0?min(g.target-3.45,-1.6):max(g.target+3.45,1.6));
  sound('lock')
 }else if(g.laser<=0){
  let d=min(...g.lasers.map(x=>abs(g.x-x)));
  g.reflected=g.dash>0&&d<1.65;g.burst=.34;g.target=null;g.attack++;g.laser=2.9-.48*g.stage;
  if(g.reflected){
   g.parries++;g.flash=.38;g.slow=.35;g.shock=.33;g.score+=1400;
   label(g,'完美反击  +1400',1.14);sound('parry');strike(g,10);
  }else if(d<1.26){harm(g)}
  else{g.score+=200;label(g,'闪避  +200',.58);sound('miss')}
 }
 if(g.mode!==1)return;
 if(g.until<=0){
  let j=g.order++,safe=[0,1,-1,0,-1,1,0,1,-1][j%9];
  for(let k of [-1,0,1]){
   if(k===safe)g.items.push({x:k*lane,z:96,pickup:true});
   else if(g.stage>0||j%2===0||k===0)g.items.push({x:k*lane,z:96,pickup:false})
  }
  g.until=3.05-g.stage*.48;
 }
for(let o of g.items){
  o.z-=g.v*delta;
  if(o.z<1.62&&!o.done){
    o.done=true;
    if(abs(o.x-g.x)<1.57){
     if(o.pickup){
       g.cd=0;g.score+=450;g.tag++;if(g.tag%3===0)g.hp=min(5,g.hp+1);
       bits(g,o.x,1,0,18,ice);label(g,g.tag%3===0?'装甲修复':'冲刺已重置',.7);sound('cell')
     }else if(g.dash>0){
       g.score+=600;bits(g,o.x,1,0,28,gold);sound('crash')
     }else harm(g);
     o.gone=true
    }
  }
 }
 g.items=g.items.filter(o=>o.z>-6&&!o.gone);
 if(g.hp<=0||g.clock<=0){g.mode=4;g.end=g.hp<=0?'装甲耗尽':'目标逃逸';sound('loss');return}
 let distance=abs(g.bx-g.x);
 g.aim=cl((1.91-distance)*1.9);
 if(distance<1.68&&g.rapid<=0){
  g.rapid=.194;
  g.shots.push({x:g.x,age:0});strike(g,1);if(!g.kill)sound('gun')
 }
}
function drawActors(mirror){
 let g=game,t=g.t,px=g.x,pz=params.base,x=g.bx,y=g.by,z=g.bz+pz;
 let charge=g.target!==null?cl(1-g.laser/g.charge):0;
 let lit=charge>.5,core=lit?hot:g.aim>.1?ice:gold;
 let broken=g.kill>0,spin=t*(.73+.21*g.stage);
 if(!broken){
  let u=g.spark>0?1.52:1;
  place(shell,x,y,z,1,1,1,[u,u,u],.13*sin(t*1.8));
  for(let i of [-1,1]){
   for(let j of [-1,1]){
    let tilt=i*j*(.28+.15*cos(t*1.9)+.22*charge);
    let factor=j===1?1:.78;
    place(blade,x+1.73*i,y+j*.54,z+.27,i*factor,j*factor,1,pure,tilt,.12*sin(t*2.1)*j)
   }
  }
  place(bezel,x,y,z,1,1,1,pure,spin+charge);
  place(scaleRing,x,y,z-.36,2.28,2.28,1,lit?red:chrome,-spin*.7);
  place(ball,x,y,z-.77,.89,.89,1,ink);
  place(circle,x,y,z-.81,.75,.75,1,core);
  place(ball,x,y,z-.84,.62+.06*sin(t*4),.62,1,core);
  place(ball,x,y,z-.865,.33,.48,1,ink);
  place(shard,x,y,z-.9,.23,.46,1,white);
  if(g.spark>0)place(circle,x,y,z-1,1+(1-g.spark/.078)*1.18,1+(1-g.spark/.078)*1.18,1,ice);
  for(let i=0;i<4;i++){
    let b=i*PI/2-spin;
    place(shard,x+cos(b)*2.45,y+sin(b)*2.45,z-.27,.085,.26,1,core,b+PI/2)
  }
 }else{
  let k=g.kill;
  for(let i=0;i<10;i++){
   let r=i*2.4,d=2.3+7*k;
   place(blade,x+d*cos(r),y+d*sin(r)-5*k*k,z+6*cos(r*2)*k,.65,.63,.61,metal,r+2*k,i+k)
  }
  if(k<1.5){
   let rr=1+9*k;
   place(circle,x,y,z-1,rr,rr,1,ice);
   place(scaleRing,x,y,z-1.1,rr*.8,rr*.8,1,gold,k*2);
   if(k<.57)place(ball,x,y,z,5*sin(k/.57*PI),5*sin(k/.57*PI),1,[3,1.6,.28])
  }
 }
 for(let o of g.items){
  let Z=pz+o.z;
  if(o.pickup){
   place(shard,o.x,1.18,Z,.79,.96,1,ice,-.087*sin(5*t));
   place(shard,o.x,1.18,Z-.061,.46,.54,1,ink);
   place(shard,o.x,1.18,Z-.111,.18,.26,1,white);
   place(scaleRing,o.x,1.18,Z,1.18,1.18,1,cyanLite,t*1.32)
  }else{
   place(brick,o.x,.71,Z,2.72,1.42,1.04,metal);
   for(let i of [-1,1]){
    place(brick,o.x, .73,Z-.56,.155,1.64,.1,hot,.86*i);
    place(brick,o.x+i*1.23,.71,Z-.55,.12,1.37,.11,red)
   }
   place(brick,o.x,1.45,Z,2.71,.1,1.05,red)
  }
 }
if(g.target!==null||g.burst){
  for(let l of g.lasers){
   let c=g.burst&&g.reflected?ice:hot;
   beam(x,y,z-.91,l,.76,pz,.023+.058*charge+.54*g.burst,c);
   for(let side of [-1,1]){
    place(brick,l+side*1.24,.073,pz+5,.097,.044,21,c);
    for(let i=0;i<7;i++)place(brick,l+side*.98,.081,pz-2+(i+t*5%1)*2.25,.55,.03,.22,c)
   }
   let rr=1.23*(1-.5*charge);place(circle,l,.109,pz,rr,rr,1,c,0,PI*.5)
  }
 }
 for(let s of g.shots)for(let sign of [-1,1]){
  let q=s.age/.137,start=s.x+.74*sign,a=max(0,q-.26);
  beam(mix(start,x,a),mix(1.13,y,a),mix(pz+1,z-1,a),mix(start,x,q),mix(1.13,y,q),mix(pz+1,z-1,q),.118,ice)
 }
 if(g.dash>0||g.hit>.05)for(let i=0;i<3;i++){
  let a=t*6+i*PI/3;
  place(scaleRing,px,1.01,pz,1.85,2.51,1,g.dash>0?ice:red,a,.97)
 }
 if(mirror>0)for(let p of g.sparks){
   let [X,Y,Z,vx,vy,vz,w,col]=p;
   beam(X,Y,pz+Z,X+vx*.048,Y+vy*.048,pz+Z+vz*.048,min(.08,w*.4),col)
 }
}
const cyanLite=[.15,.76,.99];
function paint(g,view=0,build=1,wet=1,flash=0){
 game=g;
 const a=width/height,port=a<.9,t=g.t;
 let pov=view===1,dir=view===2,b=g.bank,base=pov?1.3:dir?(port?10.3:9.6):port?9:7.86;
 let shake=g.shock*.124,dx=sin(64*t)*shake,dy=cos(51*t)*shake;
 let camera=[g.x*(port?.78:.62)+dx,port?3.96:3.38,0];
 if(dir)camera=[g.x*.35+(port?1.35:3.62)*sin(.87*t)+dx,4.9+1.7*sin(.53*t)+dy,0];
 if(pov)camera=[g.x+dx,1.4+dy,0];
 let boost=cl((g.v-42)/40);
 let tilt=pov?.104:dir?-.081:port?.048:.02;
 let lens=(port?1.13:1.45)-.134*boost;
 if(!port&&a<1.21)lens=1.26;
 render({time:t,speed:g.m,boost,aspect:a,pov,base,lens,roll:b*.26+.036*g.shock*sin(61*t),tilt:tilt+dy*.035,phase:build,wet,
 body:[g.x,.53+.068*sin(5*t),base],camera,lean:b,flash:flash+g.flash*.62,damage:cl((g.hit-1)*2.45),warp:g.dash*1.38,
 storm:cl((maxHP*.42-g.bossHP)/13),bend:.00275*sin(g.m*.0038)});
}
//NEXT
