// Sacrário, Exposição do Santíssimo e as cenas do padre junto do altar.
// Regra: genuflexão com um joelho diante do sacrário; com os dois joelhos quando o Santíssimo está exposto no ostensório.
const vazio27=()=>!s.masses||s.ch.sacrario==='vazio'
const exposto27=()=>s.ch.exposto===s.day&&!vazio27()&&!s.ch.faxina&&!yard()
const joelhos27=()=>exposto27()?1:.6
const sacrarioCasa27=()=>s.own&&!yard()
// Depois da limpeza as hóstias continuam na sacristia até o padre trazê-las de volta.
const reserva27=()=>s.masses>0&&s.ch.sacrario==='vazio'&&sacrarioCasa27()&&!s.ch.faxina
const enche27=()=>{if(!yard()){s.ch.sacrario='cheio';s.ch.exposto=null}}
let cena27viva=false,porta27='normal'
// Vazio, o sacrário fica de porta aberta, como manda o costume.
const portaAberta27=()=>porta27==='normal'?vazio27()&&!cinema?1:0:null

// Centro, tamanho e porta de cada sacrário, medidos no altar.
function medida27(r){
 return r==='casa'?{x:0,y:1.462+.21,z:-.17,w:.4,h:.42,d:.28,pw:.29,ph:.32}:r?{x:0,y:1.99,z:-.371,w:.72,h:.797,d:.5,pw:.552,ph:.606}:{x:0,y:1.7,z:-.32,w:.5,h:.52,d:.38,pw:.37,ph:.4}
}
const medidaAtual27=()=>medida27(altarSimples18()?'casa':taste().screen??(s.altar===2?2:0))
function folhaPorta27(q,cor,fio,cruz){
 // A dobradiça fica na origem, do lado esquerdo.
 frame11(q.pw/2,0,0,q.pw,q.ph,cor,fio);cross(q.pw/2,.02,.028,q.ph*.48,cruz);O(q.pw*.88,-.01,.03,.03,.03,.022,fio)
 B(q.pw/2,0,-.025,q.pw*.94,q.ph*.94,.01,0xf6efdd)
}
let cores27=[0xb07c3c,0xe3ba6c,0xfff2d0]
function sacrario27(q,caixa,cor,fio,cruz){
 const {x,y,z,w,h,d,pw,ph}=q,t=.035,f=z+d/2,seda=0xf6efdd;cores27=[cor,fio,cruz]
 // Caixa oca, forrada de seda branca.
 for(const j of [-1,1]){B(x+j*(w-t)/2,y,z,t,h,d,caixa,true);B(x,y+j*(h-t)/2,z,w,t,d,caixa,true);B(x+j*(w/2-t-.006),y,z,.01,h-2*t,d-.03,seda);B(x,y+j*(h/2-t-.006),z,w-2*t,.01,d-.03,seda)
 B(x+j*(pw/2+(w-pw)/4),y,f-.01,(w-pw)/2,h,.03,caixa);B(x,y+j*(ph/2+(h-ph)/4),f-.01,pw,(h-ph)/2,.03,caixa)}
 B(x,y,z-d/2+.02,w,h,.04,caixa);B(x,y,z-d/2+.045,w-2*t,h-2*t,.01,seda)
 for(const j of [-1,1]){B(x+j*pw/2,y,f+.008,.022,ph+.03,.014,fio);B(x,y+j*ph/2,f+.008,pw,.022,.014,fio)}
 const a=portaAberta27();if(a!=null)local12(x-pw/2,y,f+.024,-1.28*a,()=>folhaPorta27(q,cor,fio,cruz))
}
const grupoAltar27=()=>{const a=altar11();return objs.find(g=>g.userData.item===a)}
function trocaAltar27(){
 const a=altar11(),velho=grupoAltar27();if(!velho)return
 start();furniture('altar',a);const g=bake(a.x,a.z,a.r,a);g.position.y=velho.position.y;objs.splice(objs.indexOf(velho),1);discard(velho);dirty=true;return g
}
// Ostensório sobre o altar, com o corporal embaixo.
const cobre27=()=>altarSimples18()?1.466:1.441
function poeOstensorio27(g,cheio=true){
 const y=cobre27(),m=new T.Mesh(Elenco.F3.objeto(cheio?'ostensorio':'ostensorioVazio',{}),Elenco.F3.matPele);m.name='ostensorio27';m.castShadow=true;m.scale.setScalar(1.15)
 m.position.set(0,y+.15,.2);start();B(0,y+.006,.24,.5,.008,.42,0xfffdf6);const k=bake();k.name='ostensorio27';g.add(k,m);return m
}
// Mesinha da sacristia, com toalha branca, onde a âmbula fica enquanto a capela é limpa.
function mesaReserva27(cheia=true){
 const S=sacristia22(),[x,Z]=S.dentro,y=floor9(x,Z),z=Z-.62;start();C(x,y+.42,z,.52,.84,.52,0xf4ecd8,true);C(x,y+.86,z,.6,.05,.6,0xfdf9ee,true);for(const j of [-1,1]){C(x+j*.2,y+.905,z-.12,.07,.04,.07,0xc9973a);C(x+j*.2,y+1,z-.12,.03,.17,.03,0xfff8e8);O(x+j*.2,y+1.115,z-.12,.024,.05,.024,0xffb93f)}
 const g=bake(),m=new T.Mesh(Elenco.F3.objeto('ambula'+(pobre18()?'Prata':''),{}),Elenco.F3.matPele);m.position.set(x,y+1.008,z+.06);m.castShadow=true;m.visible=cheia;g.add(m);g.userData.ambula27=m;return g
}
let naSacristia27=null
const rebuild27=rebuild;rebuild=function(){rebuild27();naSacristia27=null;if(room&&!studio&&!cinema&&!workshopActive&&s.ch.sacrario==='vazio'&&s.masses>0&&sacrarioCasa27())naSacristia27=mesaReserva27();if(room&&!studio&&exposto27()){const g=grupoAltar27();if(g)poeOstensorio27(g)}}

