// A cidade de Vale do Cedro: um mapa em 3D para ir ao mercado, ao hospital e às casas, tudo com um toque.
const TELHA44=[0xb5603f,0x9c5238,0xa9583a,0x8a4a3a],MURO44=[0xf3e4c4,0xe9c9a0,0xdfe3d2,0xf0d3c0,0xd9dfe6,0xf2ddb0],PORTA44=[0x3f6b7a,0x7a3b32,0x4a7a4a,0x6b4a86,0x8a5a2a]
/* ---------- Construções ---------- */
function empena44(x,y,z,w,h,d,cor){put(empena20(),x,y,z,w,h,d,cor)}
// Um prédio visto de frente. A porta fica em +z antes de girar.
function predio44(x,z,r,{w=5,d=4.4,h=2.7,cor=MURO44[0],barra,telha=TELHA44[0],porta=PORTA44[0],jan=[-1.6,1.6],px=0,sobe=1.35,lado=1,alto=0}={}){
 local12(x,0,z,r,()=>{
 B(0,.07,.2,w+.7,.14,d+1.1,0xcabfa6,true);B(0,h/2+.1,0,w,h,d,cor,true);if(barra)B(0,.52,0,w+.06,.8,d+.06,barra);B(0,h+.06,0,w+.18,.12,d+.18,0xf6efdd)
 for(const q of alto?[1.55,h-1.35]:[1.75]){for(const u of jan)if(q>1.6||Math.abs(u-px)>1.1||alto)if(!(q<2&&Math.abs(u-px)<1.1))sash12(u,q,d/2+.06,porta);if(lado)for(const j of [-1,1])for(let i=0;i<Math.floor(d/2.1);i++)sash12(j*(w/2+.06),q,-d/2+1.15+i*(d-2.3)/Math.max(1,Math.floor(d/2.1)-1),porta,j<0?3:1)}
 local12(0,.1,0,0,()=>porta12(px,d/2+.05,porta));B(px,.12,d/2+.55,1.7,.14,.8,0xb9ae99,true)
 tiles12(0,h+.1,0,w+.8,d+.9,sobe,telha,true)})
}
function casa44(x,z,r,i){predio44(x,z,r,{w:4.6,d:4,h:2.55,cor:MURO44[i%6],barra:PORTA44[(i*2+1)%5],telha:TELHA44[i%4],porta:PORTA44[i%5],jan:[-1.45,1.45]});local12(x,0,z,r,()=>{for(const j of [-1,1]){planter12(j*1.45,.3,2.35,1);}})}
function igreja44(x,z,r,k=1){local12(x,0,z,r,()=>{
 const w=5.4*k,d=8.6*k,h=4.2*k;B(0,.1,0,w+1,.2,d+1,0xc8bca4,true);B(0,.25,d/2+.7,w*.7,.14,1,0xd4c9b2,true);B(0,h/2+.2,0,w,h,d,0xf4ecd8,true);B(0,.6,0,w+.06,.8,d+.06,0xd8b873)
 empena44(0,h+.2,d/2-.12,w,2*k,.26,0xf4ecd8);local12(0,h+.2,0,1,()=>tiles12(0,0,0,d+.3,w+.8,2*k,TELHA44[1]))
 B(0,1.5*k,d/2+.03,1.7*k,2.7*k,.1,0xd8b873,true);B(0,1.4*k,d/2+.09,1.35*k,2.4*k,.08,0x5b3426,true);for(const j of [-1,1])O(j*.12,1.4*k,d/2+.15,.09,.09,.06,0xe0b04a)
 C(0,h*.83,d/2+.02,1.25*k,.16,1.25*k,0xd8b873,true,Math.PI/2);C(0,h*.83,d/2+.09,1*k,.1,1*k,0x5f86a8,false,Math.PI/2);for(const j of [-1,1])for(let i=0;i<3;i++){B(j*(w/2+.02),2.4*k,-d/2+1.7*k+i*2.4*k,.08,1.9*k,.8*k,0xd8b873);B(j*(w/2+.05),2.4*k,-d/2+1.7*k+i*2.4*k,.06,1.6*k,.56*k,0x5f7f9a)}
 const X=-w/2-.9*k,T0=7.2*k;B(X,T0/2,d/2-1.1*k,2.2*k,T0,2.2*k,0xf4ecd8,true);for(const y of [h,T0-1.9*k])B(X,y,d/2-1.1*k,2.36*k,.16,2.36*k,0xd8b873,true);for(const j of [-1,1]){B(X+j*0,T0-.95*k,d/2+.02,.9*k,1.3*k,.1,0x4b3a30);B(X-1.12*k,T0-.95*k,d/2-1.1*k,.1,1.3*k,.9*k,0x4b3a30)}O(X,T0-1*k,d/2+.06,.5*k,.5*k,.2,0xc79a3f)
 cone(X,T0+.9*k,d/2-1.1*k,3.1*k,1.8*k,3.1*k,TELHA44[1],true);cross(X,T0+2.2*k,d/2-1.1*k,.9*k,0x5b3d29);cross(0,h+2.9*k,d/2-.1,.9*k,0x5b3d29)})
}
function arvore44(x,z,k){tree(x,z,k)}
/* ---------- Lugares ---------- */
// porta: onde o carro para. ponto: onde fica a placa com o nome.
const LUG44={
 chacara:{n:()=>s.own?'Chácara Santa Luzia':'Casa da mãe',ic:'church',porta:[-17,-8.4],ponto:[-17,5.2,-15],bx:[-21.5,-21.5,-12,-9.6]},
 matriz:{n:()=>'Matriz',ic:'lock',porta:[2,-6],ponto:[2,9.4,-13],bx:[-3.4,-21.5,7.4,-7.6]},
 escola:{n:()=>'Escola',ic:'book-open',porta:[14.5,-6],ponto:[14.5,6.6,-11.5],bx:[10.6,-21.5,21.5,-7.6]},
 hospital:{n:()=>'Santa Casa',ic:'hospital',porta:[15.8,7],ponto:[15.8,7,0],bx:[10.6,-4.4,21.5,5.4]},
 praca:{n:()=>'Praça',ic:'trees',porta:[2,7],ponto:[2,4.6,.4],bx:[-3.4,-4.4,7.4,5.4]},
 mercado:{n:()=>'Mercado',ic:'shopping-basket',porta:[-5,12.6],ponto:[1,5.6,12.6],bx:[-3.4,8.6,7.4,21.5]},
 casa0:{ic:'house',porta:[-19,7],ponto:[-19,4.6,1.8]},casa1:{ic:'house',porta:[-13.7,7],ponto:[-13.7,4,1.8]},casa2:{ic:'house',porta:[-8.7,7],ponto:[-8.7,7.2,1.8]},
 casa3:{ic:'house',porta:[9,11.6],ponto:[13.6,6.8,11.6]},casa4:{ic:'house',porta:[9,17.4],ponto:[13.6,4.6,17.4]}}
