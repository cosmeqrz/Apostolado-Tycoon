// O benfeitor, os terrenos das grandes obras, os rapazes com vocação, os padres que ajudam e os pedidos na internet.
/* ---------- Pessoas ---------- */
const RAP46=['Tiago Lemos','Daniel Nogueira','André Pires','Lucas Amorim','Caio Bastos','Elias Fontes','Murilo Sampaio','Davi Queirós','Jonas Teles','Otávio Reis','Vítor Lacerda','Samuel Prado','Heitor Vilela','Mateus Rangel','Simão Carvalho','Felipe Dourado','Ícaro Mendes','Renato Salles','Augusto Neri','Estêvão Luz','Bruno Cordeiro','Hugo Paiva','Leandro Vaz','Marcelo Pinho','Nicolas Araújo','Paulo Tavares','Rui Sequeira','Saulo Brito','Túlio Matos','Ulisses Freire','Vicente Lobo','Xavier Couto','Yuri Campelo','Abel Fonseca','Benício Moura','Cláudio Serra','Diogo Leal','Emanuel Cruz','Fábio Guerra','Gustavo Horta']
const PADRES46={
 estevao:{n:'Padre Estêvão',d:'Perseguido por rezar a Missa antiga. Paciente no confessionário.',bom:'fieis',falas:['Salve Maria! Aqui eu voltei a respirar.','O confessionário é o melhor lugar do mundo para um padre.','Fui mandado embora por causa do latim. E o latim me trouxe até aqui.']},
 rafael:{n:'Padre Rafael',d:'Jovem, estudioso e bom professor de latim.',bom:'aulas',falas:['Os rapazes já leem São Jerônimo. Devagar, mas leem!','Salve Maria, padre Antônio. Amanhã começamos a terceira declinação.','Quem reza bem estuda bem.']}}
const SERV46={
 fieis:['Atender os fiéis','users','Faz as visitas e responde aos pedidos que o senhor não puder atender.'],
 missa:['Celebrar a Missa do dia','church','Se o senhor não celebrar, ele reza a Missa. As grandes cerimônias ficam com o senhor.'],
 aulas:['Cuidar dos rapazes','graduation-cap','Dá a aula do dia no pré-seminário.'],
 colegio:['Cuidar do colégio','school','Ensina o Catecismo e ouve as confissões dos alunos.'],
 folga:['Descansar','moon','Um dia de oração e repouso.']}
const fixos46=()=>Object.keys(g46().padres),custoPadre46=14
const ondeRap46=()=>ob46('seminario').n>0

