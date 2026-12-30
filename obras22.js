// Obras com tempo: o edifício sobe atrás do andaime, com gente trabalhando, e as reformas seguem o mesmo caminho.
const duracao22={casa:75,sala:90,retiro:100,estacionamento:60,parque:60,horta:30,pergola:30,oficina:80,lojinha:45,fonte:25,poco:25,cruz:20}
const listaObras22=()=>(studio?studio.base:s).obras??=[]
const emObra22=id=>listaObras22().find(o=>o.id===id)
const andamento22=id=>{const o=emObra22(id);return o?clamp(1-o.f/o.t,.02,1):1}
// Enquanto reforma, o edifício vale pelo nível antigo; se é novo, ainda não funciona.
const nivel22=a=>{const o=emObra22(a.id);return o&&!o.capa?o.de:a.lv||0}
const pede22=(k,l)=>k==='estacionamento'?l+3:k==='oficina'?4+l*4:k==='lojinha'?10+l*3:l*2
function trava22(a){
 const l=(a.lv||0)+1;if(emObra22(a.id))return 'Espere a obra terminar.'
 return unlocked(pede22(a.type,l))?'':'Libera no nível '+pede22(a.type,l)+' do padre.'
}
function novas22(antes,agora){
 const lista=agora.obras??=[],era=new Map(antes.items.map(a=>[a.id,a]));let n=0
 const abre=o=>{const i=lista.findIndex(q=>q.id===o.id);if(i>=0){if(lista[i].de<0)o.de=-1;lista.splice(i,1)}lista.push(o);n++}
 for(const a of agora.items){
 const t=duracao22[a.type];if(!t)continue
 const b=era.get(a.id);if(!b&&!antes.stock?.[a.type])abre({id:a.id,t,f:t,de:-1})
 else if(b&&(a.lv||0)>(b.lv||0)){const T=Math.round(t*(.6+.15*(a.lv||0)));abre({id:a.id,t:T,f:T,de:b.lv||0})}
 }
 const vias=new Set((antes.vias||[]).map(v=>v.id));for(const v of agora.vias||[])if(!vias.has(v.id)&&!lista.some(o=>o.id===v.id)){const c=v.pts.slice(1).reduce((n,p,i)=>n+Math.hypot(p[0]-v.pts[i][0],p[1]-v.pts[i][1]),0),T=Math.round(clamp(6+c*.9*Math.sqrt(v.w/2),8,45));abre({id:v.id,via:1,t:T,f:T,de:-1})}
 const casca=x=>JSON.stringify([x.design,x.blocks,x.stage]);if(!agora.ch?.story?.house&&antes.stage!=null&&casca(antes)!==casca(agora)&&antes.obraIgreja22)abre({id:0,capa:1,t:45,f:45,de:0});delete antes.obraIgreja22
 agora.obrasDia=agora.day;return n
}
const aplica22a=aplica20;aplica20=function(c){
 const t=studio;s.obras=clone11(listaObras22());if(t.mode==='structure'&&c>=150)t.base.obraIgreja22=true
 const n=novas22(t.base,s);aplica22a(c);if(n&&t.mode==='objects')draw11()
}
const leave22a=leave11;leave11=function(commit=false){
 const t=studio;if(commit){s.obras=clone11(listaObras22());if(t.mode==='structure')t.base.obraIgreja22=true;novas22(t.base,s)}
 leave22a(commit)
}
function evolui22(a){
 const e=evolution11[a.type],l=(a.lv||0)+1,c=discount14(e[1][l]),porque=trava22(a);if(porque)return note(porque)
 if(!canPay(c))return note('Faltam '+cash(c-s.funds)+' para a reforma.')
 spend(c);const T=Math.round(duracao22[a.type]*(.6+.15*l));listaObras22().push({id:a.id,t:T,f:T,de:a.lv||0});s.obrasDia=s.day;a.lv=l;sound15('good');done('A reforma começou • −'+cash(c),true)
}
const inspect22a=inspect11;inspect11=function(a){
 inspect22a(a);const o=emObra22(a.id),e=evolution11[a.type],l=a.lv||0,p=D.querySelector('.stack');if(!p)return
 let h='';if(o&&!o.capa)h=card(o.de<0?'Em construção':'Em reforma','Pronto em '+tempo22(o.f)+'. O pessoal já está trabalhando.')
 else if(e&&duracao22[a.type])h='<div class=niveis22>'+e[0].map((n,i)=>'<span class="'+(i<l?'foi':i===l?'on':'')+'"><b>'+(i+1)+'</b>'+n+'</span>').join('')+'</div>'+(l+1<e[0].length?btn(icon(trava22(a)?'lock':'hammer')+'Evoluir para '+e[0][l+1]+' • '+(trava22(a)||cash(discount14(e[1][l+1]))),()=>evolui22(a),'gold'):'')
 p.insertAdjacentHTML('afterbegin',h);icons()
}
const tempo22=f=>f>=60?Math.floor(f/60)+' min '+String(Math.round(f%60)).padStart(2,'0')+' s':Math.ceil(f)+' s'