// ---------- Cenas ----------
/* tipo: 'guarda' leva o cibório para a sacristia; 'expoe' põe a hóstia no ostensório; 'repoe' dá a bênção e recolhe. */
function cena27(tipo,fim){
 const leva27=tipo==='guarda'||tipo==='devolve',S=leva27?sacristia22():null,A=altar11(),q=medidaAtual27(),frente=A.z+size(A)[1]/2,fz=frente+.62,perto=frente+.2,ax=A.x,vis=char.visible,span0=span,f=figure(3,0,root,true),w={x:ax,z:Math.max(fz+1.3,line11()+.2),a:Math.PI,passo:0,mov:0,rota:[]},ui=document.createElement('section'),leva=leva27&&(s.ch.crew?.length||fase20()>0),k={x:w.x+.9,z:w.z+.5,a:Math.PI,passo:0,mov:0,rota:[]},tocha=leva?figure(2,acolytes15[0],root):null
 if(tocha)tocha.opts.objeto='tocha'
 // Na volta, o padre e o acólito com a vela saem da sacristia.
 if(tipo==='devolve'){[w.x,w.z]=S.dentro;w.a=S.a;const p=S.porta||[S.dentro[0]+.9,S.dentro[1]+.5];k.x=p[0];k.z=p[1];k.a=0}
 f.opts.conf=true;f.opts.cor=f.opts.estola=0
 char.visible=false;workshopActive=true;document.body.classList.add('hudless');crowd16.grid=null;crowd16.fields.clear()
 cena27viva=!leva27
 ui.className='cena22';ui.innerHTML='<p>'+{guarda:'O padre leva a âmbula com as hóstias consagradas para a sacristia.',devolve:'A capela está limpa: o padre traz a âmbula de volta ao sacrário.',expoe:'Exposição do Santíssimo Sacramento.',repoe:'Bênção do Santíssimo Sacramento.'}[tipo]+'</p><button type=button>'+icon('fast-forward')+'<span>Pular</span></button>';document.body.append(ui);icons()
 // Durante a cena a porta é uma peça solta, para abrir e fechar de verdade.
 porta27='solta';let g=trocaAltar27(),ost=null;porta27='normal'
 start();folhaPorta27(q,...cores27);const porta=bake();porta.position.set(q.x-q.pw/2,q.y,q.z+q.d/2+.024);g.add(porta)
 const objeto=(nome,x,y,z)=>{const m=new T.Mesh(Elenco.F3.objeto(nome,{}),Elenco.F3.matPele);m.position.set(x,y,z);m.castShadow=true;g.add(m);return m}
 const piso=q.y-q.h/2+.05,ciborio=objeto('ambula'+(pobre18()?'Prata':''),q.x,piso+.12,q.z),tira=n=>{for(const m of [...g.children])if(m.name==='ostensorio27'){m.removeFromParent();if(!m.isMesh)discard(m)}}
 if(tipo==='devolve')ciborio.visible=false
 if(!leva27)ost=poeOstensorio27(g,tipo==='repoe')
 const topo=g.position.y+cobre27()-floor9(ax,perto),alto=g.position.y+piso+.12-floor9(ax,perto)
 let vivo=true,passo=0,t0=0,antes=performance.now(),kn=0,bow=0,seg=null,maos=null,mesa=null,veu=false,sua=null
 const rota=(p,x,z)=>[...(route16({x:p.x,z:p.z},x,z)||[]),[x,z]]
 const vira=(p,al,dt)=>p.a+=Math.atan2(Math.sin(al-p.a),Math.cos(al-p.a))*Math.min(1,dt*7)
 const suave=u=>{u=clamp(u,0,1);return u*u*(3-2*u)},sino=(u,k=1)=>Math.sin(clamp(u,0,1)*Math.PI)**.6*k
 const mix=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u)
 // Entre o sacrário e as mãos: a peça desliza até onde o padre a segura.
 const noPeito=[0,1.2,.31],naPorta=[0,Math.min(alto,1.62),.62],naMesa=[0,topo+.13,.46],hostiaPorta=[0,Math.max(Math.min(alto,1.72),topo+.3),.55],hostiaAlta=[0,topo+.36,.48]
 const abre=(d=.9)=>[d,u=>{porta.rotation.y=-2*suave(u);maos=[null,[-13+6*sino(u),alto*52-4,40]];bow=.12}]
 const fecha=(d=.9)=>[d,u=>{porta.rotation.y=-2*(1-suave(u));maos=[null,[-13+6*sino(u),alto*52-4,40]];bow=.12}]
 const genu=(n,d=1.5)=>[d,u=>{kn=sino(u,n);bow=n>.7?sino(u,.42):sino(u,.12)}]
 const chega=z=>['anda',()=>{w.rota=[[ax,z]]},1.05]
 const listas={
 guarda:[chega(fz),genu(.6),chega(perto),abre(),[.45,u=>{maos=[[8,64,46],[-8,64,46]];bow=.12*u+.1}],
 [.7,u=>{const p=mix([0,piso+.12,q.z],[0,naPorta[1]+floor9(ax,perto)-g.position.y,perto-naPorta[2]-A.z],suave(u));ciborio.position.set(p[0]+q.x*(1-u),p[1],p[2]);sua=naPorta;bow=.2}],
 [.8,u=>{ciborio.visible=false;seg={ambula:mix(naPorta,noPeito,suave(u))};bow=.2*(1-u);veu=u>.5}],
 ['anda',()=>{w.rota=rota(w,...S.dentro);if(tocha)k.rota=rota(k,...(S.porta||S.dentro));s.ch.sacrario='vazio'},1.05,()=>{veu=true;seg={ambula:[0,1.2+.008*Math.sin(w.passo),.31]}}],
 [.5,(u,dt)=>{vira(w,S.a,dt);veu=true;seg={ambula:noPeito}}],
 [.9,(u,dt)=>{vira(w,S.a,dt);mesa??=mesaReserva27(false);seg={ambula:mix(noPeito,[0,1.02,.56],suave(u))};veu=u<.4}],
 [.1,()=>{mesa.userData.ambula27.visible=true;seg=null}],genu(.6,1.6)],
 devolve:[[.9,(u,dt)=>{vira(w,S.a,dt);mesa??=mesaReserva27();kn=sino(u,.6)}],
 [.5,u=>{maos=[[8,58,40],[-8,58,40]];bow=.08*u}],
 [.8,u=>{mesa.userData.ambula27.visible=false;seg={ambula:mix([0,1.02,.56],noPeito,suave(u))};veu=u>.6}],
 ['anda',()=>{w.rota=rota(w,ax,fz);if(tocha)k.rota=rota(k,ax+.95,fz+.35)},1.05,()=>{veu=true;seg={ambula:[0,1.2+.008*Math.sin(w.passo),.31]}}],
 [.4,(u,dt)=>{vira(w,Math.PI,dt);veu=true;seg={ambula:noPeito}}],
 ['anda',()=>{w.rota=[[ax,perto]]},1.05,()=>{seg={ambula:noPeito}}],
 [.9,u=>{porta.rotation.y=-2*suave(u);maos=[null,[-13+6*sino(u),alto*52-4,40]];seg={ambula:noPeito,so:[1]};bow=.1}],
 [.8,u=>{seg={ambula:mix(noPeito,naPorta,suave(u))};bow=.2*u}],
 [.7,u=>{const p=mix([0,piso+.12,q.z],[0,naPorta[1]+floor9(ax,perto)-g.position.y,perto-naPorta[2]-A.z],1-suave(u));ciborio.visible=true;ciborio.position.set(p[0]+q.x*u,p[1],p[2]);sua=u<.6?naPorta:null;bow=.2*(1-u*.5)}],
 fecha(),['volta',()=>{w.rota=[[ax,fz]]},.8],genu(.6,1.7)],
 expoe:[chega(fz),genu(.6),chega(perto),abre(),[.6,u=>{maos=[[5,alto*52,46],[-5,alto*52,46]];bow=.18}],
 [1,u=>{seg={hostia:mix(hostiaPorta,[0,topo+.32,.42],suave(u))};bow=.18}],
 [.8,u=>{seg={hostia:mix([0,topo+.32,.42],hostiaAlta,suave(u))};bow=.18}],
 [.2,()=>{if(!s.ch.exposto){tira();s.ch.exposto=s.day;ost=poeOstensorio27(g,true);sound15('good')}}],fecha(),
 ['volta',()=>{w.rota=[[ax,fz+.1]]},.8],[3.2,(u,dt)=>{kn=suave(u*5)*(1-suave((u-.86)/.14));bow=.42*suave((u-.2)*5)*(1-suave((u-.6)*5))}]],
 repoe:[chega(fz),[3.4,u=>{kn=suave(u*5)*(1-suave((u-.86)/.14));bow=.42*suave((u-.15)*5)*(1-suave((u-.4)*5));if(u>.45)veu=true}],chega(perto),
 [.7,u=>{seg={ostensorio:mix(naMesa,[0,1.34,.36],suave(u))};if(ost){tira();ost=null}}],
 ['volta',()=>{w.rota=[[ax,fz-.1]]},.8,()=>{seg={ostensorio:[0,1.34,.36]}}],
 [1.1,(u,dt)=>{vira(w,0,dt);seg={ostensorio:[0,1.34,.36]}}],
 // A bênção em forma de cruz, sobre os fiéis ajoelhados.
 [4.6,(u,dt)=>{vira(w,0,dt);const v=u*6,c=[[0,1.34],[0,1.62],[0,1.22],[0,1.42],[.26,1.42],[-.26,1.42],[0,1.34]],i=Math.min(5,Math.floor(v)),e=suave(v-i),p=c[i].map((a,j)=>a+(c[i+1][j]-a)*e);seg={ostensorio:[p[0],p[1],.38]};w.a+=0;if(i!==w.sino){w.sino=i;if(i%2)tone15(1180,.5,'sine',.05)}}],
 [1.1,(u,dt)=>{vira(w,Math.PI,dt);seg={ostensorio:[0,1.34,.36]}}],chega(perto),
 [.8,u=>{seg={ostensorio:mix([0,1.34,.36],naMesa,suave(u))}}],
 [.3,()=>{if(!ost){veu=false;ost=poeOstensorio27(g,false)}}],abre(),
 [1.1,u=>{seg={hostia:mix(hostiaAlta,hostiaPorta,suave(u))};bow=.18}],fecha(),
 ['volta',()=>{w.rota=[[ax,fz]]},.8],genu(.6,1.5)]}
 const lista=listas[tipo]
 for(const p of lista)if(p[0]==='anda'&&/w\.rota=\[\[ax,(z|perto)\]\]/.test(p[1].toString()))p.reto=true
 const sair=()=>{if(!vivo)return;vivo=false;ui.remove();discard(f.g);if(tocha)discard(tocha.g);if(mesa)discard(mesa);char.visible=vis;workshopActive=false;cena27viva=false;document.body.classList.remove('hudless');span=span0
 if(tipo==='guarda')s.ch.sacrario='vazio';else if(tipo==='devolve')s.ch.sacrario='cheio';else s.ch.exposto=tipo==='expoe'?s.day:null
 save();[ac,az]=blocked(ax,fz+1)?spawn12():[ax,fz+1];home();rebuild();fim?.();dirty=true}
 ui.querySelector('button').onclick=()=>{sound15('tick');sair()}
 const anda=(p,dt,v,re)=>{p.mov=0;while(p.rota.length&&Math.hypot(p.rota[0][0]-p.x,p.rota[0][1]-p.z)<.05)p.rota.shift();if(!p.rota.length)return true;const [X,Z]=p.rota[0],dx=X-p.x,dz=Z-p.z,n=Math.hypot(dx,dz),r=Math.min(n,v*dt),al=re?p.a:Math.atan2(dx,dz);p.x+=dx/n*r;p.z+=dz/n*r;if(!re)p.a+=Math.atan2(Math.sin(al-p.a),Math.cos(al-p.a))*Math.min(1,dt*9);p.passo+=r*5.2*(re?-1:1);p.mov=re?.7:1;return false}
 let entrou=false
 function quadro(t){
 if(!vivo)return;const dt=Math.min(.1,(t-antes)/1000);antes=t;t0+=dt;kn=bow=0;seg=maos=sua=null;w.mov=0
 const p=lista[passo];if(!p)return sair()
 if(typeof p[0]==='string'){
 if(!entrou){p[1]();entrou=true}
 p[3]?.();const re=p[0]==='volta';if(tocha&&k.rota.length)anda(k,dt,1.2)
 if(anda(w,dt,p[2],re)||t0>16){passo++;t0=0;entrou=false;if(!re&&p.reto)w.a=Math.PI}
 }else{const u=Math.min(1,t0/p[0]);p[1](u,dt);if(u>=1){passo++;t0=0}}
 const o=f.opts;o.segura=seg;o.maos=maos;o.veu=veu;f.g.position.set(w.x,floor9(w.x,w.z),w.z);f.g.rotation.y=w.a;f.pose(kn,1,bow,w.passo,w.mov);if(sua){f.reach(0,-.05,sua[1]-.05,sua[2]-.03);f.reach(1,.05,sua[1]-.05,sua[2]-.03)}
 if(tocha){tocha.g.position.set(k.x,floor9(k.x,k.z),k.z);tocha.g.rotation.y=k.a;if(!k.rota.length&&(tipo==='devolve'?passo>3:passo<7))vira(k,Math.PI,dt);tocha.pose(passo===1||tipo==='devolve'&&passo>10?kn:0,1,0,k.passo,k.rota.length?k.mov:0)}
 const ve=1-Math.exp(-dt*3);panX+=(w.x-panX)*ve;panZ+=(w.z+.1-panZ)*ve;span+=((leva27?10:8.5)-span)*ve;gl.shadowMap.needsUpdate=true;dirty=true;requestAnimationFrame(quadro)
 }
 requestAnimationFrame(quadro)
}

