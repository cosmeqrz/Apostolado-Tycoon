// Ajudantes contratados: cada um tem um ofício, cumpre tarefas de alguns dias e melhora com a experiência.
const nivT44=[0,3,8,15,25]
const cand44={
 ademar:{n:'Ademar Silva',of:'Motorista',ic:'bus',d:'Leva as crianças à escola e busca quem mora longe.',c:14,se:()=>s.ch.kombi44?'':'Precisa da Kombi da capela'},
 cecilia:{n:'Cecília Prado',of:'Catequista',ic:'book-open',d:'Ajuda os pais a ensinar o Catecismo de São Pio X.',c:12,se:()=>unlocked(4)?'':'Padre no nível 4'},
 tobias:{n:'Tobias Nunes',of:'Sacristão',ic:'bell',d:'Cuida das velas, das alfaias e do altar.',c:10,se:()=>casaMissas43()>=3||livre13()?'':'Depois de 3 Missas na capela'},
 lucia:{n:'Lúcia Amaral',of:'Secretária',ic:'pen-line',d:'Escreve às famílias e organiza as contas.',c:12,se:()=>unlocked(6)?'':'Padre no nível 6'},
 tomas:{n:'Bento Moraes',of:'Pedreiro',ic:'hammer',d:'Conserta, levanta muro e arruma cerca.',c:13,se:()=>unlocked(5)?'':'Padre no nível 5'}}
const h44=()=>s.ch.h44??={g:{},q:[],feitas:{},dia:-1}
const nivelT44=g=>nivT44.filter(n=>(g.xp||0)>=n).length
// [nome, quem faz melhor, dias, dificuldade, prêmio {d: dinheiro, x: XP, p: pontos, f: fiéis}, o que acontece, quando]
const tarefas44={
 escola:['Levar as crianças à escola','ademar',1,1,{x:10,p:3,f:1},'As crianças chegaram antes do sinal.',()=>!!s.ch.kombi44],
 idosos:['Buscar os idosos para a Missa','ademar',1,2,{x:12,p:4,f:2},'Dona Alzira veio no banco da frente, rezando o terço.',()=>!!s.ch.kombi44],
 cestas:['Levar bons livros às famílias','ademar',2,2,{x:16,p:9,f:1},'Cada casa ficou com um catecismo e uma vida de santo.'],
 primeira:['Ajudar os pais com o catecismo','cecilia',3,3,{x:26,p:10,f:3},'Seis famílias já estudam o catecismo depois do jantar.'],
 latim:['Ensinar as respostas em latim','cecilia',2,2,{x:18,p:7},'“Et cum spíritu tuo!” Saiu bonito.'],
 castical:['Polir cálices e castiçais','tobias',1,1,{x:9,p:4},'O altar brilhou na luz das velas.'],
 alfaias:['Lavar e passar as alfaias','tobias',2,2,{x:15,p:7},'Toalhas de linho, brancas como a neve.'],
 compras:['Comprar o material da Missa','tobias',1,2,{x:8,p:2},'Vinho puro, hóstias e velas de cera.',()=>!compra44()],
 cartas:['Escrever às famílias afastadas','lucia',2,2,{x:16,p:5,f:3},'Três famílias responderam no mesmo dia.'],
 rifa:['Organizar uma rifa','lucia',3,3,{x:18,p:3,d:160},'Todos os números foram vendidos.'],
 cerca:['Consertar a cerca','tomas',2,1,{x:12,p:5},'Nenhuma galinha foge mais.',()=>s.own],
 tijolos:['Buscar doação de tijolos','tomas',2,3,{x:18,p:3,d:120},'A olaria doou um caminhão inteiro.',()=>s.own]}
