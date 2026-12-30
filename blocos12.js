// Retângulos em metros. A coordenada é sempre o canto noroeste.
const parts12={
 nave:['Corpo da capela',8,6,11,'#d4b887','columns-3'],pres:['Presbitério',8,3,16,'#94b6ae','landmark'],altar:['Altar',8,2,19,'#d79473','cross'],
 ala:['Ala lateral',4,7,10,'#aec1d1','panel-left'],braco:['Transepto',6,4,14,'#d3ab91','axis-3d'],sac:['Sacristia',5,4,16,'#a2b78d','key-round'],
 cap:['Capela lateral',4,5,17,'#c9b1c9','church'],entrada:['Vestíbulo',6,3,13,'#ded09b','door-open'],
 torre:['Torre',3,3,75,'#cf9870','bell'],coro:['Coro alto',6,3,54,'#a4afb9','music'],cupula:['Cúpula',4,4,66,'#78aaa3','landmark']}
const upper12=a=>['torre','coro','cupula'].includes(a.k)
const low12=()=>s.blocks.filter(a=>!upper12(a))
const get12=k=>s.blocks?.find(a=>a.k===k)
const part12=()=>s.blocks?.find(a=>a.id===studio.piece)
const rect12=a=>[a.x+a.w/2,a.z+a.d/2,a.w,a.d]
const contains12=(a,x,z)=>x>=a.x&&x<=a.x+a.w&&z>=a.z&&z<=a.z+a.d
const at12=(x,z)=>s.blocks.find(a=>!upper12(a)&&contains12(a,x,z))
const axis12=()=>{let a=get12('altar');return a?a.x+a.w/2:0}
const edge12=()=>{let a=get12('pres');return a?a.z+a.d:0}
function bounds12(list=low12()){
 if(!list.length)return [-5,-6,5,6]
 return [Math.min(...list.map(a=>a.x)),Math.min(...list.map(a=>a.z)),Math.max(...list.map(a=>a.x+a.w)),Math.max(...list.map(a=>a.z+a.d))]
}
function center12(){
 let [x,z,X,Z]=bounds12();return [(x+X)/2,(z+Z)/2]
}
function entry12(){
 let a=get12('entrada')||low12().filter(a=>a.k==='nave').sort((a,b)=>b.z+b.d-a.z-a.d)[0]
 return a?[a.x+a.w/2,a.z+a.d]:[0,5]
}
function spawn12(){let [x,z]=s.blocks?entry12():[0,half()[1]];return [x,z-1]}
function initial12(){
 let [w,d]=half(),ext=wing11(),f=line11(),arr=[]
 function add(k,x,z,W,D){arr.push({id:arr.length+1,k,x,z,w:W,d:D})}
 add('altar',-w,-d,w*2,2)
 add('pres',-w,-d+2,w*2,Math.round((f+d-2)*2)/2)
 let start=arr[1].z+arr[1].d
 add('nave',-w,start,w*2,d-start)
 if(ext)add('sac',ext.x-ext.W/2,-d-Math.round(ext.D),ext.W,Math.round(ext.D))
 if(taste().loft)add('coro',-3,d-3,6,3)
 if(taste().tower)for(let j of taste().tower===2?[-1,1]:[0])add('torre',j*(w-1.5)-1.5,d-(taste().loft&&!j?6:3),3,3)
 if(taste().dome)add('cupula',-2,-d,4,4)
 return arr
}
function touch12(a,b){
 let dx=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),dz=Math.min(a.z+a.d,b.z+b.d)-Math.max(a.z,b.z)
 return dx===0&&dz>=1.5||dz===0&&dx>=1.5
}
function area12(){return low12().reduce((n,a)=>n+a.w*a.d,0)}
function level12(){let v=area12();return Math.max(studio.base.stage,+(v>=150)+ +(v>=225)+ +(v>=330))}
function bill12(){
 if(!studio.original12)return []
 let lines=[]
 for(let p of s.blocks){
 let o=studio.original12.find(a=>a.id===p.id&&a.k===p.k)
 let cost=Math.ceil(Math.max(0,p.w*p.d-(o?o.w*o.d:0))*parts12[p.k][3])
 if(o&&p.finish&&p.finish!==(o.finish||0))cost+=40
 if(cost)lines.push([parts12[p.k][0]+' · '+p.w+' × '+p.d+' m',cost])
 }
 return lines
}
function bad12(){
 let all=s.blocks,base=low12(),altar=get12('altar'),pres=get12('pres')
 for(let p of all){
 if(all.some(b=>b!==p&&upper12(p)===upper12(b)&&crossRect11(rect12(p),rect12(b))))return 'Sobreposição • '+parts12[p.k][0]+'. Mova ou gire a peça.'
 if(upper12(p)){
 let area=0
 for(let a of base)area+=Math.max(0,Math.min(p.x+p.w,a.x+a.w)-Math.max(p.x,a.x))*Math.max(0,Math.min(p.z+p.d,a.z+a.d)-Math.max(p.z,a.z))
 if(area<p.w*p.d)return parts12[p.k][0]+' precisa de apoio em toda a base.'
 }}
 if(!altar||!pres||!get12('nave'))return 'Inclua capela, presbitério e altar.'
 if(altar.z+altar.d!==pres.z||axis12()<pres.x+1.5||axis12()>pres.x+pres.w-1.5)return 'Encaixe o presbitério abaixo do altar, com o eixo da celebração livre.'
 let reached=new Set([pres])
 for(let a of reached)for(let b of base)if(touch12(a,b))reached.add(b)
 if(reached.size<base.length)return 'Conecte '+parts12[base.find(a=>!reached.has(a)).k][0]+' por uma borda de pelo menos 1,5 m.'
 let [x,z]=entry12()
 if(base.some(b=>crossRect11([x,z+.87+lance17()/2,4.2,1.74+lance17()],rect12(b))||rampa17()&&crossRect11([x+2.2+rampa17()/2,z+1.5,rampa17(),1.2],rect12(b))))return 'Desocupe a escada na frente da entrada ou mova o vestíbulo.'
 for(let i=.25;i<3.45;i+=.5)for(let j of [-.65,.65])if(!at12(axis12()+j,edge12()+i))return 'Reserve 3,5 m livres à frente do presbitério.'
 return ''
}
function init12(){
 let t=studio
 if(!t.original12){
 t.original12=clone11(s.blocks||initial12());s.blocks=clone11(t.original12)
 t.next12=Math.max(...s.blocks.map(a=>a.id))+1;t.piece=get12('nave').id;t.layer=0
 fit12()
 }
 t.plan=true;t.tab='nave';t.view='in';t.pending=null
}
function fit12(){
 let [x,z,X,Z]=bounds12(),t=studio
 t.board={x:(x+X)/2,z:(z+Z)/2,w:Math.max(24,X-x+13,Z-z+11)}
}
function sync12(){
 s.stage=level12()
 let a=get12('altar'),m=altar11()
 if(a&&m){m.x=axis12();m.z=a.z+Math.min(1.6,a.d-.91);m.r=0}
}
function boardUI12(){
 let t=studio,a=t.pending||part12(),k=a?.k
 $('#rail11').innerHTML='<small>Peças</small>'+Object.entries(parts12).filter(([key])=>upper12({k:key})===!!t.layer).map(([key,[name,w,d,c,color,i]])=>b11(icon(i)+name,'part',key,'',key===k?'sel11':'',false,name+': '+block16[key])).join('')
 $('#side11').innerHTML='<small>01　/　Estrutura</small><h2>Montar a capela</h2><p>'+dica36('Arraste uma peça da faixa de cima para a planta. Puxe os cantos para mudar o tamanho. Com dois dedos você aproxima e move.','Arraste uma peça da esquerda para a planta. Una as bordas e puxe os cantos para alterar o tamanho.')+'</p><div class="prs11">'+['Térreo','Sobrepor'].map((n,i)=>b11(n,'layer',i,'',i===t.layer?'sel11':'')).join('')+'</div>'+
 (a?'<div class="opt11"><strong>'+parts12[k][0]+' · '+a.w+' × '+a.d+' m</strong><p>'+a.w*a.d+' m² · '+cash(parts12[k][3])+' / m²</p><p class=info16>'+block16[k]+'</p><div>'+b11('− Largura','dim','w',-1)+b11('+ Largura','dim','w',1)+b11('− Fundo','dim','d',-1)+b11('+ Fundo','dim','d',1)+b11(icon('rotate-cw')+'Girar','rotate12')+b11(icon('trash-2')+'Remover','remove12')+'</div><p>Acabamento do bloco</p><div>'+['Padrão','Marfim','Sálvia','Terracota'].map((n,i)=>b11(n,'finish12',i,'',i===(a.finish||0)?'sel11':'')).join('')+'</div></div>':'')+
 '<div class=level11>'+area12()+' m² no térreo · nível '+(s.stage+1)+'<br>'+(bloqueado13(3)?'Próximo nível em '+[150,225,330][s.stage]+' m²':'Todos os níveis liberados')+'</div>'+
 '<div class=prs11>'+b11('Limpar planta','clear12')+b11('Centralizar','fit12')+'</div><p>R gira · Delete remove · roda amplia · arraste o fundo para navegar.</p>'
 $('#control11').innerHTML='<div class=toggle11>'+b11('Montagem','view','plan','','sel11')+b11('Corte 3D','view','in')+b11('Exterior 3D','view','out')+'</div><div class=toggle11>'+ib11('minus','scale12',1.2,'Afastar')+ib11('plus','scale12',.84,'Aproximar')+'</div>'
 let warning=bad12()
 $('#bottom11 .hint11').textContent=warning||(t.pending?'Clique para encaixar ou arraste outra peça.':'Arraste os blocos para mudar a planta. As paredes internas se abrem nas junções.')
 let go=$('#bottom11 .go11');go.innerHTML='Ver estrutura 3D →';go.disabled=!!warning
 $('#bar11 .meta11').textContent='Nível '+(s.stage+1)+' / 4　·　'+area12()+' m²　·　'+s.blocks.length+' blocos'
 icons();paint12()
}
function paint12(){
 let t=studio,board=$('#plan11'),{x,z,w}=t.board
 let k=Math.min(board.clientWidth,board.clientHeight)/w,X=v=>board.clientWidth/2+(v-x)*k,Y=v=>board.clientHeight/2+(v-z)*k
 let res='<svg id="draft12" width="100%" height="100%"><defs><pattern id="paper12" width="'+k+'" height="'+k+'" x="'+X(0)+'" y="'+Y(0)+'" patternUnits="userSpaceOnUse"><path d="M0 '+k+'V0H'+k+'" fill="none" stroke="#c4c6b6" stroke-width="1.1"/></pattern></defs><rect width="100%" height="100%" fill="url(#paper12)"/>'
 let txt=(x,y,text,size=13,c='#293e39')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="middle" fill="'+c+'">'+text+'</text>'
 let items=s.blocks.filter(a=>a.id!==t.ghost?.id)
 if(t.ghost)items.push(t.ghost)
 for(let a of items.filter(a=>!upper12(a)||t.layer)){
 let l=X(a.x),r=X(a.x+a.w),u=Y(a.z),b=Y(a.z+a.d),m=(l+r)/2,n=(u+b)/2
 let active=upper12(a)===!!t.layer,sel=active&&a.id===(t.ghost?.id??t.piece)
 let overlap=items.some(j=>j!==a&&upper12(j)===upper12(a)&&crossRect11(rect12(j),rect12(a)))
 let color=overlap?'#be4433':sel?'#006e59':'#42544a'
 res+='<g '+(active?'data-piece="'+a.id+'"':'opacity=".32"')+'><rect x="'+l+'" y="'+u+'" width="'+(r-l)+'" height="'+(b-u)+'" fill="'+(overlap?'#f2b5a1':parts12[a.k][4])+'" stroke="'+color+'" stroke-width="'+(sel?3.8:2.3)+'"/>'
 if(active){
 let fs=Math.min(14,(r-l-5)/(.58*parts12[a.k][0].length))
 res+=txt(m,n+(b-u>46?-2:4),parts12[a.k][0],fs)
 if(b-u>46)res+=txt(m,n+15,a.w+' × '+a.d,Math.min(11,(r-l)/6))
 }
 res+='</g>'
 }
 if(!t.layer){
 let [ex,ez]=entry12()
 if(get12('nave'))res+=txt(X(ex),Y(ez)+20,'▲ Entrada',12)
 }
 let pick=t.ghost||part12()
 if(pick&&upper12(pick)===!!t.layer)for(let i of [0,1])for(let j of [0,1])res+='<circle data-handle="'+i+j+'" cx="'+X(pick.x+i*pick.w)+'" cy="'+Y(pick.z+j*pick.d)+'" r="7" fill="#fffdf6" stroke="#006e59" stroke-width="3"/>'
 board.innerHTML=res+'</svg>'
}
function unit12(e){
 let b=$('#plan11').getBoundingClientRect(),m=studio.board,k=Math.min(b.width,b.height)/m.w
 return [m.x+(e.clientX-b.left-b.width/2)/k,m.z+(e.clientY-b.top-b.height/2)/k]
}
function palette12(k){
 let t=studio,old=['pres','altar','entrada'].includes(k)&&get12(k)
 if(old)return {...old}
 let [,w,d]=parts12[k]
 return {id:t.next12++,k,x:0,z:0,w,d}
}
// Torres, coro alto e cúpula pela lista do ateliê: a peça vai sozinha para o lugar certo, sem montar bloco por bloco.
const pecas30={tower:'torre',loft:'coro',dome:'cupula'},niveis30={tower:[0,1,3],loft:[0,2,3],dome:[0,2,3]}
const conta30=(k,l=s.blocks,d=s.design||{})=>{const n=(l||[]).filter(a=>a.k===pecas30[k]).length;return k==='tower'?Math.min(2,n):n?Math.max(1,d[k]||1):0}
function apoio30(k,x,z,w,d){
 const r={k,x,z,w,d};if(s.blocks.some(b=>upper12(b)&&crossRect11(rect12(r),rect12(b))))return
 let area=0;for(const a of low12())area+=Math.max(0,Math.min(x+w,a.x+a.w)-Math.max(x,a.x))*Math.max(0,Math.min(z+d,a.z+a.d)-Math.max(z,a.z))
 return area>=w*d-1e-6?r:undefined
}
const recua30=(k,x,z,w,d,z0)=>{for(;z>=z0;z-=.5){const r=apoio30(k,x,z,w,d);if(r)return r}}
// Devolve as peças novas, ou nada quando não cabem.
function arranjo30(k,n){
 if(!n)return []
 const [ex,ez]=entry12(),nave=low12().filter(a=>a.k==='nave').sort((a,b)=>b.z+b.d-a.z-a.d||b.w-a.w)[0],N=nave.z+nave.d
 let l
 if(k==='tower')l=n===1?[recua30('torre',ex-1.5,ez-3,3,3,ez-9)]:nave.w>=6?[recua30('torre',nave.x,N-3,3,3,N-8),recua30('torre',nave.x+nave.w-3,N-3,3,3,N-8)]:[]
 // O coro ocupa a largura da nave sobre a entrada; com torres, usa o vão entre elas ou recua.
 if(k==='loft'){const L=Math.min(nave.w,12),c=nave.x+nave.w/2;let r;for(const P of [fundo34(nave),3]){for(const w of [L,L-6,L-3])if(!r&&w>=(w<L?6:3))r=apoio30('coro',c-w/2,N-P,w,P);r||=recua30('coro',c-L/2,N-P-.5,L,P,N-P-5)}l=[r]}
 if(k==='dome'){const p=get12('pres'),D=Math.min(4,p.w),z=p.z+p.d/2-D/2;l=[recua30('cupula',axis12()-D/2,Math.round(z*2)/2+1,D,D,z-3)]}
 return l.length&&l.every(Boolean)?l:null
}
function custo30(k,i){
 const t=studio,o=t.original12||s.blocks,ant=conta30(k,o,t.original),tem=o.filter(a=>a.k===pecas30[k]).length,quer=k==='tower'?i:+!!i
 const area=k==='tower'?9:k==='dome'?16:(a=>fundo34(a)*Math.min(12,a.w))(low12().find(a=>a.k==='nave'))
 return Math.max(0,quer-tem)*area*parts12[pecas30[k]][3]+(k!=='tower'&&i===2&&ant!==2?extra30[k]:0)
}
const extra30={loft:930,dome:850}
function peca30(k,n){
 const t=studio;if(conta30(k)===n||bloqueado13(niveis30[k][n]))return
 if(!t.original12){const q=[t.plan,t.tab,t.view];init12();[t.plan,t.tab,t.view]=q}
 const antes=clone11(s.blocks),tipo=pecas30[k],troca=k==='tower'||!n||!conta30(k);mark11()
 if(troca){
 s.blocks=s.blocks.filter(a=>a.k!==tipo);const coro=k==='tower'&&s.blocks.find(a=>a.k==='coro');if(coro)s.blocks=s.blocks.filter(a=>a!==coro)
 const l=arranjo30(k,n);if(l&&n)for(const r of l)s.blocks.push({...r,id:t.next12++})
 // O coro alto se ajusta às torres novas.
 const c=coro&&l&&arranjo30('loft',1);if(c)s.blocks.push({...c[0],id:coro.id,finish:coro.finish})
 if(!l||coro&&!c){t.hist.pop();s.blocks=antes;return note(!l?k==='tower'?n===2?'Duas torres pedem uma fachada de pelo menos 6 m de largura.':'Não há espaço livre na fachada para a torre.':'Não há espaço livre para essa peça. Aumente a nave em Montar blocos.':'O coro alto não cabe com essas torres. Retire o coro primeiro.')}
 }
 const d=base11();if(k==='tower'){if(!n)for(const i of ['spire','height','bell','clock'])d[i]=0}else d[k]=n
 structure11(d);t.view=k==='loft'?'in':'out';aim11()
 if(k==='loft'&&n){const c=get12('coro');t.target.set(c.x+c.w/2,3.6,c.z+c.d/2);t.span=c.w+5;t.yaw=2.92;t.pitch=.365}
 draw11()
}
const round12=x=>Math.round(x*2)/2
function resize12(a){
 a.w=clamp(a.w,['altar','pres','nave','entrada'].includes(a.k)?4:2,32)
 a.d=clamp(a.d,a.k==='pres'?1.5:2,32)
}
function commit12(a){
 mark11();let i=s.blocks.findIndex(b=>b.id===a.id)
 if(i<0)s.blocks.push(a);else s.blocks[i]=a
 studio.piece=a.id;studio.pending=null;sync12();ui11()
}
function boardAction12(cmd,k,v){
 let t=studio,a=t.pending||part12()
 switch(cmd){
 case 'clear12':mark11();s.blocks=[];t.pending=null;t.piece=null;t.layer=0;break
 case 'layer':t.layer=+k;t.pending=null;t.piece=null;break
 case 'part':t.pending=palette12(k);t.piece=null;break
 case 'fit12':fit12();break
 case 'scale12':t.board.w=clamp(t.board.w*k,10,100);break
 case 'remove12':if(!a)return;mark11();s.blocks=s.blocks.filter(b=>b.id!==a.id);t.pending=null;t.piece=null;break
 case 'dim':case 'rotate12':case 'finish12':case 'shift':
 if(!a)return
 a={...a}
 if(cmd==='dim')a[k]+=+v*.5
 if(cmd==='rotate12')[a.w,a.d]=[a.d,a.w]
 if(cmd==='finish12')a.finish=+k
 if(cmd==='shift'){a.x+=+k*.5;a.z+=+v*.5}
 resize12(a)
 if(!t.pending)return commit12(a)
 t.pending=a;break
 default:return false
 }
 sync12();ui11()
}
function boardInput12(){
 let t=studio,drag
 // Dois dedos na planta aproximam e arrastam; o segundo dedo cancela a peça que o primeiro segurava.
 const dedos=new Map(),meio=()=>{const [a,b]=dedos.values();return {clientX:(a.clientX+b.clientX)/2,clientY:(a.clientY+b.clientY)/2,n:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}}
 let pinca=null
 const larga=e=>{dedos.delete(e.pointerId);if(!pinca)return false;pinca=null;return true}
 t.doc.addEventListener('pointerdown',e=>{
 if(!t.plan||!s.blocks)return
 if(e.isPrimary)dedos.clear()
 if(e.target.closest('#plan11')||drag){dedos.set(e.pointerId,e);if(dedos.size>1){drag=null;t.ghost=null;pinca=meio();t.doc.setPointerCapture(e.pointerId);paint12();return}}
 const source=e.target.closest('[data-do="part"]'),inside=e.target.closest('#plan11')
 if(!source&&!inside)return
 let [x,z]=unit12(e),h=e.target.dataset.handle,id=+e.target.closest('[data-piece]')?.dataset.piece
 let a=source?palette12(source.dataset.key):t.pending||s.blocks.find(b=>b.id===(h?t.piece:id))
 drag={a:a&&{...a},h,x,z,x0:e.clientX,y0:e.clientY,source,placing:!!source||!!t.pending,board:{...t.board}}
 if(!source)t.doc.setPointerCapture(e.pointerId)
 })
 t.doc.addEventListener('pointermove',e=>{
 if(dedos.has(e.pointerId))dedos.set(e.pointerId,e)
 if(pinca&&dedos.size>1){
 const q=pinca,[x,z]=unit12(q),p=meio();if(p.n>8&&q.n>8)t.board.w=clamp(t.board.w*q.n/p.n,10,100)
 const [u,v]=unit12(p);t.board.x+=x-u;t.board.z+=z-v;pinca=p;paint12();return
 }
 if(!drag)return
 let {a,h,x,z,placing}=drag,[u,v]=unit12(e)
 if(!drag.moved&&Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)<4)return
 if(!drag.moved)t.doc.setPointerCapture(e.pointerId)
 drag.moved=true
 if(!a){let k=Math.min($('#plan11').clientWidth,$('#plan11').clientHeight)/drag.board.w;t.board.x=drag.board.x-(e.clientX-drag.x0)/k;t.board.z=drag.board.z-(e.clientY-drag.y0)/k}
 else{
 let p={...a}
 if(h){
 p.w+=round12(u-x)*(h[0]==='0'?-1:1);p.d+=round12(v-z)*(h[1]==='0'?-1:1);resize12(p)
 if(h[0]==='0')p.x+=a.w-p.w
 if(h[1]==='0')p.z+=a.d-p.d
 }else{
 p.x=round12(placing?u-p.w/2:a.x+u-x);p.z=round12(placing?v-p.d/2:a.z+v-z)
 if(!e.altKey)snapBlock12(p)
 }
 t.ghost=p
 }
 paint12()
 })
 function snapBlock12(p){if(!upper12(p))for(let q of low12())if(q.id!==p.id){
 if(p.x<q.x+q.w&&p.x+p.w>q.x){if(Math.abs(p.z-q.z-q.d)<=1)p.z=q.z+q.d;else if(Math.abs(p.z+p.d-q.z)<=1)p.z=q.z-p.d}
 if(p.z<q.z+q.d&&p.z+p.d>q.z){if(Math.abs(p.x-q.x-q.w)<=1)p.x=q.x+q.w;else if(Math.abs(p.x+p.w-q.x)<=1)p.x=q.x-p.w}
 }
 }
 t.doc.addEventListener('pointerup',e=>{
 if(larga(e)||!drag)return
 let d=drag,g=t.ghost;drag=null;t.ghost=null
 if(d.source&&!d.moved)return
 let r=$('#plan11').getBoundingClientRect()
 if(g&&e.clientX>=r.left&&e.clientX<r.right&&e.clientY>=r.top&&e.clientY<r.bottom)return commit12(g)
 if(!d.moved&&d.placing){let [x,z]=unit12(e);let p={...d.a,x:round12(x-d.a.w/2),z:round12(z-d.a.d/2)};if(!e.altKey)snapBlock12(p);return commit12(p)}
 if(!d.moved)t.piece=d.a?.id
 ui11()
 })
 t.doc.addEventListener('pointercancel',e=>{larga(e);drag=null;t.ghost=null;if(t.plan)paint12()})
 t.doc.addEventListener('wheel',e=>{if(t.plan&&e.target.closest('#plan11')){e.preventDefault();boardAction12('scale12',e.deltaY>0?1.12:.89)}})
}

