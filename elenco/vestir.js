// Veste o esqueleto: roupa civil, batina, sobrepeliz e paramentos. Também modela o véu e os objetos de mão.
;(function(E){
const {db,Malha}=E,F=E.F3,{mix,unit,suave,faixa,add,sub,dot,lerp,norma,cor,tom,misto,tronco,saia,manga,mao,sapato,REG,CLERO,TAU}=F,{sin,cos,abs,min,max,PI}=Math
const U=.0052,preto='#34343f',linho=cor('#f7f2e6'),ouro=cor('#d9a441'),prata=cor('#c9ced2'),cera=cor('#fbf4df'),couro=cor('#6d4326')
// Medidas antigas das poses (em pontos, a partir do peito) para o espaço do tronco. A mão 1 é a direita.
const ponto=m=>{const y=.5-(m[1]-15)*.0048,z=m[2]??20;return [-m[0]*U,y,y>.6?.2:.1+z*.0095]}
function gola(G,p,J,de,ate,f,c,uv){
 tronco(G,p,J,de,ate,f,4,24,c,uv,{dobra:.0001})
 const [a,b]=F.corpoDe(p)(ate)
 G.grade(4,24,(u,v,o)=>{
 const t=u*TAU-PI,st=sin(t),ct=cos(t)
 const q=J.no(Math.sign(st)*abs(st)**.86*mix(.027,a+f*.5,v),ate+.002*sin(PI*v),ct*mix(.027,b+f*.5,v)-.005*(1-v))
 for(let i=0;i<3;i++)o[i]=q[i]
 },c,uv,true)
}
function maos(G,p,J,o,quais=[-1,1]){
 const pele=cor(db.pele[p.pele])
 for(const j of quais){
 const b=J.braco[j],d=norma(sub(b.pulso,b.cot)),q=o.palmas?.[j]||{},r=unit(q.forca??0)
 const ponta=norma(lerp(d,q.ponta||d,r)),palma=lerp([-j,0,.15],q.palma||[-j,0,.15],r),old=G.m
 mao(G,j,b.pulso,ponta,palma,pele,mix(.32,q.curva??.1,r),q.pinca?r:0,p.crianca?.86:p.mulher?.92:1)
 }
}
function pescoco(G,p,J){
 const r=p.mulher?.040:p.crianca?.040:.048,k=cor(db.pele[p.pele])
 G.tubo([J.no(0,.5,-.01),J.pescoco,J.nuca,add(J.cabeca,[0,-.03,-.03])],
  v=>[r*(1.24-.385*suave(v*1.71)+.18*v*v),r*(1.15-.19*v)],10,20,
  (u,v)=>tom(k,.98-.38*faixa(.29,.78,v)-.08*sin(PI*v)*cos(u*TAU*3)))
}
function pernas(G,p,J,c,uv,r=1){for(const j of [-1,1]){const q=J.perna[j];G.tubo([add(q.hip,[0,.05,0]),lerp(q.hip,q.joelho,.35),lerp(q.hip,q.joelho,.93),lerp(q.joelho,q.pe,.08),lerp(q.joelho,q.pe,.5),q.pe],v=>{const k=(v<.45?mix(.088,.064,v/.45):mix(.064,.057,(v-.45)/.55))*r;return [k,k*1.04]},o13(G),12,c,uv,[1,0,0],.022)}}
const o13=G=>G.leve?9:14
function sapatos(G,p,J,c){for(const j of [-1,1])sapato(G,J.perna[j],c)}
const branco=[1,1,1]

function civil(G,p,J,o){
 const t=p.traje,vest=t===7||t===11,curta=p.confraria!=='filhas'&&[1,6,7,10,11].includes(t),casaco=[2,3,8,9].includes(t),L=G.leve,sem=(E.hash(p.seed)%60)*.1,pele=cor(db.pele[p.pele])
 const k=unit(o.kn||0),st=unit(o.sit||0)
 if(p.mulher){
 // Saia abaixo do joelho, cintura marcada e barra que acompanha o passo.
 const barra=mix(mix(.27,.05,suave(k*1.3)),.2,st)
 for(const j of [-1,1]){const q=J.perna[j];G.tubo([lerp(q.joelho,q.pe,.2),lerp(q.joelho,q.pe,.36),lerp(q.joelho,q.pe,.75),q.pe],v=>{const r=v<.3?.052:mix(.052,.034,(v-.3)/.7);return [r,r]},8,9,misto(pele,cor('#8a6a55'),.18))}
 saia(G,p,J,vest?.13:.03,barra,{folga:.006,aba:vest?.1:.075,pregas:vest?9:7,amp:.07,semente:sem,passo:.85,perna:.07+.022*st,quad:st,vento:[0,-.02*(o.walk||0)]},L?9:15,L?22:32,branco,REG.baixo)
 tronco(G,p,J,vest?.12:casaco?-.07:-.03,.555,vest?.006:.013,L?8:19,L?18:30,branco,REG.tronco,{barra:casaco?.02:.024})
 }else{
 tronco(G,p,J,-.11,.03,.004,4,L?18:24,branco,[.5,.5,.43,-.06])
 pernas(G,p,J,branco,REG.baixo)
 tronco(G,p,J,casaco?-.13:-.01,.565,casaco?.016:.01,L?8:19,L?18:30,branco,REG.tronco,{barra:casaco?.022:0,dobra:.005})
 }
 sapatos(G,p,J,cor(db.sapato[p.sapato]))
 const M=p.mulher?.82:1,r0=(casaco?.066:.058)*M,r1=(casaco?.044:.038)*M
 for(const j of [-1,1]){
 if(curta){G.tubo([lerp(J.braco[j].om,J.braco[j].cot,.42),lerp(J.braco[j].om,J.braco[j].cot,.7),J.braco[j].cot,lerp(J.braco[j].cot,J.braco[j].pulso,.4),add(J.braco[j].pulso,norma(sub(J.braco[j].pulso,J.braco[j].cot)),.02)],v=>{const r=(v<.5?mix(.047,.039,v*2):mix(.041,.027,v*2-1))*M;return [r,r]},L?7:11,9,pele);manga(G,J,j,r0,r0*.98,.33,10,5,branco,REG.manga,{dobra:.02})}
 else manga(G,J,j,r0,r1,1,L?9:12,L?9:15,branco,REG.manga,{dobra:.05})
 }
 pescoco(G,p,J)
 const claro=[2,4,8,9,3].includes(t)?cor('#f3ecdc'):tom(cor(db.tecido[p.tecido]),1.06)
 if(vest||t===6)gola(G,p,J,.54,.557,.008,p.confraria==='filhas'?linho:cor(db.tecido[p.tecido]))
 if(!vest&&t!==6)gola(G,p,J,.545,.58,.008,casaco||t===4?(u=>abs(u-.5)<.16?claro:tom(cor(db.tecido[p.tecido]),.86)):claro)
 if(p.gola===2&&p.mulher)gola(G,p,J,.516,.575,.026,cor(db.tecido[(p.tecido+3)%16]))
 if(p.confraria)Vestes48.fita(G,p,J)
 maos(G,p,J,o)
}
function batina(G,p,J,o,topo=true,corta=0){
 // Sob a sobrepeliz, só a parte de baixo e os punhos aparecem.
 const L=G.leve,sem=2,barra=mix(.075,.035,unit((o.kn||0)*1.5))
 saia(G,p,J,.1,barra,{folga:.012,aba:.075,pregas:8,amp:.06,semente:sem,passo:.8,perna:.07,vento:[0,-.035*(o.walk||0)],corta},L?10:18,L?22:34,branco,[0,.62,.5,-.62])
 if(topo)tronco(G,p,J,.08,.575,.012,L?8:14,L?18:28,branco,[0,1,.5,-.4])
 sapatos(G,p,J,cor('#1f1d22'))
 for(const j of [-1,1])manga(G,J,j,.064,.045,1,L?9:12,L?9:15,tom(cor(preto),1.02),null,{dobra:.045,de:topo?0:.42})
 pescoco(G,p,J)
}
// corta: altura da barra da peça de cima. Com ela, só aparece o linho que passa dessa barra.
function linhoLongo(G,p,J,o,barra,larga,ate,corta=0,braco=0){
 const L=G.leve,alto=J.bacia[1]
 saia(G,p,J,.08,barra,{folga:larga?.03:.022,aba:larga?.07:.085,pregas:larga?12:10,amp:.075,semente:4,passo:.8,perna:.082,vento:[0,-.03*(o.walk||0)],corta,guarda:true},L?9:16,L?24:40,branco,larga?[.5,.5,.47,-.5]:[.5,.8,.47,-.8])
 if(!corta)tronco(G,p,J,.06,larga?.57:.548,larga?.028:.02,L?8:13,L?18:28,branco,[.5,1,.47,-.48],{dobra:.007})
 for(const j of [-1,1])manga(G,J,j,.068,larga?.078:.041,ate,L?10:14,L?8:14,branco,[.5,1,.47,-1],{sino:larga?.28:0,dobra:.05,de:braco})
}
function estola(S,p,J,solta,z=.056){
 const M=F.corpoDe(p)
 for(const j of [-1,1])S.grade(16,2,(u,v,o)=>{const y=mix(.56,-.42,v),q=(u-.5)*mix(.055,.085,v),x=solta?j*(.075+.02*v)+q:j*mix(.075,-.085,faixa(0,.45,v))+q,h=y<-.02?M(0):M(y),k=max(.12,1-(x/(h[0]+.03))**2),d=(h[1]+z)*Math.sqrt(k)*faixa(-.04,.12,v+.03);let P=J.no(x,max(y,0),d);if(y<0){P=[P[0],P[1]+y,P[2]+.05*-y]}o[0]=P[0];o[1]=P[1];o[2]=P[2]},branco),pintaBanda(S,16,3,.05,.9)
 S.grade(6,8,(u,v,o)=>{const t=PI*.5+u*PI,a=.085+.02*v;const P=J.no(sin(t)*a,.575-v*.05,cos(t)*(.07+.03*v)-.005);o[0]=P[0];o[1]=P[1];o[2]=P[2]},cor('#ffffff'),[.2,.13,.3,-.12])
}
// Alarga um contorno para que contenha outro, que está por baixo.
function junta(e,q,k=1,f=.018){if(!q||!k)return e;const x0=min(e[0]-e[1],mix(e[0]-e[1],q[0]-q[1]-f,k)),x1=max(e[0]+e[1],mix(e[0]+e[1],q[0]+q[1]+f,k)),z0=min(e[2]-e[3],mix(e[2]-e[3],q[2]-q[3]-f,k)),z1=max(e[2]+e[3],mix(e[2]+e[3],q[2]+q[3]+f,k));return [(x0+x1)/2,(x1-x0)/2,(z0+z1)/2,(z1-z0)/2]}
// A faixa da textura corre na horizontal: o comprimento da peça segue o eixo U.
function pintaBanda(S,R,W,a,b){let k=S.n-R*W;for(let i=0;i<R;i++)for(let j=0;j<W;j++,k++){S.U[k*2]=a+(b-a)*i/(R-1);S.U[k*2+1]=.002+.136*j/(W-1)}}
// Amicto: gola de linho dobrada em volta do pescoço.
function amicto(G,p,J,c=linho){const m=p.mulher?.8:1,q=[[.106,.09,.528],[.096,.084,.546],[.078,.072,.566],[.066,.064,.58],[.06,.058,.574]];G.grade(5,24,(u,v,o)=>{const [a,b,y]=q[Math.round(v*4)],t=u*TAU,k=cos(t),P=J.no(sin(t)*a*m,y-.012*max(0,k)*v,k*b*m-.006);o[0]=P[0];o[1]=P[1];o[2]=P[2]},(u,v)=>tom(c,v>.95?.8:1),null,true)}
// Altura e contorno do que está por baixo da casula, no espaço do tronco.
function casula(S,p,J,o){
 const m=db.casula[o.modelo||0],L=S.leve,M=F.corpoDe(p),X=x=>(256+x*4)/1024,Y=y=>1-(62+y*4)/1024,T0=J.bacia
 if(m.corte==='romana'){
 // Mesmo contorno da pintura. O pano sai do decote, passa por cima dos ombros e cai: nunca entra no corpo nem na alva.
 const hx=y=>y<16?mix(34,44,y/16):y<106?mix(44,35,suave((y-16)/70)):mix(35,37,unit((y-106)/50)),b0=J.no(0,.45,0),cl=cos(J.lean||0),sl=sin(J.lean||0)
 const ombro=[],ergue={}
 for(const j of [-1,1]){const b=J.braco[j],d=sub(b.cot,b.om),dy=d[1]*cl+d[2]*sl,dz=d[2]*cl-d[1]*sl,om=[j*J.largo,J.ombroY,-.012];ergue[j]=faixa(-.12,.14,dy);for(const [u,r] of [[0,.07],[.12,.072],[.24,.07]])ombro.push([om[0]+d[0]*u,om[1]-.024*(1-ergue[j])+dy*u,om[2]+dz*u,r])}
 const RA=.104,RB=.09
 for(const lado of [1,-1]){
 const R=L?15:24,C=L?12:18,base=S.n,col=[]
 const fora=(x,y,hw)=>{
 const h=M(max(y,.1)),A=max(h[0]+.03,hw*1.22),B=h[1]+.044;let z=B*Math.sqrt(1-min(.72,(abs(x)/A)**2.5))
 for(const [ax,ay,az,r] of ombro){const q=r*r-(x-ax)**2-(y-ay)**2;if(q>0)z=max(z,lado*az+Math.sqrt(q)+.012)}
 if(y<.17&&J.pano){const [cx,w,cz,d]=J.pano(T0[1]+y-.03),e=min(.8,((x+T0[0]-cx)/(w+.01))**2);z=max(z,mix(0,lado*(cz-T0[2])+d*Math.sqrt(1-e)+.016,faixa(.17,.11,y)))}
 return z
 }
 for(let j=0;j<=C;j++){
 const s=j/C*2-1,as=abs(s),eg=ergue[s*lado<0?-1:1]*(s?1:0),larg=k=>{const top=mix(.212,.135,ergue[(s<0?-1:1)]),peito=lado>0?.158:.2,baixo=lado>0?.186:.196;return k<.24?mix(top,peito,suave(k/.24)):mix(peito,baixo,faixa(.24,.62,k))}
 let x=s*larg(0),ax=abs(x),y,z
 if(ax<RA){const c=Math.sqrt(1-(ax/RA)**2);z=RB*c;y=.558-(lado>0?.02:.0)*c}
 else{let t=.56-.05*((ax-RA)/.11)**2;for(const [px,py,pz,r] of ombro){const q=r*r-(x-px)**2;if(q>0)t=max(t,min(.6,py+Math.sqrt(q)+.01))}y=t;z=0}
 const comp=(lado>0?.93:.99)+.03*(1-s*s),ds=comp/(R-1),linha=[[x,y,z]]
 let d=0
 for(let i=1;i<R;i++){
 let dy=ds
 for(let k=0;k<2;k++){const zz=fora(s*larg(d+dy),y-dy,larg(d+dy));dy=max(ds*.3,ds/Math.hypot(1,(zz-z)/dy))}
 d+=dy;x=s*larg(d);y=max(y-dy,.035-T0[1]);z=max(fora(x,y,larg(d)),z-.3*dy);linha.push([x,y,z])
 }
 col.push(linha)
 }
 // O caimento é o mesmo de um lado ao outro, sem pontas na barra.
 for(let n=0;n<3;n++)for(let i=5;i<R;i++){const Y=col.map(l=>l[i][1]),Z=col.map(l=>l[i][2]);for(let j=0;j<=C;j++){const a=max(0,j-1),b=min(C,j+1),k=faixa(4,9,i),l=col[j][i];l[1]=mix(Y[j],(Y[a]+Y[j]+Y[b])/3,k);l[2]=max(mix(Z[j],(Z[a]+Z[j]+Z[b])/3,k),n<2?0:fora(l[0],l[1],abs(l[0])+.02))}}
 S.grade(R,C,(u,v,q)=>{
 const [x,y,z]=col[Math.round(u*C)][Math.round(v*(R-1))];let P=J.no(x,max(y,-.02),lado*z);if(y<-.02)P=[P[0],P[1]+y+.02,P[2]]
 // Na elevação, os acólitos seguram a barra de trás: o pano sobe e se afasta do corpo.
 if(lado<0&&o.barra){const k=o.barra*faixa(.22,-.34,y);P=[P[0]*(1+.12*k),P[1]+.2*k*k,P[2]-.27*k]}
 q[0]=P[0];q[1]=P[1];q[2]=P[2]
 },branco)
 let k=base;for(let i=0;i<R;i++)for(let j=0;j<=C;j++,k++){const s=j/C*2-1,yy=i/(R-1)*(156+12*(1-s*s));S.U[k*2]=X(s*(hx(yy)-.6)*lado)+(lado<0?.5:0);S.U[k*2+1]=Y(1+yy)}
 }
 }else{
 // Gótica: cai em volta dos braços, com dobras que partem do pescoço.
 const br=[];for(const j of [-1,1]){const b=J.braco[j];br.push([b.om[0],b.om[1]+.05,b.om[2],.08],[b.om[0],b.om[1]+.02,b.om[2],.085]);F.amostra(b.om,b.cot,.082,.074,5,br);F.amostra(b.cot,lerp(b.cot,b.pulso,.55),.07,.06,3,br)}
 const R=L?14:22,C=L?28:44,base=S.n,a0=J.no(0,.585,0)
 const an=[];for(let i=0;i<R;i++){const v=i/(R-1),y=mix(.585,-.36,v**.95),h=M(max(y,.12)),P=y>0?J.no(0,y,0):add(J.bacia,[0,y,0]),ab=.02+.05*v,e=junta(F.envolve(v<.03?[]:br,[h[0]+ab,h[1]+ab+.01],P[1],P),y<.1&&J.pano?J.pano(P[1]):null,faixa(.1,0,y));an.push([P,e,v,y])}
 S.grade(R,C,(u,v,q)=>{
 const [P,e,w,y]=an[Math.round(v*(R-1))],t=u*TAU-PI,c=cos(t),st=sin(t),lados=st*st,on=1+.05*faixa(.25,1,w)*(.6*cos(7*t)+.4*cos(11*t+1)),x=st*e[1]*on,z=c*e[3]*on
 const g=o.barra&&c<0?o.barra*faixa(.45,1,w)*suave(-c*1.4):0
 q[0]=e[0]+x;q[1]=P[1]+lados*lados*.17*faixa(.35,1,w)-.05*(1-lados)*faixa(.6,1,w)+.2*g*g;q[2]=e[2]+z-.25*g
 },branco,null,true)
 let k=base;for(let i=0;i<R;i++)for(let j=0;j<=C;j++,k++){const t=j/C*TAU-PI,f=abs(t)<=PI/2,x=f?t/(PI/2)*62:(t>0?PI-t:-PI-t)/(PI/2)*-62;S.U[k*2]=X(x)+(f?0:.5);S.U[k*2+1]=Y(2+i/(R-1)*182)}
 }
}
function dalmatica(S,p,J,o){
 const L=S.leve,c=cor(db.cor[o.cor||0].tecido),R=L?13:22,C=L?24:32,M=F.corpoDe(p),base=S.n
 const an=[];for(let i=0;i<R;i++){const v=i/(R-1),y=mix(.58,-.33,v),P=y>0?J.no(0,y,0):add(J.bacia,[0,y,0]),h=M(max(y,.1)),ab=.026+.05*v*v;an.push([P,junta([P[0],h[0]+ab,P[2],h[1]+ab],y<.1&&J.pano?J.pano(P[1]):null,faixa(.1,0,y)),v])}
 S.grade(R,C,(u,v,q)=>{const [P,e,w]=an[Math.round(v*(R-1))],t=u*TAU-PI,on=1+.035*w*cos(8*t);q[0]=e[0]+Math.sign(sin(t))*abs(sin(t))**.85*e[1]*on;q[1]=P[1];q[2]=e[2]+cos(t)*e[3]*on},branco,null,true)
 let k=base;for(let i=0;i<R;i++)for(let j=0;j<=C;j++,k++){const t=j/C*TAU-PI,f=abs(t)<=PI/2,x=f?t/(PI/2)*46:(t>0?PI-t:-PI-t)/(PI/2)*-46;S.U[k*2]=(256+x*4)/1024+(f?0:.5);S.U[k*2+1]=1-(62+(1+i/(R-1)*166)*4)/1024}
 const g=cor(db.cor[o.cor||0].galão);for(const j of [-1,1])manga(S,J,j,.074,.088,.62,L?10:14,L?7:12,(u,v)=>v>.86&&v<.97?g:c,null,{sino:.12,dobra:.03})
}
function umeral(S,p,J,o){
 // Um só pano: cobre as costas e os ombros e desce pela frente, por cima dos braços e das mãos.
 const c=cor(db.cor[o.cor||0].tecido),g=cor(db.cor[o.cor||0].galão),L=S.leve,R=L?11:17,C=L?26:40,M=F.corpoDe(p),pts=[],an=[]
 for(const j of [-1,1]){const b=J.braco[j];pts.push([b.om[0],b.om[1]+.05,b.om[2],.088]);F.amostra(b.om,b.cot,.1,.1,5,pts);F.amostra(b.cot,b.pulso,.1,.075,5,pts);const q=norma(sub(b.pulso,b.cot));pts.push([...add(b.pulso,q,.09),.06])}
 for(let i=0;i<R;i++){const v=i/(R-1),y=mix(.592,-.02,v**1.15),h=M(max(y,.1)),P=J.no(0,y,0),ab=.05+.024*v;an.push([P,F.envolve(v<.02?[]:pts,[h[0]+ab,h[1]+ab],P[1],P),v])}
 S.grade(R,C,(u,v,q)=>{const [P,e,w]=an[Math.round(v*(R-1))],ab=mix(.5,.16,faixa(.1,.5,w)),t=PI+(u*2-1)*(PI-ab),on=1+.025*w*cos(9*t);const st=sin(t),ct=cos(t),ex=mix(1,.72,faixa(.05,.3,w));q[0]=e[0]+Math.sign(st)*abs(st)**ex*e[1]*on;q[1]=P[1]-.03*w*(1-abs(st));q[2]=e[2]+Math.sign(ct)*abs(ct)**ex*e[3]*on},(u,v)=>v>.9&&v<.97||u<.035||u>.965?g:c)
}
function cingulo(G,p,J){const c=cor('#e9d39c');tronco(G,p,J,.112,.138,.032,2,24,c,null,{dobra:.0001});for(const x of [.05,.08]){const a=J.no(x,.12,.15),b=[a[0]+.01,a[1]-.42-x,a[2]+.05];G.tubo([a,lerp(a,b,.5),b],v=>[v>.9?.014:.007,v>.9?.014:.007],8,6,c)}}
function manipulo(S,p,J){const b=J.braco[1],P=lerp(b.cot,b.pulso,.4);for(const s of [-1,1])S.grade(8,2,(u,v,o)=>{o[0]=P[0]+(u-.5)*.085;o[1]=P[1]+.05-v*.25;o[2]=P[2]+s*.05*(1-.2*v)},branco),pintaBanda(S,8,3,.03,.3)}

// Monta tudo. G leva a roupa de baixo e S os paramentos bordados.
function vestir(G,S,p,o,leve){
 G.inicio();S.inicio();G.leve=S.leve=leve
 const J=F.esqueleto(p,o),papel=o.role
 if(papel==='fiel')civil(G,p,J,o)
 else if(papel==='acolito'){const b=max(.2,J.bacia[1]-.3);linhoLongo(G,p,J,o,b,true,.8);batina(G,p,J,o,false,b+.02);gola(G,p,J,.545,.582,.012,linho);maos(G,p,J,o)}
 else{
 const f=o.fase??0
 if(f<2){batina(G,p,J,o);gola(G,p,J,.55,.587,.01,cor('#26262d'));G.grade(3,5,(u,v,q)=>{const t=(u-.5)*.9,P=J.no(sin(t)*.079,.587-v*.028,cos(t)*.079-.004);q[0]=P[0];q[1]=P[1];q[2]=P[2]},cor('#ffffff'))}
 else{pescoco(G,p,J);sapatos(G,p,J,cor('#1f1d22'));const fecha=f===6&&!(papel==='padre'&&db.casula[o.modelo||0].corte==='romana');linhoLongo(G,p,J,o,mix(.1,.04,unit((o.kn||0)*1.5)),false,1,fecha?J.bacia[1]-(papel==='padre'?.22:.27):0,fecha?papel==='padre'?.3:.05:0)}
 if(f>=1)amicto(G,p,J)
 if(f>=3&&f<6)cingulo(G,p,J)
 if(f===5)estola(S,p,J,false)
 if(f===6){papel==='padre'?casula(S,p,J,o):dalmatica(S,p,J,o)}
 if(f>=4)manipulo(S,p,J)
 if(o.conf)estola(S,p,J,true)
 if(o.veu)umeral(S,p,J,o)
 maos(G,p,J,o)
 }
 return J
}

/* Véu de renda. A parte de cima acompanha a cabeça; o resto cai pelo próprio peso e pousa nos ombros e nas costas. */
const eixo=(p,a,b)=>{const ab=sub(b,a),n=dot(ab,ab)||1,u=unit(dot(sub(p,a),ab)/n);return [a[0]+ab[0]*u,a[1]+ab[1]*u,a[2]+ab[2]*u,u]}
const corpoVeu=(p,J)=>{
 const l=[.93,1,1.1,1.09][p.porte??1],q=[.92,1,1.2,1.04][p.porte??1],casaco=[2,3,8,9].includes(p.traje)?.012:0,c=[],k=p.crianca?.94:1
 c.push([J.no(0,.47,-.012),J.nuca,.074+casaco,.06])
 for(const j of [-1,1]){const b=J.braco[j];c.push([J.no(0,.505,-.014),b.om,.076+casaco,(.068+casaco)*k],[b.om,b.cot,(.07+casaco)*k,.056+casaco],[J.no(j*.045*l,.42,0),J.no(j*.045*l,.1,0),.119*q+.012+casaco,.1*q+.012+casaco])}
 return c
}
function veu(G,p,leve,H,J,r=1){
 const q=E.veu(p),c=cor(q.preto?'#3a3844':'#fffdf5'),R=F.rostoDe(p),C=leve?24:36,cima=leve?6:9,cai=leve?9:14,L=cima+cai,e=H.elements
 const m=(x,y,z)=>[e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]]
 // O véu é sempre maior que o cabelo de quem o usa.
 const g=[.013,.017,.0075,.01,.009,.034,.013,.011,.012,.015,.013,.015,.018,.012][p.cabelo]+.009,topo=.1187*R.alto+g*1.2+.014,meia=.074+g+.006,nuca=.1+g+.008,sobe=(1-r)*.07
 const costas=[.33,.38,.29,.44][q.tipo]*(.4+.6*r)*(p.crianca?.8:1),frente=[.2,.24,.16,.29][q.tipo]*(.4+.6*r)*(p.crianca?.8:1),caps=corpoVeu(p,J),W=C+1,P=new Array(L*W),sem=(E.hash(p.seed)%50)*.13,cen=m(0,0,-.01)
 const afasta=v=>{for(const [a,b,r0,r1] of caps){const x=eixo(v,a,b),d=[v[0]-x[0],v[1]-x[1],v[2]-x[2]],n=Math.hypot(...d)||1e-5,s=mix(r0,r1,x[3])+.009;if(n<s){const k=s/n;v[0]=x[0]+d[0]*k;v[1]=x[1]+d[1]*k;v[2]=x[2]+d[2]*k}}return v}
 for(let i=0;i<W;i++){
 const t=PI+(i/C*2-1)*2.16,ct=cos(t),st=sin(t),atras=faixa(-.1,-.9,ct),fim=mix(frente,costas,atras),fr=.103
 for(let k=0;k<cima;k++){const a=k/(cima-1)*PI/2,s=sin(a)**.9;P[k*W+i]=m(st*meia*s,topo*cos(a)+sobe-.012*sin(a),ct*(ct>0?fr:nuca)*s+.022*(1-s))}
 // Cada coluna desce em passos iguais e desvia do que encontra.
 let v=P[(cima-1)*W+i],passo=fim/cai,fora=norma([v[0]-cen[0],0,v[2]-cen[2]]),pousou=false
 for(let k=0;k<cai;k++){
 const w=(k+1)/cai,abre=.16*(1-w);let n=[v[0]+fora[0]*passo*abre,v[1]-passo,v[2]+fora[2]*passo*abre+(pousou?passo*(ct>-.42?.95:-.9):0)]
 for(let z=0;z<2;z++){afasta(n);const d=sub(n,v),h=Math.hypot(...d)||1;n=add(v,d,passo/h)}
 afasta(n);if(v[1]-n[1]<passo*.8)pousou=true;v=n
 const o=.011*w*(.5+.5*sin(t*11+sem));P[(cima+k)*W+i]=[n[0]+fora[0]*o,n[1]+.3*o,n[2]+fora[2]*o]
 }
 }
 G.inicio();const vc=.36
 G.grade(L,C,(u,v,o)=>{const a=P[Math.round(v*(L-1))*W+Math.round(u*C)];o[0]=a[0];o[1]=a[1];o[2]=a[2]},c,[0,1,1,-1])
 return G.fim()
}

/* Objetos */
const guardados=new Map()
function faz(k,fn){let g=guardados.get(k);if(!g){const G=new Malha(500);fn(G);guardados.set(k,g=G.pronta())}return g}
const livro=(G,c,x=.17,y=.23)=>{G.caixa([0,0,0],[x,y,.045],c);G.caixa([.004,0,0],[x,y-.014,.034],cera);for(const s of [-1,1]){G.caixa([0,0,s*.0235],[.018,y*.62,.004],ouro);G.caixa([0,y*.1,s*.0235],[x*.55,.018,.004],ouro)}}
const objetos={
 tocha(G){G.torno([0,0,0],[[.0,-.42],[.05,-.42],[.05,-.4],[.016,-.38],[.013,-.12],[.026,-.1],[.013,-.08],[.013,.2],[.028,.22],[.013,.24],[.014,.44],[.055,.47],[.057,.485],[0,.485]],12,cor('#b98a3c'));G.torno([0,0,0],[[.0215,.485],[.0215,.66],[0,.665]],10,cera)},
 turibulo(G){for(let i=0;i<3;i++){const a=i*2.09;G.tubo([[0,0,0],[.02*sin(a),-.16,.02*cos(a)],[.052*sin(a),-.34,.052*cos(a)]],()=>[.0028,.0028],4,4,ouro)}G.torno([0,-.38,0],[[.0,.115],[.012,.11],[.03,.09],[.055,.055],[.066,.015],[.068,.0],[.066,-.02],[.05,-.055],[.02,-.07],[.038,-.09],[.036,-.096],[0,-.096]],16,(u,v)=>v>.3&&v<.42&&(u*12%1)<.5?cor('#5b3510'):ouro)},
 naveta(G){G.torno([0,0,0],[[0,.03],[.05,.026],[.062,.015],[.045,-.02],[.014,-.035],[.03,-.055],[0,-.055]],14,ouro)},
 missal(G){livro(G,cor('#8a2f33'))},evangeliario(G){livro(G,cor('#a8792c'),.19,.26);for(const x of [-.07,.07])for(const y of [-.1,.1])G.esfera([x,y,.025],[.011,.011,.008],5,8,cor('#a83239'))},
 aberto(G){for(const j of [-1,1]){G.grade(3,8,(u,v,o)=>{o[0]=j*u*.17;o[1]=(v-.5)*-.23;o[2]=.012+.022*sin(u*PI)**.7},(u,v)=>v>.3&&v<.7&&u>.12&&u<.9?tom(cera,.93):cera);G.grade(2,1,(u,v,o)=>{o[0]=j*u*.178;o[1]=(v-.5)*-.245;o[2]=0},cor('#7c2c30'))}},
 patenaMao(G){objetos.patena(G);G.torno([0,0,0],[[.07,.008],[.088,.011],[.09,.014],[.07,.0115]],24,ouro);G.tubo([[0,.006,-.085],[0,.004,-.13],[0,.002,-.2]],()=>[.008,.005],5,6,ouro)},
 patena(G){G.torno([0,0,0],[[0,-.002],[.045,0],[.07,.008],[.072,.011],[.045,.004],[0,.003]],20,ouro)},
 calice(G,k=ouro){G.torno([0,-.12,0],[[0,0],[.066,0],[.062,.012],[.02,.035],[.014,.07],[.026,.085],[.014,.1],[.022,.115],[.044,.14],[.05,.215],[.047,.215],[.038,.15],[0,.135]],18,k)},
 hostia(G){const c=[1.22,1.19,1.08];G.torno([0,0,0],[[0,.0022],[.043,.0022],[.046,0],[.043,-.0022],[0,-.0022]],24,c);for(const s of [-1,1]){G.caixa([0,s*.0024,0],[.006,.0006,.05],tom(c,.8));G.caixa([0,s*.0024,-.006],[.034,.0006,.006],tom(c,.8))}},
 particula(G){G.torno([0,0,0],[[0,.0018],[.02,.0018],[.0205,-.0018],[0,-.0018]],16,[1.22,1.19,1.08])},
 // Patena com a hóstia, como na oferenda.
 oblata(G){objetos.patena(G);G.torno([0,.007,0],[[0,.0022],[.043,.0022],[.046,0],[.043,-.0022],[0,-.0022]],24,[1.22,1.19,1.08])},
 calicePrata(G){objetos.calice(G,prata)},
 ciborio(G,k=ouro){G.torno([0,-.12,0],[[0,0],[.062,0],[.058,.012],[.02,.032],[.013,.06],[.024,.074],[.013,.088],[.03,.1],[.058,.12],[.064,.15],[.062,.163],[.056,.15],[0,.146]],20,k);for(let i=0;i<6;i++){const a=i*1.05;G.torno([.03*sin(a),.028+.002*i,.03*cos(a)],[[0,.002],[.02,.002],[.02,0],[0,0]],10,[1.2,1.17,1.05])}},
 // Ostensório: pé, nó, raios e a luneta com a hóstia.
 ostensorioVazio(G){
 G.torno([0,-.12,0],[[0,0],[.082,0],[.078,.014],[.034,.032],[.014,.06],[.026,.082],[.013,.1],[.012,.17],[.024,.185],[0,.19]],20,ouro)
 for(let i=0;i<28;i++){const a=i*TAU/28,r=i%2?.128:.158,k=i%2?.0075:.0055;G.tubo([[.06*sin(a),.185+.06*cos(a),0],[r*sin(a),.185+r*cos(a),0]],v=>[k*(1-.75*v),.004*(1-.5*v)],3,5,i%2?ouro:tom(ouro,1.12))}
 for(const [R,r,c] of [[.066,.009,ouro],[.056,.0045,tom(ouro,1.2)]])G.tubo(Array.from({length:25},(_,i)=>[R*sin(i*TAU/24),.185+R*cos(i*TAU/24),0]),()=>[r,r],25,6,c)
 G.caixa([0,.37,0],[.011,.06,.009],ouro);G.caixa([0,.378,0],[.04,.011,.009],ouro)
 },
 ostensorio(G){objetos.ostensorioVazio(G);const c=[1.25,1.22,1.12];G.caixa([0,.185,0],[.001,.001,.001],c);G.grade(3,24,(u,v,o)=>{const t=u*TAU,r=[0,.05,.05][Math.round(v*2)];o[0]=sin(t)*r;o[1]=.185+cos(t)*r;o[2]=v<1?.004:-.004},c,null,true);for(const s of [-1,1]){G.caixa([0,.185,s*.0052],[.005,.05,.0008],tom(c,.8));G.caixa([0,.192,s*.0052],[.032,.005,.0008],tom(c,.8))}},
 ciborioPrata(G){objetos.ciborio(G,prata)},
 // Âmbula das hóstias consagradas: tampa com cruz e o véu de seda branca com galão, como se leva o Santíssimo.
 ambula(G,k=ouro){
 G.torno([0,-.12,0],[[0,0],[.064,0],[.06,.012],[.021,.03],[.013,.055],[.026,.07],[.013,.084],[.03,.098],[.06,.122],[.066,.155],[.069,.16],[.066,.168],[.056,.19],[.03,.21],[.01,.218],[.008,.228],[0,.23]],24,k)
 G.caixa([0,.135,0],[.009,.05,.009],k);G.caixa([0,.142,0],[.034,.009,.009],k)
 const seda=cor('#fbf7ec'),fio=cor('#c9973a');G.grade(9,40,(u,v,o)=>{const t=u*TAU,r=mix(.012,.082,v**.55)*(1+.07*v*cos(11*t)),y=v<.35?mix(.1,.06,v/.35):mix(.06,-.052,(v-.35)/.65);o[0]=sin(t)*r;o[1]=y;o[2]=cos(t)*r},(u,v)=>v>.86?fio:v>.7&&v<.78?fio:abs(((u*4+.5)%1)-.5)<.035&&v>.3?fio:tom(seda,.9+.1*cos(11*u*TAU)),null,true)},
 ambulaPrata(G){objetos.ambula(G,prata)},
 galheta(G){for(const x of [-.03,.03])G.torno([x,-.05,0],[[0,0],[.02,0],[.024,.03],[.012,.07],[.014,.09],[0,.092]],10,x<0?cor('#8d2740'):cor('#cfe3e6'));G.torno([0,-.055,0],[[0,0],[.075,.002],[.08,.01],[0,.005]],16,prata)},
 lavabo(G){G.torno([-.02,-.05,0],[[0,0],[.04,0],[.085,.035],[.09,.04],[.04,.008],[0,.008]],18,prata);G.torno([-.02,-.03,0],[[.018,0],[.032,.03],[.016,.07],[.022,.09],[0,.088]],12,prata);G.caixa([.09,-.09,.01],[.05,.17,.006],cera)},
 sineta(G){for(const [x,z] of [[-.032,0],[.032,0],[0,.032],[0,-.032]])G.torno([x,-.06,z],[[.03,0],[.022,.012],[.018,.035],[.008,.046],[0,.047]],10,ouro);G.tubo([[-.035,-.012,0],[0,.045,0],[.035,-.012,0]],()=>[.007,.007],7,6,couro)}
}
function velado(o){return faz('velado'+o.cor,G=>{const c=cor(db.cor[o.cor||0].tecido),g=cor(db.cor[o.cor||0].galão);G.grade(8,24,(u,v,q)=>{const t=u*TAU,r=mix(.055,.125,v**.8)*(1+.09*v*cos(4*t));q[0]=sin(t)*r;q[1]=.1-.23*v;q[2]=cos(t)*r},(u,v)=>v>.82&&v<.93?g:c,null,true);G.caixa([0,.108,0],[.17,.016,.17],c);G.caixa([0,.012,.093],[.012,.09,.004],g);G.caixa([0,.028,.09],[.06,.012,.004],g)})}
// Objetos que cada fiel leva quando caminha. Origem no punho, para baixo.
const leva={
 1(G){G.m=new T.Matrix4().makeTranslation(0,-.11,.0).multiply(new T.Matrix4().makeRotationY(PI/2));livro(G,cor('#5d2b2f'),.13,.18);G.m=null},
 2(G){G.tubo([[0,-.06,0],[.018,-.16,.02],[.01,-.26,.02],[-.01,-.17,0],[0,-.06,0]],()=>[.0035,.0035],22,5,(u,v)=>(v*21%2)<1?cor('#93603b'):cor('#c99a63'));G.caixa([.01,-.31,.02],[.007,.07,.006],cor('#7b4b28'));G.caixa([.01,-.298,.02],[.036,.008,.006],cor('#7b4b28'))},
 3(G){bolsa(G,cor('#7c3b35'),.24,.19,.09)},5(G){bolsa(G,cor('#4a3327'),.36,.25,.07)},
 4(G){G.tubo([[0,-.07,.07],[0,-.045,.03],[0,-.06,-.01],[0,-.4,.01],[0,-.8,.02]],v=>[.011-.003*v,.011-.003*v],14,7,cor('#6d4327'))},
 6(G){for(let i=0;i<9;i++){const a=i*2.4,r=.03+.03*(i%3)/2,q=[r*sin(a),-.0+.025*(i%2),.05+r*cos(a)];G.tubo([[0,-.17,.04],lerp([0,-.17,.04],q,.6),q],()=>[.0035,.0035],4,4,cor('#3f7a4d'));G.esfera(q,[.022,.018,.022],6,8,cor(['#c9605f','#f3e6d0','#d89ab0'][i%3]))}G.torno([0,-.14,.04],[[.055,.07],[.03,.0],[.014,-.05]],10,cor('#e5cfa5'))},
 7(G){G.torno([0,-.5,.02],[[.003,-.32],[.018,-.18],[.034,.16],[.02,.3],[.008,.32]],10,(u,v)=>(u*8%1)<.5?cor('#39536a'):cor('#466178'));G.tubo([[0,-.18,.02],[0,-.06,.02],[0,-.045,.05],[0,-.07,.08]],()=>[.008,.008],9,6,cor('#5d3a24'))},
 8(G){G.caixa([0,-.13,.02],[.008,.11,.16],cera)},9(G){G.torno([0,-.28,.02],[[.0,-.09],[.1,-.09],[.13,.03],[.137,.035],[.12,.02],[0,.02]],16,(u,v)=>tom(cor('#c9964f'),.8+.3*((u*16+v*6)%1)));G.tubo([[0,-.24,-.1],[0,-.07,-.05],[0,-.04,.02],[0,-.07,.09],[0,-.24,.14]],()=>[.008,.008],14,6,cor('#a87432'));for(let i=0;i<5;i++)G.esfera([.05*sin(i*1.3),-.235,.02+.06*cos(i*1.3)],[.035,.03,.035],6,8,cor(['#c4452f','#dba03c','#7f9e46'][i%3]))},
 10(G){G.caixa([0,-.09,.03],[.012,.14,.07],cor('#283443'));G.caixa([.007,-.09,.03],[.002,.125,.06],cor('#9cc2c3'))}}
function bolsa(G,c,w,h,d){G.m=new T.Matrix4().makeRotationY(PI/2);G.caixa([0,-.15-h/2,0],[w,h,d],c);G.caixa([0,-.15-h*.25,0],[w*1.01,h*.5,d*1.06],tom(c,.8));G.caixa([0,-.15-h*.5,d*.55],[.035,.03,.008],ouro);G.tubo([[-w*.3,-.15,0],[-w*.2,-.065,0],[w*.2,-.065,0],[w*.3,-.15,0]],()=>[.007,.007],12,5,tom(c,.7));G.m=null}
Object.assign(E,{vestir,F3:{...F,ponto,veu,objeto:(k,o)=>k==='velado'?velado(o):objetos[k]&&faz(k,objetos[k]),leva:k=>leva[k]&&faz('l'+k,leva[k])}})
})(Elenco)