const abertas44=()=>{
 const h=h44();if(h.dia!==s.day){h.dia=s.day;const l=Object.keys(tarefas44).filter(k=>(tarefas44[k][6]?.()??true)&&!Object.values(h.g).some(g=>g.t?.k===k));const o=l.map((k,i)=>[k,daily7(4410+i*7)+(h.g[tarefas44[k][1]]?-.45:0)]).sort((a,b)=>a[1]-b[1]).map(a=>a[0]);h.q=o.slice(0,4);if(s.ch.kombi44&&h.g.ademar&&s.day%7&&s.day%7!==6&&!h.q.includes('escola'))h.q[0]='escola'}
 return h.q=h.q.filter(k=>!Object.values(h.g).some(g=>g.t?.k===k))
}
const chance44=(k,id)=>{const g=h44().g[id],t=tarefas44[k];return Math.round(clamp(42+nivelT44(g)*10+(t[1]===id?26:0)-t[3]*6,20,97))}
const estr44=n=>'<i class=nv44>'+[1,2,3,4,5].map(i=>'<u class="'+(i<=n?'on':'')+'"></u>').join('')+'</i>'
function premio44(p){return [p.x&&'+'+xp27(Math.round(p.x*1.5))+' de zelo',p.p&&'+'+xp27(p.p)+' de estima',p.d&&'+'+cash(p.d),p.f&&'+'+p.f+(p.f===1?' fiel':' fiéis')].filter(Boolean).join(' • ')}
let abaT44='tarefas',pick44=null
function turma44(aba){
 if(aba)abaT44=aba;const h=h44(),g=h.g,tem=Object.keys(g);if(!tem.length)abaT44='gente';let b=''
 if(abaT44==='tarefas'){
 const fora=tem.filter(k=>g[k].t);if(fora.length)b+='<div class=turma43>'+fora.map(k=>{const t=tarefas44[g[k].t.k],f=g[k].t.ate-s.day;return '<div class=vai44>'+avatar15(cand44[k].n)+'<span><b>'+cand44[k].n.split(' ')[0]+'</b><small>'+t[0]+'</small></span><em>'+(f<=1?'Volta amanhã':'Volta em '+f+' dias')+'</em></div>'}).join('')+'</div>'
 const l=abertas44();b+=l.length?'<div class=tarefas44>'+l.map(k=>{const t=tarefas44[k],livres=tem.filter(i=>!g[i].t);return '<div class="tarefa44'+(pick44===k?' on':'')+'"><b>'+t[0]+'</b><small>'+icon(cand44[t[1]].ic)+cand44[t[1]].of+' faz melhor • '+t[2]+(t[2]===1?' dia':' dias')+'</small><em>'+premio44(t[4])+'</em>'+(pick44===k?'<div class=quem44>'+(livres.length?livres.map(i=>btn(avatar15(cand44[i].n,'mini')+'<span>'+cand44[i].n.split(' ')[0]+'</span><strong>'+chance44(k,i)+'%</strong>',()=>manda44t(k,i),t[1]===i?'bom':'')).join(''):'<p class=lead43>Todos estão fora. Contrate mais alguém ou espere até amanhã.</p>')+'</div>':btn('Escolher quem vai',()=>{pick44=k;turma44()},''))+'</div>'}).join('')+'</div>':'<div class=empty15>'+icon('check')+'<p>As tarefas de hoje já têm dono. Amanhã aparecem outras.</p></div>'
 }else b+='<div class=vids25>'+Object.entries(cand44).map(([k,c])=>{const q=g[k],f=!livre13()&&c.se(),nv=q?nivelT44(q):0,prox=nivT44[nv];return '<div class="shop15'+(q?' own':'')+'">'+avatar15(c.n)+'<span><b>'+c.n+' • '+c.of+'</b>'+(q?estr44(nv):'')+'<small>'+(q?(q.folga?'Parou hoje por falta de pagamento.':prox?'Faltam '+(prox-q.xp)+' tarefas de experiência para o nível '+(nv+1)+'.':'Já é mestre no ofício.'):f?'Libera com: '+f:c.d)+'</small></span>'+(q?btn('Dispensar',()=>{if(q.t)return note('Espere '+c.n.split(' ')[0]+' voltar da tarefa.');delete g[k];save();turma44()},''):f?btn(icon('lock'),()=>note('Libera com: '+f+'.'),'off15'):btn(cash(c.c)+' por dia',()=>{if(!canPay(c.c))return note('Faltam '+cash(c.c-s.funds)+'.');spend(c.c);g[k]={xp:0,d:s.day};h.dia=-1;sound15('level');save();turma44()},'gold'))+'</div>'}).join('')+'</div>'
 sheet15('v15-small v44','Ajudantes','<div class=seg15>'+[['tarefas','list-checks','Tarefas'],['gente','users','Pessoas']].map(([k,ic,n])=>btn(icon(ic)+'<span>'+n+'</span>',()=>{pick44=null;turma44(k)},abaT44===k?'on':'')).join('')+'</div>'+b+btn('Voltar',()=>D.close(),''))
}
function manda44t(k,id){const g=h44().g[id];if(g.t)return;g.t={k,ate:s.day+tarefas44[k][2],c:chance44(k,id)};pick44=null;sound15('good');save();note(cand44[id].n.split(' ')[0]+' saiu para: '+tarefas44[k][0].toLowerCase()+'.');turma44()}
// Todo dia: salário, quem volta e o que cada um conseguiu.
const roll44=roll;roll=function(n){
 roll44(n);const h=h44(),novas=[]
 for(const [id,g] of Object.entries(h.g)){const c=cand44[id];if(!livre13()){if(s.funds>=c.c){s.funds-=c.c;delete g.folga}else g.folga=1}
 if(!g.t)continue;if(g.folga){g.t.ate++;continue}if(s.day<g.t.ate)continue
 const k=g.t.k,t=tarefas44[k],ok=daily7(4420+id.length*13+k.length)*100<g.t.c,p=t[4],f=ok?1:.4,n0=nivelT44(g);g.xp=(g.xp||0)+(ok?t[3]:1);delete g.t
 missao43xp=true;try{award(Math.round((p.x||0)*f),Math.round((p.p||0)*f),0,Math.round((p.d||0)*f))}finally{missao43xp=false};if(ok&&p.f)s.ch.returning=Math.min(25,s.ch.returning+p.f);if(ok&&k==='compras')s.ch.compra44=s.day;if(ok){h.feitas[k]=(h.feitas[k]||0)+1;soma41('tarefas')}
 novas.push({id,k,ok,sobe:nivelT44(g)>n0})}
 if(novas.length){h.novas=novas;save();if(!D.open&&!cinema)volta44t()}else save()
}
function volta44t(){
 const h=h44(),l=h.novas;if(!l?.length)return;delete h.novas;save()
 sheet15('v15-small v44',l.length>1?'Os ajudantes voltaram':cand44[l[0].id].n.split(' ')[0]+' voltou','<div class=turma43>'+l.map(o=>'<div class=vai44>'+avatar15(cand44[o.id].n)+'<span><b>'+tarefas44[o.k][0]+'</b><small>“Salve Maria, padre! '+(o.ok?tarefas44[o.k][5]:'Não saiu tudo como eu queria, mas aprendi.')+'”</small>'+(o.sobe?'<strong>'+cand44[o.id].n.split(' ')[0]+' subiu para o nível '+nivelT44(h.g[o.id])+'!</strong>':'')+'</span><em class="'+(o.ok?'ok':'')+'">'+(o.ok?premio44(tarefas44[o.k][4]):'Metade do prêmio')+'</em></div>').join('')+'</div>'+btn(icon('list-checks')+'Dar novas tarefas',()=>turma44('tarefas'),'gold')+btn('Fechar',()=>D.close(),''))
}
// A catequista pode acompanhar a família no lugar do padre.
function manda44(c){const g=h44().g.cecilia;return g&&!g.t&&!g.folga&&nivelT44(g)>=2?btn(icon('users')+'Mandar Cecília no seu lugar',()=>{const en=s.ch.energy;paga41(c,{est:Math.min(3,nivelT44(g)-1),pulou:1});s.ch.energy=en;g.xp++;sound15('good');save();D.close();visita39?.J.pinta?.();note('Cecília foi ajudar a família com o catecismo.')},''):''}
/* ---------- A escola e a Kombi ---------- */
const precoKombi44=()=>discount14(650)
function escola44(){
 if(!feito43('escola')&&!livre13())return card('Aula até o meio-dia','Muitas crianças da roça chegam a pé, já cansadas.')
 const n=h44().feitas.escola||0
 return !s.ch.kombi44?card('As crianças vêm a pé','São seis quilômetros de estrada. Uma Kombi usada resolveria.')+btn(icon('bus')+'Comprar a Kombi • '+cash(precoKombi44()),()=>{const c=precoKombi44();if(!canPay(c))return note('Faltam '+cash(c-s.funds)+'.');spend(c);s.ch.kombi44=s.day;h44().dia=-1;sound15('level');save();note('A Kombi é da capela. Agora falta um motorista.');lugarAbre44('escola',visita39?.J)},'gold')
 :card('A Kombi da capela',n?n+(n===1?' viagem feita':' viagens feitas')+'. As crianças vão rezando o terço no caminho.':'Falta mandar o motorista na primeira viagem.')+btn(icon('users')+(h44().g.ademar?'Dar tarefa ao motorista':'Contratar o motorista'),()=>turma44(h44().g.ademar?'tarefas':'gente'),'gold')
}
Object.assign(DIAL43,{
 escola:{quem:'Clara Nunes',papel:'Mãe de três crianças',voz:372,nos:{
 inicio:{f:['Salve Maria, padre. Os meus três saem de casa às cinco para chegar à escola. São seis quilômetros a pé.','Ontem o pequeno dormiu em cima do caderno. Eu não sei mais o que fazer.'],r:[['E as outras famílias da estrada?','outras'],['A capela podia ter uma condução.','kombi']]},
 outras:{f:'São onze crianças ao todo. Quando chove, ninguém vai.',r:[['Onze! Então vale a pena uma Kombi.','kombi']]},
 kombi:{f:'Uma Kombi? O Ademar foi motorista de ônibus a vida inteira. Está parado, em casa, triste que só.',r:[['Fale com ele. Eu cuido da Kombi.','fim',da43(8,4)],['Vou pedir a São Cristóvão que ajude na compra.','fim',da43(6,6)]]},
 fim:{f:'O senhor encontra a Kombi à venda lá na porta da escola. E o Ademar vive na praça.',r:[['Salve Maria, Clara. Até amanhã!',null]]}}}})
