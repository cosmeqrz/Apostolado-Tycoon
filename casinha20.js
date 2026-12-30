// A casinha de Helena: sala da Missa e um cômodo ao lado, que serve de sacristia.
// Paredes de reboco pintado, telhado de fibrocimento e a sujeira de anos fechada. Medidas em metros.
// No projeto da igreja nova, os móveis já ficam dentro dela; na vista “Antes”, volta a casinha.
const obraNova38=()=>!!studio&&!studio.antes38&&(studio.mode==='structure'||!!studio.obra38)
const casa20=()=>!!story14().house&&!obraNova38()
const bagunca20=()=>casa20()&&!yard()&&s.ch.rep<2
const naSacristia20=(x,z,r=.28)=>x>=-5.85+r&&x<=-3.4-r&&z>=-3.9+r&&z<=-1.05-r||x>-3.9&&x<-2.7&&Math.abs(z+2)<.58-r

/* Lugar dos móveis: dentro da casinha tudo é encaixado; na obra da capela, volta para onde estava. */
function fileiras20(){const out=[];for(const z of [1.5,2.85])for(const j of [-1,1])out.push([j*1.75,z]);return out}
function solta20(){
 if(!s.casinha20)return
 const novas=s.items.filter(a=>inside(a)&&!a.longe20)
 for(const a of s.items)if(a.longe20){[a.x,a.z,a.r]=a.longe20;if(a.longe20[3])a.type=a.longe20[3];delete a.longe20}
 s.items.push(...s.casinha20.fora);delete s.casinha20
 if(!s.blocks)for(const a of novas)if(a.type!=='altar'&&(moveis20.includes(a.type)||issue11(a))){s.items=s.items.filter(b=>b!==a);s.stock[a.type]=(s.stock[a.type]||0)+1}
}
const moveis20=['mesa20','arara20','caixotes20']
function arruma20(){
 if(yard())return
 if(!casa20())return solta20()
 if(s.casinha20?.v===2)return
 if(s.casinha20){const f=story14().house;story14().house=false;try{solta20()}finally{story14().house=f}}
 s.casinha20={v:2,fora:[]}
 const pecas=s.items.filter(a=>inside(a)&&a.type!=='altar'),altar=altar11(),filas=fileiras20()
 s.items=s.items.filter(a=>!pecas.includes(a))
 if(altar){altar.longe20=[altar.x,altar.z,altar.r];altar.x=0;altar.z=-2.95;altar.r=0}
 const cabe=(a,x,z,r)=>{const o=[a.x,a.z,a.r,a.type];Object.assign(a,{x,z,r});if(isBench15(a))a.type='banco';if(!issue11(a)){a.longe20=o;s.items.push(a);return true}[a.x,a.z,a.r,a.type]=o;return false}
 for(const [type,x,z] of [['mesa20',-4.89,-3.36],['arara20',-5.45,-1.86],['caixotes20',-3.77,-3.36]]){
 if((s.stock[type]||0)>0)s.stock[type]--
 s.items.push({type,x,z,r:type==='arara20'?1:type==='caixotes20'?3:0,id:s.serial++})
 }
 for(const a of pecas.sort((p,q)=>q.type.startsWith('banco')-p.type.startsWith('banco')||p.z-q.z)){
 let ok=false
 if(a.type.startsWith('banco')){while(filas.length&&!ok)ok=cabe(a,...filas.shift(),0)}
 else{
 const X=clamp(a.x,-2.9,2.9),Z=a.z*.6,vagas=[];for(let x=-2.75;x<2.8;x+=.25)for(let z=-3.4;z<3.5;z+=.25)vagas.push([x,z])
 vagas.sort((p,q)=>Math.hypot(p[0]-X,p[1]-Z)-Math.hypot(q[0]-X,q[1]-Z));ok=vagas.some(([x,z])=>cabe(a,x,z,a.r))
 }
 if(!ok)s.casinha20.fora.push(a)
 }
}

