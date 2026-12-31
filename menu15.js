// Tela inicial: missão, recursos e poucos botões. Cada botão abre uma janelinha no próprio lugar.
let pop15=''
const levelBar15=()=>'<div class=lvl15><b>Grau '+level()+'</b><progress max='+passo47().max+' value="'+passo47().tem+'"></progress><small>Faltam '+passo47().falta+' de zelo</small></div>'
function goals14(){
 let a=story14()
 if(!s.own&&s.masses)return ['Juntar a entrada da chácara',cash(s.funds)+' de '+cash(entrada14()),canPay(entrada14())?proposal:today('rota')?nextDay:raiseMenu,s.funds/entrada14(),canPay(entrada14())?'Falar com Helena':today('rota')?'Avançar o dia':'Visitar famílias']
 if(a.arrears)return ['Parcela em atraso',cash(a.arrears)+' em aberto',property14,0,'Ver dívida']
 if(s.own&&!ready()){let c=custo43();return ['Reformar a casinha','Etapa '+(s.ch.rep+1)+' de 3 • '+cash(c),canPay(c)?repair:today('rota')?nextDay:raiseMenu,s.ch.rep/3,canPay(c)?'Reformar':today('rota')?'Avançar o dia':'Visitar famílias']}
 if(a.invited&&!s.ch.media.active)return ['Uma mensagem de Miguel','Ele quer gravar os sermões',()=>phone15('rede'),null,'Abrir o celular']
 if(s.ch.media.active&&s.ch.media.draft)return ['Vídeo pronto','Falta publicar no perfil',()=>phone15('rede'),null,'Publicar']
}
function target(){
 if(required())return [special()==='Missa do dia'?'Missa das '+hours15[massAt15().h]:special()+' • '+hours15[massAt15().h],'Cerca de '+turnout()+' fiéis',services,null,'Celebrar']
 let goal=goals14();if(goal)return goal
 if(s.day>0&&!today('rota'))return ['Visitar as famílias',designPlan().requests.length+' famílias esperam por você',raiseMenu,null,'Ver pedidos']
 if(unread())return ['Mensagens novas',unread()+(unread()===1?' conversa':' conversas')+' sem resposta',()=>phone15('msg'),null,'Responder']
 if(story14().debt)return ['Quitar a chácara','Restam '+cash(story14().debt),nextDay,1-story14().debt/total14(),'Avançar o dia']
 return ['Dia concluído','Amanhã há novos pedidos',nextDay,null,'Avançar o dia']
}
function chapterHUD(){
 // Com uma janela aberta, os botões dela ainda usam esta lista.
 if(!D.open)callbacks=[]
 pop15='';panel.hidden=true
 let [title,desc,fn,pct,cta]=target(),c=s.ch,h=hourNow15(),part=h<6||h>=18?'moon':h<8?'sunrise':h>=16.5?'sunset':'sun'
 let inHouse=story14().house&&!ready(),place=yard()?'Quintal dos pais':room?(inHouse?'Casinha de Helena':'Capela '+(typeof padroeiro45==='function'?padroeiro45().n:'Santa Luzia')):'Chácara Santa Luzia'

 let duties=(required()?1:0)+visitas41().length
 let points=canGrow15()
 $('#hud').innerHTML=Painel29.painel({title,desc,fn,pct,cta,c,part,place,duties,points,inHouse})
 icons();light15();dirty=true
}
function dock15(k){
 sound15('tick')
 if(pop15&&pop15!==k)closePop15()
 if(k==='agenda')return planner()
 if(k==='fone')return phone15()
 if(k==='progresso')return progress15()
 if(k==='caixa')return accounts()
 if(k==='dia')return nextDay()
 let el=$('#pop15')
 if(pop15===k)return closePop15()
 pop15=k
 let row=(ic,t,d,f,cls='')=>btn(icon(ic)+'<span><b>'+t+'</b>'+(d?'<small>'+d+'</small>':'')+'</span>'+(cls==='lock'?icon('lock'):cls==='ok'?icon('check'):''),()=>{closePop15();f()},'row15 '+cls),html=''
 if(k==='padre'){
 html='<div class=who15>'+Elenco.retrato(Elenco.estado().padre,'big')+'<div><b>Padre Antônio</b>'+levelBar15()+'</div></div>'
 html+=required()?row('church','Celebrar a Missa',(special()==='Missa do dia'?'Hoje':special())+' às '+hours15[massAt15().h],services,'hot'):today('missa')?row('church','Missa de hoje','Celebrada',planner,'ok'):row('church','Missa','Só aos domingos, por enquanto',planner,'lock')
 {const v=visitas41().length,p=abertos41().length;html+=v?row('route','Sair para as visitas',v===1?'1 marcada para hoje':v+' marcadas para hoje',raiseMenu,'hot'):row('route','Visitas',p?p===1?'1 pedido para marcar':p+' pedidos para marcar':'Nenhuma para hoje',raiseMenu,p?'hot':'')}
 if(s.own||s.masses)html+=row('map-pinned','Ir à cidade','Mercado, Santa Casa, escola e casas',()=>cidade44())
 if(ready()||livre13()){const g=Object.values(h44().g),n=g.filter(q=>!q.t).length;html+=row('users','Ajudantes',g.length?n?n+(n===1?' livre para uma tarefa':' livres para tarefas'):'Todos em serviço':'Ninguém contratado',()=>turma44(),n?'hot':'')}
 html+=linhas45(row)
 html+=row('calendar-plus','Marcar compromisso','Aula, palestra, festa ou retiro',()=>{novoC41=null;pick41=null;compromisso41({})})
 if(s.ch.faxina)html+=row('sparkles','Limpeza da capela',nAjuda22(s.ch.faxina.n),()=>room||chapterDoor(),'hot')
 else if(podeLimpar22())html+=row('sparkles','Limpar a capela',nAjuda22(ajudantes22()),comeca22,'hot')
 else if(limpa22()&&s.day%7===6)html+=row('sparkles','Limpar a capela','Pronta para o domingo',()=>note('A capela já está limpa.'),'ok')
 if(exposto27())html+=row('sun','Bênção do Santíssimo','Abençoar e recolher ao sacrário',repoe27,'hot')
 else if(podeExpor27())html+=row('sun','Expor o Santíssimo','Todos genuflectem com os dois joelhos',expoe27)
 if(altarSimples18())html+=row('image','Altar portátil','Escolher as pinturas das sacras',()=>Galeria26.abre())
 html+=row('shirt','Guarda-roupa','Aparência e casulas',()=>Elenco.armario())
 html+=row('users','Famílias',present16()+' de '+s.flock+' estão aqui agora',()=>families())
 }else{
 let build=(ic,t,d,f)=>s.ch.finished||livre13()?row(ic,t,d,f):''
 html='<h3>O que vamos construir?</h3>'
 if(!s.own)html+=row('house','Chácara de Helena','Entrada de '+cash(entrada14()),proposal,'hot')
 else if(!ready())html+=row('hammer','Reformar a casinha','Etapa '+(s.ch.rep+1)+' de 3',repair,'hot')
 else html+=row('trees','Parte externa','Casas, jardins e caminhos',()=>open11('out','objects'))+row('armchair','Dentro da igreja','Bancos, imagens e quadros',()=>open11('in','objects'))+(story14().house?row('church','Reformar a igreja','Trocar a casinha pela capela nova',()=>reforma27('roof'))+row('cross','O altar','Precisa reformar a igreja',altarMenu,'lock'):row('church','Reformar a igreja','Tamanho, telhado e torres',()=>open11('roof'))+row('cross','O altar','Retábulo, castiçais e flores',altarMenu))+row('wand-sparkles','Gerar uma igreja','Escolha o que ela tem e o valor',()=>gerador33(),story14().house?'hot':'')+row('map','Terrenos vizinhos',s.land.length+' de 3 comprados',landMenu)
 if(s.own&&story14().debt)html+=row('file-text','Parcelas da chácara','Restam '+cash(story14().debt),property14)
 }
 el.innerHTML=html;el.hidden=false;el.className='pop15 '+k
 for(let b of document.querySelectorAll('.dk15'))b.classList.toggle('on',b.dataset.pop===k)
 placePop29()
 icons()
}
function placePop29(){
 const el=$('#pop15'),k=pop15
 if(!k||!el||el.hidden)return
 let r=document.querySelector('[data-pop="'+k+'"]').getBoundingClientRect(),w=el.offsetWidth
 el.style.left=clamp(r.left+r.width/2-w/2,8,innerWidth-w-8)+'px';el.style.bottom=innerHeight-r.top+12+'px'
 el.style.setProperty('--at',clamp(r.left+r.width/2-parseFloat(el.style.left),18,w-18)+'px')
}
window.addEventListener('resize',placePop29)
function closePop15(){
 pop15='';let el=$('#pop15');if(el)el.hidden=true
 for(let b of document.querySelectorAll('.dk15'))b.classList.remove('on')
}
game.addEventListener('pointerdown',()=>{if(pop15)closePop15()})
window.addEventListener('keydown',e=>{if(e.code==='Escape'&&pop15)closePop15()})
function buildMenu11(){if(!pop15)dock15('obra')}

