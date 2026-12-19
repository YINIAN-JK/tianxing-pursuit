function flatRenderer(cvs){
 const ctx=cvs.getContext('2d',{alpha:false}),sky=document.createElement('canvas'),s=sky.getContext('2d');
 const aqua='#55fff4',hot='#ff345e',gold='#ffcb52',violet='#c188ff',white='#f4fbff';
 let w,h,variant=-1,base;
 function resize(a,b){w=cvs.width=a;h=cvs.height=b;variant=-1}
 function background(id){
  variant=id;sky.width=w;sky.height=h;
  const g=s.createLinearGradient(0,0,0,h*.62),a=[['#38105f','#ff6482'],['#182e75','#41e6ff'],['#29123e','#f71d56'],['#122657','#778bff'],['#300e47','#fb4168']][id];
  g.addColorStop(0,'#030521');g.addColorStop(.56,a[0]);g.addColorStop(.89,a[1]);g.addColorStop(1,'#17183b');s.fillStyle=g;s.fillRect(0,0,w,h);
  for(let i=0;i<155;i++){s.fillStyle=i%4?'#cceeff73':'#fff7';s.fillRect(rand32(i+90)*w,rand32(i+540)*h*.45,1+i%3,1+i%3)}
  const cx=w*.56,cy=h*.333,r=min(w*.175,h*.142);
  s.save();s.beginPath();s.arc(cx,cy,r,0,TAU);s.clip();
  let disk=s.createLinearGradient(0,cy-r,0,cy+r);disk.addColorStop(0,id===4?'#ff883a':id===1?'#efffff':'#ffcc66');disk.addColorStop(1,id===1?'#89ffe8':'#ff216f');s.fillStyle=disk;
  for(let i=0;i<22;i++)s.fillRect(cx-r,cy-r+i*r/11,2*r,r/11*(1.03-.5*i/22));
  if(id===4){s.fillStyle='#0c0627';s.beginPath();s.arc(cx,cy,r*.92,0,TAU);s.fill()}
  s.restore();
  for(let j=0;j<2;j++)for(let i=0;i<70;i++){
   let x=w*rand32(i*43+j+1912),b=(.008+.054*rand32(i+89))*w,y=h*(.54-(abs(x/w-.5)*.58+.038)*rand32(i*23+55+j));
   s.fillStyle=['#160f34','#080d2a'][j];s.fillRect(x,y,b,h*.61-y);
   let col=[aqua,violet,hot,gold][i%4];
   s.fillStyle=col+'80';s.fillRect(x,y,1.1,b);
   for(let k=0;k<10;k++)if((k+i)%3)s.fillRect(x+2,y+4+6*k,b*.67,2)
  }
 }
 function poly(points,color,stroke,width=1){
  ctx.beginPath();for(let [x,y] of points)ctx.lineTo(x,y);ctx.closePath();
  if(color){ctx.fillStyle=color;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
 }
 function line(x,y,X,Y,color,q){ctx.strokeStyle=color;ctx.lineWidth=q;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()}
 function arc(x,y,r,ink,u,a=0,b=TAU){ctx.beginPath();ctx.arc(x,y,r,a,b);ctx.strokeStyle=ink;ctx.lineWidth=u;ctx.stroke()}
 function paint(g,view){
  const cam=shotParams(g,w,h,view),p=(x,y,z)=>project(g,cam,x,y,z,w,h);
  if(g.scene!==variant)background(g.scene);
  ctx.drawImage(sky,0,0);const one=h/820,v=g.m,t=g.t;
  let horizon=p(0,0,322)[1],road=ctx.createLinearGradient(0,horizon,0,h);
  road.addColorStop(0,'#1f2148');road.addColorStop(.27,'#19142f');road.addColorStop(1,'#06081f');ctx.fillStyle=road;ctx.fillRect(0,horizon,w,h);
  const quad=(a,b,c,d,k,f,q)=>poly([p(...a),p(...b),p(...c),p(...d)],k,f,q);
  const stripe=(x1,x2,a,b,f,y=0)=>quad([x1,y,a],[x1,y,b],[x2,y,b],[x2,y,a],f);
  for(let i=15;i>=0;i--){
   let z=i*12-(v%12)-.1;
   if(z<1)continue;
   for(let j of [-1,1]){
    let hoop=g.scene===2,bridge=g.scene===1,c=j===1?hot:aqua;
    let x=j*(bridge?10:8.5),H=hoop?13:bridge?7:15+23*rand32(i+floor(v/12));
    if(!bridge)quad([x,0,z],[x,H,z],[x,H,z+10],[x,0,z+10],'#070a21','#513575',one);
    for(let r=0;r<6&&!bridge;r++){
     let y=3+3.5*r;
     quad([x,y,z+1],[x,y+.18,z+1],[x,y+.18,z+8],[x,y,z+8],r%2?c+'70':'#414675')
    }
    quad([x,0,z],[x,H,z],[x+j*.32,H,z],[x+j*.32,0,z],'#3a2454',c,one*1.4);
    if(hoop)line(...p(x,H,z).slice(0,2),...p(0,H,z).slice(0,2),c,one*2.4);
    if(!hoop&&!bridge){
     const [u,b,q]=p(x,12,z);
     ctx.fillStyle=i%2?'#3a3157':'#281545';ctx.fillRect(u-q*1.34,b-3*q,q*2.68,q*7.2);
     ctx.fillStyle=i%2?c:violet;ctx.font='900 '+q*2.14+'px '+face;ctx.textAlign='center';
     const sign=['霓虹','夜行','极速','電玩'][(i+floor(v/12))%4];
     ctx.fillText(sign[0],u,b);ctx.fillText(sign[1],u,b+2.5*q)
    }
   }
  }
  for(let i=29;i>=0;i--){
   let z=max(-cam.base+.92,i*5.8-(v%5.8)-cam.base+.9),q=z+5.81;
   for(let j of [-1,1]){
    let l=j*6;
    stripe(l,l*1.3,z,q,j>0?'#ff19712a':'#27c9e12e');
    stripe(l,l*1.014,z,q,j>0?hot:aqua);
    stripe(l*.918,l*.927,z,q,'#cca9ff80');
    stripe(l,l*1.018,z,q,j>0?hot:aqua,.9);
    stripe(j*1.87,j*1.956,z,z+3.7,'#b8dfff9a');
    stripe(l*.67,l*.73,z,z+4,i%2?'#9c8ced14':'#fa447a11')
   }
  }
  function car(X,Z,col,player=false){
   const [x,y,q]=p(X,.57,Z);ctx.save();ctx.translate(x,y);ctx.rotate(player?-.24*g.bank:0);ctx.scale(q,q);
   ctx.fillStyle=col+'25';ctx.fillRect(-1.45,.06,2.9,.62);ctx.fillStyle='#08091b';
   for(let j of [-1,1]){
    ctx.fillRect(j*1.09-.21,-.09,.42,.6);
    let fire=player?1.04+g.dash*3+.29*sin(t*48):.41;
    poly([[j*.83,.15],[j*.45,.15],[j*.56,.4+fire],[j*.95,.4+fire]],'#393bff93');
    poly([[j*.78,.12],[j*.53,.12],[j*.69,.56+fire]],'#85f4ff')
   }
   poly([[-1.32,.18],[-1.39,-.33],[-.9,-.97],[.9,-.97],[1.39,-.33],[1.32,.18]],'#1a1c38',col,.035);
   poly([[-1.1,-.38],[-.83,-.94],[.83,-.94],[1.1,-.38]],'#0b0921',violet,.03);
   for(let i=0;i<5;i++){let m=.81+i*.058;line(-m,-.89+.113*i,m,-.89+.113*i,'#605874',.036)}
   line(-1.37,-.39,1.37,-.39,col,.053);
   line(-1.23,-.18,1.23,-.18,hot,.115);line(-1.18,-.18,1.18,-.18,'#ffbdca',.025);
   line(-.99,.12,.99,.12,'#878ca8',.044);ctx.fillStyle='#75ebf6';ctx.fillRect(-.26,-.09,.52,.16);
   ctx.restore()
  }
  if(g.kind==='race'&&g.mode!==0)car(-2.67,clip(4-g.lead*.33,-.6,68),gold);
  if(g.kind==='rescue')car(.42*sin(t),10,'#9dffa4');
  for(let o of [...g.items].reverse()){
   if(o.done||o.z<0)continue;
   let [x,y,q]=p(o.x,1,o.z),block=o.type==='wall'||o.type==='fence',r=o.type==='fence'?5.98:1.47;
   if(block){
    ctx.fillStyle='#470a27d9';ctx.fillRect(x-r*q,y-q,q*r*2,q*2);
    ctx.strokeStyle=hot;ctx.lineWidth=q*.11;ctx.strokeRect(x-r*q,y-q,q*r*2,q*2);
    for(let a=-r;a<r-.3;a+=.83)line(x+a*q,y+.67*q,x+(a+.6)*q,y-.67*q,hot,.28*q)
   }else if(o.type==='gate'){
    arc(x,y-q,q*1.94,aqua,q*.14);
    arc(x,y-q,q*.47,white,q*.12)
   }else{
    let col=o.type==='gold'||o.type==='key'?gold:o.type==='repair'?'#93ff9f':aqua;
    poly([[x,y-q],[x+q*.7,y],[x,y+q],[x-q*.7,y]],col+'4c',col,q*.113);
    line(x-q*.36,y,x+q*.36,y,white,q*.1);
    if(o.type==='repair')line(x,y-q*.33,x,y+q*.33,white,q*.1)
   }
  }
for(let o of (g.mode===0?[{type:'boss',hp:1,x:0,y:5.8+sin(t)*.45,z:12}]:g.targets)){
   if(!o.hp)continue;
   let [x,y,q]=p(o.x,o.y,o.z),col=o.hit>0?white:o.shield?'#78b6ff':o.type==='mask'?gold:o.type==='hunter'?violet:hot;
   let r=q*(['twin','shell','boss'].includes(o.type)?1.97:o.type==='rocket'?.56:1.14);
   if(o.type==='truck'){car(o.x,o.z,col);continue}
   for(let i of [-1,1]){
    poly([[x+i*.5*r,y],[x+i*1.66*r,y-.85*r],[x+i*1.38*r,y+.31*r],[x+i*.65*r,y+.65*r]],'#161632',col,q*.05);
    line(x+i*.72*r,y,x+i*1.45*r,y-.38*r,'#f4eeff',q*.086)
   }
   arc(x,y,r*.63,'#0e0629',r*1.02);arc(x,y,r,col,r*.118);arc(x,y,r*.44,col,r*.32);arc(x,y,r*.2,white,r*.19);
   for(let i=0;i<5;i++){let a=t*1.66+i*TAU/5;arc(x,y,r*.77,'#fbdfde',r*.058,a,a+.92)}
   if(o.shield)arc(x,y,r*1.19,'#62cfff',r*.049);
   if(g.focus===g.targets.indexOf(o)&&g.aim>.28)arc(x,y,r*1.36,aqua,q*.081)
  }
  for(let x of g.lasers)if(g.target!==null||g.burst>0){
   let col=g.reflected&&g.burst>0?aqua:hot;
   let r=g.net?1.93:1.38;
   stripe(x-r,x+r,-cam.base+.2,41,col+'5a',.16);
   for(let j of [-r,r])stripe(x+j-.043,x+j+.043,-cam.base+.2,41,col,.17);
   line(...p(x,.57,0).slice(0,2),...p(g.bx,g.by,g.bz).slice(0,2),col,(g.burst>0?11:2)*one)
  }
  for(let o of g.shots)for(let j of [-.71,.71]){
   let a=o.age/.15;
   let move=f=>p(mix(o.x+j,o.X,f),mix(1,o.Y,f),mix(1.33,o.Z,f)).slice(0,2);
   line(...move(max(0,a-.41)),...move(a),o.big?gold:aqua,one*(o.big?4:2))
  }
  for(let f of g.sparks){
   let [x,y]=p(f[0],f[1],f[2]);
   line(x,y,x+f[3]*one*.35,y-f[4]*one*.35,[aqua,hot,gold][f[7]],one*1.7)
  }
  if(!cam.pov)car(g.x,0,g.ult>0?'#ec74ff':g.dash>0?aqua:hot,true);
  if(g.flash>.05||g.hit>1.2){ctx.fillStyle=g.hit>1.2?'#ff3b5d38':'#b5fffc25';ctx.fillRect(0,0,w,h)}
 }
 return {resize,paint,gl:false}
}
//NEXT
