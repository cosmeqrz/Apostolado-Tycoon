// Missões: trilhas em sequência que ensinam cada parte do jogo, passo a passo, e depois deixam metas para voltar a fazer.
// passo: [texto, já fez?, aonde levar, o que apontar na tela]. O dedo dourado mostra o botão certo.
const mis41=()=>{const m=s.ch.mis41??={};m.ok??={};m.base??={};m.foco??=null;return m}
const videos41=i=>i==null?Object.values(cont41().as).reduce((a,b)=>a+b,0):cont41().as[i]||0
const tipoV41=i=>cont41().tipo[i]||0
const fmt43=i=>cont41().fmt?.[i]||0
const aulaMarcada41=()=>ag41().c.some(c=>c.k==='aula')||media14().draft?.i===2||fmt43(2)>0
const irCel41=()=>phone15('msg'),irObra41=()=>{D.close();dock15('obra')},irFora41=()=>{D.close();open11('out','objects')}
const irAg41=k=>()=>{novoC41=null;pick41=null;compromisso41(k?{k}:{})}
const temProd41=()=>Object.values(at25().mat).some(n=>n>0)||at25().feitas>0||at25().banca.some(b=>b?.k)
// Meta de repetição: conta a partir do momento em que a missão aparece.
const meta41=(texto,conta,n,ir,dedo)=>({texto,conta,n,ir,dedo})
const trilhas41={
 casa:['História','book-open'],terras:['Terrenos','map'],visitas:['Visitas','calendar-check'],missa:['Santa Missa','church'],fieis:['Fiéis','users'],imprensa:['Miguel e a internet','video'],palestras:['Palestras','presentation'],coro:['Coro','music'],retiros:['Festas e retiros','party-popper'],atelie:['Ateliê','palette'],loja:['Lojinha','shopping-bag'],datas:['Datas especiais','calendar-heart']}
