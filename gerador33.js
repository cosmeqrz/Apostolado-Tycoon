// Gerador de igreja: a pessoa marca o que pode ter e quanto quer gastar, e o jogo monta modelos prontos.
// Nada é cobrado aqui. O pagamento só acontece quando a igreja é colocada no lote.
const lista33={
 torre:['Torre com sino','bell','fora','Campanário sobre a entrada.'],
 torres2:['Duas torres','bell','fora','Uma de cada lado da fachada.'],
 cupula:['Cúpula','landmark','fora','Sobre o presbitério.'],
 entrada:['Vestíbulo','door-open','fora','Pequena entrada coberta antes da nave.'],
 portal:['Portal com colunas','columns-3','fora','Colunas ou frontão na porta.'],
 elev:['Igreja elevada','trending-up','fora','Base alta com escadaria.'],
 ala:['Alas laterais','panel-left','dentro','Mais espaço dos dois lados da nave.'],
 braco:['Transepto','axis-3d','dentro','Dá à planta o desenho de uma cruz.'],
 cap:['Capelas laterais','church','dentro','Pequenas capelas ao lado da nave.'],
 sac:['Sacristia','key-round','dentro','Sala dos paramentos, ao lado do altar.'],
 coro:['Coro alto','music','dentro','Galeria sobre a entrada.'],
 colunas:['Colunas na nave','columns-3','dentro','Fila de arcos ao longo da nave.'],
 retabulo:['Altar com retábulo','cross','dentro','Mesa trabalhada, sacrário e castiçais.'],
 mesa:['Mesa da Comunhão','minus','dentro','Grade baixa com toalha de linho.'],
 vitrais:['Vitrais coloridos','palette','dentro','Vidro colorido com desenho.'],
 viasacra:['Via Sacra','frame','dentro','Os quadros entram sozinhos nas paredes.'],
 clima:['Ar-condicionado','snowflake','dentro','Só grades discretas no alto.'],
 confessor:['Confessionário','door-open','movel','Fica junto da parede.'],
 ambao:['Ambão','book-open','movel','Para o sermão.'],
 batismo:['Pia batismal','droplets','movel','Perto da entrada.'],
 agua:['Pia de água benta','droplet','movel','Na parede, ao lado da porta.'],
 santos:['Imagens de santos','church','movel','Duas imagens perto do altar.'],
 flores:['Flores e candelabros','flower-2','movel','Ao lado do altar.']}
const grupos33={fora:'Por fora',dentro:'Por dentro',movel:'Móveis'}
// Cada estilo diz a ordem dos acabamentos. O gerador compra os que couberem no valor.
const estilos33={
 rural:['Capela do interior','sun',[['pitch',1],['porta',1],['portacor',1],['mensa',0],['floor',2],['wood',1],['bandeira',1],['wall',1]]],
 colonial:['Colonial','church',[['pitch',1],['stucco',[2,3]],['portacor',[2,4]],['porta',2],['spire',2],['wall',1],['bandeira',1],['glass',4],['floor',1],['clock',1],['apse',1],['height',1]]],
 gotica:['Gótica','triangle',[['pitch',2],['tile',1],['spire',1],['height',[1,2]],['stucco',1],['pane',2],['window',1],['glass',[1,3,5]],['bandeira',2],['apse',1],['floor',1],['porta',2],['height',2]]],
 romana:['Romana','landmark',[['pitch',3],['stucco',1],['floor',1],['spire',2],['deck',1],['apse',2],['wall',2],['tile',2],['pane',1],['bandeira',2],['dome',2],['porta',2],['clock',1]]]}
const moveis33={confessor:['confessor'],ambao:['ambaoA31','ambaoB31','ambaoC31'],batismo:['batismo31'],agua:['agua31'],santos:['santo','jose18'],flores:['rosas','rosas','velario','velario']}
const pref33=()=>({quer:['torre','sac','retabulo','mesa','vitrais','confessor','agua'],estilo:'',ajusta:true,...(s.ch.pref33||{})})
const gerando33=()=>!!studio?.gera33
const meio33=n=>Math.round(n*2)/2
const caixa33=()=>livre13()?12000:Math.max(0,Math.floor(s.funds))

/* ---------- Planta ---------- */
function planta33(M){
 const l=[],{w,nd,pd}=M,pw=M.pw||w,Z=2+pd,add=(papel,k,x,z,W,D)=>l.push({papel,k,x,z,w:W,d:D}),bd=M.braco?M.bd||5:0
 add('altar','altar',-pw/2,0,pw,2);add('pres','pres',-pw/2,2,pw,pd);add('nave','nave',-w/2,Z,w,nd)
 if(M.braco)for(const j of [-1,1])add('braco'+j,'braco',j<0?-w/2-M.bw:w/2,Z,M.bw,bd)
 const ini=Z+bd,resto=nd-bd
 if(M.ala)for(const j of [-1,1])add('ala'+j,'ala',j<0?-w/2-M.aw:w/2,ini,M.aw,resto)
 else if(M.cap){
 const n=Math.min(M.cap,Math.floor((resto-.5)/5));if(!n)return null
 for(let i=0;i<n;i++)for(const j of [-1,1])add('cap'+j+'.'+i,'cap',j<0?-w/2-3.5:w/2,meio33(ini+resto*(i+.5)/n-2),3.5,4)
 }
 if(M.sac)add('sac','sac',M.lado*pw/2-(M.lado<0?M.sw:0),0,M.sw,Math.min(5,1.5+pd))
 if(M.entrada)add('entrada','entrada',-3,Z+nd,6,3)
 const z0=meio33((2+pd+nd+(M.entrada?3:0))/2);for(const a of l)a.z-=z0
 return l
}
// Coloca a planta no rascunho. Peças iguais às da igreja atual aproveitam o que já foi pago.
function erguer33(M){
 const l=planta33(M);if(!l)return 'Não há espaço ao lado da nave para as capelas.'
 const velhas=clone11(studio.original12),usa=k=>{const i=velhas.findIndex(a=>a.k===k);return i<0?null:velhas.splice(i,1)[0]};let novo=200
 M.ids={};s.blocks=l.map(({papel,...a})=>{const v=usa(a.k),id=v?v.id:novo++;M.ids[papel]=id;return {id,...a}})
 for(const [k,n] of [['tower',M.torre],['loft',+!!M.coro],['dome',+!!M.cupula]]){
 if(!n)continue
 const q=arranjo30(k,n);if(!q)return k==='tower'?'A torre não cabe nesta fachada.':k==='loft'?'O coro alto não cabe com esta entrada.':'A cúpula não cabe sobre este presbitério.'
 for(const r of q){const v=usa(r.k);s.blocks.push({...r,id:v?v.id:novo++})}
 }
 const d={...studio.original,...M.d,tower:M.torre||0,loft:M.coro?Math.max(1,M.d.loft||0):0,dome:M.cupula?Math.max(1,M.d.dome||0):0}
 if(!M.torre)for(const i of ['spire','height','bell','clock'])d[i]=0
 if(!d.elev)d.rampa=0
 if(!d.rail)d.toalha=0
 const passa={...(studio.original.passa||{})};for(const [k,v] of Object.entries(M.passa||{})){const [a,b]=k.split('|').map(p=>M.ids[p]);if(a!=null&&b!=null)passa[[a,b].sort((x,y)=>x-y).join('-')]=v}
 d.passa=passa;s.design=d;s.altar=Math.min(2,d.mensa||0);muros31cache=null;sync12()
 return bad12()
}
const porta33=(campo,v,nivel=s.stage)=>bloqueado13(fields11.find(f=>f[0]===campo)?.[4]?.[v]||0,nivel)
const fileira33=M=>{const c=Math.max(0,Math.floor((M.w/2-3.43+1e-6)/2.8)+1);return 2*c*Math.max(0,Math.floor((M.nd-2.7-(M.coro?0:0))/1.5))}
const tenho33=k=>studio.gera33.origem.items.filter(a=>a.type===k).length+(studio.gera33.origem.stock[k]||0)
function moveis33de(M){const l=[];for(const k of Object.keys(moveis33))if(M.mov[k])for(const t of k==='ambao'?[moveis33.ambao[M.mov.ambao-1]]:moveis33[k])l.push(t);return l}
function contaMoveis33(M){
 let c=0;const usados={};for(const t of moveis33de(M)){usados[t]=(usados[t]||0)+1;if(usados[t]>tenho33(t))c+=defs[t][3]}
 const bancos=Object.keys(defs).filter(k=>k.startsWith('banco')).reduce((n,k)=>n+tenho33(k),0);return c+Math.max(0,M.bancos-bancos)*defs[M.banco][3]
}
// Preço completo, com os mesmos valores do editor.
const preco33=M=>discount14(invoice11(studio.original,s.design).concat(bill12(),contaPassa28(),studio.gera33.terras).reduce((n,v)=>n+v[1],0)+contaMoveis33(M))