/* Texturas pintadas uma vez: reboco velho, chão sujo e telha de fibrocimento. */
const telas20=new Map()
function sorte20(n){let r=n;return ()=>((r=Math.imul(r,1664525)+1013904223>>>0)/4294967296)}
function folha20(w,h,pinta){const c=document.createElement('canvas');c.width=w;c.height=h;pinta(c.getContext('2d'),w,h);return c}
function borrao20(g,x,y,r,cor,a){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+cor+','+a+')');q.addColorStop(.6,'rgba('+cor+','+a*.55+')');q.addColorStop(1,'rgba('+cor+',0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}
// Sujeira de parede: respingo de barro embaixo, escorridos em cima, mofo e reboco caído.
function parede20(g,w,h,n,forte=1){
 const r=sorte20(n),k=h/256
 for(let i=0;i<w/9;i++)borrao20(g,r()*w,r()*h,(18+r()*46)*k,r()<.5?'122,103,70':'94,88,66',.10*forte)
 let q=g.createLinearGradient(0,h,0,h*.62);q.addColorStop(0,'rgba(96,66,40,'+.62*forte+')');q.addColorStop(.35,'rgba(112,80,50,'+.3*forte+')');q.addColorStop(1,'rgba(112,80,50,0)');g.fillStyle=q;g.fillRect(0,h*.62,w,h*.38)
 for(let i=0;i<w/5;i++){const t=r();borrao20(g,r()*w,h-t*t*h*.3,(3+r()*9)*k,'84,58,36',.4*forte)}
 for(let i=0;i<w/26;i++){const x=r()*w,l=h*(.12+r()*.42),e=(2+r()*7)*k;q=g.createLinearGradient(0,0,0,l);q.addColorStop(0,'rgba(66,60,46,'+(.18+r()*.26)*forte+')');q.addColorStop(1,'rgba(66,60,46,0)');g.fillStyle=q;g.fillRect(x-e/2,0,e,l);g.fillRect(x-e/4,0,e/2,l*.8)}
 if(forte>.8)for(let i=0;i<w/170;i++){
 // Pintura descascada, com a borda clara e o reboco por baixo.
 const x=r()*w,y=h*(.2+r()*.62),R=(9+r()*20)*k,p=[];for(let a=0;a<14;a++){const d=R*(.6+r()*.6);p.push([x+Math.cos(a/14*6.283)*d*1.25,y+Math.sin(a/14*6.283)*d])}
 for(const [cor,e] of [['#f3ead2',1.12],['#b19c7c',1]]){g.fillStyle=cor;g.beginPath();p.forEach(([a,b],i)=>g[i?'lineTo':'moveTo'](x+(a-x)*e,y+(b-y)*e));g.closePath();g.fill()}
 for(let a=0;a<18;a++)borrao20(g,x+(r()-.5)*R*1.4,y+(r()-.5)*R*1.2,R*.3,'90,74,54',.3)
 }
}
function chao20(g,w,h,n){
 const r=sorte20(n)
 g.fillStyle='rgba(116,94,66,.5)';g.fillRect(0,0,w,h)
 for(let i=0;i<w*h/1500;i++)borrao20(g,r()*w,r()*h,14+r()*48,r()<.6?'88,68,44':'150,128,94',.2+r()*.16)
 for(let i=0;i<w*h/330;i++){g.fillStyle=['rgba(66,50,32,.5)','rgba(178,152,108,.5)','rgba(92,96,54,.55)'][i%3];g.fillRect(r()*w,r()*h,1+r()*3,1+r()*3)}
 for(let i=0;i<w*h/9000;i++){g.save();g.translate(r()*w,r()*h);g.rotate(r()*6.3);g.fillStyle=['#7b5b2b','#8d6a34','#6d6b32'][i%3];g.beginPath();g.ellipse(0,0,8+r()*4,3+r()*2,0,0,6.3);g.fill();g.strokeStyle='#4b3a20';g.beginPath();g.moveTo(-9,0);g.lineTo(9,0);g.stroke();g.restore()}
}
function manta20(chave,w,h,pinta,geo){
 if(telas20.has(chave))return telas20.get(chave)
 const tex=new T.CanvasTexture(folha20(w,h,pinta));tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const g=geo?geo():new T.PlaneGeometry();g.userData.finish=new T.MeshLambertMaterial({map:tex,side:T.DoubleSide,transparent:!geo,depthWrite:!!geo,polygonOffset:!geo,polygonOffsetFactor:-1})
 telas20.set(chave,g);return g
}
// Encardido fixo, usado por fora. r em quartos de volta.
const encardido20=(chave,n,forte,x,y,z,w,h,r)=>put(manta20('p'+chave+forte,Math.round(w*110),Math.round(h*110),(g,W,H)=>parede20(g,W,H,n,forte)),x,y,z,w,h,1,0xffffff,false,0,r*Math.PI/2)
// Superfície que o jogador limpa: a sujeira é um desenho que vai sendo apagado.
let sujas20=[]
function suja20(nome,x,y,z,w,h,rx,ry,pinta,k=64){
 const c=folha20(Math.round(w*k),Math.round(h*k),pinta),tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
 const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:tex,transparent:true,depthWrite:false}));m.userData.custom=true;m.position.set(x,y,z);m.rotation.set(rx,ry,0);m.receiveShadow=true;root.add(m)
 const q={nome,m,c,tex,w,h,k,g:c.getContext('2d')};sujas20.push(q);return q
}
// Telha ondulada: folhas de 1,1 m com emendas, parafusos, fuligem e líquen.
const telha20=velha=>manta20('telha'+velha,1024,512,(g,w,h)=>{
 const r=sorte20(velha?77:31);g.fillStyle=velha?'#a8a698':'#c9c9c1';g.fillRect(0,0,w,h)
 for(let i=0;i<260;i++)borrao20(g,r()*w,r()*h,20+r()*70,velha?['80,78,66','196,194,180','112,104,84'][i%3]:['178,178,170','222,222,214'][i%2],velha?.13:.1)
 for(let x=0;x<w;x+=w/42){const q=g.createLinearGradient(x,0,x+w/42,0);q.addColorStop(0,'rgba(50,48,42,.34)');q.addColorStop(.5,'rgba(255,255,245,.16)');q.addColorStop(1,'rgba(50,48,42,.34)');g.fillStyle=q;g.fillRect(x,0,w/42,h)}
 if(velha){for(let i=0;i<60;i++){const x=r()*w,y=r()*h*.7,l=60+r()*220,q=g.createLinearGradient(0,y,0,y+l);q.addColorStop(0,'rgba(44,42,36,.34)');q.addColorStop(1,'rgba(44,42,36,0)');g.fillStyle=q;g.fillRect(x,y,4+r()*10,l)}
 for(let i=0;i<150;i++)borrao20(g,r()*w,r()*h,3+r()*11,['118,128,72','186,168,96','70,76,54'][i%3],.55)}
 for(let i=1;i<3;i++){g.fillStyle='rgba(38,36,32,.62)';g.fillRect(0,h*i/3,w,4);g.fillStyle='rgba(240,240,230,.3)';g.fillRect(0,h*i/3-4,w,3);for(let x=w/84;x<w;x+=w/10.5){g.fillStyle='#5a5148';g.beginPath();g.arc(x,h*i/3-13,4,0,7);g.fill()}}
 for(let x=w/7;x<w-5;x+=w/7){g.fillStyle='rgba(38,36,32,.4)';g.fillRect(x,0,3,h)}
},()=>{const g=new T.PlaneGeometry(1,1,210,1),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,.5*Math.cos((p.getX(i)+.5)*42*2*Math.PI));g.computeVertexNormals();return g})
// Água de telhado: do alto (y1, em x1) à beira (y0, em x0), ao longo de z.
function agua20(x1,y1,x0,y0,z,comp,velha){
 const l=Math.hypot(x0-x1,y0-y1),t=Math.atan2(y1-y0,Math.abs(x0-x1)),j=Math.sign(x0-x1)
 local12((x0+x1)/2,(y0+y1)/2,z,j,()=>{put(telha20(velha),0,0,0,comp,l,.05,0xffffff,false,-Math.PI/2+t);B(0,-.05,0,comp-.04,.05,l-.02,0x6b5138,false,t)})
}
let triangulo20=null
const empena20=()=>triangulo20??=(()=>{const f=new T.Shape();f.moveTo(-.5,0);f.lineTo(.5,0);f.lineTo(0,1);f.closePath();const g=new T.ExtrudeGeometry(f,{depth:1,bevelEnabled:false});g.translate(0,0,-.5);return g})()

