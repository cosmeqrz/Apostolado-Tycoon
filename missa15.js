// Preparação e celebração da Missa: canto em vitral, homilia, sinos e resultado.
function services(){massChoice()}
function massChoice(){
 if(!s.ch.intro)return opening()
 if(!dev13&&!required())return planner()
 setup8()
 let f=rite(),en=livre13()?0:f.energy+(solemn()?6:0),h=massAt15().h
 sheet15('v15-mass',special()||'Missa livre','<div class=pick15><span>Horário</span><div>'+hours15.map((t,i)=>btn(t+povoHora48(s.day,i),()=>{setMass15(s.day,{h:i});if(!troca48)massChoice()},i===h?'on':'')).join('')+'</div></div><div class=forms15>'+forms.map((v,i)=>{
 let open=permitted(i)
 return btn(icon(open?['book-open','music','crown'][i]:'lock')+'<b>'+v.title+'</b><small>'+(open?v.servers+' acólitos'+(i===2?' e 2 padres':''):!unlocked(i+1)?'Grau '+(i+1):!coroPronto20()?'Falta o coro':i===2&&!ready()?'Pede a capela':'Só em '+proxima17())+'</small>',()=>{if(!open&&unlocked(i+1)&&!coroPronto20()&&mestraVem20())return coroMenu20();if(!open)return note(!unlocked(i+1)?v.title+' libera no grau '+(i+1)+'.':!coroPronto20()?'Esta Missa precisa de um coro ensaiado.':!ready()?'A Missa solene precisa da capela restaurada.':'A Missa solene fica para as festas e o primeiro domingo do mês, quando os padres convidados podem vir. A próxima é em '+proxima17()+'.');s.form=i;s.ch.crew=[];save();massChoice()},s.form===i?'on':open?'':'off')
 }).join('')+'</div><p class=feitio17>'+feitio17[s.form||0]+'<i>'+[1,2,3].map(k=>'<u class="'+(k<=(s.form||0)+1?'on':'')+'"></u>').join('')+'<small>'+['Fácil','Média','Difícil'][s.form||0]+'</small></i></p><div class=facts15><span>'+icon('users')+'<b>'+turnout()+'</b>fiéis</span><span>'+icon('zap')+'<b>'+en+'</b>energia</span><span>'+icon('coins')+'<b>'+cash(litcost()+(h===4?2:0))+'</b>na conta</span></div>'+
 btn(icon('church')+(today('conf')?'Continuar a celebração':'Celebrar'),()=>{
 if(!livre13()&&s.ch.energy<en)return note('Falta energia. Escolha uma forma mais simples ou resuma a Missa.')
 massHour15=clock15[massAt15().h]
 if(ready())stagePlace(false,true);else stagePlace(true)
 if(today('conf'))return crew15()
 confessions8()
 },'gold big15')+btn(icon('eye')+'Apenas assistir',assiste43,'')+btn(icon('fast-forward')+'Resumir',()=>results(0,!ready(),turnout(),true),'')+'<p class=lead15>Em “Apenas assistir”, o jogo celebra sozinho e os pontos seguem a sua média.</p>')
}
D.addEventListener('close',()=>{if(!D.open&&!cinema&&massHour15!=null){massHour15=null;light15()}})

