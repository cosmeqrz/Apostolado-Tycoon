// Ateliê de imagens, lojinha e loja pela internet. Tudo fica bloqueado no começo, quando a igreja ainda precisa de atenção.
const libera25={atelie:[10,2],internet:[12,2],loja:[12,2],livros:[14,2],casa:[16,3]}
const tem25=t=>s.items.filter(a=>a.type===t)
// Vazio quando está liberado. Quem já tinha a marcenaria fica com o ateliê aberto.
function falta25(k){
 if(livre13()||k==='atelie'&&tem25('oficina').length||k==='loja'&&tem25('lojinha').length)return ''
 if(k==='atelie')return h43().teresa?'':'Uma artesã vai procurar o padre'
 const [l,g]=libera25[k];return !unlocked(l)?'Nível '+l+' do padre':s.stage<g?'Igreja no nível '+(g+1):''
}
const trava25=k=>k==='oficina'?falta25('atelie'):k==='lojinha'?falta25('loja'):''
const segundo25=k=>['oficina','lojinha'].includes(k)&&s.items.some(a=>a.type===k)&&!(s.stock[k]>0)?(k==='oficina'?'Você já tem um ateliê. Evolua o que já existe.':'Você já tem uma lojinha. Evolua a que já existe.'):''
const nivelDe25=t=>Math.max(-1,...tem25(t).map(nivel22))

const insumo25={gesso:['Gesso',4],madeira:['Madeira',6],tinta:['Tintas',5],ouro:['Folha de ouro',12]}
// nome, insumos, segundos de trabalho, preço, nível do ateliê, bloqueio extra
const peca25={
 maria:['Nossa Senhora da Conceição',{gesso:2,tinta:2},85,52,0],
 jose:['São José',{gesso:2,tinta:1},75,46,0],
 antonio:['Santo Antônio',{gesso:2,tinta:1,madeira:1},95,60,0],
 fatima:['Nossa Senhora de Fátima',{gesso:3,tinta:2},125,86,1],
 teresinha:['Santa Teresinha',{gesso:3,tinta:3},135,95,1],
 coracao:['Sagrado Coração',{gesso:3,tinta:2,ouro:1},160,126,1],
 anjo:['Anjo de joelhos',{gesso:3,tinta:2,ouro:1},150,120,2],
 miguel:['São Miguel Arcanjo',{gesso:4,tinta:3,ouro:2},210,198,2],
 terco:['Terço de madeira',{madeira:1},45,17,0,'casa'],
 crucifixo:['Crucifixo de parede',{madeira:2,tinta:1},70,42,1,'casa']}
const livro25={
 catecismo:['Catecismo de São Pio X',14,0x8a2f33],imitacao:['Imitação de Cristo',12,0x2f4a6d],filoteia:['Filoteia',15,0x6b4a7a],alma:['História de uma Alma',17,0xb98a3a],
 devocao:['Tratado da Verdadeira Devoção',18,0x3b679c],missal:['Missal Quotidiano',46,0x2c2a2a],combate:['Combate Espiritual',13,0x4a5b35],morte:['Preparação para a Morte',16,0x6e3d22]}
const caseiro25={doce:['Doce de laranja',9,'pomar'],conserva:['Conserva da horta',8,'horta']}
const nomeDe25=k=>(peca25[k]||livro25[k]||caseiro25[k])[0]
// Quem pode ser contratado. Cada um tira uma tarefa das mãos do jogador.
const gente25=[
 ['artes1','Teresa Monteiro','Escultora','Cuida da primeira bancada sozinha.',16,'atelie',0],
 ['artes2','Rosa Amaral','Pintora','Cuida da segunda bancada sozinha.',18,'atelie',1],
 ['artes3','Bento Lopes','Dourador','Cuida da terceira bancada sozinho.',20,'atelie',2],
 ['compra','Lúcia Reis','Compras','Repõe os insumos quando estão acabando.',9,'atelie',0],
 ['balcao','Helena Dias','Balcão da lojinha','A lojinha vende bem mais rápido.',11,'loja',0],
 ['envio','Caio Nunes','Envios','Despacha os pedidos da internet.',10,'internet',0]]

function at25(){
 const a=s.atelie??={};a.mat??={gesso:0,madeira:0,tinta:0,ouro:0};a.banca??=[];a.est??={};a.liv??={};a.cas??={};a.gente??={};a.ped??=[];a.vendas??=[];a.t??={loja:40,net:60,porta:90};a.feitas??=0;a.total??=0
 return a
}
const vagas25=()=>nivelDe25('oficina')+1,cabe25=()=>[8,16,28][Math.max(0,nivelDe25('oficina'))],guardadas25=()=>Object.values(at25().est).reduce((n,l)=>n+l.length,0)
const preco25=(k,q=0)=>Math.round(peca25[k]?peca25[k][3]*(1+.12*q)*(at25().mel?.vitrine?1.12:1):(livro25[k]||caseiro25[k])[1])
const podeFazer25=k=>nivelDe25('oficina')>=peca25[k][4]&&(!peca25[k][5]||!falta25(peca25[k][5]))
const trabalha25=k=>k==='artes1'&&teresa43()||!!at25().gente[k]&&!at25().gente[k].folga
const costume25=i=>[...['coracao','teresinha','fatima'].slice(0,i?3:0),'maria'].filter(podeFazer25)[Math.max(0,i-1)]||'maria'
const temMat25=k=>Object.entries(peca25[k][1]).every(([m,n])=>at25().mat[m]>=n)
const lojaAberta25=()=>nivelDe25('lojinha')>=0,netAberta25=()=>!!at25().net&&!falta25('internet')
function pertoIgreja25(a){const c=church();return a&&Math.hypot(a.x-c.x,a.z-c.z)<22}