/* ---------- Conversas ---------- */
const rapNovo46=n=>{const l=g46().rap;for(const q of RAP46){if(n<=0)break;if(!l.includes(q)){l.push(q);n--}}}
Object.assign(DIAL43,{
benfeitor:{t:'O benfeitor',quem:'Comendador Olavo',papel:'Dono de fábrica, viúvo',voz:150,dados:()=>({k:{val:12000,dias:60,m:14,v:10,t:3},trata:0,nego:0}),nos:{
 inicio:{f:['Bom dia, padre. Olavo Brandão. Viajei quatro horas para ver se é verdade o que dizem da sua capela.','A minha Celeste queria fundar um colégio católico. Morreu sem ver. Eu tenho o dinheiro, mas não tenho confiança em ninguém.'],r:[['Vamos rezar pela dona Celeste, antes de falar em dinheiro.','reza',c=>{c.trata+=2}],['Conte-me como era o colégio que ela queria.','sonho',c=>{c.trata++}],['E quanto o senhor pretende doar?','seco']]},
 reza:{f:['…','Faz tempo que ninguém reza comigo, padre. Obrigado.'],r:[['Que escola ela sonhava?','sonho']]},
 sonho:{f:'Catecismo toda manhã, latim, matemática de verdade e criança brincando no pátio. Nada de moda. Colégio que forma santo.',r:[['É exatamente o que falta aqui.','prova'],['Posso lhe apresentar as crianças que vão fazer a Primeira Comunhão.','prova',c=>{c.trata++}]]},
 seco:{f:'O senhor vai direto ao ponto. Os que me enganaram também iam.',r:[['Tem razão. Perdoe-me. Fale-me da sua esposa.','sonho'],['Então me ponha à prova.','prova']]},
 prova:c=>({f:['Pois eu quero ver obra, não promessa. Em '+c.k.dias+' dias, celebre '+c.k.m+' Missas, visite '+c.k.v+' famílias e prepare '+c.k.t+' crianças para a Primeira Comunhão, em casa ou em aula.','E nenhuma parcela atrasada. Quem não cuida do pouco não cuida do muito. Se cumprir, eu dou '+cash(c.k.val)+' para o colégio.'],r:pede46b(c)}),
 tempo:c=>({f:'Está bem. '+c.k.dias+' dias. Pressa nunca fez parede reta.',r:pede46b(c)}),
 mais:c=>({f:'Hum… Pela Celeste. Chego a '+cash(c.k.val)+', se o colégio tiver uma capela com o nome dela no pórtico.',r:pede46b(c)}),
 menos:c=>({f:'Doze Missas, então. Mas nas visitas eu não mexo. Pastor tem que cheirar a ovelha.',r:pede46b(c)}),
 basta:{f:'Padre, eu negociei a vida toda. Paramos aqui.',r:[['Está justo. Aceito a prova.','fim']]},
 fim:{f:['Então está combinado. Eu volto para ver com os meus olhos.','E não me agradeça. Agradeça à Celeste.'],r:[['Deus lhe pague. Salve Maria!']],faz(c){g46().benf={...c.k,de:s.day,ate:s.day+c.k.dias,m0:s.masses,v0:cont41().visitas||0,t0:(cont41().tipo[4]||0)+(cont41().catec46||0)}}}},
 fim(){sound15('level');note('A prova do comendador começou. Acompanhe em Missões.')}},
benfeitor2:{t:'O comendador volta',quem:'Comendador Olavo',papel:'Benfeitor do colégio',voz:150,nos:{
 inicio:{f:['Padre… eu vim dois domingos sem avisar. Fiquei lá atrás, de chapéu na mão.','Vi o senhor confessar até tarde. Vi os meninos respondendo a Missa. A Celeste teria chorado.'],r:[['O senhor devia ter vindo tomar um café conosco!','da'],['Tudo é graça de Deus.','da']]},
 da:()=>({f:['Aqui está: '+cash(g46().benf.val)+'. É só para o colégio, nem um centavo para outra coisa.','Há dois terrenos lado a lado bem no centro, entre a praça e a Santa Casa. Compre, quite e comece. Eu quero ouvir criança gritando naquele pátio!'],r:[['O colégio vai rezar pelo senhor e pela dona Celeste, todos os dias.','fim']],faz(){const g=g46();if(!g.colegio.lib){g.colegio.lib=1;g.colegio.fundo+=g.benf.val;g.benf.ok=1}}}),
 fim:{f:'Então valeu a viagem. Salve Maria, padre.',r:[['Salve Maria, comendador!']]}},
 fim(){sound15('win');note('O colégio foi liberado. Veja os terrenos no mapa da cidade.')}},
benfeitor3:{t:'O prazo acabou',quem:'Comendador Olavo',papel:'Dono de fábrica, viúvo',voz:150,nos:{
 inicio:{f:'O prazo passou, padre, e faltou parte do combinado. Eu esperava mais.',r:[['O senhor tem razão. Dê-me mais uma oportunidade.','outra'],['Uns adoeceram, outros precisaram de mim. Fiz o que pude.','outra',c=>{c.trata=1}]]},
 outra:c=>({f:(c.trata?'Eu sei. Perguntei na cidade, e só ouvi coisa boa.':'Todo mundo merece uma segunda chance. Só uma.')+' Mais 45 dias. Mas agora são '+cash(Math.round(g46().benf.val*(c.trata?.95:.85)/100)*100)+'.',r:[['Aceito. Deus lhe pague pela paciência.']],faz(){const b=g46().benf;b.val=Math.round(b.val*(c.trata?.95:.85)/100)*100;b.ate=s.day+45}})}},
rapazes:{t:'Três rapazes batem à porta',quem:'Tiago Lemos',papel:'Dezoito anos, filho de lavradores',voz:236,nos:{
 inicio:{f:['Salve Maria, padre. Eu sou o Tiago. Aqueles dois são o Daniel e o André. A gente veio de ônibus.','Os três querem ser padres. Mas onde nós fomos, riram quando falamos em batina e latim.'],r:[['Entrem. Já almoçaram?','comida',c=>{c.trata=1}],['E por que vocês querem ser padres?','porque']]},
 comida:{f:'Ainda não, padre… O Daniel dividiu a banana dele com a gente.',r:[['Minha mãe vai gostar de vocês. Agora me contem: por que padres?','porque']]},
 porque:{f:'Eu vi o meu avô morrer sem confissão, porque não havia padre. Eu não quero que isso aconteça com mais ninguém.',r:[['Deus pode ter falado com você naquele dia.','casa',da43(8,4)],['É um bom começo. Mas vocação se prova com tempo e oração.','casa',da43(10,2)]]},
 casa:{f:'A gente dorme em qualquer lugar. Sabemos capinar, pintar, cuidar de bicho. Só queremos aprender.',r:[['Fiquem na chácara. De manhã trabalho e oração, à tarde aula.','fim'],['Os pais de vocês sabem e concordam?','pais']]},
 pais:{f:'Sabem, padre. A minha mãe mandou esta carta e um terço para o senhor.',r:[['Então fiquem. Vou dar aula a vocês todas as tardes.','fim',da43(0,6)]]},
 fim:{f:'Deus lhe pague! A gente começa pela horta ou pelo latim?',r:[['Pela capela. Primeiro, rezar.']],faz(){const g=g46();if(!g.rap.length)rapNovo46(3);g.rapDia=s.day}}},
 fim(){sound15('level');note('Os rapazes moram na chácara e ajudam no serviço. Dê aula a eles no menu Padre.')}},
estevao:{t:'Um padre perseguido',quem:'Padre Estêvão',papel:'Sacerdote sem paróquia',voz:205,nos:{
 inicio:{f:['Salve Maria, padre Antônio. Perdoe a hora. Só trago esta mala e o meu breviário.','Celebrei a Missa de sempre para doze pessoas. No dia seguinte trocaram a fechadura da minha casa.'],r:[['Sei bem o que é isso. Entre, a casa é sua.','casa',c=>{c.trata=1}],['O que disseram ao senhor?','disse']]},
 disse:{f:'Que eu dividia o povo. Mas o povo só pediu para se ajoelhar.',r:[['Aqui ninguém é mandado embora por se ajoelhar.','casa',c=>{c.trata=1}]]},
 casa:{f:'Não quero ser um peso. Posso confessar, visitar doentes, celebrar cedo. O senhor cuida das obras, e eu cuido do que mandar.',r:[['Comece pelos fiéis. Eles precisam de um confessor todos os dias.','fim',()=>{g46().serv0='fieis'}],['Os rapazes precisam de um professor.','fim',()=>{g46().serv0='aulas'}],['Primeiro descanse uns dias.','fim',()=>{g46().serv0='folga';award(4,8)}]]},
 fim:{f:'Faz meses que eu não durmo em paz. Que Nossa Senhora lhe pague, meu irmão.',r:[['A mesa está posta, padre Estêvão.']],faz(){g46().padres.estevao??={xp:0,serv:g46().serv0||'fieis'}}}},
 fim(){sound15('level');note('Padre Estêvão mora na chácara. Escolha o serviço dele no menu Padre.')}},
rafael:{t:'O segundo padre',quem:'Padre Rafael',papel:'Recém-ordenado',voz:255,nos:{
 inicio:{f:['Salve Maria! Padre Antônio, eu vi os vídeos do pré-seminário. Ordenei-me no ano passado.','Pedi para aprender a Missa antiga, e me disseram que era melhor eu procurar outro lugar. Então procurei.'],r:[['E o que o senhor sabe fazer?','sabe'],['O senhor sabe que aqui a vida é pobre?','pobre']]},
 pobre:{f:'Melhor. Nosso Senhor também não tinha onde reclinar a cabeça.',r:[['Boa resposta. E o que sabe fazer?','sabe',da43(4,4)]]},
 sabe:{f:'Latim, grego e um pouco de violino. Cozinhar, não. Disso eu peço perdão desde já.',r:[['Um professor de latim! Os rapazes vão comemorar.','fim',()=>{g46().serv1='aulas'}],['O colégio precisa de um capelão.','fim',()=>{g46().serv1='colegio'},()=>ob46('colegio').n>0]]},
 fim:{f:'Então posso ficar? Vou buscar os livros. São onze caixas…',r:[['Onze caixas? Chame os rapazes!']],faz(){g46().padres.rafael??={xp:3,serv:g46().serv1||'aulas'}}}},
 fim(){sound15('level');note('Padre Rafael agora faz parte da casa.')}},
lotec1:{t:'A Quadra do Moinho',rua:true,quem:'Dona Quitéria',papel:'Dona da Quadra do Moinho',voz:352,dados:()=>terra43('c1',900,230,9,1),nos:{
 inicio:{f:['Salve Maria, padre! Um colégio aqui no centro? Neste quarteirão o meu pai moía o milho da cidade toda.','Só tenho um pedido: não derrubem a pedra do moinho.'],r:[['Vamos pôr a pedra no meio do pátio, com o nome do seu pai.','preco',c=>{c.trata+=2}],['Uma pedra velha pode atrapalhar a obra…','preco'],['A senhora estudou aqui perto?','estudo']]},
 estudo:{f:'Eu? Só até a segunda série. Era longe demais. Por isso o meu coração balança com essa escola.',r:[['Então os seus netos vão estudar aqui, sem pagar nada.','preco',c=>{c.trata+=2}]]},
 preco:c=>preco43(c),a:c=>aceita43(c),b:c=>aceita43(c),c:c=>aceita43(c),basta:{f:'Aí fica apertado para mim, padre.',r:[['Então fechamos como está.','fim']]},fim:c=>fecha43t(c,'Combinado. O pai deve estar contente, lá onde estiver!')}},
lotec2:{t:'A Quadra da Figueira',rua:true,quem:'Seu Anselmo',papel:'Dono da Quadra da Figueira',voz:182,dados:()=>terra43('c2',1100,270,9,1),nos:{
 inicio:{f:['Padre, eu já tinha quase vendido. Um homem quer pôr um depósito de pneus ali.','Mas a minha mulher disse que, se eu vender para ele, durmo na varanda.'],r:[['A sua mulher é uma santa. Escute o conselho dela!','preco',c=>{c.trata+=2}],['Quanto ele ofereceu?','oferta'],['Um depósito ao lado da Santa Casa seria um perigo.','preco',c=>{c.trata++}]]},
 oferta:{f:'Cinco mil, à vista. Mas dinheiro de um lado, varanda do outro…',r:[['Não chego lá, mas pago certinho, e os seus netos terão escola.','preco',c=>{c.trata++}]]},
 preco:c=>preco43(c),a:c=>aceita43(c),b:c=>aceita43(c),c:c=>aceita43(c),basta:{f:'Mais do que isso, quem dorme na varanda sou eu, padre!',r:[['Então está fechado.','fim']]},fim:c=>fecha43t(c,'Fechado! Vou contar em casa que fiz um bom negócio com Deus.')}},
lotes1:{t:'O Sítio da Nascente',rua:true,quem:'Seu Firmino',papel:'Dono do Sítio da Nascente',voz:168,dados:()=>terra43('s1',800,200,10,2),nos:{
 inicio:{f:['Salve Maria, padre. É verdade que o senhor quer fazer padres aqui no sítio?','O meu irmão mais velho foi seminarista. Morreu de febre antes de se ordenar. O sítio era dele.'],r:[['Como ele se chamava? Vou rezar a próxima Missa por ele.','irmao',c=>{c.trata+=2}],['Aqui é tranquilo. Bom para rezar e estudar.','preco',c=>{c.trata++}]]},
 irmao:{f:'Antônio, como o senhor. Ele dizia que perto da nascente dá para ouvir Deus melhor.',r:[['Então o oratório vai ter o nome dele.','preco',c=>{c.trata++}]]},
 preco:c=>preco43(c),a:c=>aceita43(c),b:c=>aceita43(c),c:c=>aceita43(c),basta:{f:'Por mim eu dava de graça, padre. Mas tenho remédio para comprar.',r:[['Eu entendo. Fechamos assim.','fim']]},fim:c=>fecha43t(c,'Está feito. Cuidem bem da nascente, que a água é boa.')}}
})
function pede46b(c){
 const r=[],pode=c.nego<c.trata,t=(n,no,fn,e)=>r.push([n,pode?no:'basta',pode?fn:null,null,e])
 if(!c.uA)t('Sessenta dias é pouco. Podemos ter mais tempo?','tempo',c=>{c.k.dias+=30;c.uA=1;c.nego++},'Mais prazo')
 if(!c.uB)t('Dá para pedir menos Missas?','menos',c=>{c.k.m=12;c.uB=1;c.nego++},'Prova mais leve')
 if(!c.uC&&c.trata>1)t('Um colégio completo custa mais do que isso.','mais',c=>{c.k.val+=2000;c.uC=1;c.nego++},'Doação maior')
 r.push(['Aceito a prova.','fim']);return r
}
const benf46=()=>{const b=g46().benf;if(!b)return null;const p=[['Missas',s.masses-b.m0,b.m],['Visitas',(cont41().visitas||0)-b.v0,b.v],['Crianças avaliadas e aulas',(cont41().tipo[4]||0)+(cont41().catec46||0)-b.t0,b.t]].map(q=>[q[0],Math.max(0,Math.min(q[1],q[2])),q[2]]);const div=story14().arrears>0||Object.values(h43().lotes).some(l=>l?.atraso>0);return {...b,p,div,feito:p.every(q=>q[1]>=q[2])&&!div}}

