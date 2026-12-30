// Passagens entre as salas da igreja. A parede, o arco e a moldura são peças inteiras, sem emendas.
const formas28={
 arcada:['Vários arcos','columns-3','Colunas de pedra e um arco ao lado do outro.'],
 arco:['Um arco','door-open','Um só arco redondo, com moldura.'],
 gotico:['Arco em ponta','church','O arco sobe até uma ponta, como nas catedrais.'],
 reta:['Passagem reta','square','Abertura simples, com batente de madeira.'],
 porta:['Porta de madeira','door-closed','Porta aberta para dentro da sala.'],
 livre:['Sem parede','move-horizontal','As duas salas viram um espaço só.'],
 fechada:['Parede fechada','brick-wall','Ninguém passa por aqui.']}
const larguras28=['Estreita','Média','Larga'],medidas28=[1.3,1.65,2.6]
let memoria28={}
// Cada par de salas encostadas: a sacristia tem portas, e as alas e capelas laterais têm arcadas.
function passa28(){
 let chave=s.blocks.length;for(const a of s.blocks)chave=chave*1.37+a.x*3.1+a.z*7.7+a.w*11.3+a.d*17.9+a.k.length
 const escolhas=taste().passa,m=memoria28;if(m.chave===chave&&m.escolhas===escolhas)return m.lista
 const lista=[],base=low12(),centro=base.filter(a=>['nave','pres','altar'].includes(a.k)),lados=base.filter(a=>['ala','cap','braco'].includes(a.k))
 const junta=(a,p,sac,padrao)=>{
 const lo=Math.max(a.x,p.x),hi=Math.min(a.x+a.w,p.x+p.w),u=Math.max(a.z,p.z),v=Math.min(a.z+a.d,p.z+p.d),side=hi===lo,len=Math.max(hi-lo,v-u),key=[a.id,p.id].sort((x,y)=>x-y).join('-'),e=escolhas?.[key]||{},form=e.f||padrao,l=e.l??1
 const n=form==='arcada'?Math.max(1,Math.round(len/[2.3,3,4.2][l])):0,vao=form==='arcada'?len/n-.5:Math.min(len-.5,sac&&form==='gotico'?1.35:medidas28[l]),solto=Math.max(0,(len-vao)/2-.25)
 const nato=sac&&p.k==='altar'&&Math.abs((lo+hi)/2-axis12())<1.6&&len>5?solto:0,offset=clamp(nato+(e.o||0),-solto,solto)
 const aberturas=form==='arcada'?Array.from({length:n},(_,i)=>[((i+.5)/n-.5)*len,vao]):['fechada','livre'].includes(form)?[]:[[offset,vao]]
 lista.push({key,a,p,x:(lo+hi)/2,z:(u+v)/2,len,side,sac,form,l,n,offset,solto,nato,padrao,aberturas,gap:aberturas.length?vao:0,sign:side?(a.x===lo?1:-1):(a.z===u?1:-1),perto:!sac&&(side?a.x<p.x:a.z>p.z)})
 }
 for(const a of base)if(a.k==='sac')for(const p of base){
 if(p===a||p.k==='sac'&&a.id<p.id||!touch12(a,p))continue
 junta(a,p,true,p.k==='altar'&&base.some(q=>q!==a&&!['altar','sac'].includes(q.k)&&touch12(a,q))?'fechada':'arco')
 }
 for(const b of lados){const viz=centro.filter(a=>touch12(a,b)),passa=viz.some(a=>a.k!=='altar');for(const a of viz)junta(b,a,false,a.k==='altar'&&passa?'fechada':'arcada')}
 memoria28={chave,escolhas,lista};return lista
}
const parede28=p=>p.form!=='arcada'&&p.form!=='livre'

