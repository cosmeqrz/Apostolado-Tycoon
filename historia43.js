// A história da capela: pessoas que procuram o padre, conversas com escolhas, contratos combinados de boca,
// custos que crescem com a chácara e o que cada festa traz de bom.
const h43=()=>{const h=s.ch.h43??={};h.fe??={};h.esc??={};h.ajuda??={};h.lotes??={};h.dia??=-9;return h}
const feito43=k=>!!h43().fe[k]
const tolerancia43=n=>n<=1?'uma semana':['','','duas','três','quatro','cinco'][n]+' semanas'
const pessoa43=n=>Elenco.retrato(Elenco.fiel(n),'huge')

/* ---------- Conversa ---------- */
// Cada nó devolve {f: falas, r: [[resposta do padre, próximo nó, efeito]]}. Sem próximo nó, a conversa termina.
let conv43=null
const grupo43=new T.Group();scene.add(grupo43)
let visita43v=null
function livre43(x,z){return !blocked(x,z)&&!blocked(x+.3,z)&&!blocked(x-.3,z)}
// Um lugar vazio perto do padre, à direita dele na tela.
function lado43(d=1.25){for(const q of [d,d+.5,d+1])for(const a of [.6,1.1,.1,1.7,-.5,2.4,-1.2,3.1,-2]){const x=ac+Math.cos(a)*q,z=az+Math.sin(a)*q;if(livre43(x,z))return [x,z]}return [ac+d,az]}
function poe43(nome,x,z){tira43();const f=figure(4,nome,grupo43,true);f.g.position.set(x,floor9(x,z),z);f.g.rotation.y=Math.atan2(ac-x,az-z);f.pose(0,1,0,0,0);visita43v={f,nome,x,z,cena:room?'in':yard()?'q':'out'};dirty=true;return visita43v}
function tira43(){if(visita43v){discard(visita43v.f.g);visita43v=null;dirty=true}}
function conversa43(id,fim){
 const def=DIAL43[id];const rua=!!def?.rua&&cinema;if(!def||conv43||cinema&&!rua)return
 const h=h43(),c={id,def,no:'inicio',pontos:0,usou:{},nego:0,...(def.dados?.()||{})},nome=typeof def.quem==='function'?def.quem(c):def.quem
 if(!rua){D.close();closePop15?.();keys.clear();dest=[];tira43()}
 const cel=!!def.cel,antes={span,panX,panZ},ui=document.createElement('section');ui.className='conv43'+(cel?' cel':'')
 if(!cel&&!rua){const [x,z]=lado43();poe43(nome,x,z);char.rotation.y=Math.atan2(x-ac,z-az);span=innerWidth<innerHeight?9:15;const d=.34*span*Math.min(1,innerWidth/innerHeight*1.32)*innerHeight/innerWidth*(innerWidth<innerHeight?.55:1);panX=(ac+x)/2-.6*d;panZ=(az+z)/2+.8*d;dirty=true}
 document.body.classList.add('falando43');document.body.append(ui)
 ui.innerHTML='<div class=caixa43><div class=rosto43>'+pessoa43(nome)+'</div><div class=fala43><b>'+nome+'</b><small>'+(def.papel||'')+'</small><p></p></div><div class=resp43></div></div>'
 conv43=c;c.ui=ui;c.nome=nome;const p=ui.querySelector('p'),resp=ui.querySelector('.resp43');let linhas=[],li=0,tx=0,vivo=true
 function escreve(t){
 clearInterval(tx);let i=0;p.textContent='';ui.classList.add('fala');const toda=()=>{clearInterval(tx);tx=0;p.textContent=t;ui.classList.remove('fala');opcoes()}
 c.toda=toda;tx=setInterval(()=>{i+=2;p.textContent=t.slice(0,i);if(i%8===0)tone15(def.voz||320,.035,'triangle',.018);if(i>=t.length)toda()},22)
 }
 function opcoes(){
 if(li<linhas.length-1){resp.innerHTML='<button type=button class=segue43>'+icon('chevron-down')+'<span>Continuar</span></button>';resp.firstChild.onclick=e=>{e.stopPropagation();avanca()};return icons()}
 const l=(c.atual.r||[['Salve Maria!']]).filter(r=>!r[3]||r[3]());resp.innerHTML=''
 for(const r of l){const b=document.createElement('button');b.type='button';b.innerHTML='<span>'+r[0]+'</span>'+(r[4]?'<em>'+r[4]+'</em>':'');b.onclick=e=>{e.stopPropagation();sound15('tick');r[2]?.(c);r[1]?vai(r[1]):acaba()};resp.append(b)}
 }
 function avanca(){if(tx)return c.toda();if(li<linhas.length-1){li++;resp.innerHTML='';escreve(linhas[li])}}
 function vai(k){c.no=k;const n=def.nos[k];c.atual=typeof n==='function'?n(c):n;linhas=[].concat(c.atual.f);li=0;resp.innerHTML='';c.atual.faz?.(c);escreve(linhas[0])}
 function acaba(){
 if(!vivo)return;vivo=false;clearInterval(tx);ui.remove();conv43=null;document.body.classList.remove('falando43');if(!rua){span=antes.span;panX=antes.panX;panZ=antes.panZ;tira43();dirty=true}
 if(!c.adia&&!def.rua){h.fe[id]=1;h.dia=s.day}save();if(!rua)hud();def.fim?.(c);fim?.(c)
 }
 ui.onwheel=e=>{e.preventDefault();lens(Math.exp(e.deltaY*.001))};c.acaba=acaba;c.vai=vai;ui.onclick=e=>{if(!e.target.closest('.resp43'))avanca()}
 vai('inicio');return c
}
addEventListener('keydown',e=>{if(!conv43)return;const b=[...conv43.ui.querySelectorAll('.resp43 button')],n=+e.key;if(n&&b[n-1]){e.preventDefault();b[n-1].click()}else if(['Enter','Space'].includes(e.code)){e.preventDefault();b.length===1?b[0].click():conv43.ui.click()}e.stopPropagation()},true)
// Quem fala mexe a boca e as mãos.
setInterval(()=>{
 const v=visita43v;if(!v||document.hidden)return;const t=performance.now()*.001,o=v.f.opts,fala=conv43?.ui.classList.contains('fala')
 if(!conv43&&(D.open||cinema||studio||(room?'in':yard()?'q':'out')!==v.cena)){grupo43.visible=!(cinema||studio)&&(room?'in':yard()?'q':'out')===v.cena;return}
 grupo43.visible=true;o.canta=!!fala;o.maos=fala?maosFala17[['explica','peito','abre'][Math.floor(t/2.6)%3]](t):null;v.f.pose(0,1,fala?.03*Math.sin(t*3):0,0,0);if(!conv43){const a=Math.atan2(ac-v.x,az-v.z);v.f.g.rotation.y=a}dirty=true
},90)

