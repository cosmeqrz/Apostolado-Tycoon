// Habilidades: cada ponto da árvore abre a sua própria subárvore, com três etapas de três graças.
// Cada graça pede três passos. Uma etapa completa aumenta em 1 o nível da habilidade.
const ramos27={
 voice:[['pen-line','Caligrafia clara'],['newspaper','Boletim do domingo'],['pin','Quadro de avisos'],['spell-check','Correção do texto'],['type','Bom título'],['file-text','Folheto da novena'],['radio','Programa de rádio'],['newspaper','Coluna no jornal'],['library','Boa biblioteca']],
 charm:[['contact','Guardar os nomes'],['ear','Ouvir com calma'],['house','Bênção das casas'],['bed','Visita aos enfermos'],['heart-handshake','Consolo dos aflitos'],['circle-dot','Terço em família'],['compass','Direção espiritual'],['handshake','Reconciliar vizinhos'],['search','Buscar a ovelha perdida']],
 study:[['book','Catecismo Romano'],['book-open','História Sagrada'],['languages','Latim da Missa'],['scroll','Vida dos santos'],['feather','Padres da Igreja'],['list-checks','Rubricas'],['library','Suma Teológica'],['scale','Casos de consciência'],['mountain','Retiro do clero']],
 vigor:[['sunrise','Levantar cedo'],['book-marked','Breviário em dia'],['soup','Mesa simples'],['calendar-days','Jejum das Têmporas'],['footprints','Caminhadas'],['moon','Descanso em ordem'],['flame','Vigílias'],['shield','Mortificação'],['mountain','Exercícios de Santo Inácio']],
 honra:[['shield','Silêncio e oração'],['handshake','Resposta mansa'],['users','Testemunho dos fiéis'],['book-open','Exemplo dos santos'],['mail','Carta aberta'],['house','Portas abertas'],['scale','Verdade com caridade'],['heart-handshake','Perdoar quem ofende'],['crown','Bom nome']],
 mentor:[['mic','Voz firme'],['notebook-pen','Roteiro do sermão'],['message-circle','Boa dicção'],['book-open','Explicar o Evangelho'],['star','Exemplos dos santos'],['clock','Sermão breve'],['cross','Sermões da Quaresma'],['route','Santas missões'],['calendar-heart','Tríduo da padroeira']],
 bond:[['book-open','Ensinar os ignorantes'],['message-circle','Dar bom conselho'],['handshake','Corrigir com doçura'],['heart-handshake','Perdoar as injúrias'],['hand-heart','Consolar os aflitos'],['shield','Sofrer com paciência'],['heart','Rogar pelas almas'],['bed','Visitar os enfermos'],['compass','Levar almas a Cristo']],
 hands:[['book-user','Livro dos irmãos'],['medal','Fita e medalha'],['calendar-check','Reunião do mês'],['clipboard-list','Escala de serviço'],['hammer','Mutirões'],['sparkles','Zelo das alfaias'],['church','Andor da procissão'],['shield','Guarda de honra'],['party-popper','Festa da padroeira']],
 care:[['wrench','Ferramentas em ordem'],['sprout','Horta'],['house','Telhado sem goteira'],['fence','Cerca nova'],['droplets','Poço limpo'],['apple','Pomar'],['wheat','Celeiro cheio'],['hammer','Oficina'],['notebook-pen','Contas no livro']],
 calling:[['bell','Escola de acólitos'],['heart','Oração pelas vocações'],['languages','Primeiro latim'],['school','Dia no seminário'],['message-circle','Conversa com os pais'],['hand-heart','Padrinhos'],['mountain','Retiro vocacional'],['coins','Bolsa do seminário'],['scissors','Primeira tonsura']],
 team:[['user-check','Escolher bem'],['graduation-cap','Ensinar o ofício'],['clock','Horário certo'],['list-checks','Dividir tarefas'],['repeat','Substitutos'],['notebook-pen','Caderno de encargos'],['award','Mestre de ofício'],['handshake','Confiança'],['hammer','Oficina própria']]}
