// Figuras em volume. Corpo, roupa e cabeça são superfícies contínuas, calculadas a partir do esqueleto,
// e recebem a mesma luz do cenário. Medidas em metros para uma pessoa de 1,76 m, de frente para +Z.
;(function(E){
const {db}=E,TAU=Math.PI*2,{sin,cos,abs,min,max,hypot,sqrt,PI}=Math
const mix=(a,b,u)=>a+(b-a)*u,unit=v=>v<0?0:v>1?1:v,suave=v=>(v=unit(v),v*v*(3-2*v)),faixa=(a,b,v)=>suave((v-a)/(b-a))
const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],lerp=(a,b,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u),mix(a[2],b[2],u)]
const cruzado=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],norma=a=>{const n=hypot(...a)||1;return [a[0]/n,a[1]/n,a[2]/n]}
const cores=new Map(),cor=c=>{let v=cores.get(c);if(!v){const k=new T.Color(c);cores.set(c,v=[k.r,k.g,k.b])}return v}
const tom=(c,k)=>[c[0]*k,c[1]*k,c[2]*k],misto=(a,b,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u),mix(a[2],b[2],u)]
// Curva suave por uma tabela [posição, valores...].
function tabela(t,y,i){
 if(y<=t[0][0])return t[0][i];const n=t.length;if(y>=t[n-1][0])return t[n-1][i]
 let k=1;while(t[k][0]<y)k++
 const a=t[k-1],b=t[k],h=b[0]-a[0],u=(y-a[0])/h,m=(p,q)=>(q[i]-p[i])/(q[0]-p[0]),ma=k>1?(m(t[k-2],a)+m(a,b))/2:m(a,b),mb=k<n-1?(m(a,b)+m(b,t[k+1]))/2:m(a,b),u2=u*u,u3=u2*u
 return a[i]*(2*u3-3*u2+1)+ma*h*(u3-2*u2+u)+b[i]*(3*u2-2*u3)+mb*h*(u3-u2)
}

// Acumula superfícies em grade e monta uma única malha.
class Malha{
 constructor(cap=2600){this.cap=cap;this.P=new Float32Array(cap*3);this.N=new Float32Array(cap*3);this.C=new Float32Array(cap*3);this.U=new Float32Array(cap*2);this.n=0;this.sig=[];this.m=null;this.geo=null;this.out=[0,0,0]}
 cresce(k){while(this.n+k>this.cap){this.cap*=2;for(const f of 'PNCU'){const a=new Float32Array(this.cap*(f==='U'?2:3));a.set(this[f]);this[f]=a}this.geo=null}}
 inicio(){this.n=0;this.sig.length=0;return this}
 // fn(u,v,out): v corre pelas linhas e u pelas colunas, de 0 a 1.
 grade(R,C,fn,c,uv,volta=false){
 const W=C+1;this.cresce(R*W);const s=this.n,{P,N,C:K,U,m,out}=this
 for(let i=0,k=s;i<R;i++)for(let j=0;j<W;j++,k++){
 const u=j/C,v=i/(R-1);fn(u,v,out);let [x,y,z]=out
 if(m){const e=m.elements,X=e[0]*x+e[4]*y+e[8]*z+e[12],Y=e[1]*x+e[5]*y+e[9]*z+e[13];z=e[2]*x+e[6]*y+e[10]*z+e[14];x=X;y=Y}
 P[k*3]=x;P[k*3+1]=y;P[k*3+2]=z
 const q=typeof c==='function'?c(u,v,out):c;K[k*3]=q[0];K[k*3+1]=q[1];K[k*3+2]=q[2]
 if(uv){U[k*2]=uv[0]+uv[2]*u*(uv[4]||1);U[k*2+1]=uv[1]+uv[3]*v*(uv[5]||1)}else{U[k*2]=.998;U[k*2+1]=.002}
 }
 for(let i=0,k=s;i<R;i++)for(let j=0;j<W;j++,k++){
 let a=j?k-1:volta?k+C-1:k,b=j<C?k+1:volta?k-C+1:k,q=i?k-W:k,d=i<R-1?k+W:k
 a*=3;b*=3;q*=3;d*=3
 const ax=P[b]-P[a],ay=P[b+1]-P[a+1],az=P[b+2]-P[a+2],bx=P[d]-P[q],by=P[d+1]-P[q+1],bz=P[d+2]-P[q+2]
 let x=ay*bz-az*by,y=az*bx-ax*bz,z=ax*by-ay*bx,h=hypot(x,y,z)
 if(h<1e-12){const o=(k+(i?-W:W))*3;x=N[o]||0;y=N[o+1]||(i?-1:1);z=N[o+2]||0;h=1}
 N[k*3]=x/h;N[k*3+1]=y/h;N[k*3+2]=z/h
 }
 this.n+=R*W;this.sig.push(R,W);return this
 }
 // Tubo por uma lista de pontos. raio(v) devolve [largura, fundura].
 tubo(pts,raio,R,C,c,uv,ref=[1,0,0],dobra=0){
 const n=pts.length-1,cen=[],lado=[],fun=[];let L=null
 const em=t=>{const k=min(n-1,Math.floor(t*n)),u=t*n-k,p=pts[max(0,k-1)],a=pts[k],b=pts[k+1],q=pts[min(n,k+2)];return [0,1,2].map(i=>.5*(2*a[i]+(b[i]-p[i])*u+(2*p[i]-5*a[i]+4*b[i]-q[i])*u*u+(3*a[i]-p[i]-3*b[i]+q[i])*u*u*u))}
 for(let i=0;i<R;i++)cen.push(em(i/(R-1)))
 for(let i=0;i<R;i++){
 const t=norma(sub(cen[min(R-1,i+1)],cen[max(0,i-1)]));let l=L||ref;l=norma(add(l,t,-dot(l,t)));L=l;lado.push(l);fun.push(cruzado(l,t))
 }
 return this.grade(R,C,(u,v,o)=>{
 const i=Math.round(v*(R-1)),[a,b]=raio(v),t=u*TAU-PI,k=dobra?1+dobra*(sin(v*17+3*cos(t))*.6+cos(5*t+v*9)*.4):1,s=sin(t)*a*k,q=-cos(t)*b*k,A=cen[i],l=lado[i],f=fun[i]
 o[0]=A[0]+l[0]*s+f[0]*q;o[1]=A[1]+l[1]*s+f[1]*q;o[2]=A[2]+l[2]*s+f[2]*q
 },c,uv,true)
 }
 esfera(c,r,R,C,k){return this.grade(R,C,(u,v,o)=>{const a=v*PI,t=u*TAU;o[0]=c[0]+r[0]*sin(a)*sin(t);o[1]=c[1]+r[1]*cos(a);o[2]=c[2]+r[2]*sin(a)*cos(t)},k,null,true)}
 torno(c,perfil,C,k,uv){const R=perfil.length;return this.grade(R,C,(u,v,o)=>{const [r,y]=perfil[Math.round(v*(R-1))],t=u*TAU;o[0]=c[0]+r*sin(t);o[1]=c[1]+y;o[2]=c[2]+r*cos(t)},k,uv,true)}
 caixa(c,d,k){
 const [w,h,p]=d.map(v=>v/2),L=[[0,0,1],[1,0,0],[0,0,-1],[-1,0,0]]
 for(const n of L){const t=[n[2],0,-n[0]];this.grade(2,1,(u,v,o)=>{const a=u*2-1;o[0]=c[0]+(n[0]+t[0]*a)*w;o[1]=c[1]+(v*2-1)*-h;o[2]=c[2]+(n[2]+t[2]*a)*p},k)}
 for(const s of [1,-1])this.grade(2,1,(u,v,o)=>{o[0]=c[0]+(u*2-1)*w*s;o[1]=c[1]+s*h;o[2]=c[2]+(v*2-1)*p},k)
 return this
 }
 // Peça pronta: escreve n vértices e usa a lista de triângulos registrada em Malha.pecas.
 peca(id,n,fn){this.cresce(n);const s=this.n;fn(s,this.P,this.N,this.C);for(let k=s*2;k<(s+n)*2;k+=2){this.U[k]=.998;this.U[k+1]=.002}this.n+=n;this.sig.push(-n,id);return this}
 fim(cor=true){
 const s=this.sig.join();let g=this.geo
 if(!g||this.marca!==s){
 const old=g;g=old||new T.BufferGeometry();this.marca=s
 const idx=[];let k=0;for(let q=0;q<this.sig.length;q+=2){const R=this.sig[q],W=this.sig[q+1];if(R<0){for(const i of Malha.pecas[W])idx.push(k+i);k-=R;continue}for(let i=0;i<R-1;i++)for(let j=0;j<W-1;j++){const a=k+i*W+j;idx.push(a,a+1,a+W,a+1,a+W+1,a+W)}k+=R*W}
 g.setIndex(idx)
 if(!old){for(const [n,f,t] of [['position','P',3],['normal','N',3],['color','C',3],['uv','U',2]])g.setAttribute(n,new T.BufferAttribute(this[f],t).setUsage(T.DynamicDrawUsage));this.geo=g;this.nova=true}
 cor=true
 }
 g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true;if(cor)g.attributes.color.needsUpdate=g.attributes.uv.needsUpdate=true
 return g
 }
 // Cópia fixa, para o que não muda de forma.
 pronta(){const g=this.fim(),r=new T.BufferGeometry();r.setIndex(g.index);for(const [n,f,t] of [['position','P',3],['normal','N',3],['color','C',3],['uv','U',2]])r.setAttribute(n,new T.BufferAttribute(this[f].slice(0,this.n*t),t));r.computeBoundingSphere();return r}
}

