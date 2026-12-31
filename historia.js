const date=(i=s.day)=>new Date(2026,2,15+i,12),fmt=i=>date(i).toLocaleDateString('pt-BR',{weekday:'short',day:'numeric',month:'short'}),special=()=>eventAt(s.day),price=4800

function objective(){

 if(!s.story)return ['Prólogo • 100 fiéis','Um apostolado sem teto','O padre perdeu a casa e o lugar onde celebrava. Dona Helena tem uma proposta.','Ouvir a proposta',offer]

 if(!s.seen)return ['Capítulo 1','A chave da capela','Helena autorizou a visita. Entre e veja o que pode ser recuperado.','Entrar na capela',enter]

 if(!s.own&&canPay(price))return ['Escritura','A meta foi atingida','Helena está pronta para assinar a escritura.','Comprar a chácara',offer]

 if(special()&&!today('missa'))return ['Hoje • '+special(),today('conf')?'A igreja vai abrir':'Antes da Missa',today('conf')?'Prepare a capela para os fiéis.':'Atenda as confissões antes da Missa.','Iniciar atendimento',services]

 if(!s.own)return ['Capítulo 1 • Arrecadação','Uma casa para os 100',cash(s.funds)+' de '+cash(price)+' reunidos.',canPay(price)?'Comprar a chácara':'Organizar campanha',canPay(price)?offer:funds]

 if(!s.stage)return ['Capítulo 2','Restaurar a capela','Reforme o telhado e amplie a capela para instalar uma sacristia.','Ver a reforma',upgrade]

 if(!s.altar)return ['Capítulo 2','O altar da capela','Escolha o novo acabamento e os castiçais.','Restaurar o altar',altarMenu]

 if(capacity()<100)return ['Capítulo 3','Lugar para todos',capacity()+' de 100 lugares. Organize os bancos sem fechar o corredor.','Organizar os bancos',()=>{if(!room)transition();catalog()}]

 return ['Chácara Santa Luzia','Próximos passos','Expanda o terreno ou prepare a próxima festa do apostolado.','Consultar agenda',calendar]

}

function hud(){if(!tool)return chapterHUD();

 if(!panel.hidden)panel.hidden=true;callbacks=[];let q=objective(),a=church(),[w,d]=half(),ic=(i,t,f)=>btn(icon(i)+t,f,''),tag=(x,y,z,t,f,c='navy')=>'<button class="tag '+c+'" data-p="'+[x,y,z].join(',')+'" onclick="callbacks['+(callbacks.push(f)-1)+']()">'+t+'</button>'

 let out='<header>'+btn(icon(room?'church':'trees')+'<div><h3>'+(room?levels[s.stage]:'Santa Luzia')+'</h3><small>'+(room?capacity()+' lugares':s.own?'Chácara • '+area()+' m²':'Chácara à venda')+'</small></div>',room?upgrade:offer,'navy flex')+btn(icon('calendar-days')+'<div><small>Dia '+(s.day+1)+(special()?' • Missa':'')+'</small><b>'+fmt()+'</b></div>'+icon('chevron-right'),calendar,'paper flex')+btn('<span>'+icon('users')+'<b>'+s.flock+'</b><small>Fiéis</small></span><span>'+icon('coins')+'<b>'+(s.free?'∞':cash(s.funds))+'</b><small>Caixa</small></span><span class=extra>'+icon('armchair')+'<b>'+capacity()+'</b><small>Lugares</small></span>',treasury,'paper status')+'</header>'

 if(!tool){

 out+='<button class="paper brief" onclick="callbacks['+(callbacks.push(q[4])-1)+']()"><small>'+q[0]+'</small><h2>'+q[1]+'</h2><p>'+q[2]+'</p>'+(!s.own&&s.story?'<progress max=4800 value='+s.funds+'></progress>':'')+'<div class=row>'+q[3]+icon('arrow-right')+'</div></button>'

 if(!room){out+=tag(a.x-3.3,(casa20()?4.3:7.4+s.stage*1.48),a.z+1.2,icon('door-open')+'Entrar',enter,'gold')

 if(s.own)for(let i of [1,2,3])if(!s.land.includes(i)){let [l,r,t,b,name]=lots[i];out+=tag((l+r)/2,3,(t+b)/2,'+ '+name,()=>landMenu(i))}

 }else{let altar=s.items.find(a=>a.type==='altar');out+=tag(altar.x-2.4,2.15,altar.z,'Altar',altarMenu)}

 out+='<nav>'+ic(room?'trees':'door-open',room?'Sair':'Entrar',enter)+ic('hammer',room?'Mobiliar':'Construir',manage)+ic(room?'church':'map',room?'Reforma':'Terrenos',room?upgrade:landMenu)+ic('hand-coins','Campanha',funds)+ic('users','Famílias',()=>families(false))+ic('cross','Missa',services)+ic('calendar-days','Agenda',calendar)+btn(icon('sunset')+'Dormir',sleep,'chosen')+'</nav>'

 if(!s.story)out+='<div class=tip>WASD para andar • Arraste o mapa • Roda para zoom</div>'

 }else if(edit){

 out+='<div class="paper actions"><span><b>'+defs[edit.type][0]+'</b><small id=valid>'+(valid(edit)?'Posição livre':'Sem espaço')+'</small></span>'+btn(icon('rotate-cw')+'Girar',()=>{edit.r=(edit.r+1)%4;updateEdit()},'')+(edit.id>0?btn(icon('package')+'Guardar',()=>endEdit(2),''):'')+(edit.type==='banco'&&edit.id===-1?btn('Fixar + outro',repeatBench,'gold'):'')+btn(icon('check')+'Fixar',()=>endEdit(1),'green')+xbtn(()=>endEdit(0))+'</div>'

 }else out+='<div class="paper actions"><span>Toque em um objeto para movê-lo.</span>'+btn(icon('plus')+'Catálogo',catalog)+btn('Concluir',manage,'green')+'</div>'

 out+='<div class=tools>'+[['plus',()=>lens(.82)],['minus',()=>lens(1.22)],['locate-fixed',home],['settings-2',settings]].map(([i,f])=>btn(icon(i),f,'paper')).join('')+'</div>'

 $('#hud').innerHTML=out;$('#hud header').style.display=edit?'none':'';$('#hud .tools button:last-child').hidden=!!edit;icons();dirty=true

}

