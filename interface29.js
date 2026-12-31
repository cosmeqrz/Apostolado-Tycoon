// Painel da tela inicial.
const Painel29=(()=>{
 function acao(texto,rotulo,fn,classe){
 return '<button class="'+classe+'" aria-label="'+rotulo+'" title="'+rotulo+'" onclick="closePop15();callbacks['+(callbacks.push(fn)-1)+']()">'+texto+'</button>'
 }
 const icones={agenda:'calendar-days',padre:'church',obra:'hammer',fone:'message-circle',progresso:'sprout',caixa:'coins',dia:'sunrise'}
 // Anel de experiência em volta do retrato.
 const anel=f=>'<svg class=anel29 viewBox="0 0 64 64" aria-hidden="true"><circle cx=32 cy=32 r=29.5 /><circle cx=32 cy=32 r=29.5 pathLength=100 stroke-dasharray="'+Math.round(f*100)+' 100" transform="rotate(-90 32 32)"/></svg>'
 function painel({title,desc,fn,pct,cta,c,part,place,duties,points,inHouse}){
 const dia=date(),nome=dia.toLocaleDateString('pt-BR',{weekday:'long'}),mes=dia.toLocaleDateString('pt-BR',{month:'long'}),cap=t=>t[0].toUpperCase()+t.slice(1)
 const data=cap(nome)+', '+dia.getDate()+' de '+mes,curta=cap(nome.slice(0,3))+', '+dia.getDate()+' '+mes.slice(0,3)
 const xp=passo47(),livre=livre13(),familias=c.volta26.ativos.length
 const valor=n=>new Intl.NumberFormat('pt-BR',{notation:n>99999?'compact':'standard',maximumFractionDigits:1}).format(n)
 const saldo=livre?'∞':valor(s.funds),energia=livre?'∞':valor(c.energy)
 const item=(k,label,badge=0)=>'<button class="dk15 k-'+k+(k==='dia'?' next15':'')+'" aria-label="'+label+'" data-pop="'+k+'" onclick="dock15(\''+k+'\')"><s>'+icon(icones[k])+(badge?'<em>'+badge+'</em>':'')+'</s><span>'+label+'</span></button>'
 const porta=s.own&&!yard()?acao(icon(room?'arrow-left':inHouse?'house':'church')+'<span>'+(room?'Sair para a chácara':inHouse?'Entrar na casinha':'Entrar na igreja')+'</span>',room?'Sair para a chácara':inHouse?'Entrar na casinha':'Entrar na igreja',chapterDoor,'door15'):''
 return '<header class="top15"><div class=quem29>'+
 acao(anel(xp.tem/xp.max)+Elenco.retrato(Elenco.estado().padre,'big')+'<i>'+level()+'</i>','Padre Antônio, grau '+level()+', '+xp.tem+' de '+xp.max+' de zelo',()=>dock15('padre'),'padre29')+
 acao('<b><span class=longa29>'+data+'</span><span class=curta29>'+curta+'</span></b><small>'+icon(part)+place+'</small>','Calendário • '+data,planner,'chip-day15')+'</div>'+
 '<div class=res15>'+
 acao(icon('coins')+'<b>'+saldo+'</b>','Finanças • '+(livre?'dinheiro ilimitado':cash(s.funds)),accounts,'fundos29')+
 acao(icon('zap')+'<b>'+energia+'</b>','Energia • '+(livre?'ilimitada':c.energy),()=>note(livre?'Energia ilimitada no teste.':'A energia do padre é recuperada a cada dia.'),'energia29')+
 acao(icon('users')+'<b>'+valor(s.flock)+'</b>','Famílias • '+meta26(),()=>families(),'familias29')+
 acao(icon('settings'),'Opções',settings,'gear15')+'</div></header>'+
 acao('<span class=missao29><small>'+(familias<100?familias+' de 100 famílias de volta':'100 famílias reunidas')+'</small><b>'+title+'</b><i>'+desc+'</i>'+(pct!=null?'<progress max="1" value="'+pct+'"></progress>':'')+'</span><strong><span>'+cta+'</span>'+icon('arrow-right')+'</strong>',title+' • '+cta,fn,'goal15')+
 (temParedes34()?botao34():'')+porta+
 '<nav class=dock15 aria-label="Ações da chácara">'+item('padre','Padre',duties)+item('agenda','Agenda')+item('obra','Construir')+item('fone','Celular',unread()+phoneNews15())+item('progresso','Progresso',points)+item('caixa','Finanças')+item('dia','Avançar')+'</nav><div id=pop15 hidden></div>'
 }
 return {painel}
})()
