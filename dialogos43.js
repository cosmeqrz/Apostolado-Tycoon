// As conversas da história. Cada resposta: [o que o padre diz, para onde a conversa vai, o que muda, quando aparece, etiqueta].
const da43=(xp,pts,d=0)=>()=>{award(xp,pts,0,d)}
const DIAL43={
/* ---------- Helena e a chácara ---------- */
helena:{quem:'Helena Moreira',papel:'Dona da chácara',voz:392,dados:()=>({k:{ent:1500,parc:330,n:10,tol:1},trata:1}),nos:{
 inicio:()=>h43().perdas?{f:['Salve Maria, padre. Eu não queria ter pegado a chácara de volta. Precisei pagar as minhas contas.','Se o senhor ainda quiser, a gente combina tudo de novo.'],r:[['Quero, sim. Vamos combinar melhor desta vez.','preco'],['Perdoe-me pelos atrasos, dona Helena.','preco',c=>{c.trata++}]]}:
 {f:['Salve Maria, padre! Eu sou a Helena. Rezei a Missa inteira chorando de alegria.','Meu marido e eu morávamos numa chácara aqui perto. Tem uma casinha. É simples, mas daria para o senhor celebrar lá.'],r:[['Salve Maria! Conte-me mais dessa casinha.','casa'],['E quanto a senhora pede por ela?','preco']]},
 casa:{f:['O Augusto plantou cada árvore daquele lugar. Ele faleceu há dois anos.','Querem comprar para fazer um galpão. Eu preferia mil vezes que ali se rezasse a Santa Missa.'],r:[['Vou rezar uma Missa pela alma do seu Augusto.','grata',c=>{c.trata++}],['Entendo. Quanto a senhora pede?','preco']]},
 grata:{f:'Ah, padre… era tudo o que eu queria ouvir. Então vamos conversar com calma.',r:[['Quanto a senhora pede?','preco']]},
 preco:c=>({f:'São 4.800. Uma entrada de '+cash(c.k.ent)+' e o resto por semana, direto comigo, sem banco nenhum. O que o senhor acha?',r:[
 ['As parcelas podem ser menores?','menor',c=>{Object.assign(c.k,{parc:240,n:14});c.usou.a=1;c.nego++},null,'Mais leve, por mais tempo'],
 ['E se numa semana a coleta for fraca?','folga',c=>{c.k.tol=3;c.usou.b=1;c.nego++},null,'Mais tolerância'],
 ['A entrada está alta para nós agora.','entra',c=>{Object.assign(c.k,{ent:1050,parc:c.k.parc+45});c.usou.c=1;c.nego++},null,'Entrada menor'],
 ['Está ótimo assim. Deus lhe pague.','fim']]}),
 menor:c=>({f:'Posso fazer '+c.k.n+' parcelas de '+cash(c.k.parc)+'. Demora mais, mas não aperta ninguém.',r:resto43(c)}),
 folga:c=>({f:'Fique tranquilo, padre. Eu espero até '+tolerancia43(c.k.tol)+'. Mais do que isso me aperta.',r:resto43(c)}),
 entra:c=>({f:'Então a entrada fica em '+cash(c.k.ent)+', e a parcela sobe um pouquinho, para '+cash(c.k.parc)+'.',r:resto43(c)}),
 basta:{f:'Padre, mais do que isso eu não consigo. As contas lá de casa também chegam.',r:[['A senhora já ajudou muito. Combinado!','fim']]},
 fim:c=>({f:['Combinado! Entrada de '+cash(c.k.ent)+' e '+c.k.n+' parcelas de '+cash(c.k.parc)+'. Espero até '+tolerancia43(c.k.tol)+' de atraso.','Quando juntar a entrada, a chave é sua.'],r:[['Salve Maria, dona Helena!']],faz(){story14().contrato=c.k}})
 },fim(){proposal()}},
chave:{quem:'Helena Moreira',papel:'Dona da chácara',voz:392,nos:{
 inicio:{f:['Aqui está a chave, padre. Só não repare: a casa ficou fechada desde que o Augusto partiu.','O telhado tem telha quebrada, chove dentro e os vidros se foram com o granizo.'],r:[['Vamos arrumar tudo antes da primeira Missa.','quem'],['São José há de nos ajudar.','quem']]},
 quem:{f:'O senhor não vai fazer isso sozinho, vai? Fale com os fiéis. Um tem jeito para telhado, outro tem loja, outro tem braço forte.',r:[['Boa ideia. Vou pedir ajuda a eles.',null]]}},
 fim(){ajuda43()}},
cobranca:{quem:'Helena Moreira',papel:'Dona da chácara',voz:392,nos:{
 inicio:()=>({f:['Salve Maria, padre. Vim porque as parcelas passaram do que a gente combinou.','São '+cash(story14().arrears)+' em aberto. O que está acontecendo?'],r:[
 ['Pago agora mesmo.','pago',()=>{pay14(story14().arrears)},()=>canPay(story14().arrears)],
 ['A coleta foi fraca. Me dá mais duas semanas?','mais',()=>{const k=story14().contrato;if(k)k.tol+=2;h43().pediu=1;delete story14().aviso},()=>!h43().pediu],
 ['Vou resolver nos próximos dias.','dias']]}),
 pago:{f:'Deus lhe pague, padre. Eu sabia que podia confiar.'},
 mais:{f:'Está bem, pela capela eu espero. Mas é a última vez, padre.'},
 dias:{f:'Eu espero três dias, padre. Depois disso, vou precisar pegar a chácara de volta.'}}},
/* ---------- Ajuda para a reforma ---------- */
telhadista:{quem:'Joaquim Ribeiro',papel:'Telhadista aposentado',voz:196,nos:{
 inicio:{f:'Salve Maria, padre. Soube da casinha. Telhado é comigo mesmo, mas as minhas costas já não são as de antes.',r:[['O senhor ensina, e os mais novos sobem.','sim',()=>{h43().ajuda.telhadista='mao'}],['Ninguém mais sabe fazer isso. O senhor precisa vir.','talvez'],['Pode ajudar de outro jeito? Falta dinheiro para as telhas.','din',()=>{h43().ajuda.telhadista='din'}]]},
 talvez:{f:'Precisar, precisar… Padre, eu tenho setenta e quatro anos.',r:[['Tem razão, me desculpe. Venha só para orientar.','sim',()=>{h43().ajuda.telhadista='mao'}],['Então fica para outra vez.','nao',c=>{c.adia=1}]]},
 sim:{f:'Assim eu vou com gosto! Telha se põe de baixo para cima, viu? A de cima cobre a de baixo.'},
 din:{f:'Tenho umas economias. Leve 80 para as telhas, e reze pela minha falecida.'},nao:{f:'Vou pensar, padre. Volte a falar comigo.'}}},
ajudante:{quem:'Tomás Lopes',papel:'Servente de pedreiro',voz:247,nos:{
 inicio:{f:'Salve Maria! O senhor precisa de braço? Eu trabalho a semana toda, mas no sábado estou livre.',r:[['No sábado está ótimo. Minha mãe faz o almoço.','sim',()=>{h43().ajuda.ajudante='mao'}],['Não consegue faltar um dia no serviço?','falta']]},
 falta:{f:'Se eu faltar, perco o dia, padre. Tenho aluguel.',r:[['Claro. O sustento vem primeiro. Pode ser sábado?','sim',()=>{h43().ajuda.ajudante='mao'}],['Que pena.','nao',c=>{c.adia=1}]]},
 sim:{f:'Pode contar comigo. Levo a escada e o martelo.'},nao:{f:'Se mudar de ideia sobre o sábado, me chame.'}}},
lojista:{quem:'Paulo Barreto',papel:'Dono da loja de material',voz:220,nos:{
 inicio:{f:'Padre, vidro e telha estão caros. O que o senhor tem em mente?',r:[['O senhor venderia a preço de custo, para a capela?','custo',()=>{h43().ajuda.lojista='custo'}],['Podia dar tudo de graça.','graca'],['Tem sobra de obra guardada na loja?','sobra',()=>{h43().ajuda.lojista='sobra'}]]},
 custo:{f:'A preço de custo eu faço. Vidro, massa e tinta. Combinado!'},
 graca:{f:'De graça eu fecho as portas, padre. Tenho três funcionários.',r:[['Tem razão. A preço de custo já ajuda muito.','custo',()=>{h43().ajuda.lojista='custo'}],['Entendo. E sobra de obra?','sobra',()=>{h43().ajuda.lojista='sobra'}]]},
 sobra:{f:'Olhe, tenho umas telhas boas de uma obra que parou. São suas! O vidro, só comprando.'}}},
cozinheira:{quem:'Ana Costa',papel:'Mãe de quatro filhos',voz:440,nos:{
 inicio:{f:'Salve Maria, padre! Dinheiro lá em casa é contado, mas eu queria tanto ajudar…',r:[['Um almoço para quem trabalha já é uma grande ajuda.','sim',()=>{h43().ajuda.cozinheira='almoco'}],['Reze por nós. Isso sustenta a obra.','reza',()=>{h43().ajuda.cozinheira='reza'}]]},
 sim:{f:'Isso eu faço! Panela grande de feijão, e os meninos carregam os pratos.'},
 reza:{f:'Um terço todo dia, com as crianças. Prometido!'}}},
viuva:{quem:'Maria Figueiredo',papel:'Costureira',voz:415,nos:{
 inicio:{f:'Padre, guardei um dinheirinho da costura. Era para uma televisão nova.',r:[['Guarde o seu dinheiro. A senhora faria os panos do altar?','panos',()=>{h43().ajuda.viuva='panos'}],['Deus ama quem dá com alegria. Só se não lhe fizer falta.','din',()=>{h43().ajuda.viuva='din'}]]},
 panos:{f:'Faço, sim! De linho branco, com renda na beirada. Vai ficar uma beleza.'},
 din:{f:'Não faz falta, não. Televisão só dá aborrecimento! Leve 100 para a tinta.'}}},
/* ---------- Miguel e a internet ---------- */
miguel:{quem:'Miguel Rocha',papel:'Fiel desde a primeira Missa',voz:262,nos:{
 inicio:{f:['Salve Maria, padre! Rezo com o senhor desde o quintal dos seus pais, e hoje temos uma casa para Nosso Senhor. Quase chorei no Sanctus.','Quero ajudar o apostolado a crescer. Eu trabalho com internet, e muita gente procura esta Missa sem saber que ela está aqui. Posso cuidar de uma página para a capela?'],r:[['Pode ser uma boa rede para pescar almas.','como'],['Tenho receio. A internet tem muita coisa ruim.','receio']]},
 receio:{f:'Por isso mesmo, padre. Se o bem não estiver lá, eles só encontram o resto. Eu cuido de tudo, e nada sai sem o senhor ver.',r:[['Assim fico tranquilo. Vamos fazer.','como']]},
 como:{f:'E o que o senhor quer que as pessoas vejam primeiro?',r:[['A Santa Missa, com respeito e sem exagero.','fim',()=>{media14().followers+=6}],['A doutrina. Falta catecismo por aí.','fim',da43(10,0)],['As famílias rezando juntas.','fim',da43(0,4)]]},
 fim:{f:['Perfeito! Eu vou postando sozinho. De vez em quando peço ao senhor uma foto ou um vídeo curto.','Dos donativos que chegarem pelos vídeos, separo uma parte para os equipamentos. Os dois primeiros não têm custo nenhum.'],r:[['Combinado. Salve Maria, Miguel!']],faz(){story14().invited=true;media14().active=true}}},
 fim(){note('A árvore Boa imprensa abriu em Progresso.');sound15('level')}},
criticas:{quem:'Ana Costa',papel:'Mãe de quatro filhos',voz:440,nos:{
 inicio:{f:['Padre, o senhor viu o que estão escrevendo? Dizem que a capela é de gente atrasada, que o senhor foi expulso porque fez coisa errada.','Eu fiquei tão nervosa que quase respondi com palavrão!'],r:[['Respire. Primeiro vamos rezar por quem escreveu.','reza',da43(6,3)],['E quem escreveu isso?','quem'],['Não me importo com o que dizem.','povo']]},
 quem:{f:'Umas pessoas que nunca pisaram aqui. Uma delas era amiga da minha irmã.',r:[['Então convide essa pessoa para uma Missa.','fim',da43(0,6)],['Vou escrever uma resposta mansa e clara.','fim',da43(10,0)]]},
 povo:{f:'O senhor aguenta, padre. Mas os mais novos ficam em dúvida, e alguns já não vieram no domingo.',r:[['Tem razão. O bom nome da capela protege os pequenos.','fim',da43(4,4)]]},
 reza:{f:'Está bem… Ave-Maria primeiro, resposta depois. Mas alguém precisa defender a verdade, não é?',r:[['Sim, com firmeza e sem ofender ninguém.','fim',da43(6,2)]]},
 fim:{f:'Assim eu fico mais calma. Os santos também foram caluniados, não é, padre?',r:[['Todos eles. Salve Maria, Ana.']]}},
 fim(){note('A árvore Boa honra abriu em Progresso.');sound15('level')}},
/* ---------- As outras árvores ---------- */
estudo:{quem:'Mateus Figueiredo',papel:'Estudante',voz:294,nos:{inicio:{f:'Salve Maria, padre. Por que o senhor fica de costas para a gente na Missa?',r:[['Não é de costas para vocês. É de frente para Deus, com vocês.','boa',da43(8,2)],['Boa pergunta. O que você acha?','acha']]},acha:{f:'Eu acho que… é como o motorista do ônibus? Ele olha para a frente e leva todo mundo?',r:[['Isso mesmo! E o caminho leva ao céu.','boa',da43(6,4)]]},boa:{f:'Nunca tinham me explicado assim. O senhor tem algum livro sobre isso?',r:[['Tenho o Catecismo de São Pio X. Vamos estudar juntos.']]}},fim(){note('A árvore Doutrina abriu em Progresso.')}},
vigor:{quem:'Dona Lourdes',papel:'Mãe do padre',voz:370,nos:{inicio:{f:'Meu filho, você acordou às cinco, visitou meio mundo e nem almoçou direito. Padre também é de carne e osso!',r:[['A senhora tem razão, mãe. Vou pôr ordem no dia.','ordem',da43(8,0)],['Tem tanta gente esperando, mãe…','tanta']]},tanta:{f:'E vai atender como, se cair doente? Até Nosso Senhor se retirava para rezar.',r:[['Está certa. Oração, trabalho e descanso.','ordem',da43(8,0)]]},ordem:{f:'Isso. E tem sopa no fogão. A bênção, meu filho.',r:[['Deus a abençoe, mãe.']]}},fim(){note('A árvore Fortaleza abriu em Progresso.')}},
zelo:{quem:'Luís Vieira',papel:'Pai de família',voz:208,nos:{inicio:{f:'Padre, depois da sua visita a minha mãe voltou a rezar o terço. Fazia três anos que ela não rezava.',r:[['Deus é quem faz. Eu só bati à porta.','fim',da43(4,4)],['Que alegria! Posso voltar na semana que vem?','fim',da43(0,7)]]},fim:{f:'Tem mais gente assim na nossa rua. Se o senhor quiser, eu mostro as casas.',r:[['Vamos, sim. Uma alma de cada vez.']]}},fim(){note('A árvore Zelo das almas abriu em Progresso.')}},
pregacao:{quem:'Laura Rocha',papel:'Professora',voz:392,nos:{inicio:{f:'Salve Maria! Padre, posso ser sincera? O sermão foi bonito, mas os meus meninos se perderam no meio.',r:[['Obrigado por dizer. O que ajudaria?','ajuda',da43(6,2)],['Talvez faltasse atenção deles.','faltou']]},faltou:{f:'Pode ser. Mas quando o senhor contou a história de São Tarcísio, eles nem piscaram.',r:[['Então mais exemplos dos santos.','ajuda',da43(6,2)]]},ajuda:{f:'Uma ideia por vez, um exemplo dos santos e a voz bem firme. É o que eu faço na escola.',r:[['Vou preparar assim o próximo sermão.']]}},fim(){note('A árvore Pregação abriu em Progresso.')}},
caridade:{quem:'Rosa Martins',papel:'Mãe de uma menina',voz:415,nos:{inicio:{f:['Padre… eu não vim pedir dinheiro. O meu marido parou de rezar. Diz que Deus esqueceu da gente, e fica calado a noite inteira.','A menina perguntou por que o pai não faz mais o sinal da cruz. Eu não soube responder.'],r:[['Vou visitá-lo hoje. Primeiro escuto, depois falo.','cesta',da43(0,8)],['Vou pedir às famílias que rezem por ele, pelo nome.','todos',da43(4,5)]]},cesta:{f:'Deus lhe pague, padre. Ele precisa de um amigo que não tenha pressa.',r:[['A maior caridade é cuidar das almas. Vamos juntos.']]},todos:{f:'Pelo nome? Ele vai ficar sem jeito… e acho que é disso que precisa.',r:[['Ninguém aqui carrega a cruz sozinho. Salve Maria, Rosa.']]}},fim(){note('A árvore Caridade abriu em Progresso.')}},
confraria:{quem:'Tomás Lopes',papel:'Servente de pedreiro',voz:247,nos:{inicio:{f:['Padre, a turma da reforma ficou com saudade. A gente podia se juntar sempre, não só quando chove dentro!','O meu avô era congregado mariano. Usava a fita azul até para ir ao banco.'],r:[['Então vamos começar por aí: homens que rezam e servem.','cada',da43(8,3)],['E as mulheres, os jovens e as crianças?','cada',da43(4,5)]]},cada:{f:'Cada um com a sua, não é? Os marianos, o Apostolado da Oração, as Filhas de Maria e a Cruzada das crianças. O senhor é quem diz o que cada grupo vai fazer.',r:[['Cada fiel em uma só, e cada confraria com a sua missão.','fim']]},fim:{f:'Eu já trouxe a fita do meu avô no bolso. Salve Maria, padre!',r:[['Vamos benzê-la no domingo.']]}},fim(){note('Agora dá para fundar confrarias, no menu Padre. A árvore Confraria também abriu.');sound15('level')}},
cuidado:{quem:'Joaquim Ribeiro',papel:'Telhadista aposentado',voz:196,nos:{inicio:{f:'Bonito ficou, mas casa sem cuidado volta a cair. Goteira pequena vira obra grande, padre.',r:[['O senhor me ensina a cuidar dela?','fim',da43(8,2)],['O senhor aceitaria olhar isso de vez em quando?','fim',da43(0,6)]]},fim:{f:'Aceito! Calha limpa, cerca firme e conta no caderno. Assim o dinheiro rende.',r:[['Deus lhe pague, seu Joaquim.']]}},fim(){note('A árvore Cuidado da casa abriu em Progresso.')}},
vocacao:{quem:'Gabriel Martins',papel:'Acólito',voz:330,nos:{inicio:{f:'Padre, posso contar uma coisa? Quando toca a sineta na consagração, eu sinto que… que eu queria estar aí, no lugar do senhor.',r:[['Reze, sirva bem e não tenha pressa. Deus fala no silêncio.','fim',da43(8,4)],['Já contou para os seus pais?','pais']]},pais:{f:'Ainda não. Tenho medo de a minha mãe chorar.',r:[['Ela vai chorar, sim. E depois vai agradecer.','fim',da43(6,6)]]},fim:{f:'O senhor reza por mim?',r:[['Todos os dias, no altar.']]}},fim(){note('A árvore Vocações abriu em Progresso.')}},
auxiliares:{quem:'Luís Vieira',papel:'Pai de família',voz:208,nos:{inicio:{f:'A confraria cresceu, padre, e agora todo mundo faz tudo ao mesmo tempo. No sábado três limparam a mesma janela!',r:[['Cada um com o seu ofício, e um responsável em cada coisa.','fim',da43(8,3)],['Vamos escrever uma escala.','fim',da43(6,4)]]},fim:{f:'Ótimo! Eu faço o caderno de encargos.',r:[['Combinado, Luís.']]}},fim(){note('A árvore Bons auxiliares abriu em Progresso.')}},
/* ---------- A artesã do ateliê ---------- */
atelie:{quem:'Teresa Monteiro',papel:'Escultora de imagens',voz:370,cel:true,dados:()=>({pct:30,nego:0}),nos:{
 inicio:{f:['Salve Maria, padre. O senhor não me conhece. Vi a página da capela, que o Miguel cuida.','Eu fazia imagens de santos com o meu pai. Em março o fogo levou a oficina inteira. Sobraram uns sacos de gesso, umas tintas e as minhas mãos.','Se o senhor me der um canto para trabalhar, eu faço as imagens, e a venda ajuda a capela.'],r:[['Sinto muito pela sua oficina. Venha, vamos recomeçar juntos.','parte',c=>{c.trata=1}],['Como ficaria a divisão das vendas?','parte']]},
 parte:c=>({f:c.trata?'O senhor não sabe o bem que me faz. Com 25% das vendas eu me sustento.':'Eu preciso de 30% das vendas para viver, padre. O resto é da capela.',faz(){c.pct=c.trata?25:30},r:[['É justo. O trabalhador merece o seu salário.','fim',da43(8,4)],['Faria por um pouco menos no começo?','menos',null,()=>!c.trata],['Fique com 35% até se reerguer.','mais',c=>{c.pct=35}]]}),
 menos:{f:'Consigo por 27%. Menos do que isso, não pago o aluguel.',r:[['27% está bem.','fim',c=>{c.pct=27}]]},
 mais:{f:'Padre… eu vou caprichar em cada rosto. O senhor vai ver.',r:[['São Lucas lhe guie as mãos.','fim',da43(4,14)]]},
 fim:c=>({f:['Então levo o que sobrou: gesso, tinta e os moldes do meu pai. Só falta um telhado para trabalhar.','Pode ser pequeno. Com as vendas, a gente vai melhorando.'],r:[['Vou construir o ateliê. Salve Maria, Teresa!']],faz(){h43().teresa={pct:c.pct};const m=at25().mat;m.gesso+=10;m.tinta+=8;m.madeira+=2}})},
 fim(){sound15('level');note('O ateliê já pode ser construído. Teresa trouxe gesso e tinta.')}},
/* ---------- Os terrenos vizinhos ---------- */
lote1:{quem:'Seu Benedito',papel:'Dono do Pomar dos Ipês',voz:175,dados:()=>terra43(1,500,150,11,1),nos:{
 inicio:{f:['Salve Maria, padre! Sou vizinho aqui do lado, o do pomar. Já estou velho para subir em ipê.','Os meus filhos foram para a cidade. Eu vendia para o senhor, se quiser aumentar a chácara.'],r:[['O senhor cuidou bem dessa terra. Quem plantou os ipês?','ipes',c=>{c.trata++}],['Quanto o senhor quer por ela?','preco']]},
 ipes:{f:'A minha velha. Cada filho que nascia, um ipê. São sete! O senhor não vai cortar, vai?',r:[['Nenhum. Vão dar sombra para as crianças do catecismo.','preco',c=>{c.trata++}],['Vou cortar só o necessário.','preco',c=>{c.trata--}]]},
 preco:c=>preco43(c),
 a:c=>aceita43(c),b:c=>aceita43(c),c:c=>aceita43(c),basta:{f:'Aí já fica pesado para mim, padre.',r:[['Então fechamos como está.','fim']]},
 fim:c=>fecha43t(c,'Negócio fechado! Pode apertar a minha mão.')}},
lote2:{quem:'Dona Zulmira',papel:'Dona da Pastagem do Cedro',voz:349,dados:()=>terra43(2,700,190,12,2),nos:{
 inicio:{f:['Padre Antônio? Salve Maria. O pasto do lado de lá é meu. Vendi as últimas vacas no mês passado.','Um homem de fora quer fazer um clube, com música até de madrugada. Eu preferia o silêncio da capela.'],r:[['Um clube ao lado da capela seria uma tristeza.','medo'],['A senhora reza conosco? Nunca a vi na Missa.','missa',c=>{c.trata++}]]},
 medo:{f:'Para mim também. Mas ele paga à vista, padre. O senhor precisa me dar um bom motivo.',r:[['Aqui a senhora teria um lugar para rezar perto de casa.','preco',c=>{c.trata++}],['Não consigo pagar à vista, mas pago direitinho.','preco']]},
 missa:{f:'Parei de ir quando mudaram tudo. Na sua Missa eu reconheço a da minha avó…',r:[['A porta está aberta. Guardo um lugar para a senhora no domingo.','preco',c=>{c.trata++}]]},
 preco:c=>preco43(c),a:c=>aceita43(c),b:c=>aceita43(c),c:c=>aceita43(c),basta:{f:'Mais do que isso eu não posso, meu filho.',r:[['A senhora já foi muito generosa.','fim']]},
 fim:c=>fecha43t(c,'Está feito. E digo ao homem do clube que procure outro lugar!')}},
lote3:{quem:'Doutor Aurélio',papel:'Dono do Sítio da Colina',voz:165,dados:()=>terra43(3,1200,320,10,1),nos:{
 inicio:{f:['Boa tarde. Aurélio Prado, advogado. Tenho a colina atrás da sua capela. Vou direto ao ponto: vendo, se o preço for bom.'],r:[['Salve Maria, doutor. Aceita um café antes dos negócios?','cafe',c=>{c.trata++}],['Vamos aos números, então.','preco']]},
 cafe:{f:'Café eu aceito. Sabe que fui coroinha? Ainda lembro: “Introíbo ad altáre Dei”.',r:[['“Ad Deum qui lætíficat juventútem meam.” O senhor não esqueceu!','preco',c=>{c.trata+=2}],['Faz tempo, não?','preco']]},
 preco:c=>preco43(c),a:c=>aceita43(c),b:c=>aceita43(c),c:c=>aceita43(c),basta:{f:'Padre, o senhor negocia melhor do que muito colega meu. Chegamos ao limite.',r:[['Então está fechado.','fim']]},
 fim:c=>fecha43t(c,'Contrato de palavra. Para um padre, basta.')}}
}
// Depois de cada acerto com Helena: quem a ouviu com carinho consegue pedir mais.
function resto43(c){
 const podia=c.nego<c.trata+1,r=[]
 if(podia){if(!c.usou.a&&c.nego<3)r.push(['E as parcelas, podem ser menores?','menor',c=>{const t=c.k.parc*c.k.n;c.k.n+=4;c.k.parc=Math.ceil(t*1.03/c.k.n/5)*5;c.usou.a=1;c.nego++}])
 if(!c.usou.b)r.push(['E se numa semana a coleta for fraca?','folga',c=>{c.k.tol=3;c.usou.b=1;c.nego++}]);if(!c.usou.c)r.push(['A entrada ainda está alta para nós.','entra',c=>{c.k.ent=1050;c.k.parc+=Math.ceil(450/c.k.n/5)*5;c.usou.c=1;c.nego++}])
 }else r.push(['Dá para melhorar mais um pouco?','basta'])
 r.push(['Está ótimo assim. Deus lhe pague.','fim']);return r
}
function terra43(i,ent,parc,n,tol){return {i,trata:0,nego:0,k:{ent,parc,n,tol}}}
function preco43(c){
 const k=c.k;return {f:'Quero '+cash(k.ent)+' de entrada e mais '+k.n+' parcelas semanais de '+cash(k.parc)+'. Espero '+tolerancia43(k.tol)+' de atraso, não mais.',r:pede43(c)}
}
function pede43(c){
 const k=c.k,r=[],pode=c.nego<Math.max(1,c.trata+1)
 const t=(n,no,fn,e)=>r.push([n,pode?no:'basta',pode?fn:null,null,e])
 if(!c.usA)t('Parcelas menores, por mais tempo?','a',()=>{const v=k.parc*k.n;k.n+=5;k.parc=Math.ceil(v*1.04/k.n/5)*5;c.usA=1;c.nego++;c.ult='Dá para fazer '+k.n+' parcelas de '+cash(k.parc)+'.'},'Parcela menor')
 if(!c.usB)t('Se atrasar um pouco, o senhor espera?'.replace('o senhor',/^Dona/.test(c.nome)?'a senhora':'o senhor'),'b',()=>{k.tol+=2;c.usB=1;c.nego++;c.ult='Espero até '+tolerancia43(k.tol)+'. Está bom?'},'Mais tolerância')
 if(!c.usC)t('Consegue baixar a entrada?','c',()=>{const d=Math.round(k.ent*.35/50)*50;k.ent-=d;k.n+=Math.ceil(d/k.parc);c.usC=1;c.nego++;c.ult='Entrada de '+cash(k.ent)+', com '+k.n+' parcelas de '+cash(k.parc)+'.'},'Entrada menor')
 r.push(['Fechado.','fim']);return r
}
const aceita43=c=>({f:c.ult||'Pode ser.',r:pede43(c)})
const fecha43t=(c,t)=>({f:t,r:[['Deus lhe pague. Salve Maria!']],faz(){h43().lotes[c.i]={ent:c.k.ent,parc:c.k.parc,n:c.k.n,tol:c.k.tol,total:c.k.parc*c.k.n,debt:0,due:null,atraso:0}}})
for(const i of [1,2,3])DIAL43['lote'+i].fim=()=>landMenu(i)