const lugar44=c=>c.q.tipo===1?'hospital':c.q.tipo===5?'praca':'casa'+c.q.id%5
const doLugar44=k=>visitas41().filter(c=>lugar44(c)===k)
function chao44(){
 start();B(0,-.3,0,47,.6,47,0x9dae62);
 // Ruas de paralelepípedo, com calçada.
 const rua=(x,z,w,d)=>{B(x,.012,z,w+.9,.05,d+.9,0xcbbfa5);B(x,.03,z,w,.05,d,0xa29a8c)}
 rua(3.5,-6,37,2.8);rua(0,7,47,3);rua(-5,0,2.8,47);rua(9,0,2.8,47)
 for(const [x,z,w,d] of [[3.5,-6,37,2.8],[0,7,47,3],[-5,0,2.8,47],[9,0,2.8,47]])B(x,.045,z,w,.05,d,0xa29a8c)
 // Pedras da rua, só alguns desenhos.
 for(let i=0;i<150;i++){const h=i%2,q=(i*7919%470)/10-23.5,v=((i*31)%25)/10-1.25;h?B(q,.07,7+v,.5,.02,.26,0x958d80):B((i%4?-5:9)+v*.9,.07,q,.26,.02,.5,0x958d80)}
 // Estrada de terra até a chácara.
 B(-14.2,.02,-6.4,16,.05,2.4,0xc9a673,true);B(-17,.024,-8,2.4,.05,2.2,0xc9a673);for(let i=0;i<14;i++)B(-21+i*1.1,.05,-6.4+(i%2?.5:-.5),.8,.02,.12,0xb48f5e)
 bake()
}
function cidadeMonta44(){
 chao44()
 // Matriz, de onde o padre foi expulso.
 start();igreja44(2.6,-15,0,1);for(const [x,z,k] of [[-2.2,-19.5,1.1],[-2.4,-9.4,.9],[6.6,-19,1],[6.8,-9.2,.85]])tree(x,z,k);B(2.6,.05,-8.9,3,.05,2.6,0xcbbfa5);bake()
 // Escola.
 start();predio44(15,-13.5,0,{w:8.6,d:5,h:2.9,cor:0xf2ddb0,barra:0x7a3b32,telha:TELHA44[0],porta:0x3f6b7a,jan:[-3.2,-1.6,1.6,3.2]});B(15,3.6,-10.86,2.6,.6,.12,0x7a3b32,true);beam(19.8,0,-9.6,19.8,4.4,-9.6,.09,0xd8d2c4);B(19.3,3.95,-9.6,1,.65,.04,0x4a7a4a);for(const [x,z,k] of [[11.6,-19.4,1.1],[20,-18.6,1.2],[17,-20,1]])tree(x,z,k);for(let i=0;i<5;i++)hedge(11.6+i*1.7+(i>1?1.6:0),-8.8,.7);bake()
 // Santa Casa.
 start();predio44(16,-.3,0,{w:9.2,d:5.6,h:4.8,alto:1,cor:0xf0f0ea,barra:0x9fbfc4,telha:TELHA44[2],porta:0x6f9aa0,jan:[-3.6,-1.9,1.9,3.6]});B(16,5.35,2.62,1.7,1.7,.14,0xfaf7ee,true);B(16,5.35,2.72,.36,1.2,.08,0xb03a34);B(16,5.35,2.72,1.2,.36,.08,0xb03a34);for(const j of [-1,1])for(let i=0;i<2;i++)hedge(16+j*(2+i*1.9),4.4,.75);bake()
 // Praça: fonte, coreto, cruzeiro e bancos.
 start();B(2,.04,.5,10.4,.06,9.4,0xb9c07a,true);for(const [w,d] of [[10.4,1.3],[1.3,9.4]])B(2,.075,.5,w,.04,d,0xdac9a2);C(2,.09,.5,5.2,.05,5.2,0xdac9a2)
 C(2,.3,.5,3,.5,3,0xcfc6b2,true);C(2,.53,.5,2.6,.08,2.6,0x7fb4c4);C(2,.95,.5,.34,1,.34,0xcfc6b2,true);C(2,1.45,.5,1.3,.16,1.3,0xcfc6b2,true);C(2,1.54,.5,1.1,.04,1.1,0x9fd0dc);C(2,1.85,.5,.2,.6,.2,0xcfc6b2);O(2,2.2,.5,.3,.36,.3,0xcfc6b2,true)
 cruzeiro23(-1.7,-2.6,1);C(5.7,.25,-2.4,2.8,.4,2.8,0xd8c9ac,true);for(let i=0;i<6;i++){const a=i*1.047;C(5.7+Math.cos(a)*1.2,1.4,-2.4+Math.sin(a)*1.2,.1,2,.1,0x7a3b32)}cone(5.7,2.9,-2.4,3.4,1.1,3.4,TELHA44[1],true)
 for(const [x,z,k] of [[-2.3,4,.9],[6.4,4.2,.95],[-2.4,.7,.7],[6.6,1,.75],[2,-3.6,.8]])tree(x,z,k);for(const [x,z] of [[-.4,2.8],[4.4,2.8],[-.4,-1.8],[4,-1.4]]){B(x,.45,z,1.3,.08,.42,0x8a5a35,true);B(x,.72,z-.2,1.3,.34,.06,0x8a5a35,true);for(const j of [-1,1])B(x+j*.5,.22,z,.07,.44,.36,0x3a3a3a)}bake()
 // Mercado, de frente para a rua.
 start();predio44(1.6,12.6,3,{w:7,d:6,h:3,cor:0xe9c9a0,barra:0x4a7a4a,telha:TELHA44[0],porta:0x4a7a4a,jan:[-2.3,2.3],px:0});local12(-1.4,0,12.6,3,()=>{for(let i=0;i<14;i++)B(-3.2+i*.49,2.75,.85,.49,.06,1.5,i%2?0xfaf3e2:0x4a7a4a,false,.34);for(const x of [-2.4,2.4])for(let i=0;i<3;i++){B(x-.62+i*.62,.5,1.15,.56,.34,.6,0xb98b52,true);for(let k=0;k<5;k++)O(x-.78+i*.62+(k%3)*.16,.72,1.02+(k>2?.24:0),.17,.17,.17,[0xc9574a,0xe0a63a,0x6f9a3c][i],k<1)}});for(const [x,z,k] of [[6.4,18.6,1],[-2,20,1],[3,20.6,.8]])tree(x,z,k);bake()
 // Casas das famílias.
 start();[[-19,1.8,0],[-13.7,1.8,0],[-8.7,1.8,0],[13.6,11.6,3],[13.6,17.4,3]].forEach(([x,z,r],i)=>casa44(x,z,r,i));for(const [x,z,k] of [[-21.8,-1.5,1],[-16.3,-2.6,.95],[-11,-2.8,1.05],[-7.4,-3.4,.8],[18.6,10,1.05],[19.6,14.6,1.2],[18.4,19.4,1]])tree(x,z,k);bake()
 // Chácara, afastada, com a capela e o pomar.
 start();igreja44(-17,-15.4,0,.62);for(const [x,z,k] of [[-21.5,-20,1.1],[-20.8,-14,1],[-12.8,-20.4,1.2],[-13,-14.4,.9],[-21.4,-10.6,.8],[-12.6,-10.8,.7]])tree(x,z,k);for(const [a,b,c,d] of [[-22.3,-9.6,-18.4,-9.6],[-15.6,-9.6,-12,-9.6],[-12,-9.6,-12,-22.3],[-22.3,-9.6,-22.3,-22.3]]){const n=Math.round(Math.hypot(c-a,d-b)/1.5);for(let i=0;i<=n;i++)B(a+(c-a)*i/n,.45,b+(d-b)*i/n,.12,.9,.12,0x8a5a35,true);for(const y of [.4,.75])beam(a,y,b,c,y,d,.06,0x9a6d40)}bake()
 // Campo na frente: riacho, lavoura e flores.
 start();for(let i=0;i<9;i++)C(-21.5+i*1.7,.02,17.6+Math.sin(i*.9)*1.1,2.8,.05,2.2,0x86b9c6);for(let j=0;j<4;j++)for(let i=0;i<11;i++)G(-20.5+i*1.25,.28,10.4+j*1.1,.5,.55,.5,[0x7f9a45,0x8daa50][(i+j)%2]);for(const [x,z,k] of [[-7.6,20.6,1.1],[-7.8,11,.7],[-22,21.6,.9]])tree(x,z,k);bake()
}
// Uma Kombi de verdade, de duas cores, com bagageiro.
function van44(k=1,cor=0x5e93ad){
 const g=new T.Group(),v=new T.Group();g.add(v);start()
 B(0,.62,0,1.62,.72,3.5,cor,true);B(0,.3,0,1.56,.12,3.4,0x3b3834);B(0,1.27,-.06,1.56,.62,3.3,0xf6eedc,true);B(0,1.62,-.06,1.46,.1,3.16,0xfaf6ea,true);B(0,.99,0,1.65,.06,3.52,0xfaf6ea)
 B(0,1.28,1.6,1.3,.44,.05,0x9fc0c8);B(0,1.28,1.63,.05,.46,.03,0xf6eedc);B(0,1.28,-1.72,1.1,.36,.04,0x9fc0c8)
 for(const j of [-1,1]){for(let i=0;i<4;i++)B(j*.785,1.29,1.08-i*.76,.03,.38,.6,0x9fc0c8);B(j*.82,.66,.62,.02,.6,.02,0x43606e);B(j*.82,.66,-.5,.02,.6,.02,0x43606e);O(j*.55,.68,1.76,.26,.26,.1,0xfff3c8,true);O(j*.6,.6,-1.76,.13,.2,.06,0xb03a34);for(const z of [-1.1,1.12]){C(j*.74,.3,z,.6,.2,.6,0x2f2d2b,true,0,0,Math.PI/2);C(j*.85,.3,z,.3,.03,.3,0xf2ecdc,false,0,0,Math.PI/2)}}
 O(0,.78,1.77,.34,.34,.05,0xfaf6ea,true);B(0,.36,1.8,1.7,.12,.1,0xe9e3d2,true);B(0,.36,-1.8,1.7,.12,.1,0xe9e3d2,true)
 for(const j of [-1,1])beam(j*.62,1.74,-1.3,j*.62,1.74,.9,.03,0x7a7a72);for(const z of [-1.3,-.6,.1,.8])beam(-.62,1.74,z,.62,1.74,z,.03,0x7a7a72);cross(0,1.4,-1.75,.24,0x7a2f38)
 const m=bake();m.removeFromParent();m.position.set(0,0,0);v.add(m);g.scale.setScalar(k);return g
}
const volta44v=[[-5,7],[9,7],[9,-6],[-5,-6]]
function vanAnda44(J,t,dt){const g=J.van,q=J.vq??={x:-5,z:7,a:0,i:1};const [X,Z]=volta44v[q.i],dx=X-q.x,dz=Z-q.z,n=Math.hypot(dx,dz),perto=Math.hypot(J.padre.x-q.x,J.padre.z-q.z)<3.4;if(n<.2){q.i=(q.i+1)%4;return}if(!perto){const m=Math.min(n,3.4*dt);q.x+=dx/n*m;q.z+=dz/n*m}const a=Math.atan2(dx,dz);q.a+=Math.atan2(Math.sin(a-q.a),Math.cos(a-q.a))*Math.min(1,dt*3);g.position.set(q.x+.7*Math.cos(q.a),.07,q.z-.7*Math.sin(q.a));g.rotation.y=q.a}
/* ---------- A cena ---------- */
const andador44=()=>[[[-3.2,8.9],[7.2,8.9],[7.2,5.1],[-3.2,5.1]],[[10.9,8.9],[21,8.9],[21,5.1],[10.9,5.1]],[[-6.9,4.9],[-21.5,4.9],[-21.5,9.1],[-6.9,9.1]],[[7.1,-4.1],[7.1,4.7],[-3.1,4.7],[-3.1,-4.1]],[[10.9,-8],[21,-8],[21,-4.2],[10.9,-4.2]],[[-3,-8],[7,-8],[7,-4.2],[-3,-4.2]],[[-3.1,9.6],[-3.1,20.8],[-6.9,20.8],[-6.9,9.6]],[[10.9,9.6],[10.9,20.8],[7.1,20.8],[7.1,9.6]]]
CENAS39.cidade={nome:'Vale do Cedro',cls:'cid44',lente:'cidade',pan:[15,15],fundo:0x9dae62,bot:92,
 tam:()=>innerWidth<innerHeight?[27,40]:[53,31],centro:J=>innerWidth<innerHeight?[J.c44?.[0]??0,0,J.c44?.[1]??2]:[0,0,0],
 monta(J,A){
 J.cam43={left:-35,right:35,top:35,bottom:-35};Object.assign(sun.shadow.camera,J.cam43);sun.shadow.camera.updateProjectionMatrix()
 cidadeMonta44();J.limites=[-22,-22,22,22]
 J.blocos=[[-22,-22,-18.4,-8],[-15.6,-22,-6.6,-8],[-18.4,-22,-15.6,-9.4],[-22,-4.6,-6.6,5.2],[-3.4,-22,7.4,-7.6],[10.6,-22,22,-7.6],[-3.4,-4.4,7.4,5.2],[10.6,-4.4,22,5.2],[-22,8.8,-6.6,22],[-3.4,8.8,7.4,22],[10.6,8.8,22,22]]
 const [x,z]=J.v.pos||LUG44.chacara.porta;J.c44=[clamp(x*.6,-9,9),clamp(z*.6,-9,9)];J.padreEm(x,z,0);J.padre.v=9;J.padre.f.g.visible=false
 J.carro=kombi26();J.carro.scale.setScalar(3.1);root.add(J.carro);J.carro.position.set(x,.06,z)
 J.pov=andador44().map((r,i)=>{const id=A.quem(i%4===3?A.crianca:A.adulto),k=i%4,p=A.pessoa(id,...r[k],0,'',{ciclo:true,v:.75+.1*(i%3),rota:[...r.slice(k+1),...r.slice(0,k+1)].map(q=>[...q])});return p})
 if(s.ch.kombi44&&(h44().g.ademar||livre13())){J.van=van44(.95);root.add(J.van)}
 // Placas com o nome de cada lugar.
 for(const [k,l] of Object.entries(LUG44)){const cs=doLugar44(k),n=l.n?.()||(cs.length?quem41(cs[0]).split(' ')[0]:'');if(!n)continue
 const o=J.alvo({x:l.ponto[0],y:l.ponto[1],z:l.ponto[2],r:2.2,cls:'lugar44 '+(cs.length?'tem ':'')+k,k,perto:l.porta,faz(){J.chega(k)}});o.e.innerHTML='<b>'+(cs.length&&k.startsWith('casa')?Elenco.retrato(Elenco.fiel(cs[0].q.id)):icon(l.ic))+'<span>'+n+'</span>'+(cs.length?'<em>'+cs.length+'</em>':'')+'</b>'}
 J.chega=k=>{J.v.pos=[J.padre.x,J.padre.z];lugarAbre44(k,J)}
 // Um encontro na calçada por dia.
 const e=!today('rua44')&&encontro44();if(e){const p=J.pov[(s.day*3)%8];J.enc=J.alvo({x:p.x,y:2.6,z:p.z,r:1,cls:'enc44',faz(){const q=J.enc;J.tira(q);p.ciclo=false;p.rota=[];s.done.push('rua44');conversa43(e,()=>{if(visita39?.J===J){p.ciclo=true;p.rota=andador44()[J.pov.indexOf(p)]}})}});J.encP=p;J.enc.e.innerHTML='<b>'+icon('message-circle')+'</b>'}
 J.meta(visitas41().length?'Toque num lugar marcado para ir até lá.':'Toque num lugar para o padre ir até lá.')
 },
 quadro(J,t,dt){
 const p=J.padre,c=J.carro;c.position.x=p.x;c.position.z=p.z;c.rotation.y=p.a;c.position.y=.06+(p.mov?.03*Math.abs(Math.sin(t*14)):0);for(const r of c.rodas26)if(p.mov)r.r.rotation.x+=dt*9
 if(J.enc&&J.encP){J.enc.x=J.encP.x;J.enc.z=J.encP.z;J.enc.perto=null}
 if(p.mov&&J.zoom*(innerWidth<innerHeight?2:1)>1.25&&!J.solta){const [cx,,cz]=CENAS39.cidade.centro(J);J.px+=(p.x-cx-J.px)*Math.min(1,dt*2);J.pz+=(p.z-cz-J.pz)*Math.min(1,dt*2);J.camera()}
 J.van&&vanAnda44(J,t,dt)
 },
 pe(J){const l=visitas41(),n=[...l.map(c=>'<button type=button data-l="'+lugar44(c)+'">'+Elenco.retrato(Elenco.fiel(c.q.id))+'<span>'+quem41(c).split(' ')[0]+'<small>'+hora21(c.hs[0])+' • '+nomeC41(c)+'</small></span></button>')];J.pe.innerHTML='<div class=lista44>'+n.join('')+(l.length?'':'<button type=button data-l=mercado>'+icon('shopping-basket')+'<span>Mercado<small>'+(compra44()?'Compras feitas':'Material para a Missa')+'</small></span></button>')+'<button type=button data-l=chacara>'+icon('church')+'<span>Voltar<small>'+LUG44.chacara.n()+'</small></span></button></div>';icons()},
 clicaPe(J,e){const b=e.target.closest('[data-l]');if(!b)return;const o=J.alvos.find(o=>o.k===b.dataset.l);J.solta=false;if(o)visita39.usa(o)},
 dica:()=>null}
