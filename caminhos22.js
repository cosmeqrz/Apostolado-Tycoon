// Caminhos no estilo dos jogos de cidade: escolher o ângulo, arrastar, ajustar, continuar e só então confirmar.
// Cada caminho guarda a linha do meio; as pedras, os tijolos e as guias são assentados ao longo dela.
const vias22=()=>s.vias??=[]
const angulos22=[['livre','Livre','spline'],['reto','Reto','corner-down-right'],['45','45°','move-up-right']]
function* trechos22(lista=vias22()){for(const v of lista)for(let i=1;i<v.pts.length;i++){const [x,z]=v.pts[i-1],[X,Z]=v.pts[i];yield {v,i,x,z,X,Z,w:v.w,c:Math.hypot(X-x,Z-z)}}}
function perto22(t,x,z){const u=t.c?clamp(((x-t.x)*(t.X-t.x)+(z-t.z)*(t.Z-t.z))/(t.c*t.c),0,1):0,X=t.x+(t.X-t.x)*u,Z=t.z+(t.Z-t.z)*u;return {d:Math.hypot(x-X,z-Z),x:X,z:Z,u}}
// Casas de um metro por onde se anda: servem ao padre, aos fiéis e à grama que não cresce ali.
let celas22={chave:'',mapa:new Map()}
function celasVia22(){
 const k=JSON.stringify(vias22().map(v=>[v.style,v.w,v.pts]))
 if(celas22.chave!==k){
 const mapa=new Map()
 for(const t of trechos22()){const R=t.w/2+.36
 for(let x=Math.floor(Math.min(t.x,t.X)-R);x<=Math.max(t.x,t.X)+R;x++)for(let z=Math.floor(Math.min(t.z,t.Z)-R);z<=Math.max(t.z,t.Z)+R;z++)if(perto22(t,x+.5,z+.5).d<=R)mapa.set(x+','+z,{type:'trilha',x:x+.5,z:z+.5,style:t.v.style,via:t.v})
 }
 celas22={chave:k,mapa}
 }
 return celas22.mapa
}
const bateVia22=rects=>{for(const t of trechos22())for(let k=0,n=Math.ceil(t.c/.4);k<=n;k++){const x=t.x+(t.X-t.x)*k/n,z=t.z+(t.Z-t.z)*k/n;if(rects.some(([X,Z,w,d])=>Math.hypot(Math.max(0,Math.abs(x-X)-w/2),Math.max(0,Math.abs(z-Z)-d/2))<t.w/2-.04))return true}return false}

function erroTrecho22(x,z,X,Z,w){
 const c=Math.hypot(X-x,Z-z),n=Math.max(1,Math.ceil(c/.45)),nx=-(Z-z)/(c||1),nz=(X-x)/(c||1)
 for(let k=0;k<=n;k++)for(const o of w>1?[-w/2+.12,0,w/2-.12]:[-.38,.38]){const e=roadIssue12({x:x+(X-x)*k/n+nx*o,z:z+(Z-z)*k/n+nz*o});if(e)return e}
 return ''
}

