const portraits=[],cast=new T.TextureLoader().load(elenco15,tex=>{for(let m of portraits)m.map.needsUpdate=true;dirty=true})
for(let i=0;i<16;i++){
 let tex=cast.clone();if(!cast.image)tex.version=0;tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping
 let bottom=[.246,.499,.749,.999][i>>2],top=[.001,.251,.502,.754][i>>2]
 tex.repeat.set(.247,bottom-top);tex.offset.set((i%4)*.25+.0015,1-bottom)
 portraits.push(new T.SpriteMaterial({map:tex,transparent:true,alphaTest:.13,depthWrite:true}))
}
function sprite8(kind,index=0){
 let g=new T.Group();root.add(g)
 let person=new T.Sprite(portraits[8]),frame=-1
 g.add(person)
 let contact=new T.Mesh(new T.CircleGeometry(.33,20),new T.MeshBasicMaterial({color:0x30241b,transparent:true,opacity:.24,depthWrite:false}))
 contact.rotation.x=-Math.PI/2;contact.scale.set(1,.63,1);contact.position.y=.035;g.add(contact)
 contact.userData.shadow8=true
 function show(i){
 if(frame===i)return;frame=i
 let h=kind===2?1.55:kind===0?1.02:kind===3?1.86:1.94
 person.material=portraits[i];person.scale.set(h,h,1);person.center.set(.5,.012);person.position.y=kind===0&&i!==7?.54:.012
 if(i===7){person.scale.set(1.87,1.87,1);person.position.y=0}
 contact.visible=kind!==0||i===7
 }
 function pose(kn=0,lift=.9,bow=0,sit=false){
 if(kind===0)show(sit?12+index%4:kn>.2?7:12+index%4)
 else if(kind===1)show(kn>.3?1:g.rotation.y<1.8?3:lift>2.1?2:0)
 else if(kind===2)show(kn>.35?6:5)
 else show(8)
 }
 g.userData.walk8=(moving)=>{let a=g.rotation.y+.63;show(!moving?8:Math.cos(a)<-.76?10:Math.sin(a)>0?9:11)}
 pose()
 return {g,pose,show,reach(){}}
}
function privateArea(){
 start()
 for(let i of [-1,1]){
 B(i*.98,1.19,0,.1,2.38,.13,walnut,true)
 B(i*1.23,1.13,.51,.13,2.15,1.28,timber,true,0,-i*.43)
 }
 B(0,1.05,0,2,2.1,.14,walnut,true)
 B(0,1.14,.12,1.74,1.83,.1,0x634454,true)
 for(let x=-.8;x<=.8;x+=.127)C(x,1.13,.2,.061,1.82,.068,0x563948)
 B(0,2.18,0,2.3,.24,.28,timber,true);cross(0,2.6,0,.55)
 bake(-6.3,-5.4);
}