/* ---------- Peças inteiras ---------- */
// Contorno da abertura, de um pé ao outro. sobe: altura da curva; folga: distância para fora.
function contorno28(form,w,nasce,sobe,folga=0,pe=0){
 const r=w/2+folga,p=[[-r,pe],[-r,nasce]],n=22
 if(form==='gotico'){
 const R=(w*w/4+sobe*sobe)/w,cx=R-w/2,Q=R+folga,fim=Math.acos(clamp(cx/Q,-1,1)),lado=[]
 for(let i=1;i<=n;i++){const t=Math.PI-(Math.PI-(Math.PI-fim))*i/n;lado.push([cx+Q*Math.cos(t),nasce+Q*Math.sin(t)])}
 lado[n-1][0]=0;p.push(...lado,...lado.slice(0,-1).reverse().map(([x,y])=>[-x,y]))
 }else if(sobe)for(let i=1;i<n*2;i++){const t=Math.PI*(1-i/(n*2));p.push([Math.cos(t)*r,nasce+Math.sin(t)*(sobe+folga)])}
 else{p[1][1]=nasce+folga;p.push([r,nasce+folga])}
 if(sobe)p.push([r,nasce]);p.push([r,pe]);return p
}
function solido28(chave,contorno,fundo){
 let g=formas19.get(chave);if(g)return g
 g=new T.ExtrudeGeometry(new T.Shape(contorno.map(([x,y])=>new T.Vector2(x,y))),{depth:fundo,bevelEnabled:false});g.translate(0,0,-fundo/2);formas19.set(chave,g);return g
}
// Parede de ponta a ponta com as aberturas recortadas.
function placa28(len,topo,fundo,cor,vaos,linha=false){
 const c=[[-len/2,0]];for(const v of vaos)c.push(...contorno28(v.form,v.w,v.nasce,v.sobe,v.folga||0).map(([x,y])=>[x+v.c,Math.min(y,topo)]));c.push([len/2,0],[len/2,topo],[-len/2,topo])
 put(solido28('pl'+[len,topo,fundo,...vaos.flatMap(v=>[v.form,v.w,v.nasce,v.sobe,v.c,v.folga||0])].join(),c,fundo),0,0,0,1,1,1,cor,linha)
}
function faixa28(v,larg,fundo,cor,pe=0,dentro=0){
 const fora=contorno28(v.form,v.w,v.nasce,v.sobe,larg,pe),miolo=contorno28(v.form,v.w,v.nasce,v.sobe,-dentro,pe).reverse()
 put(solido28('fx'+[v.form,v.w,v.nasce,v.sobe,larg,fundo,pe,dentro].join(),[...fora,...miolo],fundo),v.c||0,0,0,1,1,1,cor,true)
}
// Fecho do arco: uma cunha só, encaixada na moldura.
function fecho28(x,y,z,h,fundo,cor,k=1){
 put(solido28('cunha',[[-.085,0],[-.135,1],[.135,1],[.085,0]],1),x,y+0,z,k,h,fundo,cor,true)
}
// Coluna redonda feita de uma peça: base, fuste e capitel.
const coluna28P=[[0,0],[.5,0],[.5,.035],[.46,.05],[.46,.062],[.4,.075],[.36,.09],[.33,.105],[.335,.4],[.31,.86],[.34,.875],[.34,.89],[.31,.9],[.36,.925],[.47,.955],[.5,.96],[.5,1],[0,1]]
function coluna28(x,z,h,w=.56,cor=ivory11){turn11(x,0,z,w,h,cor,coluna28P);B(x,.05,z,w*1.12,.1,w*1.12,trim,true);B(x,h-.035,z,w*1.1,.09,w*1.1,trim,true)}

