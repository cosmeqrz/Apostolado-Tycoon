const cache9=new Map()
function cached9(id,make){if(!cache9.has(id))cache9.set(id,make());return cache9.get(id)}
function floor9(x,z){
 if(yard())return Math.abs(x)>2.85||z< -5.4?0:z<=-1.6?.21:z<=-1.16?.105:0
 if(room&&s.blocks)return surfaces12(x,z)
 if(room)return z>=back11()&&z<=line11()?.12:0
 return subida17(...fachada17(x,z))
}
function figure(kind,index=0){
 if(!kind)return sprite8(kind,index)
 const g=new T.Group(),server=kind===2,pr=kind===1,lay=kind===4,black=0x302d35,linen=0xfff5dd,skin=index%2?0xd49a72:0xf1bd94,hair=index%2?0x382723:0x52382d,cloth=lay?[0x526777,0x7c5347,0x5f6952,0x4b526b,0x967140,0x684758][index%6]:server||pr?linen:black
 root.add(g)
 if(server)g.scale.setScalar(.82+.035*(index%3))
 function node(parent,x=0,y=0,z=0){let n=new T.Group();parent.add(n);n.position.set(x,y,z);return n}
 function mesh(p,geo,c,x,y,z){
 let m=new T.Mesh(geo,typeof c==='number'?cached9(c,()=>new T.MeshToonMaterial({color:c})):c)
 p.add(m);m.position.set(x,y,z);return m}
 function oval(p,c,x,y,z,a,b,d){let m=mesh(p,cached9('sphere',()=>new T.SphereGeometry(1,20,16)),c,x,y,z);m.scale.set(a,b,d);return m}
 function robe(p,c,y,h,r,R,ratio){
 let geo=cached9([h,r,R].join(),()=>{
 let geo=new T.CylinderGeometry(r,R,h,96,12),v=geo.attributes.position
 for(let i=0;i<v.count;i++){let x=v.getX(i),z=v.getZ(i),k=1+(.5-v.getY(i)/h)*.055*Math.cos(16*Math.atan2(x,z));v.setXYZ(i,x*k,v.getY(i),z*k)}
 geo.computeVertexNormals();return geo})
 let m=mesh(p,geo,c,0,y,0);m.scale.z=ratio;return m}
 const hips=node(g),body=node(hips),head=node(body,0,.79,.015)
 let shade=mesh(g,cached9('ao',()=>new T.CircleGeometry(.34,24)),cached9('shadow',()=>new T.MeshBasicMaterial({color:0x251c15,opacity:.29,transparent:true,depthWrite:false})),0,.012,0)
 shade.rotation.x=-Math.PI/2;shade.scale.y=.65
 const hem=robe(hips,server?black:lay?0x48404a:cloth,-.36,.8,.224,.32,.82)
 robe(body,cloth,.27,.66,.233,.254,.76)
 if(server){robe(body,linen,.113,.88,.24,.33,.78);robe(body,0xdac9ab,-.29,.034,.33,.331,.79)}
 if(pr){
 const fabric=cached9('brocade',()=>{
 let c=document.createElement('canvas');c.width=1024;c.height=512
 let a=c.getContext('2d');a.fillStyle='#793543';a.fillRect(0,0,1024,512)
 for(let i=0;i<1024;i+=32)for(let j=0;j<512;j+=40){a.fillStyle='#914655';a.beginPath();a.ellipse(i,j,4,9,.45,0,7);a.fill()}
 for(let x of [0,512,1024]){
 for(let [w,col] of [[103,'#e3b869'],[89,'#59313a'],[76,'#b98743'],[55,'#ffdf92']]){
 a.fillStyle=col;a.fillRect(x-w/2,0,w,512);a.fillRect(x-164,169-w/2,328,w)}
 for(let j=16;j<512;j+=38){a.save();a.translate(x,j);a.rotate(.785);a.fillStyle='#ab743d';a.fillRect(-10,-10,20,20);a.restore()}}
 a.fillStyle='#ebc781';for(let j of [5,488,505])a.fillRect(0,j,1024,6)
 let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;return new T.MeshLambertMaterial({map})})
 robe(body,fabric,.141,.964,.295,.363,.76)
 }
 robe(body,black,.615,.102,.145,.166,.92)
 if(kind===3)for(let i=0;i<7;i++)oval(body,0x514952,0,.48-i*.075,.188,.013,.013,.011)
 oval(body,linen,0,.623,.129,.068,.038,.017)
 oval(head,skin,0,.046,0,.232,.273,.223)
 oval(head,hair,0,.136,-.057,.249,.233,.231)
 for(let j of [-1,1]){
 oval(head,skin,j*.224,.032,0,.043,.068,.041)
 oval(head,hair,j*.202,.137,.038,.043,.09,.079)
 }
 for(let i=-3;i<=3;i++)oval(head,hair,.054*i,.243-.009*i*i+.016*i,.115,.079,.074,.087).rotation.z=-.44
 oval(head,skin,0,.006,.216,.034,.04,.04)
 let face=mesh(head,cached9('ink',()=>new T.SphereGeometry(.227,36,24,Math.PI*.2,Math.PI*.6,.91,1.44)),cached9('eyes',()=>{
 let c=document.createElement('canvas');c.width=384;c.height=256
 let a=c.getContext('2d')
 for(let x of [108,276]){
 a.fillStyle='#392926';a.beginPath();a.ellipse(x,114,13,21,0,0,7);a.fill()
 a.fillStyle='white';a.fillRect(x-6,102,7,7)
 a.strokeStyle='#523734';a.lineWidth=10;a.beginPath();a.moveTo(x-33,77);a.quadraticCurveTo(x,60,x+33,77);a.stroke()}
 a.strokeStyle='#874637';a.lineWidth=6;a.beginPath();a.moveTo(162,196);a.quadraticCurveTo(193,211,222,196);a.stroke()
 let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;return new T.MeshBasicMaterial({map,transparent:true,depthWrite:false})}),0,.046,0)
 face.scale.set(1.04,1.22,1)
 hem.visible=!lay;const legs=[],arms=[]
 function link(p,c,r,R){return mesh(p,cached9('link'+r+','+R,()=>new T.CylinderGeometry(r,R,1,16)),c,0,0,0)}
 function fit(m,a,b){let vec=a.clone().sub(b);m.position.lerpVectors(a,b,.5);m.scale.y=vec.length();m.quaternion.setFromUnitVectors(new V(0,1,0),vec.normalize())}
 for(let j of [-1,1]){
 let foot=node(g);oval(foot,0x2a2323,0,.068,.044,.093,.071,.153)
 legs.push({j,foot,calf:link(g,black,.087,.074),thigh:link(g,black,.107,.084)})
 let hand=node(body);oval(hand,skin,0,0,0,.056,.099,.065);oval(hand,skin,-j*.038,0,.037,.034,.056,.032)
 arms.push({j,hand,upper:link(body,cloth,.113,.096),lower:link(body,cloth,.095,.111),cuff:link(body,pr?0xd9b672:linen,.11,.113),joint:oval(body,cloth,0,0,0,.097,.097,.097)})
 }
 function reach(i,x,y,z){
 let {j,hand,upper,lower,cuff,joint}=arms[i],a=new V(j*.245,.493,0),b=new V(x,y-hips.position.y,z).applyQuaternion(body.quaternion.clone().invert())
 let e=a.clone().lerp(b,.5),k=Math.sqrt(Math.max(.002,.356**2-a.distanceToSquared(b)/4))
 e.x+=j*k*.61;e.y-=k*.79;e.z-=.04
 joint.position.copy(e);hand.position.copy(b)
 let wrist=e.clone().lerp(b,.85)
 fit(upper,a,e);fit(lower,e,wrist);fit(cuff,e.clone().lerp(b,.76),wrist)
 }
 function pose(kn=0,armsUp=1,bow=0,phase=0,motion=0,spread=0){
 let t=performance.now()*.001+index,breath=Math.sin(t*2.68),swing=Math.sin(phase)*motion
 let offset=0
 for(let dist of [-.16,-.08,.08,.16])offset+=(floor9(g.position.x+Math.sin(g.rotation.y)*dist,g.position.z+Math.cos(g.rotation.y)*dist)-g.position.y)*.2
 hips.position.set(.026*swing,offset+.88-.425*kn+.028*Math.abs(swing)+.006*breath,-.08*kn)
 body.rotation.set(bow+.02*motion+.012*breath,.075*swing,0)
 head.rotation.set(.065+bow*.38+.026*Math.sin(t*3),.09*Math.sin(t*1.6),.018*breath)
 hem.scale.y=1-.57*kn;hem.position.set(0,-.36+.213*kn,.052*kn);hem.scale.z=.82+.39*kn+.18*Math.abs(swing)
 for(let [i,{j,foot,calf,thigh}] of legs.entries()){
 let dz=.246*j*swing-.33*kn,h=.145*Math.max(0,j*Math.cos(phase))*motion
 let off=floor9(g.position.x+Math.sin(g.rotation.y)*dz,g.position.z+Math.cos(g.rotation.y)*dz)-g.position.y
 foot.position.set(j*.121,Math.max(-g.position.y,h+off),dz)
 let knee=new V(j*.123,.47-.35*kn+h*.7+off*.42,.058+.247*kn+.42*dz*(1-kn)+h)
 fit(calf,knee,foot.position.clone().add(new V(0,.08,0)));fit(thigh,hips.position.clone().add(new V(j*.12,0,0)),knee)
 reach(i,j*(.063+spread),1.27-.425*kn+.013*breath,.389-.11*spread)
 if(kind===3)reach(i,j*.28,.84+.05*Math.abs(swing),-.2*j*swing+.05)
 }
 }
 g.userData.walk8=(moving)=>pose(0,1,0,walkTime,moving?1:0)
 pose();return {g,pose,reach,head}
}