// Progresso: árvores de habilidades desenhadas como árvore.
const spots15=[{voice:[28,22],study:[72,22],charm:[13,58],mentor:[50,58],vigor:[87,58],honra:[50,88]},{bond:[50,15],hands:[30,47],calling:[78,47],care:[14,79],team:[48,79]}]
const glyph15={voice:'mic',charm:'heart',study:'book-open',vigor:'zap',mentor:'megaphone',honra:'shield-check',bond:'handshake',hands:'hand-heart',care:'sprout',calling:'church',team:'users'}
let progressTab15=0
const pool15=i=>[s.ch.xp,s.ch.points][i]-story14().spent[i]
// A árvore e as subárvores ficam em habilidades27.js.
function talents14(i=0){progress15(i)}
function chapter14(){progress15()}
function staffMenu14(){progress15(2)}
function staff15(){
 let list=volunteers14()
 if(!list.length)return '<div class=empty15>'+icon('hand-heart')+'<p>Ainda não há auxiliares. Evolua Caridade e depois Confraria na árvore dos fiéis.</p>'+btn('Ver a árvore dos fiéis',()=>{progress15(1,rank14('bond')?'hands':'bond')},'gold')+'</div>'
 return '<div class=facts15><span>'+icon('coins')+'<b>+'+staff14(0)*2+'%</b>nas visitas</span><span>'+icon('sprout')+'<b>+'+staff14(1)*2+'%</b>na produção</span><span>'+icon('smartphone')+'<b>+'+staff14(2)+'</b>na divulgação</span></div>'+list.map(h=>'<div class=vol15>'+avatar15(s.ch.people[h.id].name)+'<b>'+s.ch.people[h.id].name+'</b><div>'+['coins','sprout','smartphone'].map((ic,i)=>btn(icon(ic),()=>{h.job=i;save();progress15(2)},h.job===i?'on':'')).join('')+'</div></div>').join('')
}
const initials15=n=>n.split(' ').map(w=>w[0]).join('')
const tint15=n=>'hsl('+([...n].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7)%360)+' 34% 45%)'
const avatar15=ElencoAvatar
function ElencoAvatar(n,cls=''){return Elenco.avatar(n,cls)}
const mood15b=v=>v>=70?'smile':v>=35?'meh':'frown'