/* ---------- Quem vem procurar o padre ---------- */
// Uma pessoa por vez. Ela espera na chácara (ou no quintal) com um sinal em cima da cabeça.
function espera43(){
 if(!s.ch.intro||cinema||studio||s.day===h43().dia&&!livre13())return null
 return EV43.find(e=>!feito43(e.id)&&e.se())||null
}
let sinal43=null
function sinais43(){
 const e=!conv43&&!D.open&&!cinema&&!studio&&!workshopActive&&!room&&!document.body.classList.contains('hudless')&&espera43(),n=e&&!DIAL43[e.id].cel?nome43(e.id):null
 if(!n){if(!conv43&&visita43v)tira43();sinal43?.remove();sinal43=null;return}
 if(visita43v?.nome!==n||visita43v.cena!==(yard()?'q':'out')){const [x,z]=yard()?[2.2,7.2]:porta43();poe43(n,x,z);sinal43?.remove();sinal43=null}
 if(!sinal43){sinal43=document.createElement('button');sinal43.type='button';sinal43.className='sinal43';sinal43.innerHTML=icon('message-circle')+'<span>'+n.split(' ').slice(0,/^(Dona|Seu|Padre|Doutor)/.test(n)?2:1).join(' ')+'</span>';sinal43.setAttribute('aria-label','Conversar com '+n);sinal43.onclick=()=>atende43(e.id);document.body.append(sinal43);icons()}
 const v=new V(visita43v.x,floor9(visita43v.x,visita43v.z)+2.25,visita43v.z).project(cam),X=(v.x+1)*innerWidth/2,Y=(1-v.y)*innerHeight/2;sinal43.hidden=X<20||X>innerWidth-20||Y<70||Y>innerHeight-90;sinal43.style.transform='translate('+X.toFixed(0)+'px,'+Y.toFixed(0)+'px) translate(-50%,-100%)'
}
function porta43(){const [x,z]=door();for(const [u,v] of [[2.2,1.4],[-2.2,1.4],[2.6,2.6],[-2.6,2.6],[1.4,3],[0,3.4]])if(livre43(x+u,z+v))return [x+u,z+v];return [x+1.6,z+1.6]}
setInterval(()=>{try{sinais43()}catch(e){}},120)
const nome43=id=>{const q=DIAL43[id].quem;return typeof q==='function'?q({}):q}
function atende43(id){
 if(!DIAL43[id].cel&&visita43v){if(room)stagePlace(false);const v=visita43v;let p=[v.x-1.1,v.z+.5];if(!livre43(...p))p=[v.x+1.1,v.z+.5];if(livre43(...p)){[ac,az]=p;char.position.set(ac,floor9(ac,az),az)}}
 conversa43(id)
}

