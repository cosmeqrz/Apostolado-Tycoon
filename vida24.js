// Água que se mexe e bichos no terreno: patos do lago, passarinhos, e de vez em quando um gato ou um cachorro.
const vida24={g:new T.Group(),bichos:[],aguas:[],gotas:null,t:0,last:0,prox:2,visita:18+Math.random()*25,cena:''};vida24.g.visible=false;scene.add(vida24.g)

/* ---------- Água ---------- */
const relogio24={value:0}
const matAgua24=agua28(relogio24)
const disco24=new T.CircleGeometry(1,48).rotateX(-Math.PI/2),anel24=new T.RingGeometry(.86,1,36).rotateX(-Math.PI/2)
function noLugar24(a,x,z){const r=(a.r||0)*Math.PI/2;return [a.x+x*Math.cos(r)+z*Math.sin(r),a.z-x*Math.sin(r)+z*Math.cos(r)]}
function aguas24(){
 for(const q of vida24.aguas)for(const n of q.aneis)n.m.material.dispose()
 vida24.aguas=[];vida24.gotas=null;if(room||yard()||studio)return
 const espelho=(a,y,rx,rz,dentro=0)=>{const m=new T.Mesh(disco24,matAgua24);m.position.set(a.x,y,a.z);m.scale.set(rx,1,rz);m.rotation.y=(a.r||0)*Math.PI/2;m.receiveShadow=true;root.add(m);const q={a,y,rx,rz,aneis:[]};if(!dentro)for(let i=0;i<3;i++){const n=new T.Mesh(anel24,new T.MeshBasicMaterial({color:0xeaf6f2,transparent:true,opacity:0,depthWrite:false}));n.position.y=y+.012;root.add(n);q.aneis.push({m:n,t:9,d:1})}vida24.aguas.push(q);return q}
 const fontes=[]
 for(const a of s.items)if(!inside(a)){const nv=typeof nivel22==='function'?nivel22(a):a.lv||0;if(nv<0)continue
 if(a.type==='parque'&&nv>0)espelho(a,.296,2.74,2.25)
 else if(a.type==='fonte'){espelho(a,.418,1.27,1.27);espelho(a,1.552,.665,.665,1);fontes.push(a)}
 else if(a.type==='poco')espelho(a,.536,.9,.9,1)}
 if(fontes.length){const m=new T.InstancedMesh(new T.IcosahedronGeometry(.5,1),new T.MeshLambertMaterial({color:0xdff1ee}),fontes.length*56);m.userData.custom=true;m.frustumCulled=false;root.add(m);vida24.gotas={m,fontes}}
}
function anelAgua24(q,x,z,k=.6){const n=q.aneis.find(n=>n.t>=n.d);if(!n)return;n.t=0;n.d=1.5;n.k=k;n.m.position.x=x;n.m.position.z=z}
const matriz24=new T.Matrix4(),vv24=new V(),qq24=new T.Quaternion(),ee24=new V()
function mexeAgua24(dt){
 relogio24.value+=dt;reflexos28()
 for(const q of vida24.aguas)for(const n of q.aneis){if(n.t>=n.d){n.m.visible=false;if(Math.random()<dt*.12){const a=Math.random()*6.3,r=Math.random()*.6,p=noLugar24(q.a,Math.cos(a)*q.rx*r,Math.sin(a)*q.rz*r);anelAgua24(q,...p,.35)}continue}n.t+=dt;const u=n.t/n.d,k=.08+u*(n.k||.5);n.m.visible=true;n.m.scale.set(k,1,k);n.m.material.opacity=.33*(1-u)**1.35}
 const g=vida24.gotas;if(!g)return;let i=0;for(const a of g.fontes)for(let j=0;j<8;j++)for(let k=0;k<7;k++){const v=(k/7+relogio24.value*.95+j*.13)%1,an=j*.7854,r=.655+.35*v,e=.032+.014*Math.sin(k*3+j);vv24.set(a.x+Math.cos(an)*r,1.56-1.14*v*v,a.z+Math.sin(an)*r);ee24.set(e,e*(1.3+v*1.5),e);g.m.setMatrixAt(i++,matriz24.compose(vv24,qq24,ee24))}
 g.m.instanceMatrix.needsUpdate=true
}

