// Plantas fixas da paisagem: ipês, palmeiras, bananeiras, hortênsias, agapantos e pedras. Só enfeitam, não ocupam lugar no lote.
const Jardim34=(()=>{
 const {galho,ramo,roseta,sorte}=Paisagem28,{sin,cos,PI}=Math,tau=PI*2
 const malha=(P,C,I,lados=T.DoubleSide)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();g.userData.finish=new T.MeshLambertMaterial({vertexColors:true,side:lados});return g}
 // Folha comprida em arco: palma recortada ou folha inteira de bananeira. Nasce na origem e aponta para +z.
 const folha=(palma)=>{
 const P=[],C=[],I=[],n=palma?17:8
 for(let i=0;i<=n;i++){
 const t=i/n,y=.42*sin(t*2.5)-.5*t*t,w=palma?.2*Math.pow(sin(PI*(t*.86+.1)),.7):.19*Math.pow(sin(PI*(t*.9+.05)),.55),o=P.length/3
 for(const u of [-1,0,1]){P.push(u*w*(palma&&i%2?.5:1),y-Math.abs(u)*w*(palma?.62:.28),t+(palma?Math.abs(u)*.07:0));const l=u?.8+.2*t:1.15;C.push(l,l,l*.92)}
 if(i<n){I.push(o,o+3,o+1,o+1,o+3,o+4,o+1,o+4,o+2,o+2,o+4,o+5)}
 }
 return malha(P,C,I)
 }
 const palma=folha(true),larga=folha(false)
 // Fita fina de capim e agapanto.
 const fita=malha([-.05,0,0,.05,0,0,-.04,.55,.16,.04,.55,.16,0,.86,.52],[.6,.6,.6,.6,.6,.6,.95,.95,.95,.95,.95,.95,1.2,1.2,1.1],[0,1,2,1,3,2,2,3,4])
 // Pedra: poliedro achatado, com a face de cima mais clara.
 const pedra=(()=>{const g=new T.IcosahedronGeometry(.5,1),p=g.attributes.position,C=[];for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.16*sin(x*9+z*5)+.1*cos(y*11+x*4);p.setXYZ(i,x*k,y*k,z*k);const l=.72+.5*(y+.5);C.push(l,l,l)}g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.deleteAttribute('uv');g.computeVertexNormals();g.userData.finish=new T.MeshLambertMaterial({vertexColors:true});return g})()
 function palmeira(x,z,k=1,a=0){
 const r=sorte(Math.round(x*37+z*91)),dx=.5*k*sin(a),dz=.5*k*cos(a),h=5.2*k;let p=[x,0,z]
 C(x,.1,z,.62*k,.2,.62*k,0x8d7358)
 for(let i=1;i<=6;i++){const t=i/6,q=[x+dx*t*t,h*t,z+dz*t*t];galho(...p,...q,(.36-.03*i)*k,i%2?0x9a8064:0x8b7256);p=q}
 for(let i=0;i<17;i++){const b=i*2.4+r()*.3,cima=i<6;put(palma,p[0],p[1]-.05*k,p[2],1.75*k,2.2*k,(cima?1.9:2.35)*k,i%3?0x6f9450:0x86a95c,false,cima?-.5:.12+r()*.2,b)}
 for(let i=0;i<4;i++)O(p[0]+.2*k*sin(i*1.7),p[1]-.16*k,p[2]+.2*k*cos(i*1.7),.24*k,.28*k,.24*k,i%2?0x8e6a35:0x77853f)
 }
 function bananeira(x,z,k=1){
 const r=sorte(Math.round(x*53+z*29))
 for(let j=0;j<3;j++){
 const a=j*2.1+r(),X=x+(j?.55*k*sin(a):0),Z=z+(j?.55*k*cos(a):0),h=(j?1.1+r()*.5:1.9)*k
 galho(X,0,Z,X,h,Z,.24*k,0x8f9a5a)
 for(let i=0;i<7;i++)put(larga,X,h-.06,Z,1.9*k,1.7*k,(1.35+r()*.4)*k*(j?.8:1),i%2?0x7fa84f:0x98bd62,false,-.75+r()*.6,a+i*tau/7)
 }
 }
 // Arbusto redondo com cachos de flores na metade de cima.
 function hortensia(x,z,k,cores){
 const r=sorte(Math.round(x*71+z*17)),a=r()*tau
 ramo(x,.42*k,z,1.25*k,.92*k,1.2*k,0x5f8551,a);ramo(x+.42*k*cos(a),.3*k,z+.42*k*sin(a),.85*k,.66*k,.85*k,0x6f955b,a+1);ramo(x-.4*k*cos(a),.28*k,z-.4*k*sin(a),.8*k,.6*k,.8*k,0x527648,a+2)
 for(let i=0;i<11;i++){const b=i*2.4,q=.2+.42*Math.sqrt(i/11),y=.87-.42*(i/11)*(i/11)*1.4,c=cores[i%cores.length],t=(.2+r()*.07)*k;O(x+q*k*cos(b),y*k,z+q*k*sin(b),t,t*.82,t,c);O(x+q*k*cos(b)-.03*k,(y+.05)*k,z+q*k*sin(b)+.03*k,t*.62,t*.55,t*.62,Mais(c))}
 }
 const mistura=new T.Color(),alvo=new T.Color(0xfff8ea),Mais=c=>mistura.set(c).lerp(alvo,.42).getHex()
 function agapanto(x,z,k,cor){
 const r=sorte(Math.round(x*13+z*43))
 for(let i=0;i<13;i++)put(fita,x+.08*k*sin(i),0,z+.08*k*cos(i),k,(.6+r()*.35)*k,(.7+r()*.6)*k,i%3?0x6f9150:0x8bab62,false,0,i*2.4)
 if(cor)for(let i=0;i<3;i++){const a=i*2.1+r(),X=x+.2*k*sin(a),Z=z+.2*k*cos(a),h=(.85+r()*.25)*k;galho(x,.1,z,X,h,Z,.026*k,0x7d9a58);O(X,h+.04*k,Z,.23*k,.2*k,.23*k,cor);O(X-.02*k,h+.09*k,Z+.02*k,.14*k,.11*k,.14*k,Mais(cor))}
 }
 function rochas(x,z,k){
 put(pedra,x,.17*k,z,.9*k,.62*k,.75*k,0xb3a892,false,.1,x);put(pedra,x+.55*k,.1*k,z+.2*k,.5*k,.38*k,.46*k,0xa2998a,false,.2,z);put(pedra,x-.34*k,.07*k,z+.36*k,.32*k,.24*k,.3*k,0xc0b6a2,false,0,2)
 O(x-.1*k,.43*k,z-.03*k,.5*k,.09*k,.4*k,0x8d9d62)
 }
 // Ipê florido: tronco aberto e copa em nuvens de flor, com pétalas caídas no chão.
 function ipe(x,z,k,cores){
 const r=sorte(Math.round(x*19+z*67)),a=r()*tau,casca=0x7a6250
 galho(x,0,z,x+.1*k,1.5*k,z,.38*k,casca)
 for(let i=0;i<5;i++){const b=a+i*tau/5,q=(1+.25*r())*k,X=x+q*cos(b),Z=z+q*sin(b),Y=(2.9+.7*r())*k;galho(x+.1*k,1.4*k,z,X,Y,Z,.17*k,casca);ramo(X,Y+.1*k,Z,1.75*k,1.3*k,1.75*k,cores[i%2],b)}
 ramo(x,3.95*k,z,2*k,1.5*k,2*k,cores[2],a);ramo(x+.3*k,3.2*k,z-.2*k,1.9*k,1.2*k,1.9*k,cores[0],a+1)
 for(let i=0;i<26;i++){const b=r()*tau,q=Math.sqrt(r())*2.1*k;B(x+q*cos(b),.03,z+q*sin(b),.1,.012,.07,cores[1+i%2],false,0,b)}
 }
 const AMARELO=[0xd9a32c,0xeabb45,0xf6d368],ROXO=[0xa56a96,0xc087ae,0xd9a9c9],AZUL=[0x7f97c9,0x9aaedb,0xa58fc6],ROSA=[0xdd8f9d,0xeaa9ae,0xc97f97],BRANCO=[0xf3ead6,0xfaf5e6,0xe8dcc0]
 function cenario(){
 const livre=(x,z,m)=>!s.items.some(a=>!inside(a)&&(([w,d])=>Math.abs(x-a.x)<w/2+m&&Math.abs(z-a.z)<d/2+m)(size(a)))
 // Beira da estrada, do lado de fora da cerca. O portão fica livre.
 let n=0;for(let x=-18;x<=18;x+=2.4){if(Math.abs(x)<4.4){n++;continue}const z=14.95+.2*sin(x*3);n%3===0?hortensia(x,z,.86+.1*sin(x),n%2?AZUL:ROSA):n%3===1?agapanto(x,z,.95,n%2?0x8a8fd0:0xf4ecda):hortensia(x,z,.72,BRANCO);n++}
 for(const j of [-1,1]){agapanto(j*3.7,14.9,1.05,0x8a8fd0);rochas(j*4.5,15.3,.62)}
 // Do outro lado da estrada.
 for(const [x,z,k] of [[-24,21.6,1.1],[-11.5,21.9,.9],[3.5,21.7,1.15],[16,22,.95],[27,21.6,1.2]]){rochas(x,z,k);agapanto(x+1.2,z+.3,1,null);agapanto(x-1,z+.5,.85,0xf4ecda)}
 for(const [x,z,c] of [[-17,22.1,ROSA],[-5.5,22.3,AZUL],[9.5,22.2,BRANCO],[21.5,22.2,ROSA],[-29,22.2,AZUL]])hortensia(x,z,1.05,c)
 // Árvores floridas e folhas grandes, em pontos fixos em volta da chácara.
 for(const [x,z,k,c] of [[-23.5,15.4,.92,AMARELO],[23,15.6,.88,ROXO],[-8.5,-36.6,1.05,AMARELO],[13,-36.8,1.1,ROXO],[36,16,1,AMARELO]])ipe(x,z,k,c)
 for(const [x,z,k,a] of [[-42.5,5,1.05,.6],[-42.8,-3,.9,2],[42.6,-6,1.1,4],[42.8,3,.92,5.4],[-21,-18,.95,1],[21.2,-17.5,1,3]])palmeira(x,z,k,a)
 for(const [x,z,k] of [[-42,10.5,1.05],[42.4,10,1.1],[21.6,-30,1],[-21.8,-27,1.05]])bananeira(x,z,k)
 // Campo aberto na frente da vista.
 for(const [x,z,k,t] of [[-12,30.5,.9,0],[4,31.5,1,1],[17,30,.95,2],[-3,27.8,.8,3],[10.5,28,.85,3],[24.5,27.5,.9,3],[-17,27.4,.85,3]])t===0?ipe(x,z,k,AMARELO):t===1?palmeira(x,z,k,2):t===2?ipe(x,z,k,ROXO):(rochas(x,z,k),hortensia(x+1.4,z+.4,k,x>0?ROSA:BRANCO),agapanto(x-1.1,z+.3,k,0x8a8fd0))
 // Cantos de dentro da cerca: plantas baixas, que saem quando a pessoa constrói ali.
 for(const [x,z,t] of [[-18.1,-13.1,0],[18.1,-13.1,1],[-18.1,13,2],[18.1,13,0],[-18.3,-4,1],[18.3,-3,2],[-18.3,4.6,0],[18.3,3.6,1],[-9,-13.2,2],[-2.5,-13.3,0],[5,-13.2,1],[12,-13.3,2],[-10.5,13.1,1],[10.8,13.1,2]])if(livre(x,z,.8)){t===0?hortensia(x,z,.85,x<0?ROSA:AZUL):t===1?(agapanto(x,z,1,0x8a8fd0),agapanto(x+.6,z+.1,.8,null)):(rochas(x,z,.75),agapanto(x+.7,z,.8,0xf4ecda))}
 }
 return {cenario,palmeira,bananeira,hortensia,agapanto,rochas,ipe}
})()