function comeca25(i,k,auto){
 const a=at25();if(a.banca[i]?.k)return false
 if(!podeFazer25(k))return false
 if(!temMat25(k)){if(!auto)note('Faltam insumos para esta imagem.');return false}
 for(const [m,n] of Object.entries(peca25[k][1]))a.mat[m]-=n
 const t=Math.round(peca25[k][2]*(a.mel?.estufa?.82:1));a.banca[i]={k,t,f:t,q:0,cap:0,ult:k};return true
}
function compra25(m,n=5,auto){
 const c=discount14(insumo25[m][1]*n);if(!canPay(c)){if(!auto)note('Faltam '+cash(c-s.funds)+'.');return false}
 spend(c);at25().mat[m]+=n;return true
}
function tira25(k){const a=at25(),l=a.est[k];if(l?.length){const q=l.shift();if(!l.length)delete a.est[k];return preco25(k,q)}for(const c of [a.liv,a.cas])if(c[k]>0){if(!--c[k])delete c[k];return preco25(k)}return 0}
function sorteia25(so){const a=at25(),l=[];for(const k in a.est)for(let i=0;i<Math.min(3,a.est[k].length);i++)l.push(k);if(!so){for(const k in a.liv)l.push(k,k);for(const k in a.cas)l.push(k,k)}return l.length?l[Math.floor(Math.random()*l.length)]:null}
function recebe25(k,v,onde){const a=at25();if(peca25[k]&&teresa43())v=Math.max(1,Math.round(v*(1-teresa43().pct/100)));s.funds+=v;a.total+=v;a.vendas.unshift({k,v,onde,d:s.day});a.vendas.length=Math.min(a.vendas.length,8);muda25=true;if(onde==='loja')cliente25(v);else moeda25(onde==='net'?null:tem25('oficina')[0],v)}
let muda25=false,recado25=''
// Um passo do relógio, em segundos. Também serve para o adiantamento de quando o dia passa.
function passo25(dt){
 const a=at25(),n=vagas25()
 for(let i=0;i<n;i++){
 const b=a.banca[i]??={},auto=trabalha25('artes'+(i+1))
 if(b.k){
 b.f=Math.max(0,b.f-dt);if(b.f>0)continue
 if(guardadas25()>=cabe25()){b.cheio=1;continue}
 (a.est[b.k]??=[]).push(b.q||0);a.feitas++;recado25=nomeDe25(b.k)+(/^(Nossa|Santa)/.test(nomeDe25(b.k))?' ficou pronta.':' ficou pronto.');a.banca[i]={ult:b.k};muda25=true
 }else if(auto){
 const k=b.ult&&podeFazer25(b.ult)?b.ult:costume25(i)
 if(k&&comeca25(i,k,true))muda25=true
 }
 }
 if(n>0&&trabalha25('compra')){a.t.compra=(a.t.compra||0)-dt;if(a.t.compra<=0){a.t.compra=12;const usa=new Set(Array.from({length:n},(_,i)=>Object.keys(peca25[a.banca[i]?.ult||costume25(i)][1])).flat());for(const m of usa)if(a.mat[m]<4&&(livre13()||s.funds>140)&&compra25(m,5,true))muda25=true}}
 // Vendas: na lojinha, pela internet e, sem nenhuma das duas, por encomenda dos fiéis.
 const dom=s.day%7===0?.65:1
 if(lojaAberta25()){a.t.loja-=dt;if(a.t.loja<=0){const l=nivelDe25('lojinha'),k=sorteia25();a.t.loja=[92,74,58][l]*(trabalha25('balcao')?.8:1.15)*(pertoIgreja25(tem25('lojinha')[0])?.8:1)*dom*(.7+Math.random()*.6);if(k)recebe25(k,tira25(k),'loja')}}
 else if(guardadas25()){a.t.porta-=dt;if(a.t.porta<=0){a.t.porta=135*(a.mel?.catalogo?.65:1)*dom*(.7+Math.random()*.6);const k=sorteia25(true);if(k)recebe25(k,tira25(k),'porta')}}
 if(netAberta25()){
 a.t.net-=dt;if(a.t.net<=0){a.t.net=125/(1+Math.min(1,(s.ch.media?.followers||0)/300))*(.7+Math.random()*.6);if(a.ped.length<4){const k=sorteia25();if(k){a.ped.push({k,v:tira25(k),i:Math.floor(Math.random()*100)});muda25=true}}}
 if(a.ped.length&&trabalha25('envio')){a.t.envio=(a.t.envio||8)-dt;if(a.t.envio<=0){a.t.envio=8;despacha25(0)}}
 }
}
function despacha25(i){const a=at25(),[p]=a.ped.splice(i,1);if(p)recebe25(p.k,Math.round(p.v*.9),'net')}
// Fim do dia: salários, doces da casa e um pouco do trabalho da noite. Devolve o que saiu do caixa.
function dia25(){
 if(!s.atelie)return 0
 const a=at25();let gasto=0,antes=s.funds
 for(const [k,,,,c] of gente25){const g=a.gente[k];if(!g||k==='artes1'&&teresa43())continue;if(livre13()){g.folga=0;continue}if(s.funds>=c){s.funds-=c;gasto+=c;g.folga=0}else g.folga=1}
 if(!falta25('casa')&&lojaAberta25())for(const k in caseiro25){const n=tem25(caseiro25[k][2]).reduce((n,b)=>n+1+nivel22(b),0);if(n)a.cas[k]=Math.min(12,(a.cas[k]||0)+Math.min(4,n))}
 antes=s.funds;if(vagas25()>0||lojaAberta25())for(let i=0;i<18;i++)passo25(5)
 recado25='';return s.funds-antes-gasto
}

let bate25=performance.now(),guarda25=0
setInterval(()=>{
 const agora=performance.now(),dt=Math.min(2,(agora-bate25)/1000);bate25=agora
 if(document.hidden||studio||yard()||!s.own)return
 avisa25()
 if(!s.atelie&&!tem25('oficina').length&&!tem25('lojinha').length)return
 if(vagas25()<1&&!lojaAberta25()&&!at25().ped.length)return
 passo25(dt);const minha=D.open&&D.dataset.sheet?.startsWith('v15-atelie')
 if(minha&&!D.querySelector('.jogo25')){if(muda25){muda25=false;redesenha25()}else anda25()}
 else if(muda25&&!D.open&&!cinema&&!workshopActive&&!edit){muda25=false;if(recado25&&!room)note(recado25);hud();save()}
 recado25='';if(agora>guarda25){guarda25=agora+7000;save()}
},1000)
// Aviso único quando cada novidade abre.
function avisa25(){
 if(livre13()||D.open||cinema||workshopActive||!s.own||!ready())return
 const v=s.novas25??={};for(const [k,n] of [['atelie','O ateliê de imagens já pode ser construído.'],['loja','A lojinha já pode ser construída, perto da igreja.'],['internet','O ateliê já pode abrir uma loja na internet.'],['livros','A lojinha já pode vender livros.'],['casa','Terços, crucifixos e doces da casa liberados.']])
 if(!v[k]&&!falta25(k)&&(['atelie','loja'].includes(k)||tem25(k==='internet'?'oficina':'lojinha').length)){v[k]=1;note(n);sound15('level');save();return}
}

/* ---------- Fotografias das peças, tiradas do próprio modelo ---------- */
const fotos25=new Map()
function contas25(x,y,z,R,n=22,c=0x8a5b37){
 const fio=R*.052
 for(let i=0;i<n;i++){
 const a=i*Math.PI*2/n,b=(i+1)*Math.PI*2/n
 beam(x+R*Math.sin(a),y+R*1.25*Math.cos(a),z,x+R*Math.sin(b),y+R*1.25*Math.cos(b),z,fio,0x75552d)
 O(x+R*Math.sin(a),y+R*1.25*Math.cos(a),z,R*.2,R*.2,R*.2,i%6?c:0x5b3320)}
 B(x,y-1.83*R,z,fio,1.2*R,fio,0x75552d)
 for(let i=1;i<5;i++)O(x,y-R*1.25-i*R*.24,z,R*.18,R*.18,R*.18,c);B(x,y-R*2.75,z,R*.13,R*.8,R*.1,0x5b3320);B(x,y-R*2.6,z,R*.5,R*.13,R*.1,0x5b3320)}