function area(){return [0,...s.land].reduce((n,i)=>{let [l,r,t,b]=lots[i];return n+(r-l)*(b-t)},0)}

function offer(){if(chapter())return proposal();

 if(s.own)return modal('Chácara Santa Luzia',card(area()+' m² • '+s.flock+' fiéis','O terreno e a capela pertencem ao apostolado.')+btn('Administrar terrenos',landMenu)+btn('Ver capela',()=>{if(!room)transition();else upgrade()}))

 modal('A proposta de Helena','<small>15 de março • Vale do Cedro</small><p>O imóvel alugado foi vendido. Sem moradia e sem igreja, o padre passou a noite na casa de uma família. Cem fiéis aguardam notícias.</p><div class=story>“Padre, meu pai ergueu essa capelinha. Ficou fechada por anos. Há goteiras e os bancos estão gastos. Se vocês reunirem 4.800 F, entrego a chácara ao apostolado.”</div>'+card('1.064 m² • 20 lugares iniciais','Helena permite usar a capela durante a campanha. A escritura libera as obras.')+'<progress value='+s.funds+' max=4800></progress><b>'+cash(s.funds)+' de 4.800 D</b>'+

 (canPay(price)?btn('Comprar por 4.800 D',()=>{spend(price);s.story=1;s.own=true;done('Escritura assinada. A propriedade agora é do apostolado.');modal('A primeira chave',card('Santa Luzia • 1.064 m²','Os fiéis já podem trazer bancos, reparar a capela e preparar uma casa para o padre.')+btn('Abrir o catálogo',catalog)+btn('Visitar a capela',()=>room?upgrade():transition(),''))},'gold'):'')+

 btn(room?'Começar a arrecadação':'Visitar a capela',()=>{s.story=1;done();room?funds():enter()})+btn('Organizar a campanha',()=>{s.story=1;save();hud();funds()},''))

}