/* ---------- O que há em cada lugar ---------- */
const sair44=r=>{D.close();visita39?.sai(r)}
function lugarAbre44(k,J){
 if(k==='chacara')return sair44(null)
 const l=LUG44[k],cs=doLugar44(k),n=l.n?.()||(cs[0]?'Casa de '+quem41(cs[0]).split(' ')[0]:'');let h=''
 for(const c of cs)h+='<div class=vis44>'+Elenco.retrato(Elenco.fiel(c.q.id),'big')+'<span><b>'+quem41(c)+'</b><small>'+nomeC41(c)+' • '+hora21(c.hs[0])+'</small><i>'+c.q.reason+'</i></span></div>'+btn(icon('play')+'Começar • '+energia41+' de energia',()=>{if(!livre13()&&s.ch.energy<energia41)return note('Falta energia. Remarque ou descanse.');sair44({visita:c})},'gold')+(c.q.tipo===4?manda44(c):'')
 if(k==='matriz')h+=card('Porta fechada','Foi daqui que o padre Antônio saiu, com uma mala e o breviário. O sino ainda é o mesmo.')+(today('matriz44')?'<p class=lead43>'+icon('check')+'O padre já rezou aqui hoje.</p>':btn(icon('hand-heart')+'Rezar em silêncio pelos que ficaram',()=>{s.done.push('matriz44');award(2,2,2);sound15('bell');save();lugarAbre44(k,J)},'gold'))
 if(k==='mercado')h+=compra44()?card('Despensa cheia','O material da Missa dura até '+fmt(s.ch.compra44+30)+'. Enquanto isso, vinho, hóstias, velas e limpeza saem pela metade do preço.'):card('Material da Missa','Escolha com cuidado: a Igreja pede vinho de uva puro e pão só de trigo. Comprando aqui, essas contas caem pela metade por 30 dias.')+btn(icon('shopping-basket')+'Fazer as compras',()=>sair44({mercado:1}),'gold')
 if(k==='praca')h+=btn(icon('users')+'Procurar ajudantes',()=>turma44(),cs.length?'':'gold')+card('Mural da praça','Quem precisa de trabalho deixa o nome aqui. O padre contrata e manda cada um cumprir uma tarefa.')
 if(k==='escola')h+=escola44()
 if(k==='hospital'&&!cs.length)h+=card('Nenhum doente chamou hoje','Quando alguém pedir a Comunhão, a visita aparece nesta porta.')
 sheet15('v15-small v44',n,h+btn('Continuar pela cidade',()=>D.close(),''))
}
const compra44=()=>s.ch.compra44!=null&&s.day<s.ch.compra44+30
const contas44=invoices;invoices=function(){const b=contas44();return compra44()?b.map((v,i)=>[1,6,7,8].includes(i)?Math.ceil(v/2):v):b}
/* ---------- Sair e voltar ---------- */
let pos44=null
function cidade44(feitas=[]){
 if(cinema)return;renova41();D.close();closePop15?.()
 const v={k:0,N:1,faces:[],ids:[],id:0,tipo:'cidade',nv:0,pos:pos44}
 cena39(v,r=>{
 pos44=r?v.pos:null;const volta=()=>cidade44(feitas)
 if(r?.visita){const c=r.visita;return cena39({k:0,N:1,faces:[Elenco.retrato(Elenco.fiel(c.q.id))],ids:[c.q.id],id:c.q.id,tipo:c.q.tipo,nv:nivel39(),cidade:1},q=>{if(q){paga41(c,q);feitas.push(c);if(!visitas41().length){pos44=null;return volta41(feitas)}}volta()})}
 if(r?.mercado)return cena39({k:0,N:1,faces:[],ids:[],id:0,tipo:'mercado',nv:nivel39(),cidade:1},q=>{if(q)pagaMercado44(q);volta()})
 if(r?.ir46)return visita46(r.ir46,volta)
 if(feitas.length)volta41(feitas);else hud()
 })
}
const direto44=passeio28;passeio28=function(){cidade44()}
/* ---------- Mercado ---------- */
// Cada precisão tem um produto certo e outros que não servem para o altar.
const precisa44={
 vinho:['Vinho para a Missa',['Vinho de uva puro','Só uva fermentada, sem açúcar',22],['Vinho suave','Leva açúcar e corante',14,'O vinho da Missa é só de uva, sem mistura.'],['Suco de uva','Sem fermentar',9,'Suco não serve: a matéria é vinho de uva.']],
 trigo:['Farinha para as hóstias',['Farinha só de trigo','Trigo puro, moído fino',12],['Mistura para pão','Leva fermento, leite e sal',10,'A hóstia é pão ázimo: só trigo e água.'],['Farinha de arroz','Sem trigo',11,'Precisa ser de trigo.']],
 vela:['Velas do altar',['Vela de cera de abelha','Branca, queima limpa',18],['Vela perfumada','Rosa, cheiro de morango',13,'No altar, vela de cera, sem perfume.'],['Vela de pilha','Acende com botão',16,'Vela de verdade se consome, como oferta.']],
 incenso:['Incenso',['Incenso em grãos','Resina para o turíbulo',16],['Incenso de vareta','Aroma de canela',6,'No turíbulo vão grãos de resina na brasa.']],
 azeite:['Azeite da lâmpada',['Azeite de oliva','Para a lâmpada do Santíssimo',20],['Óleo de soja','Para fritura',8,'A lâmpada pede azeite de oliva.']],
 linho:['Pano do corporal',['Linho branco','Metro de linho puro',24],['Tecido estampado','Flores amarelas',12,'O corporal é de linho branco, liso.']],
 sabao:['Limpeza da capela',['Sabão de coco','Para as toalhas do altar',7],['Tinta de cabelo','Castanho médio',9,'Isso a capela não usa.']]}