function modelo25(k,cru){
 if(k==='terco')return contas25(0,1.3,0,.55)
 if(k==='crucifixo'){B(0,1,0,.2,2,.12,cru?0xcaa06a:0x5b3320,true);B(0,1.4,0,1.2,.2,.12,cru?0xcaa06a:0x5b3320,true);const c=cru?0xe8d9b8:0xead0a8;B(0,1.05,.1,.16,.62,.1,c);beam(-.5,1.46,.1,0,1.3,.1,.05,c);beam(.5,1.46,.1,0,1.3,.1,.05,c);O(0,1.5,.12,.17,.2,.16,cru?c:0x6e4a30);B(0,1.86,.08,.26,.12,.03,0xf3ead6);return}
 if(k==='doce'||k==='conserva'){for(const [x,z] of [[-.34,.1],[.34,.05],[0,-.4]]){C(x,.4,z,.56,.8,.56,k==='doce'?0xe08a2c:0x7f9a45,true);C(x,.86,z,.6,.14,.6,0xf4ecd8,true);B(x,.42,z+.28,.34,.3,.02,0xfffaf0)}return}
 if(livro25[k]){const c=livro25[k][2];B(0,.85,0,1.15,1.7,.3,c,true);B(.03,.85,0,1.13,1.6,.24,0xf3ead6);B(0,.85,.155,1.15,1.7,.02,c);B(-.5,.85,.17,.06,1.7,.02,0xe2b654);B(.05,1.05,.17,.07,.62,.02,0xe2b654);B(.05,1.17,.17,.36,.07,.02,0xe2b654);return}
 C(0,.05,0,.86,.1,.86,cru?0xe9e0cc:0x7a4e2e,true);C(0,.12,0,.74,.05,.74,cru?0xf3ecdc:0xe2b654,true);imagem19(k,0,.14,0,1,cru?1:0)
}
function foto25(k,cru=false){
 const id=k+(cru?'c':'');if(fotos25.has(id))return fotos25.get(id)
 const guarda={root,seed,objs,need:gl.shadowMap.needsUpdate,clear:gl.getClearColor(new T.Color()).getHex(),a:gl.getClearAlpha()};let url=''
 if(!mini15)thumb11('jardim');root=new T.Group();mini15.add(root);objs=[]
 try{
 start();modelo25(k,cru);bake();root.updateMatrixWorld(true)
 const box=new T.Box3(),m=new T.Matrix4(),b=new T.Box3();root.traverse(o=>{if(!o.isInstancedMesh)return;o.geometry.computeBoundingBox();for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);box.union(b.copy(o.geometry.boundingBox).applyMatrix4(m))}})
 // A versão em gesso usa o mesmo enquadramento da pintada, para uma cobrir a outra.
 const mid=box.getCenter(new V()),size=box.getSize(new V()),r=Math.max(size.y,size.x)*.56,low=Math.min(innerWidth,innerHeight),vw=r*innerWidth/low,vh=r*innerHeight/low,view=new T.OrthographicCamera(-vw,vw,vh,-vh,.1,200)
 view.position.copy(mid).add(new V(-7,5,30));view.lookAt(mid);view.updateMatrixWorld();gl.setClearColor(0xf3ead6);gl.render(mini15,view)
 const c=document.createElement('canvas');c.width=c.height=230;const W=gl.domElement.width,H=gl.domElement.height,q=Math.min(W,H);c.getContext('2d').drawImage(gl.domElement,(W-q)/2,(H-q)/2,q,q,0,0,230,230);url=c.toDataURL('image/jpeg',.88)
 }catch(e){console.warn('Foto',k,e)}
 discard(root);root=guarda.root;seed=guarda.seed;objs=guarda.objs;gl.setClearColor(guarda.clear,guarda.a);gl.shadowMap.needsUpdate=guarda.need;dirty=true
 fotos25.set(id,url);return url
}
const img25=(k,cls='')=>'<img class="im25 '+cls+'" alt="" src="'+foto25(k)+'">'
const pinta25=(k,p)=>'<span class=pinta25 style="--p:'+Math.round(p*100)+'%"><img alt="" src="'+foto25(k,true)+'"><img alt="" src="'+foto25(k)+'"></span>'

