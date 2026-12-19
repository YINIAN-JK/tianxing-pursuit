function hudDraw(ctx,g,w,h,cam,ghost,film,replay){
 const port=w/h<1.04,scale=port?min(w/390,h/669):min(w/1020,h/625);
 ctx.save();ctx.scale(scale,scale);
 let W=w/scale,H=h/scale,mid=W/2,big=port?15:17;
 const aqua='#69ffed',gold='#ffd469',hot='#ff587c',wh='#f9fbff';
 const text=(s,x,y,z,c=wh,align='center',mono=false)=>{
  ctx.fillStyle=c;ctx.textAlign=align;ctx.textBaseline='middle';ctx.font='bold '+z+'px '+(mono?'Consolas,monospace':face);ctx.fillText(s,x,y)
 };
 const rect=(x,y,l,d,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,l,d)};
 const grad=ctx.createLinearGradient(0,0,0,port?190:150);
 grad.addColorStop(0,'#020419f2');grad.addColorStop(.55,'#030516b8');grad.addColorStop(1,'#03041200');
 rect(0,0,W,port?190:150,grad);
 const y=film?H*.095:port?max(66,H*.079,(safeTop+55)*H/innerHeight):min(52,H*.087);
 const B=port?W-35:min(492,W*.45),left=mid-B/2,right=mid+B/2;
 text(to2(g.c.level+1)+'  '+words[g.kind][0],left,y,big,wh,'left');
 text(itemName(g),right,y,big,aqua,'right');
 text(timeFmt(Math.ceil(g.clock)),mid+6,y,big+2,g.clock<10?hot:wh,'center',true);
 rect(left,y+18,B,5,'#5b5166');rect(left,y+18,B*(1-g.bossHP/g.maxBoss),5,aqua);