const verses15=['Kýrie, eléison'],hues15=[[43,'#ffc65a','#a5611b'],[158,'#6fe0b5','#1c6b58'],[276,'#cf9bff','#5c2f8c']]
function gem15(g,l,x,y,r,gold,glow){
 let [,light,deep]=hues15[l],c=gold?'#fff2b0':light,path=()=>{g.beginPath();if(l===0){g.moveTo(x,y-r);g.lineTo(x+r*.95,y);g.lineTo(x,y+r);g.lineTo(x-r*.95,y)}else if(l===1)g.arc(x,y,r*.88,0,7);else{g.moveTo(x,y-r*.98);g.lineTo(x+r,y+r*.76);g.lineTo(x-r,y+r*.76)}g.closePath()}
 g.save();g.shadowColor=c;g.shadowBlur=glow;let f=g.createLinearGradient(x-r,y-r,x+r,y+r);f.addColorStop(0,'#fff');f.addColorStop(.3,c);f.addColorStop(1,gold?'#d99424':deep);g.fillStyle=f;path();g.fill();g.shadowBlur=0
 path();g.clip();g.strokeStyle='#1b1420b0';g.lineWidth=Math.max(1,r*.07);g.beginPath();g.moveTo(x,y-r);g.lineTo(x,y+r);g.moveTo(x-r,y);g.lineTo(x+r,y);g.moveTo(x-r*.7,y-r*.7);g.lineTo(x+r*.7,y+r*.7);g.moveTo(x+r*.7,y-r*.7);g.lineTo(x-r*.7,y+r*.7);g.stroke()
 g.fillStyle=gold?'#fff':'#ffffff66';g.beginPath();g.arc(x,y,r*.24,0,7);g.fill();g.restore()
 g.strokeStyle='#241a26';g.lineWidth=Math.max(1.5,r*.12);path();g.stroke()
}
// Com liturgia, as colunas viram ministros: cada acerto e cada erro aparece no altar.
function recitation(next,paint,video=null,rito=null){
 const box=document.createElement('section');box.className='cadence rite15'+(video?' video15':'');document.body.append(box)
 box.innerHTML=(video?'<b class=live15>REC</b>':'')+'<canvas></canvas><div class=verse15><small>'+(video?'Gravação':['Missa rezada','Missa cantada','Missa solene'][s.form||0])+'</small><b><span></span></b>'+(rito?'<em></em>':'')+'</div><div class=meter15><span>'+(video?'Ritmo':'Fervor')+'</span><i><u></u></i></div><div class=combo15></div><div class=call15></div><div class=keys15>'+['A','S','D'].map((t,i)=>'<button data-lane="'+i+'" aria-label="Coluna '+t+'"><kbd>'+t+'</kbd>'+(rito?'<span>'+rito.cols[i]+'</span>':'')+'</button>').join('')+'</div>'+btn15sound()
 let c=box.querySelector('canvas'),g=c.getContext('2d'),buttons=[...box.querySelectorAll('.keys15 button')],verse=box.querySelector('.verse15 b'),gauge=box.querySelector('.meter15 u'),chain=box.querySelector('.combo15'),call=box.querySelector('.call15')
 let combo=rito?.combo||0,score=0,hit=0,n=video?video.notes:0,notes=[],starts=[],t=!rito||rito.first?3.1:1.9,W,H,cx,lane,top,line,step=2,fervor=rito?.fervor||0,shown=rito?.fervor||0,sparks=[],waves=[],press=[0,0,0]
 let start=performance.now(),paused=0,last=start,form=rito?.form||0,dedo37=matchMedia('(pointer:coarse)').matches,ease=video?video.ease:rank14('mentor')*.006+[.045,.02,0][form]+(dedo37?.03:0),travel=[2.3,2,1.75][form],holds=[null,null,null]
 if(rito){
 // Rezada: notas soltas e calmas. Cantada: notas longas. Solene: longas, duplas e bem mais juntas.
 let per=[5,7,9][form],beat=[[1.06,.9,1.12,.86],[.84,.64,.9,.56],[.66,.52,.76,.44]][form],i=rito.base||0
 rito.lista.forEach((k,part)=>{
 starts.push(t-.9)
 // A frase inteira: uma nota para cada sílaba, sem parar no meio.
 per=silabas26[k].split(' ').length
 for(let q=0;q<per;q++,i++){
 let v=211+i*13+part*37+s.day*5+form*81,l=Math.floor(daily7(v)*3),a=notes.at(-1);if(a&&notes.at(-2)?.l===l&&a.l===l)l=(l+1)%3
 step=clamp(step+[-2,-1,1,2,1,-1][Math.floor(daily7(v+400)*6)],0,8)
 let note={t,l,f:mode15[step],gold:i%7===6,part};notes.push(note)
 if(form&&i%(form===1?5:6)===3){note.len=[0,.85,.75][form];note.gold=false;t+=note.len}
 else if(form===2&&i%8===5)notes.push({t,l:(l+1+Math.floor(daily7(v+9)*2))%3,f:mode15[Math.min(8,step+2)],gold:false,part,gemea:true})
 t+=beat[Math.floor(daily7(v+800)*4)]
 }
 t+=.55});rito.base=i
 n=notes.length
 }else for(let i=0;i<n;i++){
 step=clamp(step+[-2,-1,1,2,1,-1][Math.floor(daily7(210+i+(video?.seed||0))*6)],0,8);if(i===n-1)step=4
 notes.push({t,l:Math.floor(daily7(90+i+(video?video.seed:s.form*81))*3),f:mode15[step],gold:i%7===6})
 t+=[.62,.78,.86,.54][Math.floor(daily7(110+i)*4)]*(1-.065*(video?video.tier:s.form))}
 // A Missa usa o missal; a gravação de vídeos continua com as colunas.
 const ve=rito&&assiste43.on,livro=rito?liber26(box,rito):null;if(ve)box.classList.add('ve43')
 let guia37=null;if(rito?.first&&!ve&&(s.masses<4||livre13())){guia37=document.createElement('p');guia37.className='guia37';guia37.textContent=dedo37?'Toque no botão da mesma cor quando a nota chegar ao círculo.':'Aperte A, S ou D quando a nota chegar ao círculo.';box.append(guia37)}
 if(rito){const cont={};for(const a of notes){const sil=silabas26[rito.lista[a.part]].split(' ');if(a.gemea)continue;a.sil=sil[cont[a.part]=cont[a.part]==null?0:cont[a.part]+1]}}
 function fit(){
 if(livro){W=box.clientWidth;H=box.clientHeight;livro.fit();if(ve)for(const k of ['--alto','--largo'])box.style.setProperty(k,'0px');return}
 let k=Math.min(1.5,devicePixelRatio||1);W=box.clientWidth;H=box.clientHeight;c.width=W*k;c.height=H*k;g.setTransform(k,0,0,k,0,0)
 lane=Math.min(128,W*.27);cx=W/2;line=H-Math.min(124,H*.19);top=H*(rito?.47:.4)
 let r=box.querySelector('.keys15');r.style.width=lane*3+'px'
 }
 fit();window.addEventListener('resize',fit)
 const clock=()=>((paused||performance.now())-start)/1000
 function vis(){if(document.hidden)paused=performance.now();else if(paused){start+=performance.now()-paused;paused=0}}
 document.addEventListener('visibilitychange',vis)
 const at=(l,p)=>{let k=Math.pow(clamp(p,0,1.25),2.1),w=.2+.8*k;return [cx+(l-1)*lane*w,top+(line-top)*k,w]}
 const aperta37=(i,c)=>{if(!livro)return;const b=buttons[i];b.classList.remove(c);void b.offsetWidth;b.classList.add(c)}
 function shout(txt,cls){if(ve)return;call.className='call15';void call.offsetWidth;call.textContent=txt;call.className='call15 go '+cls}
 function burst(l,gold,big){
 if(livro)return livro.acerto(l,gold,big)
 let col=gold?'#ffe9a0':hues15[l][1],x=cx+(l-1)*lane
 for(let i=0;i<(big?26:14);i++){let a=-Math.PI*Math.random(),v=120+Math.random()*(big?430:260);sparks.push({x,y:line,u:Math.cos(a)*v,v:Math.sin(a)*v,life:.55+Math.random()*.5,age:0,r:1.5+Math.random()*3.5,col})}
 waves.push({x,age:0,col,big})
 }
 function miss(l){if(l!=null){rito?.erra(l);livro?.erro(l)}combo=0;fervor=Math.max(0,fervor-.13);chain.classList.remove('on')}
 // Vale a hora em que o dedo encostou, mesmo que o aparelho esteja ocupado desenhando a cena.
 function strike(i,quando){
 if(quando)quando-=relogioT.fora();let now=clock();if(quando&&!paused)now=clamp((quando-start)/1000,now-.18,now)
 press[i]=1;aperta37(i,'toca37')
 if(now<1.2)return
 // Com duas figuras ao alcance, vale a da coluna tocada e, depois, a mais próxima da linha.
 let a=notes.filter(v=>!v.done&&Math.abs(now-v.t)<.25+ease).sort((p,q)=>(q.l===i)-(p.l===i)||Math.abs(now-p.t)-Math.abs(now-q.t))[0]
 if(!a)return tone15(130,.1,'sine',.08)
 // Coluna trocada: a nota continua valendo, e dá tempo de tocar na certa.
 if(livro&&a.l!==i){combo=0;chain.classList.remove('on');score=Math.max(0,score-15);livro.erro(i);aperta37(i,'erra37');return shout('Outra coluna','bad')}
 a.done=true
 if(a.l===i){
 let perfect=Math.abs(now-a.t)<.105+ease
 hit++;combo++;score+=perfect?100:70;fervor=Math.min(1,fervor+(a.gold?.16:perfect?.075:.045));a.ok=true
 burst(i,a.gold,perfect||a.gold);aperta37(i,'acerta37');organ15(a.f,.75,.17);if(a.gold)ring15(a.f*4,.06)
 if(a.len){a.gain=perfect?100:70;score-=a.gain/2;holds[i]=a}
 rito?.acerta(i,a.gold)
 shout(a.len?'Segure':a.gold?'Glória!':perfect?'Perfeito':'Bom',a.gold?'glo':perfect?'top':'')
 chain.innerHTML='<b>'+combo+'</b><small>seguidas</small>';chain.classList.toggle('on',combo>2);if(combo>2){chain.style.animation='none';void chain.offsetWidth;chain.style.animation=''}
 if(combo===10||combo===20){shout(combo===10?'A igreja inteira canta!':'Que momento!','glo');[1,1.25,1.5].forEach(k=>organ15(a.f*k,1.4,.08))}
 }else{miss(a.l);score=Math.max(0,score-20);shout(rito?rito.falhas[a.l]:'Outra coluna','bad');sound15('bad')}
 combo8=Math.max(combo8,combo)
 }
 // Nota longa: vale inteira quando o botão fica apertado até o fim.
 function release(i){
 let a=holds[i];if(!a)return
 holds[i]=null;let left=a.t+a.len-clock()
 if(left<(dedo37?.34:.22)){score+=a.gain/2;fervor=Math.min(1,fervor+.05);burst(i,true,false);shout('Bem sustentado','top')}
 else{score+=a.gain/2*(1-clamp(left/a.len,0,1))*.6;miss(i);shout('Soltou cedo','bad')}
 }
 function key(e){let i={KeyA:0,KeyS:1,KeyD:2,ArrowLeft:0,ArrowDown:1,ArrowRight:2}[e.code];if(i!=null&&!e.repeat){e.preventDefault();strike(i,e.timeStamp)}}
 function keyOff(e){let i={KeyA:0,KeyS:1,KeyD:2,ArrowLeft:0,ArrowDown:1,ArrowRight:2}[e.code];if(i!=null)release(i)}
 const dedos=new Map()
 function solta(e){if(dedos.has(e.pointerId)){release(dedos.get(e.pointerId));dedos.delete(e.pointerId)}}
 window.addEventListener('keydown',key);window.addEventListener('keyup',keyOff);window.addEventListener('pointerup',solta);window.addEventListener('pointercancel',solta)
 buttons.forEach((b,i)=>b.onpointerdown=e=>{e.preventDefault();e.stopPropagation();dedos.set(e.pointerId,i);strike(i,e.timeStamp)})
 c.onpointerdown=e=>{e.preventDefault();let i=livro?livro.linha(e):clamp(Math.floor((e.clientX-c.getBoundingClientRect().left-cx)/lane+1.5),0,2);dedos.set(e.pointerId,i);strike(i,e.timeStamp)}
 drone15(true)
 let counted=0,parte=-1
 function run(){
 let real=performance.now(),dt=Math.min(.05,(real-last)/1000),now=clock();last=real
 shown+=(fervor-shown)*Math.min(1,dt*4);fervor15=video?0:shown;flicker15(now);paint(now)
 if(livro){
 for(let l=0;l<3;l++)press[l]=Math.max(0,press[l]-dt*4.5)
 for(const a of notes){
 const preso=a.len&&holds[a.l]===a,d=now-a.t
 if(preso){press[a.l]=1;if(d>=a.len)release(a.l)}
 else if(!a.done&&d>.25+ease){a.done=true;miss(a.l);shout(rito.falhas[a.l],'bad')}
 }
 if(ve)for(const a of notes)if(!a.done&&now>=a.t){a.sorte??=Math.random()<assiste43.media();if(a.sorte)strike(a.l)}
 // O botão acende um instante antes, para o olho chegar primeiro.
 for(let l=0;l<3;l++)buttons[l].classList.toggle('vem37',notes.some(a=>a.l===l&&!a.done&&a.t-now<.42&&now-a.t<.12)||!!holds[l])
 if(guia37&&now>notes[0].t-.35){guia37.remove();guia37=null}
 livro.desenha(now,dt,{notes,holds,press,travel,fervor:shown,parte:rito.lista[Math.max(0,starts.filter(v=>now>=v).length-1)]})
 }else{
 g.clearRect(0,0,W,H)
 // Raios de luz crescem com o fervor.
 g.save();g.globalCompositeOperation='lighter'
 for(let i=0;i<9;i++){let a=(i-4)*.17+Math.sin(now*.35+i)*.05,al=(.03+shown*.17)*(.6+.4*Math.sin(now*1.3+i*1.7)),x=cx+Math.tan(a)*H;let f=g.createLinearGradient(cx,-20,x,H*.8);f.addColorStop(0,'rgba(255,220,150,'+al+')');f.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=f;g.beginPath();g.moveTo(cx-14,-20);g.lineTo(cx+14,-20);g.lineTo(x+60,H*.8);g.lineTo(x-60,H*.8);g.fill()}
 g.restore()
 // Colunas do vitral.
 for(let l=0;l<3;l++){
 press[l]=Math.max(0,press[l]-dt*4.5)
 let [x0,y0,w0]=at(l,0),[x1,y1]=at(l,1),h=lane*.47,f=g.createLinearGradient(0,y0,0,y1),hue=hues15[l][0]
 f.addColorStop(0,'hsla('+hue+',60%,60%,0)');f.addColorStop(.35,'hsla('+hue+',45%,22%,.5)');f.addColorStop(1,'hsla('+hue+',55%,'+(20+press[l]*30)+'%,.82)')
 g.fillStyle=f;g.beginPath();g.moveTo(x0-h*w0,y0);g.lineTo(x0+h*w0,y0);g.lineTo(x1+h,y1+26);g.lineTo(x1-h,y1+26);g.fill()
 g.strokeStyle='rgba(20,14,24,.75)';g.lineWidth=3;g.stroke()
 }
 g.save();g.shadowColor='#ffe6a6';g.shadowBlur=14+shown*22;g.strokeStyle='#fff0c4';g.lineWidth=4;g.beginPath();g.moveTo(cx-lane*1.5,line);g.lineTo(cx+lane*1.5,line);g.stroke();g.restore()
 for(let l=0;l<3;l++){let x=cx+(l-1)*lane;g.strokeStyle=hues15[l][1];g.lineWidth=3;g.globalAlpha=.55+press[l]*.45;g.beginPath();g.arc(x,line,lane*.31*(1-press[l]*.12),0,7);g.stroke();g.globalAlpha=1}
 for(let i=notes.length-1;i>=0;i--){
 let a=notes[i],preso=a.len&&holds[a.l]===a,d=now-a.t
 if(preso&&d>=a.len){release(a.l);continue}
 if(a.done&&!preso)continue
 if(!preso&&d>.25+ease){a.done=true;miss(a.l);shout(rito?rito.falhas[a.l]:'Passou','bad');continue}
 let p=preso?1:1+d/travel;if(p<0)continue
 if(a.len){
 let q=clamp(1+(d-a.len)/travel,0,1),[x0,y0,w0]=at(a.l,p),[x1,y1,w1]=at(a.l,q),h=lane*.17
 g.fillStyle=hues15[a.l][1];g.globalAlpha=preso?.85:.5;g.beginPath();g.moveTo(x0-h*w0,y0);g.lineTo(x0+h*w0,y0);g.lineTo(x1+h*w1,y1);g.lineTo(x1-h*w1,y1);g.fill();g.globalAlpha=1
 if(preso){press[a.l]=1;if(Math.random()<dt*22)sparks.push({x:x0,y:line,u:(Math.random()-.5)*160,v:-140-Math.random()*160,life:.5,age:0,r:2+Math.random()*2,col:hues15[a.l][1]})}
 }
 let [x,y,w]=at(a.l,p)
 for(let k=1;k<5;k++){let [X,Y,Z]=at(a.l,p-k*.035);g.globalAlpha=.16-.03*k;g.fillStyle=a.gold?'#ffe9a0':hues15[a.l][1];g.beginPath();g.arc(X,Y,lane*.24*Z,0,7);g.fill()}
 g.globalAlpha=Math.min(1,p*4);gem15(g,a.l,x,y,lane*.3*w,a.gold,a.gold?26:12);g.globalAlpha=1
 }
 for(let v of waves){v.age+=dt;let k=v.age/.45;g.globalAlpha=Math.max(0,1-k);g.strokeStyle=v.col;g.lineWidth=5*(1-k)+1;g.beginPath();g.arc(v.x,line,lane*(.3+k*(v.big?.8:.5)),0,7);g.stroke();let f=g.createLinearGradient(0,line,0,top);f.addColorStop(0,v.col);f.addColorStop(1,'transparent');g.globalAlpha=Math.max(0,.4*(1-k));g.fillStyle=f;g.fillRect(v.x-lane*.3,top,lane*.6,line-top)}
 g.globalAlpha=1;waves=waves.filter(v=>v.age<.45)
 for(let p of sparks){p.age+=dt;p.v+=520*dt;p.x+=p.u*dt;p.y+=p.v*dt;g.globalAlpha=Math.max(0,1-p.age/p.life);g.fillStyle=p.col;g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill()}
 g.globalAlpha=1;sparks=sparks.filter(p=>p.age<p.life)
 }
 let gone=notes.filter(a=>a.done).length,part=rito?Math.max(0,starts.filter(v=>now>=v).length-1):0,text=rito?partes17[rito.lista[part]][1]:video?.title||verses15[0],mine=rito&&notes.filter(a=>a.part===part),fill=rito?mine.filter(a=>a.done).length/mine.length:gone/n
 if(rito&&part!==parte&&now>=starts[0]){parte=part;rito.parte(rito.lista[part],(starts[part+1]??notes.at(-1).t+1)-starts[part])}
 if(verse.dataset.t!==text){verse.dataset.t=text;verse.innerHTML=text+'<span>'+text+'</span>';if(rito)box.querySelector('.verse15 em').textContent=partes17[rito.lista[part]][0]}
 verse.lastChild.style.width=fill*100+'%';gauge.style.setProperty('--h',shown*100+'%')
 let left=3-Math.floor(now/.85);if((!rito||rito.first)&&now<2.55&&left!==counted&&left>0){counted=left;shout(livro?['','I','II','III'][left]:String(left),'count');tone15(440,.15,'triangle',.12)}
 if(now<notes.at(-1).t+(notes.at(-1).len||0)+1)return requestAnimationFrame(run)
 window.removeEventListener('keydown',key);window.removeEventListener('keyup',keyOff);window.removeEventListener('pointerup',solta);window.removeEventListener('pointercancel',solta);window.removeEventListener('resize',fit);document.removeEventListener('visibilitychange',vis);drone15(false);box.remove()
 fervor15*=.6
 if(rito){rito.score+=score;rito.n+=n;rito.combo=combo;rito.fervor=fervor;prayer=clamp(Math.round(rito.score/rito.n),0,100)}else prayer=Math.min(100,Math.round(score/n))
 next()
 }
 box.rite15={notes,clock,strike,release}
 icons();run()
}
const btn15sound=()=>'<button class=mute15 aria-label="Som" onclick="setMute15(!mute15);this.classList.toggle(\'off\',mute15)">'+icon('volume-2')+'</button>'