/* ---------- Janela do ateliê e das lojas ---------- */
let aba25='atelie',escolhe25=-1
function abre25(aba='atelie'){aba25=aba;escolhe25=-1;redesenha25()}
const estrelas25=q=>q?'<em class=est25>'+icon('sparkles')+q+'</em>':''
const tempo25=t=>t>=60?Math.floor(t/60)+' min '+String(Math.round(t%60)).padStart(2,'0')+' s':Math.ceil(t)+' s'
const custa25=k=>Object.entries(peca25[k][1]).map(([m,n])=>'<u class="'+(at25().mat[m]<n?'falta':'')+'">'+n+' '+(m==='ouro'?n>1?'folhas de ouro':'folha de ouro':m==='tinta'?n>1?'tintas':'tinta':m)+'</u>').join(' ')
// O que falta para liberar cada parte, item por item.
function requis25(k){
 if(k==='atelie')return '<ul class=requis25>'+[['Quite a chácara',!!s.own&&!story14().debt],['Padre no nível 5',level()>=5],['Converse com a artesã que vai escrever para a capela',!!h43().teresa]].map(([t,ok])=>'<li class="'+(ok?'ok':'')+'">'+icon(ok?'check':'x')+t+'</li>').join('')+'</ul>'
 const [l,g]=libera25[k],n=livre13()?99:level(),r=[['Padre no nível '+l+(n<l?' (está no '+n+')':''),n>=l],['Igreja: '+levels[g]+(s.stage<g&&!livre13()?' (hoje: '+levels[s.stage]+')':''),livre13()||s.stage>=g]]
 if(k==='atelie')r.push([cash(defs.oficina[3])+' para a construção',canPay(defs.oficina[3])])
 if(k==='loja')r.push([cash(defs.lojinha[3])+' para a construção',canPay(defs.lojinha[3])])
 if(k==='internet')r.push(['Ateliê de imagens pronto',nivelDe25('oficina')>=0],[cash(180)+' para abrir',canPay(180)])
 if(k==='livros')r.push(['Lojinha ou loja na internet aberta',nivelDe25('lojinha')>=0||!!at25().net])
 return '<ul class=requis25>'+r.map(([t,ok])=>'<li class="'+(ok?'ok':'')+'">'+icon(ok?'check':'x')+t+'</li>').join('')+'</ul>'
}
const cadeado25=(k,t)=>'<div class=empty15>'+icon('lock')+'<p>'+t+'</p>'+requis25(k)+'</div>'
// O caminho da peça, do insumo até a venda, e o que fazer agora.
function fluxo25(){
 const a=at25(),n=vagas25(),of=tem25('oficina')[0],lj=lojaAberta25(),mat=Object.values(a.mat).reduce((x,y)=>x+y,0),liv=Object.values(a.liv).reduce((x,y)=>x+y,0)+Object.values(a.cas).reduce((x,y)=>x+y,0),g=guardadas25(),usa=[...Array(Math.max(0,n))].filter((_,i)=>a.banca[i]?.k).length,vai=(k,f)=>()=>{aba25=k;escolhe25=-1;f?.();redesenha25()}
 if(!of&&!tem25('lojinha').length)return ''
 const pode=Object.keys(peca25).some(k=>podeFazer25(k)&&temMat25(k)),vazia=[...Array(Math.max(0,n))].findIndex((_,i)=>!a.banca[i]?.k),cap=[...Array(Math.max(0,n))].findIndex((_,i)=>a.banca[i]?.k&&!a.banca[i].cap&&a.banca[i].f>8)
 let vez=-1,t,b=''
 if(of&&emObra22(of.id))t='O ateliê fica pronto em '+tempo22(emObra22(of.id).f)+'.'
 else if(a.ped.length&&!trabalha25('envio')){vez=3;t=a.ped.length===1?'Um pedido da internet espera o despacho.':a.ped.length+' pedidos da internet esperam o despacho.';b=btn('Despachar',vai('vendas'),'gold')}
 else if(n>0&&g>=cabe25()){vez=2;t='A prateleira encheu e a bancada parou. '+(lj?'Evolua o ateliê para caber mais.':'Uma lojinha venderia mais depressa.')}
 else if(n>0&&vazia>=0&&!pode){vez=0;t='Faltam insumos. Compre gesso e tinta para começar.';if(aba25!=='atelie')b=btn('Comprar',vai('atelie'),'gold')}
 else if(n>0&&vazia>=0&&!trabalha25('artes'+(vazia+1))){vez=1;t='A bancada '+(vazia+1)+' está parada. Escolha uma imagem.';b=btn('Escolher',vai('atelie',()=>{escolhe25=vazia}),'gold')}
 else if(lj&&!g&&!liv){vez=2;t='A lojinha está sem nada para vender. Espere a bancada terminar ou compre livros.'}
 else if(cap>=0){vez=1;t='Capriche na pintura da bancada '+(cap+1)+' para a peça valer mais.';b=btn('Caprichar',()=>capricha25(cap),'gold')}
 else{vez=3;t=g+liv?'Tudo andando. As vendas acontecem sozinhas, mesmo com esta janela fechada.':'A bancada está trabalhando. Volte daqui a pouco.'}
 const passo=(i,ic,nome,v)=>'<div class="'+(i===vez?'vez':'bem')+'">'+icon(ic)+'<b>'+nome+'</b><small>'+v+'</small></div>'
 return '<div class=fluxo25>'+passo(0,'shopping-basket','Insumos',mat?mat+' guardados':'Acabaram')+passo(1,'paintbrush','Bancada',n>0?usa+' de '+n+' em uso':'Sem ateliê')+passo(2,'archive','Prateleira',g+liv+(g+liv===1?' peça':' peças'))+passo(3,'coins','Venda',lj?'Na lojinha':a.net?'Internet':'Por encomenda')+'</div><div class=agora25>'+icon('lightbulb')+'<span>'+t+'</span>'+b+'</div>'
}
function predio25(t){
 const a=tem25(t)[0];if(!a)return ''
 const e=evolution11[t],l=a.lv||0,o=emObra22(a.id)
 return '<section class=box15><div class=row><h3>'+defs[t][0]+'</h3></div>'+(o?'<p class=due15>Em obra. Pronto em '+tempo22(o.f)+'.</p>':'<div class=niveis22>'+e[0].map((n,i)=>'<span class="'+(i<l?'foi':i===l?'on':'')+'"><b>'+(i+1)+'</b>'+n+'</span>').join('')+'</div>'+(l<2?btn(icon(trava22(a)?'lock':'hammer')+'Evoluir para '+e[0][l+1]+' • '+(trava22(a)||cash(discount14(e[1][l+1]))),()=>evolui22(a),''):''))+
 btn(icon('move')+'Personalizar ou mover',()=>{open11('out','objects');if(!studio)return;studio.sel=a.id;studio.target.set(a.x,.6,a.z);studio.span=Math.max(10,...size(a).map(n=>n*1.9));draw11()},'')+'</section>'
}
function redesenha25(){
 const a=at25(),abas=[['atelie','palette','Ateliê'],['vendas','shopping-bag','Vendas'],['gente','users','Ajudantes'],['livros','book-open','Livros']]
 let h='<div class=seg15>'+abas.map(([k,ic,n])=>btn(icon(ic)+'<span>'+n+'</span>'+(k==='vendas'&&a.ped.length&&!trabalha25('envio')?'<em>'+a.ped.length+'</em>':''),()=>{aba25=k;escolhe25=-1;sound15('tick');redesenha25()},aba25===k?'on':'')).join('')+'</div>'
 h+=fluxo25();h+={atelie:abaAtelie25,vendas:abaVendas25,gente:abaGente25,livros:abaLivros25}[aba25]()
 sheet15('v15-atelie v41','Ateliê e lojas',h)
}
function abaAtelie25(){
 const a=at25(),n=vagas25()
 if(!tem25('oficina').length)return falta25('atelie')?cadeado25('atelie','Aqui serão feitas as imagens dos santos, em gesso e madeira.'):'<div class=empty15>'+icon('palette')+'<p>Construa o ateliê para fazer imagens de santos.</p>'+btn('Construir o ateliê',()=>{D.close();open11('out','objects')},'gold')+'</div>'
 if(n<1)return predio25('oficina')
 if(escolhe25>=0){
 const i=escolhe25;return '<div class=row><h3>O que fazer na bancada '+(i+1)+'?</h3>'+btn('Voltar',()=>{escolhe25=-1;redesenha25()},'')+'</div><div class=lista25>'+Object.keys(peca25).map(k=>{
 const [nome,,t,p,l,ex]=peca25[k],lock=nivelDe25('oficina')<l?'Ateliê no nível '+(l+1):ex&&falta25(ex)
 return btn((lock?'<i class=tr25>'+icon('lock')+'</i>':img25(k))+'<span><b>'+nome+'</b><small>'+(lock||custa25(k))+'</small><small>'+icon('clock')+tempo25(t)+' • vende por '+cash(p)+'</small></span>',()=>{if(lock)return note('Libera com: '+lock+'.');if(comeca25(i,k)){escolhe25=-1;sound15('place');save();muda25=false;redesenha25()}},(lock?'lock ':'')+(!lock&&!temMat25(k)?'sem':''))}).join('')+'</div>'
 }
 let h='<section class=box15><div class=row><h3>Insumos</h3><small class=due15>Toque para comprar 5</small></div><div class=mat25>'+Object.entries(insumo25).map(([m,[nome,c]])=>btn('<i class="g25 '+m+'"></i><b>'+a.mat[m]+'</b><small>'+nome+'</small><em>+5 • '+cash(discount14(c*5))+'</em>',()=>{if(compra25(m)){sound15('tick');save();redesenha25()}},a.mat[m]<2?'pouco':'')).join('')+'</div></section>'
 h+='<div class=bancas25>'+Array.from({length:3},(_,i)=>{
 if(i>=n)return '<div class="banca25 vazia">'+icon('lock')+'<b>Bancada '+(i+1)+'</b><small>Ateliê no nível '+(i+1)+'</small></div>'
 const b=a.banca[i]||{},quem=trabalha25('artes'+(i+1))&&gente25[i][1].split(' ')[0]
 if(!b.k)return '<div class="banca25 vazia">'+icon('palette')+'<b>Bancada '+(i+1)+'</b><small>'+(quem?quem+' espera insumos':'Pronta para começar')+'</small>'+btn('Escolher imagem',()=>{escolhe25=i;sound15('tick');redesenha25()},'gold')+(b.ult&&podeFazer25(b.ult)?btn('Repetir',()=>{if(comeca25(i,b.ult)){sound15('place');save();redesenha25()}},''):'')+'</div>'
 return '<div class=banca25 data-b='+i+'>'+pinta25(b.k,1-b.f/b.t)+'<b>'+nomeDe25(b.k)+'</b>'+estrelas25(b.q)+'<progress max=1 value="'+(1-b.f/b.t)+'"></progress><small>'+(b.cheio&&!b.f?'Prateleira cheia':(quem?quem+' • ':'')+tempo25(b.f))+'</small>'+(b.cap||b.f<4?'':btn(icon('paintbrush')+'Caprichar',()=>capricha25(i),''))+'</div>'
 }).join('')+'</div>'
 return h+estoque25()+melhora43()+predio25('oficina')
}
function estoque25(){
 const a=at25(),l=[...Object.entries(a.est).map(([k,v])=>[k,v.length,Math.max(...v)]),...Object.entries(a.liv),...Object.entries(a.cas)]
 return '<section class=box15><div class=row><h3>Na prateleira</h3><small class=due15>'+guardadas25()+' de '+cabe25()+' imagens</small></div>'+(l.length?'<div class=prat25>'+l.map(([k,n,q])=>'<span title="'+nomeDe25(k)+'">'+img25(k)+'<b>'+n+'</b>'+(q?estrelas25(q):'')+'<small>'+cash(preco25(k,q||0))+'</small></span>').join('')+'</div>':'<p class=due15>Ainda não há nada pronto para vender.</p>')+'</section>'
}
function abaVendas25(){
 const a=at25(),l=nivelDe25('lojinha'),canal=(ic,n,d,on,b='')=>'<div class="shop15'+(on?' own':'')+'">'+icon(ic)+'<span><b>'+n+'</b><small>'+d+'</small></span>'+b+'</div>'
 let h='<div class=vids25>'
 h+=canal('hand-heart','Encomendas dos fiéis',l>=0?'Agora os fiéis compram na lojinha.':'De vez em quando alguém leva uma imagem.',l<0&&tem25('oficina').length)
 const lj=tem25('lojinha')[0];h+=canal('shopping-bag','Lojinha',lj?l<0?'Em construção.':(trabalha25('balcao')?'Helena atende no balcão. ':'Sem atendente, vende devagar. ')+(pertoIgreja25(lj)?'Perto da igreja, vende mais.':'Longe da igreja, vende menos.'):falta25('loja')?requis25('loja'):'Construa perto da igreja para vender mais.',l>=0,!lj&&!falta25('loja')?btn('Construir',()=>{D.close();open11('out','objects')},''):!lj?btn(icon('lock'),()=>note('Libera com: '+falta25('loja')+'.'),'off15'):'')
 const f=falta25('internet')||(nivelDe25('oficina')<0&&!livre13()?'ateliê pronto':'');h+=canal('globe','Loja na internet',a.net?'Quanto mais seguidores, mais pedidos. O correio fica com 10%.':f?requis25('internet'):'Vende para o Brasil inteiro.',a.net,a.net?'':btn(f?icon('lock'):cash(180),()=>{if(f)return note('Libera com: '+f+'.');if(!canPay(180))return note('Faltam '+cash(180-s.funds)+'.');spend(180);a.net=1;sound15('level');save();redesenha25()},f?'off15':'gold'))+'</div>'
 if(a.net)h+='<section class=box15><div class=row><h3>Pedidos da internet</h3><small class=due15>'+a.ped.length+' de 4</small></div>'+(a.ped.length?a.ped.map((p,i)=>'<div class=ped25>'+img25(p.k)+'<span><b>'+nomeDe25(p.k)+'</b><small>'+['Recife, PE','Curitiba, PR','Goiânia, GO','Manaus, AM','Campos, RJ','Anápolis, GO','Fortaleza, CE','Juiz de Fora, MG'][p.i%8]+'</small></span>'+btn(icon('package')+cash(Math.round(p.v*.9)),()=>{const q=a.ped.indexOf(p);if(q<0)return;despacha25(q);sound15('good');muda25=false;save();redesenha25()},'gold')+'</div>').join(''):'<p class=due15>Nenhum pedido esperando.</p>')+'</section>'
 h+=estoque25()
 if(a.vendas.length)h+='<section class=box15><div class=row><h3>Últimas vendas</h3><b>'+cash(a.total)+' no total</b></div>'+a.vendas.slice(0,5).map(v=>'<div class=ven25>'+icon(v.onde==='net'?'globe':v.onde==='loja'?'shopping-bag':'hand-heart')+'<span>'+nomeDe25(v.k)+'</span><b>+'+cash(v.v)+'</b></div>').join('')+'</section>'
 return h+predio25('lojinha')+'<small class=due15>O padre dá a bênção depois da compra, sempre de graça.</small>'
}
function abaGente25(){
 const a=at25(),soma=livre13()?0:gente25.reduce((n,[k,,,,c])=>n+(a.gente[k]&&!(k==='artes1'&&teresa43())?c:0),0)
 return '<p class=lead15>Quem trabalha aqui cuida das tarefas por você e recebe todo dia.'+(soma?' Hoje são '+cash(soma)+' por dia.':'')+'</p><div class=vids25>'+gente25.map(([k,n,of,d,c,pr,l])=>{
 if(k==='artes1'&&teresa43())return '<div class="shop15 own">'+avatar15(n)+'<span><b>'+n+' • '+of+'</b><small>Fica com '+teresa43().pct+'% do que cada imagem rende e cuida da primeira bancada.</small></span></div>'
 const g=a.gente[k],lock=falta25(pr)||(pr==='atelie'?nivelDe25('oficina')<l&&'ateliê no nível '+(l+1):pr==='loja'?nivelDe25('lojinha')<0&&'lojinha pronta':!a.net&&'loja na internet')
 return '<div class="shop15'+(g?' own':'')+'">'+avatar15(n)+'<span><b>'+n+' • '+of+'</b><small>'+(lock&&!g?'Libera com: '+lock:g?.folga?'Parou hoje por falta de pagamento.':d)+'</small></span>'+(lock&&!g?btn(icon('lock'),()=>note('Libera com: '+lock+'.'),'off15'):g?btn('Dispensar',()=>{delete a.gente[k];save();redesenha25();mostra25()},''):btn(cash(c)+' por dia',()=>{if(!canPay(c))return note('Faltam '+cash(c-s.funds)+'.');spend(c);a.gente[k]={d:s.day};sound15('level');save();redesenha25();mostra25()},'gold'))+'</div>'}).join('')+'</div>'
}
function abaLivros25(){
 const a=at25(),f=falta25('livros')
 if(f)return cadeado25('livros','Na feira do livro você compra barato, em lotes, e revende na lojinha.')
 if(nivelDe25('lojinha')<0&&!a.net)return '<div class=empty15>'+icon('book-open')+'<p>Primeiro abra a lojinha ou a loja na internet, para ter onde vender os livros.</p></div>'
 const foi=!livre13()&&today('feira'),l=Object.entries(a.liv)
 return '<div class="feira25 capa">'+['missal','catecismo','devocao','alma','imitacao'].map(k=>img25(k)).join('')+'</div><p class=lead15>Na feira do livro o preço do lote vai caindo. Espere o quanto puder, mas leve antes de outro comprador.</p>'+btn(icon('book-open')+(foi?'A feira volta amanhã':'Ir à feira do livro • 5 de energia'),()=>{if(foi)return note('A feira volta amanhã.');if(!livre13()&&s.ch.energy<5)return note('Falta energia para hoje.');feira25()},foi?'off15':'gold')+
 '<section class=box15><h3>Livros guardados</h3>'+(l.length?l.map(([k,n])=>'<div class=ven25>'+icon('book-open')+'<span>'+nomeDe25(k)+'</span><b>'+n+' × '+cash(preco25(k))+'</b></div>').join(''):'<p class=due15>Nenhum livro por enquanto.</p>')+'</section>'
}
// Só as barras andam entre um redesenho e outro.
function anda25(){
 for(const e of D.querySelectorAll('.banca25[data-b]')){const b=at25().banca[e.dataset.b];if(!b?.k)continue;const p=1-b.f/b.t;e.querySelector('progress').value=p;e.querySelector('.pinta25').style.setProperty('--p',Math.round(p*100)+'%');const q=trabalha25('artes'+(+e.dataset.b+1))&&gente25[e.dataset.b][1].split(' ')[0];e.querySelector('small').textContent=b.cheio&&!b.f?'Prateleira cheia':(q?q+' • ':'')+tempo25(b.f)}
}

