// Grupo Obras de misericórdia: três pedidos por dia, voltados primeiro para a alma: ensinar, aconselhar, consolar, corrigir, perdoar, rezar. Três voluntários respondem e o padre escolhe quem vai.
// Cada pedido: texto, quem pede ('m' mulher, 'h' homem) e as ofertas da melhor para a pior, com quem oferece e o que aconteceu.
const pedidos28=[
 ['Meu vizinho diz que não acredita mais em nada. Ele ainda me ouve, mas não sei o que responder.','',[['Também passei por isso. Vou com você, escuto primeiro e conto como voltei.','','Conversaram até tarde. Ele perguntou o horário da Missa.'],['Empresto um livro sobre as provas da fé.','','O livro está na mesa dele, aberto na primeira página.'],['Mando um vídeo bem duro para ele aprender.','','Ele se ofendeu e parou de responder.']]],
 ['Ensino as orações aos meus filhos, mas não sei explicar o Credo. Quem me ajuda?','',[['Fui ensinado linha por linha. Vamos juntos, uma frase por semana, e você ensina a eles.','','Já chegaram em “desceu aos infernos”, e as crianças têm mil perguntas.'],['Copio a explicação do Catecismo de São Pio X para você.','','Ajudou bastante, mas ela ainda lê em vez de contar.'],['Criança não entende essas coisas.','','Ela ficou sem jeito e deixou para depois.']]],
 ['Não falo com a minha irmã desde a partilha da herança. Hoje é aniversário dela.','',[['Perdi um irmão brigado comigo. Ligue agora; eu fico rezando do outro lado da rua.','','As duas choraram no telefone e já marcaram de se ver.'],['Mande um cartão com uma bênção.','','O cartão foi bem recebido. Falta a conversa.'],['Espere que ela ligue primeiro.','','O dia passou, e ninguém ligou.']]],
 ['Meu marido faleceu no mês passado. A casa ficou muito quieta.','m',[['Passei por isso há dois anos. Vou rezar o terço com você toda quinta.','m','Na quinta ela sorriu pela primeira vez em semanas.'],['Mandei rezar uma Missa por ele. É na terça.','','Ela foi à Missa e saiu mais em paz.'],['Com o tempo passa.','','Ela não respondeu mais no grupo.']]],
 ['Meu amigo está se afundando na bebida e se zanga quando alguém fala.','',[['Falo com ele a sós, com respeito, e o acompanho até a confissão.','h','Ele chorou, aceitou ajuda e se confessou no sábado.'],['Rezo um terço por ele todos os dias.','','Ele ainda bebe, mas começou a perguntar por que se reza tanto.'],['Falo dele na frente de todos, para ter vergonha.','','Ele foi embora batendo a porta.']]],
 ['Tenho medo de me confessar. Faz vinte anos.','',[['Eu tinha trinta! Vou com você até a porta, e fico na fila logo atrás.','','Saiu do confessionário de rosto lavado e alma nova.'],['Empresto o meu exame de consciência.','','Leu tudo e marcou para a semana que vem.'],['Vinte anos? Nem adianta mais.','','Isso não é verdade, e assustou ainda mais.']]],
 ['Há três nomes na nossa família de quem ninguém mais lembra de rezar.','',[['Ponho os três na lista das Missas pelas almas e rezo por eles esta semana.','','Celebrou-se a Missa, e a família inteira veio.'],['Acendo uma vela por eles.','','A vela queimou diante do altar a tarde toda.'],['Quem morreu já descansou.','','E ninguém rezou. Justo o que as almas pedem.']]],
 ['Trabalho com uma pessoa que me humilha todo dia. Não aguento mais.','',[['Aprendi a rezar por quem me feria. Almoço com você amanhã e conto como se faz isso sem se calar diante do erro.','','Ela falou com firmeza e sem raiva. O chefe pediu desculpas.'],['Aguente firme e ofereça a Deus.','','Ofereceu, mas ainda chega em casa chorando.'],['Responda na mesma moeda.','','A briga dobrou de tamanho.']]],
 ['Minha mãe está de cama e sente falta das orações da capela.','',[['Vou à tarde rezar o terço com ela e contar como foi a Missa. O padre leva a Comunhão.','m','Ela rezou o terço inteiro de cor e pediu que voltassem.'],['Ligo na hora do terço e rezamos pelo telefone.','','Ela rezou com a mão no telefone.'],['Ela pode ver televisão.','','Não era disso que ela sentia falta.']]],
 ['Meu primo quer se casar só no civil. Disse que tanto faz.','',[['Convido os dois para jantar. Vamos contar o que o sacramento mudou no nosso casamento.','','Saíram do jantar perguntando sobre os papéis da igreja.'],['Mando a ele o capítulo do catecismo sobre o Matrimônio.','','Ele leu e disse que vai pensar.'],['Não vou nem ao casamento.','','A porta se fechou, e ele ficou sem conselho.']]],
 ['Nunca aprendi a ler direito. Queria acompanhar a Missa com o missal.','',[['Dei aula por trinta anos. Começamos com uma página por dia, pelas orações.','','Já segue as orações do início da Missa com o dedo na linha.'],['Sento ao lado e mostro onde está.','','No domingo ajudou, mas sem companhia ainda se perde.'],['Empresto um livro grosso de teologia.','','O livro voltou no dia seguinte.']]],
 ['Meu filho começou a dizer que padre é tudo igual, por causa de coisa que viu na internet.','',[['Trago meu filho para conversar com ele e com o padre. Entre jovens a conversa anda melhor.','','Fizeram perguntas difíceis e ouviram respostas honestas.'],['Rezo por ele e pelos sacerdotes.','','A oração não fez barulho, mas ele parou de zombar.'],['Tome o celular dele.','','Agora ele está calado, e mais bravo.']]],
 ['Uma moça me contou que está grávida e com medo. Ela pensa em fazer uma besteira.','',[['Vou hoje mesmo ficar com ela. Tenho um quarto em casa, e ela não vai passar por isso só.','m','Ela dormiu em paz. O bebê já tem madrinha.'],['Dou a ela o telefone de uma casa que acolhe mães.','','Ela ligou e foi bem recebida.'],['Cada um sabe da sua vida.','','Ela continuou só, e com medo.']]],
 ['Meu pai está velho e repete a mesma história dez vezes. Perdi a paciência e gritei.','',[['Peça perdão a ele hoje e sente para ouvir a história de novo. Eu também cuido do meu pai.','','Na décima primeira vez, ele contou um pedaço que ninguém conhecia.'],['Confesse no sábado e recomece.','','Confessou e voltou para casa mais manso.'],['Todo mundo grita às vezes.','','No dia seguinte gritou outra vez.']]],
 ['Uma família nova na vila é de outra religião e perguntou por que rezamos a Nossa Senhora.','',[['Convido para um café e mostro no Evangelho as bodas de Caná. Sem discussão.','','“Fazei tudo o que Ele vos disser.” Ela copiou a frase.'],['Dou um terço de presente.','','O terço está pendurado na sala, à espera de explicação.'],['Digo que eles estão errados.','','Não voltaram a perguntar.']]],
 ['Fui falar mal de uma pessoa e descobri que era mentira. A cidade toda já repetiu.','',[['Vou com você de casa em casa desmentir. Reparar também é caridade.','','Deu trabalho, mas o bom nome dela voltou.'],['Peça perdão a ela.','','Ela perdoou, embora a conversa ainda corra por aí.'],['Deixe, que logo esquecem.','','Quem ficou com a fama não esqueceu.']]],
 ['O segundo banco da capela está solto, e uma senhora quase caiu ao se ajoelhar.','',[['Sou marceneiro. Colo e aparafuso hoje à tarde, por amor à casa de Deus.','h','O banco ficou firme, e ela voltou a se ajoelhar.'],['Amarro com uma corda até o sábado.','','A corda segurou, mas o banco ainda balança.'],['É só ninguém sentar nele.','','Mais uma pessoa levou um susto no banco.']]],
 ['Moro longe, e no domingo não passa ônibus. Queria levar meus dois filhos à Missa.','',[['Tenho quatro lugares no carro e passo aí perto. Busco vocês e rezamos o terço no caminho.','','Chegaram juntos, dez minutos antes do sino.'],['Posso buscar um domingo sim, outro não.','','Vieram num domingo e ficaram contando os dias para o outro.'],['Consigo buscar às onze, depois da Missa.','','A carona chegou quando a Missa já tinha acabado.']]]]
