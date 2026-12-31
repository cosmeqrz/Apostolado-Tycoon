// Arrumar a casinha: separar a bagunça, varrer, pôr as cadeiras e montar o altar. Depois, pintar as paredes.
const altarPassos20=[
 ['mesa','table-2','Mesa','Uma mesa firme e bem centrada.'],
 ['toalhas','layers','Toalhas de linho','Três toalhas de linho cobrem o altar.'],
 ['caixa','package-open','Altar portátil','Dentro dele vai a pedra com relíquias de mártires.'],
 ['cruz','cross','Crucifixo e sacras','O crucifixo fica no centro, à vista do padre.'],
 ['velas','flame','Duas velas','Na Missa rezada acendem-se duas velas.'],
 ['relicario','cross','Relicário','Coloque o relicário abaixo do crucifixo central.'],
 ['flores','flower-2','Flores','Enfeite os lados do altar. O missal e o cálice aguardam na sacristia.']]
function mutirao20(etapa){
 if(workshopActive)return
 D.close();s.ch.arruma??={feito:[],fase:0}
 const mem=s.ch.arruma,fases=etapa===0?['bagunca','chao','cadeiras','altar']:['parede']
 stagePlace(false,true);workshopActive=true;document.body.classList.add('working8');folk16.visible=false;char.visible=false
 const ui=document.createElement('section');ui.className='mutirao20';document.body.append(ui)
 ui.innerHTML='<div class=topo20><div class=linha20><b></b><button type=button aria-label="Sair" class=sai20>'+icon('x')+'</button></div><p></p><progress max=1 value=0></progress><ol></ol></div><div class=lupa20><button type=button aria-label="Aproximar">'+icon('zoom-in')+'</button><button type=button aria-label="Afastar">'+icon('zoom-out')+'</button><button type=button aria-label="Ver a casa inteira">'+icon('scan')+'</button></div><div class=fala20></div><div class=bandeja20></div>'
 const $u=q=>ui.querySelector(q),bandeja=$u('.bandeja20')
 let fase=clamp(mem.fase||0,0,fases.length-1),vivo=true,arrasta=null,ponteiro=null,combo=0,erros=0,inicio=performance.now(),mede=0,feitoFase=false,vassoura=null,altarG=null,passoAltar=0,escolhida=null,falaFim=0
 const anima=[],po=[]
 // Vista: dois dedos aproximam e arrastam; no computador, a roda do mouse. Os botões fazem o mesmo.
 let perto=false,tudo20=18.6
 const dedos=new Map()
 function quadro(){
 if(perto)return camera()
 // Em telas em pé, a casa inteira precisa caber na largura.
 const a=innerWidth/innerHeight;panX=-1.35;panZ=a<1?-.35:-1.05;span=a<1?13.4/Math.max(.62,a)*1.02:18.6;tudo20=span;camera();dirty=true
 }
 const inteira=()=>{perto=false;quadro()}
 function lupa(f,x=innerWidth/2,y=innerHeight/2){
 const a=groundAt(x,y);span=clamp(span*f,tudo20*.2,tudo20*1.7);perto=Math.abs(span/tudo20-1)>.03;camera();if(!perto)return quadro()
 const d=a.sub(groundAt(x,y));leva20(d.x,d.z)
 }
 function leva20(x,z){panX=clamp(panX+x,-6.5,4.5);panZ=clamp(panZ+z,-6,5.5);camera();dirty=true}
 const pinca=()=>{const [a,b]=[...dedos.values()];return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,n:Math.hypot(a.x-b.x,a.y-b.y)}}
 let gesto20=null,passeia=null
 // Um dedo no vazio leva a vista pela casa.
 const passeio20=e=>{passeia={x:e.clientX,y:e.clientY}}
 // O segundo dedo interrompe o que o primeiro fazia: a peça volta para onde estava.
 function solta20(){
 ponteiro=null;rastro=null;for(const b of bandeja.children)b.classList.remove('sobre')
 if(arrasta){const {p}=arrasta,[x,z]=p.casa;p.g.position.set(x,floor9(x,z),z);arrasta=null}marca(null)
 }
 function fala(t,cls=''){const e=$u('.fala20');e.textContent=t;e.className='fala20 on '+cls;e.style.bottom=(bandeja.offsetHeight?bandeja.offsetHeight+34:70)+'px';falaFim=performance.now()+2300}
 const barra=v=>{$u('progress').value=v}
 const tela=(x,y,z)=>{const p=new V(x,y,z).project(cam);return [(p.x+1)*innerWidth/2,(1-p.y)*innerHeight/2]}
 const raio20=new T.Raycaster(),alvo20=new T.Vector2()
 const mira=e=>{alvo20.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);raio20.setFromCamera(alvo20,cam);return raio20}
 const plano=new T.Plane(new V(0,1,0),0),noChao=(e,y=0)=>{plano.constant=-y;return mira(e).ray.intersectPlane(plano,new V())}
 const nota=k=>tone15(mode15[Math.min(8,k)]*1.2,.22,'triangle',.12)
 const move=(f,d,fim)=>anima.push({f,d,t:0,fim})
 function poeira(x,y,z,n=3,cor=0xcdb68e){
 for(let i=0;i<n&&po.length<46;i++){const m=new T.Mesh(orb,new T.MeshBasicMaterial({color:cor,transparent:true,opacity:.5}));m.position.set(x,y+.05,z);m.userData.v=[(Math.random()-.5)*1.3,.5+Math.random()*.7,(Math.random()-.5)*1.3];m.userData.t=0;root.add(m);po.push(m)}
 }
 const textos={
 bagunca:['Separe a bagunça','Arraste cada coisa para o lugar certo. O que ainda serve não vai para o lixo.'],
 chao:['Varra a casa','Passe a vassoura até o chão aparecer. Não esqueça a sacristia.'],
 cadeiras:['Ponha as cadeiras','Toque nas marcas do chão ou passe o dedo por cima delas.'],
 altar:['Monte o altar','Coloque cada peça na ordem certa, de baixo para cima.'],
 parede:['Pinte as paredes','Passe o rolo nas paredes até sumirem as manchas.']}
 let marcas=[],pilhaG=null
 $u('.lupa20').childNodes.forEach((b,i)=>b.onclick=()=>i===2?inteira():lupa(i?1.35:.74))
 ui.onwheel=e=>{e.preventDefault();lupa(Math.exp(e.deltaY*.001),e.clientX,e.clientY)}
 function entra(){
 inteira();feitoFase=false;combo=0;arrasta=null;escolhida=null;vassoura&&discard(vassoura);vassoura=null
 const k=fases[fase],[t,h]=textos[k];$u('.linha20 b').textContent=t;$u('.topo20 p').textContent=h;barra(0)
 $u('ol').innerHTML=fases.length>1?fases.map((_,i)=>'<li class="'+(i<fase?'ok':i===fase?'on':'')+'">'+['Bagunça','Chão','Cadeiras','Altar'][i]+'</li>').join(''):''
 bandeja.innerHTML='';bandeja.className='bandeja20 '+k
 if(k==='bagunca'){
 bandeja.innerHTML=destinos20.map(([d,ic,n],i)=>'<button type=button data-d='+i+'>'+icon(ic)+'<b>'+n+'</b></button>').join('')
 for(const b of bandeja.children)b.onclick=()=>{if(escolhida)entrega(escolhida,+b.dataset.d)}
 if(!pecas20.length)return proxima();contaPecas()
 }
 if(k==='chao'||k==='parede'){
 start()
 if(k==='chao'){beam(0,.1,0,.35,1.55,.3,.045,0xc9a062);B(0,.16,0,.52,.13,.13,0x8d6240,true);for(let i=0;i<9;i++)B(-.23+i*.058,.05,0,.05,.16,.12,i%2?0xd9b566:0xc79d4c)}
 else{C(0,0,.09,.14,.52,.14,0xfaf3e0,true,0,0,Math.PI/2);beam(.3,0,.09,.3,-.12,.2,.025,0x77736a);beam(.3,-.12,.2,0,-.3,.2,.025,0x77736a);beam(0,-.3,.2,0,-.85,.28,.045,0xb5493a)}
 vassoura=bake(k==='chao'?.4:0,k==='chao'?1:-3.6);if(k==='parede')vassoura.position.y=1.5
 for(const q of sujas20)if(q.nome===k){q.total=soma(q);q.falta=1}
 }
 if(k==='cadeiras'){
 marcas=[];for(const [X,z] of fileiras20())for(const dx of [-.92,-.31,.31,.92]){const m=new T.Mesh(new T.RingGeometry(.17,.25,26),new T.MeshBasicMaterial({color:0xffdf8a,transparent:true,opacity:.95,depthWrite:false}));m.userData.custom=true;m.rotation.x=-Math.PI/2;m.position.set(X+dx,.03,z);root.add(m);marcas.push({x:X+dx,z,m})}
 }
 if(k==='altar'){
 passoAltar=0;bandeja.innerHTML=altarPassos20.map((_,i)=>i).sort((a,b)=>daily7(300+a)-daily7(300+b)).map(i=>'<button type=button data-p='+i+'>'+icon(altarPassos20[i][1])+'<b>'+altarPassos20[i][2]+'</b></button>').join('')
 for(const b of bandeja.children)b.onclick=()=>monta(+b.dataset.p,b)
 }
 icons();dirty=true
 }
 function contaPecas(){barra(1-pecas20.length/entulho20lista.length)}
 function entrega(p,d){
 const nome=nomes20[p.k];marca(null)
 if(d!==p.d){
 erros++;combo=0;sound15('bad');fala(p.d===2?nome+': isto ainda serve.':p.d===1?nome+': o ferro-velho aproveita.':nome+': isto é lixo mesmo.','ruim')
 const de=p.g.position.clone(),[x,z]=p.casa,y=floor9(x,z);move(u=>p.g.position.set(de.x+(x-de.x)*u,de.y+(y-de.y)*u+.6*Math.sin(u*Math.PI),de.z+(z-de.z)*u),.35);return
 }
 combo++;nota(combo);pecas20.splice(pecas20.indexOf(p),1);mem.feito.push(p.i);save()
 const b=bandeja.children[d];b.classList.remove('pula');void b.offsetWidth;b.classList.add('pula')
 fala(combo>2?nome+' • '+combo+' seguidas!':nome,'bom');const de=p.g.position.clone(),ate=noChao({clientX:b.getBoundingClientRect().left+b.offsetWidth/2,clientY:b.getBoundingClientRect().top},.4)
 poeira(de.x,de.y,de.z,3);move(u=>{p.g.position.lerpVectors(de,ate,u);p.g.scale.setScalar(Math.max(.02,1-u))},.28,()=>discard(p.g))
 contaPecas();if(!pecas20.length)proxima()
 }
 function marca(p){escolhida=p;for(const q of pecas20)q.g.scale.setScalar(q===p?1.12:1);bandeja.classList.toggle('pronta',!!p);dirty=true}
 // Quanto de sujeira ainda existe: uma cópia pequena do desenho basta para medir.
 const mini=document.createElement('canvas');mini.width=mini.height=28;const mg=mini.getContext('2d',{willReadFrequently:true})
 function soma(q){mg.clearRect(0,0,28,28);mg.drawImage(q.c,0,0,28,28);const d=mg.getImageData(0,0,28,28).data;let n=0;for(let i=3;i<d.length;i+=4)n+=d[i];return Math.max(1,n)}
 let rastro=null
 function esfrega(e){
 const k=fases[fase],lista=sujas20.filter(q=>q.nome===k),h=mira(e).intersectObjects(lista.map(q=>q.m))[0];if(!h){rastro=null;return false}
 const q=lista.find(q=>q.m===h.object),x=h.uv.x*q.c.width,y=(1-h.uv.y)*q.c.height,R=(k==='chao'?.52:.46)*q.k
 const de=rastro&&rastro.q===q?rastro:{x,y},n=Math.max(1,Math.ceil(Math.hypot(x-de.x,y-de.y)/(R*.4)));q.g.globalCompositeOperation='destination-out'
 for(let i=1;i<=n;i++){const X=de.x+(x-de.x)*i/n,Y=de.y+(y-de.y)*i/n,g=q.g.createRadialGradient(X,Y,R*.45,X,Y,R);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');q.g.fillStyle=g;q.g.fillRect(X-R,Y-R,R*2,R*2)}
 q.tex.needsUpdate=true;q.mexeu=true;const p=h.point
 if(rastro&&Math.random()<.4)poeira(p.x,p.y,p.z,1,k==='chao'?0xcdb68e:0xfff6df)
 if(vassoura){vassoura.position.copy(p);if(k==='chao'){vassoura.rotation.y=.5*Math.sin(performance.now()*.012)}else{vassoura.rotation.set(0,Math.abs(q.m.rotation.y)>.1?-Math.PI/2:0,0)}}
 if(!rastro||Math.hypot(x-rastro.x,y-rastro.y)>R*1.6){if(performance.now()-mede>140){tone15(k==='chao'?1500+Math.random()*500:700+Math.random()*200,.05,'triangle',.02)}}
 rastro={q,x,y};dirty=true
 if(performance.now()-mede>220)confere()
 return true
 }
 function confere(){
 mede=performance.now();const k=fases[fase],l=sujas20.filter(q=>q.nome===k&&q.total);if(!l.length)return
 let area=0,falta=0;for(const q of l){if(q.mexeu){q.falta=soma(q)/q.total;q.mexeu=false;if(q.falta<(k==='chao'?.16:.24)&&!q.limpa){q.limpa=true;q.falta=0;move(u=>{q.m.material.opacity=1-u},.4);nota(++combo+2)}}const a=q.w*q.h;area+=a;falta+=a*(q.limpa?0:q.falta)}
 barra(1-falta/area);if(l.every(q=>q.limpa))proxima()
 }
 function cadeira(e){
 const p=noChao(e,.1);if(!p)return false;let achou=false
 for(const q of marcas)if(!q.ok&&Math.hypot(q.x-p.x,q.z-p.z)<.33){achou=true
 q.ok=true;q.m.visible=false;combo++;nota(combo%9);const i=marcas.filter(m=>m.ok).length
 start();cadeira18(0,0,[0xf6f4ee,0xf6f4ee,0x7fa3b8,0xf6f4ee,0x8fae8d][i%5]);const g=bake(...pilha20),[X,Z]=pilha20
 move(u=>{g.position.set(X+(q.x-X)*u,.7*(1-u)+1.1*Math.sin(u*Math.PI),Z+(q.z-Z)*u);g.rotation.y=(1-u)*2.4},.34,()=>{poeira(q.x,.05,q.z,2);sound15('place')})
 barra(i/marcas.length);if(i===marcas.length){pilhaG20&&(pilhaG20.visible=false);proxima()}
 }
 return achou
 }
 function monta(i,b){
 if(feitoFase)return
 if(i!==passoAltar){erros++;combo=0;sound15('bad');b.classList.remove('nega');void b.offsetWidth;b.classList.add('nega');return fala('Primeiro: '+altarPassos20[passoAltar][2].toLowerCase()+'.','ruim')}
 passoAltar++;combo++;nota(combo+1);b.disabled=true;fala(altarPassos20[i][3],'bom');if(altarG)discard(altarG)
 start();Oratorio21.mesa(passoAltar);altarG=bake(0,-2.95);const y0=floor9(0,-2.95);move(u=>{altarG.position.y=y0+.16*(1-u)*Math.abs(Math.cos(u*9))},.45)
 if(passoAltar===2)poeira(0,1.3,-2.6,4,0xffffff);barra(passoAltar/7);if(passoAltar===7)proxima()
 }
 function proxima(){
 if(feitoFase)return;feitoFase=true;sound15('good');fala(['Muito bem!','Que beleza!','Ficou ótimo!','Tudo pronto!'][fase],'bom')
 setTimeout(()=>{if(!vivo)return;if(fase+1<fases.length){fase++;if(etapa===0){mem.fase=fase;save()}entra()}else fim()},900)
 }
 function sai(){
 vivo=false;window.removeEventListener('resize',quadro);ui.remove();workshopActive=false;document.body.classList.remove('working8');for(const m of po)m.material.dispose()
 }
 function fim(){
 sai();const tempo=(performance.now()-inicio)/1000,estrelas=erros>6?1:erros>2||tempo>210?2:3,xp=24+estrelas*6,pts=2+estrelas
 spend(custo43(etapa+1));award(xp,pts,20);s.ch.rep++;if(ready())s.ch.from=s.day+1;const retorno=reforma26();delete s.ch.arruma
 stagePlace(false,true);sound15('level')
 sheet15('v15-small',etapa?'Paredes novas':'Casa arrumada','<div class=estrelas20>'+[1,2,3].map(i=>'<i class="'+(i<=estrelas?'on':'')+'">'+icon('star')+'</i>').join('')+'</div>'+card(etapa?'A casinha ganhou cor':'O altar está pronto',(etapa?'A casa está pronta para a primeira Missa. Convide as famílias.':'As cadeiras estão no lugar e a sacristia já serve. Agora falta pintar.'))+retorno+card('+'+xp+' de zelo • +'+pts+' de estima dos fiéis',cash(custo43(etapa+1,1))+' em material'+(livre13()?'':' • −20 de energia'))+btn(etapa?'Ver a agenda':'Próxima etapa',etapa?planner:repair,'gold')+btn('Ver a casinha',()=>D.close(),''))
 }
 ui.onpointerdown=e=>{
 if(e.target.closest('button'))return
 ui.setPointerCapture(e.pointerId);dedos.set(e.pointerId,{x:e.clientX,y:e.clientY})
 if(dedos.size>1){passeia=null;solta20();gesto20=dedos.size===2?pinca():null;return}
 ponteiro=e.pointerId;const k=fases[fase];if(feitoFase)return
 if(k==='bagunca'){
 let melhor=62,p=null;for(const q of pecas20){const [x,y]=tela(q.g.position.x,q.g.position.y+.28,q.g.position.z),n=Math.hypot(x-e.clientX,y-e.clientY);if(n<melhor){melhor=n;p=q}}
 marca(p);if(p){arrasta={p,x:e.clientX,y:e.clientY,longe:false};sound15('tick');fala(nomes20[p.k])}else passeio20(e)
 }else if(k==='cadeiras'){if(!cadeira(e))passeio20(e)}else if(k==='altar')passeio20(e);else{rastro=null;if(!esfrega(e))passeio20(e)}
 }
 const sobre=e=>[...bandeja.children].findIndex(b=>{const r=b.getBoundingClientRect();return e.clientX>r.left-10&&e.clientX<r.right+10&&e.clientY>r.top-16})
 ui.onpointermove=e=>{
 if(dedos.has(e.pointerId))dedos.set(e.pointerId,{x:e.clientX,y:e.clientY})
 if(gesto20&&dedos.size===2){
 const q=pinca();if(q.n>8&&gesto20.n>8)lupa(gesto20.n/q.n,q.x,q.y)
 if(perto){const d=groundAt(gesto20.x,gesto20.y).sub(groundAt(q.x,q.y));leva20(d.x,d.z)}gesto20=q;return
 }
 if(passeia&&dedos.size===1&&dedos.has(e.pointerId)){const d=groundAt(passeia.x,passeia.y).sub(groundAt(e.clientX,e.clientY));passeia={x:e.clientX,y:e.clientY};perto=true;return leva20(d.x,d.z)}
 if(ponteiro!==e.pointerId||feitoFase)return;const k=fases[fase]
 if(arrasta){
 if(Math.hypot(e.clientX-arrasta.x,e.clientY-arrasta.y)>8)arrasta.longe=true
 if(arrasta.longe){const p=noChao(e,.45);if(p){arrasta.p.g.position.copy(p);dirty=true}const j=sobre(e);[...bandeja.children].forEach((b,i)=>b.classList.toggle('sobre',i===j))}
 }else if(k==='cadeiras')cadeira(e);else if(k==='chao'||k==='parede')esfrega(e)
 }
 ui.onpointerup=ui.onpointercancel=e=>{
 dedos.delete(e.pointerId);passeia=null;gesto20=dedos.size===2?pinca():null
 if(ponteiro!==e.pointerId)return;ponteiro=null;rastro=null;[...bandeja.children].forEach(b=>b.classList.remove('sobre'))
 if(['chao','parede'].includes(fases[fase])&&!feitoFase)confere()
 const a=arrasta;arrasta=null;if(!a||!a.longe)return
 const j=e.type==='pointerup'?sobre(e):-1;if(j>=0)return entrega(a.p,j)
 let {x,z}=a.p.g.position;if(!inside11(x,z,.2))[x,z]=a.p.casa;else a.p.casa=[x,z]
 a.p.g.position.set(x,floor9(x,z),z);marca(null)
 }
 $u('.sai20').onclick=()=>{sai();save();stagePlace(false,true)}
 let antes=performance.now(),sombra=2
 function volta(t){
 if(!vivo)return
 const dt=Math.min(.06,(t-antes)*.001);antes=t
 for(const a of [...anima]){a.t=Math.min(1,a.t+dt/a.d);const u=1-(1-a.t)**2;a.f(u);if(a.t===1){anima.splice(anima.indexOf(a),1);a.fim?.()}dirty=true}
 for(const m of [...po]){const v=m.userData.v,u=m.userData.t+=dt*1.5;m.position.x+=v[0]*dt;m.position.y+=v[1]*dt;m.position.z+=v[2]*dt;m.scale.setScalar(.12+u*.34);m.material.opacity=.42*(1-u);if(u>=1){m.removeFromParent();m.material.dispose();po.splice(po.indexOf(m),1)}dirty=true}
 if(anima.length||arrasta||rastro)sombra=2;if(sombra>0){sombra--;gl.shadowMap.needsUpdate=true}
 if(fases[fase]==='cadeiras')for(const q of marcas)if(!q.ok){q.m.scale.setScalar(1+.12*Math.sin(t*.006+q.x*2));dirty=true}
 if(falaFim&&t>falaFim){falaFim=0;$u('.fala20').classList.remove('on')}
 requestAnimationFrame(volta)
 }
 window.addEventListener('resize',quadro);quadro()
 // Quem volta à arrumação encontra o que já fez.
 if(etapa===0&&fase>1)for(const q of sujas20)if(q.nome==='chao')q.m.visible=false
 if(etapa===0&&fase>2){for(const [X,z] of fileiras20()){start();cadeiras18();bake(X,z)}pilhaG20&&(pilhaG20.visible=false)}
 entra();requestAnimationFrame(t=>{antes=t;volta(t)})
 window.mutirao20atual={get fase(){return fases[fase]},entrega:(i,d)=>entrega(pecas20[i],d),monta:i=>monta(i,bandeja.querySelector('[data-p="'+i+'"]')),tela}
}