// Janela de madeira com vidro, moldura clara e beiral de cimento. Duas folhas de abrir.
function janela20(x,y,z,r,cor,{w=1.05,h=1.1,dentro=false,suja=false}={}){
 local12(x,y,z,r,()=>{
 B(0,0,0,w+.24,h+.24,.07,dentro?0xe9dcc0:0xf6efdd,true);B(0,0,.03,w,h,.05,pane15(dentro?0xd3e6e6:suja?0x59625c:0x4a5c66))
 for(const j of [-1,1]){
 for(const v of [-1,1]){B(j*w*.25,v*(h/2-.035),.07,w/2,.07,.05,cor)}
 for(const v of [0,1])B(j*(.03+v*(w/2-.06)),0,.07,.06,h,.05,cor);B(j*w*.25,h*.12,.07,w/2,.035,.04,cor)
 }
 B(0,-h/2-.15,.09,w+.34,.07,.24,0xcfc6b2,true)
 if(dentro){beam(-w/2-.14,h/2+.16,.14,w/2+.14,h/2+.16,.14,.03,0x6b4a30);for(const j of [-1,1])for(let i=0;i<4;i++)B(j*(w/2+.06-i*.075),.02,.13+.018*(i%2),.08,h+.24,.02,i%2?0xf5efe0:0xe6dcc6)}
 })
}
const cores20=()=>({parede:0xf0dcae,barra:0x5f8496,porta:0x3f6b7a,moldura:0xf8f1df})
const sujo20=()=>[1,.92,.5,0][s.ch.rep]
// Casinha por fora: duas águas sobre a sala e uma água mais baixa sobre a sacristia.
function casa18(){
 const r=s.ch.rep,W=3.2,D=3.9,h=2.72,H=1.12,f=sujo20(),velha=r<1,{parede,barra,porta,moldura}=cores20()
 const V=casaV19();oco19([-W,W,0,h,-D,D],parede,V);salaVista19(V)
 B(0,.08,0,2*W+.3,.16,2*D+.3,0xa79c88,true)
 // Barra pintada em volta, sem tapar a porta.
 for(const j of [-1,1]){B(j*(W+.012),.6,0,.03,.88,2*D+.05,barra);B(j*(W+.68)/2+j*.012,.6,D+.012,W-.68,.88,.03,barra);B(j*(W+.68)/2,1.06,D+.022,W-.68,.04,.03,moldura);B(j*(W+.022),1.06,0,.03,.04,2*D+.06,moldura)}
 for(const k of [-1,1])put(empena20(),0,h-.01,k*(D-.1),2*W,H,.2,parede)
 // Respiro da empena e a cruz de madeira.
 C(0,h+.42,D+.01,.42,.05,.42,moldura,true,Math.PI/2);for(let i=-1;i<=1;i++)B(0,h+.42+i*.1,D+.04,.32,.035,.03,porta)
 for(const j of [-1,1])agua20(0,h+H+.09,j*(W+.42),h-.09,0,2*D+.8,velha)
 local12(0,0,0,0,()=>C(0,h+H+.1,0,.2,2*D+.84,.2,velha?0x98968a:0xc4c4bc,true,Math.PI/2))
 for(const k of [-1,1])for(const j of [-1,1])beam(0,h+H+.02,k*(D+.36),j*(W+.38),h-.13,k*(D+.36),.09,moldura)
 // A sacristia: cômodo encostado, com janelinha para a frente.
 const x0=-5.95,z0=-3.86,z1=-1,X=(x0-W)/2,L=-W-x0,Z=(z0+z1)/2,P=z1-z0
 B(X,1.16,Z,L,2.32,P,parede,true);B(X,.08,Z,L+.24,.16,P+.24,0xa79c88,true)
 B(X,.6,z1+.012,L,.88,.03,barra);B(x0-.012,.6,Z,.03,.88,P+.05,barra);B(X,1.06,z1+.022,L,.04,.03,moldura);B(x0-.022,1.06,Z,.03,.04,P+.06,moldura)
 agua20(-W-.02,2.63,x0-.32,2.36,Z,P+.5,velha)
 janela20(X,1.52,z1+.03,0,porta,{w:.8,h:.7,suja:r<2});janela20(x0-.03,1.52,Z,3,porta,{w:.8,h:.7,suja:r<2})
 for(const j of [-1,1])janela20(j*2.05,1.66,D+.03,0,porta,{suja:r<2})
 for(const z of [.55,2.55])janela20(W+.03,1.66,z,1,porta,{suja:r<2});janela20(-W-.03,1.66,1.4,3,porta,{suja:r<2})
 // Encardido sobre as paredes, conforme a etapa da reforma.
 if(f){
 for(const j of [-1,1])encardido20('f'+j,11+j,f,j*(W+.68)/2,h/2+.08,D+.07,W-.7,h-.18,0)
 encardido20('s',15,f,W+.07,h/2+.08,0,2*D,h-.18,1);encardido20('t',19,f,-W-.07,h/2+.08,1.45,4.8,h-.18,3);encardido20('a',23,f,X,1.24,z1+.07,L,2.15,0);encardido20('b',27,f,x0-.07,1.24,Z,P,2.15,3)
 encardido20('u',33,f,0,h/2+.08,-D-.07,2*W,h-.18,2)
 }
 // Porta de duas folhas, de tábua, aberta para dentro da varanda.
 for(const j of [-1,1])B(j*.7,1.25,D+.03,.13,2.2,.12,moldura,true);B(0,2.39,D+.03,1.53,.14,.12,moldura,true)
 for(const j of [-1,1])local12(j*.62,0,D+.09,0,()=>{
 transform12.multiply(new T.Matrix4().makeRotationY(j<0?-2.05:Math.PI+2.05))
 B(.3,1.23,0,.6,2.08,.055,porta,true);for(const v of [.62,1.62])B(.3,v,.036,.42,v<1?.7:.86,.025,shade18(porta),true);for(const v of [.62,1.62])B(.3,v,-.036,.42,v<1?.7:.86,.025,shade18(porta));O(.52,1.14,.06,.07,.07,.06,0xc7a558)
 })
 B(0,.07,D+.5,2.1,.14,.86,0xb9ae99,true)
 B(0,h+H+.52,D+.3,.08,.86,.07,0x5b3d29,true);B(0,h+H+.66,D+.3,.5,.08,.07,0x5b3d29,true)
 if(r<2){
 // Abandono: mato no pé da parede, pneu, caixotes e uma cadeira quebrada.
 for(let i=0;i<34;i++){const a=random(),lado=i%3,x=lado===2?W+.3+random()*.3:(random()*2-1)*W,z=lado===2?(random()*2-1)*D:D+.25+random()*.3;if(lado!==2&&Math.abs(x)<1.2)continue;for(let k=0;k<4;k++)beam(x,0,z,x+(random()-.5)*.3,.18+a*.34,z+(random()-.5)*.3,.035,[0x6f7d3a,0x8a8c48,0x59692f][k%3])}
 for(let i=0;i<12;i++){const a=i*Math.PI/6;B(-2.5+.33*Math.cos(a),.12,D+.95+.33*Math.sin(a),.18,.22,.2,0x34322f,true,0,-a)}
 for(const [x,y,z,q] of [[2.5,.22,D+.7,.1],[2.95,.2,D+.85,-.3],[2.62,.62,D+.72,.4]]){B(x,y,z,.46,.4,.4,0xa27b4c,true,0,q);B(x,y+.02,z,.48,.06,.42,0x7d5a35,false,0,q)}
 }else{
 for(const [x,c] of [[-1.35,0xc46a4a],[1.35,0xc46a4a],[-2.75,0xb58a4a],[2.75,0x7f8f86]]){C(x,.22,D+.5,.34,.42,.34,c,true);for(let i=0;i<7;i++)O(x+.13*Math.cos(i*1.9),.52+.06*(i%3),D+.5+.13*Math.sin(i*1.9),.17,.18,.17,[0x678143,0xd77b72,0x556933,0xfff0d2,0x678143,0xe5a24a,0x6f8b46][i])}
 B(2.05,.42,D+.42,1.3,.06,.36,0x8d6240,true);for(const j of [-1,1])B(2.05+j*.52,.2,D+.42,.07,.4,.3,0x6d4a30)
 }
}

