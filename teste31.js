/* Beta 31 - modo de teste. Endereço: ?teste=tudo
   Tudo liberado, sem gastar nada, com uma partida própria que não mexe na campanha. */
const erros31=[];let antes31=null,aba31='cena'
if(livreTeste31){
 addEventListener('error',e=>erros31.push((e.message||'erro')+' @ '+(e.filename||'').split('/').pop()+':'+e.lineno))
 addEventListener('unhandledrejection',e=>erros31.push('promessa: '+(e.reason?.message||e.reason)))
}
const preso31=()=>cinema||workshopActive
function livra31(faz){
 if(preso31())return note('Termine ou pule a cena que está aberta.')
 D.close();if(typeof closePop15==='function')closePop15();if(studio){leave11()}faz()
}
// Guarda a partida antes de trocar o cenário, para poder voltar.
function troca31(faz,nome){livra31(()=>{
 antes31=JSON.stringify(s);s.obras=[];delete s.ch.faxina;s.ch.limpa=null
 faz();s.obras=[];s.free=true;s.ch.intro=true;s.ch.energy=100;muros31cache=null;setup8();s.ch.crew=acolytes15.slice(0,rite().servers)
 if(s.flock<36)voltar26(36-s.flock);stagePlace(!s.own,s.own&&cenaDentro31);if(s.own&&!room){span=46;camera()};crowdReset16?.();rebuild();hud();save();note(nome)
})}
let cenaDentro31=false
const base31=()=>[{type:'capela',x:0,z:-2,id:0,r:0},{type:'altar',x:0,z:-4.8,id:1,r:0},...[[-1.75,0],[1.75,0],[-1.75,2],[1.75,2]].map(([x,z],i)=>({type:'banco',x,z,id:i+2,r:0}))]
function casa31(rep){Object.assign(s,{own:true,story:2,masses:4,day:8,done:['missa'],stage:0,altar:0,design:{},items:base31(),serial:10,land:[1,2,3]});delete s.blocks;Object.assign(s.ch,{rep,finished:false,from:0});Object.assign(story14(),{house:true,invited:true,offer:true,paidAt:0,debt:0,arrears:0,due:null})}
function capela31(n){casa31(3);s.ch.finished=true;s.stage=n;s.altar=Math.min(2,n);story14().house=false
 s.design=[{},{width:1,lengthN:1,wall:1,floor:1,glass:1,screen:1,mensa:1,lights:1},{width:2,lengthN:2,bay:1,wall:1,floor:1,glass:2,pattern:1,screen:2,mensa:2,lights:2,rail:1,tower:1,bell:1,portal:1},{width:3,lengthN:3,bay:1,wall:1,floor:1,glass:3,pattern:5,window:1,screen:3,mensa:3,lights:2,rail:2,toalha:2,sacras:2,viasacra:1,clima:1,tower:2,bell:1,clock:1,portal:2,loft:1}][n]
 const a=altar11(),[W,L]=half();a.x=0;a.z=-L+2.1;for(let z=-L+1;issue11(a)&&z<-L+5;z+=.1)a.z=z
 s.items=s.items.filter(a=>!a.type.startsWith('banco'));for(let i=0;i<2+n*2;i++)for(const j of [-1,1])s.items.push({type:n>1?'banco2':'banco',x:j*(n>1?2.7:1.75),z:a.z+4.9+i*1.7,r:0,id:s.serial++})
}
function blocos31(){capela31(3);s.blocks=[['altar',-5,-9,10,2],['pres',-5,-7,10,3.5],['nave',-5,-3.5,10,12.5],['ala',-9,-7,4,16],['ala',5,-7,4,16],['sac',-9,-12,18,3],['torre',-5,6,3,3],['torre',2,6,3,3]].map(([k,x,z,w,d],i)=>({id:i+1,k,x,z,w,d}));const a=altar11();a.x=0;a.z=-7.4;church().x=church().z=0;s.items=s.items.filter(a=>!a.type.startsWith('banco'));for(const z of [0,1.8,3.6])for(const x of [-2.6,2.6])s.items.push({type:'banco2',x,z,r:0,id:s.serial++})}
const cenas31=[
 ['Quintal dos pais',()=>{s.own=false;s.story=0;s.masses=0;s.day=0;s.done=[];delete s.blocks;s.stage=0;s.design={};s.altar=0;s.items=base31();Object.assign(s.ch,{rep:0,finished:false});Object.assign(story14(),{house:false,offer:false,debt:0})}],
 ['Casinha abandonada',()=>casa31(0)],['Casinha com telhado novo',()=>casa31(1)],['Casinha limpa, sem pintura',()=>casa31(2)],
 ['Capela rural',()=>capela31(0)],['Capela restaurada',()=>capela31(1)],['Capela ampliada',()=>capela31(2)],['Igreja da chácara',()=>capela31(3)],
 ['Igreja em blocos',blocos31],['Igreja completa',()=>{capela31(3);demo11();if(studio)leave11(true)}],['Chácara construída',()=>{capela31(0);showcase12();if(studio)leave11(true)}]
]
// Coloca um exemplar de cada objeto onde ele couber.
function expoe31(dentro){troca31(()=>{
 if(!s.own||!s.ch.finished||dentro&&!s.blocks&&s.stage<3)blocos31();if(!dentro)s.land=[1,2,3];cenaDentro31=dentro
 room=dentro;const tem=new Set(s.items.map(a=>a.type));let n=0,fora=[]
 for(const t of Object.keys(defs).sort((a,b)=>!!parede31[b]-!!parede31[a])){
 if(['capela','altar','via31'].includes(t)||!!defs[t][5]!==dentro||tem.has(t))continue
 const a={type:t,x:0,z:0,r:0,id:s.serial++,lv:evolution11[t]?2:0};s.items.push(a);let ok=false
 try{ok=search11(a,dentro?2:26,dentro?1:0,dentro?.5:1,dentro?9:34)}catch(e){}
 if(ok)n++;else{s.items.pop();fora.push(defs[t][0].split(' •')[0])}
 }
 setTimeout(()=>note(n+' objetos colocados.'+(fora.length?' Sem espaço: '+fora.slice(0,4).join(', ')+(fora.length>4?' e mais '+(fora.length-4):'')+'.':'')),400)
 },dentro?'Móveis de amostra':'Edifícios e jardim de amostra')}
