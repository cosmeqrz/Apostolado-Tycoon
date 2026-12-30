// A cidadezinha das visitas: chão, ruas, casas, capela e praça.
const paredes21=[0xf3e4c4,0xe9c9a0,0xd9e2d3,0xf0d3c2,0xcfdde2,0xf6efdf,0xe8d58f,0xd8b7a4],telhas21=[0xb5603c,0xa4502f,0xc27248,0x8f4a34,0x9b6a4a],portas21=[0x3f6b7a,0x7a4a2e,0x5a7a4c,0x8a3f3a,0x35566b]
function chao21(c){
 const L=72,K=2048/L,cv=document.createElement('canvas');cv.width=cv.height=2048;const g=cv.getContext('2d'),r=Math.random
 g.fillStyle='#a6b98c';g.fillRect(0,0,2048,2048);g.scale(K,K);g.translate(L/2,L/2)
 const ponto=(x,z,w,h,cor)=>{g.fillStyle=cor;g.beginPath();g.ellipse(x,z,w,h,r()*3,0,7);g.fill()}
 for(let i=0;i<900;i++)ponto((r()-.5)*L,(r()-.5)*L,1+r()*3.4,1+r()*2,['#ddd27816','#57824c14','#ffda7012','#707a4312'][i%4])
 for(let i=0;i<9000;i++)ponto((r()-.5)*L,(r()-.5)*L,.05+r()*.1,.03,['#5e773755','#f7ec9555','#5d863940'][i%3])
 const um=document.createElement('canvas');um.width=um.height=1;const u1=um.getContext('2d');u1.imageSmoothingQuality='high';u1.drawImage(cv,0,0,1,1);const cor=[...u1.getImageData(0,0,1,1).data].slice(0,3).join()
 const some=g.createRadialGradient(0,0,L*.36,0,0,L*.5);some.addColorStop(0,'rgba('+cor+',0)');some.addColorStop(1,'rgb('+cor+')');g.fillStyle=some;g.fillRect(-L/2,-L/2,L,L)
 const longe=new T.Mesh(new T.PlaneGeometry(400,400),new T.MeshLambertMaterial({color:new T.Color('rgb('+cor+')')}));longe.rotation.x=-Math.PI/2;longe.position.y=-.03;longe.receiveShadow=true;longe.userData.custom=true;root.add(longe)
 g.lineCap=g.lineJoin='round'
 const risca=(w,cor,f,dash=[])=>{g.lineWidth=w;g.strokeStyle=cor;g.setLineDash(dash);for(const e of c.vias)if(!f||f(e)){const a=c.nos[e.a],b=c.nos[e.b];g.beginPath();g.moveTo(a.x,a.z);g.lineTo(b.x,b.z);g.stroke()}g.setLineDash([])}
 risca(3,'#8c8a5a66');risca(2.7,'#d8c7a0');risca(2.05,'#b9ab95');risca(1.95,'#a59a88')
 risca(2,'#8d6a47',e=>e.lama)
 for(const e of c.vias)for(let i=0;i<(e.lama?46:70);i++){const a=c.nos[e.a],b=c.nos[e.b],t=r(),o=(r()-.5)*1.7,nx=-(b.z-a.z)/e.d,nz=(b.x-a.x)/e.d,x=a.x+(b.x-a.x)*t+nx*o,z=a.z+(b.z-a.z)*t+nz*o;e.lama?ponto(x,z,.12+r()*.4,.08+r()*.2,['#6b4c2f99','#a88460aa','#5a3f2888'][i%3]):ponto(x,z,.1+r()*.12,.07+r()*.08,['#94897866','#c5b8a266','#8a806f55'][i%3])}
 risca(.09,'#efe4c8aa',e=>!e.lama&&!e.obra,[.7,.8])
 const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const m=new T.Mesh(new T.PlaneGeometry(L,L),new T.MeshLambertMaterial({map:tex}));m.rotation.x=-Math.PI/2;m.receiveShadow=true;m.userData.custom=true;root.add(m)
}
function casinha21(x,z,ang,k,{w=1.7,d=1.5,h=1.15,cor,telha,porta,destaque}={}){
 local12(x,0,z,ang/(Math.PI/2),()=>{
 B(0,.06,0,w+.14,.12,d+.14,0xb9ad96);B(0,.1+h/2,0,w,h,d,cor,true);const sobe=.5+d*.16,a=Math.atan2(sobe,d/2+.16),l=Math.hypot(sobe,d/2+.16)
 for(const j of [-1,1]){B(0,.1+h+sobe/2+.02,j*(d/4+.08),w+.3,.09,l+.05,telha,true,j*a);for(let i=0;i<4;i++)B(0,.1+h+sobe*(1-(i+.5)/4)+.08,j*(d/2+.16)*(i+.5)/4,w+.32,.03,.05,shade18(telha),false,j*a)}
 for(const j of [-1,1])for(let i=0;i<4;i++)B(j*(w/2-.02),.1+h+sobe*(i+.5)/4.4,0,.06,sobe/4.2,d*(1-(i+.5)/4.2),cor)
 B(0,.42,d/2+.03,.36,.72,.05,porta,true);B(0,.09,d/2+.2,.5,.08,.3,0xcbbda2);for(const j of [-1,1]){B(j*w*.31,.72,d/2+.03,.34,.38,.05,0xf7f0df);B(j*w*.31,.72,d/2+.05,.26,.3,.04,0x7fa0a8)}
 B(w/2+.03,.72,0,.05,.38,.36,0xf7f0df);B(w/2+.05,.72,0,.04,.3,.28,0x7fa0a8)
 if(k%3===0)B(w*.28,.1+h+sobe*.75,-.2,.22,.6,.22,0xa8704f,true)
 Arredores28.casaVisita(w,d,h,cor,telha,porta,k)
 if(destaque){B(0,.1+h+.02,d/2+.06,w+.1,.07,.07,destaque);for(const j of [-1,1]){Paisagem28.ramo(j*(w/2-.1),.2,d/2+.28,.34,.3,.3,0x69885d,j,true);Paisagem28.flor(j*(w/2-.12),.318,d/2+.34,.089,destaque)}}
 })
}
function monta21(c,cores){
 const ocup=[],r=Math.random,rua=(x,z)=>{let m=9;for(const e of c.vias){const a=c.nos[e.a],b=c.nos[e.b],t=clamp(((x-a.x)*(b.x-a.x)+(z-a.z)*(b.z-a.z))/(e.d*e.d),0,1);m=Math.min(m,Math.hypot(a.x+(b.x-a.x)*t-x,a.z+(b.z-a.z)*t-z))}return m},cabe=(x,z,R)=>ocup.every(o=>Math.hypot(o[0]-x,o[1]-z)>o[2]+R)
 // Melhor lado da esquina: o mais longe das ruas, com a frente virada para ela.
 const canto=(i,R)=>{let best=null;for(let a=0;a<16;a++){const t=a*Math.PI/8+.2,x=c.nos[i].x+Math.sin(t)*(R+1.35),z=c.nos[i].z+Math.cos(t)*(R+1.35),q=Math.min(rua(x,z),R+1.3)-(cabe(x,z,R)?0:5)-(z>c.nos[i].z?.35:0)-(x<c.nos[i].x?.1:0);if(!best||q>best.q)best={x,z,q,t}}ocup.push([best.x,best.z,R]);return best}
 start()
 const b=canto(c.base,1.9);local12(b.x,0,b.z,(b.t+Math.PI)/(Math.PI/2),()=>{const w=2.1,d=3,h=1.5;B(0,.07,0,w+.3,.14,d+.3,0xcbbda2);B(0,.1+h/2,0,w,h,d,0xf5e6c6,true);const a=Math.atan2(.95,w/2+.2),l=Math.hypot(.95,w/2+.2);for(const j of [-1,1])B(j*(w/4+.1),.1+h+.5,0,l+.05,.1,d+.36,0xa9502f,true,0,0,-j*a);for(const v of [-1,1])for(let i=0;i<5;i++)B(0,.1+h+.95*(i+.5)/5.4,v*(d/2-.03),w*(1-(i+.5)/5.2),.95/5,.06,0xf5e6c6);B(0,.5,d/2+.03,.56,.95,.05,0x6b3f26,true);B(0,.13,d/2+.35,1,.1,.6,0xcbbda2);B(0,2.95,d/2-.1,.07,.8,.07,0x5d3d28);B(0,3.08,d/2-.1,.42,.07,.07,0x5d3d28);for(const j of [-1,1])for(const z of [-.8,.2,1])B(j*(w/2+.03),.95,z,.05,.6,.3,0x7ba0a6)})
 const casas=c.paradas.map((n,i)=>{const q=canto(n,1.25);casinha21(q.x,q.z,q.t+Math.PI,i,{w:1.9,d:1.6,h:1.25,cor:paredes21[i*3%8],telha:telhas21[i%5],porta:portas21[i%5],destaque:cores[i]});return q})
 // Praça com chafariz no quarteirão mais folgado.
 let pr=null;for(let y=0;y<c.H-1;y++)for(let x=0;x<c.W-1;x++){const q=[0,1,c.W,c.W+1].map(k=>c.nos[y*c.W+x+k]),X=q.reduce((n,p)=>n+p.x,0)/4,Z=q.reduce((n,p)=>n+p.z,0)/4,v=rua(X,Z)+(cabe(X,Z,1.6)?0:-9);if(!pr||v>pr.v)pr={x:X,z:Z,v}}
 if(pr.v>2){ocup.push([pr.x,pr.z,1.9]);C(pr.x,.03,pr.z,3.4,.06,3.4,0xd9cba9);C(pr.x,.2,pr.z,1.5,.34,1.5,0xcfc5ae,true);C(pr.x,.36,pr.z,1.24,.04,1.24,0x79b2c0);C(pr.x,.6,pr.z,.18,.7,.18,0xcfc5ae);C(pr.x,.95,pr.z,.7,.08,.7,0xd9cfb8,true);O(pr.x,1.05,pr.z,.3,.2,.3,0xa9d3dc);for(let i=0;i<4;i++){const a=i*Math.PI/2+.6;B(pr.x+1.35*Math.cos(a),.16,pr.z+1.35*Math.sin(a),.6,.09,.24,0x8a5a38,true,0,-a+Math.PI/2)}}
 let k=0
 for(const e of [...c.vias].sort(()=>r()-.5)){const a=c.nos[e.a],b=c.nos[e.b],ux=(b.x-a.x)/e.d,uz=(b.z-a.z)/e.d
 for(const l of [-1,1])for(let t=1.7;t<e.d-1.4;t+=1.15+r()*.6){const f=2.05+r()*.35,x=a.x+ux*t-uz*l*f,z=a.z+uz*t+ux*l*f;if(rua(x,z)<1.95||!cabe(x,z,1.12)||r()<.16)continue;ocup.push([x,z,1.12]);k++
 const w=1.35+r()*.5,h=1+r()*.35;casinha21(x,z,Math.atan2(uz*l,-ux*l),k,{w,d:1.25+r()*.25,h:k%7===0?1.75:h,cor:paredes21[Math.floor(r()*8)],telha:telhas21[Math.floor(r()*5)],porta:portas21[k%5]})}
 if(e.obra){const x=(a.x+b.x)/2,z=(a.z+b.z)/2,g=Math.atan2(ux,uz)+Math.PI/2;local12(x,0,z,g/(Math.PI/2)+1,()=>{for(const v of [-.9,.9]){for(let i=0;i<6;i++)B(-.75+i*.3,.62,v,.3,.22,.07,i%2?0xf6f0e0:0xc9512f,true);for(const j of [-.7,.7])B(j,.3,v,.07,.6,.07,0x6b4a30)}for(const [X,Z] of [[-.5,.2],[.45,-.25]]){C(X,.04,Z,.4,.06,.4,0x3f3f3c);cone(X,.32,Z,.3,.55,.3,0xe07a2c,true)}O(0,.12,0,.7,.35,.5,0x8d6a47)})}}
 const LX=c.W*c.DX/2+9,LZ=c.H*c.DZ/2+8
 for(let i=0;i<260;i++){const x=(r()-.5)*2*LX,z=(r()-.5)*2*LZ,R=.55+r()*.4;if(rua(x,z)<1.4+R||!cabe(x,z,R*.9))continue;ocup.push([x,z,R*.8]);
 if(r()<.7)Paisagem28.arvore(x,z,R*.48,false,true);else Paisagem28.arbusto(x,z,R*.71,1)}
 for(let i=0;i<c.nos.length;i+=2){const p=c.nos[i],x=p.x+1.32,z=p.z+1.32;if(rua(x,z)>1.15&&cabe(x,z,.15)){C(x,.75,z,.07,1.5,.07,0x4b4a44);O(x,1.55,z,.22,.24,.22,0xfff0b8)}}
 bake();return {casas,capela:b}
}