/* ---------- Bichos: volumes lisos feitos de tubos ---------- */
const cor24=new T.Color()
function tubo24(P,R,cor,o={}){
 const n=o.n||12,m=o.m||14,cv=new T.CatmullRomCurve3(P.map(p=>new V(...p))),pos=[],col=[],idx=[],raio=i=>{const x=i*(R.length-1),k=Math.min(R.length-2,Math.floor(x)),u=x-k,w=u*u*(3-2*u),a=R[k],b=R[k+1],A=Array.isArray(a)?a:[a,a],B=Array.isArray(b)?b:[b,b];return [A[0]+(B[0]-A[0])*w,A[1]+(B[1]-A[1])*w]}
 for(let i=0;i<=m;i++){const u=i/m,p=cv.getPointAt(u),t=cv.getTangentAt(u),l=new V(0,1,0).cross(t);if(l.lengthSq()<.02)l.set(1,0,0);l.normalize();const c=t.clone().cross(l).normalize(),[rx,ry]=raio(u)
 for(let j=0;j<n;j++){const a=j/n*6.2832,q=p.clone().addScaledVector(l,Math.cos(a)*rx).addScaledVector(c,Math.sin(a)*ry);pos.push(q.x,q.y,q.z);cor24.set(typeof cor==='function'?cor(u,Math.sin(a),Math.cos(a)):cor);col.push(cor24.r,cor24.g,cor24.b)}}
 for(let i=0;i<m;i++)for(let j=0;j<n;j++){const a=i*n+j,b=i*n+(j+1)%n,c=a+n,d=b+n;idx.push(a,b,c,b,d,c)}
 return {pos,col,idx}
}
const bola24=(x,y,z,r,cor,k=[1,1,1])=>tubo24([[x,y,z-r*k[2]],[x,y,z-r*.6*k[2]],[x,y,z+r*.6*k[2]],[x,y,z+r*k[2]]],[.001,[r*.86*k[0],r*.86*k[1]],[r*.86*k[0],r*.86*k[1]],.001],cor,{n:9,m:8})
function malha24(lista){const pos=[],col=[],idx=[];for(const q of lista){const b=pos.length/3;for(const v of q.pos)pos.push(v);for(const v of q.col)col.push(v);for(const v of q.idx)idx.push(v+b)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();return g}
const pele24=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),preto24=0x1d1a18
const sombra24=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),f=g.createRadialGradient(32,32,3,32,32,31);f.addColorStop(0,'rgba(30,34,20,.5)');f.addColorStop(1,'rgba(30,34,20,0)');g.fillStyle=f;g.fillRect(0,0,64,64);return new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false})})(),chapa24=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2)
const formas24=new Map()
const forma24=(k,f)=>{let g=formas24.get(k);if(!g)formas24.set(k,g=f());return g}
const patos24=[
 {c:0xf6f2e6,p:0xf6f2e6,h:0xf8f5ea,b:0xe79a2f},
 {c:0xb9b2a4,p:0x7d5a43,h:0x2f6b4c,b:0xd9b33a,colar:0xf3efe2,asa:0x9a9184},
 {c:0x9b7650,p:0xa9845b,h:0x8a6845,b:0xc98a3c,asa:0x7d5d3e}]
const aves24={
 bemtevi:{c:0x8a6a45,p:0xf0c62e,h:0x2b2522,faixa:0xf6f1e2,b:0x2b2522,k:1.08,canto:[2100,2700,1900]},
 sabia:{c:0x7a6148,p:0xcf7a35,h:0x6f5842,b:0xd8b04a,k:1.05,canto:[1500,1750,1600,1300]},
 canario:{c:0xd9b52f,p:0xf5d43c,h:0xf09a2c,b:0xd9c08a,k:.84,canto:[3000,3300,3100,3400]},
 sanhaco:{c:0x6f93a6,p:0xa9c0c8,h:0x7fa3b4,b:0x4b4f52,k:.92,canto:[2600,2300,2700]},
 rolinha:{c:0xa87a5c,p:0xd0a88c,h:0xb3a8a4,b:0x5b5048,k:.98,canto:[620,560,620]},
 ticotico:{c:0x8a6d4e,p:0xd9d0bd,h:0x9a8f82,faixa:0x3a2f28,b:0x6b5a48,k:.8,canto:[2900,2500]},
 cardeal:{c:0x7f858a,p:0xf2ede2,h:0xc93328,b:0xd9cdb8,k:.96,canto:[1900,2300,2000,2400]}}
