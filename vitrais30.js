// Vitrais: pinturas sacras cortadas em vidro, fundo claro de losangos e cores suaves. O jogador também pode pôr as suas imagens.
const atlas30=new Image(),fotos30=new Map(),letreiro30=['MATER DEI','COR IESV','S. IOSEPH','S. MICHAEL','MATER DOLOROSA','S. PETRVS','S. FRANCISCVS','S. TERESIA','S. IOANNES','NATIVITAS','CRVX AVE','ANNVNTIATIO','CENA DOMINI']
const minhas30=()=>(s.ch.vitrais30||[])
// Quando uma imagem termina de carregar, os vidros que esperavam por ela são pintados outra vez.
function repinta30(){
 let mudou=false
 for(const v of vidros19.values())if(v.espera&&v.espera()){const c=v.map.image,g=c.getContext('2d');v.espera=null;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);v.pinta(g);v.map.needsUpdate=true;ladrilhos19.delete(v);mudou=true}
 if(!mudou)return
 dirty=true;if(studio)render11();else if(room&&!cinema)rebuild()
}
atlas30.onload=()=>repinta30();atlas30.src='arte48-5.webp'
function foto30(id){
 let f=fotos30.get(id);if(f)return f.c
 f={c:null};fotos30.set(id,f)
 photo14(id).then(b=>b&&createImageBitmap(b)).then(im=>{if(im){f.c=vidraca30(im);im.close();repinta30()}}).catch(e=>console.warn('Vitral sem imagem',e))
 return null
}
// Corta uma foto em pedaços de vidro de cor parecida, com chumbo nas divisas.
function vidraca30(im){
 const w=90,h=112,W=360,H=448,c=document.createElement('canvas'),m=document.createElement('canvas');c.width=W;c.height=H;m.width=w;m.height=h
 const g=c.getContext('2d'),q=m.getContext('2d',{willReadFrequently:true}),k=Math.max(W/im.width,H/im.height),a=im.width*k,b=im.height*k
 g.drawImage(im,(W-a)/2,Math.min(0,(H-b)*.3),a,b);q.imageSmoothingQuality='high';q.drawImage(c,0,0,w,h)
 const d=q.getImageData(0,0,w,h),p=d.data,S=15,C=[],M=new Int16Array(w*h)
 for(let y=S/2;y<h;y+=S)for(let x=S/2;x<w;x+=S){const X=x|0,Y=y|0,i=(Y*w+X)*4;C.push([p[i],p[i+1],p[i+2],X,Y])}
 for(let v=0;v<7;v++){
 const D=new Float32Array(w*h).fill(1e9)
 C.forEach((e,n)=>{for(let y=Math.max(0,e[4]-S*1.4|0);y<Math.min(h,e[4]+S*1.4);y++)for(let x=Math.max(0,e[3]-S*1.4|0);x<Math.min(w,e[3]+S*1.4);x++){const j=y*w+x,i=j*4,t=(p[i]-e[0])**2+(p[i+1]-e[1])**2+(p[i+2]-e[2])**2+((x-e[3])**2+(y-e[4])**2)*14;if(t<D[j]){D[j]=t;M[j]=n}}})
 const Z=C.map(()=>[0,0,0,0,0,0]);for(let j=0;j<w*h;j++){const z=Z[M[j]],i=j*4;z[0]+=p[i];z[1]+=p[i+1];z[2]+=p[i+2];z[3]+=j%w;z[4]+=j/w|0;z[5]++}
 Z.forEach((z,n)=>{if(z[5])C[n]=z.slice(0,5).map(u=>u/z[5])})
 }
 const o=q.createImageData(w,h),r=q.createImageData(w,h)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 const j=y*w+x,i=j*4,e=C[M[j]],borda=x<w-1&&M[j]!==M[j+1]||y<h-1&&M[j]!==M[j+w]
 // O meio da imagem, onde costuma ficar o rosto, recebe menos chumbo.
 const perto=Math.hypot((x/w-.5)/.24,(y/h-.34)/.2),livre=clamp((perto-1)*3,0,1)
 for(let n=0;n<3;n++)o.data[i+n]=e[n];o.data[i+3]=75*livre
 r.data[i]=30;r.data[i+1]=23;r.data[i+2]=20;r.data[i+3]=borda?255*livre:0
 }
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'
 for(const z of [o,r]){q.clearRect(0,0,w,h);q.putImageData(z,0,0);g.drawImage(m,0,0,W,H)}
 g.globalCompositeOperation='soft-light';g.fillStyle='rgba(255,236,196,.35)';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'
 return c
}
// Painel pintado: fonte, com arco redondo em cima e filete dourado.
function painel30(g,fonte,x,y,w,h,ouro,arco=true){
 const r=arco?w/2:0,via=f=>{g.beginPath();g.moveTo(x-f,y+h+f);g.lineTo(x-f,y+r-(arco?0:f));if(arco)g.arc(x+w/2,y+r,r+f,Math.PI,0);else g.lineTo(x+w+f,y-f);g.lineTo(x+w+f,y+h+f);g.closePath()}
 g.save();via(0);g.clip();const [im,sx,sy,sw,sh]=fonte,k=Math.min(sw/w,sh/h),a=w*k,b=h*k;g.drawImage(im,sx+(sw-a)/2,sy+Math.min(sh-b,(sh-b)*.2),a,b,x,y,w,h);g.restore()
 via(4);g.lineWidth=8;g.strokeStyle=ouro;g.stroke();for(const f of [0,8]){via(f);g.lineWidth=2.6;g.strokeStyle=chumbo19;g.stroke()}
}
const cena30v=i=>{const w=atlas30.naturalWidth/4,h=atlas30.naturalHeight/4;return [atlas30,i%4*w+5,Math.floor(i/4)*h+5,w-10,h-10]}
const tom30=(c,q)=>'#'+new T.Color(c).lerp(new T.Color(q>0?'#ffffff':'#1c1410'),Math.abs(q)).getHexString()
// Pomba do Espírito Santo, de asas abertas, descendo. Pena por pena. Cabe num círculo de raio 40.
function pomba30(g,fio=1){
 const pena=(x,y,a,l,w,c)=>{g.save();g.translate(x,y);g.rotate(a);const f=g.createLinearGradient(0,0,0,-l);f.addColorStop(0,c);f.addColorStop(.75,tom30(c,.35));f.addColorStop(1,tom30(c,-.1));g.fillStyle=f;const p=new Path2D(`M0 0 C${-w} ${-l*.25} ${-w} ${-l*.8} 0 ${-l} C${w} ${-l*.8} ${w} ${-l*.25} 0 0Z`);g.fill(p);g.lineWidth=.62*fio;g.strokeStyle='#5d4632';g.stroke(p);g.restore()}
 g.lineJoin='round'
 for(const [a,l] of [[-.5,19],[.5,19],[-.27,22],[.27,22],[0,23]])pena(0,-6,a,l,3.1,'#e6d9bd')
 for(const j of [-1,1]){
 for(let i=0;i<9;i++)pena(j*(5+i*1.5),2-i*1.15,j*(2.28-i*.165),19+i*2.35-(i>6?(i-6)*1.5:0),2.7,'#e9ddc3')
 for(let i=0;i<7;i++)pena(j*(4+i*1.7),1-i*1.3,j*(2.1-i*.16),11+i*1.05,2.3,'#f2e9d3')
 for(let i=0;i<5;i++)pena(j*(3+i*1.8),0-i*1.4,j*(1.95-i*.15),6.4+i*.5,1.9,'#fbf5e4')
 }
 const f=g.createRadialGradient(-2,2,1,0,3,15);f.addColorStop(0,'#fffaf0');f.addColorStop(1,'#d9cbae');g.fillStyle=f
 const c=new Path2D('M0 -11 C6 -9 8 0 6 7 C5.4 10 4.6 12 4.4 14.5 C4.4 18 2.6 20 0 20 C-2.6 20 -4.4 18 -4.4 14.5 C-4.6 12 -5.4 10 -6 7 C-8 0 -6 -9 0 -11Z');g.fill(c);g.lineWidth=.8*fio;g.strokeStyle='#5d4632';g.stroke(c)
 g.fillStyle='#c08a35';const b=new Path2D('M-1.5 19.6 L0 23.6 L1.5 19.6Z');g.fill(b);g.stroke(b);g.fillStyle='#3a2a1e';for(const j of [-1,1]){g.beginPath();g.arc(j*2.5,16.4,.62,0,7);g.fill()}
}
// Cada vitral: orla, fundo de losangos quase sem cor e a figura.
pintaVitral19=function(g,W,H,desenho,cores,i){
 const cx=W/2,R=W/2,rnd=(a,b)=>{const v=Math.sin(a*127.1+b*311.7+i*74.7)*43758.5453;return v-Math.floor(v)},[claro,ouro,medio,fundo,palido]=cores
 const linha=(w=2.4)=>{g.lineWidth=w;g.strokeStyle=chumbo19;g.stroke()},disco=(x,y,r,c,w=2.6)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill();if(w)linha(w)}
 const rel=(x,y,r,c)=>{const q=g.createRadialGradient(x-r*.3,y-r*.35,r*.1,x,y,r*1.15);q.addColorStop(0,tom30(c,.3));q.addColorStop(.6,c);q.addColorStop(1,tom30(c,-.35));return q}
 g.lineJoin='round';g.fillStyle=palido;g.fillRect(0,0,W,H)
 // Losangos: vidro antigo, claro, com um ou outro pedaço de cor.
 const q=W/(desenho?6:4.5),a=q*1.35
 for(let y=-1;y<H/(a/2)+2;y++)for(let x=-1;x<9;x++){
 const X=x*q+(y%2?q/2:0),Y=y*a/2,v=rnd(x,y);g.beginPath();g.moveTo(X,Y-a/2);g.lineTo(X+q/2,Y);g.lineTo(X,Y+a/2);g.lineTo(X-q/2,Y);g.closePath()
 g.fillStyle=tom30(desenho&&desenho!==6?(v<.52?fundo:v<.81?medio:v<.93?ouro:'#913d35'):v<.62?palido:v<.84?claro:v<.93?medio:ouro,(rnd(y,x+7)-.5)*.32);g.fill();linha(desenho?4:2)
 if(!desenho||v>.3){const e=q*.1;g.fillStyle='rgba(122,92,48,.42)';for(let k=0;k<4;k++){g.beginPath();g.ellipse(X+Math.cos(k*Math.PI/2)*e,Y+Math.sin(k*Math.PI/2)*e*1.2,e*.72,e*.72,0,0,7);g.fill()}}
 }
 const o=W*.105,util=W-2*o-W*.09,x0=(W-util)/2,base=H-o-W*.05
 const quadra=(x,y,r,cor)=>{const lobos=(q,c,w)=>{for(const z of [1,0]){for(let k=0;k<4;k++){const A=k*Math.PI/2;g.beginPath();g.arc(x+Math.cos(A)*r*.46,y+Math.sin(A)*r*.46,r*q,0,7);if(z){g.lineWidth=w*2;g.strokeStyle=chumbo19;g.stroke()}else{g.fillStyle=c;g.fill()}}}g.fillStyle=c;g.fillRect(x-r*.46,y-r*.46,r*.92,r*.92)};lobos(.57,ouro,2.6);lobos(.47,rel(x,y,r,cor),2)}
 const flor=(x,y,r,n=8)=>{disco(x,y,r,rel(x,y,r,fundo));for(let k=0;k<n;k++){g.save();g.translate(x,y);g.rotate(k*2*Math.PI/n);const p=new Path2D(`M0 ${-r*.2} C${-r*.34} ${-r*.42} ${-r*.26} ${-r*.8} 0 ${-r*.93} C${r*.26} ${-r*.8} ${r*.34} ${-r*.42} 0 ${-r*.2}Z`);g.fillStyle=rel(0,-r*.55,r*.45,k%2?palido:ouro);g.fill(p);g.lineWidth=2.2;g.strokeStyle=chumbo19;g.stroke(p);g.restore()}disco(x,y,r*.22,rel(x,y,r*.22,ouro),2.2)}
 const cruz=(x,y,r)=>{disco(x,y,r,rel(x,y,r,fundo));disco(x,y,r*.86,rel(x,y,r,medio),2);for(let k=0;k<4;k++){g.save();g.translate(x,y);g.rotate(k*Math.PI/2);const p=new Path2D(`M${-r*.09} ${-r*.1} L${-r*.12} ${-r*.5} C${-r*.2} ${-r*.6} ${-r*.34} ${-r*.55} ${-r*.3} ${-r*.7} C${-r*.2} ${-r*.74} ${-r*.12} ${-r*.7} 0 ${-r*.84} C${r*.12} ${-r*.7} ${r*.2} ${-r*.74} ${r*.3} ${-r*.7} C${r*.34} ${-r*.55} ${r*.2} ${-r*.6} ${r*.12} ${-r*.5} L${r*.09} ${-r*.1}Z`);g.fillStyle=rel(0,-r*.5,r*.5,ouro);g.fill(p);g.lineWidth=2.2;g.strokeStyle=chumbo19;g.stroke(p);g.restore()}disco(x,y,r*.17,rel(x,y,r*.17,'#8f3036'),2)}
 const miudo=(y,r,k)=>k%2?flor(cx,y,r,6):cruz(cx,y,r)
 if(desenho===1||desenho===2){
 const r=util*.46,n=Math.max(1,Math.floor((H-W*.35)/(r*2.35)));for(let k=0;k<n;k++){const y=H*.53+(k-(n-1)/2)*r*2.35;desenho===1?cruz(cx,y,r):flor(cx,y,r)}
 }
 if((desenho===3||desenho===5)&&atlas30.naturalWidth){
 const n=desenho===5?9+i%7:i%9,l=W*.815,h=Math.min(l*1.53,H-W*.32),t=Math.max(.135*W,(H-h)*.53)
 if(t>.48*W)flor(cx,t*.58,Math.min(t*.38,.26*W),10)
 g.drawImage(...cena30v(n),cx-l/2,t,l,h)
 for(const j of [t,t+h]){g.fillStyle=chumbo19;g.fillRect(o,j-7,W-o*2,14);g.fillStyle=ouro;g.fillRect(o,j-3,W-o*2,6)}
 const r=H-o-t-h
 if(r>W*.33)for(let b=-1;b<=1;b++)flor(cx+b*W*.25,t+h+r*.56,W*(b?.086:.12))
 }else if(desenho===3||desenho>4){
 const meu=desenho===6,lista=minhas30(),im=meu?lista.length?foto30(lista[i%lista.length]):null:atlas30.naturalWidth?atlas30:null
 const n=desenho===5?9+i%7:i%9,faixa=meu?0:W*.135,topo=W*.2,alt=Math.min(util*(desenho===5?1.24:1.42),base-faixa-topo),y=Math.max(topo,(base-faixa-alt)*(H>W*2.2?.56:.9))
 if(im){
 painel30(g,meu?[im,0,0,im.width,im.height]:cena30v(n),x0,y,util,alt,ouro)
 if(faixa){const Y=y+alt+W*.05;g.fillStyle=palido;g.fillRect(x0-6,Y,util+12,faixa*.8);g.strokeStyle=chumbo19;g.lineWidth=2.6;g.strokeRect(x0-6,Y,util+12,faixa*.8);g.fillStyle='#4a3218';g.textAlign='center';g.textBaseline='middle';g.font='600 '+W*.078+'px Georgia,serif';g.fillText(letreiro30[n],cx,Y+faixa*.43,util)}
 const resto=H-o-(y+alt+faixa);if(resto>W*.42)miudo(y+alt+faixa+resto*.52,Math.min(W*.19,resto*.36),i)
 if(y>W*.62)miudo(y*.6,Math.min(W*.17,y*.24),i+1)
 }else cruz(cx,H*.5,util*.44)
 }
 if(desenho===4){
 // Símbolos da fé, em ouro e branco, dentro de um quadrilóbulo.
 const y=H*.53,k=W/100,j=i%8,D=(c,d,w=1.7)=>{g.save();g.translate(cx,y);g.scale(k*1.02,k*1.02);const p=new Path2D(d);if(c){const f=g.createLinearGradient(-20,-24,16,24);f.addColorStop(0,tom30(c,.42));f.addColorStop(.5,c);f.addColorStop(1,tom30(c,-.34));g.fillStyle=f;g.fill(p)}g.lineWidth=w/k;g.strokeStyle=chumbo19;g.stroke(p);g.restore()},ou='#d3a548',br='#efe6d0',ve='#9c3a3a'
 quadra(cx,y,41*k,j===6||j===1?medio:fundo)
 g.save();g.translate(cx,y);g.strokeStyle='rgba(240,208,130,.5)';g.lineWidth=1.3;for(let a=0;a<32;a++){g.rotate(Math.PI/16);g.beginPath();g.moveTo(0,-15*k);g.lineTo(0,-(a%2?31:26)*k);g.stroke()}g.restore()
 if(j===0){disco(cx,y-15*k,8.6*k,rel(cx,y-15*k,9*k,br),2);D(null,'M0 -21 V-9.5 M-4.6 -16.5 H4.6',1.1);D(ou,'M-13 -4 C-10 -2 10 -2 13 -4 C13 8 8 13 3 14 L2.4 17 C5 18 5 20 2.4 21 L4 24 C9 25 12 26 12 28 H-12 C-12 26 -9 25 -4 24 L-2.4 21 C-5 20 -5 18 -2.4 17 L-3 14 C-8 13 -13 8 -13 -4Z');D(null,'M-12 2 C-6 5 6 5 12 2',1)}
 if(j===1){g.save();g.translate(cx,y+1*k);g.scale(k*.72,k*.72);pomba30(g,1.3);g.restore()}
 if(j===2){D(ou,'M-7 -13 C-8 -20 -3 -21 -2 -28 C2 -24 3 -22 3 -20 C5 -21 5 -23 5 -25 C9 -20 8 -16 7 -12 C4 -9 -4 -9 -7 -13Z');D(ve,'M0 23 C-14 12 -23 2 -18 -8 C-14 -15 -4 -14 0 -7 C4 -14 14 -15 18 -8 C23 2 14 12 0 23Z');D(null,'M-19 1 C-10 7 10 9 19 0 M-19 4 C-8 11 10 11 18 4',1.2);D(ou,'M-1.3 -20 H1.3 V-16 H5 V-13.6 H1.3 V-7 H-1.3 V-13.6 H-5 V-16 H-1.3Z',1)}
 if(j===3){D(br,'M-19 20 V17 L-16 16 V-4 L-19 -5 V-8 H-9 L0 8 L9 -8 H19 V-5 L16 -4 V16 L19 17 V20 H8 V17 L10.5 16 V1 L1 17 H-1 L-10.5 1 V16 L-8 17 V20Z');D(ou,'M-14 -12 L-17 -24 L-9 -18 L-5 -26 L0 -19 L5 -26 L9 -18 L17 -24 L14 -12 C5 -10 -5 -10 -14 -12Z');for(const a of [-17,-5,5,17])disco(cx+a*k,y-(Math.abs(a)>9?25:27)*k,1.7*k,br,1)}
 if(j===4)for(const v of [-1,1]){g.save();g.translate(cx,y);g.rotate(v*.7);g.translate(-cx,-y);D(v>0?ou:'#c9ccca','M-1.9 24 V-7 C-9 -8 -11 -15 -7 -19 C-9 -25 -3 -29 0 -26 C3 -29 9 -25 7 -19 C11 -15 9 -8 1.9 -7 V11 H11 V15 H8 V18 H11 V22 H1.9 V24Z');D(null,'M0 -21 C-4 -21 -4 -13 0 -12 C4 -13 4 -21 0 -21Z',1);g.restore()}
 if(j===5){for(const [a,b] of [[-6,-4],[6,-4],[0,-10],[-10,-11],[10,-11],[0,2],[-5,-17],[5,-17],[0,9]])disco(cx+a*k,y+b*k,4.9*k,rel(cx+a*k,y+b*k,5*k,'#6a3b62'),1.6);D('#5d7a4c','M0 -19 C4 -26 11 -30 17 -26 C22 -22 19 -18 14 -18 C14 -14 8 -13 5 -16 C3 -16 1 -17 0 -19Z');for(const v of [-1,1])D(ou,`M${v*2} 24 C${v*12} 22 ${v*21} 12 ${v*22} -3 M${v*22} -3 l${-v*3} 6 l${v*6} -1Z M${v*21} 5 l${-v*6} 3 l${v*4} 3Z M${v*17} 12 l${-v*7} 1 l${v*4} 5Z`,1.2)}
 if(j===6){D(null,'M13 -27 V22',2);D(ve,'M13 -26 C18 -29 22 -23 28 -26 V-14 C22 -11 18 -17 13 -14Z');D(br,'M-21 5 C-26 -8 -14 -14 -5 -11 C0 -13 3 -13 5 -13 C6 -19 11 -22 16 -19 C20 -17 23 -13 22 -11 C20 -9 17 -9 15 -8 C16 -1 13 5 10 7 L11 20 H7 L4 9 C-1 10 -6 10 -10 9 L-11 20 H-15 L-16 8 C-19 8 -20 7 -21 5Z');g.save();g.translate(cx,y);g.scale(k,k);g.lineWidth=.8;g.strokeStyle='#7d6a4e';for(let a=0;a<17;a++){const X=-17+a%6*4.3+(a/6|0)%2*2,Y=-8+(a/6|0)*5;g.beginPath();g.arc(X,Y,2,.5,5.2);g.stroke()}g.fillStyle='#3a2a1e';g.beginPath();g.arc(15,-15,.8,0,7);g.fill();g.beginPath();g.moveTo(20,-11.5);g.lineTo(17.5,-11);g.stroke();g.restore();g.beginPath();g.arc(cx+14*k,y-15*k,10*k,0,7);g.strokeStyle=ou;g.lineWidth=2.4;g.stroke()}
 if(j===7){g.font='600 '+27*k+'px Georgia,serif';g.textAlign='center';g.textBaseline='alphabetic';const f=g.createLinearGradient(0,y-14*k,0,y+12*k);f.addColorStop(0,'#f0d38c');f.addColorStop(1,'#b8842f');g.lineWidth=4;g.strokeStyle=chumbo19;g.strokeText('IHS',cx,y+9*k);g.fillStyle=f;g.fillText('IHS',cx,y+9*k);D(ou,'M-1.3 -28 H1.3 V-23.5 H5.5 V-21 H1.3 V-12 H-1.3 V-21 H-5.5 V-23.5 H-1.3Z',1);for(const a of [-1,0,1]){g.save();g.translate(cx,y);D(ou,`M0 27 L${a*7-1} 14 H${a*7+1}Z`,.9);g.restore()}}
 for(const b of [0,1]){const Y=b?H-o-W*.24:W*.42;if(Math.abs(Y-y)>W*.58)miudo(Y,W*.155,i+b)}
 }
 // Orla de folhas sobre vidro escuro, com cantos de ouro.
 const volta=f=>{g.beginPath();g.moveTo(f,H-f);g.lineTo(f,R);g.arc(cx,R,R-f,Math.PI,0);g.lineTo(W-f,H-f);g.closePath()}
 g.save();g.beginPath();g.rect(-2,-2,W+4,H+4);g.moveTo(o,H-o);g.lineTo(o,R);g.arc(cx,R,R-o,Math.PI,0);g.lineTo(W-o,H-o);g.closePath();g.clip('evenodd');g.fillStyle=fundo;g.fillRect(0,0,W,H)
 const passo=W*.17,peca=(x,y,ang,k)=>{g.save();g.translate(x,y);g.rotate(ang);g.fillStyle=k%2?tom30(fundo,.1):tom30(fundo,-.12);g.fillRect(-passo/2,-o/2,passo,o);g.strokeStyle=chumbo19;g.lineWidth=2;g.strokeRect(-passo/2,-o/2,passo,o);const p=k%2?new Path2D(`M${-passo*.36} 0 Q0 ${-o*.62} ${passo*.36} 0 Q0 ${o*.62} ${-passo*.36} 0Z`):new Path2D(`M${-o*.27} 0 L0 ${-o*.27} L${o*.27} 0 L0 ${o*.27}Z`);g.fillStyle=k%2?tom30(medio,.18):ouro;g.fill(p);g.lineWidth=1.5;g.stroke(p);g.restore()}
 const nl=Math.max(1,Math.round((H-R)/passo));for(let k=0;k<nl;k++)for(const x of [o/2,W-o/2])peca(x,R+(k+.5)*(H-R)/nl,Math.PI/2,k)
 const na=9;for(let k=0;k<na;k++){const A=Math.PI*(1+(k+.5)/na);peca(cx+Math.cos(A)*(R-o/2),R+Math.sin(A)*(R-o/2),A+Math.PI/2,k+1)}
 for(let k=0;k<5;k++)peca(W*(k+.5)/5,H-o/2,0,k);g.restore()
 volta(o);linha(3.4);volta(1.5);linha(3)
 // Vidro soprado: manchas leves e luz que varia de cima para baixo.
 for(let k=0;k<W*H/220;k++){g.fillStyle=k%2?'rgba(255,250,235,.05)':'rgba(40,24,20,.05)';g.beginPath();g.ellipse(rnd(k,3)*W,rnd(k,9)*H,1+rnd(k,5)*8,1+rnd(k,7)*3,rnd(k,1)*3,0,7);g.fill()}
}
const texAntes30=texVidro19
texVidro19=function(chave,W,H,pinta){
 const novo=!vidros19.has(chave),v=texAntes30(chave,W,H,pinta)
 if(novo){v.pinta=pinta;if(/^3,|^5,|^band,4/.test(chave)&&!atlas30.naturalWidth)v.espera=()=>atlas30.naturalWidth;const m=/^(?:6|band,5),.*@(.+)$/.exec(chave);if(m&&!fotos30.get(m[1])?.c)v.espera=()=>fotos30.get(m[1])?.c}
 return v
}
// Cada janela da igreja recebe a figura seguinte, para não repetir santos lado a lado.
const ordem30=new Map()
const pontoV30=new V()
function lugar30(x,z){pontoV30.set(x,0,z);if(transform12)pontoV30.applyMatrix4(transform12);return Math.round(pontoV30.x)+':'+Math.round(pontoV30.z)}
vitral19=function(w,H,i=0,d=taste()){
 if((d.pattern||0)>2||typeof i==='string'){if(!ordem30.has(i))ordem30.set(i,ordem30.size);i=ordem30.get(i)}
 const pal=Math.min(paleta19.length-1,d.glass||0),des=Math.min(6,d.pattern||0),voltas=des===3?9:des===5?7:8,q=des===6?((+i%(minhas30().length||1))+(minhas30().length||1))%(minhas30().length||1):des>2?((i%voltas)+voltas)%voltas:0,raz=Math.round((H+w/2)/w*8)/8,W=384
 return texVidro19([des,pal,q,raz].join()+(des===6&&minhas30().length?'@'+minhas30()[q]:''),W,Math.round(W*raz),g=>pintaVitral19(g,W,Math.round(W*raz),des,paleta19[pal],q))
}
// Bandeira da porta: meio círculo inteiro de vidro, sem madeira na frente do desenho.
function bandeira30(b,pal){
 const lista=minhas30(),id=b===5&&lista[0]
 return texVidro19(['band',b,pal].join()+(id?'@'+id:''),640,320,g=>{
 const [claro,ouro,medio,fundo,palido]=paleta19[pal],L=(w=4)=>{g.lineWidth=w;g.strokeStyle=chumbo19;g.stroke()},arco=(r,c,w)=>{g.beginPath();g.arc(320,320,r,Math.PI,0);g.closePath();if(c){g.fillStyle=c;g.fill()}if(w)L(w)},grad=(c,r)=>{const q=g.createRadialGradient(320,300,r*.1,320,320,r);q.addColorStop(0,tom30(c,.35));q.addColorStop(1,tom30(c,-.2));return q}
 g.lineJoin='round';g.fillStyle=fundo;g.fillRect(0,0,640,320)
 const n=18;for(let i=0;i<n;i++){const a=Math.PI*(1+i/n),c=Math.PI*(1+(i+1)/n);g.beginPath();g.arc(320,320,316,a,c);g.arc(320,320,270,c,a,true);g.closePath();g.fillStyle=tom30(i%2?fundo:medio,-.06);g.fill();L(3);const m=(a+c)/2;g.save();g.translate(320+293*Math.cos(m),320+293*Math.sin(m));g.rotate(m);const p=i%2?new Path2D('M-9 0L0 -9L9 0L0 9Z'):new Path2D('M0 -19Q15 0 0 19Q-15 0 0 -19Z');g.fillStyle=i%2?ouro:palido;g.fill(p);g.lineWidth=2;g.strokeStyle=chumbo19;g.stroke(p);g.restore()}
 const im=b===4?atlas30.naturalWidth&&atlas30:b===5?id&&foto30(id):null
 if(im){g.save();g.beginPath();g.arc(320,320,266,Math.PI,0);g.closePath();g.clip();if(b===4){const [_,x,y,w,h]=cena30v(13);g.drawImage(im,x,y+.26*h,w,h*.45,54,42,532,281)}else{const k=Math.max(532/im.width,266/im.height);g.drawImage(im,320-im.width*k/2,54-Math.max(0,im.height*k-266)*.22,im.width*k,im.height*k)}g.restore();arco(268,null,5);return}
 const raios=16;for(let i=0;i<raios;i++){const a=Math.PI*(1+i/raios),c=Math.PI*(1+(i+1)/raios);g.beginPath();g.moveTo(320,320);g.arc(320,320,268,a,c);g.closePath();g.fillStyle=tom30(i%2?palido:b?claro:medio,(i%3-1)*.05);g.fill();L(3)}
 arco(268,null,5)
 if(b===0||b===3){for(const [r,c] of [[176,null],[112,grad(ouro,112)],[92,grad(palido,92)],[40,grad(medio,40)]])arco(r,c,3.6);for(let i=0;i<8;i++){const a=Math.PI*(1+(i+.5)/8);g.beginPath();g.arc(320+222*Math.cos(a),320+222*Math.sin(a),17,0,7);g.fillStyle=i%2?ouro:fundo;g.fill();L(3)}return}
 g.beginPath();g.arc(320,196,118,0,7);g.fillStyle=ouro;g.fill();L(4);g.beginPath();g.arc(320,196,104,0,7);const q=g.createRadialGradient(320,180,10,320,196,106);q.addColorStop(0,'#f7edcf');q.addColorStop(.6,tom30(claro,.1));q.addColorStop(1,tom30(medio,-.1));g.fillStyle=q;g.fill();L(4)
 g.save();g.translate(320,196);g.strokeStyle='rgba(150,106,40,.55)';g.lineWidth=2.4;for(let i=0;i<40;i++){g.rotate(Math.PI/20);g.beginPath();g.moveTo(0,-54);g.lineTo(0,i%2?-98:-80);g.stroke()}
 const pinta=(d,c,w=3)=>{const p=new Path2D(d);if(c){const f=g.createLinearGradient(-60,-70,50,70);f.addColorStop(0,tom30(c,.4));f.addColorStop(.5,c);f.addColorStop(1,tom30(c,-.26));g.fillStyle=f;g.fill(p)}g.lineWidth=w;g.strokeStyle=chumbo19;g.stroke(p)}
 if(b===1)pinta('M-9 78 L-7 12 L-44 16 C-52 24 -58 12 -66 6 C-58 0 -52 -12 -44 -4 L-7 0 L-10 -40 C-20 -48 -8 -54 0 -64 C8 -54 20 -48 10 -40 L7 0 L44 -4 C52 -12 58 0 66 6 C58 12 52 24 44 16 L7 12 L9 78 C4 84 -4 84 -9 78Z','#c89a3e')
 else{g.scale(2.15,2.15);pomba30(g,1)}
 g.restore()
 })
}
/* Imagens do jogador */
async function guardaFoto30(f){
 const bitmap=await createImageBitmap(f),c=document.createElement('canvas'),k=Math.min(1,1000/Math.max(bitmap.width,bitmap.height));c.width=Math.max(1,Math.round(bitmap.width*k));c.height=Math.max(1,Math.round(bitmap.height*k));c.getContext('2d').drawImage(bitmap,0,0,c.width,c.height);bitmap.close()
 const id=crypto.randomUUID(),blob=await new Promise(ok=>c.toBlob(ok,'image/webp',.92));if(!blob)throw Error('image');await photo14(id,blob);return id
}
function painelFotos30(){
 const l=minhas30()
 return '<div class="opt11 fotos30"><strong>Suas imagens nos vitrais</strong><div class=grade30>'+l.map((id,i)=>'<span><canvas width=72 height=90 data-foto30="'+id+'" aria-label="Imagem '+(i+1)+'"></canvas><button type=button aria-label="Tirar a imagem '+(i+1)+'" onclick="tiraFoto30('+i+')">×</button></span>').join('')+'</div>'+(l.length<8?'<label class=photo14>'+(l.length?'Acrescentar outra imagem':'Escolher imagem do aparelho')+'<input type=file accept="image/*" multiple onchange="poeFoto30(this)"></label>':'')+'<small>'+(l.length>1?'Cada janela mostra uma imagem, nesta ordem. ':'')+'Até oito imagens. Elas ficam guardadas só neste navegador.</small></div>'
}
async function poeFoto30(input){
 try{const ids=[];for(const f of [...input.files].slice(0,8-minhas30().length))ids.push(await guardaFoto30(f));if(!ids.length)return;s.ch.vitrais30=[...minhas30(),...ids];save();studio?draw11():rebuild()}
 catch(e){input.value='';modal('Imagem indisponível',card('Não foi possível abrir ou guardar a imagem.','Tente um arquivo JPEG, PNG ou WebP.'))}
}
function tiraFoto30(i){s.ch.vitrais30=minhas30().filter((_,j)=>j!==i);save();studio?draw11():rebuild()}
const antesChoices30=choices11
choices11=function(){
 const h=antesChoices30.apply(this,arguments),d=taste(),tab=studio?.tab
 setTimeout(()=>{for(const c of document.querySelectorAll('canvas[data-foto30]')){const im=foto30(c.dataset.foto30);if(im)c.getContext('2d').drawImage(im,0,0,72,90);else setTimeout(()=>{const z=foto30(c.dataset.foto30);if(z&&c.isConnected)c.getContext('2d').drawImage(z,0,0,72,90)},600)}},30)
 return (tab==='finish'&&d.pattern===6)||(tab==='porta'&&d.bandeira===5)?h.includes('<div class=opt11><strong>Paredes')?h.replace('<div class=opt11><strong>Paredes',painelFotos30()+'<div class=opt11><strong>Paredes'):h+painelFotos30():h
}
