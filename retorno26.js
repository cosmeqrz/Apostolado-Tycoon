// O cadastro guarda uma pessoa por família. Depois da reunião das 100,
// o contador geral pode continuar crescendo com os novos fiéis.
const primeiros26=[5,16,3,2,6,9,10,11]
function inicia26(){
 const c=s.ch
 if(c.volta26)return
 s.flock=s.masses||s.own?Math.max(primeiros26.length,s.flock):primeiros26.length
 const ordem=[...new Set([...primeiros26,...acolytes15,...c.people.map((_,i)=>i)])]
 c.volta26={ativos:ordem.slice(0,s.flock),concluida:s.flock>=100}
 save()
}
function ids26(){
 const crew=s.ch.crew.length?s.ch.crew:acolytes15.slice(0,2)
 return s.ch.volta26.ativos.filter(i=>!crew.includes(i))
}
function voltar26(n,prioridade=[],recruta=false){
 const v=s.ch.volta26,antes=v.ativos.length
 if(n<=0)return 0
 if(antes<100){
 const pontos=i=>s.ch.people[i].visits*100+s.ch.people[i].spirit
 const ordem=[...prioridade,...acolytes15,...s.ch.people.map((_,i)=>i).sort((a,b)=>pontos(b)-pontos(a))]
 for(const i of ordem){
 if(v.ativos.length>=antes+n)break
 if(s.ch.people[i]&&!v.ativos.includes(i))v.ativos.push(i)
 }
 }
 const ganhos=recruta?n:v.ativos.length-antes
 s.flock+=ganhos
 if(v.ativos.length===100&&!v.concluida){
 v.concluida=true;award(100,25,0)
 note('As 100 famílias voltaram! +100 de zelo e +25 de estima dos fiéis.')
 }
 return ganhos
}
function reforma26(){
 const n=voltar26([0,4,6,10][s.ch.rep])
 return n?card('+'+n+(n===1?' família':' famílias'),'Com a reforma, '+meta26()+'.'):''
}
function meta26(){
 const n=s.ch.volta26.ativos.length
 return n===100?'100 famílias reunidas':n+' de 100 famílias de volta'
}
function progresso26(){
 const n=s.ch.volta26.ativos.length
 return '<div class="volta26"><b>'+meta26()+'</b><progress value="'+n+'" max="100"></progress>'+(n===100?'Meta cumprida. A comunidade pode continuar crescendo.':'Visite as famílias, reforme a casinha e celebre a Missa. Ao reunir as 100, ganhe 100 de zelo e 25 de estima dos fiéis.')+'</div>'
}
function melhorias26(){
 if(!s.own)return 0
 const bancos=s.items.filter(a=>a.type.startsWith('banco')).length
 return 1+s.ch.rep*2+(ready()?Math.min(8,s.stage*2+Math.floor(bancos/3)+(s.altar||0)):0)
}
