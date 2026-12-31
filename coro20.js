// Começo simples: conversas de fé e de Missa. O coro e as obras maiores chegam quando já há capela e bastante gente.
// 0: quintal e casinha • 1: capela construída • 2: capela com muitos fiéis.
const fase20=()=>livre13()?2:!ready()||story14().house?0:level()>=4||s.flock>=130?2:1
const conversas20=[
 ['Padre, desaprendi a rezar o terço. O senhor me ensina?',['Ensino. Venha uns minutos antes da Missa e rezamos um juntos.','Comece por um mistério por dia.','Procure num livro.'],'Vou levar o terço da minha avó!'],
 ['Que horas vai ser a Missa de domingo?',['Às '+'{hora}'+'. Chegue um pouco antes para se confessar com calma.','Às '+'{hora}'+'.','Veja no portão.'],'Estaremos aí, a família toda.'],
 ['Posso comungar se faz tempo que não me confesso?',['Venha antes da Missa, eu atendo sua confissão primeiro.','Confesse-se antes.','Depois falamos.'],'Vou chegar cedo, então. Obrigado, padre.'],
 ['Minha mãe está acamada e queria receber a Comunhão.',['Vou levar a Comunhão a ela nesta semana.','Vou rezar por ela.','Só na capela.'],'Ela chorou de alegria quando contei.'],
 ['Não entendo o latim. Como acompanho a Missa?',['Eu lhe empresto um missal com a tradução ao lado.','Una-se em silêncio ao que o padre faz.','Com o tempo se acostuma.'],'Com a tradução fica bem mais fácil!'],
 ['Meu filho nasceu ontem. Quando podemos batizar?',['O quanto antes! Vamos marcar já para esta semana.','Podemos marcar para o mês que vem.','Vou ver.'],'Já escolhemos os padrinhos.'],
 ['Hoje acordei desanimado. Vale rezar sem vontade?',['Vale muito. Reze uma Ave-Maria agora, eu rezo com você.','Vale sim. Tente de novo amanhã.','Agora estou ocupado.'],'Uma Ave-Maria eu consigo. Obrigado!'],
 ['Briguei com meu irmão. Não sei como pedir perdão.',['Vá até ele e comece ouvindo. Vou rezar por vocês.','Mande uma mensagem a ele.','Isso passa.'],'Vou lá agora, antes do jantar.'],
 ['Faz meses que não vou à Missa. Tenho vergonha de voltar.',['A casa é sua. Espero você na porta.','Volte quando quiser.','Já era hora.'],'Então guarde um lugar para mim.'],
 ['Que oração faço antes de dormir com as crianças?',['Um exame de consciência curto e três Ave-Marias.','Um Pai-Nosso está bom.','Qualquer uma.'],'Começamos hoje mesmo.'],
 ['Precisa de véu para entrar na Missa, padre?',['É um belo costume. Há alguns véus na entrada para quem quiser.','Algumas senhoras usam.','Tanto faz.'],'Minha filha já escolheu o dela.'],
 ['Tenho medo da cirurgia de amanhã.',['Passo aí hoje para lhe dar a Unção dos Enfermos.','Vou rezar por você.','Confie nos médicos.'],'Já me sinto mais calmo.']]
const conversasMais20=[...conversas20,...talks15.filter(t=>!/coro|cirurgia|Briguei|desanimado|meses|dormir/.test(t[0]))]
const lista20=()=>fase20()?conversasMais20:conversas20
const fala20=t=>t.replace('{hora}',hours15[massAt15(s.day+(7-s.day%7)%7).h])

