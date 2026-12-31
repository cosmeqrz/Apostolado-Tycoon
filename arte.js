const dica36=(dedo,mouse)=>matchMedia('(pointer:coarse)').matches?dedo:mouse
const T=THREE,V=T.Vector3,scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,500),gl=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})
$('#view').append(gl.domElement);gl.setPixelRatio(Math.min(1.6,devicePixelRatio));gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.shadowMap.autoUpdate=false;gl.setClearColor(0xa7bc8b)
const sun=new T.DirectionalLight(0xfff1d3,2.08),ambient=new T.HemisphereLight(0xfff6e9,0xffe1bb,1.64)
sun.position.set(-35,55,-18);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00024;sun.shadow.normalBias=.025;scene.add(sun,ambient)
const cube=new T.BoxGeometry(),cyl=new T.CylinderGeometry(.5,.5,1,14),orb=new T.IcosahedronGeometry(.5,1),spire=new T.CylinderGeometry(.03,.5,1,8),gem=new T.DodecahedronGeometry(.5),material=new T.MeshLambertMaterial({side:T.DoubleSide}),wire=new T.LineBasicMaterial({transparent:true,opacity:.47,color:0x402f22,depthWrite:false})
let seed=4,random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),pick=a=>a[Math.floor(random()*a.length)],root,objs=[],buckets,lines,group,edges=new Map(),char,dirty=true,ghost,base,labels=[],ground
const dummy=new T.Object3D(),pt=new V(),shade=new T.Color()
function start(){flames15=[];group=new T.Group();buckets=new Map();lines=[]}
function put(g,x,y,z,w,h,d,c,outline=false,rx=0,ry=0,rz=0){
 dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(rx,ry,rz,'YXZ');dummy.updateMatrix();if(transform12)dummy.matrix.premultiply(transform12)
 g=arte18.superficie(g,c,w,h,d);if(g===cyl&&(w>.42||d>.42)&&!outline)g=Torno29.cilindro()
 if(g===orb&&(w>.15||h>.15||d>.15))g=Torno29.esfera()
 let a=buckets.get(g);if(!a){a=[];buckets.set(g,a)}a.push([dummy.matrix.clone(),c])
 if(outline){
 if(!edges.has(g))edges.set(g,new T.EdgesGeometry(g,34).attributes.position.array)
 let e=edges.get(g);for(let i=0;i<e.length;i+=3){pt.fromArray(e,i).applyMatrix4(dummy.matrix);lines.push(pt.x,pt.y,pt.z)}
 }}