/* ---------- Padres de visita ---------- */
// De tempos em tempos passa um padre. Ele ajuda por um dia, e o padre Antônio decide a espórtula.
const VIS46=[
 {n:'Padre Inácio',p:'Missionário aposentado',v:160,f:['Salve Maria! Estou de passagem para a serra. Trinta anos de missão no Norte, de canoa.','Posso descansar aqui hoje? E, se quiser, ajudo no que for preciso.'],r:[['Conte aos fiéis as histórias da missão.','Contei a do jacaré que assistia à Missa. As crianças não queriam ir embora!',()=>{s.ch.returning=Math.min(25,s.ch.returning+5)}],['Atenda as confissões, por favor.','Confessei até escurecer. Que fé tem esse povo!',()=>{award(0,24)}]]},
 {n:'Frei Bernardo',p:'Capuchinho',v:190,f:['Paz e bem, padre! Vim a pé desde a cidade vizinha. A sandália reclamou, mas chegou.','Ouvi dizer que aqui se canta gregoriano. Verdade?'],r:[['Venha ensaiar com o coro.','O coro tem boas vozes. Faltava só soltar o ar!',()=>{award(14,12)}],['Fale aos rapazes sobre a pobreza.','Falei de São Francisco. Um deles me deu os sapatos. Fiquei sem jeito!',()=>{g46().rap.length?g46().aulas++:award(10,10)}]]},
 {n:'Cônego Eusébio',p:'Setenta e sete anos',v:140,f:['Meu filho, ordenei-me quando só havia uma Missa: esta. Deixe-me celebrar no seu altar antes de morrer.','As mãos tremem, mas a memória, não. “Introíbo ad altáre Dei…”'],r:[['O altar é seu, cônego.','Chorei na consagração. Há cinquenta anos eu esperava por isso.',()=>{award(10,26)}],['Ensine-me o que os livros não contam.','Anotou tudo? A reverência está nos dedos, meu filho.',()=>{award(36,4)}]]},
 {n:'Padre Tomé',p:'Padre itinerante',v:215,f:['Salve Maria. A minha paróquia é um carro velho: atendo onze famílias espalhadas por três cidades.','Hoje o carro parou aqui na porta. Deve ser coisa da Providência.'],r:[['Fique. Os rapazes entendem de motor.','Consertaram! Em troca, atendi os seus doentes desta rua.',()=>{award(8,16);s.ch.returning=Math.min(25,s.ch.returning+2)}],['Pregue na Missa de amanhã.','Falei da Cruz. Ninguém tossiu. Acho que gostaram.',()=>{s.ch.returning=Math.min(25,s.ch.returning+4);award(6,14)}]]}]
VIS46.forEach((q,i)=>{const da=(v,t,no)=>['Dar '+cash(v)+' de espórtula.',no,()=>{spend(v);s.ch.esp46=(s.ch.esp46||0)+v;award(Math.round(v/6),Math.round(v/8));s.ch.g46.reza=s.day+Math.round(v/20)},()=>canPay(v),t]
 DIAL43['pv'+i]={t:q.n+' de visita',quem:q.n,papel:q.p,voz:q.v,nos:{inicio:{f:q.f,r:q.r.map((r,k)=>[r[0],'d'+k,r[2]])},...Object.fromEntries(q.r.map((r,k)=>['d'+k,{f:[r[1],'Preciso seguir viagem, padre.'],r:[da(30,'Ajuda simples','ok'),da(60,'Generosa','bom'),da(120,'Muito generosa','bom'),['Hoje só posso oferecer a minha oração.','nada']]}])),
 ok:{f:'Deus lhe pague. Dá para o ônibus e para um lanche.',r:[['Boa viagem. Reze por nós!']]},bom:{f:'Isto é demais, padre… Vou rezar as próximas Missas pela sua obra.',r:[['Salve Maria. A porta está sempre aberta.']]},nada:{f:'E eu a recebo com gosto. A oração não pesa na mala.',r:[['Boa viagem. Salve Maria!']]}},
 fim(){const g=g46();g.vez=(i+1)%VIS46.length;g.prox=s.day+15+Math.floor(daily7(4601)*8);delete h43().fe['pv'+g.vez];soma41('visitantes');save()}}})
EV43.push(
 {id:'benfeitor',se:()=>s.own&&ready()&&!story14().house&&!story14().debt&&level()>=7&&casaMissas43()>=10&&feito43('miguel')&&!g46().benf,d:'Veio de longe para conhecer a obra'},
 {id:'benfeitor2',se:()=>!!benf46()?.feito&&!g46().colegio.lib,d:'Viu tudo e quer conversar'},
 {id:'benfeitor3',se:()=>{const b=benf46();return !!b&&!b.feito&&!b.ok&&s.day>b.ate},d:'O prazo combinado terminou'},
 {id:'rapazes',se:()=>s.own&&ready()&&!story14().house&&feito43('vocacao')&&level()>=7&&casaMissas43()>=12,d:'Três rapazes querem ser padres'},
 {id:'estevao',se:()=>g46().aulas>=3,d:'Chegou com uma mala na mão'},
 {id:'rafael',se:()=>ob46('seminario').n>=5&&!!g46().padres.estevao,d:'Quer morar e trabalhar aqui'},
 ...VIS46.map((_,i)=>({id:'pv'+i,se:()=>s.own&&ready()&&level()>=5&&(g46().vez||0)===i&&s.day>=(g46().prox??=s.day+3),d:'Está de passagem'})))
// O comendador pode voltar mais de uma vez.
const EVb46=DIAL43.benfeitor3;EVb46.fim=()=>{h43().fe.benfeitor3=0;save()}

/* ---------- Terrenos das obras ---------- */
const TER46={c1:['Quadra do Moinho','colegio','lotec1'],c2:['Quadra da Figueira','colegio','lotec2'],s1:['Sítio da Nascente','seminario','lotes1']}
function lote46(i,volta){
 const [n,k,d]=TER46[i],o=h43().lotes[i],E=ETA46[k]
 if(!o)return card(n,'O dono aceita vender em parcelas. As suas respostas mudam o preço da entrada, das parcelas e o prazo.')+btn(icon('message-circle')+'Conversar com '+DIAL43[d].quem,()=>{D.close();conversa43(d,volta)},'gold')
 if(o.meu)return card(n,icon('check')+' Quitado. Já pertence à obra.')
 const f=ob46(k).fundo,pg=(v,fn)=>()=>{if(!paga46(k,v))return note('Faltam '+cash(falta46(k,v))+'.');sound15('level');fn();save();volta()}
 if(o.ent)return card(n+' • entrada de '+cash(o.ent),'Depois, '+Math.ceil(o.total/o.parc)+' parcelas semanais de '+cash(o.parc)+'. O dono tolera '+tolerancia43(o.tol)+' de atraso.')+btn(tem46(k,o.ent)?'Dar a entrada • '+cash(o.ent):'Faltam '+cash(falta46(k,o.ent)),pg(o.ent,()=>{o.ent=0;o.debt=o.total;o.due=s.day+7}),tem46(k,o.ent)?'gold':'off15')
 return card(n+' • restam '+cash(o.debt),'Próxima parcela em '+fmt(o.due)+'. Sai primeiro do fundo da obra ('+cash(f)+').'+(o.atraso?'<br><b>'+o.atraso+(o.atraso===1?' parcela atrasada.':' parcelas atrasadas.')+'</b>':''))+'<progress max='+o.total+' value='+(o.total-o.debt)+'></progress>'+btn('Adiantar uma parcela • '+cash(Math.min(o.parc,o.debt)),pg(Math.min(o.parc,o.debt),()=>{o.debt-=Math.min(o.parc,o.debt);o.atraso=0;if(!o.debt)quita46(i)}),'')+(tem46(k,o.debt)?btn('Quitar tudo • '+cash(o.debt),pg(o.debt,()=>{o.debt=0;quita46(i)}),'gold'):'')
}
function quita46(i){const o=h43().lotes[i];o.debt=0;o.meu=1;o.atraso=0;sound15('win');note(TER46[i][0]+' está quitado.')}
// O que aparece ao chegar em cada obra pelo mapa.
function chegaObra46(k,J){
 const o=ob46(k),E=ETA46[k],volta=()=>visita39?.J===J?chegaObra46(k,J):obras46();let h=''
 const ls=k==='colegio'?['c1','c2']:['s1'],meus=ls.every(terra46)
 if(!meus&&!o.n){
 if(k==='colegio'&&!o.lib)h=card('Um quarteirão vazio no centro','O moinho parou há muitos anos e o mato tomou conta. A placa de “vende-se” já desbotou.')
 else if(k==='seminario'&&(!g46().rap.length||g46().aulas<4))h=card('Um sítio vizinho da chácara','Silêncio, sombra e uma nascente de água boa.'+(g46().rap.length?' Dê 4 aulas aos rapazes antes de procurar uma casa para eles ('+g46().aulas+' até agora).':' O dono aparece de vez em quando para ver a cerca.'))
 else h=(o.fundo?'<p class=lead43>'+icon('piggy-bank')+'Fundo da obra: '+cash(o.fundo)+'</p>':'')+ls.map(i=>'<section class=box15>'+lote46(i,volta)+'</section>').join('')
 }else h=card(o.n?E.nivel[nv46(o.n)-1]+' • '+pessoas46(k)+' '+E.gente:'O terreno é da capela',o.obra?'Em obras: '+E.e[o.obra.i][0]+'. Fica pronto '+dia41(o.obra.ate)+'.':o.n<12?'Próxima etapa: '+E.e[o.n][0]+'.':'A obra está completa.')+btn(icon('map-pin')+'Entrar',()=>{const vai=()=>visita46(k);D.close();visita39?visita39.sai({ir46:k}):vai()},'gold')
 sheet15('v15-small v44',LUG44[k].n(),h+btn(visita39?'Continuar pela cidade':'Voltar',()=>visita39?D.close():obras46(),''))
}