/* ---------- Compra, parcelas e devolução ---------- */
function atrasadas43(a=story14()){return a.arrears?Math.ceil(a.arrears/semanal14()):0}
function devolve43(){
 const a=story14();Object.assign(a,{debt:0,due:null,arrears:0,paidAt:null});delete a.aviso;delete a.contrato;s.own=false;h43().devolvida=1;h43().fe.helena=0;h43().perdas=(h43().perdas||0)+1
 if(studio)leave11?.(false);stagePlace(true);save();hud()
 sheet15('v15-small','A chácara voltou para Helena','<div class=empty15>'+icon('house')+'<p>As parcelas passaram do prazo combinado. Helena ficou triste, mas precisou pegar a chácara de volta.</p></div>'+card('Nada se perdeu','A capela e o que foi construído continuam lá. A Missa volta para o quintal até o padre comprar a chácara de novo.')+btn('Continuar',()=>D.close(),'gold'))
}
// O que muda a cada manhã. Devolve um aviso quando há algo importante.
function manha43(){
 const a=story14(),h=h43()
 if(s.own&&a.debt&&!livre13()){const n=atrasadas43(a),t=contrato14().tol;if(n>t){if(a.aviso){if(s.day>=a.aviso+3){devolve43();return true}}else{a.aviso=s.day;h.fe.cobranca=0;h.dia=-9}}else delete a.aviso}
 for(const i of [1,2,3]){const l=h.lotes[i];if(!l?.debt)continue;while(l.debt&&s.day>=l.due){const n=Math.min(l.parc,l.debt);if(canPay(n)){spend(n);l.debt-=n;l.atraso=0}else l.atraso=(l.atraso||0)+1;l.due+=7
 if(!l.debt)ganha43(i);else if(l.atraso>l.tol&&!livre13()){delete h.lotes[i];h.fe['lote'+i]=0;h.volta=i;note(lots[i][4]+' voltou para o dono por falta de pagamento.');sound15('bad')}}}
 // Miguel posta por conta própria.
 const m=media14();if(m.active&&!feito43('semMiguel')){const n=1+Math.floor(daily7(4301)*3)+(rank14('voice')>1?1:0);if(s.day%2===0){m.followers+=n;m.views+=n*9;h.post={d:s.day,n,t:Math.floor(daily7(4302)*postMiguel43.length)}}}
 if(h.fe.criticas&&!h.fe.reparou&&m.active){const f=Math.max(0,1-rank14('honra')*.34);if(daily7(4303)<.16*f){const n=Math.max(1,Math.round(2*f));m.followers=Math.max(0,m.followers-n);h.boato=s.day}}
}
function ganha43(i){if(!s.land.includes(i))s.land.push(i);const l=h43().lotes[i];if(l)l.debt=0;sound15('level');note(lots[i][4]+' está quitado. Já dá para construir nele.');rebuild()}
const roll43=roll;roll=function(n){
 roll43(n);const grave=manha43();save();if(!D.open&&!grave)hud()
}
// Terrenos vizinhos: o dono aparece, conversa e combina as condições.
landMenu=function(i=0){
 if(!s.own)return offer();const h=h43()
 if(i>0&&!s.land.includes(i)){
 const [l,r,t,b,n,c]=lots[i],o=h.lotes[i],tam=(r-l)*(b-t)+' m²'
 if(livre13())return modal(n,card(tam,'Terreno liberado no modo de teste.')+btn('Incluir',()=>{s.land.push(i);done(n+' incorporado à chácara.',true)},'gold'))
 if(!o)return modal(n,card(tam,feito43('lote'+i)||!evLote43(i).se()?'O dono ainda não quis conversar sobre a venda. '+(story14().house?'Primeiro, reforme a capela.':'Ele aparece quando o apostolado crescer um pouco mais (nível '+nivelLote43[i]+').'):'O dono está esperando na chácara para conversar.')+(!feito43('lote'+i)&&evLote43(i).se()?btn('Conversar agora',()=>{D.close();stagePlace(false);conversa43('lote'+i)},'gold'):''))
 if(o.ent)return modal(n,card(tam+' • entrada de '+cash(o.ent),'Depois, '+Math.ceil(o.total/o.parc)+' parcelas semanais de '+cash(o.parc)+'. O dono tolera '+tolerancia43(o.tol)+' de atraso.')+btn(canPay(o.ent)?'Dar a entrada • '+cash(o.ent):'Faltam '+cash(o.ent-s.funds),()=>{if(!canPay(o.ent))return note('Faltam '+cash(o.ent-s.funds)+'.');spend(o.ent);o.ent=0;o.debt=o.total;o.due=s.day+7;sound15('level');save();landMenu(i)},canPay(o.ent)?'gold':'off15'))
 return modal(n,card('Restam '+cash(o.debt),'Próxima parcela em '+fmt(o.due)+' • '+cash(Math.min(o.parc,o.debt))+'. Quando estiver quitado, dá para construir.'+(o.atraso?'<br><b>'+o.atraso+(o.atraso===1?' parcela atrasada.':' parcelas atrasadas.')+'</b>':''))+'<progress max='+o.total+' value='+(o.total-o.debt)+'></progress>'+btn('Adiantar • '+cash(Math.min(o.parc,o.debt)),()=>{const n=Math.min(o.parc,o.debt);if(!canPay(n))return note('Saldo insuficiente.');spend(n);o.debt-=n;o.atraso=0;if(!o.debt)ganha43(i);save();hud();o.debt?landMenu(i):landMenu()},'gold')+(o.debt>o.parc&&canPay(o.debt)?btn('Quitar tudo • '+cash(o.debt),()=>{if(!canPay(o.debt))return;spend(o.debt);o.debt=0;ganha43(i);save();hud();landMenu()},''):''))
 }
 modal('Terrenos',card('Área atual • '+area()+' m²','Os vizinhos vendem direto para o padre, sem banco.')+lots.slice(1).map(([l,r,t,b,n],j)=>{const i=j+1,o=h.lotes[i];return s.land.includes(i)?card(n,'É da capela'):btn(n+' • '+(o?o.ent?'entrada de '+cash(o.ent):'restam '+cash(o.debt):'conversar com o dono'),()=>landMenu(i))}).join(''))
}
const nivelLote43=[0,3,8,12]
const evLote43=i=>({id:'lote'+i,se:()=>s.own&&ready()&&(!story14().house||!story14().debt&&i===1&&level()>=6)&&!s.land.includes(i)&&!h43().lotes[i]&&level()>=nivelLote43[i]&&(i===1||s.land.includes(i-1)||h43().lotes[i-1])})