const B=(...a)=>put(cube,...a),C=(...a)=>put(cyl,...a),O=(...a)=>put(orb,...a),G=(...a)=>put(gem,...a),cone=(...a)=>put(spire,...a)
function bake(x=0,z=0,r=0,obj=null){
 for(let [g,a] of buckets){let m=new T.InstancedMesh(g,g.userData.finish||material,a.length);a.forEach(([v,c],i)=>{m.setMatrixAt(i,v);m.setColorAt(i,shade.set(c))});m.castShadow=m.receiveShadow=true;group.add(m)}
 if(lines.length){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(lines,3));let m=new T.LineSegments(g,wire);group.add(m)}
 sparkle15(group)
 group.position.set(x,0,z);group.rotation.y=r*Math.PI/2;root.add(group)
 if(obj){group.userData.item=obj;objs.push(group);if(obj.type==='quadro'&&obj.picture)attach14(group,obj.picture)}
 if(obj?.type==='mesa20'&&!cinema){
 const principal=group
 start();local12(-.037,.932,.031,0,Oratorio21.velo);local12(.446,.932,.079,0,Oratorio21.livro)
 const kit=bake();principal.add(kit);principal.userData.sacristia26=kit;group=principal
 }
 return group
}
function discard(g){if(!g)return;g.removeFromParent();g.traverse(m=>{if(m.isInstancedMesh)m.dispose();if(m.userData.shadow8){m.geometry.dispose();m.material.dispose()}if(m.isLineSegments||m.userData.custom)m.geometry.dispose();if(m.userData.custom){if(!m.userData.shared)m.material.map?.dispose();m.material.dispose()}})}
// O desenho do piso é sempre igual para a mesma semente. A textura pronta é reaproveitada.
const floors=new Map()
function floorTexture(indoor){
 let k=indoor?32:128,id=[indoor,seed,indoor?taste().floor||0:0].join(),floor=floors.get(id)
 if(!floor){floor={tex:paintFloor(indoor,k)};floor.seed=seed;floors.set(id,floor)}
 seed=floor.seed
 let tex=floor.tex,[w,d]=indoor?half():[128,128];tex.repeat.set(2*w/k,2*d/k);tex.offset.set(.5-w/k,.5-d/k)
 let m=new T.Mesh(new T.PlaneGeometry(w*2,d*2),new T.MeshLambertMaterial({map:tex}));m.rotation.x=-Math.PI/2;m.receiveShadow=true;m.userData.custom=m.userData.shared=true;root.add(m)
}
function paintFloor(indoor,k){
 let c=document.createElement('canvas');c.width=c.height=indoor?1024:2048;let ctx=c.getContext('2d')
 ctx.scale(c.width/k,c.width/k);ctx.translate(k/2,k/2)
 if(indoor){
 ctx.fillStyle='#847157';ctx.fillRect(-16,-16,32,32)
 for(let i=-32;i<32;i++)for(let j=-32;j<32;j++){ctx.fillStyle=pick(['#e8cfaa','#dbc49f','#e5cda8','#e4cba6']);if((i+j)%2===0)ctx.fillStyle=pick(['#c5a980','#cdb389','#c8ad85']);if(taste().floor===1)ctx.fillStyle=(i+j)%2?'#c9c2b3':'#e1ddd2';if(taste().floor===2)ctx.fillStyle=pick(['#bc795c','#b57659','#ab644c']);ctx.fillRect(i/2+.008,j/2+.008,.484,.484)}
 }else{
 ctx.fillStyle='#a7bc8b';ctx.fillRect(-64,-64,128,128)
 function dot(x,z,w,h,color){ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,z,w,h,0,0,7);ctx.fill()}
 for(let i=0;i<6000;i++){let a=random()*4;dot(random()*128-64,random()*128-64,a,a*.74,pick(['#e1dcaa12','#66866a11','#e8d59f10','#77865d10']))}
 for(let i=0;i<55000;i++)dot(random()*100-50,random()*90-45,random()*.11,.035,pick(['#5e77374d','#f7ec954d','#eec26a42','#5d863931']))
 for(let i=0;i<3000;i++){let x=random()*128-64;dot(x,18.5+Math.sin(x*.12)*.6,random()*2,2.3+random(),pick(['#d2b99a','#d5be9d','#cdb394']))}
 for(let i=0;i<9200;i++){let x=random()*118-59;dot(x,18.5+Math.sin(x*.12)*.6+random()*5-2.5,.03+random()*.13,.045,pick(['#a3865e88','#ffe7b660']))}
 for(let i=0;i<500;i++)dot(random()*1.8-.9,random()*4+13,.74,.78,'#d5be9d')
 for(let i=0;i<25;i++)dot(-39+random()*12,-10+random()*20,1.5,2,'#87a07013')
 }
 arte18.piso(c,indoor)
 let tex=new T.CanvasTexture(c);if(!indoor)tex.wrapS=tex.wrapT=T.MirroredRepeatWrapping;tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 return tex
}
const timber=0x834b2a,walnut=0x60361e,plaster=0xf2dfb8,trim=0xcaa57d,slate=0x526268,gold=0xe2b654
function beam(x,y,z,u,v,w,rad,c,line=false){
 let a=new V(u-x,v-y,w-z),h=a.length(),r=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new V(0,1,0),a.normalize()),'YXZ')
 B((x+u)/2,(y+v)/2,(z+w)/2,rad,h,rad,c,line,r.x,r.y,r.z)
}
// Mantém o consumo de sementes que determina a posição das árvores vizinhas.
function tree(x,z,k=1,fruit=false){
 for(let j=0;j<25;j++)random()
 Paisagem28.arvore(x,z,k,fruit)
}
function hedge(x,z,k){
 for(let j=0;j<20;j++)random()
 Paisagem28.arbusto(x,z,k)
}
function fence(x,z,u,v){
 let n=Math.ceil(Math.hypot(u-x,v-z)/2.65)
 for(let i=0;i<=n;i++){
 let a=x+(u-x)*i/n,b=z+(v-z)*i/n
 B(a,.69,b,.193,1.38,.193,0x906d4c,true)
 B(a,.151,b,.229,.302,.229,0x70563d);B(a,1.39,b,.254,.086,.254,0xb7946d)
 B(a,1.453,b,.184,.045,.184,0xd6b58c)
 if(i<n)for(let y of [.47,1.04])beam(a,y,b,a+(u-x)/n,y,b+(v-z)/n,.133,0xad835d,true)
 }}