/* ---------- Desenho ---------- */
// O lado da câmera tem os arcos em malha própria: durante a Missa eles saem da frente e ficam só as colunas.
const frente30=[]
function passagens28(alto){
 for(const p of passa28())if(p.form!=='livre'){
 const faz=()=>local12(p.x,0,p.z,p.side?1:0,()=>p.form==='arcada'?arcada28(p,alto,p.perto):divisoria28(p,alto))
 // A divisória da sacristia à esquerda fica entre a câmera da Missa e o altar.
 if(p.sac&&p.side&&p.form!=='arcada'&&p.x<axis12()&&lados34[4])lados34[4].push(alta=>{
 if(alta)return faz()
 const [c,w]=p.aberturas[0]||[0,0],cor=[0xe1d3b8,0xb6c0a4,0xc8a384][taste().sacwall||0],mad=woods[taste().cabinet||0]
 for(const [l,r] of w?[[-p.len/2,c-w/2],[c+w/2,p.len/2]]:[[-p.len/2,p.len/2]])if(r-l>.1)local12(p.x,0,p.z,1,()=>local12((l+r)/2,0,0,0,()=>baixa34(r-l,null,cor,mad)))
 });else faz()
 }
}
function arcada28({len,n,perto,sac,x,z,side,key},alto,parte){
 const cor=walls[taste().wall||0],vao=len/n,w=vao-.42,nasce=2.3,sobe=w/2,topo=perto||sac?nasce+sobe+.42:Math.max(alto,nasce+sobe+.42)
 const vaos=Array.from({length:n},(_,i)=>({form:'arco',w,nasce:0,sobe,c:((i+.5)/n-.5)*len}))
 // A parede apoia nas colunas.
 const arcos=()=>{local12(0,nasce,0,0,()=>{placa28(len,topo-nasce,.3,cor,vaos);for(const v of vaos){faixa28(v,.13,.38,trim,0,.012);fecho28(v.c,sobe-.02,0,.27,.46,ivory11,.95)}})
 B(0,topo,0,len,.13,.4,trim,true)}
 if(parte)frente30.push([x,z,side,arcos]);else arcos()
 // Onde duas arcadas se encontram fica uma coluna só.
 for(let i=0;i<=n;i++){
 const u=(i/n-.5)*len,ponta=i===0||i===n,[X,Z]=side?[x,z-u]:[x+u,z],outra=ponta&&passa28().find(q=>q.key!==key&&q.form==='arcada'&&q.side===side&&[-.5,.5].some(k=>Math.hypot((q.side?q.x:q.x+k*q.len)-X,(q.side?q.z+k*q.len:q.z)-Z)<.05))
 if(outra&&outra.key<key)continue
 coluna28(ponta&&!outra?u+(i?-.2:.2):u,0,nasce,ponta&&!outra?.42:.56)
 }
}
function divisoria28({len,sac,form,aberturas,perto,side,sign},alto){
 const d=taste(),cor=sac?[0xe1d3b8,0xb6c0a4,0xc8a384][d.sacwall||0]:walls[d.wall||0],mad=sac?woods[d.cabinet||0]:0x946547,e=sac?.18:.24
 const w=aberturas[0]?.[1]||0,curva=['arco','gotico'].includes(form),sobe=curva?Math.min(form==='gotico'?w*.8:w/2,sac?.8:9):0,topoVao=sac?2.32:curva?2.2+sobe:2.45,nasce=topoVao-sobe,topo=sac?2.62:!w?(perto?1.15:alto):perto?topoVao+.42:Math.max(alto,topoVao+.42)
 const v=w?[{form,w,nasce,sobe,c:aberturas[0][0]}]:[],barra=sac?1.04:Math.min(1.1,topo-.1)
 placa28(len,topo,e,cor,v)
 // Barra de madeira em cada lado da abertura.
 for(const [l,r] of w?[[-len/2,v[0].c-w/2-.1],[v[0].c+w/2+.1,len/2]]:[[-len/2,len/2]])if(r-l>.03){B((l+r)/2,barra/2,0,r-l,barra,e+.04,mad);B((l+r)/2,barra,0,r-l,.06,e+.08,trim)}
 B(0,topo+.04,0,len,.13,e+.12,trim,true)
 if(!w)return
 faixa28(v[0],.12,e+.12,mad,0,.02)
 if(form==='arco')fecho28(v[0].c,topoVao-.03,0,.2,e+.17,mad,.8)
 if(form==='porta')for(const j of w>1.5?[-1,1]:[-1])local12(v[0].c+j*(w/2-.03),0,(side?-sign:sign)*.0+(e/2+.03)*(side?sign:sign),j<0?-sign*.96:2+sign*.96,()=>folha19(w>1.5?w/2-.03:w-.06,nasce-.03,false,j))
}

