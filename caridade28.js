// Grupo Obras de caridade: três pedidos por dia. Três voluntários respondem e o padre escolhe quem vai.
// Cada pedido: texto, quem pede ('m' mulher, 'h' homem) e as ofertas da melhor para a pior, com quem oferece e o que aconteceu.
const pedidos28=[
 ['Padre, moro longe e no domingo não passa ônibus. Queria levar meus dois filhos à Missa.','',[['Tenho quatro lugares no carro e passo aí perto. Busco vocês.','','Chegaram todos juntos, dez minutos antes do sino.'],['Posso emprestar minha bicicleta.','','A bicicleta ajudou um, mas as crianças ficaram em casa.'],['Consigo buscar às onze, depois da Missa.','','A carona chegou quando a Missa já tinha acabado.']]],
 ['Este mês não apareceu serviço e a despensa está vazia.','',[['Monto uma cesta hoje e levo sem ninguém ficar sabendo.','','A cesta chegou à noite, com discrição. Não faltou o jantar.'],['Tenho um saco de feijão sobrando.','','O feijão ajudou por alguns dias.'],['Ponho um aviso na porta da igreja com o nome da família.','','A família ficou com vergonha do aviso.']]],
 ['O segundo banco da capela está solto. Quase caí ao me ajoelhar.','',[['Sou marceneiro. Colo e aparafuso hoje à tarde.','h','O banco ficou firme outra vez.'],['Amarro com uma corda até o sábado.','','A corda segurou, mas o banco ainda balança.'],['É só ninguém sentar nele.','','Mais uma pessoa levou um susto no banco.']]],
 ['Minha mãe está de cama e eu trabalho o dia todo. Ela passa a tarde sozinha.','',[['Fico com ela à tarde e rezamos o terço juntas.','m','Ela contou histórias a tarde inteira e pediu que voltassem.'],['Telefono para ela depois do almoço.','','Ela gostou da ligação, mas a tarde foi comprida.'],['Posso passar lá às dez da noite.','','Às dez ela já dormia.']]],
 ['Meu filho perdeu três aulas de catecismo. Ele ainda pode fazer a Primeira Comunhão?','',[['Estudo com ele aos sábados até alcançar a turma.','','Ele já sabe o Ato de Contrição de cor.'],['Empresto o meu catecismo.','','Ele leu um pouco, mas ficou com dúvidas.'],['Que espere o ano que vem.','','O menino ficou triste e quase desistiu.']]],
 ['Chove dentro do quarto das crianças.','',[['Tenho escada e telhas. Subo hoje antes da chuva.','h','O telhado foi consertado e as crianças dormiram no seco.'],['Levo dois baldes e uma lona.','','A lona segurou a chuva por uma noite.'],['Passo no mês que vem, quando o tempo firmar.','','Choveu a semana toda no quarto.']]],
 ['Perdi o emprego. Sei pintar parede e assentar tijolo.','h',[['Meu cunhado precisa de pintor. Levo você lá amanhã cedo.','','Começou na segunda-feira.'],['Aviso se souber de alguma coisa.','','Ainda não apareceu serviço, mas ele agradeceu.'],['Sei de uma vaga de costureira.','','Não era serviço para ele.']]],
 ['Nosso bebê nasce este mês e ainda não temos berço.','m',[['O berço dos meus netos está guardado e em bom estado. Levo e monto.','','O berço ficou pronto antes de o bebê nascer.'],['Tenho roupinhas e fraldas.','','As roupinhas serviram, mas ainda falta o berço.'],['Tenho um sofá velho.','','O sofá não coube no quarto.']]],
 ['Caiu cera na toalha do altar, e amanhã tem Missa.','',[['Tiro a cera com papel e ferro morno. Devolvo passada hoje.','m','A toalha voltou branca e bem passada.'],['É só virar a toalha do outro lado.','','Deu para a Missa, mas a mancha continua lá.'],['Esfrego com uma escova de aço.','','A escova rasgou a renda da toalha.']]],
 ['O remédio do meu pai acabou, e a farmácia fica em outra cidade.','',[['Trabalho lá perto. Trago hoje mesmo, na volta.','','O remédio chegou a tempo.'],['Trago na sexta-feira, quando for à feira.','','Chegou na sexta. Foram dias de preocupação.'],['Ele pode tomar do meu.','','O médico não deixou, e com razão.']]],
 ['Nunca aprendi a ler direito. Queria acompanhar a Missa com o missal.','',[['Dei aula por trinta anos. Começamos com uma página por dia.','','Já consegue seguir as orações do início da Missa.'],['Sento ao lado e mostro onde está.','','Ajudou no domingo, mas sem ajuda ainda se perde.'],['Empresto um livro grosso de teologia.','','O livro voltou no dia seguinte.']]],
 ['Meu marido faleceu no mês passado. A casa ficou muito quieta.','m',[['Venha jantar conosco às quintas. Já ponho mais um prato na mesa.','','Na quinta ela riu pela primeira vez em semanas.'],['Mando umas flores.','','As flores alegraram a sala, mas a noite continuou quieta.'],['Com o tempo passa.','','Ela não respondeu mais no grupo.']]]]