/* Por dentro */
const placa20=()=>manta20('ladrilho',256,256,(g,w)=>{for(let i=0;i<2;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?'#d9cbb0':'#8fa3a0';g.fillRect(i*128,j*128,128,128);g.strokeStyle='#6b6252';g.lineWidth=3;g.strokeRect(i*128,j*128,128,128)}},()=>new T.PlaneGeometry())
function sala18(){
 floorTexture(true);start()
 const [w,d]=half(),r=s.ch.rep,h=2.75,m=line11(),{parede,barra,porta,moldura}=cores20(),dentro=0xf6e9cb,viga=0x6b4a30
 sujas20=[]
 // Piso de cimento queimado vermelho, com juntas finas; ladrilho na sacristia.
 B(0,-.26,0,2*w+.3,.48,2*d+.3,0x8b7660,true);B(0,.006,0,2*w,.012,2*d,0x97503d)
 for(const x of [-1.6,0,1.6])B(x,.014,0,.02,.006,2*d,0x86402f);for(let i=0;i<=3;i++)B(0,.014,-.2+i*1.3,2*w,.006,.02,0x86402f)
 for(let i=0,n=Math.ceil((m+d)/.26);i<n;i++)B(0,.06,-d+.13+i*(m+d-.02)/n,2*w-.1,.12,(m+d)/n-.012,i%2?0x8e6440:0x9c7049,true)
 B(0,.06,m-.01,2*w-.1,.125,.04,0x6f4a2d)
 const x0=-5.95,X=(x0-w)/2,L=-w-x0,z1=-1,Z=(z1-d)/2,P=z1+d
 B(X,-.2,Z,L+.2,.6,P+.3,0x8b7660,true);for(let i=0;i<7;i++)for(let j=0;j<8;j++)B(x0+(i+.5)*L/7,.108,-d+(j+.5)*P/8,L/7-.01,.024,P/8-.01,(i+j)%2?0xd9cbb0:0x8fa3a0)
 // Paredes altas ao fundo e à direita; as outras ficam baixas para a vista entrar.
 B(0,h/2,-d-.07,2*w+.28,h,.14,dentro,true);B(w+.07,h/2,0,.14,h,2*d+.02,dentro,true);B(X,h/2-.16,-d-.07,L+.14,h-.32,.14,dentro,true)
 for(const [x,y,z,a,b] of [[0,.55,-d+.012,2*w,0],[X,.55,-d+.012,L,0]])B(x,y,z,a,1.1,.024,barra)
 B(w-.012,.55,0,.024,1.1,2*d,barra);B(0,1.12,-d+.02,2*w,.045,.03,moldura);B(X,1.12,-d+.02,L,.045,.03,moldura);B(w-.02,1.12,0,.03,.045,2*d,moldura)
 B(0,.07,-d+.03,2*w,.14,.04,viga);B(w-.03,.07,0,.04,.14,2*d,viga)
 B(0,h+.03,-d-.05,2*w+.34,.1,.24,viga,true);B(w+.05,h+.03,0,.24,.1,2*d+.2,viga,true);B(X,h-.29,-d-.05,L+.1,.1,.22,viga,true)
 const baixa=(x,z,a,b)=>{B(x,.24,z,a,.48,b,dentro,true);B(x,.5,z,a+.05,.05,b+.05,moldura,true)}
 baixa(-w-.03,(d+z1)/2,.14,d-z1);for(const j of [-1,1])baixa(j*(w+.72)/2,d+.03,w-.72,.14);baixa(x0-.05,Z,.14,P+.14);baixa(X,z1+.02,L,.14)
 // Divisória com o vão da sacristia.
 baixa(-w-.03,-d+.66,.14,1.3);baixa(-w-.03,-1.21,.14,.4)
 for(const j of [-1,1])B(-w-.03,1.08,-2+j*.6,.18,1.98,.1,porta,true);B(-w-.03,2.11,-2,.18,.1,1.3,porta,true)
 for(let i=0;i<9;i++)B(-w-.03,1.7,-2.5+i*.125,.03,.72,.115,i%2?0xf3ead6:0xdfe7e4)
 for(const z of panes11())janela20(w-.03,1.72,z,3,porta,{dentro:true})
 janela20(X,1.66,-d+.02,0,porta,{dentro:true,w:.8,h:.7})
 // Pano de fundo do altar, em pregas, com a cruz.
 beam(-2,2.6,-d+.12,2,2.6,-d+.12,.035,viga);for(const j of [-1,1])O(j*2,2.6,-d+.12,.09,.09,.09,0xb58c4a)
 if(r>1)for(let i=0;i<24;i++)B(-1.78+i*.155,1.38,-d+.14+.022*Math.sin(i*1.9),.16,2.4,.03,[0xfdf9ee,0xf0eadb,0xf8f3e6][i%3])
 B(0,2.32,-d+.2,.09,.72,.06,viga,true);B(0,2.44,-d+.2,.46,.09,.06,viga,true)
 // Quadro do Sagrado Coração e dois lampiões.
 local12(w-.093,1.88,m+.02,3,()=>Galeria26.pequeno(1,.54,.74))
 for(const j of [-1,1]){B(j*2.45,1.8,-d+.1,.2,.05,.24,viga,true);C(j*2.45,1.87,-d+.14,.17,.09,.17,0x8f8a7c,true);C(j*2.45,2.01,-d+.14,.13,.2,.13,0xffe5ac);C(j*2.45,2.14,-d+.14,.15,.05,.15,0x8f8a7c);if(r>1)flame15(j*2.45,2.01,-d+.2,1.1)}
 bake()
 if(r<2){
 suja20('chao',0,.035,(m+d)/2,2*w,d-m,-Math.PI/2,0,(g,a,b)=>chao20(g,a,b,5));suja20('chao',0,.137,(m-d)/2,2*w-.1,m+d,-Math.PI/2,0,(g,a,b)=>chao20(g,a,b,9));suja20('chao',X,.137,Z,L,P,-Math.PI/2,0,(g,a,b)=>chao20(g,a,b,13))
 }
 if(r<3){
 const f=r>1?.9:1
 suja20('parede',0,h/2,-d+.045,2*w,h,0,0,(g,a,b)=>parede20(g,a,b,41,f));suja20('parede',w-.045,h/2,0,2*d,h,0,-Math.PI/2,(g,a,b)=>parede20(g,a,b,47,f));suja20('parede',X,h/2-.16,-d+.045,L,h-.32,0,0,(g,a,b)=>parede20(g,a,b,53,f))
 }
 if(r<2)entulho20()
}