// Fila de colunas com arcos encostada à parede da nave, quando não há ala daquele lado.
function colunata28(a,ouro){
 for(const j of [-1,1]){
 const x=j<0?a.x+.62:a.x+a.w-.62,n=Math.max(1,Math.round((a.d-.4)/3.3));if(passa28().some(p=>p.side&&p.form!=='fechada'&&Math.abs(p.x-(j<0?a.x:a.x+a.w))<.05&&p.p===a))continue
 local12(x,0,a.z+a.d/2,1,()=>{arcada28({len:a.d-.4,n,perto:true,side:true,x,z:a.z+a.d/2,key:'~'},0,j<0);if(ouro)for(let i=0;i<=n;i++){const u=(i/n-.5)*(a.d-.4)+(i===0?.2:i===n?-.2:0),q=i===0||i===n?.42:.56;for(const y of [.27,1.98])C(u,y,0,q*.76,.06,q*.76,gold)}})
 }
}
// Quando a sacristia fica atrás do altar, a parede do altar sobe para receber o arco ou o resplendor.
function fundoAltar28(z){const v=[3.5,4.05,1.6];put(solido28('fundoaltar',contorno28('arco',...v),.16),axis12(),0,z,1,1,1,walls[taste().wall||0],true);local12(axis12(),0,z,0,()=>faixa28({form:'arco',w:3.5,nasce:4.05,sobe:1.6},.12,.24,trim))}
// Passagem única da igreja clássica, no anexo atrás do altar.
function anexo28(w,d,u,cor,mad){
 const form=taste().passa?.anexo?.f||'reta',curva=['arco','gotico'].includes(form),sobe=curva?(form==='gotico'?.92:.8):0,v={form,w:1.6,nasce:2.55-sobe,sobe,c:u}
 local12(0,0,-d,0,()=>{placa28(2*w,2.772,.305,cor,[v]);faixa28(v,.12,.43,mad,0,.02);if(form==='arco')fecho28(u,2.52,0,.2,.47,mad,.8);if(form==='porta')local12(u-.77,0,-.18,.96,()=>folha19(1.54,2.52,false,-1))})
}

/* ---------- Bloqueio do caminho ---------- */
function parou28(x,z,w,d){
 for(const p of passa28()){
 if(!parede28(p))continue
 const u=p.side?p.z-z:x-p.x,v=p.side?x-p.x:z-p.z,du=(p.side?d:w)/2,dv=(p.side?w:d)/2
 if(Math.abs(v)<dv+.099&&Math.abs(u)<p.len/2+du&&!p.aberturas.some(([c,g])=>Math.abs(u-c)+du<=g/2-.05))return true
 }
 return false
}