const etapas27=['Primeira etapa','Segunda etapa','Terceira etapa']
// Passos dados em cada graça. Quem já tinha níveis nas versões antigas conserva todos eles.
function ramo27(id){
 const a=story14();a.ramos??={};const r=a.ramos[id]??=Array(9).fill(0)
 for(let i=0;i<3*Math.min(3,rank14(id));i++)r[i]=3
 return r
}
const etapa27=k=>Math.floor(k/3),cheia27=(r,e)=>r.slice(e*3,e*3+3).every(v=>v===3)
const passos27=id=>ramo27(id).reduce((a,b)=>a+b,0)
// Cada graça completa deixa as próximas um pouco mais caras.
const custo27=(i,k)=>Math.round([[20,30,40],[6,9,13]][i][etapa27(k)]*(1+[.06,.09][i]*completas27(i)))
const aberta27=(i,id)=>livre13()||solta43k(id)&&trees14[i].find(t=>t[0]===id).slice(3).every(k=>rank14(k))
// Uma graça abre quando a de cima está completa e a etapa anterior terminou.
const livreK27=(i,id,k)=>aberta27(i,id)&&(k<3||cheia27(ramo27(id),etapa27(k)-1))
const completas27=i=>trees14[i].reduce((n,[id])=>n+ramo27(id).filter(v=>v===3).length,0)
// Só avisa quando dá para completar uma graça inteira.
const canGrow15=()=>livre13()?0:[0,1].reduce((n,i)=>n+trees14[i].filter(([id])=>ramo27(id).some((v,k)=>v<3&&livreK27(i,id,k)&&pool15(i)>=(3-v)*custo27(i,k))).length,0)
let dentro27=null,graca27={}
const xy27=k=>[18+32*(k%3),[13,45,77][etapa27(k)]]
const moeda27=i=>i?' pontos':' XP'

