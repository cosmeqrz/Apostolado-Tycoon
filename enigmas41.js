// Regras das visitas, sem desenho: podem ser testadas sozinhas.
const Enigmas41=(()=>{
 const baralha=(l,r)=>{l=[...l];for(let i=l.length;i>1;){const j=Math.floor(r()*i--);[l[i],l[j]]=[l[j],l[i]]}return l}
 /* Hora da visita: cada doente acorda, dorme e recebe o médico em horários próprios. */
 function hospital(nv,r){
 const n=Math.min(6,4+Math.floor(nv/2)),alvo=Math.min(n,3+Math.floor(nv/3)),quem=baralha([...Array(n).keys()],r).slice(0,alvo),T=46+alvo*6-nv,atende=3,anda=2.6
 for(let t=0;t<200;t++){
 const l=[...Array(n)].map(()=>{const f=[];let x=0,k=Math.floor(r()*3);while(x<T+20){const d=k===0?9+r()*5-nv*.35:5+r()*5;f.push({k:['acordado','dorme','medico'][k],de:x,ate:x+d});x+=d;k=k===0?1+Math.floor(r()*2):0}return f})
 // Alguém que escolhe sempre o acordado que vai fechar primeiro precisa conseguir atender todos com folga.
 let x=2,falta=[...quem],ok=true;while(falta.length){const c=falta.map(i=>{const f=l[i].find(f=>f.k==='acordado'&&f.ate-Math.max(x+anda,f.de)>1.2);return f&&{i,t:Math.max(x+anda,f.de)}}).filter(Boolean).sort((a,b)=>a.t-b.t)[0];if(!c){ok=false;break}x=c.t+atende;falta=falta.filter(i=>i!==c.i)}
 if(ok&&x<T*.8)return {n,quem,T,linha:l,atende}
 }
 return {n,quem,T:90,linha:[...Array(n)].map(()=>[{k:'acordado',de:0,ate:200}]),atende}
 }
 /* Plano de vida: escolher práticas que caibam no tempo da pessoa e cuidem de tudo o que ela contou. */
 const queixas={reza:['Rezo com pressa, quando lembro.','Rezar melhor'],paciencia:['Perco a paciência em casa.','Ter paciência'],doutrina:['Conheço pouco a minha fé.','Conhecer a fé'],presenca:['Passo o dia todo sem me lembrar de Deus.','Lembrar de Deus'],sacramento:['Faz meses que não me confesso.','Voltar aos sacramentos'],celular:['Fico no celular até tarde.','Largar o celular'],caridade:['Quase não ajudo ninguém.','Ajudar os outros']}
 const praticas=[['manha','Oração da manhã',10,['reza','presenca']],['terco','Terço em família',20,['reza','paciencia']],['exame','Exame de consciência à noite',5,['paciencia']],['leitura','Leitura espiritual',15,['doutrina','celular']],['jacula','Jaculatórias durante o dia',5,['presenca']],['confissao','Confissão todo mês',10,['sacramento']],['catecismo','Uma página do catecismo',10,['doutrina']],['doente','Visitar um doente',25,['caridade','paciencia']],['missa','Missa durante a semana',30,['sacramento','reza','presenca']],['louca','Ajudar em casa sem reclamar',15,['caridade','paciencia']],['silencio','Celular desligado às 21h',5,['celular']],['visita','Visita ao Santíssimo',20,['reza','celular']],['evangelho','Evangelho do dia',10,['doutrina','presenca']]]
 const cobre=(q,ks)=>q.every(k=>ks.some(p=>p[3].includes(k)))
 function plano(nv,r){
 const nq=Math.min(6,3+Math.floor(nv/2)),nc=Math.min(9,6+Math.floor(nv/2))
 for(let t=0;t<400;t++){
 const q=baralha(Object.keys(queixas),r).slice(0,nq),c=baralha(praticas,r).slice(0,nc);if(!cobre(q,c))continue
 const boas=[];for(let m=1;m<1<<nc;m++){const l=c.filter((_,i)=>m>>i&1);if(cobre(q,l))boas.push([l.reduce((n,p)=>n+p[2],0),l])}
 boas.sort((a,b)=>a[0]-b[0]);const min=boas[0][0],folga=nv<2?10:nv<5?5:0,certas=boas.filter(b=>b[0]<=min+folga).length;if(boas[0][1].length<2||certas>(nv<2?14:nv<5?7:4))continue
 return {q,c,tempo:min+folga,sol:boas[0][1].map(p=>p[0])}
 }
 return {q:['reza','paciencia'],c:praticas.slice(0,5),tempo:25,sol:['terco']}
 }
 /* Exame da Primeira Comunhão: o padre pergunta, a criança responde, e às vezes falta aprender alguma coisa. */
 const perguntas=[
 ['O que você vai receber na Comunhão?',['Jesus vivo: Corpo, Sangue, Alma e Divindade.','É o próprio Jesus. Parece pão, mas já não é pão.','Nosso Senhor, o mesmo que nasceu em Belém.'],['Um pãozinho abençoado.','Um pão que lembra Jesus.','Pão e Jesus, os dois juntos.'],'Vamos ensinar bem quem está na Hóstia, padre.'],
 ['E se você tiver um pecado grave?',['Me confesso antes de comungar.','Primeiro peço perdão a Deus e me confesso com o padre.'],['Peço desculpa em casa e já posso comungar.','Comungo primeiro e confesso depois.','Conto só o que não me dá vergonha.'],'Vamos treinar o exame de consciência com calma.'],
 ['Como se recebe a Comunhão?',['De joelhos e na boca, com as mãos postas.','Ajoelho, abro a boca e fico bem quieto.'],['Pego com a mão e vou andando.','Mastigo depressa e volto conversando.'],'Hoje mesmo mostramos em casa como se faz.'],
 ['O que você faz depois de comungar?',['Fico em silêncio e agradeço a Jesus.','Volto, ajoelho e converso com Ele.'],['Saio correndo para brincar.','Olho para ver quem veio na Missa.'],'Vamos ensinar a ação de graças, padre.'],
 ['O que é a Santa Missa?',['O Sacrifício de Jesus na Cruz, renovado no altar.','É o Calvário, só que sem derramar sangue.'],['Um encontro para cantar com os amigos.','Uma lembrança da Última Ceia.'],'Pode deixar, vamos explicar a Missa parte por parte.'],
 ['Quantos deuses existem?',['Um só, em três Pessoas: Pai, Filho e Espírito Santo.','Um só Deus. E as Pessoas são três.'],['Três: o Pai, o Filho e o Espírito Santo.','Um só, e às vezes Ele se chama Jesus, às vezes Pai.'],'Vamos rever a Santíssima Trindade no catecismo.'],
 ['Reze o final da Ave-Maria.',['Rogai por nós, pecadores, agora e na hora da nossa morte. Amém.'],['Rogai por nós, pescadores, agora e na hora da nossa sorte. Amém.','Rogai por nós, agora e sempre, Amém.'],'Vamos rezar o terço juntos todo dia até sair certinho.'],
 ['Por que se fica em jejum antes?',['Para receber Jesus com respeito, antes de qualquer comida.','Para Ele ser o primeiro alimento.'],['Para sobrar fome para o café.','Não precisa, só não pode ir de barriga cheia.'],'Vamos explicar o jejum, padre.'],
 ['Para que Deus nos criou?',['Para conhecer, amar e servir a Deus, e ir para o Céu.','Para amar a Deus aqui e ficar com Ele para sempre.'],['Para a gente ser feliz e fazer o que quiser.','Para cuidar dos bichos e das plantas.'],'Isso está na primeira página do catecismo. Vamos voltar a ela.'],
 ['Quem é Nossa Senhora?',['A Mãe de Deus e nossa Mãe.','A Mãe de Jesus, que é Deus. Por isso é Mãe de Deus.'],['Uma deusa muito boa.','Uma santa igual às outras.'],'Vamos contar mais da vida de Nossa Senhora para ela.']]
 const falasPais=['Nós ensinamos em casa, padre. O senhor pode avaliar?','Toda noite a gente estuda uma página do catecismo.','Já está na idade da razão, padre. Acho que está pronta.','Os avós ajudam com as orações. Veja se falta alguma coisa.','Ele quer muito comungar. Será que já entende?'.replace('Ele quer','Quer'),'A gente ensina, mas quem decide é o senhor.']
 function exame(nv,r){
 const N=nv<2?2:3,np=Math.min(5,3+Math.floor(nv/3)),falta=baralha([true,false,r()<.5],r).slice(0,N);if(!falta.includes(true))falta[0]=true;if(!falta.includes(false))falta[N-1]=false
 const fila=baralha(perguntas,r),usa=baralha(falasPais,r);let k=0
 return falta.map((f,i)=>{const p=[...Array(np)].map(()=>fila[k++%fila.length]),ruim=f?Math.floor(r()*np):-1;return {idade:7+Math.floor(r()*3),fala:usa[i],p:p.map(([q,bem,mal,pais],j)=>{const l=j===ruim?mal:bem;return {q,r:l[Math.floor(r()*l.length)],ok:j!==ruim,pais}})}})
 }
 /* Entronização: o lugar da imagem e a consagração, dita um pouco por cada um. */
 const consagra=[
 ['Sagrado Coração de Jesus,','nós Vos entregamos','esta casa','e esta família.','Reinai entre nós!'],
 ['Coração de Jesus,','abençoai esta casa,','guardai nossos filhos,','ajudai nosso trabalho','e levai-nos ao Céu.'],
 ['Senhor Jesus,','aqui sois o Rei.','Ficai conosco','na alegria','e na tristeza,','hoje e sempre.'],
 ['Coração de Jesus,','fonte de bondade,','perdoai nossas faltas,','ensinai-nos a rezar,','uni a nossa família','e salvai-nos. Amém.'],
 ['Rei desta casa,','a Vós consagramos','os que moram aqui,','os que estão longe','e os que já partiram.','Guardai a todos','no Vosso Coração.']]
 function lar(nv,r){
 const l=nv<2?consagra.slice(0,2):nv<5?consagra.slice(1,4):consagra.slice(2),partes=l[Math.floor(r()*l.length)]
 const lugares=baralha(['tv','janela','porta','casaco','mesa'],r),ps=baralha(['Que ninguém troque a oração pela televisão.','Longe do sol, que desbota a imagem.','Que não fique escondida atrás da porta.','Longe dos casacos e das bolsas.'],r).slice(0,nv<2?3:nv<5?2:1)
 return {lugares,partes,ordem:baralha(partes.map((_,k)=>k),r),pistas:['Que a família toda veja quando se senta para comer.',...ps]}
 }
 return {baralha,hospital,queixas,praticas,cobre,plano,perguntas,exame,consagra,lar}
})()
if(typeof module!=='undefined')module.exports=Enigmas41