/* ---------- Editor: Construir › Igreja › Passagens internas ---------- */
const nomeSala28=a=>parts12[a.k][0]
function listaVaos28(){
 if(s.blocks)return passa28()
 const e=wing11();return e?[{key:'anexo',x:e.door,z:-half()[1],len:e.W,sac:true,form:taste().passa?.anexo?.f||'reta',anexo:true}]:[]
}
const nomeVao28=p=>p.anexo?'Capela e sacristia':nomeSala28(p.p)+' e '+nomeSala28(p.a).toLowerCase()
function painel28(){
 const t=studio,l=listaVaos28(),i=Math.max(0,l.findIndex(p=>p.key===t.vao)),p=l[i]
 if(!p)return '<h2>Passagens internas</h2><p>Esta igreja ainda não tem salas ao lado. Acrescente uma sacristia, uma ala ou uma capela lateral em Tamanho.</p>'
 t.vao=p.key
 const mesmas=l.map(nomeVao28),rotulo=(n,k)=>{const q=mesmas.filter(m=>m===n).length;return n+(q>1?' '+(mesmas.slice(0,k+1).filter(m=>m===n).length):'')}
 const pode=p.anexo?['arco','gotico','reta','porta']:Object.keys(formas28).filter(f=>f!=='arcada'||p.len>=2.6)
 let h='<h2>Passagens internas</h2><p>Toque em uma passagem na capela ou escolha na lista. Depois mude o desenho, a largura e o lugar.</p><div class=vaos28>'+l.map((q,k)=>b11(icon(formas28[q.form][1])+'<span><b>'+rotulo(mesmas[k],k)+'</b><small>'+formas28[q.form][0]+'</small></span>','vao28',q.key,'',q===p?'sel11':'')).join('')+'</div>'
 h+='<div class=opt11><strong>Desenho</strong><div>'+pode.map(f=>b11(icon(formas28[f][1])+formas28[f][0],'forma28',f,'',f===p.form?'sel11':'')).join('')+'</div><p class=pick16>'+formas28[p.form][2]+'</p></div>'
 if(!p.anexo&&!['livre','fechada'].includes(p.form)){
 h+='<div class=opt11><strong>Largura'+(p.form==='arcada'?' de cada arco':'')+'</strong><div>'+larguras28.map((n,k)=>b11(n,'largo28',k,'',k===p.l?'sel11':'')).join('')+'</div></div>'
 if(p.form!=='arcada'&&p.solto>.2)h+='<div class=opt11><strong>Lugar</strong><div>'+b11(icon(p.side?'arrow-up':'arrow-left')+'Mover','lugar28',-.5,'','',p.side?p.offset>=p.solto-.01:p.offset<=-p.solto+.01)+b11('Centro','lugar28',0,'',Math.abs(p.offset)<.01?'sel11':'')+b11(icon(p.side?'arrow-down':'arrow-right')+'Mover','lugar28',.5,'','',p.side?p.offset<=-p.solto+.01:p.offset>=p.solto-.01)+'</div></div>'
 }
 return h
}
function acao28(cmd,k){
 const t=studio;if(!['vao28','forma28','largo28','lugar28'].includes(cmd))return false
 if(cmd==='vao28'){t.vao=k;sound15('tick');draw11();return true}
 const p=listaVaos28().find(p=>p.key===t.vao);if(!p)return true
 // Toda sala precisa de pelo menos uma entrada.
 if(cmd==='forma28'&&k==='fechada'&&!passa28().some(q=>q!==p&&q.a===p.a&&q.form!=='fechada')){sound15('bad');note(nomeSala28(p.a)+' precisa de pelo menos uma entrada.');return true}
 mark11();const e={...s.design.passa?.[p.key]}
 if(cmd==='forma28')e.f=k
 if(cmd==='largo28')e.l=+k
 // Do lado, o eixo da parede corre ao contrário do eixo da planta.
 if(cmd==='lugar28')e.o=+k?clamp(p.offset+(p.side?-1:1)*+k,-p.solto,p.solto)-p.nato:-p.nato
 s.design={...s.design,passa:{...s.design.passa,[p.key]:e}};sound15('place');draw11();return true
}
function toca28(e){
 const g=groundAt(e.x,e.y);let m=null,d=1.9
 for(const p of listaVaos28()){const u=p.side?g.z-p.z:g.x-p.x,v=p.side?g.x-p.x:g.z-p.z,q=Math.hypot(Math.max(0,Math.abs(u)-p.len/2),v);if(q<d){d=q;m=p}}
 if(m){studio.vao=m.key;sound15('tick');draw11()}
}
// Faixa dourada no chão mostra qual passagem está escolhida.
function marca28(){
 const p=listaVaos28().find(p=>p.key===studio.vao);if(!p)return
 const L=p.anexo?1.7:p.len;start();local12(p.x,0,p.z,p.side?1:0,()=>{for(const j of [-1,1]){B(0,.05,j*.36,L,.05,.09,0xf0b429);B(j*L/2,.05,0,.09,.05,.8,0xf0b429)}});const g=bake();g.traverse(m=>{m.castShadow=false})
}
function contaPassa28(){
 const a=studio.original?.passa||{},b=s.design.passa||{},n=[...new Set([...Object.keys(a),...Object.keys(b)])].filter(k=>JSON.stringify(a[k]||{})!==JSON.stringify(b[k]||{})).length
 return n?[['Passagens internas · '+n,45*n]]:[]
}