function progress15(tab=progressTab15,ramo=null){
 if(typeof tab!=='number')tab=progressTab15
 progressTab15=tab;dentro27=ramo;const a=story14()
 const abas='<div class=seg15>'+['Padre','Fiéis','Auxiliares'].map((n,j)=>btn(n,()=>progress15(j),j===tab?'on':'')).join('')+'</div>'
 if(tab===2)return sheet15('v15-progress','Progresso',abas+staff15())
 const saldo='<div class=pool15><span>'+icon(tab?'heart':'sparkles')+'<b>'+(livre13()?'∞':pool15(tab))+'</b>'+(tab?'pontos dos fiéis':'XP')+(devLigado27()?'<em class=dev27>×'+VEZES_DEV+'</em>':'')+'</span>'+(tab?'<small>'+a.vocations.length+' com vocação</small>':levelBar15())+'</div>'
 if(ramo)return sheet15('v15-progress','Progresso',saldo+subarvore27(tab,ramo))
 const tree=trees14[tab],pos=spots15[tab]
 const linhas=tree.flatMap(([id,,,...needs])=>needs.map(k=>'<path class="'+(rank14(k)?'on':'')+'" d="M'+pos[k][0]+' '+pos[k][1]+' C'+pos[k][0]+' '+(pos[k][1]+pos[id][1])/2+' '+pos[id][0]+' '+(pos[k][1]+pos[id][1])/2+' '+pos[id][0]+' '+pos[id][1]+'"/>')).join('')
 let html=abas+saldo+'<div class="tree15 t'+tab+'"><svg viewBox="0 0 100 100" preserveAspectRatio="none">'+linhas+'</svg>'+tree.map(t=>{
 const [id,nome]=t,r=rank14(id),tranca=!aberta27(tab,id),pode=!livre13()&&ramo27(id).some((v,k)=>v<3&&livreK27(tab,id,k)&&pool15(tab)>=(3-v)*custo27(tab,k))
 return '<div class="node15 raiz27" style="left:'+pos[id][0]+'%;top:'+pos[id][1]+'%;--p:'+Math.round(passos27(id)/27*100)+'">'+btn(icon(tranca?'lock':glyph15[id])+'<i>'+[0,1,2].map(k=>'<u class="'+(k<r?'on':'')+'"></u>').join('')+'</i>',()=>{sound15('tick');progress15(tab,id)},(tranca?'lock ':'')+(r?'has ':'')+(pode?'can':''))+'<span>'+nome+'</span></div>'
 }).join('')+'</div>'
 html+='<div class="info15 dica27"><p>'+icon('mouse-pointer-click')+'Toque em um ponto para abrir a árvore dele. Cada árvore tem 9 graças, e cada 3 graças completas sobem um nível.</p><small>'+completas27(tab)+' de '+9*trees14[tab].length+' graças completas • '+(tab?'cada uma aumenta 1% da renda da chácara':'cada uma aumenta 1 de energia máxima')+'</small></div>'
 sheet15('v15-progress','Progresso',html)
}
function subarvore27(i,id){
 const [,nome,texto,...needs]=trees14[i].find(t=>t[0]===id),r=ramo27(id),nivel=rank14(id),falta=needs.filter(k=>!rank14(k)).map(k=>trees14[i].find(n=>n[0]===k)[1])
 let sel=graca27[id];if(sel==null||r[sel]===3&&r.some((v,k)=>v<3&&livreK27(i,id,k)))sel=graca27[id]=Math.max(0,r.findIndex(v=>v<3))
 let linhas=''
 for(let k=0;k<6;k++)linhas+='<path class="'+(r[k]===3&&cheia27(r,etapa27(k))?'on':'')+'" d="M'+xy27(k)[0]+' '+xy27(k)[1]+'V'+xy27(k+3)[1]+'"/>'
 for(let e=0;e<3;e++)linhas+='<path class="'+(cheia27(r,e)?'on':'')+'" d="M'+xy27(e*3)[0]+' '+xy27(e*3)[1]+'H'+xy27(e*3+2)[0]+'"/>'
 let html='<div class=topo27>'+btn(icon('arrow-left')+'Voltar',()=>progress15(i),'volta27')+'<div><h3>'+icon(glyph15[id])+nome+'</h3><small>Nível '+nivel+' de 3 • '+passos27(id)+' de 27 passos</small></div></div><progress class=barra27 max=27 value='+passos27(id)+'></progress>'
 html+='<div class="tree15 sub27 t'+i+'"><svg viewBox="0 0 100 100" preserveAspectRatio="none">'+linhas+'</svg>'+ramos27[id].map(([ic,n],k)=>{
 const [x,y]=xy27(k),ok=livreK27(i,id,k),pode=ok&&r[k]<3&&!livre13()&&pool15(i)>=custo27(i,k)
 return '<div class=node15 style="left:'+x+'%;top:'+y+'%">'+btn(icon(ok||r[k]?ic:'lock')+'<i>'+[0,1,2].map(q=>'<u class="'+(q<r[k]?'on':'')+'"></u>').join('')+'</i>',()=>{graca27[id]=k;sound15('tick');progress15(i,id)},(sel===k?'sel ':'')+(ok?'':'lock ')+(r[k]===3?'has ':r[k]?'meio27 ':'')+(pode?'can':''))+'<span>'+n+'</span></div>'
 }).join('')+'</div>'
 const c=custo27(i,sel),resta=3-r[sel],tem=livre13()||pool15(i)>=c,todos=livre13()||pool15(i)>=c*resta
 html+='<div class=info15><div class=row><h3>'+ramos27[id][sel][1]+'</h3><small>'+etapas27[etapa27(sel)]+' • '+r[sel]+' de 3 passos</small></div><p>'+texto+' O nível sobe quando as três graças da etapa estão completas.</p>'
 if(!resta)html+='<b class=max15>'+icon('check')+(nivel===3?'Habilidade completa':'Graça completa')+'</b>'
 else if(!solta43k(id))html+='<p class=warn15>'+icon('lock')+'Abre com a história: '+abre43[id][0].replace(/^./,c=>c.toLowerCase())+'.</p>'
 else if(falta.length&&!livre13())html+='<p class=warn15>'+icon('lock')+'Antes, complete a primeira etapa de '+falta.join(' e ')+'.</p>'
 else if(!livreK27(i,id,sel))html+='<p class=warn15>'+icon('lock')+'Antes, complete a '+etapas27[etapa27(sel)-1].toLowerCase()+'.</p>'
 else html+='<div class=acoes27>'+btn(tem?'Evoluir • '+c+moeda27(i):'Faltam '+(c-pool15(i))+moeda27(i),()=>learn15(i,id,sel,1),tem?'gold':'off15')+(resta>1&&todos?btn('Completar • '+c*resta+moeda27(i),()=>learn15(i,id,sel,resta),''):'')+'</div>'
 return html+'</div>'
}
function learn15(i,id,k,n=1){
 const a=story14(),r=ramo27(id),antes=rank14(id);n=Math.min(n,3-r[k]);const custo=custo27(i,k)*n
 if(n<1||!livreK27(i,id,k))return
 if(!livre13()&&pool15(i)<custo)return note(i?'Faça visitas para ganhar pontos.':'Celebre a Missa e faça visitas para ganhar XP.')
 if(!livre13())a.spent[i]+=custo
 r[k]+=n;let nivel=0;while(nivel<3&&cheia27(r,nivel))nivel++
 a.skills[id]=Math.max(antes,nivel);const subiu=nivel>antes
 if(r[k]===3&&!i)s.ch.energy+=1
 if(subiu){if(id==='vigor')s.ch.energy+=15;if(id==='calling')candidates14();volunteers14()}
 save();hud();sound15(subiu?'level':r[k]===3?'good':'coin');progress15(i,id)
 D.querySelector('.node15 .sel')?.classList.add('burst15')
 if(subiu)note(trees14[i].find(t=>t[0]===id)[1]+' chegou ao nível '+nivel+'!')
}