// Sermão: os fiéis acompanham a sequência de temas.
const themes15={heart:['Caridade','#e0637a',0],sun:['Verdade','#f2b63c',2],sprout:['Esperança','#5dbb74',4],cross:['Fé','#6f9fe8',5],flame:['Graça','#ef7d3c',7]}
function homily(film,next,paint){
 if(assiste43.on)return sermao43(film,next)
 let pool=Object.keys(themes15),at=0,hits=0,total=festival()?4:3,care=.5,all=0
 film.innerHTML='<div class="sermon15"><div class=verse15><small>Sermão</small><b></b></div><div class=meter15><span>Atenção</span><i><u></u></i></div><p class=say15></p><div class=rose15>'+pool.map(k=>'<button aria-label="'+k+'" style="--c:'+themes15[k][1]+'">'+icon(k)+'<span>'+themes15[k][0]+'</span></button>').join('')+'</div><div class=dots15></div></div>'
 icons()
 let keys=[...film.querySelectorAll('.rose15 button')],say=film.querySelector('.say15'),dots=film.querySelector('.dots15'),head=film.querySelector('b'),gauge=film.querySelector('u'),live=()=>film.isConnected&&film.contains(say)
 function light(k,cls='lit',ms=360){let b=keys[pool.indexOf(k)];b.classList.remove(cls);void b.offsetWidth;b.classList.add(cls);setTimeout(()=>b.classList.remove(cls),ms)}
 function react(ok){if(!ok)missa17?.erra(0);care=clamp(care+(ok?.09:-.14),0,1);gauge.style.setProperty('--h',care*100+'%');for(let i=0;i<(ok?3:1);i++){let e=document.createElement('i');e.className='rise15';e.style.left=12+Math.random()*76+'%';e.innerHTML=icon(ok?['heart','sparkles','smile'][i]:'frown');film.append(e);setTimeout(()=>e.remove(),1500)}icons()}
 function round(){
 let len=at+3,seq=[],step=0,can=false
 for(let i=0;i<len;i++){let k=pool[Math.floor(daily7(461+at*18+i)*5)];if(k===seq[i-1])k=pool[(pool.indexOf(k)+1+i)%5];seq.push(k)}
 head.textContent=['Evangelho','Doutrina','Exemplo','Exortação'][at];say.textContent='Observe a ordem';film.querySelector('.sermon15').classList.remove('turn')
 dots.innerHTML=seq.map(()=>'<i></i>').join('');paint(at)
 seq.forEach((k,i)=>setTimeout(()=>{if(!live())return;light(k);organ15(mode15[themes15[k][2]],.4,.2)},700+i*560))
 setTimeout(()=>{if(!live())return;can=true;keys.forEach(b=>b.disabled=false);say.textContent='Agora repita';film.querySelector('.sermon15').classList.add('turn')},700+len*560)
 keys.forEach((b,j)=>{b.disabled=true;b.onclick=()=>{
 if(!can)return
 let k=pool[j],ok=seq[step]===k;all++
 if(ok){hits++;light(k,'yes');organ15(mode15[themes15[k][2]],.45,.2)}else{light(k,'nope');sound15('bad');light(seq[step],'hint',600)}
 react(ok);dots.children[step].className=ok?'ok':'no'
 if(++step<len)return
 can=false;keys.forEach(b=>b.disabled=true)
 let good=[...dots.children].every(e=>e.className==='ok'),a=themes15[seq[0]][0],z=themes15[seq.at(-1)][0]
 say.textContent=good?'“'+a+' que se faz '+z.toLowerCase()+' muda uma família.”':'Alguns fiéis se distraíram.';if(good)sound15('good')
 setTimeout(()=>{if(!live())return;if(++at<total)round();else next(Math.round(5*hits/all))},1500)
 }})
 }
 round()
}