function landMenu(i=0){

 if(!s.own)return offer()

 if(i>0&&!s.land.includes(i)){

 let [l,r,t,b,n,c]=lots[i];return modal(n,card((r-l)*(b-t)+' m² • '+cash(c),'A divisa será aberta e o terreno ficará disponível para construir.')+btn('Ver propriedade',()=>{if(room)transition();D.close();panel.hidden=true;position((l+r)/2,(t+b)/2);span=48},'')+btn('Comprar terreno',()=>{if(!canPay(c))return funds();spend(c);s.land.push(i);done(n+' incorporado à chácara.',true)},'gold'))}

 modal('Propriedades',card('Área atual • '+area()+' m²','As novas terras ampliam o espaço disponível ao redor da capela.')+lots.slice(1).map(([l,r,t,b,n,c],j)=>s.land.includes(j+1)?card(n,'Adquirido'):btn(n+' • '+cash(c),()=>landMenu(j+1))).join('')+btn('Reformar a capela',upgrade,''))

}

function upgrade(){open11('nave')}
function altarMenu(){open11('altar')}
function inspect(a){inspect11(a)}
function income(){return Math.round(s.items.reduce((n,a)=>n+revenue11(a),0)*(1+.08*rank14("care")+.01*completas27(1)+.02*staff14(1)))}
function treasury(){if(chapter())return stats6();modal('O apostolado',btn('Zelo, energia e estima dos fiéis',stats6,'gold')+card(s.flock+' fiéis • '+capacity()+' lugares','Missas celebradas • '+s.masses+'<br>Reserva • '+cash(s.funds)+'<br>Produção diária • '+cash(income())+'<br>Residência • '+(s.items.some(a=>a.type==='casa')?'Casa do padre':'Hospedado com uma família'))+btn('Arrecadar',funds)+btn('Controles e testes',settings,''))}

function settings(){sheet15('v15-small','Opções',btn(icon(mute15?'volume-x':'volume-2')+'Som: '+(mute15?'desligado':'ligado'),()=>{setMute15(!mute15);settings()},'')+btn(icon('users')+'Fiéis andando: '+(s.still16?'não':'sim'),()=>{s.still16=!s.still16;save();dirty=true;settings()},'')+(podeCheia31()?btn(icon('maximize')+'Tela cheia',telaCheia31,''):'')+card('Como andar',toque31?'Toque no chão para o padre andar. Arraste para mover o mapa. Use dois dedos para aproximar.':'Clique no chão ou use as setas. Arraste para mover o mapa. Use a roda ou dois dedos para aproximar.')+(DESENVOLVEDOR?btn(icon('sparkles')+'Zelo e estima ×'+VEZES_DEV+' (desenvolvedor): '+(devLigado27()?'ligado':'desligado'),()=>{s.dev10=!devLigado27();save();hud();settings()},''):'')+(dev13?card('Modo desenvolvedor','Dinheiro, energia e níveis liberados. Use F2 para voltar à campanha.'):btn(s.free?'Desligar dinheiro infinito':'Ligar dinheiro infinito',()=>{s.free=!s.free;done(s.free?'Recursos ilimitados. A compra está liberada.':'Campanha retomada.')},''))+(DESENVOLVEDOR&&s.own&&ready()&&!story14().house?btn(icon('house')+'Voltar para a casinha (desenvolvedor)',voltaCasinha27,''):'')+btn('Ferramentas de teste',()=>{D.close();open10?.()},'ghost15')+btn('Recomeçar a história',()=>{if(confirm('Apagar somente a partida da chácara?')){if(!test10)localStorage.removeItem(key);location.reload()}},''))}

function calendar(){planner()}
function sleep(){nextDay()}

function canvasGame(t,desc,h=320){

 modal(t,'<p>'+desc+'</p><canvas class=game width=720 height='+(h*2)+'></canvas><div id=score class=row></div><div id=foot></div>')

 let c=$('.game'),g=c.getContext('2d');g.scale(2,2);g.textAlign='center';g.textBaseline='middle'

 function rect(x,y,w,H,fill,r=7){g.fillStyle=fill;g.beginPath();g.roundRect(x,y,w,H,r);g.fill()}

 function text(a,x,y,size=14,col='#273a32'){g.font='bold '+size+'px Segoe UI';g.fillStyle=col;g.fillText(a,x,y)}

 function pt(e){let b=c.getBoundingClientRect();return [(e.clientX-b.x)*360/b.width,(e.clientY-b.y)*h/b.height]}

 return {c,g,rect,text,pt}}

function funds(){raiseMenu()}
