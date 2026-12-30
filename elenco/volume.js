// Roupa com volume: cada peça é pintada aberta, frente e costas, e enrolada em volta do corpo.
// Assim botões, gravata, cruz e galões acompanham o giro e, de perfil, ficam na beirada da frente.
;(function(E){
const {db,shade}=E,ink='#272329',linen='#fffbee',L0=64
const telas=new Map(),voltas=new Map()
let area=0
// Meia largura e meia profundidade do corpo em cada altura.
const medida=(lista,y)=>{
 if(y<=lista[0][0])return lista[0]
 for(let i=1;i<lista.length;i++)if(y<=lista[i][0]){const a=lista[i-1],b=lista[i],u=(y-a[0])/(b[0]-a[0]);return [y,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u]}
 return lista.at(-1)
}
function tela(id,S,pinta,costas,alto){
 const k=id+'|'+S+'|'+costas
 let t=telas.get(k)
 if(t){telas.delete(k);telas.set(k,t);return t}
 const c=document.createElement('canvas');c.width=Math.ceil(L0*2*S);c.height=Math.ceil((alto+14)*S)
 const g=c.getContext('2d',{willReadFrequently:true}),K=E.kit(g);g.scale(S,S);g.translate(L0,10)
 pinta(K,costas)
 t={w:c.width,h:c.height,d:new Uint32Array(g.getImageData(0,0,c.width,c.height).data.buffer)}
 telas.set(k,t);if(telas.size>150)telas.delete(telas.keys().next().value)
 return t
}
function volta(K,id,pinta,corpo,o,alto,curva=5){
 const px=K.px||2,S=px<1.2?2:3
 const giro=Math.atan2(Math.sin(o.angle),Math.cos(o.angle)),q=Math.round(Math.abs(giro)/Math.PI*24),lado=giro<0?-1:1,k=[id,S,q,q%24?lado:1].join('|')
 let r=voltas.get(k)
 if(r){voltas.delete(k);voltas.set(k,r)}
 else{
 const f=tela(id,S,pinta,false,alto),b=tela(id,S,pinta,true,alto),W=f.w,H=f.h+Math.ceil((curva+3)*S),img=new ImageData(W,H),out=new Uint32Array(img.data.buffer),th=q*Math.PI/24,ct=Math.cos(th),st=Math.sin(th),m=lado
 for(let j=0;j<H;j++){
 const y=j/S-10,[,w,d]=medida(corpo,y),A=Math.hypot(w*ct,d*st),cd=w*ct/A,sd=d*st/A,c=curva*Math.min(1,Math.max(0,y/alto))
 const i0=Math.max(0,Math.ceil((L0-A)*S)),i1=Math.min(W-1,Math.floor((L0+A)*S))
 for(let i=i0;i<=i1;i++){
 const s=Math.max(-1,Math.min(1,((i+.5)/S-L0)/A)),n=Math.sqrt(1-s*s),frente=n*cd+s*sd>=0,u=(s*cd-n*sd)*w*(frente?m:-m)
 const ty=Math.round((y-c*n+10)*S),tx=Math.round((u+L0)*S)
 if(ty<0||ty>=f.h||tx<0||tx>=W)continue
 let p=(frente?f:b).d[ty*W+tx]
 // Sombra chapada do lado oposto à luz.
 if(s*m<-.66)p=p&0xff000000|(p>>16&255)*.86<<16|(p>>8&255)*.84<<8|(p&255)*.86
 out[j*W+i]=p
 }}
 const a=document.createElement('canvas');a.width=W;a.height=H;a.getContext('2d').putImageData(img,0,0)
 r=document.createElement('canvas');r.width=W;r.height=H
 const g=r.getContext('2d'),R=1.15*S
 for(let i=0;i<12;i++)g.drawImage(a,Math.cos(i*Math.PI/6)*R,Math.sin(i*Math.PI/6)*R)
 g.globalCompositeOperation='source-in';g.fillStyle=ink;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';g.drawImage(a,0,0)
 r.S=S;voltas.set(k,r);area+=W*H
 while(area>18e6){const [v,x]=voltas.entries().next().value;voltas.delete(v);area-=x.width*x.height}
 }
 K.c.drawImage(r,-L0,-10,r.width/r.S,r.height/r.S)
}

// Corpos: [altura, meia largura, meia profundidade].
const ombro=[[-10,13,12],[-4,13.5,12.5],[0,23,16],[8,38,20],[14,40,22]]
const camisa=[...ombro,[62,35,23],[118,38.5,24.5]],vestido=[...ombro,[60,33,22],[80,29,20],[96,34,25],[217,53,42]]
const saia=[[70,29,20],[80,30,21],[100,36,26],[217,45,36]],batina=[...ombro,[62,33,22],[84,30.5,21],[110,34,25],[254,48,38]]
const alva=[...ombro,[56,36,25],[89,33,24],[254,49,40]],sobre=[...ombro,[60,41,28],[139,48,36]]
const romana=[[-10,16,14],[-3,17,15],[2,30,18],[14,47,25],[50,43,28],[106,42,29],[160,45,31]]
const gotica=[[-10,16,14],[-3,17,15],[4,32,20],[20,48,29],[50,63,36],[77,71,41],[84,63,40],[187,63,40]].map(([y,w,d])=>[y,Math.min(w,63),d])
const dalma=[[-10,16,14],[-3,17,15],[2,30,18],[14,46,25],[62,41,29],[166,47,35]],ombros=[[-10,16,14],[0,34,22],[14,50,31],[80,53,36],[120,48,38]]
const cheio=(P,h,cor)=>P('M-70 -12 H70 V'+h+' H-70Z',cor,null)

function blusa(K,p,costas){
 const {path:P,line:L,oval:O,at:A}=K,t=p.traje,c=db.tecido[p.tecido],dress=t===7||t===11,vest=[2,3,4,8,9].includes(t),pano=vest?linen:c
 cheio(P,dress?217:117,pano)
 K.c.clearRect(-80,-14,160,costas?8:9)
 if(!costas){K.c.save();K.c.globalCompositeOperation='destination-out';P('M-12 -8 L0 '+(p.gola===1||p.gola===2?6:13)+' L12 -8Z','#000',null);K.c.restore()}
 if(dress){
 for(let x of [-46,-33,-18,-6,8,21,34,47])L('M'+x*.62+' 92 L'+x+' 217',shade(c,-22),1.5)
 L('M-70 208 H70',shade(c,-25),1.6)
 }else if(!vest)L('M-70 110 H70',shade(pano,-26),1.3)
 if(t===5||t===10)for(let y=0;y<116;y+=11){L('M-70 '+y+' h140',shade(c,-39),2.1)}
 if(t===5)for(let x=-66;x<70;x+=12)L('M'+x+' -10 V116',shade(c,44),2)
 if(t===11)for(let y=16;y<214;y+=19)for(let x=-60;x<62;x+=18)K.star(x+(y%2)*8,y,4,'#fff2c3a0',5)
 if(costas)L('M-70 19 H70',shade(pano,-26),1.5)
 else{
 if(!dress)L('M0 1 V116',shade(pano,-50),1.4)
 for(let y=26;y<(dress?72:108);y+=14)O(dress?0:2,y,1.45,1.45,linen,ink,.7)
 if(p.gola===1)P('M-7 8 L7 8 L3 19 L8 79 L0 92 L-8 79 L-3 19Z',db.base[p.base])
 if(p.gola===2)P('M-21 3 Q0 24 21 1 Q17 21 0 23 L10 60 L-4 51 L-6 20Z',db.base[p.base])
 if(p.gola>2){L('M-14 2 Q-8 33 0 34 Q11 27 15 2','#b08943',2);if(p.gola===3)E.cruz(K,0,39,.85,'#8c6424')}
 if([0,1,5].includes(t))L('M10 34 H29 L27 50 L18 54 L10 50Z M10 38 H28',shade(c,-51),1.3)
 }
 if(vest){
 if(costas){P('M-70 -6 H70 V121 H-70Z',c,null);L('M0 15 V118',shade(c,-33),1.5);if(t!==4)L('M-70 26 H70',shade(c,-26),1.3)}
 else for(let j of [-1,1])A(0,0,()=>{
 P('M15 -5 H70 V121 H10 L1 113 V65Z',c)
 if(t===2||t===9)P('M14 -6 L30 5 L19 14 L28 18 L2 69Z',shade(c,19),ink,1.45)
 L('M12 90 H32 V96 H13Z',shade(c,-50),2)
 },0,j,1)
 if(!costas)for(let y=73;y<112;y+=15)O(6,y,2.3,2.3,'#b5985f',ink,1)
 }
 if(!costas&&!dress&&p.gola!==2)for(let j of [-1,1])A(0,0,()=>P('M12 -7 L22 0 L13 18 L0 8Z',pano,ink,1.45),0,j,1)
 if(costas&&!dress&&!vest)P('M-22 -8 H22 V3 Q0 8 -22 3Z',shade(pano,-10),ink,1.2)
 if(dress)P('M-70 77 H70 V86 H-70Z',db.base[p.base],ink,1)
}
function pregas(K,p){const c=db.base[p.base];cheio(K.path,217,c);for(let x of [-46,-30,-14,1,16,31,47])K.line('M'+x*.68+' 92 L'+x+' 215',shade(c,-20),1.5);K.line('M-70 208 H70',shade(c,-20),1.4)}
function preta(K,costas){
 const {path:P,line:L,oval:O}=K
 cheio(P,252,'#30303b');L('M-70 82 H70 M-70 89 H70','#161721',2)
 L('M-22 100 L-30 250 M-10 108 L-16 250 M14 108 L24 250 M30 100 L42 250','#464552',2)
 if(costas)L('M0 -4 V82 M-22 40 Q-15 66 -17 80 M22 40 Q15 66 17 80 M-5 91 L-8 250 M5 91 L8 250','#1b1a24',1.5)
 else{L('M0 -4 V252','#161721',1.6);for(let y=12;y<250;y+=9)O(3,y,1.8,1.8,'#5a5864','#15141b',.7)}
}
function branca(K,h){
 const {path:P,line:L,oval:O}=K
 cheio(P,h,linen)
 for(let x=-58;x<64;x+=15)L('M'+x*.7+' '+h*.3+' L'+x+' '+(h-26),'#cfc9ba',1.5)
 L('M-70 '+(h-22)+' H70 M-70 '+(h-18)+' H70','#aa9672',1.45);for(let x=-66;x<68;x+=7)O(x,h-8,2.5,4.3,null,'#c4b79e',1.2)
}
function cordao(K,costas){
 const L=K.line
 L('M-70 82 H70','#776545',6.4);L('M-70 82 H70','#f6e4b7',4.2)
 if(!costas)for(let [x,y] of [[14,160],[6,150]]){L('M12 84 Q'+(x+5)+' 112 '+x+' '+y,'#776545',5);L('M12 84 Q'+(x+5)+' 112 '+x+' '+y,'#f6e4b7',3);K.path('M'+(x-2)+' '+y+' l-3 13 h10 l-3 -13Z','#c29a54','#75552e',1)}
}
const roxa=K=>{for(let j of [-1,1])K.at(0,0,()=>{K.path('M9 -8 L22 -4 L25 122 L8 122Z','#674573');E.cruz(K,16,103,.91,'#eed294')},0,j,1)}
E.roupas={
 blusa:(K,p,o)=>{const d=p.traje===7||p.traje===11;volta(K,['b',p.traje,p.tecido,p.base,p.gola].join(),(k,c)=>blusa(k,p,c),d?vestido:camisa,o,d?218:122,d?7:4)},
 saia:(K,p,o)=>volta(K,'s'+p.base,(k,c)=>{k.c.save();k.c.beginPath();k.c.rect(-80,76,160,150);k.c.clip();pregas(k,p);k.c.restore()},saia,o,218,7),
 batina:(K,o)=>volta(K,'batina',preta,batina,o,254,8),
 alva:(K,o)=>volta(K,'alva',k=>branca(k,252),alva,o,254,8),
 sobrepeliz:(K,o)=>volta(K,'sobre',k=>branca(k,137),sobre,o,139,6),
 cordao:(K,o)=>volta(K,'cordao',cordao,alva,o,178,5),
 amito:(K,o)=>volta(K,'amito',(k,c)=>{k.path('M-44 -12 H44 V9 L23 20 Q0 10 -23 20 L-44 9Z',linen,ink,1.5);if(!c)k.line('M-25 13 Q-8 20 24 73 M22 13 Q7 19 -23 75','#b5ae9c',2.5)},alva,o,80,3),
 estola:(K,o)=>volta(K,'estola'+o.cor,(k,c)=>c||E.peca(k,4,o),alva,o,156,4),
 roxa:(K,o)=>volta(K,'roxa',(k,c)=>c||roxa(k),batina,o,126,4),
 casula:(K,o)=>{const n=db.casula[o.modelo||0].corte==='romana';volta(K,'casula'+(o.modelo||0)+','+o.cor,(k,c)=>E.casula(k,{...o,back:c,tela:true}),n?romana:gotica,o,192,6)},
 dalmatica:(K,o)=>volta(K,'dalma'+[o.modelo,o.cor,o.sub],(k,c)=>E.dalmatica(k,{...o,back:c,tela:true}),dalma,o,178,6),
 umeral:(K,o)=>volta(K,'umeral'+o.cor,(k,c)=>E.umeral(k,{...o,back:c}),ombros,o,120,4)
}
E.volta=volta
})(Elenco)
