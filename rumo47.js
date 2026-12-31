// A agenda manda: a Missa vem primeiro e cada compromisso acontece na sua hora.
const missaHora47=()=>required()?clock15[massAt15().h]:null
// A próxima coisa do dia é a Missa?
function missaVem47(){const m=missaHora47();return m!=null&&doDia41(s.day).filter(c=>!c.feito&&!c.falta).every(c=>c.hs[0]>m)}
// Antes de sair para um compromisso, confere o que vem primeiro. Devolve true quando mostrou outro caminho.
function antes47(c,segue){
 if(c.d!==s.day)return false
 const m=missaHora47(),h=c.hs[0],quem=c.k==='visita'?'A visita a '+quem41(c).split(' ')[0]:nomeC41(c)
 if(m!=null&&m<h){
 const perto=()=>{D.close();if(visita39)visita39.sai(null);setTimeout(services,visita39?0:320)}
 sheet15('v15-small v41','Primeiro, a Santa Missa','<div class=quando41>'+icon('church')+'<span><b>Missa às '+hours15[massAt15().h]+'</b><small>Cerca de '+turnout()+' fiéis já estão a caminho</small></span></div><p class=lead41>'+quem+' é só às '+hora21(h)+'. Há tempo para celebrar com calma e chegar na hora.</p>'+btn(icon('church')+'Voltar e celebrar',perto,'gold')+btn('Continuar por aqui',()=>D.close(),''));return true}
 const a=doDia41(s.day).find(q=>!q.feito&&!q.falta&&q!==c&&q.hs[0]<h)
 if(a&&!c.avisou47){c.avisou47=1;sheet15('v15-small v41','Tem compromisso antes','<div class=quando41>'+icon(iconeC41(a))+'<span><b>'+nomeC41(a)+', às '+hora21(a.hs[0])+'</b><small>'+(a.k==='visita'?quem41(a)+' está à espera':'Marcado para hoje')+'</small></span></div><p class=lead41>'+quem+' é às '+hora21(h)+'. Quem vai fora de ordem faz alguém esperar.</p>'+btn(icon('play')+'Cumprir este primeiro',()=>{D.close();if(visita39&&a.k==='visita')return visita39.sai({visita:a});if(visita39){visita39.sai(null);return setTimeout(()=>faz41(a),340)}faz41(a)},'gold')+btn('Ir fora de ordem',()=>{D.close();segue?segue():faz41(c)},''));return true}
 return false
}
// A lista de baixo da cidade segue a ordem dos horários, com a Missa no lugar dela.
const peCidade47=CENAS39.cidade.pe;CENAS39.cidade.pe=function(J){
 peCidade47(J);const m=missaHora47(),l=J.pe.querySelector('.lista44');if(m==null||!l)return
 const b=document.createElement('button');b.type='button';b.className='missa47';b.innerHTML=icon('church')+'<span>Santa Missa<small>'+hours15[massAt15().h]+' • voltar e celebrar</small></span>';b.onclick=e=>{e.stopPropagation();visita39.sai(null);setTimeout(services,340)}
 const n=visitas41().filter(c=>c.hs[0]<m).length;l.insertBefore(b,l.children[n]||null);icons()}