// Os toques da sineta na elevação. O círculo fecha e o jogador toca no tempo certo.
function bells15ring(film,times,janela=.28,ao=null){
 let box=document.createElement('button'),got=0,i=0,shut=false;box.className='bell15';box.setAttribute('aria-label','Tocar a sineta')
 box.innerHTML='<i></i><span>'+icon('bell')+'</span><em>Toque a sineta</em>';film.append(box);icons()
 let ringEl=box.querySelector('i'),label=box.querySelector('em'),now=0
 function hit(e){
 e?.preventDefault?.();if(shut||i>=times.length)return
 // Tocar cedo demais não gasta o toque: só avisa que é preciso esperar o círculo fechar.
 if(now<times[i]-Math.max(.6,janela+.12)){ring15(620,.05);label.textContent='Espere o círculo fechar';box.classList.remove('yes','nope');void box.offsetWidth;box.classList.add('cedo');return}
 let d=Math.abs(now-times[i]),ok=d<janela;ring15(ok?1320:760,ok?.24:.12);ao?.(ok);if(ok){got++;fervor15=Math.min(1,fervor15+.22)}
 label.textContent=ok?'No tempo!':'Quase';box.classList.remove('yes','nope','cedo');void box.offsetWidth;box.classList.add(ok?'yes':'nope');i++
 }
 if(assiste43.on)box.hidden=true
 const key=e=>{if(['Space','Enter','KeyS'].includes(e.code)&&!e.repeat)hit(e)}
 box.onpointerdown=hit;window.addEventListener('keydown',key)
 return {times,at(t){now=t;if(assiste43.on&&i<times.length&&t>=times[i]){if(Math.random()<assiste43.media())hit();else{i++;ao?.(false)}}if(i<times.length&&t>times[i]+janela+.02){i++;ao?.(false);label.textContent='Passou';box.classList.add('nope')}let k=i<times.length?clamp(times[i]-t,0,1.1):1.1;ringEl.style.transform='scale('+(1+k*1.5)+')';ringEl.style.opacity=i<times.length&&k<1.1?1:.15},end(){shut=true;window.removeEventListener('keydown',key);box.remove()},hit,got:()=>got}
}

