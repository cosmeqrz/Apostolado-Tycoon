// As visitas do padre, cada uma com um desafio que combina com o que ele faz ali: arrumar a mesa da Comunhão,
// atender os doentes na hora da visita, abençoar a casa, montar o plano de vida, ensinar as orações e formar a procissão.
const volta39b=(n)=>'<button type=button data-f=um '+(n?'':'disabled')+'>'+icon('undo-2')+'<span>Voltar um</span></button><button type=button data-f=tudo '+(n?'':'disabled')+'>'+icon('rotate-ccw')+'<span>Recomeçar</span></button>'
const estola39=(c,f)=>'<svg viewBox="0 0 40 52" aria-hidden=true fill="none"><path d="M11 49V17a9 9 0 0 1 18 0v32" stroke="'+f+'" stroke-width="11"/><path d="M11 47.6V17a9 9 0 0 1 18 0v30.6" stroke="'+c+'" stroke-width="8"/><path d="M11 34v9M7.8 37.4h6.4M29 34v9M25.8 37.4h6.4" stroke="'+f+'" stroke-width="1.8"/></svg>'
// Direita e frente da tela, para alinhar pessoas de frente para quem joga.
const tela41=(u,v)=>[(u-v)*.7071,(u+v)*.7071]
const fotos41=new Map()
// Retrato de um objeto, tirado do próprio modelo.
function foto41(id,fn){
 if(fotos41.has(id))return fotos41.get(id)
 const g={root,seed,objs,need:gl.shadowMap.needsUpdate,clear:gl.getClearColor(new T.Color()).getHex(),a:gl.getClearAlpha()};let url=''
 if(!mini15)thumb11('jardim');root=new T.Group();mini15.add(root);objs=[]
 try{start();fn();bake();root.updateMatrixWorld(true);const box=new T.Box3().setFromObject(root),m=new T.Matrix4(),b=new T.Box3();box.makeEmpty();root.traverse(o=>{if(!o.isInstancedMesh)return;o.geometry.computeBoundingBox();for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);box.union(b.copy(o.geometry.boundingBox).applyMatrix4(m))}})
 const mid=box.getCenter(new V()),z=box.getSize(new V()),r=Math.max(z.y,z.x,z.z)*.62,low=Math.min(innerWidth,innerHeight),w=r*innerWidth/low,h=r*innerHeight/low,view=new T.OrthographicCamera(-w,w,h,-h,.1,200);view.position.copy(mid).add(new V(-12,12,26));view.lookAt(mid);view.updateMatrixWorld();gl.setClearColor(0xf7efdd);gl.render(mini15,view)
 const c=document.createElement('canvas');c.width=c.height=150;const W=gl.domElement.width,H=gl.domElement.height,q=Math.min(W,H);c.getContext('2d').drawImage(gl.domElement,(W-q)/2,(H-q)/2,q,q,0,0,150,150);url=c.toDataURL('image/jpeg',.88)}catch(e){console.warn('Foto',id,e)}
 discard(root);root=g.root;seed=g.seed;objs=g.objs;gl.setClearColor(g.clear,g.a);gl.shadowMap.needsUpdate=g.need;dirty=true;fotos41.set(id,url);return url
}
const coisas41={
 cruz:['Crucifixo','fica no meio, entre as velas',()=>{B(0,.05,0,.34,.1,.24,0x5b3a26,true);B(0,.42,0,.07,.72,.06,0x5b3a26,true);B(0,.55,0,.4,.07,.06,0x5b3a26,true);B(0,.5,.045,.055,.26,.03,0xead0a8);B(0,.57,.045,.26,.04,.03,0xead0a8);O(0,.66,.05,.06,.07,.05,0xead0a8)}],
 vela:['Vela','fica ao lado do crucifixo',()=>{C(0,.04,0,.24,.08,.24,0xd2a548,true);C(0,.13,0,.08,.12,.08,0xd2a548,true);C(0,.36,0,.1,.38,.1,0xfff6dc,true);O(0,.61,0,.06,.13,.06,0xffb53a)}],
 agua:['Água benta','',()=>{C(0,.1,0,.26,.2,.26,0xd8b25a,true);C(0,.2,0,.28,.03,.28,0xb8dbe6);beam(.05,.18,0,.2,.42,.05,.035,0xd8b25a);O(.21,.44,.05,.08,.08,.08,0xe8d08a)}],
 copo:['Copo de água','',()=>{C(0,.15,0,.2,.3,.2,0xbfe0ea,true);C(0,.3,0,.18,.02,.18,0xe9f7fb);C(0,.02,0,.28,.03,.28,0xf6f1e4,true)}],
 pano:['Paninho branco','',()=>{B(0,.03,0,.36,.05,.26,0xffffff,true);B(0,.06,0,.34,.03,.24,0xf0ece0,true);B(0,.08,.0,.09,.012,.02,0xb2323a);B(0,.08,0,.02,.012,.09,0xb2323a)}],
 flor:['Vasinho de flor','',()=>{C(0,.12,0,.18,.24,.18,0x6f9fb0,true);for(let k=0;k<6;k++){const a=k*1.05;O(Math.cos(a)*.1,.36+.05*(k%2),Math.sin(a)*.1,.15,.15,.15,[0xffffff,0xf0b8c4][k%2],true)}O(0,.44,0,.15,.14,.15,0xf6e08a,true)}],
 sino:['Sineta','',()=>{C(0,.08,0,.24,.1,.24,0xd2a548,true);C(0,.16,0,.17,.12,.17,0xd9b04f,true);C(0,.3,0,.05,.18,.05,0x5b3a26,true)}],
 livro:['Ritual','',()=>{B(0,.05,0,.32,.1,.4,0x7a2f38,true);B(.012,.05,.0,.31,.07,.38,0xf6eeda);B(0,.105,0,.05,.01,.26,0xe2b654);B(0,.105,-.04,.18,.01,.05,0xe2b654)}],
 remedio:['Remédios','',()=>{C(-.07,.12,0,.14,.24,.14,0xc9743a,true);C(-.07,.26,0,.12,.06,.12,0xffffff,true);B(.12,.05,.05,.2,.09,.12,0xffffff,true);B(.12,.1,.05,.2,.012,.05,0x5f8fc0)}],
 xicara:['Xícara','',()=>{C(0,.015,0,.3,.03,.3,0xf4ecd8,true);C(0,.1,0,.18,.15,.18,0xc9574a,true);C(0,.17,0,.15,.01,.15,0x4a2f1f);O(.12,.1,0,.07,.09,.03,0xc9574a)}],
 oculos:['Óculos','',()=>{for(const q of [-.1,.1]){C(q,.03,0,.17,.03,.17,0x3a2c24,true);C(q,.045,0,.12,.02,.12,0xcfe3e2)}B(0,.04,0,.06,.02,.02,0x3a2c24);for(const q of [-.18,.18])B(q,.04,-.12,.02,.02,.24,0x3a2c24)}],
 radio:['Rádio','',()=>{B(0,.15,0,.46,.28,.16,0x8a5a35,true);B(-.1,.15,.085,.2,.2,.02,0xe6d8b8);C(.13,.18,.09,.09,.02,.09,0xe0a63a);beam(.18,.28,0,.26,.56,0,.015,0x9a9a9a)}],
 jornal:['Jornal','',()=>{B(0,.02,0,.46,.03,.34,0xe9e4d6,true);for(let k=0;k<4;k++)B(-.02,.04,-.1+k*.07,.36,.006,.025,0x8a857a);B(0,.041,-.14,.4,.006,.04,0x3a3a3a)}]}