function pato24(i){
 const q=patos24[i%3],g=new T.Group(),corpo=new T.Group();g.add(corpo)
 const dorso=(u,y)=>y>.15?q.c:q.p
 const tronco=forma24('pato'+i%3,()=>malha24([tubo24([[0,.29,-.33],[0,.235,-.24],[0,.18,-.08],[0,.185,.08],[0,.235,.19],[0,.26,.23]],[.012,[.06,.05],[.135,.115],[.14,.125],[.085,.09],.01],dorso,{n:16,m:18}),
 tubo24([[0,.21,.12],[0,.31,.2],[0,.4,.215],[0,.46,.22]],[.085,.052,.043,.04],u=>q.colar&&u>.52&&u<.7?q.colar:u>.6?q.h:q.p),
 bola24(0,.475,.235,.072,q.h,[.9,.95,1.12]),tubo24([[0,.468,.28],[0,.46,.34],[0,.452,.39]],[[.032,.024],[.036,.014],[.02,.006]],q.b),
 ...[-1,1].map(j=>bola24(j*.055,.492,.262,.012,preto24))]))
 const m=new T.Mesh(tronco,pele24);corpo.add(m)
 const asas=[-1,1].map(j=>{const a=new T.Group();a.position.set(j*.115,.25,.07);a.add(new T.Mesh(forma24('asap'+i%3+j,()=>malha24([tubo24([[0,0,.05],[j*.025,-.01,-.04],[j*.02,-.005,-.2],[0,.02,-.3]],[[.012,.03],[.022,.075],[.018,.062],[.004,.01]],(u,y)=>u>.7?shade18?.(q.asa||0xe9e3d3)??(q.asa||0xe9e3d3):q.asa||0xece7d8)])),pele24));corpo.add(a);return a})
 const pernas=[-1,1].map(j=>{const a=new T.Group();a.position.set(j*.06,.13,0);a.add(new T.Mesh(forma24('pernap',()=>malha24([tubo24([[0,0,0],[0,-.06,0],[0,-.115,.01]],[.016,.012,.012],0xe08a2c,{n:7,m:5}),tubo24([[0,-.118,-.015],[0,-.12,.04],[0,-.122,.085]],[[.012,.008],[.034,.008],[.04,.004]],0xe08a2c,{n:8,m:5})])),pele24));g.add(a);return a})
 g.scale.setScalar(1.28);return {g,corpo,asas,pernas,tam:.62}
}
function ave24(nome){
 const q=aves24[nome],g=new T.Group(),corpo=new T.Group();g.add(corpo);corpo.position.y=.1
 corpo.add(new T.Mesh(forma24('ave'+nome,()=>malha24([tubo24([[0,.0,-.23],[0,.012,-.14],[0,.025,-.05],[0,.05,.04],[0,.085,.1],[0,.1,.125]],[[.028,.005],[.024,.012],[.06,.056],[.068,.066],[.045,.048],.01],(u,y)=>y>.05||u<.3?q.c:q.p,{n:14,m:18}),
 bola24(0,.125,.105,.052,(u,y)=>q.faixa&&y>.3&&y<.85&&u>.2?q.faixa:nome==='sabia'&&y<-.4?q.p:q.h),tubo24([[0,.122,.148],[0,.118,.175],[0,.112,.205]],[[.014,.016],[.011,.011],[.002,.002]],q.b,{n:7,m:5}),...[-1,1].map(j=>bola24(j*.041,.135,.128,.0095,nome==='bemtevi'?0xf6f1e2:preto24)),
 ...(nome==='cardeal'?[tubo24([[0,.16,.1],[0,.2,.07],[0,.215,.03]],[[.02,.03],[.012,.02],[.002,.002]],q.h,{n:7,m:6})]:[]),
 ...[-1,1].map(j=>tubo24([[j*.022,-.01,.02],[j*.024,-.06,.03],[j*.024,-.097,.028]],[.007,.005,.005],0x6b5140,{n:5,m:4})),...[-1,1].map(j=>tubo24([[j*.024,-.098,0],[j*.024,-.098,.03],[j*.024,-.098,.062]],[.004,.007,.003],0x6b5140,{n:5,m:3}))])),pele24))
 const asas=[-1,1].map(j=>{const a=new T.Group();a.position.set(j*.045,.065,.045);a.add(new T.Mesh(forma24('asa'+nome+j,()=>malha24([tubo24([[0,0,0],[j*.07,.006,-.012],[j*.15,.002,-.045],[j*.215,-.004,-.1]],[[.012,.052],[.011,.058],[.008,.046],[.002,.006]],u=>u>.6?cor24.set(q.c).multiplyScalar(.7).getHex():q.c,{n:10,m:10})])),pele24));corpo.add(a);return a})
 g.scale.setScalar(1.75*q.k);return {g,corpo,asas,pernas:[],tam:.3,canto:q.canto}
}
function quatro24(tipo){
 const G=tipo==='gato',g=new T.Group(),corpo=new T.Group();g.add(corpo);const cara=0xc58a4e,claro=0xe6bd86,L=0xd98a3d,listra=0xb1642a,B=0xf5ead8
 const pelo=G?(u,y)=>y<-.62?B:Math.sin(u*46)>.35&&y>-.2?listra:L:(u,y)=>y<-.6?claro:cara,H=G?.27:.47,k=G?.62:1
 corpo.add(new T.Mesh(forma24('tronco'+tipo,()=>malha24([tubo24([[0,H+.02*k,-.36*k],[0,H+.02*k,-.27*k],[0,H,-.05*k],[0,H-.005,.16*k],[0,H+.05*k,.29*k],[0,H+.08*k,.35*k]],[.02*k,[.1*k,.115*k],[.105*k,.12*k],[.118*k,.145*k],[.09*k,.11*k],.03*k],pelo,{n:16,m:22}),tubo24([[0,H+.03*k,.24*k],[0,H+.13*k,.33*k],[0,H+.22*k,.39*k]],[.1*k,.077*k,.07*k],G?(u,y)=>y<-.3?B:L:(u,y)=>y<-.4?claro:cara)])),pele24))
 const cab=new T.Group();cab.position.set(0,H+.25*k,.4*k);corpo.add(cab)
 cab.add(new T.Mesh(forma24('cabeca'+tipo,()=>malha24(G?[bola24(0,.02,.02,.088,(u,y)=>y<-.25&&u>.5?B:Math.sin(u*30)>.5&&y>.3?listra:L,[1.08,.95,1]),bola24(0,-.012,.092,.034,B,[1.25,.8,1]),bola24(0,.004,.124,.0105,0xc9716a),...[-1,1].flatMap(j=>[bola24(j*.041,.034,.092,.0155,0x7fa24b),bola24(j*.042,.034,.105,.0075,preto24),tubo24([[j*.05,.07,.02],[j*.062,.115,.012],[j*.068,.15,.005]],[[.034,.02],[.02,.013],[.002,.002]],L,{n:8,m:6})])]
 :[bola24(0,.02,0,.105,(u,y)=>cara,[.95,.95,1.1]),tubo24([[0,0,.06],[0,-.018,.14],[0,-.028,.215],[0,-.03,.235]],[[.066,.06],[.047,.046],[.036,.034],.012],(u,y)=>y<-.1?claro:cara),bola24(0,-.004,.236,.0195,preto24),...[-1,1].flatMap(j=>[bola24(j*.052,.045,.083,.0145,preto24),tubo24([[j*.075,.085,-.01],[j*.115,.075,.005],[j*.13,.01,.03],[j*.118,-.045,.045]],[[.02,.03],[.018,.044],[.014,.038],[.004,.01]],0xa06a36,{n:9,m:9})]),tubo24([[0,-.052,.1],[0,-.075,.15],[0,-.08,.19]],[[.02,.006],[.02,.006],[.012,.004]],0xd9727c,{n:7,m:5})])),pele24))
 const rabo=new T.Group();rabo.position.set(0,H+.04*k,-.34*k);corpo.add(rabo)
 rabo.add(new T.Mesh(forma24('rabo'+tipo,()=>malha24([G?tubo24([[0,0,0],[0,.03,-.09],[0,.12,-.16],[0,.23,-.16],[0,.29,-.12]],[.028,.024,.022,.021,.012],u=>Math.sin(u*34)>.3?listra:L):tubo24([[0,0,0],[0,.08,-.09],[0,.19,-.12],[0,.27,-.07]],[.036,.034,.028,.008],u=>u>.75?claro:cara)])),pele24))
 const pernas=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([j,f])=>{const a=new T.Group();a.position.set(j*.065*k,H-.03*k,f>0?.2*k:-.25*k);const h=H-.03*k;a.add(new T.Mesh(forma24('perna'+tipo+f,()=>malha24([tubo24(f>0?[[0,.02*k,0],[0,-h*.5,-.01],[0,-h+.03*k,0]]:[[0,.03*k,.01],[0,-h*.42,.04*k],[0,-h*.66,-.045*k],[0,-h+.03*k,-.01*k]],f>0?[.056*k,.036*k,.031*k]:[.078*k,.055*k,.034*k,.03*k],u=>G?u>.78?B:L:u>.8?claro:cara,{n:9,m:10}),bola24(0,-h+.024*k,.02*k,.038*k,G?B:claro,[.95,.62,1.4])])),pele24));g.add(a);return a})
 g.scale.setScalar(G?1.15:1.05);return {g,corpo,cab,rabo,asas:[],pernas,tam:G?.55:.95,H}
}
function novo24(tipo,p,o){
 const g=new T.Group();g.add(p.g);const som=new T.Mesh(chapa24,sombra24);som.scale.set(p.tam*.8,1,p.tam*1.1);som.position.y=.02;g.add(som);p.g.traverse(m=>{if(m.isMesh)m.castShadow=false})
 const b={tipo,...p,raiz:g,som,x:0,y:0,z:0,a:0,ph:Math.random()*9,passo:0,t:0,rota:[],estado:'',...o};vida24.g.add(g);vida24.bichos.push(b);return b
}
const solta24=b=>{b.raiz.removeFromParent();vida24.bichos=vida24.bichos.filter(q=>q!==b)}

