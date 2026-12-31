const taste=()=>s.design||{},woods=[0x935c38,0x60371f,0x724e32],walls=[0xedd9bc,0x9fae9a,0xaca5b6],glass=[[0x6a818d,0x96abb1,0x7b919c],[0x86413c,0xcaa455,0x385677],[0x486c63,0xb0a275,0x77465f]]
const shops={wall:['Paredes',['Cal','Ramos','Damasco'],85],floor:['Piso',['Ladrilho','Mármore','Terracota'],125],window:['Janelas por lateral',['3','4','5'],100],glass:['Vitrais',['Fosco','Rubi e ouro','Esmeralda'],150],wood:['Bancos',['Cedro','Jacarandá','Entalhado'],110],rail:['Balaústra • mesa da Comunhão',['Aberto','Madeira','Pedra'],180],cloth:['Frontal do altar',['Linho','Vinho','Marfim e ouro'],65],flowers:['Flores',['Sem flores','Lírios','Rosas'],45]}
Object.assign(defs,{pulpito:['Púlpito',1.5,1.5,230,'book-open',1],estacionamento:['Estacionamento • 4 vagas',10,5,690,'car'],fundo:['Anexo atrás do altar',5,2.3,600,'door-open',1,1],fonte:['Fonte do jardim',3,3,280,'droplets']})
function ornamental(t){
 if(t==='estacionamento'){
 B(0,.057,0,10,.1,5,0x777876,true)
 for(let x=-4.9;x<5;x+=2.45)B(x,.12,0,.1,.03,4.8,plaster)
 Carro29.parado(-3.7,.11,.05,2.5,0x55707c,0x55707c);Carro29.parado(1.2,.11,-.1,2.5,0x9a4d3f,0xf0e4cc,Math.PI)
 }else if(t==='fonte'){C(0,.3,0,2.89,.6,2.89,trim,true);C(0,.61,0,2.51,.03,2.51,0x658890);C(0,1,0,.34,1.6,.34,plaster);C(0,1.78,0,1.36,.22,1.36,trim,true);O(0,2,0,.43,.52,.43,gold)}
 else if(t==='pulpito'){
 C(0,.18,0,1.42,.35,1.42,walnut,true);C(0,.86,0,.38,1.43,.38,timber,true);C(0,1.45,0,1.21,.82,1.21,timber,true)
 for(let h of [1.1,1.82])C(0,h,0,1.28,.087,1.28,gold)
 cross(0,1.43,.61,.43,gold);B(0,1.96,.15,1,.11,.9,walnut,true,-.25)
 }else if(t==='fundo'){
 B(0,1.58,-1.03,5,3.16,.16,walls[taste().wall||0],true)
 B(0,.11,-.935,4.72,.22,.09,walnut)
 for(const j of [-1,1]){
  B(j*2.4,1.55,0,.14,3.1,2.27,trim,true)
  B(j*1.58,1.55,.98,1.79,3.1,.2,plaster,true)
  B(j*1.63,.11,1.09,1.68,.22,.09,walnut)
  B(j*.727,1.4,1,.139,2.8,.26,timber,true)
  for(const y of [.17,2.68])B(j*.727,y,1,.19,.19,.32,walnut)
  const x=j*1.44
  B(x,.56,-.60,1.32,1.12,.65,timber,true)
  put(Oficio41.friso(),x,1.15,-.60,1.4,.08,.71,walnut)
  for(const k of [-1,1]){
   almofada31(x+k*.315,.59,-.262,.618,.948,timber,walnut)
   O(x+k*.084,.64,-.202,.062,.062,.065,gold)
  }
 }
 B(0,2.94,1,1.46,.34,.193,timber,true)
 put(Oficio41.friso(),0,2.8,1,1.77,.109,.337,walnut)
 cross(0,2.981,1.109,.23,gold)
 }
}
function ornamentInterior(w,d,h){
 if(taste().wall)for(let x=-w+.5;x<w-.2;x+=.48){B(x,h/2,-d+.18,.028,h-.6,.034,taste().wall===1?0x738477:0x907990)
 for(let y=1.6;y<h-.3;y+=.89)O(x,y,-d+.22,.12,.22,.04,0xe1c28b)}
 if(taste().rail){
 for(let k of [-1,1])local12(k*(w+1)/2,0,line11()+.28,0,()=>grade31(w-1.06,k,taste()))}
 climatiza31(h)
}
function style8(){open11('nave')}
function outside8(){buildMenu11()}
let workshopActive=false
function workshop(i){
 if(workshopActive)return
 D.close();stagePlace(false,true);workshopActive=true;document.body.classList.add('working8')
 let ui=document.createElement('section');ui.className='work8';document.body.append(ui)
 let tasks=[],spots=[],step=0,drawn=false
 const project=(x,y,z)=>{let p=new V(x,y,z).project(cam);return [(p.x+1)*innerWidth/2,(1-p.y)*innerHeight/2]}
 const title=['Limpeza da casa','Pintura em cal','Consertos e organização'][i],hint=['Passe a vassoura sobre as manchas no piso.','Passe o rolo nas faixas gastas entre as janelas.','Arraste cada material até o símbolo correspondente na casa.'][i]
 ui.innerHTML='<div class="paper description8"><div class=row><h3>'+title+'</h3><button id=cancel8>×</button></div><p>'+hint+'</p><progress></progress><b></b></div><div class=materials8></div>'+botoes36()
 const names=['Tábuas','Vidro','Telhas','Linho'],ids=['hammer','gem','house','scroll']
 if(i===0)for(let x of [-3.55,0,3.55])for(let z of [-2.8,-1,.9,2.8,4.5])spots.push([x,.12,z])
 if(i===1)for(let j=0;j<4;j++)for(let y of [1.2,2.2,3.2])spots.push([4.65,y,-3.82+2.55*j])
 if(i===2)spots=[[-1.75,1,1.5],[3.2,1.72,.55],[.1,2.8,-3.9],[-4.75,1,-3.3]]
 let drag=-1,can=false
 spots.forEach((p,j)=>{let el=document.createElement('span');el.className='mark8 m'+i;el.innerHTML=i===2?icon(ids[j]):'';ui.append(el);tasks.push(el)})
 if(i===2)$('.materials8').innerHTML=[2,1,3,0].map(j=>'<button data-part="'+j+'">'+icon(ids[j])+names[j]+'</button>').join('')
 icons()
 const vista=vista36(()=>resizeWork()),mao=document.createElement('i');mao.className='mao36';mao.hidden=true;ui.append(mao)
 function resizeWork(){camera();dirty=true;tasks.forEach((el,j)=>{let [x,y]=project(...spots[j]);el.style.left=x+'px';el.style.top=y+'px';el.style.scale=vista.k()})}
 function update(){let n=tasks.length;ui.querySelector('progress').value=step/n;ui.querySelector('b').textContent=step+' / '+n+' • '+cash(discount14(costs[i]))
 if(step===n)exitWork(true)}
 function exitWork(ok){
 window.removeEventListener('resize',redonda);vista.fim();ui.remove();workshopActive=false;document.body.classList.remove('working8')
 if(!ok)return
 spend(discount14(costs[i]));award(30,4,20);s.ch.rep++;const retorno=reforma26();if(ready())s.ch.from=s.day+1
 stagePlace(false,true)
 modal(ready()?'Santa Luzia está pronta':'Etapa concluída',retorno+card(title+' • '+cash(discount14(costs[i])),'+30 de zelo • +4 de estima dos fiéis'+(livre13()?'':' • −20 de energia'))+btn(ready()?'Abrir calendário':'Próxima etapa',ready()?planner:repair,'gold')+btn('Voltar à capela',()=>D.close(),''))
 }
 function touch(e){
 if(!can)return
 tasks.forEach((el,j)=>{if(el.hidden||i===2&&j!==drag)return
 let x=parseFloat(el.style.left),y=parseFloat(el.style.top)
 if(Math.hypot(e.clientX-x,e.clientY-y)<(i===2?42:28)*(toque31?1.35:1)*vista.k()){
 el.hidden=true;step++
 if(i===2){ui.querySelector('[data-part="'+j+'"]').disabled=true;drag=-1;can=false;mao.hidden=true}
 update()
 }})
 }
 ui.onpointerdown=e=>{if(e.target.closest('#cancel8,.lupa36'))return;let b=e.target.closest('[data-part]');if(b?.disabled)return;ui.setPointerCapture(e.pointerId)
 // O segundo dedo larga a peça e passa a mover a vista.
 if(vista.desce(e)){can=false;drag=-1;mao.hidden=true;return}
 if(i===2&&!b)return vista.leva(true);drag=b?+b.dataset.part:-1;can=true;if(b){mao.innerHTML=b.querySelector('svg').outerHTML;mao.hidden=false}touch(e);segue(e)}
 const segue=e=>{mao.style.left=e.clientX+'px';mao.style.top=e.clientY+'px'}
 ui.onpointermove=e=>{if(vista.move(e))return;touch(e);segue(e)};ui.onpointerup=ui.onpointercancel=e=>{vista.sobe(e);can=false;drag=-1;mao.hidden=true};ui.onwheel=vista.roda;vista.liga(ui);const redonda=()=>vista.inteira();$('#cancel8').onclick=()=>exitWork(false)
 window.addEventListener('resize',redonda);update();resizeWork()
}