function prod44(k,i){const c=[0,1,2][i];if(k==='vinho'){if(c<2){C(0,.2,0,.17,.36,.17,c?0xa8436a:0x3f2436,true);C(0,.45,0,.07,.16,.07,c?0xa8436a:0x3f2436);B(0,.2,.085,.13,.16,.02,c?0xf6d3e0:0xf4e8c8);C(0,.54,0,.08,.04,.08,c?0xf2c14e:0x7a2f38)}else{B(0,.22,0,.22,.42,.18,0x6b4a86,true);O(0,.24,.1,.12,.12,.02,0xb48ad0)}}
 else if(k==='trigo'){O(0,.22,0,.34,.44,.26,[0xf2e6c8,0xe0c49a,0xe6ebe6][c],true);B(0,.22,.125,.2,.18,.02,[0xc79a3f,0x9c5238,0x6f9aa0][c]);if(!c)for(const j of [-1,0,1])O(j*.045,.23,.14,.03,.12,.01,0xf6e3a0)}
 else if(k==='vela'){if(c===0)for(const j of [-1,0,1]){C(j*.1,.26,0,.075,.5,.075,0xfbf3d8,true);C(j*.1,.53,0,.015,.06,.015,0x3b2d20)}else if(c===1){C(0,.16,0,.26,.3,.26,0xe89ab4,true);C(0,.33,0,.02,.06,.02,0x3b2d20)}else{C(0,.2,0,.14,.38,.14,0xe9e6df,true);O(0,.44,0,.09,.13,.09,0xffb64a);B(0,.05,.07,.05,.05,.02,0xb03a34)}}
 else if(k==='incenso'){if(!c){C(0,.17,0,.26,.32,.26,0xb98b52,true);C(0,.34,0,.28,.05,.28,0x7a4e2e,true);for(let j=0;j<6;j++)G(Math.cos(j)*.07,.38,Math.sin(j)*.07,.07,.07,.07,0xe8b95a)}else{B(0,.1,0,.14,.2,.14,0x4a7a4a,true);for(let j=0;j<5;j++)beam((j-2)*.02,.2,0,(j-2)*.05,.55,0,.012,0x7a4e2e)}}
 else if(k==='azeite'){C(0,.21,0,.18,.4,.18,c?0xf0cf5a:0x7c8a34,true);C(0,.45,0,.08,.1,.08,c?0xb03a34:0xc79a3f);B(0,.2,.09,.13,.17,.02,c?0xfaf3e2:0xe6ddb0)}
 else if(k==='linho'){for(let j=0;j<3;j++)B(0,.07+j*.11,0,.42,.1,.3,c?[0xf2c14e,0xf4e0a0,0xf2c14e][j]:0xfdfbf4,true);if(c)for(let j=0;j<4;j++)O(-.14+j*.1,.35,.03*(j%2),.06,.02,.06,0xd9574a)}
 else if(!c){for(let j=0;j<3;j++)B((j-1)*.02,.06+j*.12,0,.32,.11,.2,0xf4f0e0,true)}else{B(0,.2,0,.18,.38,.12,0x8a4a2a,true);O(0,.24,.065,.11,.13,.02,0xf0d3c0)}}