/* ---------- Comportamento ---------- */
const livre24=(x,z)=>Math.abs(x)<39&&z<20&&z>-32&&!blocked(x,z)&&!naAgua24(x,z)
const naAgua24=(x,z)=>vida24.aguas.some(q=>q.rx>1.5&&Math.hypot((x-q.a.x)/(q.rx+.5),(z-q.a.z)/(q.rz+.9))<1)
const reta24=(x,z,X,Z)=>{const n=Math.ceil(Math.hypot(X-x,Z-z)/.45);for(let i=1;i<=n;i++)if(!livre24(x+(X-x)*i/n,z+(Z-z)*i/n))return false;return true}
const vira24=(b,al,k)=>b.a+=Math.atan2(Math.sin(al-b.a),Math.cos(al-b.a))*Math.min(1,k)
function anda24(b,dt,v){while(b.rota.length&&Math.hypot(b.rota[0][0]-b.x,b.rota[0][1]-b.z)<.1)b.rota.shift();if(!b.rota.length)return true;const [X,Z]=b.rota[0],dx=X-b.x,dz=Z-b.z,n=Math.hypot(dx,dz),q=Math.min(n,v*dt);b.x+=dx/n*q;b.z+=dz/n*q;vira24(b,Math.atan2(dx,dz),dt*7);b.passo+=q;b.y=floor9(b.x,b.z);return false}
const perto24=(b,d)=>Math.hypot(ac-b.x,az-b.z)<d||crowd16.list.some(p=>Math.hypot(p.x-b.x,p.z-b.z)<d)||b.tipo==='ave'&&vida24.bichos.some(q=>(q.tipo==='gato'||q.tipo==='cachorro')&&Math.hypot(q.x-b.x,q.z-b.z)<d*1.5)
const canta24=(f,v=.012)=>f.forEach((h,i)=>{tone15(h,.09,'sine',v,i*.13,.02);tone15(h*1.12,.05,'sine',v*.6,i*.13+.05,.01)})
const visivel24=b=>Math.hypot(b.x-panX,b.z-panZ)<span*.75
function poePatos24(){
 for(const q of vida24.aguas)if(q.a.type==='parque'&&(typeof nivel22==='function'?nivel22(q.a):q.a.lv||0)===2&&vida24.bichos.filter(b=>b.tipo==='pato').length<4){
 const n=Math.min(3,4-vida24.bichos.filter(b=>b.tipo==='pato').length);for(let i=0;i<n;i++){const [x,z]=noLugar24(q.a,(i-1)*.9,(i%2-.5)*.7);novo24('pato',pato24(i),{x,z,y:q.y-.1,a:i*2,agua:q,estado:'nada',t:3+i*4,ru:i*2.1})}}
}
function tocaPato24(b,dt,t){
 const q=b.agua,r=-(q.a.r||0)*Math.PI/2,loc=(x,z)=>{const c=Math.cos(r),d=Math.sin(r),X=x-q.a.x,Z=z-q.a.z;return [X*c+Z*d,-X*d+Z*c]};b.t-=dt;let baixo=0,asa=0,peh=.55*Math.sin(b.passo*17),roda=0
 if(b.estado==='nada'||b.estado==='bica'){
 const [lx,lz]=loc(b.x,b.z),e=Math.hypot(lx/(q.rx*.72),lz/(q.rz*.7));b.ru+=dt*(.5*Math.sin(t*.37+b.ph)+.3*Math.sin(t*.81+b.ph*2));if(e>.8){const al=Math.atan2(q.a.x-b.x,q.a.z-b.z);b.ru+=Math.atan2(Math.sin(al-b.ru),Math.cos(al-b.ru))*Math.min(1,dt*2.2*(e-.6))}
 for(const o of vida24.bichos)if(o!==b&&o.agua===q&&o.estado==='nada'){const d=Math.hypot(o.x-b.x,o.z-b.z);if(d<.75){const al=Math.atan2(b.x-o.x,b.z-o.z);b.ru+=Math.atan2(Math.sin(al-b.ru),Math.cos(al-b.ru))*dt*1.6}}
 const v=b.estado==='bica'?0:.3+.1*Math.sin(t*.6+b.ph);b.x+=Math.sin(b.ru)*v*dt;b.z+=Math.cos(b.ru)*v*dt;vira24(b,b.ru,dt*3);b.y=q.y-.115+.012*Math.sin(t*2+b.ph);peh=.3*Math.sin(t*6);b.onda=(b.onda||0)-dt;if(v&&b.onda<0){b.onda=1.1;anelAgua24(q,b.x,b.z,.5)}
 if(b.estado==='bica'){baixo=.95*Math.sin(Math.min(1,(b.d-b.t)/b.d)*Math.PI)}
 if(b.t<0){if(b.estado==='nada'&&Math.random()<.55){b.estado='bica';b.t=b.d=2.2}else if(b.estado==='nada'&&vida24.bichos.filter(o=>o.tipo==='pato'&&!['nada','bica'].includes(o.estado)).length<2&&!perto24({x:q.a.x,z:q.a.z},2.2)){
 for(let k=0;k<14;k++){const a=Math.random()*6.283,[bx,bz]=noLugar24(q.a,Math.cos(a)*(q.rx+.95),Math.sin(a)*(q.rz+.95));if(!blockedSem24(q.a,bx,bz)){b.salto={de:[b.x,b.y,b.z],para:[bx,floor9(bx,bz),bz],u:0};b.estado='salta';break}}if(b.estado==='nada')b.t=5}
 else{b.estado='nada';b.t=5+Math.random()*9}}
 }else if(b.estado==='salta'){
 const j=b.salto,d=Math.hypot(j.para[0]-j.de[0],j.para[2]-j.de[2]);j.u=Math.min(1,j.u+dt*1.7/Math.max(1,d));const u=j.u;b.x=j.de[0]+(j.para[0]-j.de[0])*u;b.z=j.de[2]+(j.para[2]-j.de[2])*u;b.y=j.de[1]+(j.para[1]-j.de[1])*u+Math.sin(u*Math.PI)*.62;vira24(b,Math.atan2(j.para[0]-j.de[0],j.para[2]-j.de[2]),dt*9);asa=.9+.8*Math.sin(t*34);peh=0
 if(u>=1){if(j.volta){b.estado='nada';b.ru=b.a;b.t=6+Math.random()*10;anelAgua24(q,b.x,b.z,1)}else{b.estado='passeia';b.voltas=2+Math.floor(Math.random()*3);b.t=0}}
 }else if(b.estado==='passeia'){
 const chegou=anda24(b,dt,.52);roda=chegou?0:.11*Math.sin(b.passo*17);if(chegou){peh=0;baixo=b.cisca?.62*Math.abs(Math.sin(t*3.2+b.ph)):0
 if(b.t<0){if(b.voltas-->0){for(let k=0;k<12;k++){const a=Math.random()*6.283,R=1.5+Math.random()*3.6,X=b.x+Math.cos(a)*R,Z=b.z+Math.sin(a)*R;if(Math.hypot(X-q.a.x,Z-q.a.z)<9&&reta24(b.x,b.z,X,Z)){b.rota=[[X,Z]];break}}b.cisca=Math.random()<.7;b.t=3+Math.random()*4}
 else{const dx=b.x-q.a.x,dz=b.z-q.a.z,n=Math.hypot(dx,dz),X=q.a.x+dx/n*(q.rx+.95),Z=q.a.z+dz/n*(q.rz+1.05);b.rota=[[X,Z]];b.estado='volta'}}}
 }else if(b.estado==='volta'){roda=.11*Math.sin(b.passo*17);if(anda24(b,dt,.6)){const dx=b.x-q.a.x,dz=b.z-q.a.z,n=Math.hypot(dx,dz);b.salto={de:[b.x,b.y,b.z],para:[q.a.x+dx/n*1.1,q.y-.115,q.a.z+dz/n*.9],u:0,volta:true};b.estado='salta'}}
 b.pernas[0].rotation.x=peh;b.pernas[1].rotation.x=-peh;for(const j of [0,1]){b.pernas[j].visible=!['nada','bica'].includes(b.estado);b.asas[j].rotation.z=(j?1:-1)*asa}b.corpo.rotation.set(baixo,0,roda);b.corpo.position.set(0,baixo*.05,-baixo*.05);b.som.visible=!['nada','bica'].includes(b.estado)
}
const blockedSem24=(a,x,z)=>Math.abs(x)>39||z>20||z<-32||s.items.some(i=>i!==a&&!inside(i)&&!passable11.includes(i.type)&&Math.abs(i.x-x)<(defs[i.type][i.r%2?2:1]||1)/2+.35&&Math.abs(i.z-z)<(defs[i.type][i.r%2?1:2]||1)/2+.35)