// ---------- O rascunho ----------
const rasc22=()=>studio.via??={pts:[],ativo:null,apaga:{trechos:[],celas:[]}}
const custoTrecho22=(a,b)=>Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])*studio.width12*lanePrice16[studio.material12]*discount14(100)/100))
function conta22(){
 const t=studio,v=rasc22(),p=v.ativo?.de!=null?[...v.pts.slice(0,v.ativo.de+1),v.ativo.p]:v.pts
 let c=0,m=0,erro='';const ruins=[]
 for(let i=1;i<p.length;i++){c+=custoTrecho22(p[i-1],p[i]);m+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);const e=erroTrecho22(...p[i-1],...p[i],t.width12);ruins[i]=!!e;erro||=e}
 if(!erro&&c&&!canPay(total11()+c))erro='Faltam '+cash(total11()+c-s.funds)+' para este caminho.'
 return {p,c,m,erro,ruins}
}
// O fim do trecho obedece ao ângulo escolhido e gruda nos caminhos que já existem.
function mira22(de,x,z){
 const modo=studio.angulo22||'45',q=v=>Math.round(v*4)/4
 if(!de){let b=null;for(const t of trechos22()){for(const [X,Z] of [[t.x,t.z],[t.X,t.Z]]){const d=Math.hypot(X-x,Z-z);if(d<1.1&&(!b||d-.6<b.d))b={d:d-.6,x:X,z:Z}}const p=perto22(t,x,z);if(p.d<t.w/2+.3&&(!b||p.d<b.d))b=p}return b?[b.x,b.z]:[q(x),q(z)]}
 let dx=x-de[0],dz=z-de[1]
 if(modo==='livre'){const g=mira22(null,x,z);return g}
 const passo=modo==='reto'?Math.PI/2:Math.PI/4,a=Math.round(Math.atan2(dz,dx)/passo)*passo,ux=Math.cos(a),uz=Math.sin(a)
 let c=Math.max(0,Math.round((dx*ux+dz*uz)*4)/4),melhor=.95
 for(const t of trechos22()){const ex=t.X-t.x,ez=t.Z-t.z,den=ux*ez-uz*ex;if(Math.abs(den)<1e-4)continue;const k=((t.x-de[0])*ez-(t.z-de[1])*ex)/den,u=((t.x-de[0])*uz-(t.z-de[1])*ux)/den;if(u>-.02&&u<1.02&&Math.abs(k-c)<melhor&&k>.6){melhor=Math.abs(k-c);c=k}}
 return [de[0]+ux*c,de[1]+uz*c]
}
function roads12(){
 const t=studio;if(!t.road)t.via=null
 t.road=true;t.line=null;t.sel=null;t.cat=2;t.erase=false;t.material12??=3;t.width12??=2;t.angulo22??='45';if(t.isolate){t.isolate=false;aim11()}
 draw11()
}
function fechaVia22(){const t=studio;if(!t?.via)return;if(t.via.g)discard(t.via.g);t.via=null;$('#atelier .medida22')?.remove()}
const temRasc22=()=>!!studio?.road&&!!studio.via&&(studio.via.pts.length>0||studio.via.apaga.trechos.length+studio.via.apaga.celas.length>0)
function voltaVia22(){
 const v=rasc22();v.ativo=null
 if(studio.erase){const a=v.apaga;a.ordem?.pop()==='c'?a.celas.pop():a.trechos.pop()}
 else{v.pts.pop();if(v.pts.length===1)v.pts=[]}
 sound15('tick');desenhaVia22();ui11()
}
function roadAction12(cmd,k){
 const t=studio
 if(cmd==='exit'||cmd==='undo'){if(temRasc22()){voltaVia22();return true}if(cmd==='undo')return false;cmd='done12'}
 if(cmd==='done12'){fechaVia22();t.road=false;t.erase=false;t.cat=0;ui11();render11();return true}
 if(cmd==='cat'){if(+k===2)return true;fechaVia22();t.road=false;t.cat=+k;t.sel=null;ui11();render11();return true}
 if(cmd==='view'){fechaVia22();t.erase=false;return false}
 if(cmd==='pave'){t.material12=+k;t.erase=false;rasc22().apaga={trechos:[],celas:[]}}
 else if(cmd==='width12')t.width12=+k
 else if(cmd==='angulo22')t.angulo22=k
 else if(cmd==='erase'){t.erase=!t.erase;fechaVia22();rasc22()}
 else if(cmd==='volta22'){voltaVia22();return true}
 else if(cmd==='limpa22'){fechaVia22();rasc22()}
 else if(cmd==='confirma22'){confirma22();return true}
 else return false
 desenhaVia22();ui11();return true
}
function roadStart12(e){
 const t=studio,v=rasc22();$('#look11').setPointerCapture(e.pointerId);t.sel=null
 const p=groundAt(e.x,e.y);t.stroke={x:e.x,y:e.y}
 if(t.erase){t.stroke.apaga=true;return marca22(p)}
 // Pegar uma bolinha ajusta aquele ponto; tocar fora dela continua o caminho.
 let no=-1,m=Math.max(.8,t.span*.018);v.pts.forEach(([x,z],i)=>{const d=Math.hypot(x-p.x,z-p.z);if(d<m){m=d;no=i}})
 if(no>=0)t.stroke.no=no
 if(t.stroke.no==null){if(!v.pts.length)v.pts=[mira22(null,p.x,p.z)];v.ativo={de:v.pts.length-1,p:v.pts.at(-1)}}
 else if(v.pts.length===1){t.stroke.no=null;v.ativo={de:0,p:v.pts[0]}}
 else t.stroke.antes=v.pts.map(q=>[...q])
 if(v.ativo&&v.pts.length>0)v.ativo.p=mira22(v.pts[v.ativo.de],p.x,p.z)
 desenhaVia22()
}
function roadMove12(e){
 const t=studio,v=rasc22(),h=t.stroke,p=groundAt(e.x,e.y)
 if(h.apaga)return marca22(p)
 if(!h.andou&&Math.hypot(e.x-h.x,e.y-h.y)<5)return
 h.andou=true
 if(h.no!=null){
 const a=h.antes,i=h.no,novo=i?mira22(v.pts[i-1],p.x,p.z):t.angulo22==='livre'?mira22(null,p.x,p.z):(()=>{const q=mira22(a[1],p.x,p.z);return q})()
 // Com ângulo preso, o resto do caminho acompanha o ponto e mantém as curvas.
 const dx=novo[0]-a[i][0],dz=novo[1]-a[i][1];v.pts=a.map((q,j)=>j===i?novo:j>i&&i&&t.angulo22!=='livre'?[q[0]+dx,q[1]+dz]:[...q])
 }else{
 v.ativo.p=mira22(v.pts[v.ativo.de],p.x,p.z)
 }
 desenhaVia22()
}
function roadEnd12(){
 const t=studio,v=rasc22(),h=t.stroke;t.stroke=null
 if(!h.apaga){
 if(v.ativo){const a=v.pts[v.ativo.de],b=v.ativo.p;v.ativo=null;if(Math.hypot(b[0]-a[0],b[1]-a[1])>.45){v.pts.push(b);sound15('place')}}
 // Dois pontos quase juntos viram um só.
 v.pts=v.pts.filter((q,i)=>!i||Math.hypot(q[0]-v.pts[i-1][0],q[1]-v.pts[i-1][1])>.3)
 }
 desenhaVia22();ui11()
}
function marca22(p){
 const v=rasc22(),a=v.apaga;a.ordem??=[]
 for(const t of trechos22())if(perto22(t,p.x,p.z).d<t.w/2+.15&&!a.trechos.some(q=>q.v===t.v&&q.i===t.i)){a.trechos.push(t);a.ordem.push('t');sound15('tick');desenhaVia22();return ui11()}
 const k=pathKey12(p.x,p.z),c=antigas22().get(k);if(c&&!a.celas.includes(c)){a.celas.push(c);a.ordem.push('c');desenhaVia22();ui11()}
}
function confirma22(){
 const t=studio,v=rasc22(),so=t.cart.length===0
 if(t.erase){
 const a=v.apaga;if(!a.trechos.length&&!a.celas.length)return note('Toque no caminho que quer apagar.')
 mark11()
 const fora=new Map();for(const q of a.trechos){if(!fora.has(q.v))fora.set(q.v,new Set());fora.get(q.v).add(q.i)}
 s.vias=vias22().flatMap(q=>{const f=fora.get(q);if(!f)return [q];const out=[];let p=[q.pts[0]];for(let i=1;i<q.pts.length;i++){if(f.has(i)){if(p.length>1)out.push(p);p=[q.pts[i]]}else p.push(q.pts[i])}if(p.length>1)out.push(p);return out.map((pts,i)=>({...q,id:i?s.serial++:q.id,pts}))})
 const ids=new Set(a.celas.map(c=>c.id));s.items=s.items.filter(b=>!ids.has(b.id));t.cart=t.cart.filter(b=>!ids.has(b[2]))
 fechaVia22();rasc22();sound15('place')
 }else{
 const q=conta22();if(q.p.length<2)return note('Arraste pelo chão para desenhar o caminho.')
 if(q.erro){sound15('bad');return note(q.erro)}
 mark11();vias22().push({id:s.serial++,style:t.material12,w:t.width12,pts:v.pts.map(p=>p.map(n=>+n.toFixed(3)))});t.cart.push([lanes12[t.material12]+' • '+Math.round(q.m)+' m',q.c/discount14(100)*100,vias22().at(-1).id,'via22'])
 fechaVia22();rasc22();sound15('place')
 }
 draw11()
 // Sem outras compras pendentes, o caminho já fica pago e guardado.
 if(so)finish15()
}