/* Cabeça */
// Altura, meia largura, frente e nuca. A origem fica entre os olhos e as orelhas.
const cranio=[[-.119,.010,.050,.012],[-.112,.030,.069,.026],[-.098,.044,.080,.038],[-.078,.0545,.0845,.056],[-.05,.063,.086,.077],[-.02,.0695,.0885,.093],[.012,.0725,.0905,.1],[.045,.0715,.0895,.098],[.074,.063,.079,.086],[.097,.047,.058,.066],[.112,.026,.032,.038],[.1185,.001,.001,.002]]
const gauss=(x,y,X,Y,a,b)=>Math.exp(-(((x-X)/a)**2+((y-Y)/b)**2))
function rostoDe(p){
 // Oval, anguloso, largo, alongado, maçãs altas, queixo forte.
 const [maca,queixo,alto,largo]=[[0,0,1,1],[.002,.0035,1.01,.98],[.001,.003,.98,1.06],[0,-.001,1.05,.95],[.0045,-.002,1,1],[.001,.006,1.01,1.01]][p.rosto||0],fem=p.mulher?1:0,velho=unit(((p.idade||35)-50)/30)
 const osso=((E.hash(p.seed)>>>4)%17-8)/8,nivel=y=>y/alto*(1+(.09+.026*fem+.028*(p.crianca?1:0))*faixa(-.038,-.105,y)),larg=y=>tabela(cranio,nivel(y),1)*largo*(1.02+.074*osso+.072*velho*gauss(y,0,-.065,0,.04,1)+(p.crianca?.072:0)+.045*gauss(y,0,-.047,0,.037,1)*(p.rosto===2||p.rosto===5?1:0))*(1-(fem*.14+.052*osso)*faixa(-.025,-.096,y))+(queixo*.8*(1-fem*.6))*gauss(y,0,-.085,0,.03,1)+maca*gauss(y,0,-.015,0,.025,1)
 const frente=y=>tabela(cranio,nivel(y),2),nuca=y=>tabela(cranio,nivel(y),3)
 // Planos do rosto em metros. O perfil nasal faz parte da mesma pele da testa ao lábio.
 const id=E.hash(p.seed),traço=n=>((id>>>n)&31)/31-.5,kid=p.crianca?1:0
 const ponta=-.025+.012*traço(17)+.004*kid,ala=.0118+.006*traço(8)-.0015*kid
 const altura=.0212+.0083*traço(13)-.0025*fem-.004*kid
 const olho=.031+.006*traço(2),orbita=.0058+.002*traço(21)-.0012*kid
 const relevo=(x,y)=>{
  const a=abs(x)
  if(y>.075)return 0
  let r=(.0048-.002*fem-.001*kid)*gauss(a,y,olho,.024,.024,.011)
    -orbita*gauss(a,y,olho,.006,.021,.012)
    +(.0053+.51*maca+.002*kid+.002*traço(19))*gauss(a,y,.042,-.018+.008*traço(9),.019,.016)
    +(.0015+.002*kid+.001*fem)*gauss(a,y,.033,-.035,.018,.02)
    -(.0013+.0018*velho)*gauss(a,y,.033,-.008,.018,.0037)
    +.0018*gauss(a,y,.050,-.072,.012,.009)
    -(.0038+.003*velho-.003*kid)*gauss(a,y,.045,-.048,.012,.021)
    +(.0031+.0018*traço(4))*gauss(a,y,0,-.053,.025,.016)
    +(.0045+queixo*.65)*gauss(a,y,0,-.091,.022,.014)
    -.0019*gauss(a,y,0,-.071,.019,.006)
  if(a>.031||y>.048||y<-.068)return r
  const v=faixa(.032,ponta,y),base=faixa(ponta-.016,ponta+.001,y)
  const ponte=(.0027+.0117*v+.0037*traço(23)+.0048*traço(9)*sin(PI*v))*faixa(.038,.012,y)*base
  r+=ponte*gauss(a,0,0,0,.0095-.0017*sin(v*PI)+.002*traço(3),1)
    +(altura-.011)*gauss(a,y,0,ponta,.0083,.0087)
    +.0082*gauss(a,y,ala,ponta-.002,.0057,.0058)
    -.00165*gauss(a,y,ala+.005,ponta,.003,.0055)
    +.0021*gauss(a,y,0,ponta-.008,.003,.0043)
    -.0025*gauss(a,y,ala*.76,ponta-.006,.0038,.0027)
    +.0008*gauss(a,y,.0036,-.041,.0027,.006)
    -.00045*gauss(a,y,0,-.041,.002,.005)
    -(.00048+.001*velho)*gauss(a,y,.017-.5*(y+.031),-.043,.003,.014)
  return r
 }
 const z=(x,y,w=larg(y))=>{const q=min(1,abs(x)/max(.0001,w));return frente(y)*max(0,1-q*q)**(.4+.052*traço(7))+relevo(x,y)*faixa(1,.85,q)}
 return {larg,frente,nuca,z,alto,fem,velho,olho,ponta,ala}
}
const linhaCabelo=[[0,.071],[.45,.07],[.85,.052],[1.12,.03],[1.35,.004],[1.6,-.004],[1.95,-.03],[2.4,-.058],[PI,-.066]]
function chapeu3(G,p,F){
 if(p.cabeca===3){const pa=cor('#d9b36c'),fx=cor('#6a3d2d');G.grade(9,28,(u,v,o)=>{const q=[[.001,.158],[.04,.16],[.066,.148],[.079,.115],[.084,.07],[.0845,.062],[.12,.058],[.155,.062],[.156,.059]][Math.round(v*8)],t=u*TAU;o[0]=q[0]*sin(t)*.95;o[1]=q[1]*F.alto-.006*cos(2*t)*(q[0]>.1?-1:0)-.004;o[2]=q[0]*cos(t)*1.15-.006},(u,v)=>v>.36&&v<.66?fx:tom(pa,.84+.2*(.5+.5*sin(u*150+v*40))),null,true)}
 else{const bo=cor(['#3c4350','#5a4636','#47503f','#4a3a45'][E.hash(p.seed)%4]);G.grade(8,24,(u,v,o)=>{const q=[[.001,.139],[.045,.14],[.082,.128],[.099,.108],[.098,.091],[.084,.077],[.079,.064],[.076,.063]][Math.round(v*7)],t=u*TAU;o[0]=q[0]*sin(t)*.92;o[1]=q[1]*F.alto+.014*cos(t)*-1*faixa(.06,.1,q[0])-.002;o[2]=q[0]*cos(t)*1.16-.002},(u,v)=>tom(bo,.86+.2*(.5+.5*sin(u*50))),null,true);G.grade(4,12,(u,v,o)=>{const t=(u*2-1)*.95,r=.093+v*.034;o[0]=r*sin(t)*.9;o[1]=.063*F.alto-v*.012;o[2]=r*cos(t)*1.1},tom(bo,.72))}
}
function cabeca(p,{chapeu=true,det=1,semOlhos=false,veu=false}={}){
 const G=new Malha(2600),F=rostoDe(p),pele=cor(db.pele[p.pele]),fio=cor(db.fios[p.fios]),{fem,velho}=F,C=det?110:56,R=det?95:49
 const rubor=misto(pele,cor('#b5483c'),.34),sombra=tom(pele,.66),rala=misto(pele,fio,.42),estilo=p.cabelo
 const casca=(t,y,e,o)=>{const w=F.larg(y),c=cos(t);o[0]=sin(t)*(w+e);o[1]=y;o[2]=c>0?F.z(sin(t)*w,y,w)+e*c:c*(F.nuca(y)+e)}
 const giro=u=>{const t=u*TAU-PI;return t-.42*sin(t)}
 // Mais amostras no terço médio, sem aumentar a resolução da nuca ou do cabelo.
 const altoY=v=>tabela([[0,.1185],[.19,.047],[.36,.013],[.54,-.018],[.69,-.037],[.82,-.061],[1,-.109]],v,1)*F.alto
 const meridiano=u=>{const a=u*2-1;return a*(.51+1.62*abs(a)+(PI-2.13)*a*a)}
 // A mandíbula vira para dentro e encontra o pescoço sem um aro horizontal.
 const mandibula=(u,v,o)=>{
  const t=meridiano(u),y=altoY(v),a=faixa(-.083,-.109,y/F.alto)
  casca(t,y,0,o)
  if(a>0){
   const b=faixa(-.097,-.109,y/F.alto),frente=max(0,cos(t))
   o[1]+=a*(.017*(1-frente)+.005*fem)+.007*b
   o[2]=mix(o[2],.004,b*b)
   o[0]*=1-.98*b*b
  }
 }
 const barbaCor=p.barba===2||p.barba===3||p.barba===4
 G.grade(R,C,mandibula,(u,v,o)=>{
 const [x,y,z]=o,a=abs(x);if(z<0)return tom(pele,.93)
 let c=misto(pele,rubor,(.49+.17*fem)*gauss(a,y,.041,-.024,.021,.017)+.18*gauss(a,y,0,-.02,.012,.014))
 c=misto(c,sombra,.34*gauss(a,y,.031,.012,.017,.01)+.22*gauss(a,y,0,-.112,.05,.012)+.22*velho*(gauss(a,y,.033,-.008,.014,.004)+gauss(a,y,.029,-.043,.006,.018)))
 c=tom(c,1+.067*gauss(a,y,.043,-.015,.018,.009)-(.102+.07*velho)*gauss(a,y,.045,-.047,.013,.021)+.06*gauss(a,y,0,-.023,.005,.012))
 const sulco=a-.015+.39*(y+.026)
 c=tom(c,1-(.05+.195*velho)*gauss(sulco,y,0,-.041,.0038,.019)-(.06+.11*velho)*gauss(a,y,.033,-.007,.014,.003)-.13*gauss(a,y,.039,.018,.024,.007)-.095*gauss(a,y,.024,-.051,.004,.005))
 const dy=y-F.ponta
 if(a<.025&&abs(dy)<.024){
  c=misto(c,rubor,.29*gauss(a,dy,0,0,.016,.01))
  c=tom(c,1-.22*gauss(a,dy,.006,-.007,.011,.003)-.14*gauss(a,dy,F.ala+.005,-.004,.0025,.005))
 }
 if(barbaCor){const m=faixa(-.034,-.062,y-.03*faixa(.036,.061,a))*(p.barba===4?faixa(.04,.025,a):1)*(1-gauss(a,y,0,-.056,.02,.007));c=misto(c,rala,m*.85)}
 else if(!fem&&!p.crianca)c=misto(c,sombra,.23*faixa(-.03,-.06,y))
 if(v>.94)c=tom(c,1-.37*faixa(.94,1,v))
 return c
 },null,true)
 const marca=E.hash(p.seed),varia=i=>((marca>>>i)&15)/15-.5
 for(const j of [-1,1]){
 // Abertura pequena, rente ao plano inferior da asa nasal.
 G.grade(3,det?12:7,(u,v,o)=>{
  const t=u*2-1,x=j*F.ala*(.78+.31*t),y=F.ponta-.0061+.0015*t+(v-.5)*.00295*(1-t*t)
  o[0]=x;o[1]=y;o[2]=F.z(x,y)+.00065
 },(u,v)=>tom(misto(pele,rubor,.21),.25+.48*(u*2-1)**2))
 // Hélice, concha e lóbulo numa única superfície, com borda dobrada.
 const ear=F.larg(0)-.002+.004*varia(6)
 G.grade(det?24:12,det?32:16,(u,v,o)=>{
  // O eixo da concha aponta para fora e um pouco para a frente.
  const a=u*TAU,r=sin(PI*v),k=r*sin(a),l=r*cos(a)
  const b=(.016+.003*varia(2))*l*(1+.25*k)+.004*k
  const sulco=gauss(r,0,.65,0,.127,1),helix=gauss(r,0,.88,0,.106,1)
  const cav=gauss(l,k,-.17,-.04,.37,.43),trago=gauss(l,k,-.55,-.08,.18,.19)
  const dobra=gauss(l-.18*k,k,.24,.06,.14,.54)+.72*gauss(l+.66*k,k,.27,.39,.14,.23)
  const h=.010*cos(PI*v)+(v<.5?.005*helix-.0018*sulco-.006*cav+.0035*dobra+.004*trago:0)
  o[0]=j*(ear+.005+.48*b+.86*h+.002*k)
  o[1]=-.006+(.029+.004*velho+.004*varia(3))*k*F.alto
  o[2]=.002-.86*b+.51*h-.002*k
 },(u,v)=>{
  const r=sin(PI*v),l=r*cos(u*TAU),k=r*sin(u*TAU)
  return tom(misto(pele,rubor,.32),v<.5?.96-.46*gauss(l,k,-.16,-.01,.39,.43)-.18*gauss(r,0,.65,0,.14,1)+.09*gauss(r,0,.89,0,.14,1):.78)
 },null,true)
 // Contorno enrolado da hélice e junção do lóbulo com a mandíbula.
 if(det){
 const arco=[]
 for(let a=-1.19;a<3.41;a+=.2){
 const l=.91*sin(a),k=.91*cos(a),b=(.016+.003*varia(2))*l*(1+.25*k)+.004*k
 arco.push([j*(ear+.012+.48*b+.002*k),-.006+(.029+.004*velho+.004*varia(3))*k*F.alto,.006-.86*b-.002*k])
 }
 G.tubo(arco,v=>{const e=.0008+.0017*sin(PI*v);return [e,e]},22,7,(u,v)=>tom(misto(pele,rubor,.25),.82+.22*sin(v*PI)),null,[1,0,0])
 G.esfera([j*(ear+.005),-.027-.003*velho,.008],[.007,.009+.003*velho,.008],9,12,misto(pele,rubor,.22))
 }
 // Arco da sobrancelha, com ponta fina e início mais cheio.
 const esp=(fem?.0025:.0039)*(1+.43*varia(3))
 G.grade(4,16,(u,v,o)=>{
 const x=mix(F.olho-.019,F.olho+.023,u),y=.0188+(.005+.005*varia(12)+.001*fem)*sin(u*2.98)-u*(.003+.006*varia(7))+.006*varia(15)+j*.0007+(1-2*v)*esp*(.1+.9*sin((u*.84+.155)*PI)**.65)*(1-u*.4)
 o[0]=j*x;o[1]=y;o[2]=F.z(x,y)+.0016+.0008*sin(v*PI)
 },(u,v)=>misto(misto(fio,cor('#35241e'),.32),pele,.09+.2*u+.09*sin(u*38+v*3)))
 }
 // Linhas de expressão assentadas sobre o relevo, com traço afilado nas pontas.
 const traco=(pontos,tinta,w)=>{
 G.grade(3,det?16:9,(u,v,o)=>{
 const x=tabela(pontos,u,1),y=tabela(pontos,u,2)+(v-.5)*w*sin(PI*u)
 o[0]=x;o[1]=y;o[2]=F.z(x,y)+.00125
 },tinta)
 }
 const idade=faixa(27,72,p.idade||35),ruga=tom(misto(pele,rubor,.52),.82-.17*idade)
 for(const j of [-1,1]){
 const fora=.045+varia(4)*.005
 traco([[0,j*.017,-.002],[.45,j*F.olho,-.0055],[1,j*.046,.001]],tom(pele,.83-idade*.18),.0008+.0012*idade)
 if(idade>.1&&!p.barba)traco([[0,j*.014,-.027],[.5,j*.024,-.038],[1,j*.031,-.059]],ruga,.0006+.002*idade)
 if(idade>.35){
 for(let k=0;k<2;k++)traco([[0,j*fora,.004],[1,j*.060,.003-.012*k]],ruga,.002*idade)
 traco([[0,j*.021,-.011],[.6,j*.036,-.015],[1,j*.048,-.008]],ruga,.002*idade)
 }
 if(det&&marca%4===1&&idade<.65)for(let i=0;i<6;i++){
 const x=j*(.026+.019*abs(sin(marca+i))),y=-.012-.014*abs(cos(43*i+j))
 G.esfera([x,y,F.z(x,y)+.0007],[.00086,.00083,.00055],4,5,tom(pele,.56))
 }
 }
 if(idade>.35)for(let i=0;i<2;i++){
 const y=.04+i*.008
 traco([[0,-.036,y],[.42,0,y+.002],[1,.031,y+.001]],ruga,.00175*idade)
 }
 const labio=misto(pele,cor(fem?'#a13b3e':'#934339'),fem?.52:.39)
 const sorriso=(p.sorriso??.0027)+.006*varia(20)-velho*.001
 const abertura=max(0,(sorriso-.008)*1.15),largura=.0265+.008*varia(0)+abertura*.24
 const boca=(u,v,o,j)=>{
 const t=u*2-1,a=abs(t),x=t*largura,b=1-t*t
 const cont=(j>0?.0034+.0019*gauss(a,0,.27,0,.18,1):.0061)*(1+.48*varia(11))
 const dy=-.054+.004*varia(17)+(t*t*.74+abs(t)**1.4*.26)*sorriso+t*.0024*varia(24)+.00036*cos(t*7)-.00042*sin(a*PI)
 const curva=abertura*(1-a**2.4)
 const y=dy+(j?j*(curva*.5+v*b*cont*(1+fem*.22)):(.5-v)*curva)
 o[0]=x;o[1]=y;o[2]=F.z(x,y)+.0018+(j?-.0014*v+.0022*b*sin(v*PI):-.0004)
 }
 if(abertura)G.grade(7,26,(u,v,o)=>boca(u,v,o,0),(u,v)=>abs(u-.5)<.415&&v<.75?tom(cor('#ffe8cc'),.79-.32*(u*2-1)**2):tom(labio,.22))
 for(const j of [-1,1])G.grade(6,det?26:14,(u,v,o)=>boca(u,v,o,j),(u,v)=>misto(tom(labio,v===0?.42:j>0?.78:1.04),pele,v**4))
 if(!semOlhos)olhos(G,p,F,det)
 // Cabelo: camada por cima do crânio, com a linha própria de cada corte.
 const semente=(E.hash(p.seed)%97)*.31,cach=estilo===5||estilo===1||estilo===12
 const espes=[.013,.017,.0075,.01,.009,.026,.013,.011,.012,.015,.013,.012,.016,.011][estilo]+(p.crianca?.002:0),coberto=chapeu&&!fem&&p.cabeca>2
 const linha=t=>{const a=abs(t);let y=tabela(linhaCabelo,a,1);if(estilo===3)y+=.021*gauss(a,0,.69,0,.49,1)+.014;if(a<1.28)y+=(sin(t*3.9+semente)*.0045-.004+varia(6)*.011)*(1-faixa(.85,1.25,a))
 if(fem)y+=a<1.2?.003:.0
 if(cach)y+=.005*cos(t*12+semente)
 if(estilo===0||estilo===6||estilo>=8)y-=.009*gauss(t,0,(marca%2?1:-1)*.32,0,.38,1)
 return y*F.alto}
 const mecha=(t,y,o)=>{
 const fluxo=t+.23*sin(t*2+semente)*y*16+y*(estilo===6?-1.7:1.85)
 const n=.5+.5*sin(fluxo*33+semente+sin(t*6+semente)*2)
 let c=tom(fio,.78+.48*n+.13*cos(12*t-y*32)+.08*sin(55*fluxo))
 c=misto(c,cor('#e1c1a3'),.034*gauss(y,0,.084+.013*cos(t*2),0,.016,1));if(estilo===7&&abs(t)>.9&&abs(t)<1.9)c=misto(c,cor('#c3beb2'),.65);return c}
 const calvo=estilo===4,curto=!fem&&!cach
 // As linhas da grade terminam exatamente na borda do cabelo, por isso o contorno fica limpo.
 G.grade(det?36:15,C,(u,v,o)=>{
 const t=giro(u),a=abs(t),fim=linha(t),alto=calvo?mix(.05,.066,faixa(1,2.6,a))*F.alto:.1187*F.alto,y=mix(alto,calvo&&a<1.05?alto-.004:fim,calvo?v**.8:v**1.35)
 let e=espes*sin(min(1,(1-v)*4.2)*PI/2)*(calvo?sin(min(1,v*5)*PI/2)*faixa(.85,1.25,a):1)
 if(curto)e*=1-.5*faixa(.95,1.45,a)*faixa(.075,.03,y)
 if(cach)e*=1+.3*faixa(.117,.1,y)*sin(t*(estilo===5?13:6)+y*95+semente)*cos(y*(estilo===5?120:60)+t*4)
 if(estilo===0||estilo===6)e*=1+.49*(faixa(-.16,.56,t*(marca%2?1:-1))-.12)*faixa(.04,.09,y)*faixa(.119,.1,y)*(cos(t)>0?1:.4)-.5*gauss(t,y,.42,.09,.09,.05)
 if(!calvo)e*=1+.14*sin(15*t+semente+y*42)+.073*sin(26*t+y*72)
 if(coberto&&y>.04)e*=.4
 casca(t,y,v>.99||calvo&&a<.95?-.005:e,o)
 if(y>.08)o[1]+=e*faixa(.08,.11,y)*(calvo?0:.66)
 if(!calvo&&v<.001){o[0]=0;o[1]=.1187*F.alto+espes*.72+.001;o[2]=-.004}
 },(u,v,o)=>mecha(giro(u),o[1]),null,true)
 // Mechas laterais e franja seguem a curvatura do crânio.
 if(!coberto&&!calvo&&estilo!==3&&estilo!==2&&det){
 const lado=marca%2?1:-1
 for(let k=0;k<(cach?7:4);k++){
 const t0=lado*(cach?-.99+k*.315:-.71+k*.096)
 G.grade(12,7,(u,v,o)=>{
 const a=u*PI,t=t0+lado*(v*(cach?.24:.92+k*.105)+(u-.5)*(cach?.45:.37)*(1-v**3)),y=mix(.104-k*.004,linha(t)-(cach?.007+.005*sin(k*4+semente):.0035),v)-.007*sin(v*PI)
 const d=espes*(.08+sin(a)*1.56)*sin(PI*v)**.74-.0009
 casca(t,y,d,o)
 },(u,v)=>tom(fio,.74+.52*sin(u*PI)+.15*k/5-.14*v))
 }
 }
 // Fios em arcos penteados, finos nas pontas e alinhados com a risca.
 if(det&&!calvo&&!coberto&&!cach&&estilo!==2){
  const lado=marca%2?1:-1
  for(let i=0;i<16;i++){
   const destino=lado*(i/15*2.65-1.325),inicio=destino-.21*lado
   G.grade(13,3,(u,v,o)=>{
    const t=mix(inicio,destino,v)+lado*.09*sin(v*PI)+(u-.5)*.056*sin(PI*v)
    const y=mix(.113,linha(t)+.001,v**1.1)
    let h=espes*sin(min(1,(1-(max(0,.1187*F.alto-y)/max(.001,.1187*F.alto-linha(t)))**(1/1.35))*4.2)*PI/2)
    if(curto)h*=1-.5*faixa(.95,1.45,abs(t))*faixa(.075,.03,y)
    if(estilo===0||estilo===6)h*=1+.49*(faixa(-.16,.56,t*lado)-.12)*faixa(.04,.09,y)*faixa(.119,.1,y)-.5*gauss(t,y,.42,.09,.09,.05)
    h*=1+.14*sin(15*t+semente+y*42)+.073*sin(26*t+y*72)
    h+=.0018*sin(PI*u)*sin(v*PI)-.0008
    casca(t,y,h,o);o[1]+=h*faixa(.08,.11,y)*.66
   },(u,v)=>misto(tom(fio,.81+.52*sin(PI*u)),cor('#d1aa89'),.052*sin(v*PI)))
  }
 }
 // Comprimento: cortina, coque, trança e rabo.
 const cortina={9:[.088,.017,1.02],10:[.23,.014,1.2],12:[.215,.022,1.1]}[estilo]
 // Debaixo do véu o cabelo comprido fica recolhido.
 if(cortina&&!veu){const [L,e,ab]=cortina;G.grade(det?13:9,det?54:24,(u,v,o)=>{const t=PI+(u*2-1)*(PI-ab),y=.035-v*(L+.035),yc=max(y,-.045),w=F.larg(yc)+e+.012*v,n=F.nuca(yc)+e+(L>.1?.02*sin(v*2.2):.004*sin(v*4)),onda=(estilo===12?.006:.0022)*sin(t*(estilo===12?11:19)+v*(estilo===12?9:2)+semente)*v;o[0]=sin(t)*(w+onda);o[1]=y+faixa(.7,1,v)*(.0028*sin(t*9)+.006*cos(t*2));o[2]=cos(t)*(cos(t)>0?.05+e:n+onda)-(L>.1?.012*v:0)},(u,v,o)=>tom(mecha(u*TAU,v*.1),1-.18*v))}
 if(estilo===8&&!veu){G.esfera([0,.028,-.118],[.036,.034,.03],9,14,(u,v)=>tom(fio,.72+.45*(.5+.5*sin(u*40+v*14))));G.torno([0,.028,-.098],[[.02,-.026],[.03,0],[.02,.026]],10,tom(fio,.6))}
 if((estilo===11||estilo===13)&&!veu){const tr=estilo===11,pts=tr?[[0,-.02,-.1],[.01,-.08,-.115],[.015,-.16,-.122],[.01,-.25,-.118]]:[[0,.05,-.098],[0,.045,-.14],[.004,-.03,-.155],[.004,-.13,-.138],[0,-.19,-.13]];G.tubo(pts,v=>{const k=tr?.017*(1-.4*v)*(1+.24*abs(sin(v*24))):mix(.017,.022,sin(v*2.6))*(v>.8?1-(v-.8)*3.6:1);return [k,k*.85]},tr?26:12,10,(u,v)=>tom(fio,.7+.45*(.5+.5*sin(tr?v*48+u*12:u*36))));if(tr)G.esfera([.01,-.262,-.118],[.012,.02,.012],6,8,fio);else G.torno([0,.05,-.112],[[.014,-.012],[.02,0],[.014,.012]],10,cor('#5d2d33'))}
 // Barba e bigode.
 if(p.barba===3||p.barba===4){
  const cheia=p.barba===3
  G.grade(det?24:14,det?48:26,(u,v,o)=>{
   const t=(u*2-1)*(cheia?1.46:.64),a=abs(t)
   const topo=cheia?-.065+.04*faixa(.22,.72,a)+.032*faixa(.92,1.46,a):-.066+.011*faixa(.2,.62,a)
   const y=mix(topo,-.102+.014*faixa(.48,1.4,a),v)
   const e=(cheia?.011:.007)*faixa(.01,.32,v)*faixa(1,.83,abs(2*u-1))*(1+.08*sin(t*31+v*4))
   casca(t,y,e-.00055,o)
   o[1]-=faixa(.55,1,v)*((cheia?.024:.019)+.002*sin(t*24))*(1-.55*a)
   o[2]-=.039*faixa(.85,1,v);o[1]+=.014*faixa(.89,1,v)
  },(u,v)=>tom(fio,.64+.14*cos(u*56+v*3)+.23*sin(u*124-v*2)**2+.22*sin(PI*v)))
 }
 if([1,3,4,5].includes(p.barba)){const f=p.barba===5?.5:1;for(const j of [-1,1])G.grade(4,8,(u,v,o)=>{const x=u*(.03-.004*f),y=-.0435-u*u*.011+(1-2*v)*.0058*f*(1-u*.72);o[0]=j*x;o[1]=y;o[2]=F.z(x,y)+.0026+.0032*f*sin(v*PI)},(u,v)=>tom(fio,.75+.35*sin(u*20+v*5)**2))}
 if(p.oculos){const r=[0,.0175,.0185,.0165][p.oculos],m=cor(p.oculos===2?'#33292a':'#7b6442');for(const j of [-1,1]){G.grade(5,16,(u,v,o)=>{const t=u*TAU,a=v*TAU,q=p.oculos===2?1/max(abs(cos(t)),abs(sin(t))*1.35)**.75:1,R=r*q+.0011*cos(a);o[0]=j*.0325+R*cos(t);o[1]=.006+R*sin(t)*(p.oculos===3&&sin(t)>0?.35:1);o[2]=.101+.0011*sin(a)-abs(o[0])*.128},m,null,true);G.tubo([[j*.05,.011,.095],[j*(F.larg(.01)+.004),.012,.03],[j*(F.larg(.01)+.003),.008,-.012]],()=>[.0013,.0013],5,4,m)}G.tubo([[-.0145,.01,.099],[0,.0135,.102],[.0145,.01,.099]],()=>[.0013,.0013],5,4,m)}
 if(coberto){
 chapeu3(G,p,F)
 }
 return G
}
function olhos(G,p,F,det=1){
 const iris=cor(db.olhos[p.olhos]),br=cor('#fffbf5'),preto=cor('#1d1414'),pele=cor(db.pele[p.pele]),fem=p.mulher,cil=misto(cor('#291c19'),pele,fem?.03:.105)
 const seed=E.hash(p.seed),tipo=k=>((seed>>>k)&31)/31-.5
 const L=.015+.0027*tipo(11)+(p.crianca?.0007:0)
 const A=max(.0045,.0062-(p.sorriso||0)*.065+.00155*tipo(17)+(fem?.0003:0)-F.velho*.0008)
 const rio=.00685+.0008*tipo(5)+(p.crianca?.00065:0)
 for(const j of [-1,1]){
  const X=j*F.olho,Y=.004+.002*tipo(16)+j*.00025
  const canto=t=>.0011*t+.0018*tipo(7)*t
  const borda=(t,k)=>k*A*(k>0?1.02:.74)*max(0,1-t*t)**(k>0?.79:.96)*(1-(k>0?.14:-.12)*t)
  const olho=(t,y,d,o)=>{
   const x=X+j*t*L,yy=Y+y+canto(t)
   o[0]=x;o[1]=yy;o[2]=F.z(x,yy)+.001+.0033*(1-t*t)-.00056*(y/A)**2+d
  }
  const n=det?22:12
  G.grade(7,n,(u,v,o)=>{const t=u*2-1;olho(t,mix(borda(t,1),borda(t,-1),v),0,o)},
   (u,v)=>misto(tom(br,.85-.16*(2*u-1)**2-.23*(1-v)**3),pele,.48*faixa(.18,0,u)))
  // A íris fica parcialmente escondida pelas pálpebras, inclusive ao sorrir.
  const pupila=(x,y,d,o)=>{
   const t=max(-.96,min(.96,j*(x+(p.olhar||0))/L))
   olho(t,max(borda(t,-1),min(borda(t,1),y+.00108-canto(t))),d,o)
  }
  G.grade(8,n,(u,v,o)=>pupila(rio*v*sin(u*TAU),rio*v*cos(u*TAU),.00052,o),
   (u,v)=>v<.56?preto:v>.91?tom(cil,.7):tom(iris,(1.04-.39*cos(u*TAU))*(.95+.11*sin(u*86))),null,true)
  for(const k of [1,-1]){
   const margem=(u,v,o,d=0)=>{
    const t=2*u-1,b=max(0,1-t*t)**.54,y=borda(t,k),h=b*(k>0?.0052:.0036)
    olho(t,y,0,o)
    const zz=o[2];o[1]+=v*k*h
    o[2]=mix(zz+.00094,F.z(o[0],o[1])+.00025,v)+.00075*b*sin(PI*v)+d
   }
   G.grade(6,n,margem,(u,v)=>v<.23&&k>0?misto(cil,pele,.18+.34*faixa(.38,0,u)):tom(pele,k<0?.8+.2*v:.75+.23*sin(PI*v)))
   if(k>0)G.grade(3,n,(u,v,o)=>margem(u,.83+v*.15,o,.00018),tom(pele,.71-F.velho*.12))
  }
  if(det)G.grade(3,10,(u,v,o)=>pupila(-.00195+.00124*v*sin(u*TAU),.0019+.001*v*cos(u*TAU),.00102,o),br,null,true)
 }
}