/* ---------- XP, bônus das festas e custos ---------- */
const buff43=()=>{const b=s.ch.buff43;return b&&s.day<=b.ate?b:null}
let missao43xp=false
const award43=award;award=function(xp,pts,en,money=0){
 const b=buff43()&&!missao43xp?1.25:1,x=missao43xp?xp*1.5:xp?Math.max(1,xp*.6):0
 return award43(Math.round(x*b),Math.round(pts*b),en,money)
}
const recebe43=recebe41;recebe41=function(m){missao43xp=true;try{recebe43(m)}finally{missao43xp=false}}
const visitValor43=visitValue14;visitValue14=function(v,i,f){return Math.floor(visitValor43(v,i,f)*(i===0&&buff43()?1.3:1))}
const record43=recordMass;recordMass=function(h,out,n,sim){
 const f0=s.funds,ja=today('missa'),r=record43(h,out,n,sim);if(ja)return r
 s.ch.mes43=(s.ch.mes43||0)+1;s.ch.povo43=(s.ch.povo43||0)+n;const k=(buff43()?1.3:1)*(1+.04*rank14('honra')),mais=Math.round(r.donation*(k-1));if(mais){s.funds+=mais;r.donation+=mais}return r
}
const realiza43=realiza41;realiza41=function(c){const antes=c.feito;realiza43(c);if(!antes&&c.feito&&extra41[c.ev]?.[0]==='festa'){s.ch.buff43={ate:s.day+7,nome:c.ev};save()}}
// As contas crescem com os prédios, com as Missas e com o povo.
const contas43=[['Eletricidade','zap'],['Velas','flame'],['Flores','flower-2'],['Desgaste','hammer'],['Água','droplets'],['Manutenção','wrench'],['Vinho da Missa','grape'],['Hóstias','circle'],['Produtos de limpeza','sparkles']]
invoices=function(){
 if(!s.own)return [...s.bill,0,0,0,0,0]
 const fora=s.items.filter(a=>!inside(a)&&!['capela','altar'].includes(a.type)),casas=fora.filter(a=>['casa','sala','retiro','oficina','lojinha','fonte','poco'].includes(a.type)).reduce((n,a)=>n+1+Math.max(0,nivel22(a)),0),missas=s.ch.mes43||0,b=[...s.bill],ok=ready()
 b[0]+=ok?12+casas*9+s.stage*6:0
 return [...b,ok?24+casas*7+(s.items.some(a=>a.type==='horta')?8:0):0,ok?18+8*s.stage+casas*3:0,Math.round(missas*1.5),Math.round((s.ch.povo43||0)*.06),ok?12+s.stage*7+casas*3:0]
}
const fecha43=closeMonth;closeMonth=function(){fecha43();s.ch.mes43=0;s.ch.povo43=0}

