// Zoom escolhido pelo jogador, Missa mais calma, "Apenas assistir" e o ateliê de Teresa.

/* ---------- Zoom ---------- */
// Cada tipo de lugar guarda o seu zoom. 1 é a vista de início do jogo; "Ver tudo" volta para ela.
const lentes43=(()=>{try{return JSON.parse(localStorage.getItem('terra-lentes'))||{}}catch{return {}}})()
let grava43z=0
function lente43(k){return {get k(){return lentes43[k]||1},set k(v){lentes43[k]=Math.abs(v-1)<.03?1:+v.toFixed(3);clearTimeout(grava43z);grava43z=setTimeout(()=>{try{localStorage.setItem('terra-lentes',JSON.stringify(lentes43))}catch{}},400)}}}
const lugar43=()=>yard()?'quintal':room?'dentro':'fora'
const base43z=()=>yard()?30:room?Math.max(...half())*5.5:60+s.stage*7
const limite43=()=>{const b=base43z();return room||yard()?[5,b*1.9]:[8,Math.max(150,b*1.9)]}
// Nas cenas com câmera própria, o zoom de antes volta quando outra cena começa.
let cena43=false
setInterval(()=>{
 const on=cinema&&!studio&&!document.querySelector('.vis39');if(on===cena43)return;cena43=on
 if(on&&cam.zoom===1){const k=lente43('cena').k;if(k!==1){cam.zoom=k;desvio36.x=desvio36.y=0;aplica36()}}
},200)

/* ---------- Missa ---------- */
// Um passo mais lento para o padre, os acólitos e os fiéis.
const CALMA43=.76
const media43=()=>{const m=s.ch.media43;return m?clamp(m/100,.35,.96):.66}
function assiste43(){
 const en=livre13()?0:rite().energy+(solemn()?6:0);if(!livre13()&&s.ch.energy<en)return note('Falta energia. Escolha uma forma mais simples ou resuma a Missa.')
 const n=rite().servers;s.ch.crew=[...new Set([...s.ch.crew,...s.ch.people.map((p,i)=>i).filter(i=>s.ch.people[i].server)])].filter(i=>s.ch.people[i].server).slice(0,n)
 if(s.ch.crew.length<n)return note('Faltam acólitos para esta Missa.')
 assiste43.on=true;massHour15=clock15[massAt15().h];if(ready())stagePlace(false,true);else stagePlace(true)
 vestScore=Math.round(24*media43());prep17=media43();startMass()
 const b=document.createElement('p');b.className='assiste43';b.innerHTML=icon('eye')+'<span>Só assistindo</span>';document.body.append(b);icons();assiste43.selo=b
}
assiste43.on=false
assiste43.media=()=>clamp(media43()+(Math.random()-.5)*.24,.2,.98)
assiste43.fim=()=>{assiste43.on=false;assiste43.selo?.remove();assiste43.selo=null}
// A média só muda quando o jogador celebra.
assiste43.guarda=()=>{if(assiste43.on)return assiste43.fim();const m=s.ch.media43;s.ch.media43=Math.round(m==null?prayer:m*.7+prayer*.3)}
const frases43=['O Catecismo ensina: fomos criados para conhecer, amar e servir a Deus.','Quem reza se salva. Rezem o terço em casa, em família.','A Missa é o mesmo Sacrifício do Calvário, sem derramamento de sangue.','Na graça de Deus, o trabalho de cada dia vira oração.','Quem ajoelha diante de Deus fica de pé diante do mundo.']
function sermao43(film,next){
 const n=(s.day+s.masses)%frases43.length;film.innerHTML='<div class="sermon15 so43"><div class=verse15><small>Sermão</small><b></b></div></div>';const b=film.querySelector('b');let i=0
 const passa=()=>{if(!film.contains(b))return;if(i===2)return next(Math.round(5*assiste43.media()));b.textContent=frases43[(n+i)%frases43.length];b.style.animation='none';void b.offsetWidth;b.style.animation='';i++;setTimeout(passa,4200)};passa()
}

/* ---------- Teresa e o ateliê ---------- */
const teresa43=()=>h43().teresa
const melhor43={estufa:['Estufa de secagem','A imagem fica pronta 18% mais rápido.',220,'flame'],vitrine:['Expositor iluminado','Cada imagem vale 12% mais.',340,'gem'],catalogo:['Catálogo impresso','As encomendas dos fiéis chegam mais vezes.',160,'book-open']}
function melhora43(){
 if(nivelDe25('oficina')<0)return '';const a=at25(),m=a.mel??={}
 return '<section class=box15><h3>Melhorias do ateliê</h3><div class=vids25>'+Object.entries(melhor43).map(([k,[n,d,c,ic]])=>'<div class="shop15'+(m[k]?' own':'')+'">'+icon(ic)+'<span><b>'+n+'</b><small>'+d+'</small></span>'+(m[k]?icon('check'):btn(cash(c),()=>{if(!canPay(c))return note('Faltam '+cash(c-s.funds)+'.');spend(c);m[k]=1;sound15('level');save();rebuild();redesenha25()},'gold'))+'</div>').join('')+'</div></section>'
}
// As melhorias aparecem do lado de fora do ateliê.
function enfeites43(l){
 const m=at25().mel;if(!m)return
 if(m.estufa){B(2.35,.55,-.1,.8,.9,.7,0x8a4a36,true);for(let i=0;i<4;i++)B(2.35,.22+i*.22,.27,.8,.03,.03,0x6f3a2b);B(2.35,.5,.27,.42,.4,.05,0x2f2722,true);O(2.35,.42,.3,.26,.18,.05,0xf08a35);C(2.6,1.7,-.25,.16,1.5,.16,0x5b5550);cone(2.6,2.52,-.25,.3,.2,.3,0x4a4541)}
 if(m.vitrine){B(.35,.5,2.1,1.5,.9,.5,0x7a4e2e,true);B(.35,.98,2.1,1.6,.07,.6,0xe2b654);['maria','jose','antonio'].forEach((k,n)=>estatua25(k,-.1+n*.45,1.01,2.1,.5));for(const j of [-1,1]){B(.35+j*.78,1.35,1.95,.05,.75,.05,0x5b3a26);O(.35+j*.78,1.76,1.95,.14,.16,.14,0xffe2a0)}}
 if(m.catalogo){for(const j of [-.3,.3])beam(-2.65+j,0,2.05,-2.65+j*.7,1.35,1.95,.05,0x7a4e2e);B(-2.65,.95,2.04,.72,.85,.05,0xfaf3e2,true,0,0);B(-2.65,1.24,2.08,.5,.08,.02,0x7a2f38);for(let i=0;i<4;i++)B(-2.65,1.05-i*.14,2.08,.5,.04,.02,0xb9a888)}
}

/* ---------- Recados na rede ---------- */
function avisos43(){
 const h=h43(),m=media14();if(!m.active)return '';let r=''
 if(h.post&&s.day-h.post.d<3)r+='<div class=aviso43>'+avatar15('Miguel Rocha','mini')+'<p><b>Miguel</b> publicou '+postMiguel43[h.post.t]+'.<small>+'+h.post.n+(h.post.n===1?' seguidor':' seguidores')+'</small></p></div>'
 if(h.boato!=null&&s.day-h.boato<3)r+='<div class="aviso43 mau">'+icon('message-circle')+'<p>Espalharam uma maldade sobre a capela.<small>As graças de Boa honra protegem o nome do padre.</small></p>'+btn('Ver',()=>progress15(0,'honra'),'')+'</div>'
 return r
}
