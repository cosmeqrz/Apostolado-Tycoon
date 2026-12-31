// A hora da Missa pesa na presença, e pode bater com outro compromisso: o padre decide qual dos dois muda.
let troca48=false
const comHora48=(d,h,f)=>{const c=s.ch.sched,a=c[d];c[d]={...massAt15(d),h};try{return f()}finally{if(a)c[d]=a;else delete c[d]}}
const povoHora48=(d,h)=>'<small class=povo48>'+icon('users')+comHora48(d,h,()=>turnout(d))+'</small>'
const d48mov=d=>d>=s.day&&!!eventAt(d)&&!(d===s.day&&today('missa'))
function volta48(d){troca48=false;if(d===s.day&&!D.dataset.sheet?.includes('v15-agenda')&&required())massChoice();else{calSelected=d;calendarPage()}}
function conflito48(d,ch,c,t){
 troca48=true;const nova=comHora48(d,ch.h,()=>turnout(d)),velha=turnout(d),n=nova-velha
 sheet15('v15-small v41','Dois compromissos na mesma hora','<div class=quando41>'+icon(iconeC41(c))+'<span><b>'+nomeC41(c)+', às '+hora21(c.hs[0])+'</b><small>'+(c.k==='visita'?quem41(c):'Já marcado')+'</small></span></div><div class=quando41>'+icon('church')+'<span><b>Santa Missa às '+hours15[ch.h]+'</b><small>Cerca de '+nova+' fiéis'+(n?', '+Math.abs(n)+(n>0?' a mais':' a menos')+' do que às '+hours15[massAt15(d).h]:'')+'</small></span></div><p class=lead41>Qual dos dois muda de hora?</p>'+
 btn(icon('church')+'Missa às '+hours15[ch.h]+' e remarcar o outro',()=>{const p=c.k==='visita'&&ag41().ped.find(p=>p.id===c.p);desmarca41(c);if(p){p.log.push([1,'Vou celebrar nesse horário. Podemos marcar outra hora?']);p.log.push([0,'Claro, padre. A Santa Missa vem primeiro.'])}muda41(d,ch);troca48=false;if(p){marca41aberta=true;pick41={dia:d};conversa41(p.id)}else{novoC41=null;pick41={dia:d};compromisso41({k:c.k,ev:c.ev,as:c.as,titulo:c.titulo,d})}},'gold')+
 btn(icon(iconeC41(c))+'Manter a Missa às '+hours15[massAt15(d).h],()=>volta48(d),''))
}
function mudaMissa48(d,depois){
 const livre=clock15.map((t,i)=>i).filter(i=>i!==massAt15(d).h&&!passou41(d,clock15[i])&&!ag41().c.some(c=>c.d===d&&!c.falta&&c.hs.some(h=>Math.abs(h-clock15[i])<1)))
 sheet15('v15-small v41','Mudar a hora da Missa','<p class=lead41>'+cap41(dia41(d,true))+'. A Missa está às '+hours15[massAt15(d).h]+', com cerca de '+turnout(d)+' fiéis.</p><div class="pick15 muda48"><div>'+livre.map(i=>btn(hours15[i]+povoHora48(d,i),()=>{muda41(d,{h:i});sound15('good');depois()},'')).join('')+'</div></div>'+(livre.length?'':'<p class=cheio41>Não sobra outra hora neste dia.</p>')+btn(icon('arrow-left')+'Voltar',depois,''))
}