/* ---------- Saudação e conversas do celular ---------- */
const postMiguel43=['a foto do altar pronto para a Missa','um trecho do sermão de domingo','as crianças do catecismo','o sino tocando de manhã','as velas acesas antes da Missa','a chácara no fim da tarde']
const salve43=t=>/salve maria/i.test(t)?t:'Salve Maria, padre! '+t.replace(/^Padre, /,'').replace(/^./,c=>c.toUpperCase())
{const f=fala20,base=chats15;chats15=function(){return base().map((c,i)=>(s.day+i)%2?{...c,talk:[salve43(c.talk[0]),c.talk[1].map((r,k)=>k===0?'Salve Maria! '+r:r),c.talk[2]]}:c)}}
{const f=falaPed41;falaPed41=function(q,r){const o=f(q,r);return Math.floor(r*37)%3?{...o,t:salve43(o.t)}:o}}
// No adro, quem chega perto do padre cumprimenta.
let oi43=null
setInterval(()=>{
 const p=!D.open&&!cinema&&!studio&&!conv43&&!room&&(passo17.quem||rodas17.flatMap(r=>r.gente).find(p=>p.aceno>.6));if(oi43&&(performance.now()>oi43.fim||!p)){oi43.e.remove();oi43=null}
 if(!p||p.state!=='visita'&&p.state!=='conversa')return
 if(!oi43&&!(p.oi43>performance.now())){p.oi43=performance.now()+30000;const e=document.createElement('i');e.className='oi43';e.textContent=p.state==='visita'?'Salve Maria, padre!':'Salve Maria!';document.body.append(e);oi43={e,p,fim:performance.now()+2600}}
 if(oi43){const v=new V(oi43.p.x,floor9(oi43.p.x,oi43.p.z)+1.95,oi43.p.z).project(cam);oi43.e.style.transform='translate('+((v.x+1)*innerWidth/2).toFixed(0)+'px,'+((1-v.y)*innerHeight/2).toFixed(0)+'px) translate(-50%,-100%)'}
},110)