/* Esqueleto */
const COXA=.43,CANELA=.42,BRACO=.285,ANTE=.262
function dobra(a,b,l1,l2,polo){
 let d=sub(b,a),n=hypot(...d);const m=(l1+l2)*.998;if(n>m){b=add(a,d,m/n);d=sub(b,a);n=m}n=max(n,abs(l1-l2)+.02)
 const u=norma(d);let q=add(polo,u,-dot(polo,u));q=norma(q);const x=(l1*l1-l2*l2+n*n)/(2*n),h=sqrt(max(0,l1*l1-x*x))
 return [add(add(a,u,x),q,h),b]
}
const giraX=(v,a)=>{const c=cos(a),s=sin(a);return [v[0],v[1]*c-v[2]*s,v[1]*s+v[2]*c]},giraY=(v,a)=>{const c=cos(a),s=sin(a);return [v[0]*c+v[2]*s,v[1],v[2]*c-v[0]*s]}
function esqueleto(p,o){
 const J={},w=o.walk||0,f=o.phase||0,k=unit(o.kn||0),s=unit(o.sit||0)*(1-k),t=o.time||0,A=.31*w,a=suave(k/.62),b=suave((k-.62)/.38),q=o.quadril??0
 const resp=sin(t*1.7)*.004,peso=(1-w)*(1-k)*(1-s)*q
 J.bacia=[.016*w*sin(f)+peso*.022,mix(mix(.915+.016*w*(cos(2*f)-.6),.535,a),.7,s),mix(0,-.02,s)+.012*a*(1-b)]
 // De joelhos no chão e inclinado para alcançar o piso, como quem esfrega.
 if(o.agacha){J.bacia[1]=mix(J.bacia[1],.43,o.agacha*k);J.bacia[2]-=.1*o.agacha*k}
 const lean=(o.bow||0)*.95+.05*w+(o.lean||0),yaw=.11*w*cos(f);J.lean=lean;J.giro=-yaw*1.15+(o.torce||0)
 const T0=J.bacia,tr=(x,y,z)=>{const u=unit(y/.5),v=giraY(giraX([x,y,z],lean*(.35+.65*u)),J.giro*u);return [T0[0]+v[0]-peso*.012*u,T0[1]+v[1],T0[2]+v[2]]}
 J.no=tr;J.cintura=tr(0,.14,0);J.peito=tr(0,.4,0);J.ombroY=.482+resp
 const largo=[.162,.172,.184,.191][p.porte??1]*(p.mulher?.88:1)
 J.pescoco=tr(0,.565+resp,-.012);J.nuca=tr(0,.612+resp,.002)
 J.perna={}
 for(const j of [-1,1]){
 const c=((f+(j>0?0:PI))/TAU%1+1)%1,no=c<.6,z=no?mix(1,-1,c/.6):mix(-1,1,suave((c-.6)/.4)),alto=no?0:sin((c-.6)/.4*PI)
 const hip=add(T0,giraY([j*.088,-.015,0],yaw))
 let pe=[j*mix(.085,.05,w*.8)+(1-w)*j*.012,.075+.1*w*alto+.03*w*(no?faixa(.42,.6,c):1-unit((c-.6)/.18)),A*z-.02+peso*(j*q<0?.05:0)],ponta=no?.4*w*faixa(.4,.6,c)*1.3:-.28*w*faixa(.8,1,c)+.5*w*(1-unit((c-.6)/.2))
 if(k){const tras=[j*.09,.07,-.43];if(j<0)pe=lerp(pe,tras,a);else{const fr=[j*.11,.075,.33];pe=b?lerp(fr,tras,b):lerp(pe,fr,a);if(b>0&&b<1)pe[1]+=.1*sin(b*PI)}ponta=mix(ponta,1.25,j<0?a:b)}
 if(s){pe=lerp(pe,[j*.105,.075,.42],s);ponta*=1-s}
 const [joelho,torn]=dobra(hip,pe,COXA,CANELA,[j*.08+j*s*.1,0,1]);J.perna[j]={hip,joelho,pe:torn,ponta}
 }
 J.braco={}
 for(const j of [-1,1]){
 const om=tr(j*largo,J.ombroY,-.012),h=o.maosEm?.[j],bal=-j*cos(f)
 let m=h?[...h]:tr(j*(largo+.055),-.055+.012*w*abs(bal),.035+.02*(1-w))
 if(!h){m[2]+=.2*w*bal;m[1]+=.05*w*max(0,bal);m[0]-=j*.03*w*max(0,bal)}
 const sobe=unit((m[1]-om[1]+.1)/.3),fr=unit((m[2]-om[2])/.25),[cot,pulso]=dobra(om,m,BRACO,ANTE,[j*(.35+.45*fr+.4*sobe),-.75+.2*sobe,-.62+(o.cotovelo||0)])
 J.braco[j]={om,cot,pulso}
 }
 J.cabeca=add(J.nuca,giraX([0,.105,.022],lean*.6+(o.baixa||0)*.5));J.largo=largo;return J
}