const MIS41=[
 // Casa
 {id:'c1',t:'casa',n:'A primeira Missa no quintal',d:'Os fiéis já estão chegando. Prepare o altar e celebre.',pa:[['Toque em Celebrar e siga a preparação',()=>s.masses>0,()=>services(),['Celebrar']]],pr:[60,10,2]},
 {id:'c2',t:'casa',n:'A chácara de Helena',d:'Depois da Missa, uma senhora ofereceu uma casinha. O que o padre responder muda as parcelas.',pa:[['Converse com Helena e combine as condições',()=>s.own||!!story14().contrato,()=>{D.close();conversa43('helena')}],['Junte o dinheiro da entrada com as visitas',()=>s.own||canPay(entrada14()),()=>raiseMenu()],['Dê a entrada e receba a chave',()=>s.own,()=>proposal(),['Dar a entrada']]],pr:[0,30,4]},
 {id:'c3',t:'casa',n:'Mãos à obra',d:'O telhado tem goteira, os vidros quebraram e a casa está fechada há dois anos. Ninguém faz isso sozinho.',se:()=>s.own,pa:[['Peça ajuda aos fiéis para trabalhar',()=>maos43()>0||s.ch.rep>0,()=>ajuda43(),['Joaquim','Tomás']],['Conserte o telhado e as janelas',()=>s.ch.rep>0,()=>repair(),['Começar']],['Limpe a casa e monte o altar',()=>s.ch.rep>1,()=>repair(),['Começar']],['Pinte as paredes',()=>s.ch.rep>2,()=>repair(),['Começar']]],pr:[120,60,8]},
 {id:'c3b',t:'casa',n:'A primeira Missa na casinha',d:'A casa está pronta. As famílias já perguntam o horário.',se:()=>s.own&&ready(),pa:[['Avance até o próximo dia de Missa e celebre',()=>s.ch.finished||story14().invited,()=>required()?services():nextDay(),['Celebrar']],['Converse com o rapaz que ficou depois da Missa',()=>media14().active,()=>{D.close();conversa43('miguel')}]],pr:[100,60,8]},
 {id:'c2r',t:'casa',n:'Recuperar a chácara',d:'As parcelas passaram do prazo e a chácara voltou para Helena.',se:()=>!!h43().devolvida||!s.own&&!!h43().perdas,pa:[['Compre a chácara de novo',()=>s.own,()=>proposal(),['Dar a entrada']]],pr:[0,40,4]},
 {id:'c4',t:'casa',n:'Quitar a chácara',d:'As parcelas vencem toda semana. Você pode adiantar quando sobrar.',se:()=>s.own&&ready(),pa:[['Pague todas as parcelas',()=>!story14().debt,()=>property14(),['Pagar agora','Quitar']]],pr:[0,60,10]},
 {id:'c5',t:'casa',n:'A capela de verdade',d:'Troque a casinha por uma capela.',se:()=>s.own&&ready(),pa:[['Abra Construir e escolha Reformar a igreja',()=>!story14().house&&ready(),irObra41,['Reformar a igreja']]],pr:[150,50,10]},
 {id:'c6',t:'casa',n:'Igreja maior',d:'Com mais fiéis, a capela precisa crescer.',pa:[['Chegue à Capela ampliada',()=>s.stage>=2,()=>{D.close();open11('roof')}]],pr:[250,80,15]},
 {id:'t1',t:'terras',n:'O pomar dos ipês',d:'O vizinho está velho e quer vender o pomar. Converse com calma: a terra tem história.',se:()=>s.own&&ready()&&(evLote43(1).se()||!!h43().lotes[1]||s.land.includes(1)),pa:[['Converse com seu Benedito e combine as condições',()=>s.land.includes(1)||!!h43().lotes[1],()=>landMenu(1)],['Dê a entrada',()=>s.land.includes(1)||!!h43().lotes[1]&&!h43().lotes[1].ent,()=>landMenu(1)],['Pague todas as parcelas',()=>s.land.includes(1),()=>landMenu(1)]],pr:[150,80,10]},
 {id:'t2',t:'terras',n:'O pasto de dona Zulmira',d:'Um homem quer fazer um clube bem ao lado da capela.',se:()=>evLote43(2).se()||!!h43().lotes[2]||s.land.includes(2),pa:[['Converse com dona Zulmira',()=>s.land.includes(2)||!!h43().lotes[2],()=>landMenu(2)],['Dê a entrada',()=>s.land.includes(2)||!!h43().lotes[2]&&!h43().lotes[2].ent,()=>landMenu(2)],['Pague todas as parcelas',()=>s.land.includes(2),()=>landMenu(2)]],pr:[200,110,14]},
 {id:'t3',t:'terras',n:'A colina do doutor Aurélio',d:'Um advogado que já foi coroinha.',se:()=>evLote43(3).se()||!!h43().lotes[3]||s.land.includes(3),pa:[['Converse com o doutor Aurélio',()=>s.land.includes(3)||!!h43().lotes[3],()=>landMenu(3)],['Dê a entrada',()=>s.land.includes(3)||!!h43().lotes[3]&&!h43().lotes[3].ent,()=>landMenu(3)],['Pague todas as parcelas',()=>s.land.includes(3),()=>landMenu(3)]],pr:[300,160,20]},
 // Visitas
 {id:'v1',t:'visitas',n:'A primeira visita',d:'Os fiéis pedem visitas pelo celular. É você quem marca o dia e a hora.',se:()=>s.day>0||s.masses>0,pa:[['Avance o dia: os pedidos chegam de manhã',()=>s.day>0,()=>nextDay(),['Avançar']],['Abra uma mensagem com pedido e toque em Agendar',()=>(cont41().visitasMarcadas||0)>0,irCel41,['Agendar','Mensagens','Celular']],['Escolha o dia e a hora que servem para a família',()=>(cont41().visitasMarcadas||0)>0,irCel41,['.horas41 button','Agendar','Mensagens','Celular']],['No dia marcado, saia para a visita',()=>(cont41().visitas||0)>0,()=>raiseMenu()]],pr:[80,20,4]},
 {id:'v2',t:'visitas',n:'Agenda cheia',d:'Quando não couber num dia, tente outro. Se a família não puder, ela explica por quê.',pa:[meta41('Faça 5 visitas',()=>cont41().visitas||0,5,()=>raiseMenu())],pr:[100,25,5]},
 {id:'v3',t:'visitas',n:'Nosso Senhor vai aos doentes',d:'Quem não consegue sair de casa espera a Comunhão.',pa:[meta41('Leve a Comunhão a 4 doentes, em casa ou no hospital',()=>tipoV41(0)+tipoV41(1),4,()=>raiseMenu())],pr:[120,35,8]},
 {id:'v4',t:'visitas',n:'Conselho e bênção',d:'Ouça antes de aconselhar. Escolha a prática que serve para aquela pessoa.',pa:[meta41('Dê 2 direções espirituais',()=>tipoV41(3),2,()=>raiseMenu()),meta41('Abençoe 2 casas',()=>tipoV41(2),2,()=>raiseMenu())],pr:[140,40,8]},
 {id:'v5',t:'visitas',n:'A Primeira Comunhão',d:'Os pais ensinam em casa. O padre visita a família e avalia se a criança está pronta.',pa:[meta41('Avalie 2 crianças em casa',()=>tipoV41(4),2,()=>raiseMenu())],pr:[140,40,8]},
 {id:'v6',t:'visitas',n:'Pastor de muitas casas',d:'Não deixe nenhum pedido sem resposta.',rep:1,pa:[meta41('Faça 15 visitas',()=>cont41().visitas||0,15,()=>raiseMenu())],pr:[260,80,18]},
 // Missa
 {id:'m1',t:'missa',n:'Capela limpa para o domingo',d:'No sábado, limpe a capela. Se ficar suja, o domingo rende bem menos.',se:()=>ready(),pa:[meta41('Limpe a capela num sábado',()=>s.ch.limpa!=null?1:0,1,()=>{if(podeLimpar22())comeca22();else note(s.day%7===6?'A capela já está limpa.':'A limpeza é aos sábados.')},['Limpar a capela','Padre'])],pr:[80,25,5],abs:1},
 {id:'m2',t:'missa',n:'Missa bem celebrada',d:'Celebre você mesmo, em vez de resumir.',se:()=>s.own,pa:[meta41('Celebre 5 Missas',()=>s.masses,5,()=>required()?services():note('A próxima Missa está na agenda.'))],pr:[120,40,8]},
 {id:'m3',t:'missa',n:'Uma Missa por dia',d:'Escolha na agenda o melhor horário para cada dia.',se:()=>ready(),rep:1,pa:[meta41('Celebre 15 Missas',()=>s.masses,15,()=>required()?services():planner())],pr:[250,80,15]},
 // Fiéis
 {id:'f1',t:'fieis',n:'As famílias voltam',d:'Cada visita e cada Missa trazem mais gente.',se:()=>s.masses>0,pa:[['Reúna 25 das 100 famílias',()=>s.ch.volta26.ativos.length>=25,()=>families()]],pr:[100,30,6]},
 {id:'f2',t:'fieis',n:'Obras de misericórdia',d:'No celular, escolha quem leva a palavra certa a cada alma.',se:()=>fase20()>1,pa:[meta41('Resolva os pedidos de 3 dias',()=>cont41().caridade||0,3,irCel41,['Obras de misericórdia','Mensagens','Celular'])],pr:[120,40,10]},
 {id:'f3',t:'fieis',n:'Metade do caminho',d:'O apostolado cresce.',pa:[['Reúna 50 famílias',()=>s.ch.volta26.ativos.length>=50,()=>families()]],pr:[200,60,12]},
 {id:'f4',t:'fieis',n:'As cem famílias',d:'Ninguém ficou para trás.',pa:[['Reúna as 100 famílias',()=>s.ch.volta26.ativos.length>=100,()=>families()]],pr:[400,120,25]},
 // Aulas e vídeos
 {id:'n1',t:'imprensa',n:'Uma foto para a página',d:'Miguel: “Salve Maria, padre! A página está vazia. O senhor tira uma foto da capela?”',se:()=>media14().active,pa:[['Abra a câmera do celular, escolha o lugar e publique',()=>(media14().photos||[]).length>0,()=>phone15('fotos'),['Publicar','Tirar']]],pr:[40,25,4]},
 {id:'n2',t:'imprensa',n:'O primeiro reels',d:'Miguel: “Um minuto só, padre. O pessoal de fora quer ouvir a voz do senhor.”',se:()=>media14().active,pa:[['Grave uma mensagem breve',()=>fmt43(0)>0||media14().draft?.i===0,()=>{net15='novo';phone15('rede')},['Reels','.vids15 button']],['Publique e responda aos comentários',()=>fmt43(0)>0,()=>phone15('rede'),['Publicar o vídeo pronto']]],pr:[80,35,6]},
 {id:'n3',t:'imprensa',n:'Perguntas nos stories',d:'Miguel: “Chegou um monte de pergunta: por que latim? por que véu? O senhor responde?”',se:()=>media14().active,pa:[meta41('Responda nos stories 2 vezes',()=>fmt43(1),2,()=>{net15='novo';phone15('rede')},['Stories','.vids15 button:nth-child(2)'])],pr:[100,45,8]},
 {id:'n4',t:'imprensa',n:'Boa honra',d:'Quem faz o bem também recebe pedrada. O nome da capela precisa de defesa mansa e firme.',se:()=>media14().active&&feito43('criticas'),pa:[['Complete uma graça da árvore Boa honra',()=>passos27('honra')>=3,()=>progress15(0,'honra')]],pr:[100,60,10]},
 {id:'n5',t:'imprensa',n:'Um lugar para as aulas',d:'Miguel: “Para aula comprida, padre, precisa de silêncio. Na casa do padre dava certo.”',se:()=>media14().active&&feito43('criticas')&&s.own&&!story14().house,pa:[['Construa a casa do padre',()=>maior41('casa')>=0,irFora41],['Chegue ao grau 4 do padre',()=>unlocked(4),()=>progress15(0)]],pr:[150,70,10]},
 {id:'i1',t:'imprensa',n:'Grave a primeira aula',d:'Miguel filma e o senhor ensina, na mesa da casa do padre.',se:()=>media14().active&&!falta43('aula'),pa:[['Marque a aula na agenda e escolha o assunto',aulaMarcada41,irAg41('aula'),['Livre']],['No dia marcado, grave a aula',()=>media14().draft?.i===2||fmt43(2)>0,()=>{const c=doDia41(s.day).find(c=>c.k==='aula'&&!c.feito);c?faz41(c):planner()},['Aula de catecismo']],['Publique a aula no perfil',()=>fmt43(2)>0,()=>phone15('rede'),['Publicar o vídeo pronto']]],pr:[150,70,10]},
 {id:'i2',t:'imprensa',n:'Curso sobre os sacramentos',d:'Quem assiste a uma aula espera pela próxima.',pa:[meta41('Publique 3 aulas sobre os sacramentos',()=>videos41(0),3,irAg41('aula'))],pr:[140,45,8]},
 {id:'i3',t:'imprensa',n:'Uma aula toda semana',d:'Na hora de marcar, ligue “Repetir toda semana”.',pa:[['Marque uma aula que se repete',()=>ag41().rep.some(r=>r.k==='aula'),irAg41('aula'),['.rep41']],['Compre o microfone, em Estúdio',()=>!!media14().gear.mic,()=>channel14('studio')]],pr:[120,40,8]},
 {id:'i4',t:'imprensa',n:'40 seguidores',d:'Fotos, aulas e respostas aos comentários trazem mais gente.',pa:[['Chegue a 40 seguidores',()=>media14().followers>=40,()=>phone15('rede')]],pr:[180,60,10]},
 {id:'i5',t:'imprensa',n:'Curso sobre a Santa Missa',d:'Os fiéis querem entender o que acontece no altar.',pa:[meta41('Publique 3 aulas sobre a Santa Missa',()=>videos41(1),3,irAg41('aula'))],pr:[180,60,10]},
 {id:'i6',t:'imprensa',n:'150 seguidores',d:'A voz do padre chega longe.',pa:[['Chegue a 150 seguidores',()=>media14().followers>=150,()=>phone15('rede')]],pr:[300,100,18]},
 {id:'i7',t:'imprensa',n:'Professor de muita gente',d:'Escolha os assuntos que quiser.',rep:1,pa:[meta41('Publique 6 aulas',()=>videos41(),6,irAg41('aula'))],pr:[300,90,16]},
 // Palestras
 {id:'p1',t:'palestras',n:'A primeira palestra',d:'Uma hora de doutrina com os fiéis, na capela.',se:()=>!trancaEv41('Palestra de doutrina'),pa:[['Marque a palestra na agenda',()=>ag41().c.some(c=>c.k==='palestra')||cont41().ev['Palestra de doutrina']>0,irAg41('palestra'),['Livre']],['Prepare as folhas e divulgue aos fiéis',()=>ag41().c.some(c=>c.k==='palestra'&&c.com&&c.div!=null)||cont41().ev['Palestra de doutrina']>0,()=>{const c=ag41().c.find(c=>c.k==='palestra'&&!c.feito);c?detalhe41(c):irAg41('palestra')()},['Fazer']],['Dê a palestra no dia marcado',()=>cont41().ev['Palestra de doutrina']>0,()=>{const c=ag41().c.find(c=>c.k==='palestra'&&!c.feito);c?detalhe41(c):irAg41('palestra')()},['Começar agora']]],pr:[100,35,8]},
 {id:'p2',t:'palestras',n:'Ciclo de palestras',d:'Divulgar com alguns dias de antecedência enche a capela.',rep:1,pa:[meta41('Dê 3 palestras',()=>cont41().ev['Palestra de doutrina']||0,3,irAg41('palestra'))],pr:[180,60,14]},
 // Coro
 {id:'k1',t:'coro',n:'Um coro para a Missa',d:'Cecília ensina o canto gregoriano a alguns fiéis.',se:()=>mestraVem20(),pa:[['Contrate a professora Cecília',()=>!!coro20(),coroMenu20,['Contratar']],['Faça três ensaios',()=>(coro20()?.ensaios||0)>=3,irAg41('coro')]],pr:[150,50,10]},
 // Festas e retiros
 {id:'r1',t:'retiros',n:'A primeira festa',d:'A festa acontece no salão ou na casa do padre.',se:()=>ready()&&!story14().house,pa:[['Construa o salão de festas ou a casa do padre',()=>['sala','casa'].some(t=>maior41(t)>=0),irFora41],['Marque a festa, compre tudo e divulgue',()=>ag41().c.some(c=>c.k==='festa'&&c.com&&c.div!=null)||(cont41().eventos||0)>0,irAg41('festa')],['Receba os fiéis no dia da festa',()=>program11.some(p=>extra41[p[2]][0]==='festa'&&cont41().ev[p[2]]),()=>planner()]],pr:[200,60,14]},
 {id:'r2',t:'retiros',n:'O primeiro retiro',d:'O retiro reserva o dia inteiro. Marque com calma, na agenda do ano.',se:()=>ready()&&!story14().house&&unlocked(4),pa:[['Construa a casa de retiros com a ala de quartos',()=>maior41('retiro')>=1,irFora41],['Marque o retiro com pelo menos 3 dias de antecedência e divulgue',()=>ag41().c.some(c=>c.k==='retiro'&&c.div!=null&&c.d-c.div>=3)||(cont41().ev['Retiro de silêncio']||0)>0,irAg41('retiro')],['Acompanhe o retiro no dia',()=>(cont41().ev['Retiro de silêncio']||0)+(cont41().ev['Exercícios espirituais']||0)>0,()=>planner()]],pr:[250,80,18]},
 // Ateliê
 {id:'a1',t:'atelie',n:'Um recomeço para Teresa',d:'O fogo levou a oficina dela. Com um telhado e as mãos, as imagens voltam a nascer.',se:()=>!falta25('atelie'),pa:[['Construa o ateliê',()=>nivelDe25('oficina')>=0,irFora41],['Compre gesso e tinta',()=>temProd41(),()=>abre25(),['.mat25 button']],['Teresa começa a primeira imagem',()=>at25().feitas>0||at25().banca.some(b=>b?.k),()=>abre25(),['Escolher imagem','.lista25 button:not(.lock)']],['Toque em Caprichar para ela valer mais',()=>(cont41().caprichos||0)>0,()=>abre25(),['Caprichar']]],pr:[120,40,6]},
 {id:'a2',t:'atelie',n:'Primeiras encomendas',d:'Mesmo sem lojinha, de vez em quando um fiel leva uma imagem.',pa:[['Termine 5 imagens',()=>at25().feitas>=5,()=>abre25()],['Venda 3 imagens',()=>(cont41().vendas||0)>=3,()=>abre25('vendas')]],pr:[150,50,8]},
 {id:'a3',t:'atelie',n:'O ateliê cresce',d:'Cada nível do ateliê abre uma bancada e imagens novas.',pa:[['Leve o ateliê ao nível 2',()=>nivelDe25('oficina')>=1,()=>abre25(),['Evoluir']],['Contrate uma ajudante para a segunda bancada',()=>!!at25().gente.artes2,()=>abre25('gente'),['por dia']]],pr:[250,70,12]},
 // Lojinha
 {id:'l1',t:'loja',n:'Abrir a lojinha',d:'Ela vende sozinha o que estiver na prateleira. Perto da igreja, vende mais.',se:()=>!falta25('loja'),pa:[['Construa a lojinha perto da igreja',()=>nivelDe25('lojinha')>=0,irFora41],['Deixe 3 peças na prateleira',()=>guardadas25()+Object.values(at25().liv).reduce((a,b)=>a+b,0)>=3||(cont41().loja||0)>0,()=>abre25()],['Espere a primeira venda no balcão',()=>(cont41().loja||0)>0,()=>abre25('vendas')]],pr:[180,60,10]},
 {id:'l2',t:'loja',n:'Livros na lojinha',d:'Na feira o preço vai caindo. Leve o lote antes dos outros.',se:()=>!falta25('livros')&&nivelDe25('lojinha')>=0,pa:[meta41('Leve 2 lotes da feira do livro',()=>cont41().lotes||0,2,()=>abre25('livros'),['Ir à feira'])],pr:[160,50,8]},
 {id:'l3',t:'loja',n:'Loja na internet',d:'Os seguidores fazem pedidos. Você embala e despacha.',se:()=>!falta25('internet')&&nivelDe25('oficina')>=0,pa:[['Abra a loja na internet, em Vendas',()=>!!at25().net,()=>abre25('vendas'),['180 D']],['Despache 3 pedidos',()=>(cont41().net||0)>=3,()=>abre25('vendas'),['.ped25 button']]],pr:[250,70,12]},
 {id:'l4',t:'loja',n:'Balcão movimentado',d:'Um atendente vende bem mais depressa.',rep:1,pa:[meta41('Venda 15 peças',()=>cont41().vendas||0,15,()=>abre25('vendas'))],pr:[300,80,14]}]