CENAS39.mercado={nome:'Mercado da cidade',feito:'Compras feitas',botao:'Voltar para a rua',dentro:true,bot:150,lado:270,tam:()=>innerHeight>innerWidth?[7.6,6.8]:[9.2,6],centro:()=>[.1,1.15,-.2],
 monta(J,A){
 sala39(8.2,6.2,0xe8d5ae,0x6f8f6a,[0xc9b38c,0xbfa77f,0xd1bb94]);janelaL39(4.02,1.7);const r=J.r
 // Prateleiras no fundo e na lateral, balcão e caixotes.
 start();const est=(x,z,w,l)=>local12(x,0,z,l,()=>{B(0,1.02,-.16,w,2.04,.05,0x7a4e2e,true);for(const y of [.16,.78,1.4,2.02])B(0,y,.04,w,.06,.46,0x9b6b3a,true);for(const j of [-1,1])B(j*w/2,1.02,.04,.07,2.04,.5,0x8a5a35,true)})
 est(-1.7,-2.72,3.9,0);est(3.7,-.75,3.2,3)
 B(-2.6,.5,1.75,1.9,1,.75,0x9b6b3a,true);B(-2.6,1.03,1.75,2.05,.07,.88,0x7a4e2e,true);B(-3.1,1.2,1.75,.5,.26,.4,0x4a5a5a,true);B(-3.1,1.38,1.68,.36,.14,.05,0xcfe3e2,false,-.4);C(-2.05,1.12,1.8,.3,.12,.3,0xe0b04a,true)
 for(const [x,z,c] of [[2.7,2.2,0xc9574a],[3.4,2.3,0xe0a63a],[3,1.6,0x6f9a3c]]){B(x,.2,z,.62,.36,.56,0xb98b52,true);for(let i=0;i<7;i++)O(x-.18+(i%3)*.18,.42,z-.14+Math.floor(i/3)*.15,.18,.18,.18,c)}
 bake()
 J.vend=A.pessoa('gente',-2.6,.95,0,'conversa',{nome:'Seu Nicolau'});J.padreEm(-.6,1.4,Math.PI);J.blocos=[[-3.7,-3.1,.3,-2.3],[3.3,-2.5,4.1,1],[-3.7,1.3,-1.5,2.2],[2.3,1.2,3.8,2.7],[-3,.6,-2.2,1.3]];J.limites=[-3.6,-2.2,3.1,2.7]
 // Quatro precisões por vez, com os produtos misturados.
 const ks=Object.keys(precisa44),pega=['vinho','trigo'],resto=ks.slice(2).sort(()=>r()-.5);while(pega.length<Math.min(6,4+Math.floor(J.v.nv/3)))pega.push(resto.pop());J.falta=[...pega];J.lista=pega;J.cesta=[];J.sel=null
 const itens=pega.flatMap(k=>precisa44[k].slice(1).map((p,i)=>({k,i,p}))).sort(()=>r()-.5);const vagas=[];for(const y of [.81,1.43])for(let i=0;i<5;i++)vagas.push([-3.25+i*.78,y,-2.66,0]);for(const y of [.81,1.43])for(let i=0;i<4;i++)vagas.push([3.68,y,-1.9+i*.75,1]);vagas.sort(()=>r()-.5)
 itens.forEach((o,n)=>{const [x,y,z,l]=vagas[n];o.g=J.solto(()=>prod44(o.k,o.i),x,z,y,l?-Math.PI/2:0);o.g.scale.setScalar(1.5);const a=J.alvo({x,y:y+.25,z,r:.36,cls:'canto',perto:l?[2.9,z]:[x,-2],mira:[x,z],faz(){J.sel=o;sound15('tick');J.pinta()}});o.a=a;if(!o.i)a.k=o.k})
 J.preco=()=>J.cesta.reduce((n,o)=>n+o.p[2],0)
 J.leva=()=>{const o=J.sel;if(!o||J.ocupado)return;J.sel=null;if(o.i){J.erra();J.fala(J.padre,o.p[3],4);J.tira(o.a);o.g.visible=true;return J.pinta()}
 J.tira(o.a);J.cesta.push(o);J.falta=J.falta.filter(k=>k!==o.k);sound15('good');J.gesto(.5,()=>{discard(o.g);J.brilha(J.padre.x,J.padre.z);J.pinta();if(!J.falta.length){J.meta('Agora é só pagar no balcão.');J.alvo({x:-2.6,y:1.4,z:1.75,r:.8,cls:'poe',perto:[-2,2.5],mira:[-2.6,.95],faz(){J.fala(J.vend,'Salve Maria, padre! Deu '+cash(J.preco())+'. Fiz um precinho.',2.6);J.vence('O material da Missa está na sacola.',1.8)}})}})}
 J.meta('Toque nos produtos e leia o rótulo antes de escolher.');setTimeout(()=>visita39?.J===J&&J.fala(J.vend,'Salve Maria, padre! Fique à vontade.',2.4),500)
 },
 pe(J){if(J.fim||!J.lista)return void(J.pe.innerHTML='');const o=J.sel;J.pe.innerHTML='<div class=compra44><ul>'+J.lista.map(k=>'<li class="'+(J.falta.includes(k)?'':'ok')+'">'+icon(J.falta.includes(k)?'circle':'check')+precisa44[k][0]+'</li>').join('')+'</ul>'+(o?'<div class=rot44><b>'+o.p[0]+'<em>'+cash(o.p[2])+'</em></b><span>'+o.p[1]+'</span><button type=button data-c=leva>'+icon('shopping-basket')+'Pôr na sacola</button></div>':'')+'</div>';icons()},
 clicaPe(J,e){if(e.target.closest('[data-c=leva]'))J.leva()},
 dica(J){const k=J.falta[0];if(!k)return ['Agora é só pagar no balcão.',J.alvos.at(-1)];const a=J.alvos.find(a=>a.k===k);return ['Procure: '+precisa44[k][1][0].toLowerCase()+'.',a]}}