// ---------- Desenho do rascunho e da medida ----------
function desenhaVia22(){
 const t=studio,v=t?.via;if(!v)return
 if(v.g)discard(v.g);v.g=null
 if(!t.road||t.view!=='out')return
 const tira=(a,b,w,y,cor,h=.05)=>{const c=Math.hypot(b[0]-a[0],b[1]-a[1]);if(c)B((a[0]+b[0])/2,y,(a[1]+b[1])/2,w,h,c,cor,false,0,Math.atan2(b[0]-a[0],b[1]-a[1]))}
 start()
 if(t.erase){for(const q of v.apaga.trechos){tira([q.x,q.z],[q.X,q.Z],q.w+.2,.115,0xc75a41,.09)}for(const c of v.apaga.celas)B(c.x,.115,c.z,1,.06,1,0xc75a41)}
 else{
 const q=conta22(),w=t.width12,sem=/Faltam/.test(q.erro)
 for(let i=1;i<q.p.length;i++){const a=q.p[i-1],b=q.p[i],ruim=q.ruins[i]||sem,cor=ruim?0xd2442f:0x4fae62;tira(a,b,w+.34,.1,cor);tira(a,b,w,.125+i*.0008,ruim?0xe0907f:laneColor16[t.material12]);C(b[0],.1,b[1],w+.34,.05,w+.34,cor);C(b[0],.1255+i*.0008,b[1],w,.05,w,ruim?0xe0907f:laneColor16[t.material12]);if(i===1){C(a[0],.1,a[1],w+.34,.05,w+.34,cor);C(a[0],.1255,a[1],w,.05,w,ruim?0xe0907f:laneColor16[t.material12])}}
 const r=Math.max(.5,t.span*.013);q.p.forEach((p,i)=>{C(p[0],.17,p[1],r*1.5,.05,r*1.5,0x243c45);C(p[0],.2,p[1],r*1.12,.06,r*1.12,i===q.p.length-1?0xffc93c:0xffffff)})
 }
 v.g=bake();v.g.traverse(m=>{m.castShadow=false});gl.shadowMap.needsUpdate=true;render11();medida22()
 const d=$('#atelier .resumo22');if(d)d.outerHTML=resumo22();icons();const c=$('#atelier [data-do=confirma22]');if(c)c.disabled=!pronto22()
}
const pronto22=()=>{const v=rasc22();if(studio.erase)return v.apaga.trechos.length+v.apaga.celas.length>0;const q=conta22();return q.p.length>1&&!q.erro}
function resumo22(){
 const v=rasc22()
 if(studio.erase){const n=v.apaga.trechos.length+v.apaga.celas.length;return '<div class=resumo22><b>'+(n?n+(n===1?' trecho marcado':' trechos marcados'):'Apagar caminhos')+'</b><small>'+(n?'Confirme para apagar.':'Toque nos trechos que quer tirar.')+'</small></div>'}
 const q=conta22(),n=q.p.length-1
 return '<div class="resumo22'+(q.erro?' ruim':n>0?' bom':'')+'"><b>'+(n>0?q.m.toLocaleString('pt-BR',{maximumFractionDigits:1})+' m • '+cash(q.c):'Desenhar caminho')+'</b><small>'+(q.erro||(n>0?'Puxe as bolinhas para ajustar ou arraste para continuar.':'Clique no chão e arraste. Nada é feito antes de confirmar.'))+'</small></div>'
}
function medida22(){
 const t=studio,v=t?.via;let e=$('#atelier .medida22')
 const q=v&&t.road&&!t.erase&&t.view==='out'?conta22():null;if(!q||q.p.length<2){e?.remove();return}
 if(!e){e=document.createElement('div');e.className='medida22';t.doc.append(e)}
 const i=v.ativo||t.stroke?.no==null?q.p.length-1:Math.max(1,t.stroke.no),a=q.p[i-1],b=q.p[i],c=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!c){e.remove();return}
 let g='';if(i>1){const o=q.p[i-2],A=Math.atan2(b[1]-a[1],b[0]-a[0])-Math.atan2(o[1]-a[1],o[0]-a[0]);g=' • '+Math.round(Math.abs(Math.atan2(Math.sin(A),Math.cos(A)))*180/Math.PI)+'°'}
 const p=new V((a[0]+b[0])/2,.2,(a[1]+b[1])/2).project(cam);e.style.left=(p.x+1)*innerWidth/2+'px';e.style.top=(1-p.y)*innerHeight/2+'px';e.classList.toggle('ruim',!!q.ruins[i]||/Faltam/.test(q.erro));e.textContent=c.toLocaleString('pt-BR',{maximumFractionDigits:1})+' m'+g
}
function roadDock15(){
 const t=studio,m=t.material12,on=temRasc22()
 return '<div class="piece15 road16 via22"><div class=ttl15>'+resumo22()+'<div class=botoes22>'+b11(icon('undo-2')+'<span>Voltar</span>','volta22','','','',!on)+b11(icon('check')+'<span>Confirmar</span>','confirma22','','','vai22',!pronto22())+'</div></div>'+
 '<div class=linha22><div class="tones15 lanes16">'+laneOrder16.map(i=>b11('<i style="background:'+laneColor16[i]+'"></i>'+lanes12[i]+'<em>'+cash(lanePrice16[i])+'</em>','pave',i,'',!t.erase&&i===m?'on':'')).join('')+b11(icon('eraser')+'Apagar','erase','','',t.erase?'on':'')+'</div>'+
 (t.erase?'':'<div class="tones15 ang22"><small>Ângulo</small>'+angulos22.map(([k,n])=>b11(n,'angulo22',k,'',(t.angulo22||'45')===k?'on':'')).join('')+'<small>Largura</small>'+[1,2,3,4].map(w=>b11(w+' m','width12',w,'',t.width12===w?'on':'')).join('')+'</div>')+'</div></div>'
}