// ---------- Fim da limpeza: as hóstias voltam ao sacrário ----------
function devolve27(){
 if(!reserva27())return
 if(cinema||workshopActive||studio)return
 D.close();if(!room){room=true;[ac,az]=spawn12();rebuild()}dest=[];goal=null;home();hud()
 if(naSacristia27){discard(naSacristia27);naSacristia27=null}
 cena27('devolve',()=>{award(4,2,0,0);hud();sound15('good');note('O Santíssimo voltou ao sacrário. +4 de zelo e +2 de estima dos fiéis.')})
}
function pedeVolta27(xp,pts){
 if(!reserva27())return false
 sheet15('v15-small','A capela está limpa',card('Traga as hóstias de volta','A âmbula ficou na sacristia, com as velas acesas. Leve o Santíssimo ao sacrário para terminar a limpeza.')+(xp?card('+'+xp+' de zelo • +'+pts+' de estima dos fiéis','Limpeza concluída'):'')+btn('Levar de volta ao sacrário',devolve27,'gold')+btn('Fazer depois',()=>D.close(),''));return true
}

// ---------- Exposição: o padre escolhe quando fazer ----------
const podeExpor27=()=>s.own&&!yard()&&!vazio27()&&!s.ch.faxina&&!!altar11()&&!bagunca20()&&!cinema&&!workshopActive
function expoe27(){
 if(!podeExpor27()||exposto27())return
 D.close();if(!room){room=true;[ac,az]=spawn12();rebuild()}dest=[];goal=null;s.ch.exposto=null;home();hud()
 cena27('expoe',()=>{hud();note('Santíssimo exposto. Agora todos genuflectem com os dois joelhos.')})
}
function repoe27(){
 if(!exposto27())return
 D.close();if(!room){room=true;[ac,az]=spawn12();rebuild()}dest=[];goal=null;home();hud()
 cena27('repoe',()=>{
 const ja=s.ch.bencaoDia===s.day;if(!ja){s.ch.bencaoDia=s.day;award(6,3,0);for(const p of crowd16.list)gainSpirit(s.ch.people[p.id],2);save()}
 hud();note(ja?'O Santíssimo voltou ao sacrário.':'Bênção do Santíssimo dada. +6 de zelo e +3 pontos.')
 })
}
