// O missal da Missa: três colunas numa folha de pergaminho, uma para cada botão. As notas quadradas de canto
// gregoriano descem com as sílabas do latim até a roseta da sua coluna, logo acima do botão.
// A folha fica no centro, embaixo, e baixa: o altar e o padre continuam à vista por cima dela.
const silabas26={
 pe:'In tro í bo ad al tá re De i',kyrie:'Ký ri e e lé i son Chri ste',gloria:'Gló ri a in ex cél sis De o',
 epistola:'Lé cti o E pí sto læ be á ti',evangelho:'Gló ri a ti bi Dó mi ne',credo:'Cre do in u num De um Pa trem',
 ofertorio:'Sú sci pe san cte Pa ter om ní',sanctus:'San ctus San ctus San ctus Dó mi nus',
 pater:'Pa ter no ster qui es in cæ lis',agnus:'A gnus De i qui tol lis pec cá'}
const tintas26=[['#a32b22','#d9604f'],['#23507f','#5b8fc4'],['#3d6a35','#7fae68']]
// No toque, o botão mostra a mesma figura que desce na sua coluna.
const sinal37=['<svg viewBox="0 0 24 24"><path d="M12 2 22 12 12 22 2 12Z"/></svg>','<svg viewBox="0 0 24 24"><circle cx=12 cy=12 r=9.5 /></svg>','<svg viewBox="0 0 24 24"><rect x=3 y=3 width=18 height=18 rx=3 /></svg>']
function liber26(box,rito){
 box.classList.add('missal26')
 const c=box.querySelector('canvas'),g=c.getContext('2d'),keys=box.querySelector('.keys15')
 const dedo=matchMedia('(pointer:coarse)').matches,figuras=new Map()
 let W,H,k,cel,lado,y0,yb,folha,brasas=[],toque=[0,0,0],borrao=[0,0,0],selo=[0,0,0]
 const C=l=>10+(W-20)*(l+.5)/3,R=()=>dedo?box.clientHeight<520?22:27:cel?19:23
 function pagina(){
 const o=document.createElement('canvas');o.width=W*k;o.height=H*k;const p=o.getContext('2d');p.scale(k,k)
 // Capa de couro, folhas e o pergaminho por cima.
 p.fillStyle='#4a1f1b';p.beginPath();p.roundRect(0,6,W,H+20,14);p.fill();p.strokeStyle='#c59a4a';p.lineWidth=1.5;p.beginPath();p.roundRect(4,10,W-8,H+20,11);p.stroke()
 p.fillStyle='#d8c59c';p.beginPath();p.roundRect(8,3,W-16,H+20,8);p.fill()
 const f=p.createLinearGradient(0,0,W,0);f.addColorStop(0,'#e4d3aa');f.addColorStop(.06,'#f4e9cd');f.addColorStop(.5,'#f8f0da');f.addColorStop(.94,'#f3e7ca');f.addColorStop(1,'#dfcda2');p.fillStyle=f;p.beginPath();p.roundRect(10,0,W-20,H+20,7);p.fill()
 for(let i=0;i<W*H/90;i++){p.fillStyle=i%2?'#8a642014':'#fffdf422';p.fillRect(10+(i*73.13)%(W-20),(i*41.7+i*i*.013)%H,1+i%3,1)}
 // Três colunas: um fio vermelho no meio de cada uma e filetes duplos entre elas.
 const cw=(W-20)/3
 for(let l=0;l<3;l++){const f=p.createLinearGradient(0,y0,0,yb);f.addColorStop(0,tintas26[l][0]+'00');f.addColorStop(1,tintas26[l][0]+'24');p.fillStyle=f;p.fillRect(10+cw*l,y0,cw,yb-y0+R()*1.7)
 p.strokeStyle='#b2392d66';p.lineWidth=1.4;p.beginPath();p.moveTo(C(l),y0+4);p.lineTo(C(l),yb);p.stroke()}
 p.strokeStyle='#b2392d';for(const l of [1,2])for(const d of [-2,2]){p.lineWidth=d<0?1.6:.8;p.beginPath();p.moveTo(10+cw*l+d,y0+2);p.lineTo(10+cw*l+d,H-6);p.stroke()}
 p.lineWidth=1.6;p.beginPath();p.moveTo(20,y0);p.lineTo(W-20,y0);p.stroke();p.lineWidth=.8;p.beginPath();p.moveTo(20,y0+4);p.lineTo(W-20,y0+4);p.stroke()
 for(const l of [1,2]){const x=10+cw*l;p.fillStyle='#c8952f';p.beginPath();p.moveTo(x,y0-5);p.lineTo(x+7,y0+2);p.lineTo(x,y0+9);p.lineTo(x-7,y0+2);p.fill()}
 // Ramo florido nas duas margens da folha alta.
 if(!cel)for(const q of [-1,1]){const x=q<0?19:W-19;p.strokeStyle='#3d6a35';p.lineWidth=1.2;p.beginPath();p.moveTo(x,y0+16);for(let y=y0+16;y<yb-60;y+=44)p.bezierCurveTo(x+6,y+12,x-6,y+32,x,y+44);p.stroke();let n=0;for(let y=y0+27;y<yb-60;y+=22){p.fillStyle=['#a32b22','#23507f','#c8952f'][n++%3];p.beginPath();p.arc(x+(n%2?4:-4),y,2.3,0,7);p.fill()}}
 folha=o
 }
 function fit(){
 const L=box.clientWidth,A=box.clientHeight;lado=false;cel=L<620||A<520;k=Math.min(2,devicePixelRatio||1)
 figuras.clear();const b=A<520?(dedo?76:54):cel?(dedo?112:96):72;W=lado?Math.min(430,Math.max(330,L*.34)):Math.min(A<520?(dedo?Math.max(460,Math.min(680,L-130)):460):600,L-6);y0=cel?44:52
 H=lado?Math.min(620,A-b-(cel?8:36)):Math.round(A<520?Math.max(150,A*(dedo?.54:.42)):dedo?clamp(A*.46,250,460):clamp(A*.34,216,330));yb=H-(dedo?A<520?42:50:cel?38:48)
 c.width=W*k;c.height=H*k;c.style.width=W+'px';c.style.height=H+'px';box.classList.toggle('lado30',lado);box.style.setProperty('--pe',b+'px');box.style.setProperty('--largo',lado?W+24+'px':'0px');keys.querySelectorAll('kbd').forEach((q,i)=>{if(dedo)q.innerHTML=sinal37[i];else q.textContent='ASD'[i]});keys.style.width=W+'px';keys.style.height=b+'px';box.style.setProperty('--alto',lado?'0px':H+b+'px')
 pagina()
 }
 const Y=(t,now,trav)=>yb-(t-now)/trav*(yb-y0-10)
 // Cada figura é pintada uma vez e depois só copiada: bem mais leve no celular.
 function nota(l,x,y,r,ouro,al=1,letra=''){
 const id=l+letra+(ouro?'*':'')+r,m=r*2.6;let o=figuras.get(id)
 if(!o){o=document.createElement('canvas');o.width=o.height=Math.ceil(m*2*k);const p=o.getContext('2d');p.scale(k,k);pinta(p,l,m,m,r,ouro,letra);figuras.set(id,o)}
 g.globalAlpha=al;g.drawImage(o,x-m,y-m,m*2,m*2);g.globalAlpha=1
 }
 function pinta(g,l,x,y,r,ouro,letra){
 const al=1,[t,claro]=tintas26[l]
 const forma=q=>{g.beginPath();if(l===0){g.moveTo(x,y-q*1.12);g.lineTo(x+q*1.02,y);g.lineTo(x,y+q*1.12);g.lineTo(x-q*1.02,y)}else if(l===1)g.arc(x,y,q*.98,0,7);else{g.moveTo(x-q*.86,y-q*.76);g.quadraticCurveTo(x,y-q*.98,x+q*.86,y-q*.76);g.lineTo(x+q*.86,y+q*.76);g.quadraticCurveTo(x,y+q*.98,x-q*.86,y+q*.76)}g.closePath()}
 if(l===2){g.fillStyle=ouro?'#8a5a12':t;g.fillRect(x+r*.62,y-r*.2,r*.24,r*2)}
 if(ouro){g.save();g.shadowColor='#f0b93a';g.shadowBlur=14;const f=g.createLinearGradient(x-r,y-r,x+r,y+r);f.addColorStop(0,'#fff3b8');f.addColorStop(.45,'#e2ab35');f.addColorStop(1,'#a56d14');g.fillStyle=f;forma(r*1.12);g.fill();g.restore();g.strokeStyle=t;g.lineWidth=2.6;forma(r*1.12);g.stroke()}
 else{g.fillStyle=t;forma(r);g.fill();g.strokeStyle=claro;g.lineWidth=1.2;g.globalAlpha=al*.7;forma(r*.8);g.stroke()}
 if(letra){g.globalAlpha=al;g.fillStyle=ouro?t:'#fff6dc';g.font='700 '+Math.round(r*(letra.length>1?.86:1.05))+'px Alegreya,Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText(letra,x,y+r*.06)}
 g.globalAlpha=1
 }
 // Cada coluna tem a sua roseta.
 function rosacea(l,p,letra,brilho,mancha){
 const x=C(l),y=yb,[t]=tintas26[l],r=(dedo?box.clientHeight<520?30:36:cel?26:32)*(1-p*.08)
 g.save();if(p>0||brilho>0){g.globalAlpha=.5*Math.max(p,brilho);g.fillStyle='#f2bd45';g.beginPath();g.arc(x,y,r+9,0,7);g.fill();g.globalAlpha=1}
 g.fillStyle='#fbf3dc';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.restore()
 g.fillStyle='#e0aa38';g.globalAlpha=Math.min(1,brilho*1.2);g.beginPath();g.arc(x,y,r-2,0,7);g.fill();g.globalAlpha=1
 g.strokeStyle='#c08a2c';g.lineWidth=3;g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.strokeStyle=t;g.lineWidth=cel?3:4;g.beginPath();g.arc(x,y,r-5,0,7);g.stroke()
 g.fillStyle='#c08a2c';for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.arc(x+Math.cos(a)*(r+2),y+Math.sin(a)*(r+2),2,0,7);g.fill()}
 if(mancha>0){g.globalAlpha=mancha;g.fillStyle='#2b1d17';for(const [a,b,q] of [[0,0,.5],[.5,.3,.2],[-.45,.4,.17],[.2,-.55,.14],[-.5,-.3,.12]]){g.beginPath();g.arc(x+a*r,y+b*r,q*r,0,7);g.fill()}g.globalAlpha=1}
 g.fillStyle=t;g.globalAlpha=.45;g.font='700 '+Math.round(r*.95)+'px Alegreya,Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText(letra,x,y+1);g.globalAlpha=1
 }
 function velas(x,y,v,now){
 for(let i=0;i<6;i++){const X=x+i*(cel?11:14),h=(cel?[9,12,15,15,12,9]:[12,16,20,20,16,12])[i],a=clamp(v*6-i,0,1);g.fillStyle='#c08a2c';g.fillRect(X-3,y,6,3);g.fillStyle='#fffaf0';g.fillRect(X-1.9,y-h,3.8,h);g.strokeStyle='#b99b62';g.lineWidth=.6;g.strokeRect(X-1.9,y-h,3.8,h)
 if(a>0){const f=(5+1.4*Math.sin(now*11+i*2))*(.4+.6*a);g.save();g.fillStyle='#f08a24';g.beginPath();g.ellipse(X,y-h-f,2.1,f,0,0,7);g.fill();g.fillStyle='#ffe9a0';g.beginPath();g.ellipse(X,y-h-f*.72,1.1,f*.5,0,0,7);g.fill();g.restore()}}
 }
 function desenha(now,dt,q){
 const letras=dedo?['','','']:['A','S','D'];g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,W,H);g.drawImage(folha,0,0,W,H)
 for(const a of [toque,borrao,selo])for(let i=0;i<3;i++)a[i]=Math.max(0,a[i]-dt*(a===toque?5:1.9))
 // Cabeçalho: capitular, verso em latim e as velas do fervor.
 const verso=partes17[q.parte][1],nome=partes17[q.parte][0],cap=verso[0].normalize('NFD')[0],cy=cel?24:26,s=cel?30:34
 g.fillStyle='#23507f';g.fillRect(20,cy-s/2,s,s);g.strokeStyle='#d9a441';g.lineWidth=2.4;g.strokeRect(21,cy-s/2+1,s-2,s-2);g.strokeStyle='#d9a44188';g.lineWidth=1;for(let i=0;i<4;i++){g.beginPath();g.arc(20+(i%2?s-6:6),cy-s/2+(i>1?s-6:6),4,0,7);g.stroke()}
 g.fillStyle='#f6d885';g.textAlign='center';g.textBaseline='middle';g.font='700 '+Math.round(s*.78)+'px Alegreya,Georgia,serif';g.fillText(cap,20+s/2,cy+2)
 g.textAlign='left';g.fillStyle='#2b1d17';let tam=cel?16:21;g.font='600 '+tam+'px Alegreya,Georgia,serif';const livre=W-20-s-(cel?96:130);while(g.measureText(verso.slice(1)).width>livre&&tam>11)g.font='600 '+(--tam)+'px Alegreya,Georgia,serif';g.fillText(verso.slice(1),24+s,cy-(cel?6:7));g.fillStyle='#a32b22';g.font='italic '+(cel?12:14)+'px Alegreya,Georgia,serif';g.fillText(nome,25+s,cy+(cel?11:13))
 velas(W-(cel?82:104),cy+12,q.fervor,now)
 // As rosetas ficam por baixo; as notas descem por cima delas.
 for(let l=0;l<3;l++){const f=q.press[l];if(f>0){const cw=(W-20)/3,b=g.createLinearGradient(0,yb,0,y0);b.addColorStop(0,'rgba(226,171,53,'+.42*f+')');b.addColorStop(1,'rgba(226,171,53,0)');g.fillStyle=b;g.fillRect(10+cw*l+3,y0+5,cw-6,yb-y0)}}
 for(let l=0;l<3;l++)rosacea(l,q.press[l],letras[l],selo[l],borrao[l])
 g.save();g.beginPath();g.rect(10,y0+5,W-20,H-y0);g.clip()
 for(const a of q.notes){
 const preso=a.len&&q.holds[a.l]===a,y=preso?yb:Y(a.t,now,q.travel);if(y<y0-30||y>H+30&&!a.len)continue
 const passou=a.done&&!preso,al=passou?clamp(1-(now-a.t-(a.len||0))*2.4,0,1)*(a.ok?.9:.35):clamp((y-y0+12)/40,0,1);if(al<=0)continue
 const x=C(a.l),r=R(),fim=passou&&a.ok?yb:y
 if(a.len){const y1=Math.max(y0-20,Y(a.t+a.len,now,q.travel));if(y1<fim&&!passou){g.globalAlpha=al;g.fillStyle=tintas26[a.l][0];g.beginPath();g.roundRect(x-r*.32,y1,r*.64,fim-y1,4);g.fill();g.fillStyle=preso?'#e2ab35':tintas26[a.l][1];g.fillRect(x-2,y1+3,4,fim-y1-3);g.globalAlpha=1}}
 nota(a.l,x,fim,r,a.gold||passou&&a.ok,al,letras[a.l])
 if(a.sil&&!passou){g.globalAlpha=al;g.fillStyle='#2b1d17';g.font='italic '+(dedo?19:cel?15:18)+'px Alegreya,Georgia,serif';g.textAlign='left';g.textBaseline='middle';g.fillText(a.sil,x+r*1.1+4,y+1);g.globalAlpha=1}
 }
 g.restore()
 // Poeira de ouro: sobe devagar, como incenso.
 for(const p of brasas){p.t+=dt;const u=p.t/p.d;if(u>=1)continue;g.globalAlpha=Math.sin(u*Math.PI)*.9;g.fillStyle=p.c;g.beginPath();g.arc(p.x+Math.sin(p.f+u*5)*7+p.u*u,p.y-p.v*u,p.r*(1-u*.4),0,7);g.fill()}
 g.globalAlpha=1;brasas=brasas.filter(p=>p.t<p.d)
 }
 return {fit,desenha,linha:e=>{const b=c.getBoundingClientRect();return clamp(Math.floor((e.clientX-b.left)/b.width*3),0,2)},
 acerto(l,ouro,forte){selo[l]=1;for(let i=0;i<(forte?18:9);i++)brasas.push({x:C(l)+(Math.random()-.5)*40,y:yb+(Math.random()-.5)*26,u:(Math.random()-.5)*60,v:26+Math.random()*(forte?70:42),r:1+Math.random()*2.2,d:.6+Math.random()*.7,t:0,f:Math.random()*6,c:['#e2ab35','#f6d885','#c08a2c'][i%3]})},
 erro(l){borrao[l]=1}}
}