// ---------- Pavimento pronto ----------
function calca22(v,ate=1,lista=[...trechos22()]){
 const meus=lista.filter(t=>t.v===v),i=v.style||0,w=v.w,total=meus.reduce((n,t)=>n+t.c,0);let resta=total*ate
 const ord=vias22().indexOf(v)*.0011,antes=(x,z,fim)=>{for(const t of lista){if(t===fim)return false;if(perto22(t,x,z).d<t.w/2-.02)return true}return false}
 const outro=(x,z,t0)=>lista.some(t=>t!==t0&&perto22(t,x,z).d<t.w/2-.06)||antigas22().has(pathKey12(x,z))
 for(const [n,t] of meus.entries()){
 if(resta<=.05)break
 const c=Math.min(t.c,resta),g=Math.atan2(t.X-t.x,t.Z-t.z),ux=(t.X-t.x)/t.c,uz=(t.Z-t.z)/t.c,em=(a,o)=>[t.x+ux*a+uz*o,t.z+uz*a-ux*o],y=ord+n*.0004;resta-=t.c
 const peca=(a,o,Y,W,H,D,cor,rx=0)=>{const [x,z]=em(a,o);if(!antes(x,z,t))B(x,Y+y,z,W,H,D,cor,false,rx,g)}
 const [mx,mz]=em(c/2,0),base=[0xbca27d,0x968570,0x92614c,0xb78f62,0x4b4e51][i]
 if(i===3){
 B(mx,.016+y,mz,w,.03,c,0xb68e61,false,0,g);for(const [x,z] of [[t.x,t.z],em(c,0)])C(x,.0162+y,z,w,.03,w,0xb68e61)
 for(let k=0;k<c*w*2.2;k++){const [x,z]=em(random()*c,(random()-.5)*w*1.12);O(x,.024+y,z,.55+random()*.5,.03,.42+random()*.4,pick([0xc29c6e,0xae8557,0xb99164,0xa87e52]))}
 for(let k=0;k<c*w*.3;k++){const [x,z]=em(random()*c,(random()-.5)*w);G(x,.05,z,.09,.05,.08,0x8f7a60)}
 continue
 }
 B(mx,.028+y,mz,w,.062,c,base,false,0,g);if(n)C(t.x,.0277+y,t.z,w,.062,w,base)
 const alem=n<meus.length-1?w*.3:-.05
 if(!i)for(let k=0;k<c*w*8;k++)peca(random()*c,(random()-.5)*(w-.12),.061,.13,.031,.08,k%2?0xcdba99:0x967853)
 else if(i===4){for(let k=0;k<c*w*2;k++)peca(random()*c,(random()-.5)*(w-.3),.0605,.12+.2*random(),.002,.1+.15*random(),pick([0x54575a,0x45484b]));if(w>1)for(let a=.9;a<c-.5;a+=2)peca(a,0,.063,.1,.004,.95,0xe9e2cf)}
 else if(i===1){const f=Math.max(1,Math.round(w*1.7)),l=w/f;for(let r=0,a=.17;a<c+alem;a+=.34,r++)for(let k=0;k<f;k++){const o=-w/2+l*(k+.5)+(r%2?l*.16:-l*.16);if(Math.abs(o)>w/2-.1&&f>1)continue;peca(a,o,.066,l-.035,.022,.31,pick([0xc9bca6,0xdac8b0,0xbba990,0xb3a794]))}}
 else{const f=Math.round(w*2),l=w/f;for(let a=.125;a<c+alem;a+=.25)for(let k=0;k<f;k++)peca(a,-w/2+l*(k+.5),.065,l-.02,.016,.232,pick([0xaa6448,0xb97551,0xcd895d]))}
 // As guias param onde outro caminho encosta.
 for(const j of [-1,1])for(let a=.25;a<c;a+=.5){const [x,z]=em(a,j*(w/2-.02));if(!outro(x,z,t))B(x,.079+y,z,.09,.079,.5,i===4?0xb9b6ac:0xe1d1ad,false,0,g)}
 }
}
const antigas22=()=>new Map(s.items.filter(a=>a.type==='trilha').map(a=>[pathKey12(a.x,a.z),a]))
const paving12b=paving12
paving12=function(){
 paving12b();const l=vias22();if(!l.length)return
 const lista=[...trechos22()];start();for(const v of l)if(!emObra22(v.id)||studio&&studio.plan)calca22(v,1,lista);bake()
}
const draw22a=draw11;draw11=function(r){if(studio?.via)studio.via.g=null;draw22a(r);if(studio?.road)desenhaVia22()}
const render22a=render11;render11=function(){render22a();if(studio?.via)medida22()}