/* ---------- Mapa: o lado novo da cidade ---------- */
Object.assign(LUG44,{
 colegio:{n:()=>ob46('colegio').n?'Colégio':'Quadra do Moinho',ic:'school',porta:[32,7],ponto:[32,7.4,-1],bx:[24.5,-5,40,5.2]},
 seminario:{n:()=>ob46('seminario').n?'Pré-seminário':'Sítio da Nascente',ic:'graduation-cap',porta:[32,-8.4],ponto:[31,6.6,-14.5],bx:[24.5,-22,40,-9.8]}})
const chao46=chao44;chao44=function(){
 chao46();start();B(32,-.3,0,17.4,.6,47,0x9dae62);B(32,.012,7,17.4,.05,3.9,0xcbbfa5);B(32,.045,7,17.4,.05,3,0xa29a8c);for(let i=0;i<46;i++)B(23.6+(i*7919%170)/10,.07,7+((i*31)%25)/10-1.25,.5,.02,.26,0x958d80)
 B(23.4,.047,-6,3.2,.05,2.8,0xa29a8c);B(32,.022,-7.2,16.4,.05,2.6,0xc9a673,true);B(25,.024,-6.6,2.4,.05,2.6,0xc9a673);for(let i=0;i<13;i++)B(26+i*1.1,.05,-7.2+(i%2?.6:-.6),.8,.02,.12,0xb48f5e)
 for(let i=0;i<8;i++)C(26.4+i*1.8,.02,17+Math.sin(i*1.1)*1.2,2.9,.05,2.3,0x86b9c6);bake()
 start();for(const [x,z,q] of [[25,12,1.1],[28.4,20.8,1],[33.6,11.8,.9],[38.6,13,1.2],[39.4,20.4,1.1],[24.2,-20.6,1.2],[40,-20.4,1.25],[24.4,-12.6,.9],[40,-4.4,.95],[23.8,-3.4,.85]])tree(x,z,q)
 for(const [k,z,q] of [['colegio',-.6,.5],['seminario',-15.4,.5]])if(!ob46(k).n){if(k==='colegio'){for(let i=0;i<9;i++)G(26+i*1.55,.28,-2.4+(i%3)*2.4,.55,.5,.55,i%2?0x8daa50:0x7f9a45);C(33,.28,1.6,1.8,.5,1.8,0xb9ab92,true);C(33,.55,1.6,.3,.1,.3,0x7a7466)}else{predio44(31.6,-16,0,{w:3.4,d:2.8,h:2.2,cor:0xe9dcc0,telha:0x8a4a3a,porta:0x6b4a30,jan:[],lado:0});for(const [x,z] of [[28,-13],[35.4,-13.4],[36.6,-18]])tree(x,z,.9)}}
 bake()
 for(const [k,z] of [['colegio',.4],['seminario',-14.2]]){const o=ob46(k);if(!o.n&&!o.obra)continue;const m=objeto45(()=>{B(0,.03,-1.4,28,.06,22,0xa9b56c);desenha46(k,o.n,o);if(o.obra){const [x,q]=lugar46[k][o.obra.i];andaime46(x,q+3)}});m.scale.setScalar(.54);m.position.set(32,0,z);root.add(m)}
}
{const c=CENAS39.cidade,m=c.monta,lar=c.tam;c.pan=[26,17];c.tam=()=>innerWidth<innerHeight?[27,40]:[65,39];c.centro=J=>innerWidth<innerHeight?[J.c44?.[0]??0,0,J.c44?.[1]??2]:[10.4,0,-1.9]
 c.monta=(J,A)=>{m(J,A);J.cam43={left:-44,right:44,top:44,bottom:-44};Object.assign(sun.shadow.camera,J.cam43);sun.shadow.camera.updateProjectionMatrix();J.limites=[-22,-22,40,22];J.blocos.push([24.4,-4.9,40,5.2],[24.4,-22,40,-9.4],[22,-22,24.4,-9.4],[22,-4.6,24.4,5.2],[24.4,8.8,40,22],[22,8.8,24.4,22]);const [x,z]=J.v.pos||LUG44.chacara.porta;J.c44=[clamp(x*.6,-9,x>22?26:9),clamp(z*.6,-9,9)]
 for(const k of ['colegio','seminario']){const o=J.alvos.find(o=>o.k===k);if(!o)continue;if(ob46(k).obra)o.e.querySelector('b').insertAdjacentHTML('beforeend','<em>'+icon('hammer')+'</em>')}icons()}}
const lugar46a=lugarAbre44;lugarAbre44=function(k,J){return k==='colegio'||k==='seminario'?chegaObra46(k,J):lugar46a(k,J)}

/* ---------- Pedir ajuda na internet ---------- */
const POST46=[['foto','Foto da obra','camera',4,1,'Tijolo por tijolo. Cada um tem o nome de um benfeitor.'],['video','Vídeo com quem mora ou estuda ali','video',8,1.5,'“Rezem por nós, que nós rezamos por vocês todos os dias.”'],['carta','Carta aos benfeitores','pen-line',5,1.15,'Escrita à mão, contando para onde foi cada moeda.'],['missa','Missa pelos benfeitores','church',6,1.3,'No primeiro sábado, a Missa será por quem ajuda esta obra.']]
const comenta46=['Mandei uma ajudinha, padre. Salve Maria!','Meu avô ajudou a construir uma capela. Agora é a minha vez.','É pouco, mas é de coração.','Que Deus mande muitas vocações!','Aqui de longe, rezando pela obra.','Meus filhos quebraram o cofrinho para ajudar.']
function rende46(i){const c=g46().camp,m=media14(),f=m.followers||0,rep=c.ult===i?.5:1;return Math.round((22+Math.sqrt(f)*7+f*.12+rank14('voice')*9)*POST46[i][4]*rep*(buff43()?1.2:1)*(1+.05*rank14('honra')))}
function campanha46(k,volta){
 const c=g46().camp,E=ETA46[k],o=ob46(k),i=o.n,nome=!o.n&&!(k==='colegio'?terra46('c1')&&terra46('c2'):terra46('s1'))?'O terreno':i>11?'Manter a casa':E.e[i][0],l=k==='seminario'?h43().lotes.s1:null,meta=nome==='O terreno'?(k==='seminario'?l?(l.ent||0)+(l.debt||l.total||0):2800:4500):i>11?0:preco46(k),pg=today('camp46'),de=()=>{D.close();volta?volta():obras46()}
 if(!media14().active&&!livre13())return sheet15('v15-small','Pedir ajuda na internet','<div class=empty15>'+icon('megaphone')+'<p>Primeiro, a capela precisa de uma página. Fale com Miguel depois da Missa na casinha.</p></div>'+btn('Voltar',de,''))
 sheet15('v15-small v46','Ajude o '+E.curto.toLowerCase(),'<div class=camp46><b>'+nome+'</b><progress max='+Math.max(1,meta)+' value='+Math.min(meta||1,o.fundo)+'></progress><span>'+cash(o.fundo)+(meta?' de '+cash(meta):' no fundo')+'</span></div>'+
 (c.fala&&c.dia===s.day?'<div class=com15>'+avatar15(s.ch.people[(s.day*7)%100].name,'mini')+'<p><b>'+s.ch.people[(s.day*7)%100].name+'</b> '+comenta46[s.day%comenta46.length]+'<small>+'+cash(c.val)+' para a obra</small></p></div>':'')+
 '<div class=vids25>'+POST46.map(([q,n,ic,en,,d],j)=>'<div class="shop15">'+icon(ic)+'<span><b>'+n+'</b><small>'+d+'</small><small>'+icon('zap')+en+' de energia • cerca de '+cash(rende46(j))+(c.ult===j?' • igual ao último, rende metade':'')+'</small></span>'+(pg?icon(c.ult===j?'check':'lock'):btn('Publicar',()=>{if(!livre13()&&s.ch.energy<en)return note('Falta energia.');const v=Math.round(rende46(j)*(.85+daily7(4610+j)*.3)),f=2+Math.floor(daily7(4615)*4);o.fundo+=v;c.ult=j;c.k=k;c.dia=s.day;c.fala=1;c.val=v;c.tot=(c.tot||0)+v;c.brota=Math.round(v*.22);media14().followers+=f;media14().views+=f*11;if(!livre13())s.done.push('camp46');award(6,3,en);soma41('camp46');sound15('level');save();campanha46(k,volta)},'gold'))+'</div>').join('')+'</div>'+
 '<p class=lead43>'+(pg?'O pedido de hoje já foi publicado. Amanhã dá para fazer outro.':'Um pedido por dia. Variar o tipo rende mais, e quem viu hoje ainda ajuda nos dias seguintes.')+'</p>'+btn('Voltar',de,''))
}