/* ---------- Caprichar: três pinceladas na hora certa ---------- */
function capricha25(i){
 const b=at25().banca[i];if(!b?.k||b.cap)return
 b.cap=1;soma41('caprichos');let n=0,ok=0,t0=performance.now(),alvo=.3+Math.random()*.4,trava=0
 sheet15('v15-atelie v15-small','Caprichar na pintura','<div class=jogo25>'+pinta25(b.k,0)+'<h3>Pinte quando o pincel passar pelo dourado</h3><div class=regua25><i></i><u>'+icon('paintbrush')+'</u></div><div class=pontos25><b></b><b></b><b></b></div><button type=button class=gold>'+icon('paintbrush')+'Pintar</button></div>')
 const j=D.querySelector('.jogo25'),zona=j.querySelector('.regua25 i'),pin=j.querySelector('.regua25 u'),larg=[.24,.19,.15];icons()
 const poe=()=>{zona.style.left=(alvo-larg[n]/2)*100+'%';zona.style.width=larg[n]*100+'%'};poe()
 const onde=()=>{const v=(performance.now()-t0)/1000*(.55+n*.13)%2;return v<1?v:2-v}
 const roda=()=>{if(!j.isConnected){b.q=Math.max(b.q||0,ok);return}if(!trava)pin.style.left=onde()*100+'%';requestAnimationFrame(roda)};roda()
 const pinta=()=>{
 if(trava||n>2)return;const bom=Math.abs(onde()-alvo)<=larg[n]/2+.012;if(bom)ok++;j.querySelectorAll('.pontos25 b')[n].className=bom?'bom':'ruim';n++
 tone15(bom?mode15[n+2]:180,bom?.35:.16,'triangle',.15);j.querySelector('.pinta25').style.setProperty('--p',n*33.4+'%');trava=1
 setTimeout(()=>{if(!j.isConnected)return;if(n<3){alvo=.18+Math.random()*.64;t0=performance.now()-Math.random()*900;trava=0;poe();return}
 b.q=ok;b.f=Math.max(1,b.f-b.t*.05*ok);save();sound15(ok?'win':'place');j.innerHTML=pinta25(b.k,1)+'<h3>'+['Ficou simples, mas digna.','Bom trabalho!','Muito bonita!','Obra de mestre!'][ok]+'</h3><p>'+(ok?'Será vendida por '+cash(preco25(b.k,ok))+', em vez de '+cash(preco25(b.k))+'.':'Será vendida por '+cash(preco25(b.k))+'.')+'</p><button type=button class=gold>Voltar ao ateliê</button>';j.querySelector('button').onclick=()=>{abre25()}},bom?430:620)
 }
 j.querySelector('button').onclick=pinta
}