/* Roupas */
// O pano cai do que está acima dele: cada altura contém as pernas e os braços que o sustentam.
function envolve(pts,base,y,ce){
 let x0=-base[0]+ce[0],x1=base[0]+ce[0],z0=-base[1]+ce[2],z1=base[1]+ce[2]
 for(const [x,h,z,r] of pts){const w=faixa(y-.1,y+.03,h);if(!w)continue;x0=mix(x0,min(x0,x-r),w);x1=mix(x1,max(x1,x+r),w);z0=mix(z0,min(z0,z-r),w);z1=mix(z1,max(z1,z+r),w)}
 return [(x0+x1)/2,(x1-x0)/2,(z0+z1)/2,(z1-z0)/2]
}
const amostra=(a,b,r0,r1,n,o=[])=>{for(let i=0;i<=n;i++){const u=i/n,v=lerp(a,b,u);v.push(mix(r0,r1,u));o.push(v)}return o}
function pernasPano(J,r=.07){const o=[];for(const j of [-1,1]){const q=J.perna[j];amostra(q.hip,q.joelho,r+.02,r,5,o);amostra(q.joelho,q.pe,r,r-.012,5,o);o.push([q.pe[0],q.pe[1],q.pe[2]+.05,.055]);if(q.ponta>.8)o.push([q.pe[0],q.pe[1]+.02,q.pe[2]-.04,.06])}return o}
const medidas={
 homem:[[-.08,.163,.122],[0,.162,.122],[.13,.146,.108],[.27,.163,.116],[.4,.18,.122],[.475,.176,.108],[.52,.14,.088],[.55,.088,.069],[.58,.061,.06]],
 mulher:[[-.08,.172,.128],[0,.17,.127],[.15,.124,.094],[.27,.142,.107],[.385,.155,.118],[.465,.151,.097],[.51,.122,.078],[.545,.076,.062],[.575,.053,.053]]}
