// Colocar objetos no celular: tela cheia, grade no chão e só os controles embaixo.
// Os dedos aproximam e movem a vista. A posição da peça muda pelas setas.
const dedo38=e=>toque31&&e.pointerType!=='mouse'
const alvo38=()=>{const t=studio;return t?.pincel?.a||(t?.mover38?selected11():null)||(t?.place?church():null)}
const poe38=()=>toque31&&!!studio&&!studio.ver38&&!studio.plan&&!!alvo38()
// Espaço livre da vista quando só a barra de baixo aparece.
const livre38=()=>{const t=studio;if(!t?.poeOn38&&!t?.ver38)return null;const b=$('#barra38');return innerHeight<500&&innerWidth>innerHeight?[6,t.ver38?58:14]:[10,(b?.offsetHeight||170)+14]}

/* ---------- Grade ---------- */
function areas38(){
 if(!room)return [0,...s.land].map(i=>{const [x,X,z,Z]=lots[i];return [x,z,X,Z]})
 if(s.blocks)return low12().map(a=>[a.x,a.z,a.x+a.w,a.z+a.d])
 const [w,d]=half(),e=wing11();return [[-w,-d,w,d],...(e?[[e.x-e.W/2,-d-e.D,e.x+e.W/2,-d]]:[])]
}
function grade38(){
 const t=studio;if(t.grade38){t.grade38.removeFromParent();t.grade38.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});t.grade38=null}
 if(!t.poeOn38)return
 const g=t.grade38=new T.Group(),fino=[],forte=[],passo=room?.5:1,cheio=room?1:5,y=room?.19:.1
 // Faixas finas em vez de linhas, para a grade aparecer bem em telas com muitos pontos.
 const faixa=(f,x,z,X,Z)=>{const e=(room?.011:.03)*(f?1:1.7),a=x-e,b=X+e,c=z-e,d=Z+e;(f?fino:forte).push(a,y,c,a,y,d,b,y,d,a,y,c,b,y,d,b,y,c)}
 for(const [x,z,X,Z] of areas38()){
 for(let k=Math.ceil(x/passo);k*passo<=X;k++)faixa(k*passo%cheio,k*passo,z,k*passo,Z)
 for(let k=Math.ceil(z/passo);k*passo<=Z;k++)faixa(k*passo%cheio,x,k*passo,X,k*passo)
 }
 for(const [l,o] of [[fino,room?.4:.3],[forte,room?.62:.55]]){const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(l,3));const m=new T.Mesh(b,new T.MeshBasicMaterial({color:room?0x1d4f86:0xfffbe8,transparent:true,opacity:o,depthWrite:false}));m.userData.custom=true;m.renderOrder=2;g.add(m)}
 root.add(g)
}
const pinta38=highlight11;highlight11=function(){
 pinta38();const t=studio;if(!t?.poeOn38||!t.overlay)return
 const a=alvo38();if(!a)return;const ok=!measured11(()=>issue11(a)),y=lift11(a)+.2
 for(const [x,z,w,d] of rectangles11(a)){const m=new T.Mesh(new T.PlaneGeometry(w+.1,d+.1),new T.MeshBasicMaterial({color:ok?0x7fc96a:0xe2543c,transparent:true,opacity:.5,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.userData.custom=true;t.overlay.add(m)}
}

/* ---------- Entrar e sair ---------- */
function entra38(){
 const t=studio,a=alvo38();t.poeOn38=true;t.de38=t.pincel?null:{x:a.x,z:a.z,r:a.r};t.antesS38=t.pincel?null:snapshot11()
 t.cam38=t.place?null:{span:t.span,yaw:t.yaw,pitch:t.pitch,target:t.target.clone()}
 document.body.classList.add('pondo38');t.doc.classList.add('poe38')
 // De cima e alinhada: cada seta anda na direção que aparece na tela.
 t.yaw=0;t.pitch=room?1.2:1.12;const [w,d]=size(a);t.span=t.place?Math.max(38,half()[1]*3.4):Math.max(room?9:15,Math.max(w,d)*3)
 t.target.set(a.x,room?.5:0,a.z);frente38();barra38();grade38();highlight11();render11()
}
function sai38(){
 const t=studio;document.body.classList.remove('pondo38');if(!t)return
 t.poeOn38=false;t.mover38=false;t.doc.classList.remove('poe38');$('#barra38')?.remove();grade38()
 if(t.cam38){Object.assign(t,t.cam38);t.cam38=null}
}
const ui38=ui11;ui11=function(){
 const t=studio;if(t?.ver38)return barraVer38()
 if(t?.poeOn38&&!poe38())sai38()
 ui38.apply(this,arguments)
 if(!studio||studio!==t)return
 if(poe38()&&!t.poeOn38)entra38();else if(t.poeOn38)barra38()
 t.doc.classList.toggle('obra38',!!t.obra38);passos38()
}
const desenha38=draw11;draw11=function(){desenha38.apply(this,arguments);if(studio?.poeOn38&&studio.grade38?.parent!==root){grade38();render11()}}
const sai38a=leave11;leave11=function(){document.body.classList.remove('pondo38','vendo38');return sai38a.apply(this,arguments)}

/* ---------- Barra de baixo ---------- */
const motivo38=()=>{const a=alvo38();return a?measured11(()=>issue11(a)):''}
function barra38(){
 const t=studio,a=alvo38();if(!a)return
 let e=$('#barra38');if(!e){e=document.createElement('div');e.id='barra38';t.doc.append(e)}
 const nome=t.place?'A igreja no lote':(evolution11[a.type]?.[0]?.[a.lv||0]||defs[a.type][0]).split(' • ')[0],preco=t.place?total11():t.pincel?price15(a.type):0,k=t.place?'c':t.pincel?'n':'m'
 if(e.dataset.k!==k+a.id+a.type){
 e.dataset.k=k+a.id+a.type;e.className='col38'
 const seta=(d,ic,n)=>'<button type=button class="s38 '+d+'" data-s="'+d+'" aria-label="'+n+'">'+icon(ic)+'</button>'
 e.innerHTML='<div class=est38><b></b><span></span></div><div class=setas38>'+(fixo31(a.type)&&a.type!=='capela'?'<i></i>':'<button type=button class="s38 gira" data-c=gira aria-label="Girar">'+icon('rotate-cw')+'</button>')+seta('c','arrow-up','Para cima')+'<button type=button class="s38 aqui" data-c=aqui aria-label="Trazer para o meio da tela">'+icon('crosshair')+'</button>'+seta('e','arrow-left','Para a esquerda')+seta('b','arrow-down','Para baixo')+seta('d','arrow-right','Para a direita')+'</div><div class=fim38><button type=button class=ok38 data-c=ok>'+icon('check')+'<span>Confirmar</span></button>'+(t.pincel?'<button type=button class=mais38 data-c=mais>'+icon('copy-plus')+'<span>Pôr e repetir</span></button>':'')+'<button type=button class=nao38 data-c=nao>'+icon('x')+'<span>Cancelar</span></button></div>'
 liga38(e);icons()
 }
 const m=motivo38(),st=e.querySelector('.est38');st.className='est38'+(m?' nao':'');st.querySelector('b').textContent=nome+(preco?' · '+cash(preco):'');st.querySelector('span').textContent=m||'Pode colocar aqui'
 for(const b of e.querySelectorAll('.ok38,.mais38'))b.classList.toggle('fora38',!!m)
}
// Peça de parede: a vista fica de frente para a parede em que ela está.
const naParede38=a=>!!parede31[a.type]&&room
function frente38(){const t=studio,a=alvo38();if(!naParede38(a))return;const y=a.r*Math.PI/2;if(Math.abs(t.yaw-y)>.01||t.pitch!==.62){t.yaw=y;t.pitch=.62;t.target.y=1.4;if(t.span<9)t.span=9;return true}}
const rumo38={c:[0,-1],b:[0,1],e:[-1,0],d:[1,0]}
function liga38(e){
 let vez=0,n=0;const para=()=>{clearTimeout(vez);vez=0}
 e.onpointerdown=v=>{
 const b=v.target.closest('button');if(!b)return;v.preventDefault();para()
 if(b.dataset.s){b.setPointerCapture(v.pointerId);n=0;const anda=()=>{if(!b.isConnected)return;anda38(...rumo38[b.dataset.s]);n++;vez=setTimeout(anda,n===1?330:n<8?120:65)};anda()}
 }
 e.onpointerup=e.onpointercancel=e.onlostpointercapture=para;e.oncontextmenu=v=>v.preventDefault()
 e.onclick=v=>{const c=v.target.closest('[data-c]')?.dataset.c;if(c)({gira:gira38,aqui:aqui38,ok:()=>confirma38(false),mais:()=>confirma38(true),nao:cancela38})[c]();else if(v.detail===0){const d=v.target.closest('[data-s]')?.dataset.s;if(d)anda38(...rumo38[d])}}
}
// Leva o desenho da peça para a posição nova e mantém a peça à vista.
function mostra38(){
 const t=studio,a=alvo38(),g=t.pincel?t.pincel.g:objs.find(g=>g.userData.item?.id===a.id)
 if(g){g.position.set(a.x,lift11(a)+(t.pincel?.04:0),a.z);g.rotation.y=a.r*Math.PI/2}
 if(frente38())t.target.set(a.x,1.4,a.z)
 const lx=t.span*.3,lz=t.span*.34;t.target.x=clamp(t.target.x,a.x-lx,a.x+lx);t.target.z=clamp(t.target.z,a.z-lz,a.z+lz)
 gl.shadowMap.needsUpdate=true;highlight11();barra38();render11()
}
function anda38(dx,dz){
 const t=studio,a=alvo38();if(!a)return;const [x,X,z,Z]=limits15(),de=[a.x,a.z],co=Math.round(Math.cos(t.yaw)),si=Math.round(Math.sin(t.yaw));[dx,dz]=[dx*co+dz*si,dz*co-dx*si]
 if(parede31[a.type]&&room&&!pobre18()){
 // Peça de parede: escorrega pela parede e, no fim dela, passa para a próxima.
 for(let k=1;k<=60;k++){const q={type:a.type,x:a.x,z:a.z,r:a.r};if(encaixa31(q,a.x+dx*k*.5,a.z+dz*k*.5)&&(q.x-a.x)*dx+(q.z-a.z)*dz>.2){Object.assign(a,{x:q.x,z:q.z,r:q.r});break}}
 }else if(a.type==='quadro'){a.z=clamp(a.z+dz*.5,z,Z);a.x=hanging12(a.x+dx*half()[0],a.z)}
 else{const r=v=>Math.round(v*4)/4;a.x=clamp(r(a.x+dx*.5),x,X);a.z=clamp(r(a.z+dz*.5),z,Z)}
 if(a.x===de[0]&&a.z===de[1])return
 tone15(motivo38()?210:330,.04,'triangle',.03);mostra38()
}
function gira38(){const a=alvo38();if(fixo31(a.type)&&a.type!=='capela')return;a.r=(a.r+1)%4;sound15('tick');mostra38()}
// Depois de mover a vista com os dedos, traz a peça para o meio da tela.
function aqui38(){
 const t=studio,a=alvo38(),[x,X,z,Z]=limits15(),r=v=>Math.round(v*2)/2,q={...a,x:clamp(r(t.target.x),x,X),z:clamp(r(t.target.z),z,Z)}
 if(parede31[a.type]&&room&&!pobre18()){if(!encaixa31(q,q.x,q.z))return}else if(a.type==='quadro')q.x=hanging12(q.x,q.z)
 Object.assign(a,{x:q.x,z:q.z,r:q.r});sound15('tick');mostra38()
}
function confirma38(mais){
 const t=studio,a=alvo38(),m=motivo38();if(m){sound15('bad');const e=$('#barra38 .est38');e.classList.remove('treme38');void e.offsetWidth;e.classList.add('treme38');return}
 if(t.pincel){
 const n=s.items.length,nome=defs[a.type][0].split(' • ')[0];finca20();if(s.items.length===n)return
 if(!mais||!t.pincel){larga20();ui11();render11();if(!mais)note(nome+' no lugar.');return}
 const p=t.pincel.a;t.target.x=p.x;t.target.z=p.z;return mostra38()
 }
 const d=t.de38,mudou=a.x!==d.x||a.z!==d.z||a.r!==d.r
 if(mudou){t.hist.push(t.antesS38);if(t.hist.length>45)t.hist.shift();t.future=[]}
 if(t.place){t.de38={x:a.x,z:a.z,r:a.r};return action11('buy')}
 t.mover38=false;t.sel=null;if(mudou)sound15('place');draw11()
}
function cancela38(){
 const t=studio,a=alvo38();sound15('tick')
 if(t.pincel){larga20();ui11();return render11()}
 Object.assign(a,t.de38)
 if(t.place)return action11('return')
 t.mover38=false;draw11()
}

/* ---------- Ver tudo: a obra inteira, sem menus, com antes e depois ---------- */
function abreVer38(dentro){
 const t=studio;if(!t||t.ver38)return
 larga20();const plano=!!t.plan;if(plano){const e=bad12();if(e)return note(e);finish12();t.plan=false;t.pending=null}
 const a=church(),v={volta:{mode:t.mode,view:t.view,place:t.place,tab:t.tab,grid:t.grid,sel:t.sel,span:t.span,yaw:t.yaw,pitch:t.pitch,isolate:t.isolate,line:t.line,road:t.road,obra38:t.obra38},alvo:t.target.clone(),plano,antes:false,lugar:{x:a.x,z:a.z,r:a.r}}
 // A igreja nova aparece no terreno mesmo antes de o lugar ser escolhido.
 if((t.mode==='structure'||t.obra38)&&!t.place)lugarLivre33()
 if(t.mode==='structure')t.obra38=true
 Object.assign(t,{ver38:v,mode:'objects',view:dentro??(t.view==='out'?'out':'in'),place:false,grid:false,sel:null,isolate:false,line:null,road:false})
 document.body.classList.add('vendo38');t.doc.classList.add('ver38');mira38();sound15('tick')
}
function pintaVer38(novo){
 const t=studio,v=t.ver38,nova=s;if(v.antes){s=t.base;t.antes38=true}
 try{if(novo){aim11();if(t.view==='out'){const [,d]=half();t.target.set(church().x,2,church().z);t.pitch=.5;t.yaw=-.62;t.span=Math.max(30,d*3.3)}else t.span*=1.14}draw11()}finally{s=nova;t.antes38=false}
}
const mira38=()=>pintaVer38(true)
function fechaVer38(desenha=true){
 const t=studio,v=t.ver38;t.ver38=null;Object.assign(t,v.volta);t.target.copy(v.alvo);Object.assign(church(),v.lugar);$('#barra38')?.remove()
 document.body.classList.remove('vendo38');t.doc.classList.remove('ver38')
 if(!desenha)return;if(v.plano){action11('view','plan');return}draw11()
}
function barraVer38(){
 const t=studio,v=t.ver38;let e=$('#barra38');if(!e){e=document.createElement('div');e.id='barra38';t.doc.append(e)}
 const mudou=t.hist.length||t.cart.length,b=(k,ic,n,on='')=>'<button type=button data-v="'+k+'" class="'+on+'">'+(ic?icon(ic):'')+'<span>'+n+'</span></button>',noite=hourNow15()>=18||hourNow15()<6
 e.dataset.k='v';e.className='vista38';e.innerHTML='<div class=par38>'+b('out','trees','Fora',t.view==='out'?'on':'')+b('in','church','Dentro',t.view==='in'?'on':'')+'</div>'+(mudou?'<div class=par38>'+b('antes','','Antes',v.antes?'on':'')+b('depois','','Depois',v.antes?'':'on')+'</div>':'')+'<div class=par38>'+b('ceu',noite?'sun':'moon',noite?'Dia':'Noite')+(t.hist.length?b('desfaz','undo-2','Desfazer'):'')+b('fim','x','Voltar','fim')+'</div>'
 icons();e.onclick=q=>{
 const k=q.target.closest('[data-v]')?.dataset.v;if(!k)return;sound15('tick')
 if(k==='fim')return fechaVer38()
 if(k==='in'||k==='out'){if(t.view!==k){t.view=k;mira38()}return}
 if(k==='antes'||k==='depois'){v.antes=k==='antes';return pintaVer38()}
 if(k==='ceu'){t.sky=noite?11:20;return pintaVer38()}
 const vista=t.view;fechaVer38(false);if(v.plano)t.plan=true;undo11(false);abreVer38(vista)
 }
}

/* ---------- Projeto em três passos: estrutura, móveis e lote ---------- */
const temPassos38=()=>{const t=studio;return !!t&&!t.soAltar&&(t.mode==='structure'||!!t.obra38)}
function passos38(){
 const t=studio;if(!temPassos38())return
 const em=t.obra38?'mob':t.place?'lote':'estr',html='<div class=passos38>'+[['estr','Estrutura'],['mob','Móveis'],['lote','Lote']].map(([k,n],i)=>b11('<i>'+(i+1)+'</i>'+n,'passo38',k,'',k===em?'on':'')).join('')+'</div>'
 if(t.obra38){const g=$('#top15m .seg15');if(g)g.outerHTML=html;const d=$('#top15m .done15m span');if(d)d.textContent='Continuar'}
 else{const l=$('#side11');l?.querySelector('.passos38')?.remove();l?.insertAdjacentHTML('afterbegin',html);const a=$('#bar11 .barActions11');if(a&&!a.querySelector('[data-do=ver38]')){a.insertAdjacentHTML('afterbegin',b11(icon('eye')+'<span>Ver tudo</span>','ver38','','','ib olho38',false,'Ver tudo sem os menus'));icons()}}
}
const limpaDoc38=()=>{const t=studio;t.doc.innerHTML='';t.doc.className=''}
function passo38(k,tab){
 const t=studio
 if(k==='mob'){
 if(t.obra38)return
 if(t.plan){const e=bad12();if(e)return note(e);finish12();t.plan=false;t.pending=null}
 if(t.gera33?.M){t.gera33=null;const v=t.view;init12();t.plan=false;t.view=v;t.hist=t.hist.slice(-1);t.tab='nave'}
 const fora=s.blocks?displaced12().length:0;if(fora){mark11();store12();note(fora+(fora===1?' peça não coube e foi':' peças não couberam e foram')+' para Guardados.')}
 Object.assign(t,{volta38:t.tab,place:false,obra38:true,piso38:t.hist.length,mode:'objects',view:'in',cat:0,sel:null,line:null,grid:false,isolate:false});limpaDoc38();return draw11(true)
 }
 if(t.obra38){larga20();Object.assign(t,{obra38:false,mode:'structure',sel:null,line:null,road:false,isolate:false,mover38:false,tab:tab||t.volta38||'nave'});t.view=panels11[t.tab][2];limpaDoc38();if(k==='estr')return draw11(true)}
 if(k==='estr'){if(t.place)action11('return');return}
 if(t.plan){const e=bad12();if(e)return note(e);finish12();t.plan=false;t.pending=null}
 if(t.gera33?.M)return lote33()
 // Mesmo a igreja já construída pode mudar de lugar no terreno.
 Object.assign(t,{place:true,view:'out',sel:0,grid:!toque31});draw11(true)
}
const age38=action11;action11=function(cmd,k,v){
 const t=studio
 if(cmd==='ver38')return abreVer38()
 if(cmd==='passo38'){sound15('tick');return passo38(k)}
 if(cmd==='mover38'){if(selected11()&&selected11().type!=='altar'){t.mover38=true;t.isolate=false;ui11()}return}
 if(t?.ver38){if(cmd==='exit')fechaVer38();return}
 if(t?.poeOn38){if(cmd==='exit')return cancela38();if(cmd==='shift')return anda38(+k,+v);if(cmd==='rot')return gira38()}
 if(t?.obra38){
 if(cmd==='exit'&&t.sel==null&&!t.pincel&&!t.line&&!t.isolate)return passo38('estr')
 if(cmd==='buy')return passo38('lote')
 if(cmd==='church')return passo38('estr',k)
 if(cmd==='undo'&&t.hist.length<=t.piso38)return note('O que vem antes é da estrutura. Volte ao passo 1 para desfazer.')
 }
 return age38.apply(this,arguments)
}