function pagaMercado44(q){const c=Math.round(70-6*q.est);if(!canPay(c)){note('Faltou dinheiro no caixa. O mercado guardou a sacola.');return}spend(c);s.ch.compra44=s.day;award(8+q.est*4,q.est,4);soma41('mercado');save();note('Compras pagas: '+cash(c)+'. As contas da Missa caem pela metade por 30 dias.')}
/* ---------- Encontros na calçada ---------- */
const rua44=(quem,papel,voz,nos)=>({quem,papel,voz,rua:true,nos})
Object.assign(DIAL43,{
 rua0:rua44('Vicente Prado','Aposentado',188,{inicio:{f:'Bênção, padre! Faz anos que não vejo um padre de batina nesta rua.',r:[['Deus o abençoe. A batina lembra a quem ela pertence.','fim',da43(2,3)],['Salve Maria! Apareça na chácara no domingo.','fim',()=>{s.ch.returning=Math.min(25,s.ch.returning+1)}]]},fim:{f:'Vou contar para a minha mulher. Ela vai gostar de saber!'}}),
 rua1:rua44('Rogério Sales','Comerciante',210,{inicio:{f:'O senhor é aquele padre que foi mandado embora, não é? Falam cada coisa…',r:[['Sou eu. Venha ver com os seus olhos e depois me diga.','calma',da43(3,4)],['Reze por mim. E eu rezo pelo senhor.','calma',da43(2,5)],['Quem fala mal que prove!','brabo']]},calma:{f:'Hum. O senhor fala com sossego. Quem deve não fala assim.',r:[['Salve Maria, meu amigo.']]},brabo:{f:'Calma, padre! Assim o povo acha que é verdade.',r:[['O senhor tem razão. Perdoe-me.','calma',da43(1,2)]]}}),
 rua2:rua44('Marina Duarte','Mãe de um bebê',360,{inicio:{f:'Salve Maria, padre. O meu menino tem quatro meses e ainda não foi batizado. O pai diz que é melhor ele escolher depois.',r:[['O Batismo é um presente. Ninguém espera o filho crescer para lhe dar de comer.','sim',da43(4,5)],['Tragam o menino. Eu converso com o pai também.','sim',da43(3,4)]]},sim:{f:'Que bonito. Vou falar com ele hoje mesmo!',r:[['A porta da capela está aberta.',null,()=>{s.ch.returning=Math.min(25,s.ch.returning+2)}]]}}),
 rua3:rua44('Bento Farias','Menino da rua de baixo',430,{inicio:{f:'Bença, padre! É verdade que o senhor fala com Deus em latim?',r:[['É a língua da Igreja. Quer aprender uma oração?','sim',da43(3,4)],['Deus te abençoe! Ele entende todas as línguas.','fim',da43(2,3)]]},sim:{f:'Quero! Ave… Maria… gratia… plena!',r:[['Muito bem! Domingo tem mais.',null]]},fim:{f:'Então vou rezar em português mesmo!'}}),
 rua4:rua44('Dona Alzira','Vendedora de quitutes',345,{inicio:{f:'Salve Maria! Padre, separei um dinheirinho dos doces para a capela. É pouco.',r:[['A viúva do Evangelho deu duas moedinhas, e foi a maior oferta.','fim',da43(1,3,25)],['Fique com ele, dona Alzira. Reze por nós.','nao',da43(3,6)]]},fim:{f:'O senhor me fez ganhar o dia. Leve também uma cocada!'},nao:{f:'Rezo, sim. Um terço inteirinho!'}}),
 rua5:rua44('Júlia Campos','Estudante',385,{inicio:{f:'Padre, posso perguntar? Por que as mulheres usam véu na sua Missa?',r:[['Na igreja se cobre o que é sagrado: o cálice, o sacrário, e também a mulher.','sim',da43(4,5)],['É um sinal de amor e respeito diante de Deus. Ninguém é obrigado.','sim',da43(3,5)]]},sim:{f:'Nunca tinha pensado assim. Acho que a minha avó guarda um.',r:[['Venham as duas. Salve Maria!',null,()=>{s.ch.returning=Math.min(25,s.ch.returning+1)}]]}})})
const encontro44=()=>'rua'+Math.floor(daily7(4401)*6)