/* ---------- Árvores que se abrem com a história ---------- */
const abre43={
 study:['O neto de Helena quer entender a Missa','estudo'],vigor:['A mãe do padre anda preocupada com o cansaço dele','vigor'],voice:['Miguel oferece ajuda depois da primeira Missa na casinha','miguel'],charm:['Uma família agradece as visitas','zelo'],
 mentor:['Um fiel pede para entender melhor o sermão','pregacao'],honra:['Começam a falar mal do padre na internet','criticas'],bond:['Uma mãe pede ajuda para uma alma aflita','caridade'],hands:['Os que ajudaram na reforma querem continuar','confraria'],
 care:['Seu Joaquim se oferece para cuidar da casa','cuidado'],calling:['Um acólito conta um segredo','vocacao'],team:['A confraria precisa de chefes','auxiliares']}
const solta43k=k=>livre13()||rank14(k)>0||!!s.ch.life.ramos?.[k]?.some(v=>v>0)||feito43(abre43[k][1])
/* ---------- O que ainda falta para gravar aulas ---------- */
function falta43(k){if(livre13())return '';if(k==='aula')return maior41('casa')<0?'Precisa da casa do padre, para gravar sem barulho':!unlocked(4)?'Libera no grau 4 do padre':'';return ''}
// Selo do bônus no painel e conversa com quem espera.
const alvo43=target;target=function(){
 const e=espera43();if(e&&!(required()&&clock15[massAt15().h]<=hourNow15()+1.5&&!e.ja)){const n=nome43(e.id);return [e.t||n.split(' ').slice(0,/^(Dona|Seu|Padre|Doutor)/.test(n)?2:1).join(' ')+' quer falar com o padre',e.d||(DIAL43[e.id].cel?'Mandou uma mensagem':'Está esperando na chácara'),()=>{if(DIAL43[e.id].cel)return conversa43(e.id);if(room)stagePlace(false);sinais43();atende43(e.id)},null,DIAL43[e.id].cel?'Abrir mensagem':'Conversar']}
 return alvo43()
}
const hud43=chapterHUD;chapterHUD=function(){
 hud43();const b=buff43(),m=document.querySelector('#hud .missoes41b');document.querySelector('#hud .buff43')?.remove();if(!b||!m)return
 const e=document.createElement('button');e.type='button';e.className='buff43';e.innerHTML=icon('party-popper')+'<span>'+(b.ate-s.day+1)+(b.ate===s.day?' dia':' dias')+'</span>';e.setAttribute('aria-label','Alegria da festa');e.onclick=()=>modal('Alegria da festa',card(b.nome,'Até '+fmt(b.ate)+', o padre ganha 25% a mais de zelo e de estima dos fiéis, e as esmolas e donativos rendem 30% a mais.')+btn('Continuar',()=>D.close(),'gold'));m.after(e);icons();const r=m.getBoundingClientRect();e.style.top=r.top+'px';e.style.left=r.right+8+'px'
}