/* ---------- Escolha ---------- */
const sorte33=n=>{let a=n>>>0;return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
// Cada item da lista sabe entrar e sair do modelo.
function poe33(M,k,sim=true){
 const d=M.d
 switch(k){
 case 'torre':M.torre=sim?1:0;d.bell=sim?1:0;break
 case 'torres2':M.torre=sim?2:0;d.bell=sim?1:0;if(sim&&M.w<8)M.w=8;break
 case 'coro':M.coro=sim;break
 case 'cupula':M.cupula=sim;if(sim)M.pd=Math.max(M.pd,3.5);break
 case 'entrada':M.entrada=sim;if(sim&&M.w<8)M.w=8;break
 case 'ala':M.ala=sim;if(sim){M.cap=0;d.columns=0}break
 case 'cap':M.cap=sim?Math.max(1,M.capN||1):0;if(sim){M.ala=false;M.nd=Math.max(M.nd,(M.braco?5:0)+6)}break
 case 'braco':M.braco=sim;if(sim)M.nd=Math.max(M.nd,11);break
 case 'sac':M.sac=sim;if(sim)M.pd=Math.max(M.pd,3);break
 case 'portal':d.portal=sim?(M.estilo==='colonial'||M.estilo==='romana'?2:1):0;if(sim&&porta33('portal',d.portal))d.portal=1;break
 case 'elev':d.elev=sim?1:0;d.rampa=sim?1:0;break
 case 'colunas':d.columns=sim?1:0;break
 case 'retabulo':d.screen=sim?1:0;d.lights=sim?1:0;d.mensa=sim?1:0;if(!sim){d.saints=0;d.gild=0;d.sacras=0}break
 case 'mesa':d.rail=sim?1:0;d.toalha=sim?1:0;break
 case 'vitrais':d.glass=sim?({rural:4,colonial:2,gotica:3,romana:4}[M.estilo]):0;d.pattern=sim?(M.estilo==='gotica'?2:1):0;break
 case 'viasacra':d.viasacra=sim?1:0;break
 case 'clima':d.clima=sim?1:0;break
 default:M.mov[k]=sim?1:0
 }
 return M
}
const tem33=(M,k)=>({torre:M.torre===1,torres2:M.torre===2,coro:!!M.coro,cupula:!!M.cupula,entrada:!!M.entrada,ala:!!M.ala,cap:!!M.cap,braco:!!M.braco,sac:!!M.sac,portal:!!M.d.portal,elev:!!M.d.elev,colunas:!!M.d.columns,retabulo:!!M.d.screen,mesa:!!M.d.rail,vitrais:!!M.d.glass,viasacra:!!M.d.viasacra,clima:!!M.d.clima})[k]??!!M.mov[k]
function trancado33(M){
 for(const [campo,,,,req] of fields11)if(req&&!['width','lengthN','bay','wing','flank','tower','loft','dome'].includes(campo)){const v=s.design[campo]||0;if(v&&v!==(studio.original[campo]||0)&&porta33(campo,v))return true}
 return moveis33de(M).some(t=>bloqueado13(defs[t][6])&&!tenho33(t))||M.bancos>0&&bloqueado13(defs[M.banco][6])
}
function tamanhoMax33(){const l=s.land;return {W:l.includes(1)||l.includes(2)?34:30,D:l.includes(3)?32:22}}
function cabeLote33(){const [x,z,X,Z]=bounds12(),m=tamanhoMax33();return X-x<=m.W&&Z-z<=m.D||X-x<=m.D&&Z-z<=m.W}
const area12de=M=>(planta33(M)||[]).reduce((n,a)=>n+a.w*a.d,0)
function um33(quer,teto,estilo,ajusta,semente){
 const R=sorte33(semente),um=l=>Array.isArray(l)?l[Math.floor(R()*l.length)]:l,E=estilo||um(Object.keys(estilos33)),razao=1.15+R()*.75,Wm=10+Math.floor(R()*7),Nm=Math.round(Wm*(1.25+R()*.45)),alvo=Math.max(110,teto*(.028+R()*.016))
 let M={semente,estilo:E,w:7+Math.floor(R()*2),nd:8,pd:3,aw:3+Math.floor(R()*3)*.5,bw:3.5+Math.floor(R()*3)*.5,bd:5,sw:4+Math.floor(R()*3)*.5,lado:R()<.5?-1:1,torre:0,d:{},mov:{},bancos:0,banco:'banco',passa:{}},motivo='',fora={}
 const fino=R()<.55,vale=(N,limite=teto)=>{
 N.pw=fino&&N.w>=9?N.w-2:0
 if(N.sac&&E==='gotica')N.passa={...N.passa,'pres|sac':{f:'gotico'}}
 motivo=erguer33(N)?'lugar':trancado33(N)?'nivel':cabeLote33()?'':'lote';if(motivo)return false
 N.preco=preco33(N);if(N.preco>limite){motivo='valor';return false}
 return true
 }
 const tenta=(f,limite)=>{const N=clone11(M);if(f(N)===false)return false;if(vale(N,limite)){M=N;return true}return false}
 for(const f of [['bell',0],['screen',0],['rail',0],['viasacra',0],['clima',0],['portal',0],['elev',0],['columns',0],['glass',0],['pattern',0]])M.d[f[0]]=0
 const pouco=!vale(M,Infinity)||M.preco>teto,livre=pouco||!ajusta?Infinity:teto
 // 1. O que a pessoa marcou, do mais importante ao menos importante, com um pouco de acaso.
 const peso={retabulo:0,sac:1,torre:1.5,torres2:1.6,mesa:2,vitrais:2.4,confessor:2.2,ambao:3,agua:2.6,ala:2.8,braco:3,coro:3.2,cap:3.3,batismo:3.4,viasacra:3.5,santos:3.6,entrada:3.7,portal:3.8,cupula:3.9,colunas:4,flores:4.2,elev:4.5,clima:5}
 let falta=[...quer].filter(k=>lista33[k]&&!(k==='torre'&&quer.has('torres2'))).sort((a,b)=>peso[a]+R()*1.4-peso[b]-R()*1.4)
 const passe=lim=>{falta=falta.filter(k=>{if(k==='cap'&&M.ala||k==='colunas'&&M.ala)return fora[k]='lugar',false;if(tenta(N=>poe33(N,k),lim))return delete fora[k],false;fora[k]=motivo;return true})}
 if(!pouco||!ajusta)passe(livre)
 tenta(N=>{N.bancos=Math.min(4,fileira33(N))},livre)
 // 2. Tamanho: cresce mantendo a proporção entre largura e comprimento.
 const cresce=(lim,area=1e9)=>{let n=0;while(n++<40&&area12de(M)<area){const longo=M.nd-(M.braco?5:0)*.4<M.w*razao;if(!(longo?tenta(N=>{if(N.nd>=Nm)return false;N.nd+=1},lim)||tenta(N=>{if(N.w>=Wm)return false;N.w+=1},lim):tenta(N=>{if(N.w>=Wm)return false;N.w+=1;if(N.w>10&&N.pd<4.5)N.pd+=.5},lim)||tenta(N=>{if(N.nd>=Nm)return false;N.nd+=1},lim)))break}}
 if(!pouco&&ajusta){cresce(teto*(falta.length?.9:.75),alvo);passe(teto)}
 // Sem ajuste, o tamanho fica o necessário para o que foi marcado.
 else if(!ajusta){for(let i=0;i<8&&falta.some(k=>fora[k]==='nivel');i++){if(!tenta(N=>{N.nd+=2;N.w+=1},Infinity))break;passe(Infinity)}if(M.preco<teto)cresce(teto*.8,alvo)}
 // 3. Bancos para encher a nave, depois os acabamentos do estilo.
 const bancos=lim=>{for(let i=0;i<14&&tenta(N=>{const c=fileira33(N);if(N.bancos>=c)return false;N.bancos=Math.min(c,N.bancos+2)},lim);i++);}
 const postos=[];if(!pouco&&(ajusta||M.preco<teto)){
 bancos(teto*.93)
 const melhora=()=>{
 for(const [c,v] of estilos33[E][2]){const x=um(v);if((M.d[c]||0)<x&&(c!=='bandeira'||true))tenta(N=>{if(['spire','height','clock'].includes(c)&&!N.torre||c==='dome'&&!N.cupula)return false;N.d[c]=x})}
 if(M.d.screen){for(const [c,v] of [['screen',2],['mensa',2],['sacras',1+Math.floor(R()*3)],['lights',2],['saints',1],['cloth',1+Math.floor(R()*2)],['flowers',1],['screen',3],['mensa',3]])if((M.d[c]||0)<v)tenta(N=>{N.d[c]=v})}
 if(M.d.rail)for(const v of [2,3])if(R()<.6)tenta(N=>{N.d.rail=v;N.d.toalha=2+Math.floor(R()*3)})
 if(M.d.glass)for(const v of [3,5])if(R()<.7)tenta(N=>{N.d.pattern=v})
 if(M.coro&&R()<.6)tenta(N=>{N.d.loft=2})
 if(M.mov.ambao)for(const v of [2,3])if(R()<.5)tenta(N=>{N.mov.ambao=v})
 for(const b of ['banco2','banco3'])tenta(N=>{N.banco=b})
 }
 melhora()
 // 4. Sobrou bastante: acrescenta o que combina.
 if(ajusta){
 const extras=Object.keys(lista33).filter(k=>!quer.has(k)&&!['torre','torres2','elev','clima'].includes(k)).sort((a,b)=>peso[a]+R()*2.5-peso[b]-R()*2.5);if(!M.torre&&!quer.has('torre')&&!quer.has('torres2'))extras.splice(2,0,'torre')
 for(const k of extras){if(M.preco>teto*.86)break;if(k==='cap'&&M.ala||k==='ala'&&M.cap||k==='colunas'&&M.ala||tem33(M,k))continue;if(tenta(N=>poe33(N,k),teto*.97))postos.push(k)}
 passe(teto);cresce(teto*.97);bancos(teto);melhora();bancos(teto)
 }}
 vale(M,Infinity)
 // Alas e colunas juntas repetiriam a mesma fila de arcos.
 for(const k of quer)if(!tem33(M,k)&&!fora[k])fora[k]='valor'
 for(const k of Object.keys(fora))if(tem33(M,k))delete fora[k]
 if(M.torre===2)delete fora.torre
 M.fora=fora;M.postos=postos.filter(k=>tem33(M,k));M.pouco=pouco;return M
}
function gera33(p,vez=0){
 const t=studio,g=t.gera33,quer=new Set(p.quer),l=[],s0=(Date.now()&0xffffff)+vez*977,ini=performance.now()
 for(let i=0;i<14&&(i<5||performance.now()-ini<1300);i++){const M=um33(quer,p.teto,p.estilo,p.ajusta,s0+i*7919);M.nota=p.quer.filter(k=>tem33(M,k)).length*3+Math.min(1,M.preco/Math.max(1,p.teto))*8-(M.nd/M.w>2.1||M.nd/M.w<.95?3:0)+Math.min(3,M.bancos/6);l.push(M)}
 l.sort((a,b)=>b.nota-a.nota);const bons=[];for(const M of l)if(bons.length<3&&!bons.some(B=>B.w===M.w&&B.nd===M.nd&&B.estilo===M.estilo))bons.push(M)
 for(const M of l)if(bons.length<Math.min(3,l.length)&&!bons.includes(M))bons.push(M)
 Object.assign(g,{pedido:p,modelos:bons,i:0,hist:[],volta:[]});t.view='out';aplica33(bons[0],true)
}

/* ---------- Do modelo para o rascunho ---------- */
function guardaPeca33(a){s.inventory??={};(s.inventory[a.type]??=[]).push({lv:a.lv||0,style:a.style||0,picture:a.picture});s.stock[a.type]=(s.stock[a.type]||0)+1}
function mobilia33(M){
 const g=studio.gera33,o=clone11(g.origem),dentro=o.items.filter(a=>inside(a)&&a.type!=='altar'&&a.id)
 s.items=o.items.filter(a=>!dentro.includes(a));s.stock=o.stock;s.inventory=o.inventory;s.serial=o.serial;studio.cart=clone11(g.terras)
 {const c=church();if(g.lugar)Object.assign(c,g.lugar)}
 const velho=room;room=true;muros31cache=null;sync12()
 try{
 const nave=get12('nave'),X=nave.w/2,z0=nave.z,z1=nave.z+nave.d,tentaLugar=(a,x,z,r=6)=>search11(a,x,z,.5,r)
 const casa=(k,x,z,r=0,max=9)=>{
 const a=add11(k,x,z);a.r=r
 // Peça de parede escolhe sozinha a parede mais próxima.
 if(parede31[k]&&k!=='quadro')encaixa31(a,x,z)
 if(!issue11(a)||tentaLugar(a,x,z,max))return a
 s.items=s.items.filter(b=>b!==a);const n=studio.cart.findIndex(c=>c[2]===a.id);if(n>=0)studio.cart.splice(n,1);else guardaPeca33(a)
 }
 // As peças que a pessoa já tinha e continuam no modelo são reaproveitadas; o resto vai para Guardados.
 for(const a of dentro)guardaPeca33(a)
 const m=M.mov,L=-M.lado||1
 if(m.ambao)casa(moveis33.ambao[m.ambao-1],L*(X-1),z0+1.2)
 if(m.santos){casa('santo',-X+1,z0+.9,0,5);casa('jose18',X-1,z0+.9,0,5)}
 if(m.confessor)casa('confessor',X-1,z0+(z1-z0)*.62,3,8)
 if(m.batismo)casa('batismo31',-X+1.2,z1-2)
 if(m.agua)casa('agua31',X-.6,z1-.8)
 if(m.flores)for(const j of [-1,1]){casa('rosas',j*2.6,edge12()-M.pd+.6,0,3);casa('velario',j*3.2,edge12()-M.pd+1.2,0,3)}
 // O que a pessoa já tinha dentro da igreja volta para perto do mesmo lugar, quando couber.
 const levados={};for(const t of moveis33de(M))levados[t]=(levados[t]||0)+1
 // Armário e credência são da sacristia: sem sacristia, ficam em Guardados.
 const sac=get12('sac'),naSac=['armario','estante18','credencia18','mesa20','arara20','caixotes20','leitor18']
 for(const a of dentro){
 if(isBench15(a)||levados[a.type]-->0||!(s.stock[a.type]>0)||['sacristia','fundo','coro','ar','genuflexorio'].includes(a.type))continue
 if(naSac.includes(a.type)){if(sac)guardaSac34(a.type,sac);continue}
 if(['confessor','pulpito'].includes(a.type)&&s.items.some(b=>b.type===a.type||a.type==='pulpito'&&ambao31(b.type)))continue
 casa(a.type,clamp(a.x,-X+1,X-1),clamp(a.z,z0,z1-1),a.r,4)
 }
 // Bancos: primeiro os que já existem, depois os novos.
 const vagas=benchSlots15(),tipos=[...Object.keys(defs).filter(k=>k.startsWith('banco')).sort().reverse().flatMap(k=>Array(s.stock[k]||0).fill(k))];let n=0
 for(const [x,z] of vagas){if(n>=Math.max(M.bancos,Math.min(tipos.length,vagas.length)))break;const k=tipos[n]||M.banco,a=add11(k,x,z);if(issue11(a)){s.items=s.items.filter(b=>b!==a);const i=studio.cart.findIndex(c=>c[2]===a.id);if(i>=0)studio.cart.splice(i,1);else guardaPeca33(a);continue}n++}
 M.lugares=n*5
 }finally{room=velho}
}
// Encosta a peça em uma parede da sacristia. Se não couber, continua guardada.
function guardaSac34(k,p){
 const [w,d]=defs[k].slice(1,3),l=[];for(let u=.2;u<p.w-w;u+=.5)l.push([p.x+w/2+.2+u-.2,p.z+d/2+.16,0]);for(let u=.2;u<p.d-w;u+=.5)l.push([p.x+p.w-d/2-.16,p.z+w/2+.2+u-.2,3]);const a=add11(k,0,0)
 for(const [x,z,r] of l){Object.assign(a,{x,z,r});const [W,D]=size(a);if(x-W/2>=p.x+.1&&x+W/2<=p.x+p.w-.1&&z-D/2>=p.z+.1&&z+D/2<=p.z+p.d-.1&&!issue11(a))return a}
 s.items=s.items.filter(b=>b!==a);const n=studio.cart.findIndex(c=>c[2]===a.id);if(n>=0)studio.cart.splice(n,1);else guardaPeca33(a)
}
function aplica33(M,novo=false){
 const t=studio,erro=erguer33(M);if(erro)return erro
 mobilia33(M);if(!t.hist.length)t.hist.push(snapshot11())
 M.preco=preco33(M);t.gera33.M=M;t.plan=false;t.place=false;t.sel=null;t.tab='roof';t.grid=false;t.pending=null
 M.total=total11();draw11(novo);return ''
}
function foto33(){
 const t=studio,keep=[t.view,t.span,t.yaw,t.pitch,t.target.clone()];t.view='out';draw11(true);render11()
 const r=$('#look11').getBoundingClientRect(),q=gl.domElement,k=q.width/innerWidth,f=t.gera33?janela33(r):r,lado=Math.min(f.w,f.h)*k,c=document.createElement('canvas');c.width=c.height=150
 c.getContext('2d').drawImage(q,(f.x+f.w/2)*k-lado/2,(f.y+f.h/2)*k-lado/2,lado,lado,0,0,150,150);const u=c.toDataURL('image/jpeg',.8)
 ;[t.view,t.span,t.yaw,t.pitch]=keep;t.target.copy(keep[4]);draw11();return u
}
const janela33=r=>({x:r.left,y:r.top,w:r.width,h:r.height})

/* ---------- Entrar no gerador ---------- */
function gerador33(){
 if(!s.own||!ready())return repair()
 const p=pref33(),max=Math.max(30000,caixa33()),teto=p.teto33??caixa33(),n=(s.ch.modelos33||[]).length
 let valor=studio?.gera33?.pedido?.teto??caixa33(),estilo=p.estilo,ajusta=p.ajusta;const quer=new Set(p.quer)
 sheet15('v15-gera','Gerar uma igreja','<p class=lead15>Marque o que a igreja pode ter e quanto quer gastar. O jogo monta três modelos para você escolher.</p>'+
 '<div class=valor33><label for=teto33><b>Quanto gastar</b><small>'+(livre13()?'Modo livre, sem débito':'Você tem '+cash(s.funds))+'</small></label><input id=teto33 type=number inputmode=numeric min=0 max=99999 step=50 value="'+valor+'"><input id=faixa33 type=range aria-label="Quanto gastar" min=0 max='+max+' step=50 value="'+valor+'"><p id=aviso33></p></div>'+
 '<h3>Estilo</h3><div class=estilos33>'+[['','Surpresa','sparkles'],...Object.entries(estilos33).map(([k,e])=>[k,e[0],e[1]])].map(([k,nome,ic])=>'<button type=button data-e33="'+k+'">'+icon(ic)+nome+'</button>').join('')+'</div>'+
 Object.entries(grupos33).map(([g,nome])=>'<h3>'+nome+'</h3><div class=itens33>'+Object.entries(lista33).filter(([,v])=>v[2]===g).map(([k,[nm,ic,,tx]])=>'<button type=button role=checkbox data-i33="'+k+'">'+icon(ic)+'<span><b>'+nm+'</b><small>'+tx+'</small></span><i></i></button>').join('')+'</div>').join('')+
 '<button type=button role=switch id=ajusta33 class=liga33><span><b>Ajustar para caber no valor</b><small>O jogo pode retirar itens caros e acrescentar os que combinam.</small></span><i></i></button>'+
 btn(icon('wand-sparkles')+'Gerar igrejas',()=>{
 const teto=clamp(Math.round(+$('#teto33').value||0),0,99999),q={quer:[...quer],estilo,ajusta};s.ch.pref33=q;if(studio)studio.base.ch.pref33=q
 comeca33({...q,teto})
 },'gold')+(n?btn(icon('bookmark')+'Modelos guardados ('+n+')',modelos33,''):''))
 const pinta=()=>{
 for(const b of D.querySelectorAll('[data-i33]')){const on=quer.has(b.dataset.i33);b.classList.toggle('on',on);b.setAttribute('aria-checked',on)}
 for(const b of D.querySelectorAll('[data-e33]'))b.classList.toggle('on',b.dataset.e33===estilo)
 $('#ajusta33').classList.toggle('on',ajusta);$('#ajusta33').setAttribute('aria-checked',ajusta)
 $('#aviso33').textContent=!livre13()&&valor>s.funds?'É mais do que você tem. Dá para guardar o modelo e construir depois.':''
 }
 const muda=v=>{valor=clamp(+v||0,0,99999);pinta()}
 $('#teto33').oninput=e=>{muda(e.target.value);$('#faixa33').value=valor};$('#faixa33').oninput=e=>{muda(e.target.value);$('#teto33').value=valor}
 for(const b of D.querySelectorAll('[data-i33]'))b.onclick=()=>{
 const k=b.dataset.i33;quer.has(k)?quer.delete(k):quer.add(k)
 // Estas escolhas não cabem juntas.
 for(const [a,c] of [['torre','torres2'],['ala','cap'],['ala','colunas']])if(quer.has(k)&&(k===a||k===c))quer.delete(k===a?c:a)
 sound15('tick');pinta()
 }
 for(const b of D.querySelectorAll('[data-e33]'))b.onclick=()=>{estilo=b.dataset.e33;sound15('tick');pinta()}
 $('#ajusta33').onclick=()=>{ajusta=!ajusta;sound15('tick');pinta()}
 pinta()
}
function abre33(){
 if(studio&&studio.mode!=='structure')leave11()
 if(studio?.soAltar)leave11()
 if(!studio){reformaOk27=true;try{open11('roof')}finally{reformaOk27=false}}
 const t=studio;if(!t)return false
 if(!t.gera33){
 // A partida como estava, para calcular o que já foi pago.
 if(!t.original12)init12();t.plan=false;t.tab='roof'
 const b=t.base;t.gera33={origem:clone11({items:b.items,stock:b.stock||{},inventory:b.inventory||{},serial:s.serial}),terras:t.cart.filter(c=>c.length<3),i:0,modelos:[],hist:[],volta:[]}
 }
 return true
}
function comeca33(p){
 D.close();if(!abre33())return
 note('Montando os modelos…');setTimeout(()=>{if(!studio)return;gera33(p,Math.floor(Math.random()*1e6));sound15('good');const M=studio.gera33.M;note(M.pouco?'Este valor não paga nem a menor capela. Guarde o modelo para depois.':'Pronto. Veja os '+studio.gera33.modelos.length+' modelos.')},40)
}

/* ---------- Painel do resultado ---------- */
const nomes33={altar:'Altar',pres:'Presbitério',nave:'Nave',ala:'Ala',braco:'Transepto',cap:'Capela lateral',sac:'Sacristia',entrada:'Vestíbulo'}
const papel33=(M,id)=>Object.keys(M.ids).find(k=>M.ids[k]===id)||''
const nomePapel33=p=>{const k=p.replace(/-?1.*$/,'');return (nomes33[k]||p)+(/-1/.test(p)?' esquerda':/[a-z]1/.test(p)?' direita':'')+(/\.(\d)/.test(p)&&+RegExp.$1?' '+(+RegExp.$1+1):'')}
const porque33={valor:'Passou do valor',nivel:'Pede uma igreja maior',lugar:'Não coube na planta',lote:'Não coube no terreno'}
function painel33(){
 const t=studio,g=t.gera33,M=g.M,n=g.modelos.length,falta=M.total-(livre13()?Infinity:s.funds),acima=M.total>g.pedido.teto
 const linha=([k,[nome,ic]])=>{const on=tem33(M,k),obs=on?M.postos?.includes(k)?'Acrescentado pelo gerador':'':M.fora?.[k]?porque33[M.fora[k]]:'';return b11(icon(ic)+'<span><b>'+nome+'</b>'+(obs?'<small>'+obs+'</small>':'')+'</span><i></i>','troca33',k,'','liga33'+(on?' on':''))}
 const vaos=passa28().filter(p=>papel33(M,p.a.id)&&papel33(M,p.p.id))
 return (n>1?'<div class=qual33>'+b11(icon('chevron-left'),'modelo33',-1,'','ib',false,'Modelo anterior')+'<b>Modelo '+(g.i+1)+' de '+n+'</b>'+b11(icon('chevron-right'),'modelo33',1,'','ib',false,'Próximo modelo')+'</div>':'')+
 '<h2>'+(M.nome?limpo33(M.nome):estilos33[M.estilo][0])+'</h2><p>'+area12()+' m² · '+M.lugares+' lugares · '+levels[s.stage]+'</p>'+
 '<div class="conta33'+(acima||falta>0?' alto33':'')+'"><span>Custa <b>'+cash(M.total)+'</b></span><span>'+(falta>0?'Faltam '+cash(falta):'Valor pedido '+cash(g.pedido.teto))+'</span><i style="--p:'+Math.min(100,M.total/Math.max(1,g.pedido.teto)*100)+'%"></i></div>'+
 '<div class=prs11>'+b11(icon('shuffle')+'Gerar outros','outros33')+b11(icon('list-checks')+'Mudar a lista','lista33')+'</div>'+
 (falta>0||acima?b11(icon('scissors')+'Tirar itens até caber','corta33','','','full11'):'')+
 '<h3>O que ela tem</h3><p>Toque para pôr ou retirar.</p><div class=ligas33>'+Object.entries(lista33).map(linha).join('')+'</div>'+
 '<div class=opt11><strong>Tamanho</strong><div>'+b11('− Largura','mede33','w',-1)+b11('+ Largura','mede33','w',1)+b11('− Comprimento','mede33','nd',-1)+b11('+ Comprimento','mede33','nd',1)+'</div></div>'+
 (vaos.length?'<h3>Paredes por dentro</h3><p>Escolha “Sem parede” para juntar as duas salas.</p><div class=vaos33>'+vaos.map(p=>'<label><span>'+nomePapel33(papel33(M,p.p.id))+' e '+nomePapel33(papel33(M,p.a.id)).toLowerCase()+'</span><select data-v33="'+[papel33(M,p.a.id),papel33(M,p.p.id)].sort().join('|')+'">'+Object.entries(formas28).filter(([f])=>f!=='arcada'||p.len>=2.6).map(([f,[nome]])=>'<option value='+f+(f===p.form?' selected':'')+'>'+nome+'</option>').join('')+'</select></label>').join('')+'</div>':'')+
 b11(icon('bookmark')+'Guardar este modelo','guarda33','','','full11')+b11(icon('blocks')+'Ajustar peça por peça','solta33','','','full11')
}
const limpo33=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c])
const ui33a=ui11;ui11=function(){
 const t=studio,meu=t?.gera33?.M&&!t.place&&!t.plan&&t.mode==='structure'
 t?.doc.classList.toggle('gera33',!!meu);if(!meu)return ui33a.apply(this,arguments)
 const lado=$('#side11'),rola=lado?.scrollTop||0;ui33a.apply(this,arguments)
 const g=t.gera33,M=g.M,p=$('#side11');p.innerHTML=painel33();p.scrollTop=g.topo?0:rola;g.topo=false
 $('#rail11').innerHTML=''
 $('#bar11 .brand11').innerHTML=icon('wand-sparkles')+'<div><small>Santa Luzia</small><b>Gerador de igreja</b></div>';$('#bar11 .meta11').textContent='Nada é cobrado antes de colocar no lote'
 const b=$('#bar11 .barActions11').querySelectorAll('button');b[0].disabled=!g.hist.length;b[1].disabled=!g.volta.length
 $('#control11 .toggle11').innerHTML=b11('Por fora','view','out','',t.view==='out'?'sel11':'')+b11('Por dentro','view','in','',t.view!=='out'?'sel11':'')
 $('#bottom11 .hint11').className='hint11';$('#bottom11 .hint11').textContent='Arraste para girar. O dinheiro só sai quando a igreja estiver no lote.'
 const go=$('#bottom11 .go11');go.dataset.do='lote33';go.disabled=false;go.innerHTML='Colocar no lote'+icon('arrow-right')
 for(const e of p.querySelectorAll('[data-v33]'))e.onchange=()=>muda33(N=>{N.passa={...N.passa,[e.dataset.v33]:{f:e.value}}},()=>{const q=passa28();return q.some(a=>a.form==='fechada'&&!q.some(b=>b.a===a.a&&b.form!=='fechada'))?'Toda sala precisa de pelo menos uma entrada.':''})
 icons()
}
// Muda o modelo da tela. Se a planta não aceitar, tudo volta como estava.
function muda33(f,confere){
 const g=studio.gera33,A=g.M,N=clone11(A);f(N)
 N.pw=A.pw&&N.w>=9?N.w-2:0
 let e=erguer33(N)||confere?.();if(!e&&trancado33(N))e='Isso pede uma igreja maior.'
 if(e){aplica33(A);sound15('bad');note(e);return false}
 g.hist.push(A);g.volta=[];if(g.modelos.includes(A))g.modelos[g.modelos.indexOf(A)]=N;aplica33(N);sound15('place');return true
}
const desfaz33=undo11;undo11=function(redo){
 const g=studio?.gera33;if(!g?.M||studio.place||studio.plan)return desfaz33.apply(this,arguments)
 const de=redo?g.volta:g.hist,para=redo?g.hist:g.volta;if(!de.length)return
 const A=g.M,N=de.pop();para.push(A);const i=g.modelos.indexOf(A);if(i>=0)g.modelos[i]=N;aplica33(N)
}
const age33=action11;action11=function(cmd,k,v){
 const t=studio,g=t?.gera33;if(!g?.M)return age33.apply(this,arguments)
 switch(cmd){
 case 'troca33':{const on=!tem33(g.M,k);muda33(N=>{poe33(N,k,on);if(on)for(const [a,c] of [['ala','colunas']])if(k===c)N.ala=false;if(N.fora)delete N.fora[k];N.postos=(N.postos||[]).filter(x=>x!==k)});return}
 case 'mede33':return void muda33(N=>{N[k]=clamp(N[k]+ +v,k==='w'?7:7,k==='w'?18:30);N.bancos=Math.min(fileira33(N),+v>0?N.bancos+2:N.bancos)})
 case 'modelo33':{const n=g.modelos.length;g.i=(g.i+ +k+n)%n;g.hist=[];g.volta=[];g.topo=true;sound15('tick');aplica33(g.modelos[g.i],true);return}
 case 'outros33':g.topo=true;gera33(g.pedido,Math.floor(Math.random()*1e6));sound15('good');return
 case 'lista33':return gerador33()
 case 'corta33':return corta33()
 case 'guarda33':return guarda33()
 case 'solta33':t.gera33=null;t.tab='nave';init12();t.hist=t.hist.slice(-1);draw11(true);note('Agora você mexe nas peças uma por uma.');return
 case 'lote33':return lote33()
 case 'exit':if(!t.place)return sheet15('v15-small','Sair do gerador?',card('O modelo ainda não foi construído','Guarde o modelo para usar depois, ou saia sem guardar.')+btn(icon('bookmark')+'Guardar e sair',()=>{D.close();guarda33(()=>leave11())},'gold')+btn('Sair sem guardar',()=>{D.close();leave11()},'')+btn('Continuar aqui',()=>D.close(),''))
 }
 return age33.apply(this,arguments)
}
// Retira do modelo, começando pelo menos importante, até caber no dinheiro.
function corta33(){
 const g=studio.gera33,teto=Math.min(g.pedido.teto,livre13()?Infinity:s.funds),A=g.M;let N=clone11(A);const tirou=[],mede=()=>erguer33(N)?Infinity:preco33(N)
 const passos=['clima','elev','flores','colunas','cupula','portal','santos','entrada','viasacra','batismo','cap','coro','braco','ambao','torres2','ala','torre','vitrais','mesa','confessor','agua','sac','retabulo']
 let c=mede();for(const f of [...estilos33[N.estilo][2]].reverse())if(c>teto&&f[0]!=='glass'&&N.d[f[0]]){const v=clone11(N);delete N.d[f[0]];const q=mede();if(q<c)c=q;else N=v}
 for(const k of passos)if(c>teto&&tem33(N,k)){const v=clone11(N);poe33(N,k,false);const q=mede();if(q<c){c=q;tirou.push(k)}else N=v}
 while(c>teto&&(N.w>7||N.nd>8)){if(N.nd/N.w>1.3&&N.nd>8||N.w<=7)N.nd=Math.max(8,N.nd-1);else N.w-=1;N.pw=0;N.bancos=Math.min(N.bancos,fileira33(N));const q=mede();if(q===Infinity)break;c=q}
 while(c>teto&&N.bancos>2){N.bancos-=2;c=mede()}
 for(const k of tirou)(N.fora??={})[k]='valor'
 if(mede()===Infinity){aplica33(A);return note('Não consegui reduzir este modelo.')}
 g.hist.push(A);g.volta=[];if(g.modelos.includes(A))g.modelos[g.modelos.indexOf(A)]=N;aplica33(N,true)
 note(N.total>teto?'Mesmo no menor tamanho, faltam '+cash(N.total-teto)+'.':'Agora cabe no valor.')
}