const nivel31=n=>troca31(()=>{for(const a of s.items)if(evolution11[a.type])a.lv=n;cenaDentro31=false},'Edifícios no nível '+(n+1))
function missa31(f){livra31(()=>{
 s.form=f;s.done=s.done.filter(k=>!['missa','conf'].includes(k));s.ch.coro={ensaios:7,dia:0};setup8();s.ch.crew=acolytes15.slice(0,rite().servers);stagePlace(!s.own,!!s.own);startMass()
})}
const salta31=k=>livra31(()=>{if(!s.own){cenas31[7][1]();setup8();stagePlace(false)}s.done=s.done.filter(d=>['missa'].includes(d));saltos10()[k]()})
const festa31=n=>livra31(()=>encena23({...CENAS23[n],titulo:n},()=>note('Fim: '+n)))
const obra31=i=>{troca31(()=>casa31([1,2,0][i]),'Casinha');setTimeout(()=>i<2?mutirao20(i):telhado43(),120)}
const rota31=()=>acha41('semana')[2]()
const carro31=()=>visitaT41(2)()
function dias31(){
 const l=[];for(let i=0;i<53;i++)l.push([i*7,'Domingo, '+fmt(i*7)]);for(let d=0;d<365;d++)if(feast(d))l.push([d,feast(d)+', '+fmt(d)])
 const mes=d=>date(d).getMonth();return '<label class=dia31>Data<select>'+[[s.day,'Hoje: '+fmt(s.day)],...l.sort((a,b)=>a[0]-b[0])].map(([d,t])=>'<option value='+d+'>'+t+'</option>').join('')+'</select></label>'
}
function relata31(){
 const t=studio,sel=t&&selected11(),cont={};for(const a of s.items)cont[a.type]=(cont[a.type]||0)+1
 return ['TERRA DE FÉ, relato do modo de teste','Versão: Beta 46','Onde: '+(yard()?'quintal':room?'dentro da igreja':'terreno')+(t?', editor ('+t.view+', '+t.tab+')':'')+(cinema?', em cena':''),'Janela aberta: '+(D.open&&D.dataset.sheet!=='teste31'?D.querySelector('h2')?.textContent:'nenhuma'),'Data: '+fmt(s.day)+', forma da Missa '+s.form,
 'Tela: '+innerWidth+'×'+innerHeight+', câmera '+[panX,panZ,span].map(v=>v.toFixed(1)).join('/'),sel?'Peça escolhida: '+sel.type+' em '+[sel.x,sel.z,sel.r].join('/'):'','Igreja: '+(s.blocks?'blocos '+JSON.stringify(s.blocks.map(b=>[b.k,b.x,b.z,b.w,b.d])):'modelo '+s.stage)+' '+JSON.stringify(s.design),'Peças: '+Object.entries(cont).map(([k,v])=>k+' '+v).join(', '),'Erros do navegador: '+(erros31.length?[...new Set(erros31)].slice(-6).join(' | '):'nenhum')].filter(Boolean).join('\n')
}
function foto31(){gl.render(scene,cam);const a=document.createElement('a');a.download='terra-de-fe-problema.jpg';a.href=gl.domElement.toDataURL('image/jpeg',.9);a.click()}
function telaRelato31(){
 const txt=relata31();sheet15('v15-teste','Relatar um problema','<label class=rel31>O que está errado?<textarea rows=3 placeholder="Ex.: a pia de água benta ficou dentro da parede"></textarea></label><pre class=rel31>'+txt.replace(/</g,'&lt;')+'</pre><div class=duo31>'+btn(icon('copy')+'Copiar relato',()=>{
 const t='Problema: '+(D.querySelector('textarea').value.trim()||'(sem descrição)')+'\n\n'+txt,ok=()=>note('Relato copiado. Cole na conversa com o Claude.')
 const velho=()=>{const e=document.createElement('textarea');e.value=t;D.append(e);e.select();document.execCommand('copy');e.remove();ok()}
 navigator.clipboard?navigator.clipboard.writeText(t).then(ok,velho):velho()},'gold')+btn(icon('camera')+'Baixar foto da cena',foto31,'')+'</div>'+btn('Voltar ao painel',painel31,''))
 D.dataset.sheet='teste31'
}
const abas31={
 cena:['house','Cenários',()=>grade31t('Evolução da igreja',cenas31.map(([n,f])=>[n,()=>{cenaDentro31=false;troca31(f,n)}]))+grade31t('Objetos',[['Um de cada móvel, dentro',()=>expoe31(true)],['Um de cada edifício, fora',()=>expoe31(false)],['Edifícios no nível 1',()=>nivel31(0)],['Edifícios no nível 2',()=>nivel31(1)],['Edifícios no nível 3',()=>nivel31(2)]])+(antes31?btn(icon('undo-2')+'Voltar ao cenário anterior',()=>livra31(()=>{const v=antes31;antes31=JSON.stringify(s);s=JSON.parse(v);muros31cache=null;setup8();stagePlace(!s.own,false);note('Cenário anterior de volta.')}),''):'')],
 monta:['hammer','Construir',()=>grade31t('Igreja',[['Gerar uma igreja',()=>livra31(()=>{if(!s.own)cenas31[7][1]();setup8();gerador33()})],['Planta e blocos',()=>salta31('estilo')],['Estrutura e móveis',()=>salta31('mobilia')],['Altar e imagens',()=>salta31('retabulo')],['Pinturas do altar portátil',()=>livra31(()=>Galeria26.abre())],['Molduras',()=>salta31('quadros')]])+grade31t('Terreno',[['Edifícios e jardim',()=>salta31('paisagem')],['Estradas',()=>salta31('ruas')],['Obras em andamento',()=>salta31('obras')]])+grade31t('Pessoas',[['Aparência do padre',()=>livra31(()=>Elenco.armario())],['Casulas',()=>livra31(()=>Elenco.armario(s.form,null,'casula'))],['Gerar fiéis',()=>livra31(()=>Elenco.elenco())]])],
 jogos:['gamepad-2','Minigames',()=>grade31t('Santa Missa',[['Missa rezada',()=>missa31(0)],['Missa cantada',()=>missa31(1)],['Missa solene',()=>missa31(2)],['Com a preparação toda',()=>salta31('inteira')],['Paramentos',()=>salta31('roupa')],['Confissões',()=>salta31('fila')],['Ensaio do coro',()=>salta31('coro')]])+grade31t('Fora da igreja',[['Agenda das visitas',rota31],['Rota de carro',carro31],['Obras de caridade',()=>salta31('mensagens')]])+grade31t('Trabalho',[['Arrumar a casinha',()=>obra31(0)],['Pintar a casinha',()=>obra31(1)],['Consertar o telhado',()=>obra31(2)],['Limpeza de sábado',()=>salta31('faxina')],['Ateliê e lojinha',()=>salta31('lojinhas')],['Feira do livro',()=>livra31(feira25)]])],
 festas:['party-popper','Eventos',()=>grade31t('Festas e retiros',Object.keys(CENAS23).map(n=>[n,()=>festa31(n)]))+grade31t('Santíssimo',[['Expor o Santíssimo',()=>livra31(()=>{if(!room)stagePlace(false,true);expoe27()})],['Bênção e reposição',()=>livra31(()=>repoe27())],['Água, bichos e jardim',()=>salta31('bichos')]])],
 mundo:['sliders-horizontal','Mundo',()=>dias31()+grade31t('Fiéis no apostolado',[20,60,120].map(n=>[n+' fiéis',()=>livra31(()=>{s.flock=n;if(s.ch.volta26)while(s.ch.volta26.ativos.length<Math.min(n,100)&&voltar26(5));crowdReset16();hud();save();note(n+' fiéis no apostolado.')})]))+grade31t('Lugar',[['Entrar na igreja',()=>livra31(()=>stagePlace(false,true))],['Sair para o terreno',()=>livra31(()=>stagePlace(false,false))],['Avançar o dia',()=>livra31(()=>nextDay())]])+btn(icon('trash-2')+'Recomeçar o teste do zero',()=>{localStorage.removeItem(key);save=()=>{};location.reload()},'')+btn('Voltar à campanha',()=>location.replace(location.pathname),'')]
}
const grade31t=(t,l)=>'<h3>'+t+'</h3><div class=itens31>'+l.map(([n,f])=>btn(n,f,'')).join('')+'</div>'
function painel31(){
 if(preso31())return note('Termine ou pule a cena que está aberta.')
 sheet15('v15-teste','Modo de teste','<div class=abas31>'+Object.entries(abas31).map(([k,[i,n]])=>btn(icon(i)+n,()=>{aba31=k;painel31()},k===aba31?'on':'')).join('')+'</div>'+abas31[aba31][2]()+'<hr>'+btn(icon('message-square-warning')+'Relatar um problema',telaRelato31,'gold'))
 D.dataset.sheet='teste31';const sel=D.querySelector('.dia31 select');if(sel)sel.onchange=()=>livra31(()=>{s.day=+sel.value;s.done=[];s.ch.plan=null;setup8();rebuild();hud();save();note(fmt(s.day)+(eventAt(s.day)?', '+eventAt(s.day):''))})
}
function comecaTeste31(){
 const nova=!localStorage.getItem(key);s.free=true;s.ch.intro=true
 const b=document.createElement('button');b.id='teste31';b.innerHTML=icon('flask-conical')+'<span>Teste</span>';b.onclick=()=>D.open&&D.dataset.sheet==='teste31'?D.close():painel31();document.body.append(b);icons()
 document.getElementById('launch10')?.remove()
 document.addEventListener('keydown',e=>{if(e.key==='F2'){e.preventDefault();e.stopImmediatePropagation();D.open&&D.dataset.sheet==='teste31'?D.close():painel31()}},true)
 if(nova){blocos31();setup8();s.ch.crew=acolytes15.slice(0,rite().servers);voltar26(60);s.done=['missa'];stagePlace(false)}
 save();hud();painel31()
}
