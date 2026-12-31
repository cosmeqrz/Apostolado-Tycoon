// Ensaio do coro: Cecília desenha a melodia no ar, e o dedo do jogador guia as vozes por essa linha. Subiu a linha, sobe a voz.
const cantos48=[
 ['Ave María','O canto que os anjos começaram',[['A',0],['ve',1],['Ma',5],['rí',6],['a',5],['grá',3],['ti',4],['a',3],['ple',2],['na',1]]],
 ['Kýrie, eléison','Senhor, tende piedade de nós',[['Ký',1],['ri',3],['e',5],['e',6],['lé',5],['i',4],['son',3],['e',4],['lé',2],['i',3],['son',1]]],
 ['Salve, Regína','A despedida de todas as noites',[['Sal',1],['ve',3],['Re',5],['gí',6],['na',5],['ma',7],['ter',6],['mi',5],['se',4],['ri',5],['cór',3],['di',2],['æ',1]]],
 ['Adóro te devóte','Diante do Santíssimo Sacramento',[['A',1],['dó',3],['ro',5],['te',5],['de',6],['vó',5],['te',4],['la',3],['tens',2],['Dé',3],['i',2],['tas',1]]],
 ['Sanctus, Sanctus','Com os anjos, no meio da Missa',[['San',3],['ctus',4],['San',5],['ctus',3],['San',4],['ctus',2],['Dó',3],['mi',5],['nus',4],['De',3],['us',2],['Sá',4],['ba',3],['oth',1]]]]
