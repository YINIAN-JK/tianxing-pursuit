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
function side(x,y,z,w,h,col,id=-1){quad([x,y+h,z-w/2],[x,y+h,z+w/2],[x,y,z+w/2],[x,y,z-w/2],col,id)}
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
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
 vec3 p=P;
 if(obj==1){p.xy=rot(lean)*p.xy;p.xz=rot(-lean*.83)*p.xz;p+=body;}
 else p.z+=distZ;
 world=p;p.y*=mirror;p-=camera;
 depth=p.z;p.y-=tilt*p.z;
 p.xy=rot(roll)*p.xy;
 gl_Position=vec4(p.x*lens/aspect,p.y*lens,p.z*1.001-.32,p.z);
 uv=U;col=K;id=I;edge=B;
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
uniform float time,aspect,lens,roll,tilt,speed,boost,phase,wet;
uniform vec3 camera,body;
const vec3 cyan=vec3(.025,.73,1.),mag=vec3(1.,.018,.22);
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float hash(vec2 a){vec3 p=fract(a.xyx*vec3(.1031,.103,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float nz(vec2 a){vec2 i=floor(a),f=fract(a);f*=f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
`;
const COMPOSE=ENV+`
void main(){
 vec2 ratio=vec2(aspect,1.),p=rot(-roll)*((uv*2.-1.)*ratio/lens);p.y+=tilt;
 vec2 q=p-vec2(.001,.274);float d=length(q);
 vec3 sky=mix(vec3(.95,.165,.26),vec3(.216,.038,.283),smoothstep(.03,.39,p.y));
 sky=mix(sky,vec3(.012,.016,.091),smoothstep(.31,.97,p.y));
 float cl=nz(p*vec2(5,19)+time*.013)+.37*nz(p*vec2(11.,46.))+.15*nz(p*vec2(19,90));
 sky+=vec3(.18,.042,.12)*cl*cl;
 sky+=vec3(.92,.175,.042)*exp(-d*7.);
 float sun=(1.-smoothstep(.156,.158,d))*max(smoothstep(-.017,-.013,q.y),smoothstep(.1,.22,fract(q.y*51.))+.21);
 sky=mix(sky,mix(vec3(1.,.09,.09),vec3(1.6,.92,.42),smoothstep(-.13,.17,q.y)),min(1.,sun));
 sky+=vec3(.9,.31,.19)*exp(-abs(d-.181)*550.);
 sky*=mix(.22,1.,phase);
 vec2 off=vec2(0);
 float f=max(.0001,-p.y),z=camera.y/f,x=camera.x+z*p.x;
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
uniform float flash,lean;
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
 if(body.z<0.)c=mix(c,c.bgr,.84);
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
 for(let i=0;i<8;i++){
  let j=i%2,zz=((i*29+18+params.time*(j?16:11)-params.speed)%211+211)%211;
  if(zz<1.7||zz>150)continue;
  gl.uniform3f(meshProg.loc.body,(j?1:-1)*(5.76+.26*sin(i+params.time)),.46+.16*sin(params.time*2.+i)+((i==3||i==6)?4.2:0),zz);
  gl.uniform1f(meshProg.loc.lean,0);mesh(drones)
 }
 gl.uniform3fv(meshProg.loc.body,params.body);gl.uniform1f(meshProg.loc.lean,params.lean);mesh(racer)
}
function render(time,speed,boost=0,x=0,lean=0,phase=1,flash=0,shot=0,wet=1,pov=false){
 let a=width/height,portrait=a<.89;
 let lift=.535+.054*sin(5*time);
 let body=[x,lift,portrait?8.6:7.2],camera=[x*.76+shot,portrait?3.75:2.65,0];
 if(pov){body[2]=-6;camera=[x,1.58,0]}
 params={time,speed,aspect:a,lens:(portrait?1.11:1.45)-boost*.17,roll:lean*.26,tilt:portrait?.085:.045,boost,phase,flash,body,camera,lean,wet};
 bind(0);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);objects(-1);
 post(street,1,0);objects(1);
 let pass=(i,j,dx,dy,t)=>post(blurProg,j,i,{stepUV:[dx/width,dy/height],limit:t});
 pass(1,2,2.3,0,.47);pass(2,3,0,3.5,0);pass(3,4,10,0,0);pass(4,5,0,13,0);
 post(grade,-1,1,{},{bloom:layers[3].tex,small:layers[5].tex})
}
//LIVE
const $=s=>document.getElementById(s),track=$('track'),keys=new Set();
let steer=0,targetX=0,bank=0,boosted=0,throttle=false,runTime=0,meters=0,cam=false,paused=false,old=0,flare=0,playing=false,scale=1,slow=0,hand=null;
function fit(){
 let s=min(1.7,devicePixelRatio,Math.sqrt(1980000/(innerHeight*innerWidth)))*scale;
 resize(max(96,Math.round(innerWidth*s)),max(96,Math.round(innerHeight*s)))
}
window.addEventListener('resize',fit);
const hide=()=>$('hint').style.opacity='0';
if(matchMedia('(pointer:fine)').matches)$('hint').textContent='拖动或按 A / D 转向 · 空格加速 · V 切换视角';
setTimeout(hide,8000);
function turn(e){targetX=6.35*(cl(e.clientX/innerWidth)-.5)}
cvs.onpointerdown=e=>{hide();hand=e.pointerId;cvs.setPointerCapture(hand);turn(e)};
cvs.onpointermove=e=>{if(hand===e.pointerId)turn(e)};
cvs.onlostpointercapture=()=>hand=null;
$('boost').onpointerdown=e=>{hide();$('boost').setPointerCapture(e.pointerId);throttle=true};
$('boost').onlostpointercapture=()=>throttle=false;
$('view').onclick=()=>{cam=!cam;flare=.6;$('view').textContent=cam?'追车视角':'第一视角'};
$('music').onclick=()=>{playing=!playing;track.volume=.58;if(playing&&!paused)track.play().catch(()=>{});else track.pause();$('music').setAttribute('aria-pressed',playing)};
$('pause').onclick=()=>{paused=!paused;$('pause').textContent=paused?'继续':'暂停';if(paused)track.pause();else if(playing)track.play().catch(()=>{});old=0};
if(!document.fullscreenEnabled)$('screen').hidden=true;
$('screen').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
document.onfullscreenchange=()=>$('screen').textContent=document.fullscreenElement?'退出':'全屏';
window.onkeydown=e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.code==='Space')e.preventDefault();
 keys.add(e.code);hide();
 if(!e.repeat&&e.code==='KeyV')$('view').click();
 if(!e.repeat&&e.code==='KeyP')$('pause').click()
};
window.onkeyup=e=>keys.delete(e.code);window.onblur=()=>{keys.clear();throttle=false};
let lastW=0,lastH=0;
function live(stamp){
 requestAnimationFrame(live);
 if(paused&&width===lastW&&height===lastH)return;
 lastW=width;lastH=height;
 let dt=old?Math.min(.08,(stamp-old)*.001):0;old=stamp;
 if(dt>.037)slow++;else slow=Math.max(0,slow-.5);
 if(slow>21&&scale>.55){scale*=.8;fit();slow=0}
 if(paused)dt=0;
 let gas=throttle||keys.has('Space')||keys.has('ArrowUp')||keys.has('KeyW');
 if(keys.has('KeyA')||keys.has('ArrowLeft'))targetX-=dt*6;
 if(keys.has('KeyD')||keys.has('ArrowRight'))targetX+=dt*6;
 targetX=max(-3.25,min(3.25,targetX));steer=mix(steer,targetX,1-Math.exp(-dt*4.7));
 bank=mix(bank,max(-.19,min(.19,(targetX-steer)*.165)),1-Math.exp(-dt*6));
 boosted=mix(boosted,Number(gas),1-Math.exp(-dt*3.6));
 let v=33.5+boosted*48+1.1*sin(runTime*1.6);
 meters+=v*dt;runTime+=dt;flare*=Math.exp(-dt*11);
 render(runTime,meters,boosted,steer,bank,1,flare,0,1,cam);
 $('velocity').textContent=Math.round(v*3.6);
 $('info').textContent=gas?'KM/H · BOOST':'KM/H · CRUISE';
 $('boost').setAttribute('aria-pressed',gas)
}
fit();requestAnimationFrame(live);
//NEXT