/* ---------- Modelos guardados ---------- */
function grava33(f){
 const t=studio;f(s);if(!t)return save()
 f(t.base);const casa=s;s=t.base;studio=null;try{save()}finally{studio=t;s=casa}
}
function guarda33(depois){
 const M=clone11(studio.gera33.M),foto=foto33(),tudo=s.ch.modelos33||[],nome=M.nome||estilos33[M.estilo][0]+' '+(tudo.length+1)
 sheet15('v15-small','Guardar modelo','<label class=rel31>Nome<input id=nome33 maxlength=32 value="'+limpo33(nome)+'"></label>'+btn(icon('bookmark')+'Guardar',()=>{
 M.nome=$('#nome33').value.trim().slice(0,32)||nome;const q={M,foto,preco:M.total,area:area12(),teto:studio.gera33.pedido.teto,id:Date.now()}
 grava33(p=>{p.ch.modelos33=[q,...(p.ch.modelos33||[]).filter(x=>x.M.nome!==M.nome)].slice(0,8)});studio.gera33.M.nome=M.nome
 D.close();sound15('good');note('Modelo guardado. Ele fica em Construir, em Gerar uma igreja.');typeof depois==='function'?depois():ui11()
 },'gold')+btn('Cancelar',()=>D.close(),''))
}
function modelos33(){
 const l=s.ch.modelos33||[]
 sheet15('v15-gera','Modelos guardados',(l.length?'<p class=lead15>O preço é conferido de novo quando você abre o modelo.</p><div class=guardados33>'+l.map((q,i)=>'<div class=guardado33><img alt="" src="'+q.foto+'"><div><b>'+limpo33(q.M.nome)+'</b><small>'+q.area+' m² · '+cash(q.preco)+(livre13()||s.funds>=q.preco?'':' · faltam '+cash(q.preco-s.funds))+'</small><div>'+btn('Abrir',()=>{
 D.close();if(!abre33())return;const M=clone11(q.M);M.fora={};M.postos=[];Object.assign(studio.gera33,{pedido:{...pref33(),teto:Math.max(q.teto||0,q.preco)},modelos:[M],i:0,hist:[],volta:[],topo:true})
 const e=aplica33(M,true);if(e){note(e);leave11()}},'gold')+btn(icon('trash-2')+'Apagar',()=>sheet15('v15-small','Apagar este modelo?',card(limpo33(q.M.nome),'Não dá para recuperar depois.')+btn('Apagar',()=>{grava33(p=>{p.ch.modelos33=(p.ch.modelos33||[]).filter(x=>x.id!==q.id)});modelos33()},'gold')+btn('Voltar',modelos33,'')),'')+'</div></div></div>').join('')+'</div>':card('Nenhum modelo ainda','Gere uma igreja e toque em Guardar este modelo.'))+btn(icon('arrow-left')+'Voltar',gerador33,''))
}