// Quando cada pessoa aparece, na ordem da história.
const casaMissas43=()=>s.own&&ready()?s.masses-(h43().prontaEm??s.masses):0
const EV43=[
 {id:'helena',se:()=>!s.own&&s.masses>0&&!story14().contrato,ja:1},
 {id:'cobranca',se:()=>s.own&&!!story14().aviso&&story14().arrears>0},
 {id:'chave',se:()=>s.own&&s.ch.rep===0&&!Object.keys(h43().ajuda).length&&!ready()},
 {id:'miguel',se:()=>s.own&&ready()&&story14().invited&&!media14().active},
 {id:'estudo',se:()=>s.masses>0&&s.day>0,d:'Tem uma pergunta sobre a Missa'},
 {id:'caridade',se:()=>(cont41().visitas||0)>=1,d:'Está aflita pelo marido'},
 {id:'vigor',se:()=>(cont41().visitas||0)>=2,d:'Está preocupada com o senhor'},
 {id:'zelo',se:()=>(cont41().visitas||0)>=3&&feito43('miguel')},
 {id:'confraria',se:()=>s.own&&ready()&&casaMissas43()>=1},
 {id:'criticas',se:()=>feito43('miguel')&&casaMissas43()>=4&&media14().followers>=10,d:'Viu maldades na internet'},
 {id:'pregacao',se:()=>casaMissas43()>=5,d:'Quer falar do sermão'},
 {id:'cuidado',se:()=>casaMissas43()>=6},
 {id:'atelie',se:()=>s.own&&ready()&&!story14().debt&&level()>=5&&!tem25('oficina').length,d:'Mandou uma mensagem para a capela'},
 {id:'vocacao',se:()=>casaMissas43()>=9&&level()>=5,d:'Quer contar um segredo'},
 {id:'auxiliares',se:()=>rank14('hands')>0&&casaMissas43()>=10},
 ...[1,2,3].map(i=>({...evLote43(i),d:'Quer vender o terreno vizinho'}))]