function families(selecting=false){
 let ch=s.ch
 if(selecting)return crew15()
 let rows=ch.people.map((p,i)=>({p,i})).sort((a,b)=>b.p.spirit-a.p.spirit)
 sheet15('v15-people','Famílias','<div class=facts15><span><b>'+s.flock+'</b>fiéis</span><span><b>'+mean()+'%</b>fervor médio</span><span><b>'+ch.points+'</b>pontos</span></div>'+progresso26()+'<input class=search placeholder="Buscar pelo nome"  oninput="filterPeople(this.value)"><div class=people15 data-keep=people>'+rows.map(({p,i})=>'<button data-id="'+i+'" class=parishioner onclick="choose('+i+',false)">'+avatar15(p.name)+'<span><b>'+p.name+'</b><small>'+(ch.volta26.ativos.includes(i)?'De volta':'Ainda ausente')+' · '+(p.server?'Acólito':p.visits?p.visits+(p.visits===1?' visita':' visitas'):'Ainda sem visita')+'</small></span><span class=heart15><progress value='+p.spirit+' max=100></progress>'+p.spirit+'%</span></button>').join('')+'</div>')
}
function filterPeople(v){for(let e of D.querySelectorAll('.parishioner'))e.hidden=!s.ch.people[e.dataset.id].name.toLowerCase().includes(v.toLowerCase())}
function choose(i,selecting){
 let ch=s.ch,p=ch.people[i]
 if(!selecting)return sheet15('v15-small',p.name,'<div class="who15 ficha31">'+avatar15(p.name,'big')+'<div><b>'+(p.server?'Acólito':'Família do apostolado')+'</b><div class=lvl15><b>Ânimo</b><progress max=100 value='+p.spirit+'></progress></div></div></div>'+card(p.visits+(p.visits===1?' visita recebida':' visitas recebidas'),'Visitas, mensagens e bons sermões aumentam o fervor das famílias.')+btn('Voltar às famílias',()=>families()))
 if(!p.server)return
 if(ch.crew.includes(i))ch.crew=ch.crew.filter(k=>k!==i);else if(ch.crew.length<rite().servers)ch.crew.push(i);else return note('Os acólitos já estão escolhidos.')
 sound15('tick');save();crew15()
}
// Serviço do altar: apenas os homens formados aparecem para escolha.
function crew15(){
 let ch=s.ch,n=rite().servers;D.classList.remove('ritual')
 ch.crew=ch.crew.filter(i=>ch.people[i].server).slice(0,n)
 let full=ch.crew.length===n
 sheet15('v15-crew','Quem serve ao altar?','<p class=lead15>Escolha '+n+' acólitos. Cada um recebe um ofício, na ordem da escolha.</p>'+(s.form===2?'<div class=padres17>'+Elenco.visitantes.map(v=>'<span>'+Elenco.retrato(v.p)+'<b>'+v.curto+'</b><small>'+v.oficio+'</small></span>').join('')+'</div>':'')+'<div class=crew15>'+acolytes15.map((i,k)=>{let p=ch.people[i],on=ch.crew.includes(i);return '<button data-id="'+i+'" class="parishioner '+(on?'on':'')+'" '+(p.server?'':'disabled')+' onclick="choose('+i+',true)">'+Elenco.retrato(Elenco.fiel(i))+'<b>'+p.name.split(' ')[0]+'</b><small>'+(on?oficios17[s.form||0][ch.crew.indexOf(i)]:p.server?p.spirit+'% de fervor':'Nível '+nivelAcolito17(k))+'</small></button>'}).join('')+'</div><button id=vest class="gold" onclick="altar17()" '+(full?'':'disabled')+'>'+(full?'Preparar o altar':'Faltam '+(n-ch.crew.length))+'</button>')
}

