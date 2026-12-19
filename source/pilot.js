function assist(g,skill=1){
 let aim=g.targets.filter(o=>o.hp>0&&!o.shield).sort((a,b)=>a.z-b.z)[0],dx=aim?aim.x:0;
 const near=g.items.filter(o=>!o.done&&o.z>1.33).sort((a,b)=>a.z-b.z);
 const loot=near.find(o=>!['wall','gold'].includes(o.type));
 const k=g.kind,lock=g.target!==null,t=g.elapsed;
 let pulse=false,ult=g.energy>=100&&(!aim||aim.hp>5||g.targets.length>1);
 if(loot&&loot.z/g.v<.51+.19*skill&&loot.type!=='fence')dx=loot.x;
 if(aim&&aim.type==='truck'&&aim.z<15){
  dx=aim.x;
  if(abs(dx-g.x)<1.35&&g.cd<=0)pulse=true
 }
 if(k==='race'&&g.cd<=0&&!lock)pulse=true;
 if(lock&&g.laser<.62){
  let focus=g.lasers.reduce((a,b)=>abs(g.x-a)<abs(g.x-b)?a:b);
  if(g.cd<=g.laser-.03||g.dash>=g.laser){
   if(!loot||loot.z/g.v>.34||k==='relay')dx=focus;
   pulse=g.laser<.24
  }else if(abs(dx-focus)<1.92){
   dx=[-lane,0,lane].sort((a,b)=>min(...g.lasers.map(x=>abs(x-b)))-min(...g.lasers.map(x=>abs(x-a))))[0]
  }
 }
 if(near.some(o=>o.type==='wall'&&abs(o.x-g.x)<1.77&&o.z/g.v<.27)&&g.cd<=0)pulse=true;
 if(k==='rush'&&loot?.type==='fence'&&loot.z/g.v<.36)pulse=true;
 return {x:clip(dx+.14*sin(t*4.3),-4.7,4.7),fire:pulse,ult}
}
//NEXT
