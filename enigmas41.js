// Regras das visitas, sem desenho: podem ser testadas sozinhas.
const Enigmas41=(()=>{
 const baralha=(l,r)=>{l=[...l];for(let i=l.length;i>1;){const j=Math.floor(r()*i--);[l[i],l[j]]=[l[j],l[i]]}return l}
 /* A mesa da Comunhão: o crucifixo e as velas têm lugar certo; o resto muda de casa para casa. */
 const lados=['agua','copo','pano','flor','sino','livro']
 function mesa(nv,r){const n=Math.min(6,2+Math.floor(nv/2)),q=baralha(lados.slice(0,Math.max(3,n)),r).slice(0,n),pos=baralha([0,1,2,3,4,5],r).slice(0,n),fora=baralha(['remedio','xicara','oculos','radio','jornal'],r).slice(0,Math.min(4,2+Math.floor(nv/3)));return {itens:[['cruz','c'],['vela','e'],['vela','d'],...q.map((k,i)=>[k,pos[i]])],fora,tempo:Math.max(4,8-nv*.5+n*.4)}}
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
 /* Orações em pedaços, para as crianças dizerem na ordem. */
 const oracoes=[
 ['O sinal da cruz',['Em nome do Pai,','e do Filho,','e do Espírito Santo.','Amém.']],
 ['Ave-Maria',['Ave, Maria,','cheia de graça,','o Senhor é convosco,','bendita sois vós','entre as mulheres,','e bendito é o fruto','do vosso ventre, Jesus.']],
 ['Santa Maria',['Santa Maria,','Mãe de Deus,','rogai por nós,','pecadores,','agora e na hora','da nossa morte.','Amém.']],
 ['Glória ao Pai',['Glória ao Pai,','e ao Filho,','e ao Espírito Santo.','Assim como era','no princípio,','agora e sempre,','Amém.']],
 ['Pai-Nosso',['Pai nosso,','que estais nos céus,','santificado seja','o vosso nome;','venha a nós','o vosso reino;','seja feita a vossa','vontade…']],
 ['O pão nosso',['O pão nosso','de cada dia','nos dai hoje;','perdoai-nos','as nossas dívidas…','não nos deixeis cair','em tentação,','mas livrai-nos do mal.']],
 ['Mistérios gozosos',['A Anunciação','A visita a Isabel','O nascimento de Jesus','A apresentação','Jesus no Templo']],
 ['Os mandamentos',['1º Amar a Deus','2º Não jurar em vão','3º Guardar os domingos','4º Honrar pai e mãe','5º Não matar','6º Guardar a castidade','7º Não furtar','8º Não mentir']],
 ['Salve-Rainha',['Salve, Rainha,','Mãe de misericórdia,','vida, doçura e','esperança nossa,','salve!','A vós bradamos,','os degredados','filhos de Eva.']],
 ['Santo Anjo',['Santo Anjo','do Senhor,','meu zeloso','guardador,','já que a ti me confiou','a piedade divina,','sempre me rege,','me guarda…']]]
 // Pedaços de número não valem como enigma: os mandamentos perdem o número na placa.
 function turma(nv,r,dia=0){const lista=nv<1?[0,1]:nv<3?[1,2,3,6]:nv<5?[2,3,4,6,8]:[4,5,7,8,9],a=lista[Math.floor(r()*lista.length)],b=lista.filter(i=>i!==a)[Math.floor(r()*(lista.length-1))];return [a,b].map(i=>{const [n,p]=oracoes[i],l=p.map(t=>t.replace(/^\dº /,''));return {nome:n,partes:l,ordem:baralha(l.map((_,k)=>k),r)}})}
 /* A ordem da procissão, descoberta pelas recomendações. */
 const grupos={cruz:'A cruz',criancas:'As crianças',coro:'O coro',irmas:'As Filhas de Maria',homens:'Os irmãos da confraria',andor:'O andor',padre:'O padre',povo:'O povo'}
 const verbo=k=>['criancas','irmas','homens'].includes(k)?'vão':'vai',art=k=>({cruz:'da cruz',criancas:'das crianças',coro:'do coro',irmas:'das Filhas de Maria',homens:'dos irmãos da confraria',andor:'do andor',padre:'do padre',povo:'do povo'})[k]
 function permuta(l){if(l.length<2)return [l];return l.flatMap((v,i)=>permuta([...l.slice(0,i),...l.slice(i+1)]).map(q=>[v,...q]))}
 const vale=(d,o)=>{const p=k=>o.indexOf(k);return d.t==='pos'?p(d.a)===(d.n<0?o.length-1:d.n):d.t==='antes'?p(d.a)<p(d.b):d.t==='logo'?p(d.a)===p(d.b)+1:Math.abs(p(d.a)-p(d.b))>1}
 function fila(nv,r){let m=null;for(let k=0;k<(nv>4?2:4);k++){const f=fila1(nv,r);if(!m||f.pistas.length<m.pistas.length)m=f}return m}
 function fila1(nv,r){
 const extra=baralha(['criancas','coro','irmas','homens'],r).slice(0,Math.min(4,1+Math.ceil(nv/2))),g=['cruz',...extra,'andor','padre','povo'],todas=permuta(g)
 // Bom senso da procissão: cruz na frente, povo atrás, padre junto do andor.
 const certo=baralha(todas,r).find(o=>o[0]==='cruz'&&o.at(-1)==='povo'&&o.indexOf('padre')===o.indexOf('andor')+1)
 const texto=d=>d.t==='pos'?grupos[d.a]+' '+verbo(d.a)+(d.n<0?' por último.':d.n===0?' à frente de todos.':' em '+(d.n+1)+'º lugar.'):d.t==='antes'?grupos[d.a]+' '+verbo(d.a)+' antes '+art(d.b)+'.':d.t==='logo'?grupos[d.a]+' '+verbo(d.a)+' logo atrás '+art(d.b)+'.':grupos[d.a]+' não '+(verbo(d.a)==='vão'?'ficam':'fica')+' ao lado '+art(d.b)+'.'
 const base=[{t:'pos',a:'cruz',n:0},{t:'logo',a:'padre',b:'andor'},{t:'pos',a:'povo',n:-1}],ops=[];for(const a of g)for(const b of g)if(a!==b){for(const t of ['antes','logo','longe']){const d={t,a,b};if(vale(d,certo)&&!base.some(q=>q.a===a&&q.b===b)&&!(t==='antes'&&(a==='cruz'||b==='povo'))&&!(t==='longe'&&(a==='povo'||b==='povo'||a==='cruz')))ops.push(d)}}
 let pistas=[...base],vivas=todas.filter(o=>pistas.every(d=>vale(d,o)))
 for(const d of baralha(ops,r)){if(vivas.length<2)break;const v=vivas.filter(o=>vale(d,o));if(v.length<vivas.length&&(d.t!=='logo'||r()<.5)){pistas.push(d);vivas=v}}
 for(const d of ops){if(vivas.length<2)break;const v=vivas.filter(o=>vale(d,o));if(v.length<vivas.length){pistas.push(d);vivas=v}}
 for(let i=pistas.length-1;i>=0;i--){const q=pistas.filter((_,k)=>k!==i);if(todas.filter(o=>q.every(d=>vale(d,o))).length===1)pistas=q}
 let ini;do ini=baralha(g,r);while(pistas.filter(d=>vale(d,ini)).length>pistas.length/2&&g.length>4)
 return {g,certo,ini,pistas:baralha(pistas,r).map(d=>({...d,txt:texto(d)}))}
 }
 return {baralha,mesa,hospital,queixas,praticas,cobre,plano,oracoes,turma,grupos,fila,vale}
})()
if(typeof module!=='undefined')module.exports=Enigmas41