function caridade28(){
 const n=pedidos28.length,ini=Math.floor(s.day*3+daily7(650)*3)%n,usados=new Set(),adulto=(k,g)=>{let id=(s.day*13+k*29+7)%100;while(usados.has(id)||id%9===4||g==='m'&&!woman15(id)||g==='h'&&woman15(id))id=(id+1)%100;usados.add(id);return id}
 return [0,1,2].map(k=>{const p=pedidos28[(ini+k*5)%n];return {quem:adulto(k*4,p[1]),texto:p[0],ofertas:p[2].map((o,q)=>({q,fala:o[0],fim:o[2],id:adulto(k*4+q+1,o[1])})).sort((a,b)=>daily7(660+k*3+a.q)-daily7(660+k*3+b.q))}})
}
const premio28=[[6,3],[3,2],[1,0]]
const previa28=()=>{if(today('rede'))return s.ch.network||'Tudo encaminhado';const c=caridade28(),f=inbox15().caridade||[];return c[Math.min(2,f.length)].texto}
function responde28(q){
 const b=inbox15(),f=b.caridade??=[],p=caridade28()[f.length];if(!p||today('rede'))return
 if(!f.length&&!livre13()&&s.ch.energy<10)return note('Falta energia para organizar a ajuda.')
 f.push(q);sound15(q?q>1?'bad':'tick':'good');gainSpirit(s.ch.people[p.quem],[6,3,0][q])
 if(f.length===3){
 const bons=f.filter(v=>!v).length,xp=f.reduce((n,v)=>n+premio28[v][0],0),pt=f.reduce((n,v)=>n+premio28[v][1],0),gift=daily7(889)<bons*.17?Math.round(25+daily7(890)*75):0
 s.ch.network=(bons===3?'Três famílias bem atendidas':bons?bons+(bons>1?' famílias bem atendidas':' família bem atendida'):'Pedidos respondidos')+(gift?' e oferta de '+cash(gift):'')
 award(xp,pt,10,gift);s.ch.returning=Math.min(25,s.ch.returning+bons+1);s.done.push('rede');sound15('level');done();b.ganho=[gift,xp,pt]
 }
 save();app15='msg';chat15();requestAnimationFrame(()=>{const e=D.querySelector('.body15');if(e)e.scrollTop=e.scrollHeight})
}
function network7b(){
 const lista=caridade28(),b=inbox15(),f=b.caridade||[],fim=today('rede'),aj=ajuda28(),nome=id=>s.ch.people[id].name,curto=id=>nome(id).split(' ')[0]
 const fala=(id,t,cls='')=>'<div class="fala15g '+cls+'">'+avatar15(nome(id),'mini')+'<p><small>'+nome(id)+'</small>'+t+'</p></div>'
 let html='<div class=thread15><time>Hoje • três pedidos</time>'
 for(let k=0;k<lista.length&&(k<f.length||k===f.length&&!fim);k++){
 const p=lista[k];html+=fala(p.quem,p.texto)
 if(k<f.length){const o=p.ofertas.find(o=>o.q===f[k]);html+=fala(o.id,o.fala)+'<p class=me>'+curto(o.id)+', pode cuidar disso. Deus lhe pague.'+icon('check-check')+'</p><p class="fim28 q'+f[k]+'">'+icon(['heart','check','circle-alert'][f[k]])+o.fim+'</p>'}
 }
 if(fim)html+='<time>'+(b.ganho?showPay(b.ganho):s.ch.network||'Tudo encaminhado')+'</time>'
 html+='</div>'
 if(!fim){
 const p=lista[f.length],of=p.ofertas.filter(o=>aj<1||o.q<2)
 html+='<div class="reply15 oferta28"><small>'+(f.length+1)+' de 3 • Quem pode ajudar melhor?</small>'+of.map(o=>'<button type=button data-q='+o.q+'>'+avatar15(nome(o.id),'mini')+'<span><b>'+curto(o.id)+(aj>1&&!o.q?icon('star'):'')+'</b>'+o.fala+'</span></button>').join('')+(aj>2?'<button type=button class=gold data-q=t>Deixar com a confraria</button>':'')+proxima28(['quem não serve para o pedido já não aparece.','a melhor oferta vem com uma estrela.','a confraria resolve os três com um toque.'])+(f.length||livre13()?'':'<small>10 de energia</small>')+'</div>'
 }
 frame15(back15('Obras de caridade',()=>phone15('msg'),'<span class="ava15 group mini">'+icon('users')+'</span>'),html,'chat')
 D.querySelectorAll('.oferta28 [data-q]').forEach(e=>e.onclick=()=>{if(e.dataset.q!=='t')return responde28(+e.dataset.q);for(let i=(inbox15().caridade||[]).length;i<3;i++)responde28(0)})
}