const lugar41={c:[0,-.36],e:[-.44,-.36],d:[.44,-.36],0:[-.98,-.32],1:[.98,-.32],2:[-.98,.26],3:[.98,.26],4:[-.5,.34],5:[.5,.34]}
const CENAS39=[
/* 0. Sacramentos em casa: tirar da mesa o que não é da Comunhão e pôr cada coisa no lugar de sempre. */
{nome:'Sacramentos em casa',dentro:true,preso:true,bot:178,lado:236,tam:()=>innerHeight>innerWidth?[4.3,4]:[4.9,3.9],centro:()=>innerHeight>innerWidth?[.35,.95,.35]:[.1,.95,.1],
 monta(J,A){
 const m=J.m=Enigmas41.mesa(J.v.nv,J.r),velho=(Elenco.fiel(J.v.id).idade||40)>=62;J.quer=velho?['roxa','branca']:['branca'];J.k=0;J.fase='limpa';J.na={};J.mao=null
 sala39(6.2,5,0xf0e0bd,0x8fae9c);start();janelaF39(1.6,-2.5);tapete39(0,.7,3.6,2.2,0x9d5a52,0xd9b878);cama39(-2.2,-1.3,0x7f9cb5,{w:1.2})
 for(const x of [-1.05,1.05])for(const z of [-.42,.42])B(x,.36,.55+z,.09,.72,.09,escura39,true);B(0,.74,.55,2.5,.08,1.15,madeira39,true);B(0,.79,.55,2.56,.025,1.2,0xffffff,true);for(const z of [-.6,.6])B(0,.7,.55+z,2.5,.2,.015,0xfffdf6);B(0,.808,.77,.56,.012,.4,0xf4efe2);B(0,.816,.77,.1,.01,.02,0xb2323a);B(0,.816,.77,.02,.01,.1,0xb2323a)
 B(2.7,.5,-1.6,.6,1,1.1,0x9a6a42,true);for(const z of [-1.85,-1.35])B(2.39,.5,z,.02,.8,.42,0x855736);bake()
 const d=J.doente=A.pessoa(J.v.id,-2.2,-.35,0,'',{deitado:true});d.y=.78;const p=J.padreEm(1.35,-.75,-.3);J.fam=A.pessoa(J.quem(A.mulher),-1.05,-1.35,.3);J.X=k=>lugar41[k][0]*1.08;J.Z=k=>.55+lugar41[k][1]
 J.poe=(k,x,z,e=1)=>{const g=J.solto(coisas41[k][2],x,z,.8);g.scale.setScalar(e);return g}
 // O que está sobrando na mesa.
 const vagas=Enigmas41.baralha([0,1,2,3,4,5,'c'],J.r);J.sobra=m.fora.map((k,i)=>{const q=vagas[i],o={k,g:J.poe(k,J.X(q),J.Z(q)+(q==='c'?.5:0))};o.a=J.alvo({x:o.g.position.x,y:1,z:o.g.position.z,r:.38,cls:'canto',faz(){J.tira(o.a);J.sobra=J.sobra.filter(s=>s!==o);sound15('place');const x=o.g.position.x,z=o.g.position.z;J.anima(.5,u=>{o.g.position.set(x+(2.65-x)*u,.8+.22*u+Math.sin(u*3.1)*.7,z+(-1.75+(3-J.sobra.length)*.28-z)*u)});if(!J.sobra.length)J.mostra();else J.conta()}});return o})
 // A família mostra o lugar de cada coisa; depois o padre repete de memória.
 J.mostra=()=>{J.fase='olha';J.ve=m.itens.map(([k,l])=>J.poe(k,J.X(l),J.Z(l)));J.t=m.tempo;J.fala(J.fam,'É assim que ela gosta, padre. Olhe bem o lugar de cada coisa.',3.4);J.conta()}
 J.guarda=()=>{if(J.fase!=='olha')return;for(const g of J.ve)discard(g);J.fase='monta';J.band=Enigmas41.baralha(m.itens.map(([k],i)=>({k,i})),J.r);J.vaga=m.itens.map(([k,l],i)=>J.alvo({x:J.X(l),y:.84,z:J.Z(l),r:.36,cls:'vaga41',l,k,faz(){J.larga(this)}}));J.conta()}
 J.larga=a=>{const b=J.mao&&J.band.find(b=>b.i===J.mao.i);if(!b)return J.fala(p,'Primeiro escolho uma coisa da bandeja.',2);if(b.k!==a.k){J.erra();J.mao=null;const n=coisas41[b.k];J.fala(J.fam,n[1]?n[0]+' '+n[1]+'.':'Aí não, padre. Esse lugar é de outra coisa.',2.6);return J.pinta()}
 J.band=J.band.filter(q=>q!==b);J.mao=null;J.tira(a);const g=J.poe(b.k,a.x,a.z);J.anima(.3,u=>{g.position.y=.8+(1-u)*.4});sound15('place');tone15(mode15[Math.min(8,m.itens.length-J.band.length)],.2,'triangle',.08);if(!J.band.length){J.fase='rito';J.brilha(0,.55);J.fala(J.fam,'Ficou uma beleza, padre.',1.8)}J.conta()}
 J.estola=c=>{const q=J.quer[J.k];if(J.ocupado||J.fim)return;if(c!==q){J.erra();return J.fala(p,q==='roxa'?'Para a confissão, a estola é roxa.':'Para a Comunhão, a estola é branca.',3)}
 p.f.opts.conf=true;p.f.opts.estola=c==='roxa'?3:0;sound15('good');J.vai(-1.05,.0,()=>{J.fala(p,c==='roxa'?'A família espera lá fora um instante.':'Corpus Dómini nostri Jesu Christi…',2);if(c==='roxa')J.fam.f.g.visible=false;J.gesto(2,()=>{p.f.opts.conf=false;J.fam.f.g.visible=true;if(++J.k<J.quer.length)return J.conta();J.fala(J.doente,'Deus lhe pague, padre.',2);J.meta('A Comunhão foi levada com todo o respeito.');J.vence(s.ch.people[J.v.id].name+(velho?' se confessou e comungou em casa.':' comungou em casa.'),1)},c==='roxa'?'':'benze')},[-2.2,-1])}
 J.blocos=[[-1.3,-.1,1.3,1.2],[-2.9,-2.5,-1.5,-.2]];J.limites=[-1.2,-1.6,2.2,2.2]
 J.conta=()=>{J.meta(J.fase==='limpa'?'Tire da mesa o que não é da Comunhão. Falta'+(J.sobra.length>1?'m ':' ')+J.sobra.length+'.':J.fase==='olha'?'Guarde na memória o lugar de cada coisa.':J.fase==='monta'?'Ponha cada coisa no lugar.':J.quer[J.k]==='roxa'?s.ch.people[J.v.id].name.split(' ')[0]+' pediu para se confessar primeiro.':'Agora é a hora da Comunhão.');J.pinta()}
 // Também dá para arrastar da bandeja até a mesa.
 let leva=null;J.pe.onpointerdown=e=>{const b=e.target.closest('[data-i]');if(!b||J.fase!=='monta')return;const it=J.band.find(q=>q.i===+b.dataset.i);if(!it)return;J.mao=it;for(const x of J.pe.querySelectorAll('[data-i]'))x.classList.toggle('on',x===b);leva={x:e.clientX,y:e.clientY,b,e:null};J.pe.setPointerCapture(e.pointerId)}
 J.pe.onpointermove=e=>{if(!leva||!leva.e&&Math.hypot(e.clientX-leva.x,e.clientY-leva.y)<10)return;if(!leva.e){leva.e=leva.b.cloneNode(true);leva.e.className='solta41';J.ui.append(leva.e)}leva.e.style.left=e.clientX+'px';leva.e.style.top=e.clientY-(e.pointerType==='touch'?46:0)+'px'}
 J.pe.onpointerup=J.pe.onpointercancel=e=>{const l=leva;leva=null;if(!l?.e)return;l.e.remove();const a=e.type==='pointerup'&&visita39.acha(e.clientX,e.clientY-(e.pointerType==='touch'?46:0),1.5);if(a?.cls==='vaga41')J.larga(a)}
 J.conta();setTimeout(()=>visita39?.J===J&&J.fala(J.fam,velho?'Que bom que o senhor veio. Vou só tirar as coisas da mesa.':'Pode entrar, padre. A mesa está uma bagunça!',2.6),600)
 },
 quadro(J,t,dt){if(J.fase==='olha'){J.t-=dt;const e=J.pe.querySelector('.conta41');if(e)e.textContent=Math.max(1,Math.ceil(J.t));if(J.t<=0)J.guarda()}},
 pe(J){if(!J.fase)return;J.pe.innerHTML=J.fase==='monta'?'<div class=band41>'+J.band.map(b=>'<button type=button data-i='+b.i+' class="'+(J.mao?.i===b.i?'on':'')+'"><img alt="" src="'+foto41(b.k,coisas41[b.k][2])+'"><span>'+coisas41[b.k][0]+'</span></button>').join('')+'</div>':J.fase==='olha'?'<div class=voltar39><em class=vela39>'+icon('eye')+'<span class=conta41>'+Math.ceil(J.t)+'</span></em><button type=button data-c=pronto>'+icon('check')+'<span>Já decorei</span></button></div>':J.fase==='rito'?'<div class=estolas39><em>Qual estola?</em><button type=button data-c=branca>'+estola39('#fffdf5','#c9a04a')+'<span>Branca</span></button><button type=button data-c=roxa>'+estola39('#6a3f86','#d9b65a')+'<span>Roxa</span></button></div>':'';icons()},
 clicaPe(J,e){const c=e.target.closest('[data-c]')?.dataset.c;if(c==='pronto')J.guarda();else if(c)J.estola(c)},
 dica(J){if(J.fase==='limpa')return ['Isto não é da mesa da Comunhão.',J.sobra[0].a];if(J.fase==='monta'){const b=J.mao||J.band[0];J.mao=b;J.pinta();return [coisas41[b.k][0]+' fica aqui.',J.alvos.find(a=>a.cls==='vaga41'&&a.k===b.k)]}if(J.fase==='rito')return [J.quer[J.k]==='roxa'?'Confissão pede estola roxa.':'Comunhão pede estola branca.',null]}
},
/* 1. Hospital: atender quem pediu a Comunhão antes de acabar a hora da visita. */
{nome:'Comunhão no hospital',dentro:true,bot:84,lado:150,tam:()=>[11.4,8.8],centro:()=>[0,.55,0],
 monta(J,A){
 const h=J.h=Enigmas41.hospital(J.v.nv,J.r),W=8.8,Q=6.8,cores=[0x5f8fc0,0x7fa85f,0xc9605a];J.t=0;J.foi=new Set();J.limites=[-4,-.75,4,.35];sala39(W,Q,0xe9eee6,0x8fb3ad,[0xd9d5c5,0xe4e0d2])
 start();const pos=[[-3.3,-2.2],[-1.15,-2.2],[1,-2.2],[3.1,-2.2],[-2.4,2],[-.1,2]];janelaF39(-3.3,-Q/2);janelaF39(1,-Q/2);pos.forEach(([x,z],i)=>{cama39(x,z,cores[i%3],{ferro:true,w:1.05});B(x+.88,.34,z-.72,.5,.68,.5,0xf4f1e6,true);C(x+.88,.81,z-.72,.16,.26,.16,[0x6f9fb0,0xb9dbe6][i%2],true)});B(4.36,1.9,.1,.05,1,.08,madeira39,true);B(4.35,2.1,.1,.05,.08,.6,madeira39,true);bake()
 J.dt=[...Array(h.n)].map((_,i)=>{const [x,z]=pos[i],q=h.quem.indexOf(i),id=q===0?J.v.id:J.quem(A.adulto),p=A.pessoa(id,x,z+.95,0,'',{deitado:true});p.y=.76;return {i,id,p,x,z,quer:q>=0}})
 const med=J.med=A.pessoa(J.quem(A.homem),3.9,.2,-1.5);J.enf=A.pessoa(J.quem(A.mulher),-4,-.2,1.3);J.padreEm(-2,.1,0);J.padre.v=3.6;J.blocos=[]
 J.est=d=>{const l=h.linha[d.i],f=l.find(f=>J.t<f.ate)||l.at(-1);return {...f,falta:f.ate-J.t,u:(f.ate-J.t)/(f.ate-f.de)}}
 for(const d of J.dt)if(d.quer){d.o=J.alvo({x:d.x,y:1.1,z:d.z-.3,r:.95,cls:'leito41',perto:[d.x-.1,d.z<0?-.75:.35],mira:[d.x,d.z],some:()=>J.foi.has(d.i)&&J.trata!==d,faz(){
 if(J.foi.has(d.i))return;const e=J.est(d);if(e.k!=='acordado'){J.fala(J.padre,e.k==='dorme'?'Está dormindo. Volto quando acordar.':'O médico está atendendo. Volto já.',2);sound15('tick');return}
 J.foi.add(d.i);J.trata=d;d.o.e.classList.add('ok');J.padre.f.opts.conf=true;J.padre.f.opts.estola=0;J.fala(J.padre,'Corpus Dómini nostri Jesu Christi…',2);J.gesto(h.atende-.6,()=>{J.padre.f.opts.conf=false;J.trata=null;sound15('good');J.brilha(d.x,d.z);J.conta();if(J.foi.size===h.quem.length){J.meta('Todos os que pediram comungaram.');J.fala(J.enf,'Obrigada, padre. Volte sempre!',2);J.vence(h.quem.length+' doentes receberam a Comunhão antes do fim da visita.',.7)}},'benze')}});d.o.e.innerHTML='<b><svg viewBox="0 0 60 60"><circle cx=30 cy=30 r=26 /><circle class=vai cx=30 cy=30 r=26 pathLength=100 transform="rotate(-90 30 30)"/></svg>'+Elenco.retrato(Elenco.fiel(d.id))+'<i></i></b>'}
 J.conta=()=>{J.meta('Vá até quem está acordado, antes que durma ou o médico chegue: '+J.foi.size+' de '+h.quem.length+'.');J.pinta()};J.conta();setTimeout(()=>visita39?.J===J&&J.fala(J.enf,'A visita acaba logo, padre. '+h.quem.length+' pediram a Comunhão.',3),500)
 },
 quadro(J,t,dt){
 if(J.fim||!J.h)return;if(t>1.2)J.t+=dt;let m=null;for(const d of J.dt)if(d.quer&&!J.foi.has(d.i)){const e=J.est(d);if(e.k==='medico')m??=d;if(d.k!==e.k){d.k=e.k;d.o.e.className='pt39 leito41 '+e.k;d.o.e.querySelector('i').innerHTML=icon({acordado:'smile',dorme:'moon',medico:'stethoscope'}[e.k]);icons()}d.o.e.querySelector('.vai').style.strokeDasharray=Math.max(0,e.u*100)+' 100'}
 if(J.medEm!==m){J.medEm=m;J.med.rota=[m?[m.x+.62,m.z<0?-.95:.75]:[3.9,.2]];J.med.v=3;J.med.mira=m?[m.x,m.z]:null}
 const r=Math.max(0,J.h.T-J.t),e=J.pe.querySelector('.tempo41');if(e){e.querySelector('b').textContent=Math.ceil(r)+' s';e.querySelector('u').style.width=r/J.h.T*100+'%';e.classList.toggle('pouca',r<12)}
 if(r<=0&&!J.ocupado){const f=J.h.quem.length-J.foi.size;J.erros+=f*2;J.meta('A hora da visita acabou.');J.vence(J.foi.size?J.foi.size+' de '+J.h.quem.length+' comungaram. Amanhã o padre volta para os outros.':'Hoje ninguém pôde comungar. O padre rezou por todos.',.5)}
 },
 pe(J){if(J.h&&!J.pe.querySelector('.tempo41')){J.pe.innerHTML='<div class=tempo41>'+icon('clock')+'<i><u></u></i><b></b></div>';icons()}},
 dica(J){const l=J.dt.filter(d=>d.quer&&!J.foi.has(d.i)).map(d=>({d,e:J.est(d)})),a=l.filter(q=>q.e.k==='acordado'&&q.e.falta>2).sort((x,y)=>x.e.falta-y.e.falta)[0];return a?['Este vai fechar primeiro.',a.d.o]:['Ninguém acordado agora. O próximo é este.',l.sort((x,y)=>x.e.falta-y.e.falta)[0]?.d.o]}
},
/* 2. Bênção da casa: passar uma única vez por cada cômodo. */
{nome:'Bênção da casa',dentro:true,preso:true,arrasta:true,lado:190,tam:J=>[(J.c.W+J.c.H)*1.95*.72+.6,(J.c.W+J.c.H)*1.95*.42+2.2],centro:()=>[0,.3,0],
 monta(J,A){
 const c=J.c=Enigmas39.casa(J.v.nv,J.r),K=1.95,{W,H,N}=c,cx=i=>(i%W-(W-1)/2)*K,cz=i=>(Math.floor(i/W)-(H-1)/2)*K;J.cx=cx;J.cz=cz;J.cam=[c.ini];J.ouro=[]
 const pisos=[0xe2d2ae,0xd9c2a0,0xcfd6cf,0xe5cfc0],par=0xf1e2c4
 start();B(0,-.16,0,W*K+.5,.2,H*K+.5,0x7a5a40);for(let i=0;i<N;i++){B(cx(i),-.03,cz(i),K,.07,K,pisos[(i%W+Math.floor(i/W)*2)%4]);for(let k=0;k<4;k++)B(cx(i)-K/2+(k+.5)*K/4,.007,cz(i),.015,.004,K,0xb79f7d)}
 // Paredes baixas com vão nas portas.
 const muro=(x,z,l,deitada,h)=>deitada?B(x,h/2,z,l,h,.13,par,true):B(x,h/2,z,.13,h,l,par,true),topo=(x,z,l,deitada,h)=>deitada?B(x,h+.02,z,l,.05,.17,0x8d5f3d):B(x,h+.02,z,.17,.05,l,0x8d5f3d)
 const lado=(x,z,deitada,porta,h)=>{if(!porta){muro(x,z,K+.13,deitada,h);topo(x,z,K+.13,deitada,h);return}for(const j of [-1,1]){const d=K/2-.22,q=j*d;deitada?(muro(x+q,z,.52,true,h),topo(x+q,z,.52,true,h)):(muro(x,z+q,.52,false,h),topo(x,z+q,.52,false,h))}deitada?B(x,.012,z,.98,.02,.3,0xb07a4a):B(x,.012,z,.3,.02,.98,0xb07a4a)}
 for(let i=0;i<N;i++){const x=i%W,y=Math.floor(i/W);if(x<W-1)lado(cx(i)+K/2,cz(i),false,Enigmas39.liga(c,i,i+1),.62);else lado(cx(i)+K/2,cz(i),false,false,1.15);if(y<H-1)lado(cx(i),cz(i)+K/2,true,Enigmas39.liga(c,i,i+W),.62);else lado(cx(i),cz(i)+K/2,true,i===c.ini,.34);if(!y)lado(cx(i),cz(i)-K/2,true,false,1.15);if(!x)lado(cx(i)-K/2,cz(i),false,false,.34)}
 // Um móvel no canto de cada cômodo.
 const mov=[()=>{B(0,.2,0,.62,.3,.95,madeira39,true);B(0,.38,0,.56,.12,.9,0xfaf6ea,true);B(0,.42,.16,.6,.1,.6,0x7f9cb5,true);O(0,.47,-.32,.36,.12,.2,0xffffff)},()=>{B(.05,.32,-.1,.6,.62,.55,0xc9c4b8,true);B(.05,.65,-.1,.62,.05,.57,0x4c4a48);for(const x of [-.08,.18])C(x,.69,-.1,.18,.04,.18,0x2f2d2c);C(.18,.8,-.1,.2,.18,.2,0xb5533c,true)},()=>{C(0,.42,0,.72,.06,.72,madeira39,true);C(0,.2,0,.1,.4,.1,escura39);C(0,.5,0,.16,.1,.16,0xe9eef0,true);O(.02,.58,0,.14,.1,.14,0xd0553a);O(-.08,.56,.05,.12,.1,.12,0xe0a13a)},()=>{B(.1,.6,-.1,.5,1.15,.75,0x9a6a42,true);B(-.16,.6,-.1,.03,1.05,.02,escura39);for(const z of [-.18,-.02])O(-.17,.62,z,.05,.05,.05,0xd8b25a)},()=>{B(.1,.25,0,.5,.34,.95,0x9d5a52,true);B(.3,.5,0,.16,.42,.95,0x9d5a52,true);for(const z of [-.42,.42])B(.08,.42,z,.5,.2,.14,0x8a4b44,true)},()=>{B(.15,.36,-.1,.4,.7,.55,0xf4f1e6,true);O(.13,.74,-.1,.34,.1,.4,0xffffff,true);C(.26,.86,-.1,.04,.2,.04,0x9aa5a8)},()=>{B(.1,.42,-.1,.45,.8,.5,madeira39,true);B(.1,.84,-.1,.5,.04,.56,0xffffff);B(.12,1.05,-.1,.05,.4,.05,escura39,true);B(.12,1.12,-.1,.05,.05,.24,escura39,true);C(.05,.93,-.3,.05,.16,.05,0xfff3d2)},()=>{for(let k=0;k<3;k++)C(-.1+k*.15,.18+.05*(k%2),-.1+.1*(k%2),.2,.36,.2,[0xb8623f,0xc9824f][k%2],true);for(let k=0;k<4;k++)O(-.05+.1*k,.55,-.05,.16,.3,.16,0x6b944c,true)},()=>{B(.1,.75,-.1,.35,1.45,.85,0x7d5636,true);for(const y of [.4,.8,1.2])for(let k=0;k<5;k++)B(-.08,y,-.4+k*.14,.12,.24,.09,[0x8f4a3c,0x5a7d86,0xc79a4a,0x6f9a5c][(k+Math.round(y*5))%4])}]
 const q=Enigmas39.baralha(mov.map((_,i)=>i),J.r);const alto=q.filter(k=>k===3||k===8),baixo=q.filter(k=>k!==3&&k!==8);for(let i=0;i<N;i++)local12(cx(i)+.55,0,cz(i)-.55,0,mov[i<W&&alto.length&&i%2===0?alto.shift():baixo[i%baixo.length]]);bake()
 J.pinga=[];const p=J.padreEm(cx(c.ini),cz(c.ini),Math.PI);const balde=A.objeto(()=>{C(0,-.05,0,.16,.16,.16,0xd8b25a,true);C(0,.05,0,.17,.02,.17,0xb8dbe6)});A.pega(p,balde,1,[0,-.1,.04])
 const luz=i=>{const m=new T.Mesh(new T.PlaneGeometry(K-.2,K-.2),new T.MeshBasicMaterial({color:0xffcf5a,transparent:true,opacity:0,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(cx(i),.03,cz(i));m.userData.custom=true;root.add(m);return m};J.ouro=[...Array(N)].map((_,i)=>luz(i))
 // A trilha por onde o padre já passou.
 J.risco=[];J.traca=()=>{for(const m of J.risco)discard(m);J.risco=[];for(let k=1;k<J.cam.length;k++){const a=J.cam[k-1],b=J.cam[k],m=new T.Mesh(new T.BoxGeometry(Math.abs(cx(a)-cx(b))+.11,.02,Math.abs(cz(a)-cz(b))+.11),new T.MeshBasicMaterial({color:0xc98a1f}));m.position.set((cx(a)+cx(b))/2,.045,(cz(a)+cz(b))/2);m.userData.custom=true;root.add(m);J.risco.push(m)}J.ouro.forEach((m,i)=>m.material.opacity=J.cam.includes(i)?.5:0)}
 J.gotas=i=>{for(let k=0;k<9;k++){const m=new T.Mesh(orb,new T.MeshBasicMaterial({color:0x9fd4ea}));const a=Math.random()*6.3,d=.3+Math.random()*.6;m.scale.setScalar(.07);root.add(m);J.anima(.55,u=>m.position.set(cx(i)+Math.cos(a)*d*u,1.2+u*1.1-u*u*2.2,cz(i)+Math.sin(a)*d*u),()=>{m.removeFromParent();m.material.dispose()})}}
 J.sala=[...Array(N)].map((_,i)=>J.alvo({x:cx(i),y:.1,z:cz(i),r:.95,cls:'sala',passo:true,some:()=>i===J.cam.at(-1)||J.cam.includes(i)&&i!==J.cam.at(-2)||!Enigmas39.saidas(c,J.cam.at(-1)).includes(i),faz(){
 if(i===J.cam.at(-2)){return J.arrastando?0:CENAS39[2].volta(J)}
 if(J.fim||J.ocupado||J.cam.includes(i))return;J.cam.push(i);tone15(mode15[Math.min(8,J.cam.length%9)],.22,'triangle',.12);J.segue(cx(i),cz(i),()=>{J.traca();J.gotas(i);if(J.cam.length===N&&!J.fila.length){J.meta('A casa toda foi abençoada.');p.f.opts.conf=true;p.f.opts.estola=0;J.gesto(1.4,()=>{p.f.opts.conf=false;J.vence('Todos os cômodos receberam a bênção.',.5)},'benze')}else if(J.cam.at(-1)===i&&!Enigmas39.saidas(c,i).some(k=>!J.cam.includes(k)))J.fala(p,'Ficou cômodo para trás. Volto alguns passos.')});J.conta()}}))
 J.conta=()=>{J.meta('Passe uma só vez por cada cômodo: '+J.cam.length+' de '+N+'.');for(const o of J.alvos)o.e.classList.toggle('volta',J.sala.indexOf(o)===J.cam.at(-2));J.pinta()};J.cam=[c.ini];J.traca();J.conta();setTimeout(()=>visita39?.J===J&&J.fala(p,'Pax huic dómui.',2.2),600)
 },
 anda:(J,x,z)=>[[x,z]],
 volta(J,tudo){if(J.ocupado||J.fim||J.cam.length<2)return;if(tudo)J.cam=[J.cam[0]];else J.cam.pop();const i=J.cam.at(-1);sound15('tick');J.traca();J.conta();J.pula(J.cx(i),J.cz(i),tudo)},
 pe(J){if(!J.cam)return;J.pe.innerHTML='<div class=voltar39>'+volta39b(J.cam.length>1)+'</div>';icons()},
 clicaPe(J,e){const b=e.target.closest('[data-f]');if(b)this.volta(J,b.dataset.f==='tudo')},
 dica(J){const n=Enigmas39.proximo(J.c,J.cam);if(n==null)return ['Por aqui não dá. Preciso voltar um cômodo.',J.sala[J.cam.at(-2)]];return ['O próximo é este.',J.sala[n]]}
},
/* 3. Direção espiritual: ouvir a pessoa e montar um plano de vida que caiba no dia dela. */
{nome:'Direção espiritual',dentro:true,preso:true,bot:innerHeight>innerWidth?380:330,lado:470,tam:()=>[5.4,3.5],centro:()=>[0,.95,-.1],
 monta(J,A){
 const j=J.j=Enigmas41.plano(J.v.nv,J.r);J.ouvi=0;J.sel=[];sala39(5.4,4.2,0xeadbb8,0x7f6a52);start();janelaF39(-1.5,-2.1);tapete39(0,.1,3.4,2,0x5a7d86,0xd9c08a);B(2.45,.95,-.5,.4,1.9,1.5,0x7d5636,true);for(const y of [.45,.95,1.45])for(let k=0;k<9;k++)B(2.28,y,-1.1+k*.15,.12,.34,.1,[0x8f4a3c,0x5a7d86,0xc79a4a,0x6f9a5c][(k+Math.round(y*5))%4]);B(.9,1.95,-2.07,.07,.8,.05,escura39,true);B(.9,2.08,-2.07,.42,.07,.05,escura39,true)
 C(0,.7,0,1.1,.06,1.1,madeira39,true);C(0,.35,0,.14,.7,.14,escura39);C(0,.05,0,.6,.06,.6,escura39,true);B(.1,.75,.1,.28,.05,.36,0x7a2f38,true);C(-.25,.8,-.15,.13,.13,.13,0xf6f1e4,true);for(const [x,q] of [[-1.05,-1],[1.05,1]])local12(x,0,0,q,()=>cadeira18(0,0,0xc99b5e));bake()
 J.padreEm(1.04,0,-Math.PI/2);J.padre.senta=true;J.padre.mira=null;const g=J.g=A.pessoa(J.v.id,-1.04,0,Math.PI/2,'conversa',{senta:true})
 J.nomes=j.q.map(k=>Enigmas41.queixas[k]);J.ouve=()=>{if(J.ouvi>j.q.length)return;if(J.ouvi<j.q.length)J.fala(g,J.nomes[J.ouvi][0],3.4);else J.fala(g,'Consigo separar uns '+j.tempo+' minutos por dia, padre.',3.6);J.ouvi++;sound15('tick');J.conta()}
 J.min=()=>j.c.filter(c=>J.sel.includes(c[0])).reduce((n,c)=>n+c[2],0);J.cob=k=>j.c.some(c=>J.sel.includes(c[0])&&c[3].includes(k))
 J.toca=k=>{if(J.fim)return;J.sel=J.sel.includes(k)?J.sel.filter(q=>q!==k):[...J.sel,k];sound15('tick');J.conta()}
 J.propoe=()=>{if(J.ocupado||J.fim)return;const n=J.min(),f=j.q.filter(k=>!J.cob(k));if(n>j.tempo){J.erra();return J.fala(g,'Padre, não vou dar conta. São '+(n-j.tempo)+' minutos a mais do que eu tenho.',3.4)}if(f.length){J.erra();return J.fala(g,'E quanto a isto, padre? “'+Enigmas41.queixas[f[0]][0]+'”',3.4)}J.meta('O plano cabe no dia de '+s.ch.people[J.v.id].name.split(' ')[0]+'.');J.fala(g,'Isso eu consigo fazer, padre! Começo hoje.',2.2);J.gesto(1.6,()=>J.vence(s.ch.people[J.v.id].name+' tem um plano de vida com '+J.sel.length+' propósitos.',.4),'benze')}
 J.conta=()=>{J.meta(J.ouvi<=j.q.length?'Primeiro, ouça com calma.':'Escolha práticas que cuidem de tudo e caibam em '+j.tempo+' minutos.');J.pinta()};J.conta();setTimeout(()=>visita39?.J===J&&!J.ouvi&&J.ouve(),500)
 },
 pe(J){const j=J.j;if(!j)return;const chips='<div class=quei41>'+J.nomes.map((n,i)=>'<span class="'+(i>=J.ouvi?'':J.cob(j.q[i])?'ok':'on')+'">'+(i<J.ouvi?icon(J.cob(j.q[i])?'check':'circle')+n[1]:'…')+'</span>').join('')+'</div>',n=J.min();J.pe.innerHTML='<div class=plano41>'+chips+(J.ouvi<=j.q.length?'<button type=button class=gold41 data-c=ouve>'+icon('ear')+'Continuar ouvindo</button>':'<div class=tempo41><b>'+n+' de '+j.tempo+' min</b><i><u class="'+(n>j.tempo?'passa':'')+'" style="width:'+Math.min(100,n/j.tempo*100)+'%"></u></i></div><div class=prat41>'+j.c.map(c=>'<button type=button data-p='+c[0]+' class="'+(J.sel.includes(c[0])?'on':'')+'"><b>'+c[1]+'</b><em>'+c[2]+' min</em><small>'+c[3].map(k=>'<u class="'+(j.q.includes(k)?'sim':'')+'">'+Enigmas41.queixas[k][1]+'</u>').join('')+'</small></button>').join('')+'</div><button type=button class=gold41 data-c=propoe>'+icon('check')+'Propor este plano</button>')+'</div>';icons()},
 clicaPe(J,e){const p=e.target.closest('[data-p]')?.dataset.p,c=e.target.closest('[data-c]')?.dataset.c;if(p){const y=J.pe.querySelector('.prat41')?.scrollTop;J.toca(p);const q=J.pe.querySelector('.prat41');if(q)q.scrollTop=y}else if(c==='ouve')J.ouve();else if(c)J.propoe()},
 dica(J){if(J.ouvi<=J.j.q.length)return ['Vou ouvir até o fim antes de aconselhar.',null];const s=J.j.sol,mais=J.sel.find(k=>!s.includes(k)),falta=s.find(k=>!J.sel.includes(k)),nome=k=>J.j.c.find(c=>c[0]===k)[1];return falta?['“'+nome(falta)+'” ajuda bastante aqui.',null]:mais?['Dá para tirar “'+nome(mais)+'”.',null]:['O plano já está bom. É só propor.',null]}
},
/* 4. Catecismo: as crianças seguram pedaços da oração e o padre chama uma de cada vez, na ordem. */
{nome:'Catecismo das crianças',dentro:true,preso:true,bot:150,lado:230,tam:J=>[J.larg*1.72+.7,innerHeight>innerWidth?5.9:6.9],centro:()=>[-.35,.95,.35],
 monta(J,A){
 J.rod=Enigmas41.turma(J.v.nv,J.r);J.n=0;const N=Math.max(...J.rod.map(o=>o.partes.length));J.larg=innerHeight>innerWidth?3:Math.ceil(N/2);sala39(8.4,7.4,0xf2e4c2,0x6f93a0);start();janelaL39(4.2,-1.6);janelaL39(4.2,1.4);B(-.6,1.8,-3.66,3.6,1.5,.06,0x7a4e2e,true);B(-.6,1.8,-3.62,3.4,1.3,.04,0x35564a);for(const [y,l] of [[2.15,1.9],[1.85,2.5],[1.55,2.2]])B(-.9,y,-3.59,l,.045,.01,0xe9eee0);B(2.6,1.95,-3.66,.09,1.1,.05,escura39,true);B(2.6,2.14,-3.66,.55,.09,.05,escura39,true);bake()
 const [px,pz]=tela41(-J.larg*.86-.5,.4);J.padreEm(px,pz,Math.PI*.6);J.pos=i=>{const L=J.larg,c=i%L,r=Math.floor(i/L),n=Math.min(L,N-r*L),m=Math.ceil(N/L);return tela41((c-(n-1)/2)*1.72+.15,m>2?r*2.5-2.5:r?1.9:-1.5)}
 J.cri=[...Array(N)].map((_,i)=>{const [x,z]=J.pos(i),p=A.pessoa(i||!A.crianca(J.v.id)?J.quem(A.crianca):J.v.id,x,z,-Math.PI/4,'');p.f.g.scale.setScalar(.95);return p})
 J.monta=()=>{const o=J.rod[J.n];J.feito=0;for(const a of [...J.alvos])J.tira(a);J.pl=J.cri.map((p,i)=>{p.f.g.visible=i<o.partes.length;p.alegre=0;p.y=0;if(i>=o.partes.length)return null;const k=o.ordem[i],a=J.alvo({x:p.x,y:1.55,z:p.z,r:.7,cls:'placa41',k,faz(){J.chama(i)}});a.e.innerHTML='<b>'+o.partes[k]+'</b>';return a});J.fala(J.padre,J.n?'Muito bem! Agora: '+o.nome+'.':'Crianças, vamos rezar juntos: '+o.nome+'.',2.6);J.conta()}
 J.chama=i=>{const o=J.rod[J.n],a=J.pl[i],p=J.cri[i];if(J.ocupado||J.fim||a.ok)return;const igual=o.partes[a.k]===o.partes[J.feito];if(a.k!==J.feito&&!igual){J.erra();a.e.classList.remove('nao');void a.e.offsetWidth;a.e.classList.add('nao');J.fala(p,'Ainda não é a minha vez!',1.4);return}
 a.ok=1;a.e.classList.add('ok');J.feito++;p.alegre=1;tone15(mode15[J.feito%9],.3,'triangle',.12);J.anima(.9,()=>{},()=>{p.alegre=0;p.y=0});if(J.feito===o.partes.length){J.conta();sound15('win');J.gesto(1.8,()=>{if(++J.n<J.rod.length)J.monta();else{J.meta('A turma sabe as orações.');J.vence('As crianças estão mais perto da Primeira Comunhão.',.3)}},'benze')}else J.conta()}
 J.conta=()=>{J.meta('Toque nas crianças na ordem da oração.');J.pinta()};J.monta()
 },
 pe(J){const o=J.rod?.[J.n];if(!o||J.feito==null)return;J.pe.innerHTML='<div class=reza41><b>'+o.nome+' <small>'+(J.n+1)+' de '+J.rod.length+'</small></b><p>'+o.partes.map((t,i)=>i<J.feito?'<span>'+t+'</span>':'<i class="'+(i===J.feito?'on':'')+'"></i>').join(' ')+'</p></div>'},
 dica(J){const o=J.rod[J.n],i=J.pl.findIndex(a=>a&&a.k===J.feito);return ['Agora vem “'+o.partes[J.feito]+'”.',J.pl[i]]}
},
/* 5. Procissão: descobrir a ordem certa dos grupos pelas recomendações e sair pela rua. */
{nome:'Procissão de Nossa Senhora',fundo:0xa3b365,preso:true,bot:innerHeight>innerWidth?266:206,lado:300,tam:J=>J.em?[J.N*1.95+1.2,4.6]:[6.6,J.N*1.02+2.6],centro:()=>[0,.6,0],
 monta(J,A){
 const f=J.f=Enigmas41.fila(J.v.nv,J.r),N=J.N=f.g.length;J.em=innerWidth>innerHeight;J.ord=[...f.ini];J.sel=null
 // Deitado, a fila anda para a direita; em pé, ela desce a rua.
 const S=J.em?1.95:2.04;J.pos=i=>J.em?tela41(((N-1)/2-i)*S,.2):tela41(0,((N-1)/2-i)*S);J.ang=J.em?Math.PI/4:-Math.PI/4;const [fx,fz]=[Math.sin(J.ang),Math.cos(J.ang)]
 gramado23();start();const L=N*S+14;for(const [cor,l,y] of [[0xb99a6b,2.7,.012],[0xdcbc8c,2.4,.022]])B(0,y,0,l,.02,L,cor,false,0,J.ang);for(let i=0;i<N+4;i++){const [x,z]=[fx*(i-(N+3)/2)*S,fz*(i-(N+3)/2)*S],q=[fz,-fx];for(const w of [-1,1])if((i+w)%2){C(x+q[0]*w*1.75,.75,z+q[1]*w*1.75,.07,1.5,.07,0x7a4e2e);O(x+q[0]*w*1.75,1.55,z+q[1]*w*1.75,.16,.16,.16,0xe0a63a);O(x+q[0]*w*1.75,1.25,z+q[1]*w*1.75,.34,.26,.34,[0xffffff,0x5b86c4,0xf2c14e][i%3])}}
 const casas=J.em?[[-7,-4.6],[-2.6,-4.9],[2.2,-4.8],[6.8,-4.6]]:[[-3.9,-6.4],[4,-3.4],[-4.2,.4],[4.1,3.6]];casas.forEach(([u,v],i)=>{const [x,z]=tela41(u,v);casinha21(x,z,0,i+2,{w:2,d:1.6,h:1.25,cor:paredes21[(i*3+2)%8],telha:telhas21[i%5],porta:portas21[i%5]})});bake()
 J.gr={};J.ord.forEach((k,i)=>{const [x,z]=J.pos(i),m={cruz:1,coro:3,criancas:3,irmas:3,homens:2,andor:2,padre:1,povo:3}[k],off=m===1?[[0,0]]:m===2?[[-.5,0],[.5,0]]:[[-.5,.1],[0,-.2],[.5,.1]],g={k,i,off,p:[]}
 for(let q=0;q<m;q++){const fil=k==='criancas'?A.crianca:k==='irmas'?A.mulher:k==='homens'||k==='andor'?A.homem:A.adulto,[a,b]=off[q],X=x+fz*a+fx*b,Z=z-fx*a+fz*b,p=k==='padre'?J.padreEm(X,Z,J.ang):A.pessoa(k==='cruz'?'coroinha':k==='povo'&&!q?J.v.id:J.quem(fil),X,Z,J.ang,{coro:'le',criancas:'serve',irmas:'terco',homens:'vela',andor:'carrega',povo:'terco'}[k]||'',k==='andor'?{ombro:q?-1:1}:{i:0});p.v=4.4;g.p.push(p)}
 if(k==='cruz')A.pega(g.p[0],A.objeto(()=>{B(0,.35,0,.05,2.1,.05,0x7a4e2e);B(0,1.5,0,.06,.62,.06,0xe0b04a,true);B(0,1.6,0,.42,.06,.06,0xe0b04a,true)}),1,[-.1,0,.05]),g.p[0].faz='vela'
 if(k==='padre')g.p[0].f.opts.barrete=true
 if(k==='andor')g.m=J.solto(()=>{B(0,1.32,0,.75,.08,.7,madeira39,true);for(const q of [-.3,.3])B(0,1.27,q,1.7,.06,.06,escura39);for(let n=0;n<14;n++){const a=n*.449;G(Math.cos(a)*.3,1.42,Math.sin(a)*.28,.13,.13,.13,[0xfaf3e6,0xe9909a,0xf2c14e][n%3])}C(0,1.45,0,.34,.16,.34,0xe0b04a,true);imagem19('maria',0,1.52,0,.62)},x,z,0,J.ang)
 J.gr[k]=g})
 J.alv=J.ord.map((_,i)=>{const [x,z]=J.pos(i),o=J.alvo({x,y:.05,z,r:.95,cls:'fila41',i,faz(){J.troca(i)}});return o})
 J.nomes={cruz:'Cruz',criancas:'Crianças',coro:'Coro',irmas:'Filhas de Maria',homens:'Irmãos',andor:'Andor',padre:'Padre',povo:'Povo'}
 J.poe=()=>J.ord.forEach((k,i)=>{const g=J.gr[k],[x,z]=J.pos(i);g.i=i;g.p.forEach((p,q)=>{const [a,b]=g.off[q],X=x+fz*a+fx*b,Z=z-fx*a+fz*b;if(Math.hypot(p.x-X,p.z-Z)>.05)p.rota=[[X,Z]]})})
 J.troca=i=>{if(J.fim||J.ocupado)return;if(J.sel==null){J.sel=i;sound15('tick');return J.conta()}if(J.sel===i){J.sel=null;return J.conta()}const a=J.sel;(J.hist??=[]).push([...J.ord]);[J.ord[a],J.ord[i]]=[J.ord[i],J.ord[a]];J.sel=null;sound15('place');J.poe();J.conta();if(f.pistas.every(d=>Enigmas41.vale(d,J.ord))){J.meta('A procissão está formada!');sound15('good');J.gesto(1.3,()=>{J.fala(J.padre,'Ave, maris stella…',3);J.sai=1;for(const g of Object.values(J.gr))for(const p of g.p){p.v=1.1;p.rota=[[p.x+fx*30,p.z+fz*30]]}J.vence('Nossa Senhora passou por toda a rua, e a vila rezou junto.',3.2)})}}
 J.conta=()=>{J.alv.forEach((o,i)=>{o.e.classList.toggle('on',J.sel===i);o.e.innerHTML='<b>'+(i+1)+'</b><span>'+J.nomes[J.ord[i]]+'</span>'});J.meta(J.sel==null?'Siga as recomendações. Toque em dois grupos para trocar.':'Agora toque no grupo que troca com '+J.nomes[J.ord[J.sel]]+'.');J.pinta()};J.conta()
 },
 quadro(J){const g=J.gr?.andor;if(!g)return;const [a,b]=g.p;g.m.position.set((a.x+b.x)/2,(a.mov?.02*Math.sin(performance.now()/90):0),(a.z+b.z)/2);for(const q of Object.values(J.gr))if(!J.sai)for(const p of q.p)if(!p.rota.length)p.a+=Math.atan2(Math.sin(J.ang-p.a),Math.cos(J.ang-p.a))*.2},
 volta(J){if(J.hist?.length&&!J.ocupado&&!J.fim){J.ord=J.hist.pop();J.sel=null;J.poe();J.conta()}},
 pe(J){if(!J.ord||J.sai)return void(J.pe.innerHTML='');J.pe.innerHTML='<div class=rec41><ul>'+J.f.pistas.map(d=>{const v=Enigmas41.vale(d,J.ord);return '<li class="'+(v?'ok':'')+'">'+icon(v?'check':'circle')+d.txt+'</li>'}).join('')+'</ul></div>';icons()},
 dica(J){const i=J.f.certo.findIndex((k,i)=>J.ord[i]!==k),k=J.f.certo[i];return [J.nomes[k]+' fica no lugar '+(i+1)+'.',J.alv[J.ord.indexOf(k)]]}
}]