/* Bagunça: cada peça tem um destino. */
const destinos20=[['lixo','trash-2','Lixo'],['ferro','recycle','Ferro-velho'],['guarda','package-check','Aproveitar']]
const entulho20lista=[
 ['saco',-2.35,.55,0,.1],['saco',-1.7,.2,0,1.3],['garrafas',2.35,3.1,1,.5],['caixa',1.05,1.35,0,.5],['jornal',.35,2.55,0,-.4],['pneu',-1.95,2.65,1,0],['balde',1.95,.35,1,.3],['cano',-.55,1.35,1,.7],
 ['banquinho',2.35,1.75,2,.4],['lampiao',-2.6,1.75,2,0],['quadro',-1.05,3.1,2,.35],['baldinho',.95,-.05,2,0],['caixa',-4.35,-1.75,0,.2],['garrafas',-5.3,-2.5,1,0],['livros',-4.9,-3.15,2,-.3],['jornal',-3.9,-2.95,0,.8]]
const nomes20={saco:'Saco de entulho',garrafas:'Garrafas e latas',caixa:'Caixa mofada',jornal:'Jornais velhos',pneu:'Pneu careca',balde:'Balde furado',cano:'Canos enferrujados',banquinho:'Banquinho bom',lampiao:'Lampião inteiro',quadro:'Quadro de Nossa Senhora',baldinho:'Balde e esfregão',livros:'Livros de oração'}
function peca20(k){
 if(k==='saco'){O(0,.3,0,.66,.62,.6,0x3f4240,true);cone(0,.66,0,.24,.24,.24,0x33363a,true);O(.12,.18,.2,.36,.34,.3,0x494c4a)}
 if(k==='garrafas'){for(const [x,z,c] of [[-.2,0,0x4d7a4a],[.02,.13,0x7d5230],[.2,-.06,0x5d8a76]]){C(x,.17,z,.13,.34,.13,c,true);C(x,.41,z,.05,.16,.05,c)}C(.05,.06,-.2,.14,.26,.14,0xb7b9b5,true,Math.PI/2,.5);C(-.25,.06,.24,.14,.24,.14,0xb5483a,true,Math.PI/2,-.4)}
 if(k==='caixa'){B(0,.22,0,.62,.44,.5,0xa88455,true);B(0,.3,.252,.62,.06,.01,0xd8c79c);for(const j of [-1,1])B(j*.38,.47,0,.26,.02,.5,0xb8935f,true,0,0,-j*.5);O(.1,.42,0,.4,.14,.34,0x6f7558);O(-.14,.44,.05,.24,.12,.2,0x54604a)}
 if(k==='jornal'){for(let i=0;i<6;i++)B((i%3-1)*.03,.03+i*.04,(i%2)*.03,.5,.036,.38,i%2?0xd9d2bd:0xc7bfa8,true,0,(i*7%5-2)*.07);B(0,.265,.02,.36,.004,.05,0x4b473f);for(let i=0;i<4;i++)B(-.05,.266,.1+i*.05,.32,.004,.018,0x8a8478)}
 if(k==='pneu')for(let i=0;i<16;i++){const a=i*Math.PI/8;B(.33*Math.cos(a),.13,.33*Math.sin(a),.16,.24,.2,i%2?0x34322f:0x3d3a37,true,0,-a)}
 if(k==='balde'){local12(0,.2,0,0,()=>{C(0,0,0,.4,.4,.4,0x8d9494,true,1.35);C(0,.02,.2,.34,.02,.34,0x3d4242,false,1.35);B(.1,.2,.05,.14,.02,.1,0x5a3b2b)})}
 if(k==='cano')for(let i=0;i<4;i++)C((i%2)*.1-.05,.05+(i>1?.08:0),(i-1.5)*.07,.08,1.2-i*.12,.08,i%2?0x8a4f34:0x77645a,true,0,0,Math.PI/2)
 if(k==='banquinho'){B(0,.42,0,.62,.06,.32,0xa06b40,true);for(const j of [-1,1]){B(j*.24,.2,0,.05,.4,.26,0x7f5130,true)}B(0,.2,0,.46,.05,.05,0x7f5130)}
 if(k==='lampiao'){C(0,.06,0,.28,.12,.28,0x9a7a3a,true);C(0,.24,0,.2,.26,.2,0xdfeadf,true);C(0,.4,0,.24,.06,.24,0x9a7a3a,true);for(const j of [-1,1])beam(j*.13,.1,0,j*.13,.44,0,.02,0x7f6430);beam(-.13,.44,0,0,.58,0,.02,0x7f6430);beam(.13,.44,0,0,.58,0,.02,0x7f6430)}
 if(k==='quadro'){
 local12(0,.36,0,0,()=>{transform12.multiply(new T.Matrix4().makeRotationX(-.32));Galeria26.pequeno(0,.52,.7)})
 B(0,.1,-.14,.4,.2,.05,0x7d5636,false,.4)
 }
 if(k==='baldinho'){C(0,.18,0,.36,.36,.36,0x4d86a8,true);C(0,.35,0,.31,.02,.31,0xb9d6de);beam(.05,.3,0,.42,1.3,-.1,.04,0xc9a062);for(let i=0;i<6;i++)O(.02+.05*Math.cos(i),.26,.05*Math.sin(i),.12,.2,.12,0xe8e2d2)}
 if(k==='livros')for(let i=0;i<4;i++){B((i%2)*.04,.05+i*.085,0,.44,.075,.32,[0x7a2f35,0x35566b,0x5a4326,0x4f6a45][i],true,0,(i*3%4-1.5)*.14);B((i%2)*.04+.01,.05+i*.085,.012,.42,.055,.32,0xeadfc4,false,0,(i*3%4-1.5)*.14)}
}
let pecas20=[]
function entulho20(){
 pecas20=[];const feito=s.ch.arruma?.feito||[]
 entulho20lista.forEach(([k,x,z,d,a],i)=>{if(feito.includes(i))return;start();peca20(k);const g=bake(x,z);g.position.y=floor9(x,z);g.rotation.y=a;pecas20.push({i,k,d,g,casa:[x,z],a})})
 start();const [X,Z]=pilha20;for(let i=0;i<5;i++)local12(X,i*.13,Z,1,()=>cadeira18(0,0,[0xf6f4ee,0xf6f4ee,0x7fa3b8,0xf6f4ee,0x8fae8d][i]));pilhaG20=bake()
}
let pilhaG20=null
const pilha20=[2.75,-.45]