// ---------- Relógio das obras ----------
let bate22=performance.now(),guarda22=0
setInterval(()=>{
 const agora=performance.now(),dt=Math.min(1,(agora-bate22)/1000);bate22=agora
 const l=listaObras22();if(!l.length||document.hidden)return
 const base=studio?studio.base:s,dia=base.obrasDia!=null&&base.obrasDia!==base.day
 for(const o of l)o.f=dia?0:o.f-dt
 const vivos=new Set([0,...s.items.map(a=>a.id),...vias22().map(v=>v.id),...base.items.map(a=>a.id),...(base.vias||[]).map(v=>v.id)]),prontas=l.filter(o=>o.f<=0),sumiu=l.filter(o=>!vivos.has(o.id))
 if(!prontas.length&&!sumiu.length){if(agora>guarda22&&!studio){guarda22=agora+6000;save()}return}
 base.obras=l.filter(o=>o.f>0&&vivos.has(o.id));if(studio)s.obras=base.obras
 const n=prontas.filter(o=>vivos.has(o.id));if(n.length){
 const nome=o=>o.via?'Caminho':o.capa?'Igreja':defs[base.items.find(a=>a.id===o.id)?.type]?.[0]||'Obra'
 sound15('level');note(n.length>1?n.length+' obras prontas!':nome(n[0])+(n[0].de>=0||n[0].capa?': reforma pronta!':': obra pronta!'))
 }
 if(!studio)save();else{const t=studio,casa=s;s=t.base;studio=null;save();studio=t;s=casa}
 if(studio){if(!studio.stroke&&!studio.drag&&!studio.plan)draw11()}else if(!cinema&&!workshopActive&&!room&&!yard())rebuild()
},250)