function results(hits,out,n,sim=false){
 if(!sim)assiste43.guarda(hits)
 let first=!out&&!s.ch.finished,big=solemn(),h=massAt15().h,r=recordMass(hits,out,n,sim)
 s.ch.clock=Math.max(s.ch.clock||0,clock15[h]+1);massHour15=null;fervor15=0;save()
 stagePlace(!s.own)
 let pct=big?r.rhythm*.5+hits*6+bells15*5+Math.min(4,vestScore/5)+prep17*4:r.rhythm*.75+bells15*5+Math.min(6,vestScore/3)+prep17*5,stars=sim?0:pct>=78?3:pct>=48?2:1
 let who=[0,1].map(k=>s.ch.people[ids26()[k]].name),talk=stars===3?['Saí com a alma em paz.','Nunca vi tanta devoção!']:stars===2?['Rezei muito bem hoje.','Volto na próxima.']:['Fiquei para a ação de graças.','Na próxima vai ser melhor ainda.']
 let cta=r.next==='offer'?'Ouvir Dona Helena':r.next==='network'?'Falar com Miguel':'Continuar'
 sheet15('v15-result'+(stars===3?' glory':''),first?'Santa Luzia reabriu!':sim?'Missa resumida':'Depois da Missa',
 (sim?'':'<div class=stars15>'+[0,1,2].map(k=>'<i class="'+(k<stars?'on':'')+'" style="animation-delay:'+(.25+k*.28)+'s">'+icon('star')+'</i>').join('')+'</div>')+
 (r.suja?'<p class=warn15>'+icon('triangle-alert')+'Capela suja: esmolas, zelo e estima bem menores. No sábado, comece a limpeza.</p>':'')+
 '<div class=facts15><span>'+icon('users')+'<b data-up='+n+'>'+n+'</b>fiéis</span><span>'+icon('coins')+'<b data-up='+r.donation+'>'+r.donation+'</b>esmolas</span><span>'+icon('sparkles')+'<b data-up='+xp27(r.xp)+'>'+xp27(r.xp)+'</b>de zelo</span><span>'+icon('heart')+'<b data-up='+xp27(r.points)+'>'+xp27(r.points)+'</b>pontos</span></div>'+
 (sim?'':'<div class=marks15>'+[['music','Orações',r.rhythm/100],['bell','Sineta',bells15/3],...(big?[['message-circle','Sermão',hits/5]]:[]),['shirt','Paramentos',Math.min(1,vestScore/24)],['flame','Altar',prep17]].map(([ic,t,v])=>'<div>'+icon(ic)+'<span>'+t+'</span><i><u style="width:'+Math.round(v*100)+'%"></u></i></div>').join('')+'</div>'+who.map((w,k)=>'<div class=com15>'+avatar15(w,'mini')+'<p><b>'+w+'</b> '+talk[k]+'</p></div>').join(''))+
 (r.retornos?'<p class=story>+'+r.retornos+(r.retornos===1?' família':' famílias')+' após a Missa · '+meta26()+'</p>':'')+
 (first?'<p class=story>“Hoje os nossos fiéis voltaram para casa.” Helena sorri na última fileira.</p>':'')+
 btn(cta,()=>continue14(r.next),'gold big15'))
 if(!sim){sound15('win');[0,1,2].slice(0,stars).forEach(k=>ring15([784,988,1175][k],.13,.3+k*.28))
 for(let el of D.querySelectorAll('[data-up]')){let to=+el.dataset.up,t0=performance.now();el.textContent='0';(function up(){if(!el.isConnected)return;let k=clamp((performance.now()-t0)/900,0,1);el.textContent=Math.round(to*(1-(1-k)**3));if(k<1)requestAnimationFrame(up)})()}}
}