const corpoDe=p=>{const t=medidas[p.mulher?'mulher':'homem'],l=[.93,1,1.1,1.09][p.porte??1],q=[.92,1,1.2,1.04][p.porte??1];return y=>[tabela(t,y,1)*(y>.5?mix(l,1,unit((y-.5)/.07)):l),tabela(t,y,2)*(y>.45?mix(q,1,unit((y-.45)/.1)):q)]}
// Tronco vestido, do quadril (de) até o pescoço (ate), em alturas medidas da bacia.
function tronco(G,p,J,de,ate,folga,R,C,c,uv,o={}){
 const M=corpoDe(p),busto=p.mulher&&!p.crianca?.022:0
 return G.grade(R,C,(u,v,q)=>{
 const y=mix(ate,de,v),[a,b]=M(y),t=u*TAU-PI,ct=cos(t),st=sin(t),f=folga*(y>.5?mix(1,.35,unit((y-.5)/.07)):1)+(o.barra?o.barra*unit((.05-y)/.2):0),e=abs(st)**.86*Math.sign(st)
 const pr=(o.dobra||.004)*(sin(3*t+y*21)*faixa(.3,.12,abs(y-.14))+.6*cos(7*t+y*8)*faixa(.35,-.05,y))
 const v3=J.no(e*(a+f+pr),y,ct*(b+f+pr)+(ct>0?busto*gauss(st*a,y,.07*Math.sign(st||1),.36,.05,.05)+.008*gauss(y,0,.36,0,.1,1):-.008*gauss(y,0,.4,0,.12,1)));q[0]=v3[0];q[1]=v3[1];q[2]=v3[2]
 },c,uv,true)
}
// Saia, batina ou alva. Os topos seguem o tronco e a barra segue as pernas.
function saia(G,p,J,topo,barra,o,R,C,c,uv){
 const M=corpoDe(p),pts=o.pts||pernasPano(J,o.perna),a0=J.no(0,topo,0),fase=o.semente||0,vento=o.vento||[0,0],n=o.pregas||9
 const m0=M(topo),aneis=[],passo=o.passo||.9
 // O que fica escondido por baixo de outra peça não é desenhado: a saia começa logo acima da barra da peça de cima.
 const v0=o.corta?unit((a0[1]-o.corta)/(a0[1]-barra))**(1/passo):0
 if(uv&&v0)uv=[uv[0],uv[1]+uv[3]*v0*(uv[5]||1),uv[2],uv[3]*(1-v0),uv[4],uv[5]]
 const anel=vv=>{const y=mix(a0[1],barra,vv),v=vv**(1/passo),ab=o.aba*vv;return envolve(pts,[m0[0]+o.folga+ab,m0[1]+o.folga+ab],y,[mix(a0[0],J.bacia[0],unit(v*4)),0,mix(a0[2],J.bacia[2],unit(v*4))])}
 if(o.guarda){const n=26,t=[];for(let i=0;i<n;i++){const vv=i/(n-1),h=anel(vv),k=1.015+(o.amp||.05)*faixa(.04,.75,vv);t.push([h[0]+vento[0]*vv*vv,h[1]*k,h[2]+vento[1]*vv*vv,h[3]*k])}
 J.pano=y=>{const u=unit((a0[1]-y)/(a0[1]-barra))*(n-1),i=min(n-2,Math.floor(u)),f=u-i;return [0,1,2,3].map(k=>mix(t[i][k],t[i+1][k],f))};J.panoTopo=a0[1]}
 for(let i=0;i<R;i++){const v=mix(v0,1,i/(R-1)),vv=v**passo,y=mix(a0[1],barra,vv),ab=o.aba*vv,h=envolve(pts,[m0[0]+o.folga+ab,m0[1]+o.folga+ab],y,[mix(a0[0],J.bacia[0],unit(v*4)),0,mix(a0[2],J.bacia[2],unit(v*4))]);aneis.push([y,h,vv])}
 return G.grade(R,C,(u,v,q)=>{
 const [y,h,vv]=aneis[Math.round(v*(R-1))],t=u*TAU-PI;v=mix(v0,1,v);const am=(o.amp||.05)*faixa(.04,.75,vv),pr=1+am*(.62*cos(n*t+fase)+.38*cos((n+5)*t+1.7*fase+vv*2)),qd=o.quad?1-.55*o.quad*faixa(.05,.3,vv):1,e=v<.12?abs(sin(t))**.88*Math.sign(sin(t)):qd<1?abs(sin(t))**qd*Math.sign(sin(t)):sin(t),c=qd<1?abs(cos(t))**qd*Math.sign(cos(t)):cos(t)
 q[0]=h[0]+e*h[1]*pr+vento[0]*vv*vv;q[1]=y+(o.ondaBarra||0)*cos(3*t+fase)*(v>.95?1:0);q[2]=h[2]+c*h[3]*pr+vento[1]*vv*vv
 },c,uv,true)
}
function manga(G,J,j,r0,r1,ate,C,R,c,uv,o={}){
 if(o.de){const b=J.braco[j],m=lerp(b.cot,b.pulso,o.de);return G.tubo([m,lerp(m,b.pulso,.5),b.pulso],v=>{const q=mix(mix(r0,r1,(1+o.de)/2),r1,v);return [q,q]},max(4,C>>1),R,c,uv&&[uv[0],uv[1]+uv[3]*(1+o.de)/2,uv[2],uv[3]*(1-o.de)/2],[1,0,0],o.dobra??.045)}
 const b=J.braco[j],fim=ate<1?(ate<.52?lerp(b.om,b.cot,ate/.52):lerp(b.cot,b.pulso,(ate-.52)/.48)):b.pulso,cai0=.03*unit(1-(b.cot[1]-b.om[1]+.16)/.2)+.004,pts=ate<=.52?[add(b.om,[-j*.06,.004,0]),add(b.om,[-j*.004,-cai0,0]),fim]:[add(b.om,[-j*.06,.004,0]),add(b.om,[-j*.004,-cai0,0]),lerp(b.om,b.cot,.55),lerp(lerp(b.om,b.cot,.93),lerp(b.cot,b.pulso,.07),.5),lerp(b.cot,b.pulso,.38),fim]
 return G.tubo(pts,v=>{const q=mix(r0,r1,v)*(1+(o.bojo||0)*sin(v*PI))*(v<.02?.62:v<.16?.62+.38*sin((v-.02)/.14*PI/2):1),cai=o.sino?1+o.sino*faixa(.55,1,v):1;return [q*cai*(o.chata||1),q*cai]},R,C,c,uv,[1,0,0],o.dobra??.045)
}
const M4=()=>new T.Matrix4(),vX=()=>new T.Vector3()
const bx=vX(),by=vX(),bz=vX(),mao4=M4()
// Mão esculpida. ponta: direção dos dedos; palma: para onde a palma olha. A posição sai da mistura das
// cinco formas gravadas em mao30.js. pinca: polegar e indicador unidos, como o padre faz depois de consagrar.
const PINCA=MAO30.pinca,maos30={}
Malha.pecas={}
function mao30(q){
 return maos30[q]??=(()=>{const a=MAO30.n[q],s=atob(a.b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i)
 const n=a.v*3;let o=0;const P=[],N=[],S=[];for(let k=0;k<5;k++){P.push(new Int16Array(u.buffer,o,n));o+=n*2}
 const idx=new Uint16Array(u.buffer,o,a.t*3);o+=a.t*6;for(let k=0;k<5;k++){N.push(new Int8Array(u.buffer,o,n));o+=n}for(let k=0;k<2;k++){S.push(new Uint8Array(u.buffer,o,a.v));o+=a.v}
 // A mão direita é o espelho da esquerda, com os triângulos virados.
 const vira=[...idx];for(let i=0;i<vira.length;i+=3)[vira[i],vira[i+1]]=[vira[i+1],vira[i]];Malha.pecas[q+1]=[...idx];Malha.pecas[q+-1]=vira
 return {n:a.v,P,N,S}})()
}
function mao(G,j,pulso,ponta,palma,pele,curva=.35,pinca=0,k=1){
 const M=mao30(G.leve?'baixa':'alta'),e=[0,.33,.66,1],c=unit(curva);let i=0;while(i<2&&c>e[i+1])i++
 const t=(c-e[i])/(e[i+1]-e[i]),z=unit(pinca),wa=(1-t)*(1-z),wb=t*(1-z),A=M.P[i],B=M.P[i+1],C=M.P[4],a=M.N[i],b=M.N[i+1],d=M.N[4],f=.25/32767*k,l=j<0?-1:1
 by.set(...norma(ponta));bz.set(...palma).addScaledVector(by,-bz.dot(by));bz.normalize();bx.crossVectors(by,bz)
 mao4.makeBasis(bx,by,bz).setPosition(...pulso);const E=(G.m?M4().multiplyMatrices(G.m,mao4):mao4).elements,esc=[pele[0]*.5,pele[1]*.36,pele[2]*.33],s0=M.S[0],s1=M.S[1]
 G.peca((G.leve?'baixa':'alta')+l,M.n,(s,P,N,K)=>{
 for(let q=0,o=s*3;q<M.n*3;q+=3,o+=3){
 let x=(A[q]*wa+B[q]*wb+C[q]*z)*f*l,y=(A[q+1]*wa+B[q+1]*wb+C[q+1]*z)*f,w=(A[q+2]*wa+B[q+2]*wb+C[q+2]*z)*f
 P[o]=E[0]*x+E[4]*y+E[8]*w+E[12];P[o+1]=E[1]*x+E[5]*y+E[9]*w+E[13];P[o+2]=E[2]*x+E[6]*y+E[10]*w+E[14]
 x=(a[q]*wa+b[q]*wb+d[q]*z)*l;y=a[q+1]*wa+b[q+1]*wb+d[q+1]*z;w=a[q+2]*wa+b[q+2]*wb+d[q+2]*z;const h=hypot(x,y,w)||1;x/=h;y/=h;w/=h
 N[o]=E[0]*x+E[4]*y+E[8]*w;N[o+1]=E[1]*x+E[5]*y+E[9]*w;N[o+2]=E[2]*x+E[6]*y+E[10]*w
 const u=min(1,mix(s0[q/3],s1[q/3],c*(1-z))/215);for(let r=0;r<3;r++)K[o+r]=mix(esc[r],pele[r],u)
 }})
}
function sapato(G,q,k,salto){
 const old=G.m,m=M4().makeRotationX(q.ponta).setPosition(...q.pe);G.m=old?M4().multiplyMatrices(old,m):m
 G.grade(8,12,(u,v,o)=>{const s=[[-.062,.006,.0],[-.058,.03,.034],[-.03,.035,.05],[.01,.037,.046],[.055,.043,.03],[.105,.043,.02],[.145,.031,.012],[.158,.004,.0]][Math.round(v*7)],t=u*TAU,c=cos(t);o[0]=sin(t)*s[1];o[1]=-.052+(c>0?c*s[2]:c*.022);o[2]=s[0]},(u,v)=>{const c=cos(u*TAU);return c<-.3?tom(k,.45):k},null,true)
 G.m=old
}