/* Móveis improvisados da sacristia, que o jogador pode mudar de lugar. */
{
 const novo=(k,n,w,d,preco,ic,txt)=>{defs[k]=[n,w,d,preco,ic,1,0];desc16[k]=txt;categories11.in[3][2]+=' '+k}
 novo('mesa20','Mesa de paramentos',1.7,.78,60,'archive','Uma porta velha sobre dois cavaletes, com toalha limpa e os paramentos dobrados.')
 novo('arara20','Arara de batinas',1.35,.55,45,'shirt','Cano entre dois pés de madeira, para a batina, a alva e as sobrepelizes.')
 novo('caixotes20','Estante de caixotes',.8,.5,35,'package','Caixotes de feira empilhados guardam galhetas, velas e livros.')
}
function movel20(t){
 if(t==='mesa20'){
 for(const j of [-1,1])for(const k of [-1,1])beam(j*.62+k*.16,0,k*.24,j*.62,.84,k*.2,.06,0x8d6240)
 for(const j of [-1,1]){
  B(0,.779,j*.225,1.246,.082,.048,0x795034,true)
  B(j*.62,.389,0,.062,.07,.455,0x8d6240)
  for(const k of [-1,1])C(j*.62,.78,k*.251,.029,.013,.029,bronze11,false,Math.PI/2)
 }
 B(0,.351,0,1.31,.062,.055,0x7a5234,true)
 for(const j of [-1,1])B(j*.62,.83,0,.1,.06,.6,0x7a5234);B(0,.89,0,1.72,.06,.74,0x4f7887,true);B(-.1,.925,0,1.3,.014,.78,0xfaf5e8,true);B(-.1,.8,.385,1.3,.24,.012,0xf4eddc)
 const cor=Elenco.db.cor[Elenco.roupa().cor]?.tecido||0x6d3d63
 B(-.49,.956,.09,.441,.048,.419,cor,true);B(-.49,.985,.09,.054,.011,.393,0xd9b45f);B(-.49,.985,.016,.347,.011,.054,0xd9b45f)
 B(-.1,.724,.395,1.3,.014,.009,0xd9b45f)
 for(const x of [-.68,.48]){B(x,.804,.395,.016,.094,.008,0xb99a54);B(x,.825,.395,.062,.014,.009,0xb99a54)}
 C(.706,.95,-.211,.184,.08,.184,0xe9e4d6,true);C(.706,1,-.211,.149,.02,.149,0xb9d6de)
 beam(-.72,.93,-.26,-.72,1.42,-.3,.03,0x6b4a30);B(-.72,1.3,-.29,.26,.035,.03,0x6b4a30);B(-.72,.935,-.26,.18,.03,.14,0x6b4a30)
 return true}
 if(t==='arara20'){
 for(const j of [-1,1]){beam(j*.6,0,-.2,j*.6,1.62,0,.05,0x7f5a3a);beam(j*.6,0,.2,j*.6,1.62,0,.05,0x7f5a3a)}beam(-.66,1.62,0,.66,1.62,0,.045,0x8d9494)
 for(const [x,c,l] of [[-.42,0x26262e,1.22],[-.18,0xfaf5ea,1.12],[.06,0xf7f0df,.72],[.28,0x2b2b33,1.18],[.47,0x7a2f35,.66]]){beam(x,1.62,0,x,1.54,0,.015,0x55504a);B(x,1.5,0,.05,.05,.4,c,false);put(Oficio41.veste(),x,1.50-l/2,0,1,l,1,c)
 for(const j of [-1,1]){beam(x,1.543,0,x,1.446,j*.194,.037,c);B(x,1.48-l,j*.092,.106,.015,.166,shade18(c))}
 B(x,1.507,0,.112,.057,.102,shade18(c))}
 return true}
 if(t==='caixotes20'){
 for(const [x,y] of [[-.2,0],[.2,0],[0,.4],[-.02,.8]]){
  for(const v of [0,.376])B(x,y+v+.012,0,.399,.024,.42,0xb98a55,true)
  for(const j of [-1,1]){
   B(x+j*.178,y+.2,.193,.033,.359,.031,0x926039,true)
   for(const k of [-1,1])C(x+j*.178,y+.2+k*.137,.211,.013,.009,.013,0x645345,false,Math.PI/2)
  }
  for(let i=0;i<4;i++){
   const h=y+.067+i*.089
   B(x,h,-.194,.374,.079,.023,0x8f673c)
   for(const j of [-1,1])B(x+j*.188,h,-.013,.021,.078,.376,i%2?0xb0804d:0xa67a49)
  }
 }
 for(let i=0;i<4;i++){
  const h=.238+.027*(i%3),x=-.32+i*.075
  B(x,.025+h/2,.02,.065,h,.26,[0x7a2f35,0x35566b,0x4f6a45,0x5a4326][i],true)
  for(const y of [.063,h-.012])B(x,y,.151,.057,.012,.006,0xdabb78)
 }
 for(let i=0;i<5;i++){C(.08+i*.06,.154,.05,.04,.26,.04,0xfff4d6);C(.08+i*.06,.292,.05,.005,.016,.005,0x5a4326)}
 for(const j of [-1,1]){
  turn11(j*.08,.424,.05,.115,.216,j<0?0xc3dadb:0x8c3a3f,urn11)
  C(j*.08,.65,.05,.044,.026,.044,bronze11)
 }
 B(-.02,1.244,0,.3,.088,.24,0x7d5636,true)
 turn11(-.02,1.288,0,.155,.177,0xc9a45c,urn11)
 return true}
}
{const antes=furniture;furniture=function(t,item={}){if(moveis20.includes(t)&&movel20(t))return;return antes(t,item)}}