/* Coro: uma professora ensina o canto gregoriano a alguns fiéis. */
const coro20=()=>s.ch.coro,coroPronto20=()=>livre13()||(coro20()?.ensaios||0)>=3,mestraVem20=()=>fase20()===2&&!livre13()||!!coro20()
const vozes20=()=>[7,12,19,26,33,41].slice(0,2+Math.min(4,coro20()?.ensaios||0)),mestra20='Cecília Prado',custoMestra20=150,custoEnsaio20=20
function coroMenu20(){
 const c=coro20()
 if(!mestraVem20())return sheet15('v15-small','O coro',card('Mais adiante','Quando a capela estiver de pé e com mais fiéis, uma professora de canto virá ajudar.')+btn('Voltar',()=>D.close(),''))
 if(!c&&!s.ch.viuCoro){s.ch.viuCoro=true;save();hud()}
 if(!c)return sheet15('v15-small','Professora de canto','<div class=who15>'+Elenco.retrato(Elenco.fiel(mestra20),'big')+'<div><b>'+mestra20+'</b><small>Ensina canto gregoriano</small></div></div>'+card('“Posso ensinar alguns fiéis a cantar a Missa.”','Depois de três ensaios, o coro já canta e a Missa cantada fica liberada.')+btn('Contratar • '+cash(custoMestra20),()=>{if(!canPay(custoMestra20))return note('Faltam '+cash(custoMestra20-s.funds)+'.');spend(custoMestra20);s.ch.coro={ensaios:0,dia:-1};save();hud();sound15('level');coroMenu20()},'gold')+btn('Agora não',()=>D.close(),''))
 const feito=c.dia===s.day&&!livre13(),n=Math.min(3,c.ensaios)
 sheet15('v15-small','O coro','<div class=vozes20>'+vozes20().map(i=>avatar15(s.ch.people[i].name)).join('')+'</div>'+card(c.ensaios<3?n+' de 3 ensaios':'O coro já canta a Missa',c.ensaios<3?'Falta'+(3-n>1?'m ':' ')+(3-n)+' para liberar a Missa cantada.':vozes20().length+' cantores. Cada ensaio aumenta o fervor deles.')+'<progress max=3 value='+n+'></progress>'+(feito?btn(icon('check')+'Ensaio de hoje feito',()=>D.close(),''):btn(icon('music')+'Ensaiar • '+cash(custoEnsaio20)+' e 10 de energia',ensaio20,'gold'))+btn('Voltar',()=>D.close(),''))
}
// Pauta de quatro linhas, com clave de dó e notas quadradas.
const graus20=['Ré','Mi','Fá','Sol','Lá'],altura20=[293.66,329.63,349.23,392,440]
const frases20=[[0,1,2],[2,1,0,1],[0,2,3,2,1],[3,4,3,2,1,0]],texto20=['Ký-ri-e','e-lé-i-son','Chri-ste, e-lé-i','son, Ký-ri-e, e-lé']
function pauta20(f,feitas,tom,certo){
 const W=560,y=n=>92-n*13;let h='<svg viewBox="0 0 '+W+' 130" role=img aria-label="Pauta gregoriana">'
 for(let i=0;i<4;i++)h+='<line x1=16 x2='+(W-16)+' y1='+(105-26*i-13)+' y2='+(105-26*i-13)+' stroke="#a33a2c" stroke-width=2 />'
 h+='<path d="M34 28h-9v-10h12M25 28v10h12" fill=none stroke="#2b221a" stroke-width=6 />'
 f.forEach((n,i)=>{const x=88+i*(W-150)/Math.max(1,f.length-1);h+='<rect class="'+(i===tom?'soa':i<feitas?'ok':'')+'" x='+(x-9)+' y='+(y(n)-9)+' width=18 height=18 rx=2 />'})
 return h+'</svg>'
}
function ensaio20(){
 const c=coro20()
 if(!canPay(custoEnsaio20))return note('Faltam '+cash(custoEnsaio20-s.funds)+'.')
 if(!livre13()&&s.ch.energy<10)return note('Falta energia para o ensaio.')
 let k=0,i=0,erros=0,ouvindo=true,vez=0
 const sobe=c.ensaios%3,frases=frases20.map(f=>sobe===1?f.map(n=>4-n):sobe===2?[...f].reverse():f)
 sheet15('v15-coro','Ensaio do coro','<p class=lead15>Ouça a professora e repita a melodia nas notas.</p><div class=pauta20></div><div class=texto20></div><div class=notas20>'+graus20.map((n,j)=>'<button type=button data-n='+j+' style="--h:'+(j*9)+'px">'+n+'</button>').join('')+'</div><div class=vozes20>'+vozes20().map(i=>avatar15(s.ch.people[i].name)).join('')+'</div>'+btn(icon('volume-2')+'Ouvir de novo',()=>canta(),''))
 const box=D.querySelector('.pauta20'),vivo=()=>D.open&&box.isConnected
 const pinta=(tom=-1)=>{if(vivo())box.innerHTML=pauta20(frases[k],i,tom)}
 function canta(){
 const v=++vez;ouvindo=true;i=0;D.querySelector('.texto20').textContent=texto20[k];D.querySelector('.notas20').classList.add('espera');pinta()
 frases[k].forEach((n,j)=>setTimeout(()=>{if(!vivo()||v!==vez)return;organ15(altura20[n],.62,.17);pinta(j)},420+j*520))
 setTimeout(()=>{if(!vivo()||v!==vez)return;ouvindo=false;pinta();D.querySelector('.notas20').classList.remove('espera')},460+frases[k].length*520)
 }
 for(const b of D.querySelectorAll('.notas20 button'))b.onpointerdown=e=>{
 e.preventDefault();if(ouvindo)return
 const n=+b.dataset.n;organ15(altura20[n],.4,.17);b.classList.remove('bate');void b.offsetWidth;b.classList.add('bate')
 if(n!==frases[k][i]){erros++;b.classList.add('nao');setTimeout(()=>b.classList.remove('nao'),300);ouvindo=true;setTimeout(()=>vivo()&&canta(),650);return}
 i++;pinta(i-1);if(i<frases[k].length)return
 ouvindo=true;[0,2,4].forEach((g,q)=>organ15(altura20[n]*[1,1.25,1.5][q],1.1,.06,.3));D.querySelector('.vozes20').classList.add('canta')
 setTimeout(()=>{if(!vivo())return;D.querySelector('.vozes20').classList.remove('canta');k++;if(k<frases.length)canta();else fim()},1250)
 }
 function fim(){
 spend(custoEnsaio20);c.ensaios++;c.dia=s.day;conclui41('coro');const e=erros>4?1:erros>1?2:3;award(8+e*4,2+e,10);for(const j of vozes20())gainSpirit(s.ch.people[j],2+e);done();sound15('win')
 coro23(()=>sheet15('v15-small',c.ensaios===3?'O coro está pronto!':'Bom ensaio!','<div class=estrelas20>'+[1,2,3].map(q=>'<i class="'+(q<=e?'on':'')+'">'+icon('star')+'</i>').join('')+'</div>'+card(c.ensaios<3?c.ensaios+' de 3 ensaios':c.ensaios===3?'A Missa cantada foi liberada':'Mais fervor para os cantores','+'+(8+e*4)+' de zelo • +'+(2+e)+' de estima dos fiéis')+btn('Continuar',()=>D.close(),'gold')))
 }
 canta()
}