/* ---------- Painéis ---------- */
function obras46(){
 const g=g46();sheet15('v15-small v46','Grandes obras',['colegio','seminario'].map(k=>{const o=g[k],E=ETA46[k],sub=o.obra?'Em obras: '+E.e[o.obra.i][0]:o.n>11?'Completo':o.n?E.nivel[nv46(o.n)-1]+' • '+pessoas46(k)+' '+E.gente:k==='colegio'?o.lib?'Faltam os terrenos ou a primeira etapa':g.benf?'A prova do comendador':'Espera por um benfeitor':g.rap.length?g.rap.length+' rapazes esperam uma casa':'Ainda sem rapazes'
 return '<div class=obra46c>'+icon(E.ic)+'<span><b>'+E.n+'</b><small>'+sub+'</small><i class=tira46>'+[...Array(12)].map((_,i)=>'<u class="'+(i<o.n?'on':'')+'"></u>').join('')+'</i></span><div>'+btn('Ir até lá',()=>o.n||livre13()||terra46(k==='colegio'?'c1':'s1')&&terra46(k==='colegio'?'c2':'s1')?visita46(k):chegaObra46(k),'gold')+btn('Pedir ajuda',()=>campanha46(k),'')+'</div></div>'}).join('')+
 (g.benf&&!g.benf.ok?prova46():'')+btn(icon('users')+'Padres da casa',()=>padres46(),'')+btn('Fechar',()=>D.close(),''))
}
function prova46(){const b=benf46();return '<section class="box15 prova46"><h3>A prova do comendador Olavo</h3>'+b.p.map(([n,v,m])=>'<div><span>'+n+'</span><progress max='+m+' value='+v+'></progress><b>'+v+'/'+m+'</b></div>').join('')+'<div><span>Contas em dia</span><i></i><b>'+(b.div?'Há atraso':'Sim')+'</b></div><p class=lead43>'+(b.feito?'Tudo cumprido. Ele vai aparecer na chácara.':'Até '+fmt(b.ate)+' • doação de '+cash(b.val))+'</p></section>'}
const CONV46=[['conf','Confessor por um dia','hand-heart',70,'Mais gente se confessa e volta à Missa.',()=>{s.ch.returning=Math.min(25,s.ch.returning+7);award(4,18)}],['preg','Pregador convidado','book-open',90,'Na Missa de hoje, as esmolas rendem 40% a mais e o povo cria fervor.',()=>{g46().preg=s.day;award(6,10)}],['prof','Professor visitante','graduation-cap',60,'Dá duas aulas aos rapazes.',()=>{g46().aulas+=2;award(6,2)},()=>g46().rap.length?'':'Ainda não há rapazes'],['sol','Dois padres para a Missa solene','crown',160,'Permite a Missa solene hoje, mesmo fora das festas.',()=>{g46().solene=s.day},()=>today('missa')?'A Missa de hoje já foi':!required()?'Hoje não há Missa':!ready()?'Precisa da capela':permitted(2)?'Hoje já é permitida':!unlocked(3)?'Nível 3 do padre':!coroPronto20()?'Falta o coro':'']]
function padres46(){
 const g=g46(),l=fixos46();sheet15('v15-small v46','Padres',
 (l.length?'<div class=turma43>'+l.map(id=>{const p=g.padres[id],P=PADRES46[id],nv=nivelT44(p);return '<div class=padre46><div>'+avatar15(P.n,'big')+'<span><b>'+P.n+'</b>'+estr44(nv)+'<small>'+P.d+'</small>'+(p.ult?'<small class=ult46>'+icon('check')+p.ult+'</small>':'')+'</span></div><div class=serv46>'+Object.entries(SERV46).map(([k,[n,ic]])=>{const off=k==='aulas'&&!g.rap.length||k==='colegio'&&!ob46('colegio').n;return btn(icon(off?'lock':ic)+'<span>'+n+'</span>',()=>{if(off)return note(k==='aulas'?'Ainda não há rapazes.':'O colégio ainda não abriu.');p.serv=k;sound15('good');save();padres46();note(P.n+': '+SERV46[k][2])},(p.serv===k?'on':'')+(P.bom===k?' bom':'')+(off?' off15':''))}).join('')+'</div></div>'}).join('')+'</div><p class=lead43>Cada padre faz o seu serviço todos os dias, até o senhor mudar. O sustento é de '+cash(custoPadre46)+' por dia.</p>'
 :'<div class=empty15>'+icon('users')+'<p>O padre Antônio ainda cuida de tudo sozinho.</p></div>')+
 '<h3>Chamar um padre de fora</h3><div class=vids25>'+CONV46.map(([k,n,ic,c,d,fn,se])=>{const t=today('conv46'+k)?'Já veio hoje':se?.()||'';return '<div class="shop15'+(t==='Já veio hoje'?' own':'')+'">'+icon(ic)+'<span><b>'+n+'</b><small>'+(t||d)+'</small></span>'+(t?icon(t==='Já veio hoje'?'check':'lock'):btn(cash(c),()=>{if(!canPay(c))return note('Faltam '+cash(c-s.funds)+'.');spend(c);fn();s.done.push('conv46'+k);soma41('chamados');sound15('level');save();padres46();note('A espórtula foi entregue. '+d)},'gold'))+'</div>'}).join('')+'</div>'+btn('Fechar',()=>D.close(),''))
}
function linhas46(row){
 const g=g46();let h='';if(!(ready()||livre13()))return h
 if(g.rap.length&&!ondeRap46())h+=today('aula46s')?row('book-open','Aula aos rapazes','A de hoje foi dada',()=>note('Amanhã tem outra aula.'),'ok'):row('book-open','Aula aos rapazes',g.rap.length+' rapazes na chácara • '+g.aulas+(g.aulas===1?' aula':' aulas'),()=>aula46('seminario'),'hot')
 if(g.benf||g.rap.length||g.colegio.lib||livre13())h+=row('school','Grandes obras',g.colegio.obra||g.seminario.obra?'Há pedreiros trabalhando':'Colégio e pré-seminário',obras46)
 if(fixos46().length||level()>=5||livre13())h+=row('users','Padres',fixos46().length?fixos46().map(i=>PADRES46[i].n.split(' ')[1]+': '+SERV46[g.padres[i].serv][0].toLowerCase()).join(' • '):'Chamar ajuda de fora',padres46)
 return h
}
const linhas46a=linhas45;linhas45=function(row){return linhas46a(row)+linhas46(row)}

/* ---------- Missa: diácono, subdiácono e quem celebra ---------- */
const permite46=permitted;permitted=function(i){return permite46(i)||i===2&&g46().solene===s.day&&unlocked(3)&&coroPronto20()&&ready()}
const faltam46=()=>Math.max(0,2-fixos46().length)
const massa46=massChoice;massChoice=function(){
 massa46();const f=D.open&&D.querySelector('.forms15'),L=fixos46();if(!f||!s.ch.intro)return
 if(s.form===2&&ready()){const e=document.createElement('p');e.className='padre46m';e.innerHTML=icon('users')+'<span>'+(L.length?L.slice(0,2).map((i,k)=>PADRES46[i].n+(k?', subdiácono':', diácono')).join(', e ')+(faltam46()?'. ':''):'')+(faltam46()?(faltam46()===1?'Um padre convidado':'Dois padres convidados')+', espórtula de '+cash(faltam46()*45):'')+'.</span>';f.after(e)}
 if(L.length&&required()&&!today('conf')){const b=document.createElement('button');b.type='button';b.innerHTML=icon('user-round-check')+PADRES46[L[0]].n+' celebra';b.onclick=()=>{sound15('tick');celebra46(L[0],true)};const g=[...D.querySelectorAll('button')].find(b=>b.textContent.includes('Resumir'));g?g.after(b):f.after(b)}icons()
}
// O padre ajudante reza a Missa no lugar do padre Antônio, sem gastar a energia dele.
function celebra46(id,mostra){
 const p=g46().padres[id],en=s.ch.energy,form=s.form;s.form=0;let r;if(mostra){results(0,!ready(),turnout(),true)}else r=recordMass(0,!ready(),turnout(),true);s.form=form;s.ch.energy=en
 const mais=Math.round(6+nivelT44(p)*3);missao43xp=true;try{award(mais,nivelT44(p),0)}finally{missao43xp=false};if(mostra){p.xp++;p.ult='Celebrou a Missa de hoje.';const h=D.querySelector('h2');if(h)h.textContent=PADRES46[id].n+' celebrou';D.querySelector('.stack')&&0}save();return r
}
const record46=recordMass;recordMass=function(h,out,n,sim){
 const ja=today('missa'),r=record46(h,out,n,sim);if(ja)return r;const g=g46()
 if(s.form===2&&ready()&&!livre13()&&faltam46()){const c=Math.min(s.funds,faltam46()*45);s.funds-=c;r.esportula=c}
 if(g.preg===s.day){const m=Math.round(r.donation*.4);s.funds+=m;r.donation+=m;s.ch.people.forEach(p=>gainSpirit(p,2))}return r
}