// As datas do ano viram missões doze dias antes.
function misDatas41(){if(!s.own||!ready()||story14().house)return []
 return proximas41(12).filter(q=>!trancaEv41(q.ev)||['festa','retiro'].includes(extra41[q.ev][0])).map(q=>{const c=()=>tem41Ev(q),ir=()=>{const e=c();e?detalhe41(e):marcaData41(q)},t=trancaEv41(q.ev);return {id:q.k,t:'datas',data:q,n:q.nome,d:date(q.d).toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'})+'. '+(q.d===s.day?'É hoje!':'Faltam '+(q.d-s.day)+(q.d-s.day===1?' dia.':' dias.')),pa:[...(t?[[t,()=>!trancaEv41(q.ev),irFora41]]:[]),['Marque na agenda do padre',()=>!!c(),ir,['Reservar o dia inteiro','Livre']],[compras41[q.ev],()=>!!c()?.com,ir,['Fazer']],['Divulgue aos fiéis com antecedência',()=>c()?.div!=null,ir,['Fazer']],['Receba todos no dia',()=>!!c()?.feito,ir,['Começar agora']]],pr:[200,70,16]}})}

const feitoP41=(m,p,i)=>Array.isArray(p)?!!p[1]():andou41(m,p,i)>=p.n
function andou41(m,p,i){const v=p.conta();if(m.abs)return Math.min(p.n,v);const b=mis41().base[m.id]??=[];b[i]??=v;return clamp(v-b[i],0,p.n)}
const textoP41=(m,p,i)=>Array.isArray(p)?p[0]:p.texto+' ('+andou41(m,p,i)+' de '+p.n+')'
// Uma missão por trilha de cada vez. As que se repetem voltam depois de cumpridas.
function ativas41(){
 if(!s.ch.intro)return [];const ok=mis41().ok,l=[]
 for(const t in trilhas41){if(t==='datas'){l.push(...misDatas41().filter(m=>!ok[m.id]));continue}
 const fila=MIS41.filter(m=>m.t===t),m=fila.find(m=>!ok[m.id]&&(m.id!=='c2r'||m.se()))||fila.findLast(m=>m.rep);if(m&&(!m.se||m.se()||livre13()&&t!=='casa'))l.push(m)}
 for(const m of l)m.pa.forEach((p,i)=>Array.isArray(p)||andou41(m,p,i))
 return l
}
const pronta41=m=>m.pa.every((p,i)=>feitoP41(m,p,i)),passoAtual41=m=>m.pa.findIndex((p,i)=>!feitoP41(m,p,i))
const irP41=p=>Array.isArray(p)?p[2]:p.ir,dedoP41=p=>Array.isArray(p)?p[3]:p.dedo
function foco41(l=ativas41()){const m=mis41(),f=l.find(q=>q.id===m.foco);if(f)return f
 // Sem escolha do jogador: primeiro a data que está perto, depois a história.
 return l.find(q=>q.t==='datas'&&q.data.d-s.day<=7&&!tem41Ev(q.data))||l.find(q=>q.id==='v1')||l.find(q=>q.t==='casa')||l[0]}
function recebe41(m){
 const g=mis41();if(g.ok[m.id]&&!m.rep||!pronta41(m))return;const [d,x,h]=m.pr;g.ok[m.id]=(g.ok[m.id]||0)+1;delete g.base[m.id];if(g.foco===m.id)g.foco=null
 award(x,h,0,livre13()?0:d);sound15('level');const prox=MIS41.find(q=>q.t===m.t&&!g.ok[q.id]&&(!q.se||q.se()));save();hud()
 sheet15('v15-small v41','Missão cumprida','<div class=premio41>'+icon('trophy')+'<h3>'+m.n+'</h3><p>'+showPay([livre13()?0:d,x,h])+'</p></div>'+(prox&&m.t!=='datas'?'<p class=lead41>A próxima da trilha:</p>'+linhaM41(prox):'')+btn(icon('list-checks')+'Ver todas as missões',()=>missoes41(),prox?'':'gold')+btn('Continuar',()=>D.close(),''))
}
const linhaM41=m=>{const i=passoAtual41(m),ok=i<0,p=m.pa[i];return btn(icon(trilhas41[m.t][1])+'<span><small>'+trilhas41[m.t][0]+'</small><b>'+m.n+'</b><em>'+(ok?'Pronta para receber':textoP41(m,p,i))+'</em></span>'+(ok?'<strong>'+icon('gift')+'</strong>':icon('chevron-right')),()=>ok?recebe41(m):missao41(m.id),'linhaM41'+(ok?' pronta':'')+(foco41()?.id===m.id?' foco':''))}
function missoes41(){const l=ativas41().sort((a,b)=>pronta41(b)-pronta41(a)),n=Object.keys(mis41().ok).length
 sheet15('v15-missoes v41','Missões','<p class=lead41>Escolha uma missão para seguir. O jogo mostra o caminho.</p><div class=lista41>'+l.map(linhaM41).join('')+'</div>'+(n?'<p class=due15>'+icon('trophy')+n+(n===1?' missão cumprida':' missões cumpridas')+'</p>':''))}
function missao41(id){
 const m=ativas41().find(m=>m.id===id);if(!m)return missoes41();if(pronta41(m))return recebe41(m)
 const at=passoAtual41(m);sheet15('v15-missoes v41',m.n,'<div class=quando41>'+icon(trilhas41[m.t][1])+'<span><b>'+trilhas41[m.t][0]+'</b><small>'+m.d+'</small></span></div><ol class=passos41>'+m.pa.map((p,i)=>{const ok=feitoP41(m,p,i);return '<li class="'+(ok?'ok':i===at?'vez':'')+'"><i>'+(ok?icon('check'):i+1)+'</i><span>'+textoP41(m,p,i)+(Array.isArray(p)?'':'<progress max='+p.n+' value='+andou41(m,p,i)+'></progress>')+'</span></li>'}).join('')+'</ol><p class=ganho41>'+icon('gift')+showPay(m.pr)+'</p>'+btn(icon('arrow-right')+'Me leve até lá',()=>leva41(m),'gold')+btn('Todas as missões',missoes41,''))
}
function leva41(m){const g=mis41(),p=m.pa[passoAtual41(m)];if(!p)return recebe41(m);g.foco=m.id;g.dedo=1;save();D.close();hud();irP41(p)?.();aponta41()}

/* ---------- O dedo que mostra o botão ---------- */
let anel41=null
const visivel41=e=>{const r=e.getBoundingClientRect();return r.width>8&&r.height>8&&r.top>=-4&&r.left>=-4&&r.bottom<=innerHeight+30&&r.right<=innerWidth+30&&!e.disabled}
function alvo41(l){const base=D.open?D:document.querySelector('#hud');if(!base)return null
 for(const t of l||[]){const e=t[0]==='.'?[...base.querySelectorAll(t)].find(visivel41):[...base.querySelectorAll('button')].find(b=>b.textContent.trim().startsWith(t)&&visivel41(b)||b.textContent.includes(t)&&t.length>5&&visivel41(b));if(e)return e}return null}
function aponta41(){
 const g=s.ch?.mis41,some=()=>{if(anel41){anel41.remove();anel41=null}}
 if(!g?.dedo||!g.foco||cinema||studio||document.hidden)return some()
 const m=ativas41().find(m=>m.id===g.foco);if(!m){g.dedo=0;return some()}
 const i=passoAtual41(m);if(i<0){g.dedo=0;return some()}
 const e=alvo41(dedoP41(m.pa[i]));if(!e)return some();const r=e.getBoundingClientRect(),pai=D.open?D:document.body
 if(!anel41||anel41.parentNode!==pai){some();anel41=document.createElement('div');anel41.className='anel41';anel41.innerHTML=icon('pointer');pai.append(anel41);icons()}
 // Dentro da janela a posição precisa descontar a rolagem.
 anel41.style.left=r.left+'px';anel41.style.top=r.top+'px';anel41.style.width=r.width+'px';anel41.style.height=r.height+'px'
}
setInterval(()=>{try{aponta41()}catch(e){}},450)

/* ---------- Painel da tela inicial ---------- */
goals14=function(){}
target=function(){
 renova41();const m=required()&&clock15[massAt15().h],comp=doDia41(s.day).filter(c=>!c.feito),c=comp[0],visitas=visitas41()
 const missa=()=>[special()==='Missa do dia'?'Missa das '+hours15[massAt15().h]:special()+' • '+hours15[massAt15().h],'Cerca de '+turnout()+' fiéis',services,null,'Celebrar']
 if(required()&&(!c||m<=c.hs[0]))return missa()
 if(c){if(aqui48(c))return [nomeC41(c)+' com '+quem41(c).split(' ')[0],lugar48(c)+', às '+hora21(c.hs[0]),()=>faz41(c),null,'Receber'];if(c.k==='visita')return [visitas.length>1?visitas.length+' visitas marcadas para hoje':'Visita a '+quem41(c).split(' ')[0]+', às '+hora21(c.hs[0]),[...new Set(visitas.map(nomeC41))].join(', '),()=>passeio28(),null,'Sair'];return [nomeC41(c),'Hoje, às '+hora21(c.hs[0]),()=>c.ev?detalhe41(c):faz41(c),null,'Começar']}
 if(required())return missa()
 const a=story14();if(a.arrears)return ['Parcela em atraso',cash(a.arrears)+' em aberto',property14,0,'Ver dívida']
 const l=ativas41(),pr=l.find(pronta41);if(pr)return ['Missão cumprida!',pr.n,()=>recebe41(pr),1,'Receber']
 const ab=abertos41();if(ab.length)return [ab.length===1?quem41({k:'visita',q:ab[0].q}).split(' ')[0]+' pediu uma visita':ab.length+' pedidos esperam uma data','Marque o dia e a hora na conversa',()=>phone15('msg'),null,'Responder']
 const f=foco41(l);if(f&&!(f.t==='visitas'&&!ab.length)){const i=passoAtual41(f),p=f.pa[i],q=Array.isArray(p)?f.pa.length>1?i/f.pa.length:f.id==='c2'?Math.min(1,s.funds/entrada14()):null:andou41(f,p,i)/p.n;if(!(f.id==='c2'&&!canPay(entrada14())))return [f.n,textoP41(f,p,i),()=>missao41(f.id),q,'Ver passos']}
 if(unread())return ['Mensagens novas',unread()+(unread()===1?' conversa':' conversas')+' sem resposta',()=>phone15('msg'),null,'Responder']
 return ['Dia concluído',f?.id==='c2'?'Faltam '+cash(Math.max(0,entrada14()-s.funds))+' para a entrada da chácara':'Amanhã chegam novos pedidos',nextDay,f?.id==='c2'?Math.min(1,s.funds/entrada14()):null,'Avançar o dia']
}
const hud41=chapterHUD;chapterHUD=function(){
 hud41();const l=ativas41(),n=l.filter(pronta41).length,g=document.querySelector('#hud .goal15');if(!g||!l.length)return
 const b=document.createElement('button');b.type='button';b.className='missoes41b'+(n?' tem':'');b.innerHTML=icon(n?'gift':'list-checks')+'<span>'+(n?n===1?'1 prêmio':n+' prêmios':'Missões')+'</span><em>'+l.length+'</em>';b.setAttribute('aria-label','Missões');b.onclick=()=>{closePop15();sound15('tick');missoes41()};g.after(b);icons();const fim=g.getBoundingClientRect().bottom;if(fim)b.style.top=fim+8+'px'
}
// Contadores que as missões acompanham.
const publica41=publish14;publish14=function(d,h){const antes=media14().rounds;publica41(d,h);if(media14().rounds>antes){const c=cont41().as,i=d.as||0;if(d.i===2)c[i]=(c[i]||0)+1;const f=cont41().fmt??={};f[d.i]=(f[d.i]||0)+1;save()}}
const vende41=recebe25;recebe25=function(k,v,onde){vende41(k,v,onde);soma41('vendas');soma41(onde)}
const responde41=responde28;responde28=function(q){const a=today('rede');responde41(q);if(!a&&today('rede'))soma41('caridade')}