const som48=n=>[261.63,293.66,329.63,349.23,392,440,466.16,523.25][clamp(Math.round(n),0,7)]
ensaio20=function(){
 const c=coro20();if(cinema)return
 if(!canPay(custoEnsaio20))return note('Faltam '+cash(custoEnsaio20-s.funds)+'.')
 if(!livre13()&&s.ch.energy<10)return note('Falta energia para o ensaio.')
 const ini=(c.ensaios*2)%cantos48.length,lista=[0,1,2].slice(0,c.ensaios<1?2:3).map(k=>cantos48[(ini+k)%cantos48.length]),vozes=[];let saiu=false,ok=false,pct=0,est=null
 const ui=document.createElement('section');ui.className='coro48';ui.innerHTML='<div class="navy ribbon"><span></span><small></small></div><button type=button class=pula48>'+icon('fast-forward')+'Avançar</button><p class=dica48></p><canvas></canvas>'
 const cena=encena23({mudo:true,dentro:true,dir:[-.3,.5,.95],fundo:0x9c8c74,semente:9,monta(A){sala23(7.6,5.8,0xefe2c6,0x8a5a44);start();janela23(-.6,3.8);B(0,.12,-1.9,4.4,.24,1.1,0x9b6b3a,true);B(-.1,2.3,-2.84,.1,1.1,.06,0x5d3a22,true);B(-.1,2.5,-2.84,.65,.1,.06,0x5d3a22,true)
 // Harmônio, com o teclado e os foles.
 B(-2.55,.55,-1.7,1.25,1.1,.55,0x6b4329,true);B(-2.55,1.13,-1.62,1.35,.06,.75,0x8a5a30,true);B(-2.55,.84,-1.32,1.1,.05,.24,0xfaf6ea,true);for(let i=0;i<9;i++)B(-3.02+i*.118,.875,-1.37,.045,.03,.13,0x26262d);B(-2.55,1.36,-1.75,.6,.42,.04,0xfaf3e2,true,-.2);bake()
 vozes20().forEach((id,i,a)=>{const p=A.pessoa(id,(i%3-(Math.min(3,a.length-(i>2)*3)-1)/2)*1.15+.35,i>2?-2.05:-.95,0,'le',{veu:true,y:i>2?.24:0});p.i=i;A.pega(p,A.objeto(()=>{B(0,.05,.02,.32,.02,.24,0xfaf3e2,false,.8)}),1,[.12,.02,.02]);vozes.push(p)})
 A.cec=A.pessoa(mestra20,1.7,.85,Math.PI+.55,'',{veu:true});const alta=innerHeight>innerWidth;Object.assign(A.foco,{w:alta?6.6:8.2,x:.2,z:-.6,y:alta?1.9:.2})
 // A mão da professora acompanha a altura da melodia.
 A.cec.extra=()=>{const f=A.cec.f,h=est?.mao??3;f.reach(0,-.24-.05*Math.sin(A.t*3),1.0+.085*h,.42);f.reach(1,.16,1.08,.3);f.opts.canta=!!est?.on}},
 quadro(t,dt){for(const p of vozes){const com=est?.on&&est.boa>(p.i+.6)/(vozes.length+1);p.faz=com?'canta':'le';p.f.opts.canta=!!com}}},()=>{ui.remove();if(ok)fim()})
 if(!cena)return;document.body.append(ui);icons()
 const cv=ui.querySelector('canvas'),g=cv.getContext('2d'),q=x=>ui.querySelector(x);let k=-1,ant=performance.now(),tot=0,cer=0,dedo=null
 const fala=(a,b)=>{q('.ribbon span').textContent=a;q('.ribbon small').textContent=b},dica=t=>{const e=q('.dica48');e.textContent=t;e.classList.remove('novo');void e.offsetWidth;e.classList.add('novo')}
 const PASSO=Math.max(.52,.72-.03*Math.min(6,c.ensaios))
 function comeca(){if(++k>=lista.length)return termina();const m=lista[k];fala(m[0],m[1]);est={m:m[2],t:-2.6,voz:m[2][0][1],on:false,boa:.5,dita:-1,soma:0,n:0,mao:m[2][0][1],rastro:[]};dica(k?'Mais uma. As vozes já confiam na sua mão.':'Ponha o dedo na luz e acompanhe a linha dourada.')}
 // Altura da melodia em qualquer instante: a curva passa por todas as sílabas.
 const alvo=(m,u)=>{u=clamp(u,0,m.length-1);const i=Math.floor(u),v=u-i,a=m[i][1],b=m[Math.min(m.length-1,i+1)][1],w=clamp((v-.35)/.65,0,1);return a+(b-a)*w*w*(3-2*w)}
 const dpr=Math.min(2,devicePixelRatio||1);let W=0,H=0
 function mede(){const r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr}mede();addEventListener('resize',mede)
 const Y=n=>H-44-(n+.2)/7.6*(H-92),N=y=>(H-44-y)/(H-92)*7.6-.2
 cv.onpointerdown=e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);dedo=N(e.clientY-cv.getBoundingClientRect().top)};cv.onpointermove=e=>{if(dedo!=null)dedo=clamp(N(e.clientY-cv.getBoundingClientRect().top),-.4,7.6)};cv.onpointerup=cv.onpointercancel=()=>{dedo=null}
 const tecla=e=>{const d={ArrowUp:.45,ArrowDown:-.45}[e.code];if(d&&est){e.preventDefault();est.tecla=clamp((est.tecla??est.voz)+d,0,7)}};addEventListener('keydown',tecla)
 function quadro(a){
 if(saiu||!ui.isConnected){removeEventListener('resize',mede);removeEventListener('keydown',tecla);return}const dt=Math.min(.06,(a-ant)/1000);ant=a
 if(est){const m=est.m;est.t+=dt/PASSO*(document.hidden?0:1);const u=est.t,al=alvo(m,u);est.on=u>-.2&&u<m.length;est.mao+=(alvo(m,u+.35)-est.mao)*Math.min(1,dt*8)
 const quer=dedo??est.tecla;if(quer!=null)est.voz+=(quer-est.voz)*Math.min(1,dt*17);const er=Math.abs(est.voz-al),bom=er<.62
 if(est.on){tot+=dt;if(bom)cer+=dt;est.boa=clamp(est.boa+(bom?dt*.8:-dt*.55),0,1)
 const i=Math.floor(u);if(i!==est.dita&&i>=0&&i<m.length){est.dita=i;const n=bom?m[i][1]:est.voz;organ15(som48(n),PASSO*1.25,.15);if(bom&&est.boa>.45)organ15(som48(n)/2,PASSO*1.2,.07);if(bom&&est.boa>.8)organ15(som48(n)*1.5,PASSO,.028);est.pulo=1}}
 est.pulo=Math.max(0,(est.pulo||0)-dt*4);if(u>m.length+.7){const b=est.boa;est=null;dica(b>.75?'As vozes foram uma só!':'Quase! Olhe a mão de Cecília: ela sobe antes da nota.');setTimeout(()=>!saiu&&comeca(),1500)}
 }
 pinta();requestAnimationFrame(quadro)
 }
 function pinta(){
 g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);const r=(x,y,w,h,q)=>{g.beginPath();g.roundRect(x,y,w,h,q);g.fill()}
 g.fillStyle='#fbf3dff5';r(0,0,W,H,20);g.strokeStyle='#d9a44166';g.lineWidth=2;g.beginPath();g.roundRect(6,6,W-12,H-12,15);g.stroke()
 g.strokeStyle='#b5483a4d';g.lineWidth=1.6;for(const n of [1,3,5,7]){g.beginPath();g.moveTo(14,Y(n));g.lineTo(W-14,Y(n));g.stroke()}
 if(!est)return;const m=est.m,X0=W*.24,L=Math.max(62,Math.min(96,W/5.4)),x=u=>X0+(u-est.t)*L
 // A linha: dourada adiante, verde onde a voz passou certa.
 g.lineCap=g.lineJoin='round';g.lineWidth=20;g.strokeStyle='#e9c46f73';g.beginPath();let h=false;for(let u=Math.max(0,est.t-2.4);u<=Math.min(m.length-1,est.t+W/L);u+=.08){const p=[x(u),Y(alvo(m,u))];h?g.lineTo(...p):g.moveTo(...p);h=true}g.stroke();g.lineWidth=5;g.strokeStyle='#c68a1f';g.stroke()
 g.textAlign='center';m.forEach(([t,n],i)=>{const X=x(i+.12);if(X<-40||X>W+40)return;const vez=i===est.dita&&est.on,p=vez?est.pulo||0:0;g.fillStyle=vez?'#7a2f38':i<est.dita?'#a99a84':'#3a2b20';const z=15+p*4;g.save();g.translate(X,Y(n));g.rotate(0);g.fillRect(-z/2,-z/2,z,z);g.restore();g.font=(vez?'700 ':'600 ')+(vez?21:18)+'px "Alegreya Sans",Georgia,serif';g.fillText(t,X,H-17)})
 est.rastro.push([est.t,est.voz]);if(est.rastro.length>50)est.rastro.shift();const bom=Math.abs(est.voz-alvo(m,est.t))<.62;g.lineWidth=7;g.strokeStyle=bom||!est.on?'#5d8a4f':'#b5483a';g.beginPath();est.rastro.forEach(([u,n],i)=>i?g.lineTo(x(u),Y(n)):g.moveTo(x(u),Y(n)));g.stroke()
 const y=Y(est.voz),gr=g.createRadialGradient(X0,y,3,X0,y,36);gr.addColorStop(0,'#fff6cf');gr.addColorStop(.4,bom||!est.on?'#ffd35acc':'#e0705acc');gr.addColorStop(1,'#ffd35a00');g.fillStyle=gr;g.beginPath();g.arc(X0,y,36,0,7);g.fill();g.fillStyle='#fffdf2';g.beginPath();g.arc(X0,y,10,0,7);g.fill();g.strokeStyle='#7a2f38';g.lineWidth=3;g.stroke()
 if(est.t<0){g.fillStyle='#7a2f38';g.font='700 34px Alegreya,Georgia,serif';g.fillText(String(Math.min(3,Math.ceil(-est.t))),W*.62,H*.2+18)}
 }
 function termina(){if(ok)return;pct=tot?cer/tot:.4;ok=true;est=null;dica('Deus lhes pague. Até o próximo ensaio!');for(const [f,d] of [[261.63,0],[329.63,.12],[392,.24],[523.25,.4]])organ15(f,2.2,.09,d);setTimeout(()=>{saiu=true;cena.acaba()},1500)}
 q('.pula48').onclick=()=>{if(ok)return;tot=tot||1;termina()}
 ensaio20.J={get est(){return est},guia(){if(est)est.tecla=alvo(est.m,est.t+.06)},termina}
 function fim(){
 spend(custoEnsaio20);c.ensaios++;c.dia=s.day;conclui41('coro');const e=pct>.72?3:pct>.42?2:1;award(8+e*4,2+e,10);for(const j of vozes20())gainSpirit(s.ch.people[j],2+e);done();sound15('win')
 sheet15('v15-small',c.ensaios===3?'O coro está pronto!':'Bom ensaio!','<div class=estrelas20>'+[1,2,3].map(q=>'<i class="'+(q<=e?'on':'')+'">'+icon('star')+'</i>').join('')+'</div>'+card(c.ensaios<3?c.ensaios+' de 3 ensaios':c.ensaios===3?'A Missa cantada foi liberada':'Mais fervor para os cantores','+'+(8+e*4)+' de zelo • +'+(2+e)+' de estima dos fiéis')+btn('Continuar',()=>D.close(),'gold'))
 }
 comeca();requestAnimationFrame(quadro)
}