/* ---------- O que acontece todo dia ---------- */
const roll46=roll;roll=function(n){
 const g=g46(),bom=(id,k)=>PADRES46[id].bom===k?1:0
 // Antes de o dia virar, cada padre cumpre o seu serviço.
 if(!livre13())for(const [id,p] of Object.entries(g.padres)){
 if(s.funds<custoPadre46){p.ult='Sem sustento, ficou em oração.';continue}s.funds-=custoPadre46;const nv=nivelT44(p),en=s.ch.energy;p.ult=''
 if(p.serv==='missa'){if(required()&&!esp45()&&!today('missa')){celebra46(id);p.xp++;p.ult='Celebrou a Missa de '+fmt(s.day)+'.'}else p.ult='O padre Antônio celebrou.'}
 else if(p.serv==='fieis'){
 const l=visitas41(),q=abertos41();while(l.length<nv+bom(id,'fieis')&&q.length){const o=q.shift(),c=marca41('visita',s.day,11,{q:o.q,p:o.id});o.c=c.id;l.push(c)}
 const m=l.slice(0,1+nv+bom(id,'fieis'));for(const c of m)paga41(c,{est:Math.min(3,1+Math.floor((nv+bom(id,'fieis'))/2)),pulou:1});if(m.length){p.xp++;p.ult='Atendeu '+m.length+(m.length===1?' família.':' famílias.')}else{award(1,3+nv);p.ult='Ficou no confessionário.'}}
 else if(p.serv==='aulas'){if(g.rap.length&&!today('aula46s')){g.aulas++;p.xp++;award(3+nv+2*bom(id,'aulas'),1);p.ult='Deu aula a '+g.rap.length+' rapazes.'}else p.ult='Ajudou nos estudos.'}
 else if(p.serv==='colegio'){const a=pessoas46('colegio');if(a){p.xp++;award(2+nv,2+Math.round(a/20));p.ult='Cuidou de '+a+' alunos.'}}
 else{s.ch.returning=Math.min(25,s.ch.returning+(s.day%3===0?1:0));p.ult='Rezou pela obra.'}
 s.ch.energy=en}
 roll46(n);if(livre13())return
 const novas=[]
 for(const k of ['colegio','seminario']){const o=g[k];if(o.obra&&s.day>=o.obra.ate)novas.push([k,conclui46(k)])
 // Mensalidades simples e donativos das famílias pagam o dia a dia.
 if(o.n){const a=pessoas46(k);s.funds+=Math.round(k==='colegio'?a*.38:a*.12)}
 // Com a obra completa, o que chega ao fundo vai pagando o sustento da casa.
 if(o.n>11&&o.fundo>0){const v=Math.min(60,o.fundo);o.fundo-=v;s.funds+=v}}
 for(const i in TER46){const l=h43().lotes[i],k=TER46[i][1];if(!l?.debt)continue;while(l.debt&&s.day>=l.due){const v=Math.min(l.parc,l.debt);if(paga46(k,v)){l.debt-=v;l.atraso=0}else l.atraso=(l.atraso||0)+1;l.due+=7;if(!l.debt)quita46(i);else if(l.atraso>l.tol){delete h43().lotes[i];note(TER46[i][0]+' voltou para o dono por falta de pagamento.');sound15('bad');break}}}
 const c=g.camp;if(c.brota>2&&c.k){g[c.k].fundo+=c.brota;c.tot+=c.brota;c.brota=Math.round(c.brota*.6)}
 // Chegam outros rapazes conforme a casa cresce.
 if(g.rap.length){const cab=ondeRap46()?cabe46('seminario'):4;if(g.rap.length<cab&&daily7(4630)<.12+.03*rank14('calling')){rapNovo46(1);novas.push(['rapaz',g.rap.at(-1)])}
 if(!ondeRap46())award(1,1)}
 save();if(novas.length){g.nov=novas;if(!D.open&&!cinema)novas46()}
}
function novas46(){
 const g=g46(),l=g.nov;if(!l?.length)return;delete g.nov;save();sound15('win')
 const ob=l.filter(q=>q[0]!=='rapaz'),rp=l.filter(q=>q[0]==='rapaz')
 sheet15('v15-small v46',ob.length?'Obra pronta':'Mais uma vocação',ob.map(([k,n])=>card(ETA46[k].curto+' • '+n,ETA46[k].e[g[k].n-1][1])).join('')+rp.map(([,n])=>'<div class=vai44>'+avatar15(n)+'<span><b>'+n+'</b><small>“Salve Maria, padre. Eu também quero ser sacerdote.”</small></span></div>').join('')+(ob.length?btn(icon('map-pin')+'Ver a obra',()=>visita46(ob[0][0]),'gold'):'')+btn('Continuar',()=>D.close(),ob.length?'':'gold'))
}
// Os rapazes ajudam: parte da manutenção e da limpeza sai de graça.
const contas46=invoices;invoices=function(){const b=contas46(),n=g46().rap.length;if(b.length>8&&n){b[5]=Math.round(b[5]*.6);b[8]=Math.round(b[8]*.7)}if(b.length>8){const a=fixos46().length;b[4]+=a*2}return b}

/* ---------- Rapazes trabalhando na chácara ---------- */
const grupo46=new T.Group();scene.add(grupo46);let rapaz46=[]
function enxada46(){beam(0,0,0,0,1.5,.12,.045,0x8a5a35,true);B(0,.02,.12,.26,.05,.2,0x5b6166,true)}
function regador46(){C(0,.14,0,.26,.28,.26,0x6f9aa0,true);beam(.1,.12,0,.32,.3,0,.05,0x6f9aa0);beam(-.12,.08,0,0,.42,0,.03,0x4f7a80)}
setInterval(()=>{
 const deve=!room&&!yard()&&!cinema&&!studio&&!document.hidden&&s.own&&ready()&&g46().rap.length>0&&!ondeRap46();grupo46.visible=deve;if(!deve){if(rapaz46.length&&(ondeRap46()||!g46().rap.length)){for(const r of rapaz46){discard(r.f.g);discard(r.o)}rapaz46=[]}return}
 if(!rapaz46.length||rapaz46.st!==s.stage+'|'+s.items.length){for(const r of rapaz46){discard(r.f.g);discard(r.o)}rapaz46=[];rapaz46.st=s.stage+'|'+s.items.length;const [x,z]=door();let i=0;for(const [a,b] of [[-4.4,3.2],[-5.6,4.8],[4.6,4.2],[-3.6,5.8],[5.6,2.4],[6.4,5.6],[-6.6,2.4]]){if(i>2)break;const X=x+a,Z=z+b;if(!livre43(X,Z)||!livre43(X+.6,Z))continue;const f=figure(4,g46().rap[i],grupo46,true),o=objeto45(i%2?regador46:enxada46);o.removeFromParent();f.g.children[0].add(o);f.g.position.set(X,floor9(X,Z),Z);f.g.rotation.y=.5+i*1.3;rapaz46.push({f,o,i});i++}}
 const t=performance.now()*.001;for(const r of rapaz46){const f=r.f,w=r.i%2?.08+.05*Math.sin(t*1.4):.16+.14*Math.max(0,Math.sin(t*2.4));f.pose(0,1,w,0,0);if(r.i%2){f.reach(1,.2,.86,.4);r.o.position.set(-.2,.5,.42)}else{const q=.06*Math.sin(t*2.4);f.reach(0,-.12,1.02+q,.36);f.reach(1,.12,.82+q,.38);r.o.position.set(0,.02+Math.max(0,q),.42);r.o.rotation.x=-.1}}dirty=true
},100)

/* ---------- Aula ---------- */
// Quem levantou a mão pergunta; o padre escolhe a resposta. No fim, a frase em latim vai para o quadro.
const PERG46={
 seminario:[['Padre, o que é a Santa Missa?','É o Sacrifício do Corpo e do Sangue de Cristo, oferecido no altar.','É uma reunião para cantar juntos.','É só uma lembrança da Última Ceia.'],['Por que o padre beija o altar?','Porque ele representa Cristo e guarda relíquias dos santos.','Porque é um costume bonito, sem motivo.','Para mostrar que a toalha está limpa.'],['O que quer dizer “Kýrie, eléison”?','Senhor, tende piedade. E é grego, não latim.','Glória a Deus nas alturas.','O Senhor esteja convosco.'],['Quais são as notas da verdadeira Igreja?','Una, santa, católica e apostólica.','Grande, rica, antiga e famosa.','Fé, esperança, caridade e justiça.'],['Quando se usa o paramento roxo?','No Advento e na Quaresma, tempos de penitência.','No Natal e na Páscoa.','Nas festas dos mártires.'],['O que é o breviário?','A oração da Igreja, que o padre reza todos os dias nas horas certas.','Um resumo curto da Bíblia.','A lista dos padres da diocese.'],['O que se exige para uma boa confissão?','Exame, dor dos pecados, propósito, confissão e penitência.','Contar só os pecados mais leves.','Pedir desculpas em pensamento.'],['Por que o cálice é dourado por dentro?','Porque recebe o Preciosíssimo Sangue de Nosso Senhor.','Para brilhar mais nas fotos.','Porque o vinho estraga a prata.'],['Quem traduziu a Bíblia para o latim, na Vulgata?','São Jerônimo.','São Francisco.','Santo Antônio.'],['Para que serve a batina, padre?','Lembra a todos, e a mim também, que o padre pertence a Deus.','Para se proteger do frio.','É só para os dias de festa.'],['Quais são os votos do religioso?','Pobreza, castidade e obediência.','Fé, esperança e caridade.','Silêncio, trabalho e jejum.'],['O que é a graça santificante?','É a vida de Deus na nossa alma, que se perde pelo pecado mortal.','É ter sorte na vida.','É um jeito simpático de falar.']],
 colegio:[['Padre, quem é Deus?','É o Ser perfeitíssimo, Criador do céu e da terra.','É um homem muito velho.','É a natureza.'],['Para que Deus nos criou?','Para conhecê-lo, amá-lo e servi-lo, e ser feliz com Ele no céu.','Para trabalhar e descansar.','Para ficarmos famosos.'],['Quantos são os sacramentos?','São sete.','São dez.','São três.'],['Quem é o Anjo da Guarda?','Um anjo que Deus deu a cada um de nós para nos proteger.','Um amigo imaginário.','Uma pessoa boa que já morreu.'],['Quem é a Mãe de Deus?','Nossa Senhora, a Virgem Maria.','Santa Teresinha.','Santa Ana.'],['Quantas Pessoas há na Santíssima Trindade?','Três Pessoas e um só Deus.','Três deuses.','Uma Pessoa com três nomes.'],['O que está na Hóstia consagrada?','Jesus Cristo inteiro: Corpo, Sangue, Alma e Divindade.','Um pedaço de pão abençoado.','Uma lembrança de Jesus.'],['O que fazer antes de dormir?','Rezar, agradecer o dia e pedir perdão a Deus.','Ver televisão até o sono chegar.','Nada, já é tarde.'],['Qual é o primeiro mandamento?','Amar a Deus sobre todas as coisas.','Não mentir.','Honrar pai e mãe.']]}