EV43.push({id:'escola',se:()=>s.own&&ready()&&casaMissas43()>=3&&level()>=3,d:'As crianças andam seis quilômetros até a escola'})
// A Kombi fica parada perto da entrada da chácara.
let kombi44=null
const rebuild44=rebuild;rebuild=function(){kombi44=null;rebuild44();if(room||yard()||studio||!root||!s.ch?.kombi44)return;const [x,z]=door(),p=[[7,5.4],[-7,5.4],[8.5,2],[-8.5,2],[6,7.4],[-6,7.4]].map(([a,b])=>[x+a,z+b]).find(([X,Z])=>[[0,0],[1.6,0],[-1.6,0],[0,1.4],[0,-1.4]].every(([a,b])=>!blocked(X+a,Z+b)));if(!p)return;kombi44=van44(1);kombi44.position.set(p[0],floor9(...p)+.02,p[1]);kombi44.rotation.y=1.2;root.add(kombi44)}

trilhas41.cidade=['A cidade','map-pinned']
MIS41.push(
 {id:'z1',t:'cidade',n:'Um passeio pela cidade',d:'A chácara fica afastada. Na cidade estão o mercado, a Santa Casa, a escola e as casas dos fiéis.',se:()=>s.own&&ready(),pa:[['Vá ao mercado e compre o material da Missa',()=>s.ch.compra44!=null,()=>cidade44()]],pr:[60,30,5]},
 {id:'z2',t:'cidade',n:'Seis quilômetros a pé',d:'Clara contou que as crianças da estrada andam duas horas até a escola.',se:()=>feito43('escola'),pa:[['Compre a Kombi, na porta da escola',()=>!!s.ch.kombi44,()=>cidade44()],['Contrate um motorista na praça',()=>!!h44().g.ademar,()=>turma44('gente'),['.shop15 button']],meta41('Mande levar as crianças 3 vezes',()=>h44().feitas.escola,3,()=>turma44('tarefas'),['Escolher quem vai'])],pr:[250,90,15]},
 {id:'z3',t:'cidade',n:'Gente de confiança',d:'Ninguém faz tudo sozinho. Quem trabalha para a capela aprende e melhora.',se:()=>Object.keys(h44().g).length>0,pa:[['Tenha dois ajudantes',()=>Object.keys(h44().g).length>1,()=>turma44('gente')],meta41('Cumpra 6 tarefas com os ajudantes',()=>cont41().tarefas,6,()=>turma44('tarefas')),['Leve um ajudante ao nível 3',()=>Object.values(h44().g).some(g=>nivelT44(g)>=3),()=>turma44('gente')]],pr:[180,90,14]})
