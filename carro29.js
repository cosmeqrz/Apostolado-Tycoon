// Fusca do padre e carros do estacionamento: lataria em superfícies contínuas, vidros recortados e rodas redondas.
const Carro29=(()=>{
 let pecas
 const tinta=new T.MeshPhongMaterial({side:T.DoubleSide,specular:0x4a4a46,shininess:42}),cromo=new T.MeshPhongMaterial({side:T.DoubleSide,specular:0x8a8578,shininess:60}),vidro=new T.MeshPhongMaterial({side:T.DoubleSide,specular:0x9fb0b4,shininess:90})
 const sup=(f,nu,nv,mat)=>{const P=[],I=[];for(let i=0;i<=nv;i++)for(let j=0;j<=nu;j++){P.push(...f(j/nu,i/nv));if(i<nv&&j<nu){const k=i*(nu+1)+j;I.push(k,k+1,k+nu+1,k+1,k+nu+2,k+nu+1)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
 // costura das superfícies fechadas: normal igual nos dois lados
 const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<=nv;i++){const a=i*(nu+1),b=a+nu;if(Math.hypot(p.getX(a)-p.getX(b),p.getY(a)-p.getY(b),p.getZ(a)-p.getZ(b))<1e-5){const x=n.getX(a)+n.getX(b),y=n.getY(a)+n.getY(b),z=n.getZ(a)+n.getZ(b),l=Math.hypot(x,y,z)||1;n.setXYZ(a,x/l,y/l,z/l);n.setXYZ(b,x/l,y/l,z/l)}}
 g.userData.finish=mat;return g}
 const cv=(L,t)=>{let i=1;while(i<L.length-1&&t>L[i][0])i++;const a=L[Math.max(0,i-2)],b=L[i-1],c=L[i],d=L[Math.min(L.length-1,i+1)],h=c[0]-b[0],u=Math.min(1,Math.max(0,(t-b[0])/h)),r=[];for(let k=1;k<b.length;k++){const m0=(c[k]-a[k])/(c[0]-a[0])*h,m1=(d[k]-b[k])/(d[0]-b[0])*h,u2=u*u,u3=u2*u;r.push((2*u3-3*u2+1)*b[k]+(u3-2*u2+u)*m0+(3*u2-2*u3)*c[k]+(u3-u2)*m1)}return r}
 const pw=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),e)
 // casco: z, meia largura, base, topo
 const casco=[[-.75,.03,.27,.3],[-.735,.1,.2,.36],[-.69,.155,.17,.43],[-.58,.19,.15,.515],[-.42,.215,.14,.56],[-.2,.235,.14,.54],[.1,.235,.14,.5],[.27,.222,.14,.5],[.42,.19,.15,.485],[.56,.155,.17,.445],[.67,.115,.2,.385],[.715,.07,.24,.34],[.73,.02,.28,.3]]
 const corpo=(u,v)=>{const z=-.75+1.48*(.5-.5*Math.cos(v*Math.PI)),[w,b,t]=cv(casco,z),a=u*Math.PI*2,s=Math.sin(a),c=Math.cos(a);return [w*pw(s,.72),(b+t)/2+(t-b)/2*pw(c,c>0?.86:.5),z]}
 // cabine em anéis: altura, frente, trás, meia largura
 const cab=[[.42,.315,-.6,.222],[.5,.27,-.535,.222],[.56,.225,-.485,.214],[.64,.155,-.41,.198],[.7,.085,-.325,.172],[.735,.0,-.24,.128],[.75,-.08,-.16,.05],[.752,-.12,-.12,.0]]
 const cabine=(u,y,f=0)=>{const [zf,zt,w]=cv(cab,y),a=u*Math.PI*2,s=Math.sin(a),c=Math.cos(a),m=(zf+zt)/2,h=(zf-zt)/2;return [(w+f)*pw(s,.62),y+f*.5,m+(h+f)*pw(c,.7)]}
 const cabY=v=>.42+.332*Math.pow(v,.8)
 // vidro: recorte arredondado na própria superfície da cabine. u de 0 (frente) a 1.
 const janela=(u0,u1,y0,y1,f,mat,folga=0)=>sup((p,q)=>{const a=p*Math.PI*2,r=q,x=pw(Math.cos(a),.42)*r,y=pw(Math.sin(a),.42)*r;return cabine((u0+u1)/2+(u1-u0+folga)/2*x,(y0+y1)/2+(y1-y0+folga*.75)/2*y,f)},40,6,mat)
 const paralama=(tr)=>sup((u,v)=>{const a=-.32+u*(Math.PI+.64),b=v*Math.PI/2,k=tr&&Math.cos(a)<0?1.22:Math.cos(a)>0&&!tr?1.08:1,rr=.142+.072*Math.pow(Math.cos(b),.62);return [.135*Math.pow(Math.sin(b),.7),Math.max(-.035,Math.sin(a)*rr),Math.cos(a)*rr*k]},30,10,tinta)
 function faz(){
 const L=(p,m)=>{const g=Torno29.torno(p).clone();g.userData.finish=m;return g},tubo=(q,r)=>{const g=new T.TubeGeometry(new T.CatmullRomCurve3(q.map(a=>new T.Vector3(...a))),28,r,8);g.userData.finish=cromo;return g}
 const lados=[[.135,.253],[.268,.37]] // porta e janela de trás
 const V=[],F=[];for(const [a,b] of [[-.082,.082],[.44,.56],...lados,...lados.map(([a,b])=>[1-b,1-a])]){const tras=a===.44,y0=tras?.575:.545,y1=tras?.66:.668;F.push(janela(a,b,y0,y1,.0025,cromo,.016));V.push(janela(a,b,y0,y1,.005,vidro))}
 return {corpo:sup(corpo,44,40,tinta),cab:sup((u,v)=>cabine(u,cabY(v)),64,18,tinta),V,F,pf:paralama(false),pt:paralama(true),
 pneu:new T.TorusGeometry(.098,.04,12,30).rotateY(Math.PI/2),calota:L([[0,0],[.5,0],[.5,.25],[.43,.45],[.4,.3],[.27,.3],[.24,.65],[.12,1],[0,1]],cromo),farol:L([[0,0],[.35,.1],[.5,.7],[.5,.85],[.43,.88]],cromo),lente:L([[.43,0],[.36,.35],[.2,.6],[0,.7]],vidro),
 choque:tubo([[-.33,0,-.09],[-.3,0,-.03],[-.17,0,.015],[0,0,.028],[.17,0,.015],[.3,0,-.03],[.33,0,-.09]],.017),friso:tubo([[0,.505,.27],[0,.488,.42],[0,.45,.555],[0,.392,.668],[0,.36,.7]],.006),alca:tubo([[0,-.028,0],[0,-.022,.016],[0,.022,.016],[0,.028,0]],.005)}
 }
 function lataria(A=0x5e93ad,N=0xf6eedc,mala=true){
 const p=pecas??=faz(),M=0xd9d4c6,E=new T.Color(A).multiplyScalar(.86).getHex()
 put(p.corpo,0,0,0,1,1,1,A);put(p.cab,0,0,0,1,1,1,N)
 p.F.forEach(g=>put(g,0,0,0,1,1,1,M));p.V.forEach(g=>put(g,0,0,0,1,1,1,0x5f7f8c))
 for(const j of [-1,1]){
 put(p.pf,j*.17,.135,.42,j,1,1,E);put(p.pt,j*.17,.135,-.42,j,1,1,E)
 B(j*.262,.125,0,.09,.022,.5,0x4a4640);B(j*.305,.128,0,.012,.028,.5,M)
 put(p.farol,j*.235,.285,.575,.13,.07,.13,M,false,1.35);put(p.lente,j*.235,.299,.636,.13,.05,.13,0xfff3cf,false,1.35)
 O(j*.243,.285,-.665,.05,.08,.045,0xb23a2c);put(p.alca,j*.238,.44,-.03,1,1,1,M,false,0,j*Math.PI/2,Math.PI/2)
 B(j*.234,.29,.21,.004,.2,.005,E);B(j*.238,.29,-.16,.004,.2,.005,E)
 }
 put(p.friso,0,.004,0,1,1,1,M)
 put(p.choque,0,.2,.755,1,1,1,M);put(p.choque,0,.2,-.765,1,1,1,M,false,0,Math.PI)
 for(const z of [.785,-.795])for(const j of [-1,1])C(j*.13,.21,z,.028,.085,.028,M)
 B(0,.2,.802,.15,.05,.006,0xfaf6ea);B(0,.244,-.768,.071,.089,.026,E);B(0,.27,-.785,.15,.05,.009,0xfaf6ea)
 for(let k=-3;k<=3;k++)B(k*.03,.545,-.555,.012,.004,.06,E,false,-.42)
 if(!mala)return
 for(const j of [-1,1]){beam(j*.16,.8,-.36,j*.16,.8,.1,.016,0x6b4a30);for(const z of [-.3,.04])beam(j*.16,.8,z,j*.165,.705,z,.012,M)}
 for(let k=0;k<6;k++)beam(-.165,.806,-.35+k*.088,.165,.806,-.35+k*.088,.014,0x8a5a38)
 put(Torno29.almofada(),-.04,.872,-.2,.24,.13,.19,0x8a4a2a);for(const x of [-.1,.02])B(x,.872,-.2,.02,.134,.194,0xc9a05a);B(-.04,.874,-.105,.05,.022,.012,0x5a3320)
 put(Torno29.almofada(),.06,.855,.0,.16,.095,.13,0x5d7354);B(.06,.855,0,.018,.099,.134,0xd8c9a0)
 }
 function roda(j){const p=pecas??=faz();put(p.pneu,0,0,0,1,1,1,0x2f2d2b);for(const q of [1,-1])put(p.calota,q*.012,0,0,.16,.034,.16,q===j?0xf2ecdc:0x55504a,false,0,0,-q*Math.PI/2);C(j*.047,0,0,.05,.006,.05,0xb9b2a2,false,0,0,Math.PI/2)}
 // parado, para o estacionamento
 function parado(x,y,z,k,cor,teto,gira=0){local12(x,y,z,0,()=>{transform12.multiply(new T.Matrix4().makeRotationY(gira)).scale(new V(k,k,k));lataria(cor,teto,false);for(const j of [-1,1])for(const q of [-.42,.42]){const m=transform12.clone();transform12.multiply(new T.Matrix4().makeTranslation(j*.262,.138,q));roda(j);transform12.copy(m)}})}
 return {lataria,roda,parado}
})()