// ---------- Canteiro na tela ----------
let canteiro22=[],barras22=null
const planoY22=()=>new T.Plane(new V(0,-1,0),0)
function recorta22(g,plano,lista){
 gl.localClippingEnabled=true
 g.traverse(m=>{if(!m.material||m.userData.elencoPeca)return;const a=m.material,b=a.clone();b.onBeforeCompile=a.onBeforeCompile;b.customProgramCacheKey=a.customProgramCacheKey;b.clippingPlanes=[plano];b.clipShadows=true;m.material=b;lista.push(b)})
}
function altura22(g){
 const box=new T.Box3(),m=new T.Matrix4(),b=new T.Box3();g.traverse(o=>{if(!o.isInstancedMesh)return;o.geometry.computeBoundingBox();for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);box.union(b.copy(o.geometry.boundingBox).applyMatrix4(m))}});return Math.max(.3,box.max.y)
}
function desmonta22(){
 for(const c of canteiro22){for(const m of c.mats)m.dispose();for(const w of c.gente)discard(w.f.g);for(const g of c.grupos)discard(g)}
 canteiro22=[];if(barras22)barras22.textContent=''
}
function andaime22(x,z,w,d,H){
 start();const n=Math.max(1,Math.ceil(H/1.9)),pau=0xb98b52,tab=0xd0a566
 for(const [cx,cz,L,r] of [[x,z+d/2+.55,w+1.5,0],[x,z-d/2-.55,w+1.5,0],[x-w/2-.55,z,d+.4,1],[x+w/2+.55,z,d+.4,1]])local12(cx,0,cz,r,()=>{
 const p=Math.max(1,Math.round(L/2.1));for(let i=0;i<=p;i++)for(const j of [-.3,.3])B(-L/2+L*i/p,(n*1.9+.9)/2,j,.09,n*1.9+.9,.09,pau)
 for(let k=1;k<=n;k++){B(0,k*1.9,0,L,.07,.66,tab,true);B(0,k*1.9+.75,.3,L,.06,.06,pau);for(let i=0;i<p;i++)if((i+k)%2)beam(-L/2+L*i/p,(k-1)*1.9+.1,.3,-L/2+L*(i+1)/p,k*1.9,.3,.055,pau)}
 })
 return bake()
}
function pilhas22(x,z){
 start();for(let k=0;k<4;k++)B(x,.09+k*.13,z,2.1-k*.1,.11,.62-k*.05,k%2?0xc79a5b:0xb98b52,true,0,.08*(k%2))
 for(let k=0;k<11;k++)B(x+1.75+(k%4)*.27-.4,.1+Math.floor(k/4)*.18,z+.1*(k%3),.25,.16,.5,k%3?0xb5603f:0xa5563a,true)
 O(x-1.75,.12,z+.1,1.15,.55,.9,0xd9c79c);C(x+.2,.22,z+1,.5,.42,.5,0x5f6d74,true)
 return bake()
}
const MT22=(()=>{let r=null;const mat=c=>new T.MeshLambertMaterial({color:c}),cx=(w,h,d,c,x=0,y=0,z=0)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);m.castShadow=true;return m},gr=(...a)=>{const g=new T.Group();g.add(...a);return g}
 return ()=>r??={martelo:()=>gr(cx(.035,.36,.035,0x9b6b3a,0,.13,0),cx(.075,.085,.2,0x59626a,0,.3,.02)),tabua:()=>gr(cx(.16,.05,2.2,0xc79a5b)),pa:()=>gr(cx(.04,1.05,.04,0x9b6b3a,0,-.2,0),cx(.24,.3,.04,0x6a747b,0,-.82,0)),balde:()=>gr(cx(.2,.22,.2,0x6a8790,0,-.2,0)),colher:()=>gr(cx(.1,.02,.18,0x9aa4a9,0,-.02,.12),cx(.03,.03,.12,0x9b6b3a))}})()