function scenery(){
 floorTexture(false);start()
 for(let i=0;i<4;i++){
 let [l,r,t,b]=lots[i];if(i)continue
 if(i===0){fence(l,b,-2,b);fence(2,b,r,b);if(!s.land.includes(1))fence(l,b,l,t);if(!s.land.includes(2))fence(r,b,r,t);if(!s.land.includes(3))fence(l,t,r,t)}
 else{}
 }
 for(let i of [1,2,3]){let [l,r,t,b]=lots[i];if(i!==3){fence(l,b,r,b);fence(l,t,r,t);if(i===1)fence(l,t,l,b);else fence(r,t,r,b)}else{fence(l,t,r,t);fence(l,t,l,b);fence(r,t,r,b)}}
 for(let i of [-1,1])Arredores28.portao(i)
 for(let i=0;i<86;i++){
 let x=random()*90-45,z=random()*69-41
 if((Math.abs(x)<41&&z<22&&z>-35)&&(Math.abs(x)<20||z>-15))continue
 if(z>14&&z<22)continue
 tree(x,z,.78+random()*.94)
 }
 for(let i=-40;i<=40;i+=4.3){tree(i,24+random()*3,1+random()*.52);if(Math.abs(i)>19)tree(i,-17-random()*4,1.25+random()*.5)}
 for(let i=-15;i<=16;i+=5)tree(i,-37+random()*2,1.4)
 for(let i=0;i<3;i++){let [l,r,t,b]=lots[i+1];if(s.land.includes(i+1))continue
 for(let j=0;j<12;j++)tree(l+3+(j%4)*(r-l-5)/3,t+3+Math.floor(j/4)*(b-t-6)/2,.82+random()*.42,i===0)}
 for(let j=0;j<200;j++){
 let x=random()*37-18.5,z=random()*27-13.5;if(Math.abs(x)<15&&Math.abs(z)<11||Math.abs(x)<2.3)continue
 if(j%7===0)hedge(x,z,.55+random()*.6)
 for(let i=0;i<6;i++){let u=x+random()*.7,v=z+random()*.7
 const h=.3+random()*.3,c=pick([0x728851,0x98a76f,0x708556]);random()
 Paisagem28.mato(u,v,h,c,i%3?null:pick([0xeac887,0xfff5da,0xc78069]))}
 }
 for(let [x,z,k] of [[-16,-10,1.58],[15,-11,1.28],[16,8,1.22],[-16,10,.96],[-11,-12,1.04],[10,-11,.9]])if(!s.stock['tree'+x]&&!s.items.some(a=>Math.abs(x-a.x)<size(a)[0]/2+1.2&&Math.abs(z-a.z)<size(a)[1]/2+1.2))tree(x,z,k)
 Jardim34.cenario()
 for(let j=-42;j<=42;j+=.46){let z=18.5+Math.sin(j*.12)*.6;for(let h of [-1,1])B(j,.012,z+h*1.22,.47,.012,.18,0xc7ad8d)}
 bake()
 for(let [i,[x,z]] of [[-31,-24],[29,-25],[34,30],[-29,30]].entries()){start();Arredores28.vizinha(i);bake(x,z,z>0?2:0)}
}