/* ---------- Do modelo para o lote ---------- */
function lugarLivre33(){
 const a=church(),{x,z,r}=a;if(!measured11(()=>issue11(a)))return true
 for(let j=0;j<4;j++){a.r=(r+j)%4;for(const i of [0,...s.land]){const [l,R,u,v]=lots[i];if(search11(a,(l+R)/2,(u+v)/2,1,13))return true}}
 Object.assign(a,{x,z,r});return false
}
// O lugar que atrapalha menos peças do jardim.
function menosPecas33(){
 const a=church(),velho={x:a.x,z:a.z,r:a.r},todos=s.items,fora=todos.filter(b=>b.id&&!inside(b)&&!['via','pedras'].includes(b.type));let bom=null
 s.items=todos.filter(b=>!fora.includes(b)||b.type==='trilha')
 try{for(let j=0;j<4;j++){a.r=(velho.r+j)%4;for(const i of [0,...s.land]){const [l,R,u,v]=lots[i];for(let x=l+2;x<=R-2;x+=2)for(let z=u+2;z<=v-2;z+=2){
 a.x=x;a.z=z;if(measured11(()=>issue11(a)))continue
 const c=rectangles11(a),q=fora.filter(b=>b.type!=='trilha'&&rectangles11(b).some(m=>c.some(n=>crossRect11(m,n))));if(!bom||q.length<bom.q.length)bom={x,z,r:a.r,q}
 }}}}finally{s.items=todos;Object.assign(a,velho)}
 return bom
}
function lote33(){
 const t=studio,g=t.gera33,M=g.M,c=total11()
 if(!canPay(c))return sheet15('v15-small','Faltam '+cash(c-s.funds),card('Esta igreja custa '+cash(c),'Você tem '+cash(s.funds)+'. Pode guardar o modelo e construir quando juntar o valor, ou tirar itens até caber.')+btn(icon('bookmark')+'Guardar o modelo',()=>guarda33(),'gold')+btn(icon('scissors')+'Tirar itens até caber',()=>{D.close();corta33()},'')+btn('Voltar',()=>D.close(),''))
 const vai=()=>{D.close();const {x,z,r}=church();g.lugar={x,z,r};Object.assign(t,{place:true,view:'out',sel:0,plan:false,grid:true});draw11(true);$('#side11').scrollTop=0;note('Toque no terreno para mudar o lugar. Confirme para pagar e construir.')}
 if(lugarLivre33())return vai()
 const p=menosPecas33(),nomes=p?.q.map(b=>defs[b.type][0]),livres=livre13()?[1,2,3].filter(i=>!s.land.includes(i)):[]
 sound15('bad');sheet15('v15-small','Não coube no terreno',card(p?'Há '+p.q.length+(p.q.length===1?' peça':' peças')+' no caminho':'A igreja é maior que o lote',p?nomes.slice(0,5).join(', ')+(nomes.length>5?' e mais '+(nomes.length-5):'')+'.':'Compre um terreno vizinho ou escolha um modelo menor.')+
 (p?btn(icon('package')+'Pôr essas peças em Guardados',()=>{for(const b of p.q)guardaPeca33(b);s.items=s.items.filter(b=>!p.q.includes(b));const o=g.origem;o.items=clone11(s.items.filter(b=>!inside(b))).concat(o.items.filter(b=>inside(b)));for(const b of p.q){(o.inventory[b.type]??=[]).push({lv:b.lv||0,style:b.style||0,picture:b.picture});o.stock[b.type]=(o.stock[b.type]||0)+1}Object.assign(church(),{x:p.x,z:p.z,r:p.r});vai()},'gold'):'')+
 livres.map(i=>btn(icon('map')+'Incluir '+lots[i][4]+' • '+cash(discount14(lots[i][5])),()=>{D.close();s.land.push(i);g.terras.push([lots[i][4],lots[i][5]]);t.cart.push([lots[i][4],lots[i][5]]);M.total=total11();if(!canPay(total11())){note('Com o terreno, faltam '+cash(total11()-s.funds)+'.');return ui11()}lote33()},'')).join('')+
 btn(icon('bookmark')+'Guardar o modelo e ajustar o lote',()=>guarda33(()=>{leave11();open11('out','objects')}),p?'':'gold')+btn('Voltar ao modelo',()=>D.close(),''))
}
const lugar33=location11;location11=function(){
 let h=lugar33.apply(this,arguments);if(gerando33()){const c=total11();h=h.replace('<small>Etapa 2 de 2</small><h2>Implantação</h2>','<small>Etapa 2 de 2</small><h2>Colocar no lote</h2><p><b>'+cash(c)+'</b> '+(livre13()?'no modo livre, sem débito.':'saem do caixa quando você confirmar.')+'</p>').replace('<div class=opt11><strong>Pedido',b11(icon('bookmark')+'Guardar o modelo e ajustar o lote','guarda33','','','full11')+'<div class=opt11><strong>Pedido')}
 return h
}
const compra33=buy11;buy11=function(ok){
 const t=studio,g=t?.gera33,punha=t?.place,c=g&&total11();compra33.apply(this,arguments)
 // Depois de pagar, sai do gerador e mostra a igreja no terreno.
 if(g?.M&&punha&&studio===t&&!t.place&&!t.hist.length){delete t.gera33;t.view='out';leave11(true);igreja33(c)}
}
function igreja33(c){modal('A igreja está em obras',card(levels[s.stage],livre13()?'Modo livre, sem débito. Orçamento de '+cash(c)+'.':'Foram pagos '+cash(c)+'. Saldo de '+cash(s.funds)+'.')+btn('Mobiliar por dentro',()=>open11('in','objects'),'gold')+btn('Arrumar o terreno',()=>open11('out','objects'))+btn('Voltar ao mapa',()=>D.close(),''))}
// Na vista de dentro, os móveis do modelo também aparecem.
const desenha33=draw11;draw11=function(){
 desenha33.apply(this,arguments);const t=studio;if(!t?.gera33?.M||!room||t.plan||t.view==='altar')return
 for(const a of s.items)if(inside(a)){start();furniture(a.type,a);bake(a.x,a.z,a.r,a).position.y=lift11(a)}
 gl.shadowMap.needsUpdate=true;render11()
}
// Entradas no jogo: menu Construir, reforma da casinha e editor.
const escolhe33=choices11;choices11=function(){let h=escolhe33.apply(this,arguments);if(studio?.tab==='roof'&&!studio.soAltar)h=b11(icon('wand-sparkles')+'Gerar uma igreja pronta','gerar33','','','full11')+h;return h}
const quadro33=boardUI12;boardUI12=function(){quadro33.apply(this,arguments);$('#side11 h2')?.insertAdjacentHTML('afterend',b11(icon('wand-sparkles')+'Gerar uma igreja pronta','gerar33','','','full11'));icons()}
const age33b=action11;action11=function(cmd){return cmd==='gerar33'?gerador33():age33b.apply(this,arguments)}