function caridade28(){
 const n=pedidos28.length,o47=embaralha47(n),usados=new Set(),adulto=(k,g)=>{let id=(s.day*13+k*29+7)%100;while(usados.has(id)||id%9===4||g==='m'&&!woman15(id)||g==='h'&&woman15(id))id=(id+1)%100;usados.add(id);return id}
 return [0,1,2].map(k=>{const p=pedidos28[o47[(s.day*3+k)%n]];return {quem:adulto(k*4,p[1]),texto:p[0],ofertas:p[2].map((o,q)=>({q,fala:o[0],fim:o[2],id:adulto(k*4+q+1,o[1])})).sort((a,b)=>daily7(660+k*3+a.q)-daily7(660+k*3+b.q))}})
}
const premio28=[[6,3],[3,2],[1,0]]
const previa28=()=>{if(today('rede'))return s.ch.network||'Tudo encaminhado';const c=caridade28(),f=inbox15().caridade||[];return c[Math.min(2,f.length)].texto}
function responde28(q){
 const b=inbox15(),f=b.caridade??=[],p=caridade28()[f.length];if(!p||today('rede'))return
 if(!f.length&&!livre13()&&s.ch.energy<10)return note('Falta energia para organizar a ajuda.')
 f.push(q);sound15(q?q>1?'bad':'tick':'good');gainSpirit(s.ch.people[p.quem],[6,3,0][q])
 if(f.length===3){
 const bons=f.filter(v=>!v).length,xp=f.reduce((n,v)=>n+premio28[v][0],0),pt=f.reduce((n,v)=>n+premio28[v][1],0),gift=daily7(889)<bons*.17?Math.round(25+daily7(890)*75):0
 s.ch.network=(bons===3?'Três almas bem cuidadas':bons?bons+(bons>1?' almas bem cuidadas':' alma bem cuidada'):'Pedidos respondidos')+(gift?' e oferta de '+cash(gift):'')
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
 frame15(back15('Obras de misericórdia',()=>phone15('msg'),'<span class="ava15 group mini">'+icon('users')+'</span>'),html,'chat')
 D.querySelectorAll('.oferta28 [data-q]').forEach(e=>e.onclick=()=>{if(e.dataset.q!=='t')return responde28(+e.dataset.q);for(let i=(inbox15().caridade||[]).length;i<3;i++)responde28(0)})
}