const LAT46=[[['Introíbo','ad altáre','Dei'],'Subirei ao altar de Deus'],[['Ad Deum','qui lætíficat','juventútem','meam'],'Ao Deus que alegra a minha juventude'],[['Dóminus','vobíscum,','et cum','spíritu tuo'],'O Senhor esteja convosco, e com o vosso espírito'],[['Sursum','corda!','Habémus','ad Dóminum'],'Corações ao alto! Já os temos no Senhor'],[['Grátias','agámus','Dómino','Deo nostro'],'Demos graças ao Senhor, nosso Deus'],[['Dómine,','non sum','dignus'],'Senhor, eu não sou digno'],[['Agnus Dei,','qui tollis','peccáta','mundi'],'Cordeiro de Deus, que tirais os pecados do mundo'],[['Pater noster,','qui es','in cælis'],'Pai nosso, que estais nos céus'],[['Ave María,','grátia','plena,','Dóminus tecum'],'Ave Maria, cheia de graça, o Senhor é convosco'],[['Glória','Patri','et Fílio','et Spirítui Sancto'],'Glória ao Pai, e ao Filho, e ao Espírito Santo'],[['Deo','grátias!'],'Graças a Deus!']]
CENAS39.aula={nome:'',feito:'Aula terminada',botao:'Voltar',dentro:true,bot:232,lado:-360,tam:()=>innerHeight>innerWidth?[8.9,6.8]:[9.4,6.4],centro:()=>[0,1.15,-.5],
 monta(J,A){
 const k=J.k=J.v.obra,r=J.r,sem=k==='seminario';J.ui.querySelector('.meta39 b').textContent=sem?'Aula aos rapazes':'Catecismo no colégio';sala39(8.6,6.6,sem?0xefe6d2:0xf2e4c2,sem?0x7d6a50:0x6f93a0);janelaL39(4.22,-1.5);janelaL39(4.22,1.2);const barra=J.barra=1
 start();B(-.5,1.86,-3.22,4.3,1.72,.08,0x7a4e2e,true);B(-.5,1.86,-3.17,4.06,1.5,.04,0x3d5547);B(-.5,.98,-3.08,4.1,.06,.2,0x8a5a35,true);cross(2.35,2.2,-3.2,.62,0x5b3d29);B(3.3,.9,-2.95,1.2,1.8,.5,0x8a5a35,true);for(let i=0;i<3;i++)for(let j=0;j<7;j++)B(2.84+j*.15,.5+i*.52,-2.72,.11,.36,.2,[0x7a2f38,0x3f6b7a,0x4a7a4a,0xc79a3f][(i+j)%4])
 B(2.35,.52,-1.7,1.5,.08,.8,0x9b6b3a,true);for(const u of [-.65,.65])for(const v of [-.3,.3])B(2.35+u,.25,-1.7+v,.08,.5,.08,0x7a4e2e);B(2.2,.62,-1.7,.36,.1,.26,0x7a2f38,true)
 const lug=[];for(const z of [.35,1.95])for(const x of [-2.6,-.5,1.6]){lug.push([x,z+.42]);B(x,.72,z-.12,1.25,.07,.6,0xa9713f,true);for(const u of [-.52,.52])B(x+u,.36,z-.12,.07,.7,.5,0x7a4e2e);B(x,.42,z+.5,1,.07,.36,0x8a5a35,true);for(const u of [-.4,.4])B(x+u,.2,z+.5,.07,.4,.3,0x7a4e2e);B(x-.2,.77,z-.14,.34,.03,.24,0xfaf3e2);B(x+.24,.775,z-.16,.26,.05,.2,[0x7a2f38,0x3f6b7a,0x4a7a4a][Math.round(x+z+5)%3],true)}bake()
 // O quadro-negro é desenhado conforme a aula avança.
 const c=document.createElement('canvas');c.width=1024;c.height=378;const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(4.02,1.48),new T.MeshBasicMaterial({map:tx}));m.position.set(-.5,1.86,-3.145);m.userData.custom=true;root.add(m)
 J.quadro46=(l,sub)=>{const g=c.getContext('2d');g.fillStyle='#3d5547';g.fillRect(0,0,1024,378);g.fillStyle='#ffffff0c';for(let i=0;i<26;i++)g.fillRect((i*173)%1000,(i*97)%360,160,3);g.fillStyle='#f7f3e4';g.textAlign='center';let f=78;g.font='italic 700 '+f+'px Georgia, serif';const t=l||'';let li=[t];if(g.measureText(t).width>940){const w=t.split(' ');let a='';li=[];for(const p of w){if(g.measureText(a+' '+p).width>900){li.push(a);a=p}else a=(a+' '+p).trim()}li.push(a)}li.forEach((q,i)=>g.fillText(q,512,(li.length>1?130:170)+i*84));if(sub){g.font='500 38px Georgia, serif';g.fillStyle='#e9d9a0';g.fillText(sub,512,338)}tx.needsUpdate=true}
 J.quadro46(sem?'Ad Jesum per Maríam':'Catecismo',sem?'A Jesus por Maria':'São Pio X')
 J.padreEm(-1.6,-1.9,0);J.preso=true;const n=sem?Math.min(6,Math.max(3,g46().rap.length)):6;J.al=lug.slice(0,n).map(([x,z],i)=>{const p=sem?A.pessoa('gente',x,z,Math.PI,'anota',{senta:true,mesa:true,nome:g46().rap[i]||RAP46[i]}):A.pessoa(J.quem(A.crianca),x,z,Math.PI,'anota',{senta:true,mesa:true});return p})
 const nq=J.v.nv>3?4:3,L=PERG46[k],ini=(g46()['q'+k]||0);J.perg=[...Array(nq)].map((_,i)=>L[(ini+i)%L.length]);g46()['q'+k]=(ini+nq)%L.length;J.frase=LAT46[(s.day*3+g46().aulas)%(LAT46.length)];J.n=0;J.passo46()
 J.meta('Toque em quem levantou a mão.')
 },
 pe(J){
 if(J.fim){J.pe.innerHTML='';return}let h='';const emb=(l)=>l.map((t,i)=>[t,i])
 if(J.q){h='<div class=aula46><p>“'+J.q[0]+'”</p>'+J.ord.map(i=>'<button type=button data-r='+i+' class="'+(J.ruim.has(i)?'nao':'')+'">'+J.q[i]+'</button>').join('')+'</div>'}
 else if(J.lat)h='<div class="aula46 lat46"><p>'+J.frase[1]+'</p><div>'+J.ord.map(i=>'<button type=button data-l='+i+' class="'+(J.posta>i?'nao':'')+'">'+J.frase[0][i]+'</button>').join('')+'</div></div>'
 J.pe.innerHTML=h},
 clicaPe(J,e){
 const b=e.target.closest('button');if(!b||J.ocupado||J.fim)return
 if(b.dataset.r!=null&&J.q){const i=+b.dataset.r,p=J.quem46;if(J.ruim.has(i))return;if(i===1){sound15('good');J.cala();const t=J.q[1];J.q=null;J.pinta();J.fala(J.padre,t,2.6);J.gesto(2.2,()=>{p.alegre=0;J.fala(p,['Entendi, padre!','Vou anotar isso.','Nunca tinha pensado assim!','Deus lhe pague, padre.'][J.n%4],1.8);p.faz='anota';J.brilha(p.x,p.z);J.n++;J.passo46()},'prega')}else{J.ruim.add(i);J.erra();J.fala(p,'Tem certeza, padre?',2);J.pinta()}}
 if(b.dataset.l!=null&&J.lat){const i=+b.dataset.l;if(i<J.posta)return;if(i===J.posta){J.posta++;tone15(mode15[Math.min(8,J.posta+1)],.3,'triangle',.14);J.quadro46(J.frase[0].slice(0,J.posta).join(' '),J.posta===J.frase[0].length?J.frase[1]:'');J.pinta();J.padre.faz='ergue';if(J.posta===J.frase[0].length){J.lat=false;J.pinta();J.meta('Todos repetem juntos.');for(const p of J.al)p.faz='canta';J.fala(J.al[0],J.frase[0].join(' '),2.6);J.gesto(2.6,()=>{for(const p of J.al)p.faz='anota';J.vence('A turma aprendeu mais uma lição.',.6)},'prega')}}else{J.erra();J.fala(J.padre,'Ainda não é essa.',1.4)}}
 },
 dica(J){return J.q?['A primeira palavra certa: “'+J.q[1].split(' ').slice(0,2).join(' ')+'…”',null]:J.lat?['Agora vem: '+J.frase[0][J.posta],null]:['Toque em quem levantou a mão.',J.alvos.at(-1)]}}
{const c=CENAS39.aula,m=c.monta;c.monta=(J,A)=>{
 J.passo46=()=>{for(const a of [...J.alvos])J.tira(a)
 if(J.n<J.perg.length){const p=J.quem46=J.al[(J.n*2+1)%J.al.length];p.faz='ergue';J.meta('Pergunta '+(J.n+1)+' de '+J.perg.length+': toque em quem levantou a mão.');J.alvo({x:p.x,y:1.5,z:p.z,r:.8,cls:'mao46',faz(){for(const a of [...J.alvos])J.tira(a);J.q=J.perg[J.n];J.ruim=new Set();J.ord=[1,2,3].sort(()=>J.r()-.5);J.meta('Escolha a resposta do padre.');J.fala(p,J.q[0],3);J.pinta()}}).e.innerHTML=icon('hand')}
 else{J.lat=true;J.posta=0;J.ord=J.frase[0].map((_,i)=>i).sort(()=>J.r()-.5);if(J.ord.length>1&&J.ord.every((v,i)=>v===i))J.ord.reverse();J.quadro46('','');J.padre.rota=[[-1.9,-2.35]];J.meta('Escreva a frase em latim no quadro, na ordem.');setTimeout(()=>{if(visita39?.J===J)J.pinta()},300)}icons()}
 m(J,A)}}
