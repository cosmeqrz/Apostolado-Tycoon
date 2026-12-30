;(function(E){
const {db}=E
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function armario(forma=s.form||0,voltar=null,tab='rosto'){
 const a=structuredClone(E.estado()),p=a.padre
 let ang=0,zoom=tab==='rosto',aba=tab,form=forma,modelo=a.modelos[form],vista=0
 function debito(){return a.compras.filter(id=>!E.estado().compras.includes(id)).reduce((n,id)=>n+db.casula[id].preco,0)}
 function field(key,title,n){
 return '<label>'+title+'<select data-field="'+key+'">'+db[key].slice(0,n).map((l,i)=>'<option value="'+i+'" '+(p[key]===i?'selected':'')+'>'+(key==='olhos'?['Castanhos','Verdes','Azuis','Escuros','Mel'][i]:l)+'</option>').join('')+'</select></label>'
 }
 function palette(key,title){
 return '<div class=el-palette><b>'+title+'</b>'+db[key].map((cl,i)=>'<button data-field="'+key+'" data-val="'+i+'" class="'+(p[key]===i?'el-on':'')+'" aria-label="'+title+' '+(i+1)+'" style="--t:'+cl+'"></button>').join('')+'</div>'
 }
 function draw(){
 const o=E.roupa(form,a)
 E.render($('#el-modelo'),p,{...o,modelo,role:'padre',display:true,portrait:zoom,angle:ang,fase:aba==='rosto'?0:6})
 }
 function show(){
 const own=a.compras.includes(modelo),m=db.casula[modelo],ok=livre13()||level()>=m.nivel,o=E.roupa(form,a)
 let title=aba==='rosto'?'Padre Antônio':m.nome
 let h='<div class=el-tabs>'+[['rosto','Aparência'],['casula','Casulas'],['cor','Cor litúrgica']].map(([k,n])=>btn(n,()=>{aba=k;zoom=k==='rosto';modelo=a.modelos[form];show()},k===aba?'el-on':'')).join('')+'</div>'
 if(aba==='rosto')h+='<div class=el-fields>'+field('rosto','Rosto')+field('porte','Porte')+field('cabelo','Cabelo',8)+field('barba','Barba')+field('oculos','Óculos')+field('olhos','Olhos')+'</div>'+palette('pele','Pele')+palette('fios','Cabelo e barba')
 else if(aba==='casula'){
 h+='<div class="el-tabs el-missas">'+db.formas.map((n,i)=>btn(n,()=>{form=i;modelo=a.modelos[i];show()},form===i?'el-on':'')).join('')+'</div><div data-keep="lista" class="el-lista">'+db.casula.map((m,i)=>{
 let comprado=a.compras.includes(i),text=a.modelos[form]===i?'Equipada':comprado?'No armário':livre13()?'Livre':level()<m.nivel?'Nível '+m.nivel:cash(m.preco)
 return btn('<canvas width="110" height="135" data-modelo="'+i+'"></canvas><b>'+m.nome+'</b><small>'+text+'</small>',()=>{modelo=i;show()},i===modelo?'el-on':'')
 }).join('')+'</div><div class=el-equip><span>'+m.descricao+'</span>'+(a.modelos[form]===modelo?'<b>Em uso</b>':!ok?'<b>Nível '+m.nivel+'</b>':btn(own||livre13()?'Equipar':'Adicionar • '+cash(m.preco),()=>{
 if(!own)a.compras.push(modelo)
 a.modelos[form]=modelo
 a.compras=a.compras.filter(id=>E.estado().compras.includes(id)||a.modelos.includes(id))
 show()
 },'gold'))+'</div>'
 }else h+='<p>A escolha vale para as três formas de Missa.</p>'+btn('Automática hoje • '+db.cor[E.corDoDia(date())].nome,()=>{a.cor=-1;show()},a.cor<0?'el-on':'')+'<div class=el-cores>'+db.cor.map((c,i)=>btn('<span style="background:'+c.tecido+'"></span><b>'+c.nome+'</b><small>'+c.uso+'</small>',()=>{a.cor=i;show()},a.cor===i?'el-on':'')).join('')+'</div>'
 const total=debito(),can=canPay(total)||total===0
 sheet15('v15-el','Guarda-roupa do padre','<div class=el-atelier><section class=el-palco><small>'+title+'</small><canvas id=el-modelo width=640 height=1075></canvas><div>'+btn(icon('rotate-ccw'),()=>{ang-=Math.PI/4;draw()},'')+btn(icon(zoom?'zoom-out':'zoom-in'),()=>{zoom=!zoom;draw()},'')+btn(icon('rotate-cw'),()=>{ang+=Math.PI/4;draw()},'')+'</div></section><section class=el-controls>'+h+'</section></div><div class=el-footer><span>'+(livre13()?'Teste livre':can?'Nível '+level()+' • '+cash(s.funds):'Faltam '+cash(total-s.funds))+'</span>'+btn('Cancelar',()=>voltar?voltar():D.close(),'')+btn((voltar?'Salvar e vestir':'Salvar')+(total&&!livre13()?' • '+cash(total):''),()=>{
 if(total&&!canPay(total))return
 spend(total);s.ch.elenco=a;save();D.close();rebuild();hud();if(voltar)voltar()
 },'gold')+'</div>')
 if(!can||aba==='casula'&&modelo!==a.modelos[form])D.querySelector('.el-footer .gold').disabled=true
 D.querySelectorAll('[data-field]').forEach(el=>{
 let key=el.dataset.field
 if(el.tagName==='SELECT')el.onchange=()=>{p[key]=+el.value;draw()}
 else el.onclick=()=>{p[key]=+el.dataset.val;show()}
 })
 D.querySelectorAll('[data-modelo]').forEach(c=>E.amostra(c,5,{...o,modelo:+c.dataset.modelo}))
 draw()
 }
 show()
}
function elenco(id=0){
 let angle=0,pose=0,p={...E.fiel(id)},seed=E.estado().variacao[id]||0
 function show(){
 let name=s.ch.people[id].name,v=E.veu(p)
 const lace=p.mulher?'<div class=el-tabs>'+btn(v.preto?'Véu preto':'Véu branco',()=>{p.cabeca=v.preto?1:2;show()},'')+btn(db.rendas[v.tipo],()=>{p.renda=(v.tipo+1)%4;show()},'')+btn('Vestir véu',()=>{pose=3;angle=0;show()},'')+'</div>':''
 sheet15('v15-el','Fiéis do apostolado','<div class=el-atelier><section class=el-palco><small>'+esc(name)+'</small><canvas id=el-modelo width=540 height=910></canvas><div>'+btn('Girar',()=>{angle+=Math.PI/4;show()},'')+btn(['Caminhar','Ajoelhar','Em pé','Em pé'][pose],()=>{pose=pose===3?0:(pose+1)%3;show()},'')+'</div></section><section class=el-controls><div class=el-tabs>'+btn('‹ Anterior',()=>elenco((id+99)%100),'')+'<b>'+(id+1)+' / 100</b>'+btn('Próximo ›',()=>elenco((id+1)%100),'')+'</div><div class=el-dados>'+[['Rosto','rosto'],['Cabelo','cabelo'],['Vestuário','traje'],['Acessório','acessorio'],...(p.mulher?[]:[['Cabeça','cabeca']])].map(([label,k])=>'<span>'+label+'<b>'+db[k][p[k]]+'</b></span>').join('')+'</div>'+lace+btn(icon('shuffle')+' Gerar outra aparência',()=>{const old=E.estado().variacao[id];E.estado().variacao[id]=++seed;p={...E.fiel(id)};E.estado().variacao[id]=old;show()},'')+btn('Aplicar a '+esc(name),()=>{E.estado().variacao[id]=seed;if(p.mulher)(E.estado().veus??={})[id]={cabeca:v.preto?2:1,renda:v.tipo};save();E.recriar?.();done('Aparência aplicada.',true)},'gold')+'</section></div>')
 let canvas=$('#el-modelo'),start=performance.now()
 function frame(t){
 if(!D.open||!canvas.isConnected)return
 E.render(canvas,p,{angle,covered:p.mulher,veiling:pose===3?Math.min(1,((t-start)%4700)/3350):null,walk:pose===1?1:0,phase:t*.006,time:t*.001,kn:pose===2?1:0,pray:pose===2})
 requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
 }
 show()
}
function sacristia(){
 if(s.ch.crew.length!==rite().servers)return crew15()
 const p=E.estado().padre,o=E.roupa(),m=db.casula[o.modelo],variante=s.form||0,limit=[45,38,32][variante],names=db.pecas
 let step=0,points=0,errors=0,began=0,drag=null,skip=false
 let order=[4,1,3,0,5,2].sort((a,b)=>daily7(2800+a+7*s.masses)-daily7(2800+b+7*s.masses))
 let hint=['Ajuste o amito sobre os ombros.','Vista a alva por cima da batina.','Amarre o cíngulo à cintura.','Coloque o manípulo no braço esquerdo do padre.','Cruze a estola sobre o peito.','Vista a casula sobre os paramentos.']
 let target=[[0,104],[-15,300],[8,190],[56,196],[0,140],[0,205]]
 vestScore=0
 sheet15('v15-el','Na sacristia','<div class=el-atelier><section class="el-palco el-vest"><small>'+db.formas[s.form||0]+' • '+db.cor[o.cor].nome+'</small><div class=el-manequim><canvas id=el-modelo width=640 height=1075></canvas><i id=el-alvo></i></div></section><section class=el-controls><div class=el-tabs><strong>'+m.nome+'</strong>'+btn(icon('shirt')+' Trocar',()=>armario(s.form,sacristia,'casula'),'')+'</div><div class=el-guia><b></b><p></p></div><div class=el-pecas>'+order.map(i=>'<button data-peca="'+i+'"><canvas width="195" height="212"></canvas>'+names[i]+'</button>').join('')+'</div><progress max=6 value=0></progress><div class=el-placar><span></span><b></b></div></section></div><div class=el-footer><span>Arraste até a marca ou selecione a peça e toque no alvo.</span><div id=el-prosseguir></div></div>')
 const canvas=$('#el-modelo'),alvo=$('#el-alvo'),clock=$('.el-placar b'),pecas=[...D.querySelectorAll('[data-peca]')]
 let picked=-1
 function render(){
 E.render(canvas,p,{...o,role:'padre',fase:step,display:true})
 alvo.hidden=step===6
 if(step<6){
 const [x,y]=target[step];alvo.style.left=(50+x*100/268)+'%';alvo.style.top=(100*(y+32)/450)+'%'
 }
 $('.el-guia b').textContent=step===6?'Paramentação completa':(step+1)+' / 6  ·  '+names[step]
 $('.el-guia p').textContent=step===6?'O padre está pronto para a procissão.':hint[step]
 $('.el-placar span').textContent='Precisão '+points+'/6 • Erros '+errors
 $('.el-controls progress').value=step
 for(let el of pecas){
 let i=+el.dataset.peca;el.disabled=i<step;el.className=picked===i?'el-on':(!s.masses||errors>0)&&step===i?'el-dica':''
 }
 if(step===6){
 let seconds=(performance.now()-began)/1000
 vestScore=skip?0:Math.max(1,6+points*(variante===2?3:2)+(seconds<=limit?6:0)-errors*2)
 clock.textContent='+'+vestScore+' XP'
 $('#el-prosseguir').innerHTML=btn('Iniciar a procissão',startMass,'gold')
 }else if(!began)clock.textContent=limit+' s de bônus'
 }
 function begin(){
 if(began)return
 began=performance.now()
 let timer=setInterval(()=>{if(step===6||!clock.isConnected||!D.open)return clearInterval(timer);clock.textContent=Math.max(0,Math.ceil(limit-(performance.now()-began)/1000))+' s de bônus'},200)
 }
 function apply(i,x,y,key=false){
 if(i<0||step===6)return
 let r=alvo.getBoundingClientRect(),dist=Math.hypot(x-r.x-r.width/2,y-r.y-r.height/2)
 picked=-1
 if(i!==step){errors++;sound15('bad');render();$('.el-guia p').textContent='Primeiro, '+names[step].toLowerCase()+'. '+hint[step];return}
 if(!key&&dist>r.width*1.65){render();$('.el-guia p').textContent='Aproxime mais a peça da marca dourada.';return}
 if(!key&&dist<=r.width*(variante===2?.49:.67))points++
 ring15(780+step*90,.12);step++;render()
 canvas.animate([{opacity:.65,transform:'translateY(-3px)'},{opacity:1,transform:'none'}],{duration:230})
 }
 $('#el-prosseguir').innerHTML=btn('Vestir sem bônus',()=>{step=6;skip=true;render()},'')
 for(let el of pecas){
 let i=+el.dataset.peca
 E.amostra(el.firstChild,i,o)
 el.onpointerdown=e=>{
 if(drag||e.button!==0)return
 begin();el.setPointerCapture(e.pointerId)
 let copy=document.createElement('canvas');copy.width=190;copy.height=215;copy.className='el-flutua';D.append(copy);E.amostra(copy,i,o)
 drag={copy,x:e.clientX,y:e.clientY,id:e.pointerId};el.onpointermove(e)
 }
 el.onpointermove=e=>{if(drag?.id!==e.pointerId)return;drag.copy.style.left=e.clientX+'px';drag.copy.style.top=e.clientY+'px'}
 el.onpointercancel=()=>{drag?.copy.remove();drag=null}
 el.onpointerup=e=>{
 if(drag?.id!==e.pointerId)return
 let tap=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8
 el.onpointercancel()
 if(tap){picked=i;render()}else apply(i,e.clientX,e.clientY)
 }
 el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();begin();apply(i,0,0,true)}}
 }
 alvo.parentNode.onclick=e=>apply(picked,e.clientX,e.clientY)
 render()
}
Object.assign(E,{armario,elenco,sacristia})
})(Elenco)