/* ---------- Feira do livro: o preço cai até alguém levar ---------- */
function feira25(){
 if(!livre13()){s.done.push('feira');award(0,0,5)};const a=at25(),nomes=Object.keys(livro25).sort(()=>Math.random()-.5).slice(0,5),rivais=['O livreiro da praça','Dona Matilde','O colégio das irmãs','Seu Osvaldo','A banca da estação']
 let i=-1,t0=0,dur=0,sai=0,fase='',ganho=0,gasto=0,levei=0
 sheet15('v15-atelie','Feira do livro','<div class="jogo25 leilao25"><div class=placar25></div><div class=lote25></div><div class=cai25><b></b><small></small><i><u></u></i></div><p></p><button type=button class=gold></button></div>')
 const j=D.querySelector('.jogo25'),$j=q=>j.querySelector(q),bot=$j('button')
 const cheio=()=>preco25(nomes[i])*5,agora=()=>{const u=Math.min(1,(performance.now()-t0)/dur);return Math.max(1,Math.round(cheio()*(1.05-.75*u)))}
 const placar=()=>{$j('.placar25').innerHTML='<span>Lote '+Math.min(5,i+1)+' de 5</span><span>'+icon('coins')+(livre13()?'∞':cash(s.funds))+'</span>'}
 function proximo(){
 if(++i>=5)return fim()
 fase='vale';dur=6200+Math.random()*1800;sai=.42+Math.random()*.55;t0=performance.now()+700;placar()
 $j('.lote25').innerHTML=Array.from({length:5},(_,k)=>'<img alt="" style="--k:'+k+'" src="'+foto25(nomes[i])+'">').join('')+'<b>'+nomeDe25(nomes[i])+'</b><small>5 livros • você revende a '+cash(preco25(nomes[i]))+' cada</small>';$j('p').textContent='O preço está caindo…';j.classList.remove('bom','ruim');bot.innerHTML=icon('hand-heart')+'Levar o lote';bot.className='gold';icons()
 }
 function roda(){
 if(!j.isConnected){save();return}if(fase==='vale'){
 const u=Math.max(0,(performance.now()-t0)/dur),p=u?agora():Math.round(cheio()*1.05),lucro=cheio()-p;$j('.cai25 b').textContent=cash(p);$j('.cai25 small').textContent=lucro>0?'lucro de '+cash(lucro):'ainda está caro';$j('.cai25 u').style.width=Math.max(4,100*(1-u*.72))+'%';j.classList.toggle('quente',u>.45)
 if(u>=sai){fase='fim';sound15('bad');j.classList.add('ruim');$j('p').textContent=rivais[(i+nomes.length+s.day)%5]+' levou este lote.';bot.className='off15';setTimeout(()=>j.isConnected&&proximo(),1500)}
 }requestAnimationFrame(roda)
 }
 bot.onclick=()=>{
 if(fase!=='vale'||performance.now()<t0)return;const p=agora();if(!canPay(p))return note('Faltam '+cash(p-s.funds)+'.')
 fase='fim';spend(p);a.liv[nomes[i]]=(a.liv[nomes[i]]||0)+5;gasto+=p;ganho+=cheio()-p;levei++;soma41('lotes');save();placar();j.classList.add('bom');sound15('good');$j('p').textContent='Lote seu por '+cash(p)+'!';bot.className='off15';setTimeout(()=>j.isConnected&&proximo(),1300)
 }
 function fim(){
 fase='acabou';sound15('win');j.classList.remove('quente','bom','ruim');j.innerHTML='<div class=lote25>'+nomes.map((k,n)=>'<img alt="" style="--k:'+n+'" src="'+foto25(k)+'">').join('')+'</div><h3>'+(levei?levei*5+' livros para a loja':'Nenhum lote hoje')+'</h3><p>'+(levei?'Você pagou '+cash(gasto)+' e pode ganhar '+cash(ganho)+' quando vender tudo.':'Amanhã tem outra feira.')+'</p><button type=button class=gold>Voltar</button>';j.querySelector('button').onclick=()=>abre25('livros');save();hud()
 }
 proximo();roda()
}