function aula46(k,volta){
 const d=k==='seminario'?'aula46s':'aula46c',fim=()=>volta?volta():hud();if(today(d)&&!livre13()){note('A aula de hoje já foi dada.');return fim()}if(!livre13()&&s.ch.energy<10){note('Falta energia para dar aula.');return fim()}
 D.close();closePop15?.();cena39({k:0,N:1,faces:[],ids:[],id:0,tipo:'aula',obra:k,nv:nivel39()},r=>{if(r){s.done.push(d);const g=g46();if(k==='seminario')g.aulas++;soma41(k==='seminario'?'aulas46':'catec46');award(10+r.est*5,2+r.est*2,10);save();note(k==='seminario'?'Aula '+g.aulas+' dada. Os rapazes estão mais perto do altar.':'As crianças vão ensinar em casa o que aprenderam.')}fim()})
}

/* ---------- Missões ---------- */
trilhas41.colegio=['O colégio','school'];trilhas41.vocacoes=['Novas vocações','graduation-cap'];trilhas41.irmaos=['Padres amigos','users']
const terrenoOk46=k=>(k==='colegio'?['c1','c2']:['s1']).every(terra46),obraN46=(k,n,t)=>[t,()=>ob46(k).n>=n,()=>terrenoOk46(k)?visita46(k):cidade44()]
MIS41.push(
 {id:'g1',t:'colegio',n:'O homem do chapéu',d:'Um senhor viajou quatro horas para conhecer a capela. Dizem que é rico, e desconfiado.',se:()=>!!g46().benf||espera43()?.id==='benfeitor',pa:[['Converse com o comendador Olavo',()=>!!g46().benf,()=>{D.close();conversa43('benfeitor')}]],pr:[60,30,6]},
 {id:'g2',t:'colegio',n:'A prova do comendador',d:'É difícil de propósito. Ele quer ver um pastor, não um negociante. Acompanhe os números em Grandes obras.',se:()=>!!g46().benf,pa:[['Cumpra as Missas, as visitas e o catecismo, sem parcelas atrasadas',()=>!!g46().colegio.lib||benf46().feito,()=>obras46()],['Receba o comendador outra vez',()=>!!g46().colegio.lib,()=>{if(benf46().feito){D.close();conversa43('benfeitor2')}else obras46()}]],pr:[600,200,40]},
 {id:'g3',t:'colegio',n:'Dois terrenos, um pátio',d:'O dinheiro do comendador só serve para o colégio. Primeiro, a terra.',se:()=>!!g46().colegio.lib,pa:[['Compre e quite a Quadra do Moinho',()=>terra46('c1'),()=>cidade44()],['Compre e quite a Quadra da Figueira',()=>terra46('c2'),()=>cidade44()]],pr:[250,90,15]},
 {id:'g4',t:'colegio',n:'A primeira sala de aula',d:'Quadro-negro, carteiras e o crucifixo na parede.',pa:[obraN46('colegio',1,'Construa a sala de aula'),meta41('Dê 2 aulas de catecismo no colégio',()=>cont41().catec46,2,()=>visita46('colegio'))],pr:[300,120,20]},
 {id:'g5',t:'colegio',n:'Uma escolinha completa',d:'Sala, pátio, refeitório e a gruta de Nossa Senhora.',pa:[obraN46('colegio',4,'Termine as 4 etapas do nível 1')],pr:[350,140,25]},
 {id:'g6',t:'colegio',n:'O colégio cresce',d:'Segundo andar, biblioteca e campo de jogos.',pa:[obraN46('colegio',8,'Termine as 4 etapas do nível 2')],pr:[600,240,40]},
 {id:'g7',t:'colegio',n:'O sonho de dona Celeste',d:'Capela, galeria de arcos, internato e o portal de entrada.',pa:[obraN46('colegio',12,'Termine o nível 3')],pr:[1200,500,80]},
 {id:'s1',t:'vocacoes',n:'Três rapazes e uma banana',d:'Eles vieram de ônibus, sem almoço, e querem ser padres.',se:()=>g46().rap.length>0||espera43()?.id==='rapazes',pa:[['Converse com Tiago',()=>g46().rap.length>0,()=>{D.close();conversa43('rapazes')}],meta41('Dê 3 aulas aos rapazes',()=>g46().aulas,3,()=>g46().rap.length?aula46('seminario'):null)],pr:[200,80,15]},
 {id:'s2',t:'vocacoes',n:'Uma casa para eles',d:'A sala da casinha ficou pequena. O sítio vizinho da chácara está à venda.',se:()=>g46().aulas>=4,pa:[['Fale com seu Firmino, no Sítio da Nascente',()=>!!h43().lotes.s1||terra46('s1'),()=>cidade44()],['Peça ajuda na internet para o terreno',()=>(cont41().camp46||0)>0,()=>campanha46('seminario')],['Quite o sítio',()=>terra46('s1'),()=>cidade44()]],pr:[300,120,20]},
 {id:'s3',t:'vocacoes',n:'A casa de formação',d:'Oração, estudo e trabalho, como sempre foi.',pa:[obraN46('seminario',1,'Construa a casa de formação'),obraN46('seminario',4,'Termine as 4 etapas do nível 1')],pr:[400,160,25]},
 {id:'s4',t:'vocacoes',n:'O pré-seminário',d:'Os rapazes já são tantos que faltam cadeiras.',pa:[['Chegue a 10 aulas dadas',()=>g46().aulas>=10,()=>visita46('seminario')],obraN46('seminario',8,'Termine as 4 etapas do nível 2')],pr:[700,280,45]},
 {id:'s5',t:'vocacoes',n:'Da serra se ouve Deus melhor',d:'Capela com torre, biblioteca dos Padres e o sino que marca as horas.',pa:[obraN46('seminario',12,'Termine o nível 3')],pr:[1200,500,80]},
 {id:'s6',t:'vocacoes',n:'Benfeitores de longe',d:'Quem reza por uma vocação ajuda a formar um padre.',rep:1,se:()=>g46().rap.length>0||!!g46().colegio.lib,pa:[meta41('Publique 5 pedidos de ajuda',()=>cont41().camp46,5,()=>obras46())],pr:[220,70,14]},
 {id:'p1',t:'irmaos',n:'Um padre com uma mala',d:'Ele foi posto para fora por rezar a Missa de sempre.',se:()=>!!g46().padres.estevao||espera43()?.id==='estevao',pa:[['Acolha padre Estêvão',()=>!!g46().padres.estevao,()=>{D.close();conversa43('estevao')}],['Escolha o serviço dele',()=>!!g46().padres.estevao?.ult,()=>padres46()]],pr:[250,120,20]},
 {id:'p2',t:'irmaos',n:'Hóspede de passagem',d:'Quem recebe um profeta terá recompensa de profeta.',se:()=>(cont41().visitantes||0)>0||/^pv/.test(espera43()?.id||''),rep:1,pa:[meta41('Receba 2 padres de visita',()=>cont41().visitantes,2,()=>note('De tempos em tempos um padre passa pela chácara.'))],pr:[160,60,10]},
 {id:'p3',t:'irmaos',n:'Onze caixas de livros',d:'Um padre novo quer aprender a Missa antiga.',se:()=>!!g46().padres.rafael||espera43()?.id==='rafael',pa:[['Receba padre Rafael',()=>!!g46().padres.rafael,()=>{D.close();conversa43('rafael')}]],pr:[250,120,20]})
