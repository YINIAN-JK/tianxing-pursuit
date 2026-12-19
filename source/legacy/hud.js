function overlay(c,g,W,H,film=false){
 const tall=W<H*1.12,sc=tall?Math.max(.29,Math.min(W/970,H/1500)):Math.max(.44,Math.min(W/1390,H/776)),w=W/sc,h=H/sc;
 let mid=w/2,teal='#5efff3',hot='#ff3257',fade='#b2cedb',fg='#fffdfa';
 c.save();c.scale(sc,sc);
 const bar=(x,y,b,d,col)=>{c.fillStyle=col;c.fillRect(x,y,b,d)};
 const word=(s,x,y,z,col=fg,align='center',f='Microsoft YaHei')=>{c.font='bold '+z+'px "'+f+'",sans-serif';c.textBaseline='middle';c.textAlign=align;c.fillStyle=col;c.fillText(s,x,y)};
 const num=(s,x,y,z,col=fg,align='center')=>word(s,x,y,z,col,align,'Consolas');
 let y=tall?(film?155:144):65;
 let B=tall?w*.82:Math.min(w*.46,730);
 let grad=c.createLinearGradient(0,0,0,y+140);
 grad.addColorStop(0,'#040414eb');grad.addColorStop(1,'#04041a00');bar(0,0,w,y+140,grad);
 c.shadowColor='#05091d';c.shadowBlur=6*sc;
 let fs=tall?32:21;
 const life=g.bossHP/maxHP;
 word('天刑   /   '+stageName[g.stage],mid-B/2,y,fs,fg,'left');
 num(String(Math.ceil(g.clock)).padStart(2,'0')+' s',mid,y,fs+5,g.clock<10?hot:fg);
 num('HP  '+Math.ceil(life*100)+'%',mid+B/2,y,fs,hot,'right');
 c.shadowBlur=0;
 y+=tall?29:21;
 for(let i=0;i<3;i++){
  const x=mid-B/2+i*B/3,l=B/3-5;
  bar(x,y,l,tall?13:9,'#170d1e');bar(x,y,l*cl(life*3-i),tall?13:9,hot)
 }
 c.shadowBlur=5*sc;
 let lx=tall?mid-B/2:45,ly=tall?y+58:h-72;
 for(let i=0;i<5;i++){
  c.save();c.translate(lx+i*(tall?41:27),ly);c.transform(1,0,-.3,1,0,0);
  bar(0,-9,tall?33:21,tall?24:16,g.hp>i?teal:'#492438');c.restore()
 }
 num(String(g.score).padStart(6,'0'),tall?w-lx:lx,ly+(tall?0:-44),tall?44:38,fg,tall?'right':'left');
 let slide=tall?(film?h*.805:h*.78):h-55;
 let len=tall?370:310;
 bar(mid-len/2,slide,len,8,'#0d0a20');bar(mid-len/2,slide,len*cl(1-g.cd/2.88),8,teal);
 word(g.cd>0?'冷却  '+g.cd.toFixed(1)+' s':'冲刺就绪',mid,slide-31,tall?30:20,g.cd>0?fg:teal);
if(g.target!==null||g.display>0||g.kill||g.recovery){
  let prompt=g.kill?'核心击毁':g.target!==null?(g.laser<.5?(g.dash>=g.laser?'护盾展开':g.cd>g.laser?'横移躲避':'现在冲刺'):'激光锁定  '+g.laser.toFixed(1)):g.recovery>0?'进入 '+stageName[g.stage]:g.msg;
  let yy=h*(tall?.326:.265),tone=g.target!==null?(g.laser<.5?teal:'#ff4a64'):teal;
  let sz=tall?44:28,ww=sz*(prompt.length*.86+2.6);
  bar(mid-ww/2,yy-sz*.83,ww,sz*1.66,'#04071ce3');
  bar(mid-ww/2,yy-sz*.83,5,sz*1.66,tone);
  word(prompt,mid,yy,sz,tone)
 }
 if(!tall){
  num(Math.round(g.v*3.6)+' KM/H',w-45,h-114,24,teal,'right');
  if(g.streak>1)num('CHAIN  ×'+g.streak,w-45,h-152,24,fg,'right')
 }
 c.restore()
}
//NEXT