function accounts(){
 let amounts=invoices(),names=contas43.map(c=>c[0]),glyph=contas43.map(c=>c[1]),total=sum8(amounts),max=Math.max(1,...amounts)
 let days=Array.from({length:7},(_,i)=>s.day-6+i),got=days.map(d=>d<0?0:s.ch.journal[d]?.donation||0),top=Math.max(1,...got),left=new Date(date().getFullYear(),date().getMonth()+1,0).getDate()-date().getDate()
 sheet15('v15-money','Finanças','<div class=balance15><small>Em caixa</small><b>'+(livre13()?'∞':cash(s.funds))+'</b><span>'+(income()?'+'+cash(income())+' por dia da chácara':'Visitas e Missas enchem o caixa')+'</span></div>'+
 '<section class=box15><h3>Esmolas dos últimos dias</h3><div class=bars15>'+days.map((d,i)=>'<span><em>'+(got[i]||'')+'</em><i style="height:'+Math.round(4+got[i]/top*52)+'px" class="'+(got[i]?'':'zero')+'"></i><small>'+(d<0?'':weekNames15[d%7])+'</small></span>').join('')+'</div></section>'+
 '<section class=box15><div class=row><h3>Contas do mês</h3><b>'+cash(total)+'</b></div>'+names.map((n,i)=>amounts[i]?'<div class=bill15>'+icon(glyph[i])+'<span>'+n+'</span><i><u style="width:'+Math.round(amounts[i]/max*100)+'%"></u></i><b>'+cash(amounts[i])+'</b></div>':'').join('')+'<small class=due15>'+(left?'Débito em '+left+(left===1?' dia':' dias'):'Débito hoje, ao fim do dia')+'</small></section>'+
 (s.own?'<section class=box15><div class=row><h3>Chácara</h3><b>'+(story14().debt?'Restam '+cash(story14().debt):'Quitada')+'</b></div>'+(story14().debt?'<progress max='+total14()+' value="'+(total14()-story14().debt)+'"></progress>'+btn('Pagar parcelas',property14,''):'')+'</section>':btn(icon('house')+'Proposta da chácara',proposal,'')))
}