const raio24=new T.Raycaster();raio24.far=30;raio24.camera=cam
// Pousos no alto: a cruz, os postes, os telhados. Medidos uma vez por cenário.
function poleiros24(){
 if(vida24.poleiros)return vida24.poleiros;const L=[];root.updateMatrixWorld(true)
 for(const g of objs){const a=g.userData.item;if(!a||L.length>9||!['cruz','poste','luminaria','casa','sala','poco','pergola','assento','capela','horta'].includes(a.type)||typeof emObra22==='function'&&emObra22(a.id))continue;const x=a.x+(a.type==='capela'?.4:0),z=a.z+(a.type==='capela'?2:0);raio24.set(new V(x,26,z),new V(0,-1,0));const h=raio24.intersectObject(g,true).find(h=>h.object.isInstancedMesh);if(h&&h.point.y>.4)L.push([x,h.point.y,z])}
 return vida24.poleiros=L
}
function pouso24(perto){
 if(Math.random()<.3&&!perto){const P=poleiros24().filter(p=>Math.hypot(p[0]-panX,p[2]-panZ)<span*.8&&!vida24.bichos.some(b=>b.tipo==='ave'&&Math.hypot(b.x-p[0],b.z-p[2])<.6));if(P.length)return [...P[Math.floor(Math.random()*P.length)],1]}
 for(let k=0;k<16;k++){const a=Math.random()*6.283,R=perto?.5+Math.random()*1.2:2+Math.random()*Math.min(17,span*.42),x=(perto?perto[0]:panX)+Math.cos(a)*R,z=(perto?perto[2]:panZ)+Math.sin(a)*R;if(livre24(x,z)&&!perto24({x,z,tipo:'ave'},2.3))return [x,floor9(x,z),z,0]}
 return null
}
function voa24(b,para,some=false){const de=[b.x,b.y,b.z],d=Math.hypot(para[0]-de[0],para[1]-de[1],para[2]-de[2]);b.voo={de,para,u:0,d:Math.max(.8,d/(some?7.5:6)),alto:Math.min(3.4,.5+d*.13),some};b.estado='voa'}
function chegaAves24(){
 const nomes=Object.keys(aves24),nome=nomes[Math.floor(Math.random()*nomes.length)],n=nome==='rolinha'?2+Math.floor(Math.random()*2):Math.random()<.3?2:1;let base=null
 for(let i=0;i<n;i++){const p=pouso24(base);if(!p)return;base??=p;const a=Math.random()*6.283,b=novo24('ave',ave24(nome),{nome,x:p[0]+Math.cos(a)*19,y:7+Math.random()*4,z:p[2]+Math.sin(a)*19,a:a+Math.PI,fica:7+Math.random()*13});voa24(b,p);if(!i&&Math.random()<.5)setTimeout(()=>vida24.g.visible&&visivel24(b)&&canta24(b.canto),1500+Math.random()*2500)}
}
function foge24(b){const a=Math.random()*6.283;voa24(b,[b.x+Math.cos(a)*24,9+Math.random()*4,b.z+Math.sin(a)*24],true)}
function tocaAve24(b,dt,t){
 let asa=1.36,rx=0;b.som.visible=b.estado!=='voa'
 if(b.estado==='voa'){const v=b.voo;v.u=Math.min(1,v.u+dt/v.d);const u=v.u,x=b.x,z=b.z,e=v.some?u*u*.4+u*.6:1-(1-u)*(1-u)*.5-(1-u)*.5;b.x=v.de[0]+(v.para[0]-v.de[0])*e;b.z=v.de[2]+(v.para[2]-v.de[2])*e;b.y=v.de[1]+(v.para[1]-v.de[1])*e+Math.sin(u*Math.PI)*v.alto;if(Math.hypot(b.x-x,b.z-z)>.002)vira24(b,Math.atan2(b.x-x,b.z-z),dt*9);const plana=u>.25&&u<.8&&Math.sin(t*2.3+b.ph)>.35;asa=plana?.12:.75*Math.sin(t*31+b.ph);rx=u>.85&&!v.some?-.5*(u-.85)/.15:-.1;if(u>=1){if(v.some)return solta24(b);b.estado='pousa';b.t=.5;b.alto=v.para[3]}}
 else{
 b.fica-=dt;b.t-=dt;if(!b.alto&&perto24(b,1.75)||b.fica<0){if(b.fica>0||Math.random()<.65)return foge24(b);const p=pouso24();if(!p)return foge24(b);b.fica=6+Math.random()*10;return voa24(b,p)}
 if(b.pulo){b.pulo.u=Math.min(1,b.pulo.u+dt*5.5);const j=b.pulo;b.x=j.x+(j.X-j.x)*j.u;b.z=j.z+(j.Z-j.z)*j.u;b.y=j.y+.09*Math.sin(j.u*Math.PI);if(j.u>=1)b.pulo=null}
 else if(b.t<0){const k=Math.random();if(k<.5&&!b.alto){const a=b.a+(Math.random()-.5)*2.2,X=b.x+Math.sin(a)*.28,Z=b.z+Math.cos(a)*.28;if(livre24(X,Z)){b.a=a;b.pulo={x:b.x,z:b.z,X,Z,y:floor9(X,Z),u:0}}b.t=.16+Math.random()*.5}else if(k<.85){b.bica=.7;b.t=.8+Math.random()*.9}else{b.a+=(Math.random()-.5)*1.6;b.t=.6+Math.random()*1.6}}
 if(b.bica>0){b.bica-=dt;rx=b.alto?.2:.85*Math.abs(Math.sin(b.bica*9))}
 }
 for(const j of [0,1]){b.asas[j].rotation.set(0,b.estado==='voa'?0:(j?1:-1)*1.32,(j?1:-1)*(b.estado==='voa'?asa:-.08));if(b.estado!=='voa')b.asas[j].scale.set(.92,1,.62);else b.asas[j].scale.set(1.25,1,1.15)}b.corpo.rotation.x=rx
}
function chegaVisita24(){
 const tem=k=>vida24.bichos.some(b=>b.tipo===k),k=tem('gato')?'cachorro':tem('cachorro')?'gato':Math.random()<.5?'gato':'cachorro';if(tem(k))return
 const lado=Math.random()<.5?-1:1,b=novo24(k,quatro24(k),{x:lado*39,z:18.5,a:-lado*1.57,estado:'anda',fica:55+Math.random()*50});b.y=floor9(b.x,b.z);destino24(b)
}
function destino24(b){
 if(b.fica<0){b.sai=true;const r=route16({x:b.x,z:b.z},b.x<0?-39:39,18.5);b.rota=r?[...r,[b.x<0?-41:41,18.5]]:[];if(!r)solta24(b);return}
 for(let k=0;k<14;k++){const a=Math.random()*6.283,R=2+Math.random()*9,c=b.tipo==='cachorro'&&Math.random()<.35?[ac,az]:[clamp(panX,-26,26),clamp(panZ,-14,12)],X=c[0]+Math.cos(a)*(c[0]===ac?1.6:R),Z=c[1]+Math.sin(a)*(c[0]===ac?1.6:R);if(livre24(X,Z)){const r=route16({x:b.x,z:b.z},X,Z);if(r){b.rota=r.filter(p=>!naAgua24(...p));return}}}
}
function tocaQuatro24(b,dt,t){
 const G=b.tipo==='gato';b.fica-=dt;b.t-=dt;b.feliz=Math.max(0,(b.feliz||0)-dt);let senta=b.senta||0,mov=0,deita=b.deita||0
 if(b.estado==='anda'){const v=b.sai?1.5:G?.72:1.15;if(anda24(b,dt,v)){if(b.sai)return solta24(b);b.estado=['senta','senta',G?'deita':'cheira'][Math.floor(Math.random()*3)];b.t=7+Math.random()*9}else mov=1}
 else if(b.t<0&&!b.feliz){b.estado='anda';destino24(b)}
 const k=Math.min(1,dt*4);b.senta=senta+=((b.estado==='senta'?1:0)-senta)*k;b.deita=deita+=((b.estado==='deita'?1:0)-deita)*k;b.mov=(b.mov||0)+(mov-(b.mov||0))*Math.min(1,dt*8);mov=b.mov
 const f=b.passo*(G?13:8.6),H=b.H,q=.46*mov,K=G?.62:1,gi=.52*senta,cy=-H*.62*deita-H*.2*senta+.012*mov*Math.abs(Math.sin(f)),cz=(G?.06:.1)*senta
 b.corpo.rotation.x=-gi;b.corpo.position.set(0,cy,cz)
 // As pernas acompanham o corpo: sentado, as da frente ficam retas e as de trás dobram.
 b.pernas.forEach((p,i)=>{const fr=i<2,h=H-.03*K,z0=(fr?.2:-.25)*K,y=h*Math.cos(gi)+z0*Math.sin(gi)+cy,z=-h*Math.sin(gi)+z0*Math.cos(gi)+cz;p.position.y=y;p.position.z=z;p.rotation.x=q*Math.sin(f+[0,Math.PI,Math.PI*.9,-.1*Math.PI][i])+(fr?0:-1.3*senta)+deita*(fr?-1.4:-1.35);p.scale.y=1+(fr?(y/h-1)*senta:-.3*senta)*(1-deita)})
 const cheira=b.estado==='cheira';b.cab.rotation.set(.52*senta+(cheira?.7+.12*Math.sin(t*7):.06*Math.sin(t*1.3+b.ph))-(b.feliz?.25:0),.42*Math.sin(t*.5+b.ph)*(1-mov*.7),b.feliz?.16*Math.sin(t*5):0);if(G&&b.estado==='senta'&&Math.sin(t*.45+b.ph)>.55){b.cab.rotation.x+=.45+.12*Math.sin(t*8);b.cab.rotation.y=.5}
 b.rabo.rotation.set(G?.25*Math.sin(t*1.4)-.6*deita-.5*senta:-.2-.5*senta,0,0);b.rabo.rotation.y=G?.35*Math.sin(t*1.1+b.ph):(.28+(b.feliz?.5:0)+senta*.2)*Math.sin(t*(b.feliz?19:9))
}
// Um toque no bicho: carinho no cachorro e no gato, e as aves reagem.
function toque24(x,y){
 if(!vida24.g.visible||room)return false;let m=30,b=null;for(const q of vida24.bichos){const v=new V(q.x,q.y+(q.tam>.5?.35:.15),q.z).project(cam),d=Math.hypot((v.x+1)*innerWidth/2-x,(1-v.y)*innerHeight/2-y);if(d<m){m=d;b=q}}
 if(!b)return false
 if(b.tipo==='ave'){canta24(b.canto,.03);if(b.estado!=='voa')foge24(b)}
 else if(b.tipo==='pato'){for(const i of [0,1])tone15(330-i*40,.12,'sawtooth',.035,i*.17,.01);if(b.estado==='nada')b.t=0}
 else{b.feliz=2.6;if(b.estado==='anda'&&!b.sai){b.estado='senta';b.rota=[]}b.t=Math.max(b.t,3);if(b.tipo==='gato'){tone15(620,.28,'triangle',.05,0,.06);tone15(500,.22,'triangle',.04,.2,.03)}else for(const i of [0,1])tone15(300-i*30,.1,'square',.035,i*.2,.01)
 const e=document.createElement('i');e.className='afago24';e.innerHTML=icon('heart');const v=new V(b.x,b.y+.9,b.z).project(cam);e.style.left=(v.x+1)*innerWidth/2+'px';e.style.top=(1-v.y)*innerHeight/2+'px';document.body.append(e);icons();setTimeout(()=>e.remove(),1300)}
 return true
}
const tap24=tap;tap=function(x,y){if(!tool&&!edit&&toque24(x,y))return;tap24(x,y)}
function limpa24(){for(const b of [...vida24.bichos])solta24(b);vida24.poleiros=null}
function mexe24(now){
 const v=vida24,dt=Math.min(.16,Math.max(.001,(now-v.last)/1000));v.last=now;v.t+=dt;const t=v.t;mexeAgua24(dt)
 const noite=night15(),aves=v.bichos.filter(b=>b.tipo==='ave');v.prox-=dt;if(conv43)v.prox=Math.max(v.prox,3);if(v.prox<0){v.prox=noite?20:2.2+Math.random()*4.5;if(!noite&&aves.length<8&&crowd16.lag<90)chegaAves24()}
 // Numa conversa a câmera chega perto: as aves saem da frente.
 if(noite)for(const b of aves)if(b.estado!=='voa'&&Math.random()<dt*.4)foge24(b)
 v.visita-=dt;if(v.visita<0){v.visita=70+Math.random()*80;chegaVisita24()}
 for(const b of [...v.bichos]){if(b.tipo==='pato')tocaPato24(b,dt,t);else if(b.tipo==='ave')tocaAve24(b,dt,t);else tocaQuatro24(b,dt,t);if(b.raiz.parent){b.raiz.position.set(b.x,b.y,b.z);b.raiz.rotation.y=b.a;if(b.tipo==='ave'){const c=conv43||b.raiz.position.distanceTo(cam.position)<9;b.raiz.visible=!c}}}
}
const crowdTick24=crowdTick16;crowdTick16=function(now){
 const r=crowdTick24(now),on=folk16.visible&&!room;if(vida24.g.visible!==on){vida24.g.visible=on;vida24.last=now;if(!on&&!r)return true}
 if(on&&r)mexe24(now);return r
}
const rebuild24=rebuild;rebuild=function(){
 rebuild24();const chave=room||yard()||studio?'':JSON.stringify([s.items.filter(a=>!inside(a)).map(a=>[a.id,a.x,a.z,a.r,a.lv]),s.obras?.length]);vida24.poleiros=null;aguas24()
 if(studio){vida24.cena='';return}
 if(chave&&chave!==vida24.cena){vida24.cena=chave;for(const b of [...vida24.bichos])if(b.tipo==='pato'||!livre24(b.x,b.z)&&b.tipo!=='ave')solta24(b);poePatos24()}
 else for(const b of vida24.bichos)if(b.agua)b.agua=vida24.aguas.find(q=>q.a.id===b.agua.a.id)||b.agua
}