const sx=port?left:36,sy=port?y+44:48;
 const cell=port?14:18;
 for(let i=0;i<g.hpMax;i++){
  ctx.save();ctx.translate(sx+i*cell+1,sy);ctx.transform(1,0,-.2,1,0,0);
  rect(0,-5,cell-2,10,i<g.hp?(g.hp<=2?hot:aqua):'#64586d');ctx.restore()
 }
 if(g.shield)text('盾×'+g.shield,sx+g.hpMax*cell+6,sy,13,'#ade7ff','left');
 text(points(g.c.score+g.score),port?right:36,port?sy:sy+29,big+3,wh,port?'right':'left',true);
 ctx.shadowColor='#030518';ctx.shadowBlur=7*scale;
 let info='',tone=wh;
 if(g.kind==='race'){info=(g.lead>0?'领先 ':'落后 ')+Math.round(abs(g.lead))+' m';tone=g.lead>0?aqua:gold}
 else if(g.kind==='rescue'||g.kind==='siege'){info=(g.kind==='siege'?'防线 ':'信使 ')+'◆'.repeat(g.cargo);tone=g.cargo>1?aqua:hot}
 else if(g.ult>0){info='超载  '+g.ult.toFixed(1)+' s';tone='#ffc4ff'}
 else if(g.streak>1){info='连击 ×'+g.streak;tone=gold}
 if(info)text(info,port?right:36,port?sy+23:sy+60,15,tone,port?'right':'left');
 if(ghost)text('好友  '+points(ghost.score),sx,port?sy+23:sy+86,14,'#ffb5f6','left');
 const note=promptFor(g);
 if(note){
  let [s,col]=note,z=port?17:22;
  const half=(s.length*.99*z+25)*.5,yy=port?max(H*.249,sy+61):H*.215;
  ctx.shadowBlur=0;rect(mid-half,yy-z*.91,half*2,z*1.82,'#020618de');
  rect(mid-half,yy-z*.91,3,z*1.82,col);text(s,mid,yy,z,col)
 }
 for(let o of g.targets){
   if(o.hp<=0)continue;
   let [x1,y1,q]=project(g,cam,o.x,o.y,o.z,W,H),x=clip(x1,32,W-32),v=['shell','boss','twin'].includes(o.type);
   let yy=clip(y1-q*(v?2.37:1.52)-14,port?sy+40:95,H*.62);
   const half=clip(q*(v?1.66:1.23),21,v?48:35);
   rect(x-half-1,yy-1,half*2+2,6,'#060418cc');
   rect(x-half,yy,half*2,4,'#533445');
   rect(x-half,yy,half*2*o.hp/o.max,4,o.shield?'#7692ff':o.type==='mask'?gold:o.hit>0?wh:hot);
   ctx.shadowBlur=4*scale;
   let a=o.shield?(o.type==='mask'?'':'护盾'):o.type==='rocket'||o.type==='hunter'?o.latch.toFixed(1):o.type==='mask'?'真身':o.type==='node'?'翼核':'';
   if(a)text(a,x,yy-12,14,o.shield?'#a2ecff':gold);
   if(abs(x-x1)>29)text(x1<mid?'◀':'▶',x,yy+14,14,wh);
   ctx.shadowBlur=0
 }
 if(ghost&&ghost.marker){
   const [x1,y1,q]=project(g,cam,ghost.marker.x,1.22,2.58,W,H);
   ctx.save();ctx.translate(x1,y1);ctx.scale(q,q);ctx.globalAlpha=.82;ctx.lineWidth=.045;
   ctx.strokeStyle='#ff89fe';ctx.fillStyle='#ff6ddb3d';
   ctx.beginPath();ctx.moveTo(-1,-.48);ctx.lineTo(-.63,-.93);ctx.lineTo(.63,-.93);ctx.lineTo(1,-.48);ctx.lineTo(1.16,.18);ctx.lineTo(-1.16,.18);ctx.closePath();ctx.stroke();ctx.fill();
   rect(-1.22,-.58,2.44,.067,'#ff9dfe');ctx.restore();
   text('好友',clip(x1,24,W-24),y1-q-9,13,'#ffc2fb')
 }
 let runway=H-(film?H*.175:port?max(147,(max(safeBottom,H*.034)+132)*H/innerHeight):77);
 const frameW=port?148:206,dx=mid-frameW/2;
 if(!film&&!replay&&g.items.length){
  let list=g.items.filter(o=>!o.done).sort((a,b)=>a.z-b.z);
  if(list.length&&list[0].z<80){
   for(let j of [-1,0,1]){
    let o=list.find(p=>abs(p.z-list[0].z)<.15&&(p.type==='fence'||abs(j*lane-p.x)<.18));
    let v=mid+j*31;
    let y=port?H-max(145,(safeBottom+99)*H/innerHeight):H-81;
    let c=!o?'#74809aaa':['wall','fence'].includes(o.type)?hot:o.type==='gold'?gold:aqua;
    rect(v-13,y,26,4,c);
    if(abs(g.x-j*lane)<=lane/2)rect(v-4,y+6,8,3,wh)
   }
  }
 }
 if(!port||film||replay){
  let yy=port?runway:H-(replay&&!film?max(100,(max(safeBottom,innerHeight*.034)+102)*H/innerHeight):49);
  rect(dx,yy,frameW,5,'#413958');rect(dx,yy,frameW*cl(1-g.cd/g.period),5,aqua);
  ctx.shadowBlur=5*scale;
  text(g.cd>0?'冲刺  '+g.cd.toFixed(1):'冲刺就绪',mid,yy-16,15,aqua);
  if(film||replay)text('超载 '+floor(g.energy)+'%',mid,yy+20,14,wh);
  if(!port&&!replay){text(Math.round(g.v*3.6)+' KM/H',36,H-57,23,wh,'left',true)}
 }
 if(replay){
  text(replay,mid,film?H*.889:port?sy+39:H*.163,13,aqua)
 }
 ctx.restore()
}
//NEXT