function homem22(i,x,z,papel){
 const l=s.ch.people.map((p,k)=>k).filter(k=>!woman15(k)&&k%9!==4&&!acolytes15.includes(k)),f=figure(4,l[(i*7+3)%l.length],root,true)
 const usa={martela:'martelo',alto:'martelo',carrega:'tabua',cava:'pa',assenta:'colher'}[papel],ferr=usa&&MT22()[usa]();if(ferr)f.g.children[0].add(ferr)
 return {f,x,z,y:0,a:0,papel,ferr,fase:i*1.7,passo:0,ida:true,espera:0,rota:null}
}
function anda22(w,X,Z,dt,v=1.25){const dx=X-w.x,dz=Z-w.z,n=Math.hypot(dx,dz);if(n<.06)return true;const q=Math.min(n,v*dt);w.x+=dx/n*q;w.z+=dz/n*q;w.a=Math.atan2(dx,dz);w.passo+=q*5.2;w.mov=1;return false}
function trabalha22(c,w,t,dt){
 const o=w.f.opts;w.mov=0;let kn=0,bow=0,m=null;const u=(t*1.25+w.fase)%1,golpe=u<.62?u/.62:1-(u-.62)/.38,bateu=u>=.96&&!w.bateu;w.bateu=u>=.96
 if(w.papel==='martela'||w.papel==='alto'){
 if(w.papel==='alto'){w.y=c.piso;const alvo=c.x+Math.sin(t*.13+w.fase)*c.w*.36;if(Math.abs(alvo-w.x)>.8)w.vai=alvo;if(w.vai!=null){if(anda22(w,w.vai,w.z,dt,.9))w.vai=null}else w.a=w.olha}else w.a=w.olha
 if(!w.mov){m=[[-7,50,30],[11,56-golpe*66,30-golpe*12]];bow=.16-.1*golpe}
 w.ferr.rotation.x=1.25-golpe*1.5;if(bateu)poeira22(c,w.x+Math.sin(w.a)*.55,w.y+.95,w.z+Math.cos(w.a)*.55,.5)
 }else if(w.papel==='carrega'){
 const p=w.ida?c.pilha:c.entrega;if(w.espera>0){w.espera-=dt;bow=.55;if(w.espera<=0){w.ida=!w.ida;w.ferr.visible=!w.ida}}
 else if(w.rota?.length){if(anda22(w,...w.rota[0],dt,w.ida?1.45:1.15))w.rota.shift();if(!w.rota.length)w.espera=.8}else w.rota=w.ida?[[c.canto[0],c.canto[1]],p]:[[c.canto[0],c.canto[1]],p]
 m=w.ida||w.espera>0?null:[[-2,16,18],[16,4,12]]
 }else if(w.papel==='cava'){w.a=w.olha;m=[[-6,54+golpe*8,30],[8,72-golpe*26,34]];bow=.42-.2*golpe;w.ferr.rotation.x=.5-golpe*.5;if(bateu)poeira22(c,w.x+Math.sin(w.a)*.8,.1,w.z+Math.cos(w.a)*.8,.8)}
 else if(w.papel==='assenta'){kn=1;bow=.5;m=[[-10,74,30],[8+10*Math.sin(t*5),78,32]];if(bateu)poeira22(c,w.x+Math.sin(w.a)*.5,.08,w.z+Math.cos(w.a)*.5,.5)}
 o.maos=m;w.f.g.position.set(w.x,w.y+floor9(w.x,w.z)*(w.y?0:1),w.z);w.f.g.rotation.y=w.a;w.f.pose(kn,1,bow,w.passo,w.mov)
 const J=w.f.alma?.J;if(J&&w.ferr){const p=J.braco[1].pulso;if(w.papel==='carrega')w.ferr.position.set(-.2,1.46,.05);else w.ferr.position.set(p[0],p[1]-.03,p[2]+.05)}
}
const po22=[];const poGeo22=new T.IcosahedronGeometry(.5,1)
function poeira22(c,x,y,z,k=1){
 if(po22.length>26)return;for(let i=0;i<2;i++){const m=new T.Mesh(poGeo22,new T.MeshBasicMaterial({color:0xe6d6b4,transparent:true,opacity:.5,depthWrite:false}));m.position.set(x+(Math.random()-.5)*.3,y,z+(Math.random()-.5)*.3);root.add(m);po22.push({m,t:0,k:k*(.7+Math.random()*.6),vx:(Math.random()-.5)*.5,vz:(Math.random()-.5)*.5})}
 if(!studio&&!D.open&&c.perto&&Math.random()<.35)tone15(300+Math.random()*90,.03,'square',.012)
}
function monta22(){
 desmonta22();if(room||yard()||studio&&(studio.view!=='out'||studio.plan||studio.isolate||studio.mode==='structure'))return
 for(const [n,o] of listaObras22().entries()){
 const c={o,mats:[],gente:[],grupos:[],piso:0,passoVia:-1}
 if(o.via){
 c.v=vias22().find(v=>v.id===o.id);if(!c.v)continue
 c.tr=[...trechos22([c.v])];c.total=c.tr.reduce((n,t)=>n+t.c,0);c.H=.4;c.x=c.tr[0].x;c.z=c.tr[0].z
 c.gente=[homem22(n*5,c.x,c.z,'assenta'),homem22(n*5+1,c.x,c.z,'cava')]
 }else{
 const a=s.items.find(b=>b.id===o.id),g=objs.find(g=>g.userData.item?.id===o.id);if(!a||!g)continue
 const [w,d]=size(a);Object.assign(c,{a,g,x:a.x,z:a.z,w,d,H:altura22(g)})
 if(o.capa){const [X,Z,W,Q]=rectangles11(a)[0];Object.assign(c,{x:X,z:Z,w:W-.3,d:Q-.3,H:Math.min(c.H,7)})}
 c.baixo=c.H<2.2
 if(!o.capa){
 c.p=c.baixo?new T.Plane(new V(-1,0,0),0):planoY22();recorta22(g,c.p,c.mats)
 if(o.de>=0){start();furniture(a.type,{...a,lv:o.de});const v=bake(a.x,a.z,a.r);c.grupos.push(v);c.q=c.baixo?new T.Plane(new V(1,0,0),0):new T.Plane(new V(0,1,0),0);recorta22(v,c.q,c.mats);c.H=Math.max(c.H,c.baixo?0:altura22(v))}
 }
 if(!c.baixo){c.andaime=andaime22(c.x,c.z,c.w,c.d,c.H*.92);c.grupos.push(c.andaime);c.pa=planoY22();recorta22(c.andaime,c.pa,c.mats)}
 const frente=c.z+c.d/2+(c.baixo?1:2),esq=c.x-c.w/2-(c.baixo?1:1.9);c.pilha=[c.x+c.w*.28,frente+1.35];c.canto=[esq,frente+.2];c.entrega=[esq+.2,c.z];c.grupos.push(pilhas22(c.x+c.w*.28,frente+2.1))
 const grande=c.w*c.d>14,A=homem22(n*5,c.x-c.w*.22,frente+.5,'martela');A.olha=.55;c.gente.push(A)
 start();B(A.x+Math.sin(.55)*.62,.72,A.z+Math.cos(.55)*.62,1.5,.09,.42,0xc79a5b,true,0,.55);for(const j of [-.6,.6])B(A.x+Math.sin(.55)*.62+j*Math.cos(.55),.35,A.z+Math.cos(.55)*.62-j*Math.sin(.55),.08,.7,.34,0x9b6b3a);c.grupos.push(bake())
 if(!c.baixo){const E=homem22(n*5+1,c.x,c.z+c.d/2+.62,'alto');E.olha=Math.PI;c.gente.push(E)}
 if(grande)c.gente.push(homem22(n*5+2,...c.pilha,'carrega'));if(grande||c.baixo){const F=homem22(n*5+3,esq-.3,c.z+c.d*.3,'cava');F.olha=Math.PI/2+.25;c.gente.push(F)}
 for(const w of c.gente)if(w.papel==='carrega')w.ferr.visible=false
 }
 canteiro22.push(c)
 }
 if(canteiro22.length)atualiza22(performance.now(),.016,true)
}
function atualiza22(t,dt,tudo){
 const T0=t*.001
 for(const c of canteiro22){
 const u=clamp(1-c.o.f/c.o.t,0,1)
 if(c.v){
 const feito=Math.max(.04,u),k=Math.floor(feito*c.total/.7);if(k!==c.passoVia){c.passoVia=k;const g=c.pista;start();const sm=seed;seed=4711;calca22(c.v,feito);seed=sm;c.pista=bake();c.grupos.push(c.pista);if(g){c.grupos.splice(c.grupos.indexOf(g),1);discard(g)}gl.shadowMap.needsUpdate=true}
 let r=feito*c.total,q=c.tr[0];for(const s0 of c.tr){q=s0;if(r<=s0.c)break;r-=s0.c}r=Math.min(r,q.c);const ux=(q.X-q.x)/q.c,uz=(q.Z-q.z)/q.c,[A,F]=c.gente
 A.x=q.x+ux*(r+.45)-uz*.2;A.z=q.z+uz*(r+.45)+ux*.2;A.a=Math.atan2(-ux,-uz);F.x=q.x+ux*(r+1.7)+uz*.5;F.z=q.z+uz*(r+1.7)-ux*.5;F.olha=Math.atan2(-ux,-uz)-.5
 c.bx=A.x;c.bz=A.z
 }else{
 // O fim da obra recolhe o andaime de cima para baixo.
 const sobe=clamp(u/.9,0,1),h=.28+(c.H+.05)*sobe
 if(c.p){if(c.baixo){const X=c.x-c.w/2-.5+(c.w+1)*sobe;c.p.constant=X;if(c.q)c.q.constant=-X}else{c.p.constant=h;if(c.q)c.q.constant=-h}}
 if(c.pa)c.pa.constant=u>.9?(c.H+2.4)*(1-(u-.9)/.1):Math.min(c.H*.92+2.9,(c.o.capa?c.H:h)+2)
 c.piso=c.baixo?0:Math.min(Math.max(0,Math.ceil(c.H*.92/1.9)),Math.max(0,Math.floor((c.o.capa?c.H*(.3+.6*sobe):h)/1.9)))*1.9+(h>1.9||c.o.capa?.04:0);if(u>.9)c.piso=0
 const alto=c.gente.find(w=>w.papel==='alto');if(alto)alto.z=c.z+c.d/2+(c.piso?.55:1.25)
 c.bx=c.x;c.bz=c.z
 }
 const v=new V(c.bx,1,c.bz).project(cam);c.perto=Math.abs(v.x)<1&&Math.abs(v.y)<1
 if(c.perto||tudo)for(const w of c.gente)trabalha22(c,w,T0,dt)
 }
 for(let i=po22.length;i--;){const p=po22[i];p.t+=dt*1.5;if(p.t>1||!p.m.parent){p.m.removeFromParent();p.m.material.dispose();po22.splice(i,1);continue}p.m.position.x+=p.vx*dt;p.m.position.z+=p.vz*dt;p.m.position.y+=dt*.4;p.m.scale.setScalar(p.k*(.2+.55*p.t));p.m.material.opacity=.5*(1-p.t)}
}
function placas22(){
 if(!barras22){barras22=document.createElement('div');barras22.id='obras22';document.body.append(barras22)}
 const mostra=canteiro22.length&&!D.open&&!cinema&&!workshopActive&&!room&&(!studio||studio.view==='out')&&!studio?.road&&!studio?.drag;barras22.hidden=!mostra;if(!mostra)return
 for(const c of canteiro22){
 let e=c.e;if(!e||!e.isConnected){e=c.e=document.createElement('div');e.className='placa22';const nome=c.v?lanes12[c.v.style]:c.o.capa?'Igreja':defs[c.a.type][0];e.innerHTML=icon(c.o.de<0?'hammer':'paint-roller')+'<div><b>'+(c.o.de<0?'':'Reforma • ')+nome+'</b><i><u></u></i></div><em></em>';barras22.append(e);icons()}
 const v=new V(c.bx,c.H+(c.v?1.9:1.3),c.bz).project(cam);e.style.transform='translate(-50%,-100%) translate('+((v.x+1)*innerWidth/2).toFixed(1)+'px,'+((1-v.y)*innerHeight/2).toFixed(1)+'px)'
 e.hidden=Math.abs(v.x)>1.05||Math.abs(v.y)>1.05;e.querySelector('u').style.width=100*clamp(1-c.o.f/c.o.t,0,1)+'%';e.querySelector('em').textContent=tempo22(Math.max(0,c.o.f))
 }
}
let quadro22=0,sombra22=0
function laco22(t){
 requestAnimationFrame(laco22);if(!canteiro22.length||document.hidden){if(barras22&&!barras22.hidden)placas22();return}
 if(t-quadro22<30)return;const dt=Math.min(.1,(t-quadro22)/1000);quadro22=t
 if(cinema||workshopActive||room||D.open&&!studio)return placas22()
 if(studio&&(studio.view!=='out'||studio.plan))return placas22()
 atualiza22(t,dt);if(t-sombra22>700){sombra22=t;gl.shadowMap.needsUpdate=true}
 if(studio)render11();else dirty=true
 placas22()
}
requestAnimationFrame(laco22)
const rebuild22a=rebuild;rebuild=function(){desmonta22();rebuild22a();monta22()}
const draw22b=draw11;draw11=function(r){desmonta22();draw22b(r);if(studio){monta22();if(canteiro22.length)render11()}}