/* ---------- Prédios ---------- */
function toldo25(x,y,z,w,c){const n=Math.round(w/.42);for(let i=0;i<n;i++){B(x-w/2+(i+.5)*w/n,y,z,w/n,.05,1.15,i%2?0xfaf3e2:c,false,.36);O(x-w/2+(i+.5)*w/n,y-.25,z+.53,w/n,.2,.06,i%2?0xfaf3e2:c)}}
function estatua25(k,x,y,z,h=.42,cru=0){C(x,y+.03,z,h*.5,.06,h*.5,cru?0xe9e0cc:0x7a4e2e,true);imagem19(k,x,y+.06,z,h/1.8,cru)}
function telha25(z,w,d,y,h,c,hip){tiles12(0,y,z,w,d,h,c,hip)}
function atelie25(l,i){
 const cor=paint12house[i],creme=[0xf0e2c2,0xf3e6cc,0xece6d6][i],telha=[0xb5603f,0x9c5238,0x8a4a3a][i],H=l?2.75:2.3
 B(0,.06,0,5.9,.12,4.9,0xcbb894,true);for(let k=0;k<5;k++)B(-2.36+k*1.18,.125,1.5,1.12,.02,1.9,k%2?0xd8c6a2:0xc4b089)
 if(!l){
 // Telheiro: três paredes, frente aberta.
 B(0,1.2,-2.25,5.6,2.2,.16,creme,true);for(const j of [-1,1])B(j*2.72,1.2,-1.25,.16,2.2,2.1,creme,true);for(const x of [-2.7,0,2.7])B(x,1.2,.1,.17,2.3,.17,timber,true)
 telha25(-1.05,6.1,3,H,.95,telha);B(0,1.35,-2.05,4.6,.07,.34,timber,true);B(0,.8,-2.05,4.6,.07,.34,timber,true);['maria','jose','antonio','maria','jose'].forEach((k,n)=>estatua25(k,-1.9+n*.95,1.39,-2.03,.55,n%2?0:1))
 for(let n=0;n<4;n++)C(-1.8+n*1.15,.95,-2.03,.24,.24,.24,[0x3b679c,0xb2323a,0xe0a63a,0x4a7a4a][n],true)
 }else{
 const Y=H/2+.12;B(0,Y,-1.35,5.5,H,2.1,creme,true);B(0,.36,-1.35,5.56,.5,2.16,cor,true)
 telha25(-1.35,6.1,2.9,H+.1,1.15,telha,l>1);if(l<2)for(const j of [-1,1])for(let n=0;n<5;n++)B(j*2.68,H+.2+n*.2,-1.35,.14,.2,2.35-n*.48,creme);B(-1.05,1.2,-.27,1.05,2.1,.1,cor,true);for(const j of [-.24,.24])B(-1.05+j,1.25,-.21,.36,1.6,.03,shade18(cor));O(-.68,1.15,-.17,.07,.07,.07,0xe2b654)
 sash12(-2.15,1.62,-.26,walnut,0,true)
 // Vitrine com as imagens já pintadas.
 B(1.3,1.55,-.26,2.3,1.5,.12,0x5b3a26,true);B(1.3,1.55,-.18,2.1,1.3,.04,0x8fb0b2);B(1.3,.92,-.02,2.3,.09,.45,0x7a4e2e,true);(l>1?['coracao','miguel','fatima']:['maria','fatima','jose']).forEach((k,n)=>estatua25(k,.6+n*.7,.96,-.02,.78))
 // Alpendre sobre a bancada.
 for(const x of [-2.75,-.2])B(x,1.2,1.05,.13,2.3,.13,timber,true);B(-1.48,2.38,1.05,2.75,.13,.13,timber,true);for(let n=0;n<9;n++)B(-2.7+n*.31,2.52,.4,.28,.06,1.55,telha,false,.16)
 if(l>1){local12(0,H+1.35,-1.35,0,()=>{B(0,-.12,.78,1.5,.95,.9,creme,true);B(0,-.1,1.25,1.1,.7,.05,0xcfe3e2);B(0,-.1,1.28,.05,.7,.03,0xfaf3e2);B(0,-.1,1.28,1.1,.05,.03,0xfaf3e2);tiles12(0,.38,.72,1.8,1.35,.42,telha)});for(const x of [-2.4,2.55]){B(x,2.2,-.1,.07,.07,.42,0x3a3a3a);B(x,2.05,.08,.18,.28,.18,0xffe2a0,true)}planter12(1.3,.35,.35,2.1)
 B(1.3,2.56,-.22,2.2,.36,.09,cor,true);cross(1.3,2.56,-.14,.26,leaf11)}
 }
 // Bancada de trabalho, sacos de gesso e baldes de tinta.
 B(-1.45,.86,1.3,2.1,.09,.72,0xb98b52,true);for(const x of [-2.35,-.55])for(const z of [1.05,1.55])B(x,.48,z,.1,.74,.1,0x8a5b37,true)
 estatua25(l>1?'coracao':'maria',-1.45,.9,1.38,.72,1);C(-2.15,.97,1.4,.15,.16,.15,0x3b679c,true);C(-1.95,.97,1.52,.15,.16,.15,0xb2323a,true);C(-.8,.97,1.45,.17,.16,.17,0xe0a63a,true)
 for(let n=0;n<3;n++)O(2.35-(n%2)*.5,.28+(n>1?.3:0),1.55-(n>1?.05:0),.62,.42,.46,0xefe6d2,true);C(1.2,.3,1.75,.36,.38,.36,0x6a8790,true);if(l)for(let n=0;n<4;n++)B(1.35,.17+n*.1,1.1,1.1,.09,.3,n%2?0xc79a5b:0xb98b52,true);enfeites43(l)
}
function lojinha25(l,i){
 const cor=[0xb2433a,0x3b679c,0x4a7a4a][i],creme=0xf3e6cc,telha=0xb5603f
 B(0,.06,0,4.5,.12,3.5,0xcbb894,true)
 const balcao=(w,x=0)=>{B(x,.55,.92,w,.9,.5,0x9b6b3a,true);B(x,1.03,.92,w+.12,.08,.64,0x7a4e2e,true);for(let n=0;n<Math.round(w/.4);n++)B(x-w/2+.2+n*w/Math.round(w/.4),.55,1.18,.03,.8,.02,0x7a4e2e)}
 if(!l){
 balcao(3.5);for(const x of [-1.85,1.85])for(const z of [-.75,1.1])B(x,1.2,z,.09,2.3,.09,timber,true);toldo25(0,2.42,.75,4,cor);toldo25(0,2.42,-.32,4,cor);B(0,1.95,-.75,3.7,.07,.07,timber);B(0,1.15,-.8,3.76,.07,.34,timber,true);for(const j of [-1,1])beam(j*1.84,.78,-.75,j*1.51,1.137,-.75,.069,walnut)
 ;['jose','maria','antonio'].forEach((k,n)=>estatua25(k,-1.2+n*1.2,1.19,-.8,.5))
 }else{
 const H=l>1?2.75:2.45;B(0,H/2+.1,-1.55,4.3,H,.16,creme,true);for(const j of [-1,1]){B(j*2.1,H/2+.1,-.55,.16,H,2,creme,true);B(j*2.1,H/2+.1,.72,.2,H,.2,cor,true)}
 for(const y of [1.15,1.75])B(0,y,-1.3,3.9,.07,.36,timber,true);['maria','fatima','jose','coracao','antonio'].forEach((k,n)=>estatua25(k,-1.6+n*.8,1.79,-1.28,.5))
 for(let n=0;n<16;n++)B(-1.7+n*.13,1.34+(n%3)*.02,-1.28,.1,.32+(n%3)*.04,.24,Object.values(livro25)[n%8][2]);for(let n=0;n<5;n++)C(.75+n*.27,1.3,-1.28,.17,.24,.17,n%2?0xe08a2c:0x7f9a45,true)
 for(const j of [-1,1])for(let n=0;n<4;n++)B(j*2.1,H+.18+n*.2,-.4,.15,.2,2.35-n*.6,creme);balcao(3.7);tiles12(0,H+.1,-.4,4.75,3,l>1?1.15:.85,telha,false);if(l<2)toldo25(0,H-.18,1.32,4,cor)
 if(l>1){B(0,H+.62,1.02,2.5,.52,.1,cor,true);B(0,H+.62,1.08,2.34,.38,.02,0xfaf3e2);cross(0,H+.62,1.11,.3,leaf11);for(const j of [-1,1]){B(j*1.72,1.75,1.1,.72,1.1,.1,0x5b3a26,true);B(j*1.72,1.75,1.16,.58,.95,.02,0x9fc0c0);estatua25(j<0?'teresinha':'miguel',j*1.72,1.3,1.32,.62);B(j*1.72,1.27,1.3,.72,.06,.34,0x7a4e2e,true);planter12(j*1.65,.24,1.45,.95)}B(0,H-.12,1.14,2.6,.2,.06,cor)}
 }
 // Sobre o balcão: terços pendurados, livros e uma imagem.
 const fim=l>1?.95:1.45;for(let n=0;n<3;n++){
 const x=-fim+.06+n*.28
 beam(x,1.72,1.1,x,1.611,1.13,.012,bronze11)
 contas25(x,1.48,1.13,.105,20,[0xf4ecd8,0x5b93d0,0xc9574a][n])
 }B(-fim+.34,1.72,1.1,.96,.03,.03,0x7a4e2e);for(const j of [-.14,.82])B(-fim+j,1.4,1.1,.03,.68,.03,0x7a4e2e)
 for(let n=0;n<4;n++)B(fim-.75,1.1+n*.065,.95,.34-n*.02,.06,.25,Object.values(livro25)[n][2],true,0,n*.13);estatua25('maria',fim-.1,1.07,.95,.5)
}