/* Tecidos pintados: um quadro de 256 por pessoa, com tronco, mangas e parte de baixo. */
const REG={tronco:[0,1,1,-.5],manga:[0,.5,.5,-.5],baixo:[.5,.5,.43,-.5]},telas=new Map()
function guarda(k,faz,lim=170){let v=telas.get(k);if(v){telas.delete(k);telas.set(k,v);return v}v=faz();telas.set(k,v);if(telas.size>lim){const [a,b]=telas.entries().next().value;telas.delete(a);b.dispose?.()}return v}
function textura(w,h,pinta){const c=document.createElement('canvas');c.width=w;c.height=h;pinta(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
const rgb=(h,k)=>'#'+new T.Color(h).multiplyScalar(1).getHexString().replace(/../g,x=>max(0,min(255,Math.round(parseInt(x,16)*k))).toString(16).padStart(2,'0'))
function trama(g,x,y,w,h,c,q=.05){g.fillStyle=c;g.fillRect(x,y,w,h);for(let i=0;i<w*h/22;i++){g.fillStyle=i%2?'rgba(255,255,255,'+q+')':'rgba(20,10,10,'+q+')';g.fillRect(x+(i*37.7)%w,y+(i*13.31+i*i*.017)%h,1.5,1)}}
function estampa(g,x,y,w,h,tipo,c){
 trama(g,x,y,w,h,c)
 if(tipo===5){for(let i=0;i<w;i+=16){g.fillStyle=rgb(c,.62)+'aa';g.fillRect(x+i,y,7,h);g.fillStyle='#f4ead366';g.fillRect(x+i+10,y,1.6,h)}for(let i=0;i<h;i+=16){g.fillStyle=rgb(c,.62)+'88';g.fillRect(x,y+i,w,7);g.fillStyle='#f4ead355';g.fillRect(x,y+i+10,w,1.6)}}
 if(tipo===10)for(let i=0;i<w;i+=8){g.fillStyle='#fffaf0b0';g.fillRect(x+i,y,2.6,h)}
 if(tipo===11)for(let i=0;i<w*h/110;i++){const X=x+(i*47.3)%w,Y=y+(i*29.9)%h;g.fillStyle=rgb(c,.6);g.fillRect(X+2,Y+1,2.5,1.5);for(let k=0;k<4;k++){g.fillStyle=i%3?'#f6e6cf':'#e9b3a0';g.beginPath();g.arc(X+1.5*cos(k*1.57),Y+1.5*sin(k*1.57),1.25,0,7);g.fill()}}
 if(tipo===3)for(let i=0;i<w;i+=4){g.fillStyle='rgba(20,10,10,.12)';g.fillRect(x+i,y,1.3,h)}
}
function tecidoCivil(p){
 return guarda(['c',p.confraria,p.traje,p.tecido,p.base,p.gola,p.mulher,p.pele].join(),()=>textura(256,256,g=>{
 const c=p.confraria==='filhas'?'#fffcf3':p.confraria==='mariana'?'#222b39':db.tecido[p.tecido],b=p.confraria==='mariana'?c:db.base[p.base],t=p.traje,cx=128,branco='#f3ecdc',pele=db.pele[p.pele]
 estampa(g,0,0,256,128,t===4?0:t,t===4?c:c)
 // Frente: aberturas, lapelas, botões e gola. A altura 0 é o pescoço e 128 é o quadril.
 const tri=(cor,y0,w0,y1)=>{g.fillStyle=cor;g.beginPath();g.moveTo(cx-w0,y0);g.lineTo(cx+w0,y0);g.lineTo(cx,y1);g.fill()},gravata=k=>{g.fillStyle=k;g.beginPath();g.moveTo(cx-3,17);g.lineTo(cx+3,17);g.lineTo(cx+5.5,78);g.lineTo(cx,86);g.lineTo(cx-5.5,78);g.fill();g.fillRect(cx-4,13,8,6)}
 const aberto=[2,4,8,9,3].includes(t),fundo=t===2||t===9?84:t===4?52:t===3?62:46
 if(aberto){
 tri(branco,0,t===4?17:20,fundo);if(!p.mulher&&(p.gola===1||t===2)&&t!==8)gravata(p.confraria==='mariana'?'#293754':db.tecido[(p.tecido+5)%16])
 g.strokeStyle=rgb(c,.6);g.lineWidth=1.4;g.beginPath();g.moveTo(cx,fundo);g.lineTo(cx,128);g.stroke()
 if(t===2||t===9)for(const j of [-1,1]){g.fillStyle=rgb(c,.84);g.beginPath();g.moveTo(cx+j*20,0);g.lineTo(cx+j*30,20);g.lineTo(cx+j*24,26);g.lineTo(cx+j*27,30);g.lineTo(cx,fundo);g.fill();g.strokeStyle=rgb(c,.55);g.lineWidth=1;g.stroke();g.fillStyle=rgb(c,.7);g.fillRect(cx+j*38-9,98,18,3)}
 if(t===8){g.fillStyle='#c9b98a';g.fillRect(cx-1,fundo,2,82);for(const j of [-1,1]){g.fillStyle=rgb(c,.72);g.fillRect(cx+j*34-8,72,16,2.5)}g.fillStyle=rgb(c,.7);g.fillRect(0,117,256,11)}
 for(let y=fundo+6;y<122;y+=t===2||t===9?17:13)if(t!==8){g.fillStyle=t===4?'#e3c27c':rgb(c,.45);g.beginPath();g.arc(cx+2.5,y,1.9,0,7);g.fill()}
 }else{
 const gola=t===7||t===11;if(t===1||gola||t===6)tri(gola||t===6?pele:rgb(c,.5),0,gola?15:7,gola?21:22)
 if(!gola&&t!==6){g.fillStyle='rgba(20,10,10,.2)';g.fillRect(cx-4.5,0,1,t===1?24:128);g.fillRect(cx+4,0,1,t===1?24:128);for(let y=8;y<(t===1?24:124);y+=14){g.fillStyle='#fbf4e4';g.beginPath();g.arc(cx,y,1.5,0,7);g.fill()}}
 if(!p.mulher&&p.gola===1&&t!==1)gravata(p.confraria==='mariana'?'#293754':db.tecido[(p.tecido+5)%16])
 if(p.mulher&&p.gola===4&&gola)for(let i=-6;i<=6;i++){g.fillStyle='#f5efe0';g.beginPath();g.arc(cx+i*2.7,19-i*i*.42,1.4,0,7);g.fill()}
 if(p.gola===3){g.strokeStyle='#c9a24e';g.lineWidth=1;g.beginPath();g.moveTo(cx-13,0);g.lineTo(cx,30);g.lineTo(cx+13,0);g.stroke();g.fillStyle='#d9ae52';g.fillRect(cx-.9,29,2,8);g.fillRect(cx-2.7,31,5.6,1.8)}
 if(gola){g.fillStyle=p.confraria==='filhas'?'#76a8d7':rgb(c,.62);g.fillRect(0,74,256,7)}
 if(t===0||t===5||t===10){g.fillStyle='#3c2a22';g.fillRect(0,121,256,7);g.fillStyle='#cfa85a';g.fillRect(cx-5,121,10,7)}
 }
 estampa(g,0,128,128,128,t,t===4?branco:c)
 if(![1,6,7,10,11].includes(t)){g.fillStyle='rgba(15,8,8,.22)';g.fillRect(0,246,128,2)}else{g.fillStyle='rgba(15,8,8,.2)';g.fillRect(0,250,128,2)}
 const vest=t===7||t===11;estampa(g,128,128,112,128,vest?t:0,vest?c:b);if(!vest&&!p.mulher)for(const x of [184])g.fillStyle='rgba(255,255,255,.07)',g.fillRect(x,128,1.6,128);if(p.mulher){g.fillStyle='rgba(15,8,8,.2)';g.fillRect(128,249,112,2)}
 g.fillStyle='#fff';g.fillRect(240,128,16,128)
 }))
}
// Batina à esquerda e linho com renda à direita.
const tecidoClero=()=>guarda('clero',()=>textura(512,512,g=>{
 trama(g,0,0,256,512,'#34343f',.035);g.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<14;i++)g.fillRect(i*18.3+4,60,2,452)
 g.fillStyle='rgba(8,8,14,.6)';g.fillRect(127,0,1.6,512);for(let y=5;y<505;y+=9.5){g.fillStyle='#14141a';g.beginPath();g.arc(131,y,2.2,0,7);g.fill();g.fillStyle='rgba(255,255,255,.32)';g.fillRect(130,y-1.4,1.4,1)}
 trama(g,256,0,240,512,'#f7f2e6',.03);g.fillStyle='rgba(120,100,80,.09)';for(let i=0;i<13;i++)g.fillRect(256+i*19+6,0,5,400)
 // Renda: malha, flores e bico na barra.
 g.save();g.beginPath();g.rect(256,384,240,128);g.clip()
 g.fillStyle='#cfc4b0';g.fillRect(256,384,240,128);g.strokeStyle='#fffdf6';g.lineWidth=1.5
 for(let i=0;i<40;i++){g.beginPath();g.moveTo(256+i*12-130,384);g.lineTo(256+i*12,512);g.moveTo(256+i*12,384);g.lineTo(256+i*12-130,512);g.stroke()}
 g.restore()
 g.fillStyle='#fffdf6';for(let x=0;x<240;x+=30)for(const [y,r] of [[414,8],[446,10],[478,8]]){for(let k=0;k<6;k++){g.beginPath();g.ellipse(256+x+15+r*.75*cos(k*1.047),y+r*.75*sin(k*1.047),r*.5,r*.3,k*1.047,0,7);g.fill()}}
 g.fillRect(256,380,240,6);g.fillRect(256,494,240,4);for(let x=0;x<240;x+=12){g.beginPath();g.arc(262+x,500,6,0,3.15);g.fill()}
 g.fillStyle='#fff';g.fillRect(496,0,16,512)
}))
const CLERO={batina:[0,1,.5,-1],linho:[.5,1,.47,-1]}

// Paramentos: a pintura plana de cada casula, frente e costas, envolve a peça.
function tecidoSacro(o,peca){
 const m=o.modelo||0,q=o.cor??1
 return guarda(['s',peca,m,q].join(),()=>textura(1024,1024,g=>{
 const K=E.kit(g),c=db.cor[q]
 g.fillStyle=c.tecido;g.fillRect(0,0,1024,880)
 for(const lado of [0,1]){g.save();g.beginPath();g.rect(lado*512,0,512,880);g.clip();K.at(lado*512+256,62,()=>{const d={...o,tela:true,back:!!lado,angle:0,sub:peca==='tunicela'};peca==='casula'?E.casula(K,d):E.dalmatica(K,d)},0,4);g.restore()}
 // Faixa para estola, manípulo e véu umeral.
 g.fillStyle=c.tecido;g.fillRect(0,880,960,144);g.fillStyle=c.galão;for(const y of [886,1008])g.fillRect(0,y,960,7);for(let x=20;x<960;x+=48){g.save();g.translate(x,952);g.rotate(.785);g.strokeStyle=c.galão;g.globalAlpha=.55;g.lineWidth=3;g.strokeRect(-9,-9,18,18);g.restore()}
 for(const x of [64,890]){g.fillStyle=c.galão;g.fillRect(x-5,920,10,64);g.fillRect(x-26,942,52,10)}g.fillStyle='#fff';g.fillRect(960,880,64,144)
 }),14)
}

/* Materiais */
const matPele=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
// Renda de um pano inteiro: malha fina, ramos junto à barra e bico recortado nas bordas.
const matRenda=(preto=false)=>guarda('renda'+preto,()=>{const n=512,t=textura(n,n,g=>{
 const [fundo,furo,fio]=preto?['#8d8a92','#4d4a55','#ffffff']:['#f1eee7','#cfc9be','#ffffff'],b=16
 g.clearRect(0,0,n,n);g.fillStyle=fundo;g.fillRect(b*.6,0,n-b*1.2,n-b*.6)
 for(let i=b/2;i<n;i+=b){g.beginPath();g.arc(b*.62,i,b*.56,0,7);g.arc(n-b*.62,i,b*.56,0,7);g.fill();g.beginPath();g.arc(i,n-b*.62,b*.56,0,7);g.fill()}
 g.fillStyle=furo;for(let y=6;y<n-30;y+=9)for(let x=24+(y/9%2)*4.5;x<n-22;x+=9){g.beginPath();g.arc(x,y,2.1,0,7);g.fill()}
 const flor=(x,y,r)=>{g.fillStyle=fio;for(let k=0;k<6;k++){g.beginPath();g.ellipse(x+r*.62*cos(k*1.047),y+r*.62*sin(k*1.047),r*.46,r*.26,k*1.047,0,7);g.fill()}g.fillStyle=furo;g.beginPath();g.arc(x,y,r*.16,0,7);g.fill()}
 g.strokeStyle=fio;g.lineWidth=3;for(const m of [26]){g.beginPath();g.moveTo(m,0);g.lineTo(m,n-m);g.lineTo(n-m,n-m);g.lineTo(n-m,0);g.stroke()}
 g.lineWidth=2.4;for(let i=0;i<8;i++){const x=58+i*57;flor(x,n-62,23);g.beginPath();g.moveTo(x-28,n-98);g.quadraticCurveTo(x,n-124,x+28,n-98);g.stroke();flor(x+28,n-112,10)}
 for(let i=0;i<7;i++)for(const x of [56,n-56]){flor(x,34+i*58,17)}
 for(let i=0;i<5;i++)for(let j=0;j<5;j++)flor(120+j*68+(i%2)*32,60+i*68,11)
 });return new T.MeshLambertMaterial({map:t,vertexColors:true,side:T.DoubleSide,alphaTest:.5})})
// Sombra no chão com o contorno da própria figura.
const matSombra=new T.MeshBasicMaterial({color:0x1d1710,transparent:true,opacity:.23,depthWrite:false,side:T.DoubleSide,stencilWrite:true,stencilRef:7,stencilFunc:T.NotEqualStencilFunc,stencilZPass:T.ReplaceStencilOp,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})

Object.assign(E,{Malha,F3:{mix,unit,suave,faixa,add,sub,lerp,norma,cor,tom,misto,tabela,gauss,cabeca,rostoDe,olhos,chapeu:chapeu3,esqueleto,tronco,saia,manga,mao,PINCA,sapato,envolve,amostra,pernasPano,corpoDe,tecidoCivil,tecidoClero,tecidoSacro,REG,CLERO,matPele,matRenda,matSombra,textura,guarda,trama,rgb,giraX,giraY,dobra,cruzado,dot,TAU}})
})(Elenco)
