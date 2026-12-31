// Personagens em volume dentro das cenas. Mantém a interface que o jogo já usava: pose, reach, head e opts.
;(function(E){
const {db,Malha}=E,F=E.F3,{mix,unit,suave,faixa,ponto,cor}=F,{sin,cos,abs,min,max,PI}=Math
const ALTO=1.777,atores=new Set(),cabecas=new Map(),sol=new T.Vector3(),proj=new T.Matrix4(),tmp=new T.Matrix4(),q1=new T.Quaternion(),e1=new T.Euler(),v1=new T.Vector3(),v2=new T.Vector3(),visao=new T.Frustum(),esf=new T.Sphere()
const pano=t=>t.userData.mat??=new T.MeshLambertMaterial({map:t,vertexColors:true,side:T.DoubleSide})
const luzMat=new T.MeshBasicMaterial({color:0xffd58a,toneMapped:false}),boca=new T.MeshBasicMaterial({color:0x4a1f1c}),bola=new T.SphereGeometry(1,10,8)
// Faixas suaves de luz, sombra quente e linha fina na silhueta. Mantém as luzes de cada cena.
const rosto37=F.matPele.clone()
rosto37.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
 float luz = dot(normal, normalize(vec3(-.43,.66,.72)));
 float recorte = smoothstep(.02,.135,abs(normal.z));
 float rampa = .76 + .22*smoothstep(-.15,.52,luz) + .12*smoothstep(.44,.93,luz);
 vec3 pigmento = diffuseColor.rgb;
 vec3 pintura = mix(outgoingLight,pigmento*vec3(.98,.88,.82),.28)*rampa;
 pintura *= mix(vec3(.95,.84,.82),vec3(1.04,1.,.99),smoothstep(.1,.46,luz));
 outgoingLight = mix(pintura*.58+vec3(.011,.006,.003),pintura,recorte);
 #include <opaque_fragment>
 `)
}
function cabecaDe(p,leve,coberto,sobVeu){
 const k=[p.seed,p.mulher,p.crianca,p.pele,p.cabelo,p.fios,p.barba,p.oculos,p.olhos,p.rosto,p.cabeca,p.idade,p.sorriso,p.olhar,leve,coberto,sobVeu].join()
 let g=cabecas.get(k);if(!g){cabecas.set(k,g=E.F3.cabeca(p,{chapeu:!coberto,det:leve?0:1,veu:sobVeu}).pronta());if(cabecas.size>260){const [a,b]=cabecas.entries().next().value;cabecas.delete(a);b.dispose()}}return g
}
// O chapéu, fora da cabeça: a aba fica na altura zero.
const chapeus=new Map(),chapeuSolto=p=>{const k=p.cabeca===3?'palha':'boina'+E.hash(p.seed)%4;let g=chapeus.get(k);if(!g){const G=new Malha(700);G.m=new T.Matrix4().makeTranslation(0,-.062,0);F.chapeu(G,p,{alto:1});chapeus.set(k,g=G.pronta())}return g}
const temChapeu=p=>!p.mulher&&p.cabeca>2
const eu3=new T.Euler(),Q=(x,y=0,z=0)=>new T.Quaternion().setFromEuler(eu3.set(x,y,z,'YXZ'))
/* Onde está o chapéu (ou o barrete) entre a cabeça e as mãos. u vai de 0, na cabeça, a 1, seguro diante do corpo.
 No barrete, de 1 a 2 ele é estendido ao acólito, à direita do padre. */
function chapeuDe(o,p,J,barrete){
 if(!barrete&&o.semChapeu)return null
 const u=barrete?o.tira??(o.barrete?0:null):o.chapeu??(o.descoberto?1:0);if(u==null)return null
 const larg=barrete?.1:p.cabeca===3?.142:.09,k=p.crianca?1.24:1.09,anda=!barrete&&(o.walk||0)>.35,senta=!barrete&&(o.sit||0)>.5
 const cabeca=[J.cabeca[0],J.cabeca[1]+(barrete?.045:.062)*k,J.cabeca[2]]
 let fim=barrete?J.no(-.03,.2,.25):J.no(0,.13,.235),giro=barrete?Q(.35):Q(1.25)
 if(senta){fim=[0,J.bacia[1]+.155,J.bacia[2]+.31];giro=Q(.12)}
 if(u<=0)return {u,na:true,c:cabeca,q:Q(0),larg}
 if(u>1){const v=suave(u-1);fim=F.lerp(fim,J.no(-.36,.2,.33),v);giro=Q(.2)}
 // Sobe, passa pela frente do rosto sem tocá-lo e desce até as mãos.
 const v=suave((u-.32)/.6),c=u<.32?cabeca:F.lerp(F.lerp(cabeca,J.no(-.32,.76,.2),v),F.lerp(J.no(-.32,.76,.2),fim,v),v)
 return {u,na:u<.32,c,q:Q(0).slerp(giro,v),larg,anda:anda&&u>.95,senta,v}
}
// Acessório removível do celebrante. Usa o mesmo referencial da cabeça.
let modeloBarrete
function barrete21(){
 if(modeloBarrete)return modeloBarrete
 const M=new Malha(3600),preto=cor('#171720'),borda=cor('#101018'),cetim=cor('#292934')
 // Da faixa oval junto à testa ao tampo de quatro cantos.
 const perfil=[[.044,.079,.101,1],[.05,.082,.103,1],[.064,.084,.105,.95],[.093,.088,.106,.68],[.118,.091,.106,.49],[.125,.089,.105,.43],[.137,.062,.072,.53],[.149,.001,.001,1]]
 M.grade(perfil.length,64,(u,v,o)=>{
 const [y,w,d,e]=perfil[Math.round(v*(perfil.length-1))],a=u*PI*2,curva=x=>Math.sign(x)*abs(x)**e
 o[0]=w*curva(sin(a));o[1]=y+.003*cos(a*4)*v;o[2]=d*curva(cos(a))-.004
 },(u,v)=>v<.1?borda:preto,null,true)
 // Três abas de tecido engomado com aresta estreita e arredondada.
 for(const a of [PI/4,PI*.75,PI*1.25]){
 M.grade(22,12,(u,v,o)=>{
 let r=.003+.129*v,h=.033*(1-.52*v),ang=2*PI*u
 const z=.141-.011*v+.009*sin(v*PI)+h*cos(ang),b=.006*sin(ang)
 o[0]=(r*sin(a)+b*cos(a))*.924;o[1]=z;o[2]=r*cos(a)-.004-b*sin(a)
 },(u,v)=>cos(u*PI*2)>.79?cetim:preto,null,true)
 }
 M.esfera([0,.189,-.006],[.034,.029,.034],12,24,borda)
 for(let i=0;i<92;i++){
 const t=i*2.4,b=Math.acos(1-1.82*i/92),d=.029+.003*sin(i*23)
 M.esfera([d*cos(t)*sin(b),.19+d*.81*cos(b),d*sin(t)*sin(b)-.006],[.006,.007,.006],5,6,i%4?preto:cetim)
 }
 modeloBarrete=M.pronta();modeloBarrete.name='Barrete preto do celebrante'
 return modeloBarrete
}


// Cria o corpo e devolve quem atualiza a pose. Também serve para os retratos e o guarda-roupa.
function corpo(p,opts,leve,pai){
 const G=new Malha(leve?1500:3400),S=new Malha(700);let VG=null
 const malha=(geo,mat,sombra=true)=>{const m=new T.Mesh(geo,mat);m.matrixAutoUpdate=false;m.receiveShadow=true;m.castShadow=false;m.frustumCulled=false;m.userData.elencoPeca=true;pai.add(m);if(sombra){const s=new T.Mesh(geo,F.matSombra);s.matrixAutoUpdate=false;s.frustumCulled=false;s.renderOrder=-1;s.raycast=()=>{};pai.add(s);m.userData.sombra=s}return m}
 const vazio=new T.BufferGeometry(),civil=opts.role==='fiel',B=malha(vazio,pano(civil?F.tecidoCivil(p):F.tecidoClero())),P=malha(vazio,F.matPele),H=malha(vazio,rosto37),V=malha(vazio,F.matRenda(E.veu(p).preto)),O=malha(vazio,F.matPele),A=malha(vazio,F.matPele),C=malha(bola,luzMat,false),L=malha(bola,boca,false),N=malha(vazio,F.matRenda(E.veu(p).preto),false)
 let trocou=''
 const mostra=(m,v)=>{m.visible=v;if(m.userData.sombra)m.userData.sombra.visible=v}
 const alma={G,S,pecas:[B,P,H,V,O,A,C,L,N],J:null}
 const barrete=opts.role==='padre'||opts.role==='acolito'?malha(barrete21(),F.matPele):null
 if(barrete){alma.pecas.push(barrete);mostra(barrete,false)}
 alma.veste=o=>{
 const J=alma.J=E.vestir(G,S,p,o,leve),k=[o.role,o.fase,o.cor,o.estola,o.modelo,o.conf,o.veu,!!S.n].join()
 const novo=k!==trocou;trocou=k;B.geometry=G.fim(novo);if(B.userData.sombra)B.userData.sombra.geometry=B.geometry
 if(S.n){P.geometry=S.fim(novo);P.userData.sombra.geometry=P.geometry;const peca=o.fase===6?o.role==='padre'?'casula':o.role==='subdiacono'?'tunicela':'dalmatica':'casula';P.material=pano(F.tecidoSacro(o.conf?{...o,cor:o.estola??3,modelo:0}:o,peca))}
 mostra(P,!!S.n);return J
 }
 alma.cabeca=(o,J,giro,baixa,inclina)=>{
 const coberto=!!(p.mulher&&(o.covered||o.veiling!=null&&o.veiling>.3)),com=p.mulher&&(o.veiling!=null?o.veiling>.54:!!o.covered),cap=civil&&temChapeu(p)?chapeuDe(o,p,J):null,h=cabecaDe(p,leve,coberto||!civil&&!!p.cabeca||!!cap&&!cap.na||!!o.semChapeu,!!com)
 H.geometry=h;H.userData.sombra.geometry=h
 const k=p.crianca?1.24:1.09;e1.set(baixa,giro,inclina,'YXZ');q1.setFromEuler(e1);H.matrix.compose(v1.set(...J.cabeca),q1,v2.setScalar(k));H.matrixWorldNeedsUpdate=true
 if(barrete){
 // Na cabeça, na mão do padre ou guardado pelo acólito.
 const b=o.guarda?{na:false,c:J.no(0,.14,.25),q:Q(.35)}:opts.role==='padre'?chapeuDe(o,p,J,true):null
 mostra(barrete,!!b)
 if(b){if(b.na)barrete.matrix.copy(H.matrix);else barrete.matrix.compose(v1.set(...b.c),b.q,v2.setScalar(1.09)).multiply(tmp.makeTranslation(0,-.045,0));barrete.matrixWorldNeedsUpdate=true}
 }
 const r=o.veiling==null?1:suave((o.veiling-.54)/.21)
 mostra(V,!!com);if(com){VG??=new Malha(leve?400:900);V.geometry=F.veu(VG,p,leve,H.matrix,J,r);V.userData.sombra.geometry=V.geometry}
 L.visible=!!o.talk&&!leve;if(L.visible){const R=F.rostoDe(p);L.matrix.copy(H.matrix).multiply(tmp.makeScale(.011,.0048,.004).setPosition(0,-.0575,R.z(0,-.057)+.001))}
 }
 alma.coisas=(o,J,t)=>{
 if(o.segura)return naMao(o,J)
 const pega=o.objeto&&E.pegas[o.objeto],geo=pega&&F.objeto(o.objeto,o)
 mostra(O,!!geo);C.visible=o.objeto==='tocha'
 if(geo){
 const c=o.objeto==='turibulo'?[...J.braco[-1].pulso]:J.no(...ponto(pega.em)),bal=o.objeto==='turibulo'?sin(t*3.1)*.26:0
 O.geometry=geo;O.userData.sombra.geometry=geo;e1.set(o.objeto==='aberto'?-.75:o.objeto==='missal'||o.objeto==='evangeliario'?-.16:bal*.5,o.objeto==='turibulo'?0:0,bal,'YXZ');q1.setFromEuler(e1)
 // O que está nas mãos vai com elas: enquanto sobem para o peito, o objeto sobe junto.
 const alvo=alma.alvo;if(alvo&&o.objeto!=='turibulo')for(let i=0;i<3;i++){let d=0;for(const j of [-1,1])if(alvo[j])d+=(J.braco[j].pulso[i]-alvo[j][i])/2;c[i]+=max(-.3,min(.3,d))}
 if(alma.tem!==o.objeto){alma.tem=o.objeto;alma.desde=t}const cresce=suave(.35+(t-(alma.desde??0))/.3)
 if(o.objeto==='tocha')c[1]=J.braco[1].pulso[1]-.02;else if(o.objeto==='turibulo'){c[1]-=.03;c[2]+=.03}
 O.matrix.compose(v1.set(...c),q1,v2.setScalar(cresce))
 if(C.visible)C.matrix.copy(O.matrix).multiply(tmp.makeScale(.012,.034+.004*sin(t*17),.012).setPosition(0,.7,0))
 }
 const cap=civil&&temChapeu(p)?chapeuDe(o,p,J):null
 if(o.celular){const a=J.braco[-1].pulso,b=J.braco[1].pulso,um=o.maos&&!o.maos[0];A.geometry=F.leva(10);A.userData.sombra.geometry=A.geometry;mostra(A,true);A.matrix.makeRotationY(-PI/2).setPosition(um?a[0]:(a[0]+b[0])/2,(um?a[1]:(a[1]+b[1])/2)+.2,(um?a[2]:(a[2]+b[2])/2)+.06);return finda(o,J)}
 const ac=civil&&!o.covered&&!o.descoberto&&!o.semChapeu&&!(cap?.u>0)&&!o.pray&&!o.sit&&(o.kn||0)<.05&&o.veiling==null&&!leveSem(p.acessorio)?F.leva(p.acessorio):null
 mostra(A,!!ac||!!cap&&!cap.na)
 if(cap&&!cap.na){
 A.geometry=chapeuSolto(p);A.userData.sombra.geometry=A.geometry
 // Andando, o chapéu desce para a mão esquerda; o movimento é gradual.
 let c=cap.c,q=cap.q;if(cap.anda){const w=J.braco[1].pulso;c=[w[0]+.012,w[1]-.2,w[2]+.03];q=Q(0,0,-1.45)}
 const g=alma.cap,novo=!g||cap.u<.95;if(novo)alma.cap={c:new T.Vector3(...c),q:q.clone()};else{g.c.lerp(v1.set(...c),.3);g.q.slerp(q,.3)}
 A.matrix.compose(alma.cap.c,alma.cap.q,v2.setScalar(p.crianca?1.15:1.06))
 }else if(ac){alma.cap=null;A.geometry=ac;A.userData.sombra.geometry=ac;A.matrix.makeTranslation(...J.braco[-1].pulso)}
 finda(o,J)
 }
 const finda=(o,J)=>{
 // O véu ainda nas mãos, antes de pousar na cabeça.
 const u=o.veiling;N.visible=u!=null&&u>.1&&u<.55;if(N.visible){N.geometry=panoMao();const a=J.braco[-1].pulso,b=J.braco[1].pulso,vira=2.75*suave((u-.33)/.17);N.matrix.makeRotationX(vira).multiply(tmp.makeScale(max(.05,abs(b[0]-a[0])),1-.35*suave((u-.4)/.14),1)).setPosition((a[0]+b[0])/2,(a[1]+b[1])/2+.03,(a[2]+b[2])/2+.05)}
 }
 // Hóstia, cálice e cibório ficam presos aos dedos: a posição sai das próprias mãos, nunca do ar.
 const naMao=(o,J)=>{
 const s=o.segura,q=o.pobre?'Prata':'',poeNa=(m,k,c,giro=0)=>{const g=c&&F.objeto(k,o);mostra(m,!!g);if(g){m.geometry=m.userData.sombra.geometry=g;e1.set(giro,0,0,'YXZ');q1.setFromEuler(e1);m.matrix.compose(v1.set(...c),q1,v2.setScalar(1))}}
 // Vale mais a mão que já chegou ao objeto: a outra pode soltar ou vir depois, sem arrastar nada.
 const preso=(p,js)=>{const S=[0,0,0],c=s[p],k=o.escala||1;let W=0;for(const j of js){const g=pegada(p,j,s),b=J.braco[j].pulso,q=[0,1,2].map(i=>b[i]-g.w[i]),w=js.length<2||!c?1:1/(Math.hypot(...q.map((v,i)=>v-c[i]/k))**2+4e-4);W+=w;for(let i=0;i<3;i++)S[i]+=q[i]*w}return S.map(v=>v/W)}
 if(s.vazio){C.visible=N.visible=false;mostra(O,false);mostra(A,false);return}
 C.visible=N.visible=false
 if(s.hostia){poeNa(O,'hostia',preso('hostia',s.so||[-1,1]),-PI/2*(s.vira??1));mostra(A,false)}
 else if(s.oblata){poeNa(O,'oblata',preso('oblata',[-1,1]));mostra(A,false)}
 else if(s.calice){poeNa(O,'calice'+q,preso('calice',s.so||[-1,1]),s.inclina||0);mostra(A,false)}
 else if(s.ostensorio){poeNa(O,'ostensorio',preso('ostensorio',[-1,1]));mostra(A,false)}
 else if(s.ambula){poeNa(O,'ambula'+q,preso('ambula',s.so||[-1,1]));mostra(A,false)}
 else if(s.patena){poeNa(O,'patenaMao',preso('patena',[-1]));mostra(A,false)}
 else{poeNa(O,'ciborio'+q,preso('ciborio',[1]));poeNa(A,'particula',s.particula&&preso('particula',[-1]),PI/2)}
 }
 alma.solta=()=>{G.geo?.dispose();S.geo?.dispose();VG?.geo?.dispose()}
 return alma
}
const leveSem=a=>!a
let panoGeo=null;const panoMao=()=>panoGeo??=new Malha(80).grade(6,10,(u,v,o)=>{o[0]=u-.5;o[1]=-v*.26-.04*sin(u*PI);o[2]=.02*sin(u*14)*v},[1,1,1],[0,1,1,-1]).pronta()

/* Como cada mão pega cada objeto: w é o punho em relação ao objeto; ponta e palma dão a direção dos dedos.
 Hóstia: entre o polegar e o indicador das duas mãos. Cálice: a direita no nó, abaixo da copa, e a esquerda sob o pé. */
function pegada(o,j,s){
 const base=(ponta,palma)=>{const y=F.norma(ponta),d=F.dot(palma,y),z=F.norma(F.add(palma,y,-d));return [F.cruzado(y,z),y,z]}
 // Leva um ponto da mão (no espaço dela) até um ponto do objeto.
 const encosta=(alvo,m,ponta,palma,curva,pinca)=>{const [x,y,z]=base(ponta,palma);return {w:alvo.map((v,i)=>v-x[i]*m[0]-y[i]*m[1]-z[i]*m[2]),f:{ponta,palma,forca:1,curva,pinca}}},P=F.PINCA,T3=[j*P[0],P[1],P[2]]
 if(o==='hostia'){
 // Deitada no corporal, ela é tomada pela borda; ao subir, fica de frente para o crucifixo.
 const u=s?.vira??1,a=PI/2*u,m=(x,y)=>x.map((v,i)=>mix(v,y[i],u));return encosta([j*.032,-.03*sin(a),-.03*cos(a)],T3,m([-j*.5,-.1,.86],[-j*.42,.62,.66]),m([-j*.35,-.9,-.1],[-j*.82,.12,-.42]),.3,1)}
 if(o==='particula')return encosta([0,-.006,-.012],T3,[-j*.22,.1,1],[-j*.45,-.9,.1],.4,1)
 if(o==='patena')return {w:[0,-.012,-.3],f:{ponta:[0,.04,1],palma:[.5,.85,0],forca:1,curva:.6}}
 if(o==='oblata')return encosta([j*.066,.008,-.012],T3,[-j*.3,.3,.95],[-j*.45,.9,0],.35,1)
 if(o==='ambula'&&j<0)return encosta([-.012,-.126,0],[0,.078,.021],[.62,.1,.78],[0,1,-.1],.16,0)
 if(o==='ostensorio')o='calice'
 if(o==='calice'&&j>0)return encosta([.012,-.126,0],[0,.078,.021],[-.62,.1,.78],[0,1,-.1],.16,0)
 if(o==='calice')return encosta([.004,-.03,.002],[0,.088,.038],[.12,.28,.95],[1,.05,.12],.95,1)
 return encosta([0,-.045,0],[0,.088,.038],[-j*.12,.12,1],[-j,0,.05],.95,0)
}
const NO_CABO=[0,.088,.038]
// Onde o cabo passa de verdade: o ponto fechado por cada mão, na posição em que ela está agora.
function caboNasMaos(alma){
 const o=alma.cabo;if(!o||!alma.J)return null
 const p=[0,1].map(i=>{if(o.maos[i]==null)return null;const j=i?1:-1,b=alma.J.braco[j].pulso,f=alma.palmas[j];return f&&b.map((v,k)=>v+f.ponta[k]*NO_CABO[1]+f.palma[k]*NO_CABO[2])})
 return {pontos:p,...o}
}
/* Alvos das mãos para cada situação. */
function maosDe(o,p,J,out,palmas){
 const no=J.no,reza=unit(o.prayer??0),s=o.spread||0,anda=o.walk||0
 for(const j of [-1,1]){
 let m=null,f=null
 if(reza>.01){const a=s*.27;m=no(j*(.021+a),.31+.14*s-.06*unit(o.sit||0),.2);f={ponta:[-j*.02*(1-s),1,.42-.2*s],palma:[-j,0,.0],forca:reza,curva:.03}}
 if(o.sit&&reza<.5){m=[j*.075,J.bacia[1]+.115,J.bacia[2]+.3];f={ponta:[-j*.55,-.12,1],palma:[0,-1,0],forca:1,curva:.25}}
 if(o.display&&!m)m=no(j*.29,-.01,.09)
 if(o.repouso&&!m){m=no(j*.045,.13,.205+j*.012);f={ponta:[-j,-.35,.25],palma:[0,-.1,-1],forca:1,curva:.35}}
 out[j]=m;palmas[j]=f
 }
 const marca=(j,v,f)=>{out[j]=v;palmas[j]=f}
 if(o.veiling!=null){
 // Abre a renda diante do peito, passa por cima da cabeça, pousa e ajeita dos lados.
 const u=o.veiling,f=suave(u/.12)*(1-suave((u-.86)/.14)),c=J.cabeca
 if(f>.02)for(const j of [-1,1]){
 const T3=[[0,no(j*.05,.24,.24)],[.13,no(j*.07,.26,.25)],[.32,no(j*.15,.34,.27)],[.43,[c[0]+j*.19,c[1]+.1,c[2]+.17]],[.54,[c[0]+j*.15,c[1]+.15,c[2]-.0]],[.7,[c[0]+j*.145,c[1]-.02,c[2]+.03]],[.86,no(j*.13,.36,.17)],[1,no(j*.1,.24,.2)]]
 let k=1;while(k<T3.length-1&&T3[k][0]<u)k++;const v=F.lerp(T3[k-1][1],T3[k][1],suave((u-T3[k-1][0])/(T3[k][0]-T3[k-1][0])))
 marca(j,v,{ponta:[-j*.45,.85,.15],palma:[-j,0,-.2],forca:f,curva:.7})
 }
 }
 const pega=o.objeto&&E.pegas[o.objeto]
 if(pega)for(const i of [0,1])marca(i?-1:1,no(...ponto([...pega.maos[i].slice(0,2),pega.maos[i][2]??pega.em[2]])),{ponta:o.objeto==='tocha'?[i?.8:-.8,.1,.5]:o.objeto==='turibulo'?[0,-.5,1]:[i?.75:-.75,.35,.6],palma:o.objeto==='turibulo'?[0,-1,0]:[i?.6:-.6,.6,-.3],forca:1,curva:.75})
 // Livro fechado: uma mão de cada lado, com os dedos subindo pela borda.
 if(o.objeto==='missal'||o.objeto==='evangeliario'){const [x,y,z]=ponto(pega.em),w=o.objeto==='missal'?.1:.11;for(const j of [-1,1])marca(j,no(x+j*w,y-.115,z+.0),{ponta:[-j*.12,1,.12],palma:[-j,-.05,.1],forca:1,curva:.34})}
 if(o.objeto==='aberto')for(const j of [-1,1])marca(j,no(j*.15,.23,.27),{ponta:[-j*.45,.2,1],palma:[-j*.2,1,0],forca:1,curva:.3})
 if(o.maos)for(const i of [0,1])if(o.maos[i])marca(i?-1:1,no(...ponto(o.maos[i])),{ponta:o.maos[i][1]<5?[.35,1,-.1]:[i?.5:-.5,.75,.5],palma:[i?1:-1,.1,-.2],forca:1,curva:.12})
 // Cabo da vassoura: a direção dos dedos sai do próprio cabo, e a mão fecha em volta dele.
 if(o.cabo){const {de,ate,maos}=o.cabo,d=F.norma(F.sub(ate,de));for(const j of [-1,1]){const l=maos[j<0?0:1];if(l==null)continue
 const lado=[-j,0,.12],z=F.norma(F.add(lado,d,-F.dot(lado,d)));let y=F.norma(F.cruzado(d,z));if(y[2]<0)y=y.map(v=>-v);const c=F.add(de,d,l)
 marca(j,c.map((v,i)=>v-y[i]*NO_CABO[1]-z[i]*NO_CABO[2]),{ponta:y,palma:z,forca:1,curva:.95})}}
 if(o.erro)marca(-1,no(-.13,.72,.13),{ponta:[.7,.7,-.1],palma:[.4,0,-1],forca:1,curva:.3})
 if(o.segura){const s=o.segura,k=o.escala||1,pega=(p,c,js)=>{for(const j of js){const g=pegada(p,j,s);marca(j,F.add(c.map(v=>v/k),g.w),g.f)}};if(s.hostia)pega('hostia',s.hostia,s.so||[-1,1]);if(s.oblata)pega('oblata',s.oblata,[-1,1]);if(s.calice)pega('calice',s.calice,s.so||[-1,1]);if(s.ostensorio)pega('ostensorio',s.ostensorio,[-1,1]);if(s.ciborio)pega('ciborio',s.ciborio,[1]);if(s.patena)pega('patena',s.patena,[-1]);if(s.ambula)pega('ambula',s.ambula,s.so||[-1,1]);if(s.particula)pega('particula',s.particula,[-1])}
 const cap=p.mulher||o.role!=='fiel'?null:temChapeu(p)&&chapeuDe(o,p,J)
 if(cap&&cap.u>0&&!(o.maos||[])[0]){const c=cap.c,l=cap.larg*1.06
 if(!cap.anda)for(const j of [-1,1]){if(j>0?cap.u<.8:o.maos?.[1])continue
 marca(j,cap.senta?[c[0]+j*(l-.03),c[1]+.03,c[2]-.1]:cap.u<.95&&j<0?[c[0]-l-.012,c[1]-.05-.03*(1-cap.v),c[2]-.03]:[c[0]+j*(l+.008),c[1]-.05,c[2]-.05],{ponta:cap.senta?[-j*.3,-.15,1]:[-j*.35,.75,.5],palma:cap.senta?[0,-1,0]:[-j,-.1,.25],forca:min(1,cap.u*4),curva:.75})}}
 const bar=o.role==='padre'&&o.tira!=null?chapeuDe(o,p,J,true):null
 if(bar){const c=bar.c;marca(-1,[c[0]-.1,c[1]+.15,c[2]-.07],{ponta:[.8,-.05,.45],palma:[.15,-1,.05],forca:1,curva:.7})}
 if(o.guarda)for(const j of [-1,1])marca(j,no(j*.115,.07,.17),{ponta:[-j*.35,.5,.8],palma:[-j,.2,.1],forca:1,curva:.6})
 if(o.role==='padre'&&o.canonico)for(const j of [-1,1])if(palmas[j]&&out[j]&&!o.objeto&&!o.segura)palmas[j]={...palmas[j],pinca:1}
 if(o.alvos)for(const i of [0,1])if(o.alvos[i]){const [x,y,z]=o.alvos[i];marca(i?-1:1,[-x,y,z],o.apoia?{ponta:[i?.2:-.2,.02,1],palma:[0,-1,.05],forca:1,curva:.06,pinca:o.canonico?1:0}:{ponta:[i?.25:-.25,.45,1],palma:[i?1:-1,.25,0],forca:1,curva:.35})}
}
function ator(kind,id=0,parent=root,extra=false){
 const padre=kind===1||kind===3||kind>4,server=kind===2,p=kind>4?E.visitantes[kind-5].p:padre?E.estado().padre:server?E.fiel(id):Vestes48.pessoa(id,E.fiel(id))
 const g=new T.Group(),bob=new T.Group(),head=new T.Object3D();parent.add(g);g.add(bob)
 const escala=(server?1.7:padre?1.86:1.78*p.altura)/ALTO;bob.scale.setScalar(escala)
 const opts={barrete:false,covered:!extra&&!padre&&!server&&(room||cinema||yard()),descoberto:kind===0||!padre&&!server&&(room||cinema&&!extra),role:kind===5?'diacono':kind===6?'subdiacono':padre||p.clero?'padre':server?'acolito':'fiel',fase:kind===1||kind>4?6:0,...E.roupa(),comungante:kind===4&&id===0&&!extra,conf:kind===3&&cinema}
 const alma=corpo(p,opts,extra||kind===0,bob),semente=E.hash(p.seed)%100
 let targets=[],stamp=0,ultima=0,chave='',prayer=null,weight=0,phase=0,walkStamp=0,lastDistance=0,primeira=true
 const pulso={},palmas={},alvo={},giro={olha:0,baixa:0,q:0}
 const suaviza=(a,b,dt,v)=>a+(b-a)*(1-Math.exp(-dt*v))
 function atualiza(t,perto){
 const cont=[opts.barrete,opts.tira,opts.guarda,opts.celular,opts.canonico,opts.chapeu,opts.descoberto,opts.objeto,opts.veu,opts.barra,opts.erro,opts.covered,opts.veiling,opts.kn,opts.walk,opts.phase,opts.bow,opts.spread,opts.sit,opts.tomba,opts.cabeca,opts.ergue,opts.pray,opts.talk,opts.maos?.join(),targets.join(),head.rotation.y,opts.look,opts.agacha,opts.semChapeu,opts.cabo&&[...opts.cabo.de,...opts.cabo.ate].map(x=>x.toFixed(3)).join(),opts.segura&&Object.entries(opts.segura).map(([k,v])=>k+(v.map?v.map(x=>x.toFixed(3)):v)).join()].map(v=>typeof v==='number'?Math.round(v*60):v).join('/')
 const parado=cont===chave;if(!parado){chave=cont;calma=t}
 // Quem está parado continua respirando, mas com menos frequência.
 const folga=primeira?0:t-calma<.6?extra?.03:kind===0?.045:0:kind===0||extra?.16:.05
 if(t-ultima<folga)return;ultima=t
 const dt=min(.12,t-stamp||.016);stamp=t
 const fold=opts.pray?1:0;prayer=prayer==null?fold:suaviza(prayer,fold,dt,6)
 const repouso=!opts.walk&&!opts.pray&&!opts.sit&&!(opts.kn>.05)&&!opts.objeto&&(padre||semente%3===0&&!p.acessorio)
 giro.q=suaviza(giro.q,(opts.walk||opts.kn||opts.sit)?0:sin(t*.21+semente)>0?.9:-.9,dt,1.6)
 const o={...opts,escala,time:t+semente*.51,prayer,quadril:giro.q,repouso,alvos:targets.some(Boolean)?targets.map(a=>a&&a.map(v=>v/escala)):null}
 if(opts.sit)o.sit=opts.sit
 o.talk=(opts.canta||opts.talk||kind===1&&!!targets[1]&&!targets[0])&&sin(t*13)>-.2
 // Primeiro o esqueleto sem mãos marcadas, para saber onde estão o peito e os ombros.
 const J0=F.esqueleto(p,{...o,maosEm:null});maosDe(o,p,J0,alvo,palmas);const em={}
 for(const j of [-1,1]){
 const livre=J0.braco[j].pulso,m=alvo[j],v=primeira?1:1-Math.exp(-dt*(opts.cabo?60:opts.segura?opts.segura.vazio?11:26:targets.length||opts.maos?15:8))
 if(m){pulso[j]=pulso[j]?F.lerp(pulso[j],m,v):F.lerp(livre,m,primeira?1:v);em[j]=pulso[j]}
 else if(pulso[j]){pulso[j]=F.lerp(pulso[j],livre,v);if(Math.hypot(...F.sub(pulso[j],livre))<.02)pulso[j]=null;else em[j]=pulso[j]}
 }
 o.maosEm=em;o.palmas=palmas;alma.palmas=palmas;alma.alvo={...alvo};alma.cabo=opts.cabo
 const J=alma.veste(o)
 const olha=head.rotation.y+(opts.look||0)+(opts.walk?0:.13*sin(t*.43+semente)*(opts.kn>.3?.2:1)),baixa=(opts.bow||0)*.5-(opts.ergue||0)+(prayer>.5&&!padre?.16:.05)*(kind===0&&opts.sit?.5:1)+(opts.comungante?-.4*(opts.kn||0):0)+(opts.kn>.5&&!opts.comungante?.12:0)+.025*sin(t*.9+semente)+(o.talk?.02*sin(t*9):0)
 giro.olha=primeira?olha:suaviza(giro.olha,olha,dt,7);giro.baixa=primeira?baixa:suaviza(giro.baixa,baixa,dt,7)
 alma.cabeca(o,J,J.giro*.3+giro.olha,giro.baixa,(opts.cabeca||0)+.02*sin(t*.6+semente));alma.coisas(o,J,t)
 // Banco com altura fixa: o assento encontra o corpo em qualquer estatura.
 bob.position.y=(opts.sit||0)*max(0,.6-.6*escala);bob.rotation.z=opts.tomba||0;primeira=false
 }
 let calma=0
 function pose(kn=0,lift=1,bow=0,passo=0,motion=0,spread=0){
 targets=[];head.rotation.y=0
 const sit=passo===true
 Object.assign(opts,{kn,bow,phase:sit?0:passo,walk:motion,spread,sit:sit?1:0,pray:kind===2||kind===1||kind===4&&!extra||kind===0&&!sit||extra&&!!(kn>.3||room&&motion<.2)})
 }
 g.userData.walk8=moving=>{
 const now=performance.now()*.001,dt=min(.09,now-walkStamp),travel=max(0,walkTime-lastDistance),goal=moving&&travel>.0001?1:0
 phase+=min(travel,dt*11);weight=suaviza(weight,goal,dt,goal?14:11);g.userData.transition=weight>.02&&!goal;walkStamp=now;lastDistance=walkTime
 pose(0,1,0,phase,weight<.012?0:weight)
 }
 const eu={g,alma,atualiza,escala};atores.add(eu)
 g.userData.elenco={id,kind,opts,alma,dispose(){atores.delete(eu);alma.solta()}}
 pose();return {g,pose,reach(i,x,y,z){targets[i]=[x,y,z]},head,show(){},opts,alma,
 // Lugar da boca no mundo, para a Comunhão.
 boca(){g.updateMatrix();bob.updateMatrix();return new T.Vector3(0,-.056,.098).applyMatrix4(alma.pecas[2].matrix).applyMatrix4(bob.matrix).applyMatrix4(g.matrix)}}
}
// Antes de cada quadro: atualiza quem está à vista e projeta a sombra de cada um na direção do sol.
const aVista=g=>{for(let a=g;a;a=a.parent){if(!a.visible)return false;if(a.isScene)return true}return false}
function prepara(renderer,cena,camera){
 const t=performance.now()*.001;sol.copy(sun.position).sub(sun.target.position).normalize()
 visao.setFromProjectionMatrix(tmp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 const kx=-sol.x/sol.y,kz=-sol.z/sol.y;F.matSombra.opacity=.07+.15*unit((sun.intensity-.3)/1.6)
 for(const a of atores){
 if(!aVista(a.g))continue
 const w=a.g.matrixWorld.elements;esf.center.set(w[12],w[13]+1,w[14]);esf.radius=2.2;if(!visao.intersectsSphere(esf))continue
 a.atualiza(t);a.g.children[0].updateMatrix();a.g.children[0].matrixWorld.multiplyMatrices(a.g.matrixWorld,a.g.children[0].matrix)
 const h=w[13]+.012;proj.set(1,kx,0,-kx*h, 0,0,0,h, 0,kz,1,-kz*h, 0,0,0,1)
 for(const m of a.alma.pecas){m.matrixWorld.multiplyMatrices(a.g.children[0].matrixWorld,m.matrix);const s=m.userData.sombra;if(s)s.matrixWorld.multiplyMatrices(proj,m.matrixWorld)}
 }
}
/* Retratos e guarda-roupa: a mesma figura das cenas, num estúdio próprio. */
let estudio=null;const modelos=new Map()
function render(canvas,p,op={}){
 const o={role:'fiel',fase:6,cor:1,modelo:0,kn:0,walk:0,phase:0,angle:0,time:0,bow:0,spread:0,...op},w=canvas.width,h=canvas.height
 if(!estudio){
 const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}),c=new T.Scene(),luz=new T.DirectionalLight(0xfff0d8,1.9),fundo=new T.DirectionalLight(0xcfdcff,.5);luz.position.set(-2.4,3.4,4);fundo.position.set(3,2,-3)
 c.add(luz,fundo,new T.HemisphereLight(0xfff8ee,0xd9b48f,1.5));estudio={r,c,cam:new T.OrthographicCamera(-1,1,1,-1,.1,20)}
 }
 const {r,c,cam:olho}=estudio,k=JSON.stringify(p)+o.role;let m=modelos.get(k)
 if(m)modelos.delete(k);else{const g=new T.Group();m={g,a:corpo(p,o,false,g)};c.add(g);if(modelos.size>5){const [x,y]=modelos.entries().next().value;modelos.delete(x);y.a.solta();y.g.removeFromParent()}}
 modelos.set(k,m);for(const x of modelos.values())x.g.visible=x===m
 for(const x of m.a.pecas)if(x.userData.sombra)x.userData.sombra.visible=false
 o.covered??=!!p.mulher&&[1,2].includes(p.cabeca)&&o.veiling==null;o.prayer??=o.pray||o.role==='acolito'?1:0;o.repouso=o.portrait&&!o.objeto
 const alvo={},palmas={};maosDe(o,p,F.esqueleto(p,o),alvo,palmas);o.maosEm=alvo;o.palmas=palmas
 const J=m.a.veste(o);m.a.cabeca(o,J,o.virar||0,o.portrait?(o.baixar||0):.04+o.prayer*.1,o.inclinar||0);m.a.coisas(o,J,o.time)
 for(const x of m.a.pecas)if(x.userData.sombra)x.userData.sombra.visible=false
 m.g.rotation.y=o.angle;m.g.scale.setScalar(o.portrait?1:min(1.03,p.altura||1))
 const alto=o.portrait?(o.enquadrar||(o.barrete?.545:p.crianca?.5:.47)):2.16,y=o.portrait?J.cabeca[1]+(o.barrete?.005:(o.centroY??-.035)):-.038+1.08,l=alto*w/h
 Object.assign(olho,{left:-l/2,right:l/2,top:alto/2,bottom:-alto/2});olho.position.set(0,y+(o.portrait?(o.alturaFoto??.12):.7),6);olho.lookAt(0,y,0);olho.updateProjectionMatrix()
 if(r.domElement.width!==w||r.domElement.height!==h)r.setSize(w,h,false)
 r.render(c,olho);const g=canvas.getContext('2d');g.clearRect(0,0,w,h);g.drawImage(r.domElement,0,0)
}
Object.assign(E,{barrete:barrete21,render3d:render,ator3d:ator,corpo3d:corpo,maosDe,caboNasMaos,atores3d:atores,prepara3d:prepara})
})(Elenco)