/* ---------- Quem trabalha e quem compra ---------- */
let povo25=[],moedas25=[]
function mundo25(a,x,z){const q=(a.r||0)*Math.PI/2;return [a.x+x*Math.cos(q)+z*Math.sin(q),a.z-x*Math.sin(q)+z*Math.cos(q)]}
function mostra25(){
 for(const p of povo25)discard(p.f.g);povo25=[];if(room||yard()||studio||!root)return
 const poe=(a,tipo,nome,x,z,v)=>{const f=figure(4,nome,root,true),[X,Z]=mundo25(a,x,z);const p={f,a,tipo,x:X,z:Z,v:v+(a.r||0)*Math.PI/2,ph:povo25.length*2.1};f.g.position.set(X,.12,Z);f.g.rotation.y=p.v;f.pose(0,1,0,0,0);povo25.push(p)}
 const o=tem25('oficina')[0],l=tem25('lojinha')[0]
 if(o&&nivel22(o)>=0&&trabalha25('artes1'))poe(o,'pinta','Teresa Monteiro',-1.45,.62,0)
 if(l&&nivel22(l)>=0&&at25().gente.balcao)poe(l,'atende','Helena Dias',.75,1.5,0)
 gl.shadowMap.needsUpdate=true
}
function cliente25(v){
 const l=tem25('lojinha')[0];if(!l||!folk16.visible||room||cinema||studio||povo25.some(p=>p.tipo==='compra'))return moeda25(l,v)
 const ids=s.ch.people.map((_,k)=>k).filter(k=>!acolytes15.includes(k)),id=ids[Math.floor(Math.random()*ids.length)],f=figure(4,id,root,true),lado=Math.random()<.5?-1:1,[x,z]=mundo25(l,lado*5,3.4)
 povo25.push({f,a:l,tipo:'compra',x,z,v:0,passo:0,t:0,rota:[mundo25(l,.7,2.55),mundo25(l,-lado*5,3.6)],espera:0,valor:v,ph:0})
}
function moeda25(a,v){
 if(room||cinema||studio||D.open||yard()||!folk16.visible||!a)return
 const p=new V(a.x,2.9,a.z).project(cam);if(Math.abs(p.x)>.95||Math.abs(p.y)>.95)return
 const e=document.createElement('i');e.className='moeda25';e.innerHTML=icon('coins')+'+'+cash(v);e.style.left=(p.x+1)*innerWidth/2+'px';e.style.top=(1-p.y)*innerHeight/2+'px';document.body.append(e);icons();setTimeout(()=>e.remove(),1700);tone15(880,.12,'triangle',.05);tone15(1175,.2,'triangle',.05,.09)
}
let ant25=0
function mexe25(now){
 const dt=Math.min(.16,Math.max(.001,(now-ant25)/1000)),t=now*.001;ant25=now
 for(const p of [...povo25]){
 const o=p.f.opts;if(p.tipo==='pinta'){const faz=!!at25().banca[0]?.k;o.maos=faz?[[-7,46,30],[6+9*Math.sin(t*2.3),50+8*Math.sin(t*3.1),33]]:null;p.f.pose(0,1,faz?.16:.04+.02*Math.sin(t),0,0)}
 else if(p.tipo==='atende'){const c=povo25.some(q=>q.tipo==='compra'&&q.espera>0);o.maos=c?[[-9,40+4*Math.sin(t*3),32],[9,40+4*Math.cos(t*3),32]]:null;p.f.pose(0,1,c?.12:.03+.02*Math.sin(t*1.1),0,0)}
 else{
 let mov=0;if(p.espera>0){p.espera-=dt;if(p.espera<=0)moeda25(p.a,p.valor)}
 else{const [X,Z]=p.rota[0],dx=X-p.x,dz=Z-p.z,n=Math.hypot(dx,dz);if(n<.08){p.rota.shift();if(!p.rota.length){discard(p.f.g);povo25.splice(povo25.indexOf(p),1);continue}p.espera=2.6;p.v=(p.a.r||0)*Math.PI/2+Math.PI}else{const q=Math.min(n,1.25*dt);p.x+=dx/n*q;p.z+=dz/n*q;p.v=Math.atan2(dx,dz);p.passo+=q*5.2;mov=1}}
 p.f.g.position.set(p.x,floor9(p.x,p.z),p.z);p.f.g.rotation.y=p.v;o.maos=p.espera>0?[[-6,38,26],[8,48,34]]:null;p.f.pose(0,1,p.espera>0?.1:0,p.passo,mov)
 }
 }
}
const crowdTick25=crowdTick16;crowdTick16=function(now){const r=crowdTick25(now);if(r&&povo25.length&&folk16.visible&&!room)mexe25(now);return r}
const rebuild25=rebuild;rebuild=function(){povo25=[];rebuild25();mostra25()}

const inspect25=inspect11;inspect11=function(a){if(['oficina','lojinha'].includes(a.type)&&!emObra22(a.id))return abre25(a.type==='oficina'?'atelie':'vendas');inspect25(a)}
