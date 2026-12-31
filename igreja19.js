// Vitrais pintados, janelas e portas com profundidade, e o interior que se vê pela porta aberta.
const nomesSantos19=['Maria Imaculada','São José','São Pedro','São Paulo','Santa Teresinha','São Francisco','Santo Antônio','São João']
const chumbo19='#1d1613',vidros19=new Map(),formas19=new Map()
// Cores de vidro antigo: claro, ouro, médio, fundo e pálido.
const paleta19=[
 ['#cfdcd8','#cfb67c','#a9bfc0','#7f9698','#ece8d8'],['#e2cdbd','#c9a052','#a8545a','#6e2d38','#efe4d0'],['#cfdac3','#c8a657','#6f9077','#36574a','#ebe8d2'],
 ['#c5d3dc','#caa456','#6a89a8','#33496e','#e9e6d8'],['#e6d3a4','#c8943f','#b9814a','#6d472b','#f1e7ca'],['#cfd8d2','#c9a14f','#8f4a50','#34506f','#ece5d1']]
// Cada vitral é pintado uma vez: borda, fundo de losangos, figura central e as linhas de chumbo.
function pintaVitral19(g,W,H,desenho,cores,i){
 const cx=W/2,r=W/2,rnd=(a,b)=>{const v=Math.sin(a*127.1+b*311.7+i*74.7)*43758.5453;return v-Math.floor(v)},linha=(w=3)=>{g.lineWidth=w;g.strokeStyle=chumbo19;g.stroke()},forma=(c,...p)=>{g.beginPath();p.forEach(([x,y],k)=>k?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=c;g.fill();linha()},curva=(c,d,w=3)=>{const p=new Path2D(d);g.fillStyle=c;if(c)g.fill(p);g.lineWidth=w;g.strokeStyle=chumbo19;g.stroke(p)},disco=(x,y,a,c,w=3)=>{g.beginPath();g.arc(x,y,a,0,7);g.fillStyle=c;g.fill();if(w)linha(w)}
 g.fillStyle=cores[0];g.fillRect(0,0,W,H);g.lineJoin='round'
 const q=desenho===0?W/4:W/6,claro=desenho>2
 for(let y=-1;y<H/(q*.75)+2;y++)for(let x=-1;x<8;x++){const X=x*q+(y%2?q/2:0),Y=y*q*.75,v=rnd(x,y);forma(claro?cores[v<.45?0:v<.75?3:2]:cores[Math.floor(v*4.99)],[X,Y-q*.75],[X+q/2,Y],[X,Y+q*.75],[X-q/2,Y])}
 const base=H-W*.12
 if(desenho===1||desenho===2){
 const passo=W*1.02,n=Math.max(1,Math.floor((H-W*.2)/passo))
 for(let k=0;k<n;k++){
 const y=H*.5+(k-(n-1)/2)*passo;disco(cx,y,W*.36,cores[3]);disco(cx,y,W*.3,cores[4])
 if(desenho===1){g.save();g.translate(cx,y);for(let a=0;a<4;a++){g.rotate(Math.PI/2);curva(cores[1],'M-6 0 L-'+W*.09+' -'+W*.27+' Q0 -'+W*.22+' '+W*.09+' -'+W*.27+' L6 0Z')}g.restore();disco(cx,y,W*.07,cores[0])}
 else{for(let a=0;a<8;a++){g.save();g.translate(cx,y);g.rotate(a*Math.PI/4);curva(cores[a%2?0:1],'M0 -6 Q-'+W*.12+' -'+W*.17+' 0 -'+W*.28+' Q'+W*.12+' -'+W*.17+' 0 -6Z');g.restore()}disco(cx,y,W*.065,cores[4])}
 }
 }
 if(desenho===3){
 // Santo de pé, sob um baldaquino, com o atributo que o identifica.
 const pele='#e9bd95',s=i%8,alt=Math.min(H*.76,W*2.95),y0=base-6,u=alt/300,X=x=>cx+x*u,Y=y=>y0-y*u,P=(c,d,w)=>{g.save();g.translate(cx,y0);g.scale(u,-u);const p=new Path2D(d);g.fillStyle=c;if(c)g.fill(p);g.lineWidth=(w||3)/u;g.strokeStyle=chumbo19;g.stroke(p);g.restore()}
 const [tunica,manto,cabelo,aureola]=[['#f4efe0','#2c62ad','#7a4a2c','#f0c755'],['#7c6a3f','#a9652f','#5d3a22','#f0c755'],['#2d6fa8','#e0a93a','#c9c4b8','#f3d47a'],['#2f7a55','#b23a35','#4b2f20','#f0c755'],['#5b3b27','#efe3c5','#efe3c5','#f3d47a'],['#6b4a2f','#7d5939','#4b2f20','#f0c755'],['#5d4030','#6d4a35','#4b2f20','#f0c755'],['#2f7a55','#b23a35','#a8682f','#f3d47a']][s]
 forma(cores[4],[W*.13,H*.985],[W*.13,y0-alt*.93],[W*.87,y0-alt*.93],[W*.87,H*.985]);curva(cores[1],'M'+W*.1+' '+(y0-alt*.9)+' Q'+cx+' '+(y0-alt*1.2)+' '+W*.9+' '+(y0-alt*.9)+' L'+W*.9+' '+(y0-alt*.96)+' Q'+cx+' '+(y0-alt*1.29)+' '+W*.1+' '+(y0-alt*.96)+'Z')
 disco(X(0),Y(258),39*u,aureola);P(tunica,'M-34 0 L-26 150 L-31 212 Q0 228 31 212 L26 150 L36 0Z')
 P(null,'M-12 4 L-8 150 M12 4 L8 150',2);P(manto,'M-31 214 Q-62 170 -54 6 L-26 0 L-14 120 L-10 222Z');P(manto,'M31 214 Q62 170 54 6 L24 0 L30 100 L10 222Z');P(manto,'M-46 120 Q0 78 44 128 L38 96 Q0 48 -48 86Z')
 P(cabelo,s===0||s===4?'M-29 214 Q-36 290 0 290 Q36 290 29 214 Q0 200 -29 214Z':'M-21 238 Q-27 286 0 287 Q27 286 21 238Z')
 P(pele,'M-15 250 Q-17 276 0 277 Q17 276 15 250 Q12 226 0 224 Q-12 226 -15 250Z',2.4);g.fillStyle='#4a2c1f';for(const x of [-6,6])g.fillRect(X(x)-1.6,Y(254),3.4,2.2);g.fillRect(X(-3),Y(236),6*u,1.8)
 if([1,2,3,5,7].includes(s)&&s!==7)P(cabelo,'M-14 243 Q-12 214 0 212 Q12 214 14 243 Q8 234 0 234 Q-8 234 -14 243Z',2.2)
 P(pele,'M-9 168 Q-8 196 0 200 Q8 196 9 168 Q0 160 -9 168Z',2.2)
 const lirio=x=>{P('#3f7a4d','M'+x+' 90 L'+(x+4)+' 90 L'+(x+3)+' 236 L'+x+' 236Z',2);for(const [a,b] of [[-9,222],[12,232],[1,250]])P('#fffbea','M'+(x+a)+' '+b+' l-9 14 l9 -4 l9 4Z',2)}
 if(s===0){P('#f0c755','M-46 16 Q0 -20 46 16 Q0 0 -46 16Z');for(let a=0;a<9;a++)disco(X(50*Math.cos(Math.PI*a/8)),Y(262+44*Math.sin(Math.PI*a/8)),4*u,'#fff3c0',1.5)}
 if(s===1||s===6)lirio(38);if(s===6)P('#8d2b33','M-44 150 h34 v44 h-34Z');if(s===2)P('#f3d47a','M34 110 h7 v72 h-7Z M26 182 h24 v22 h-24Z M20 112 h16 v14 h-16Z')
 if(s===3){P('#dfe6e8','M36 20 h9 v170 h-9Z');P('#c28a32','M22 190 h38 v9 h-38Z M37 199 h8 v30 h-8Z')}if(s===4)for(let a=0;a<7;a++)disco(X(-20+a*7),Y(150+(a%3)*12),9*u,a%2?'#d8566a':'#f1a3ac',2)
 if(s===5){P('#6d4326','M34 110 h6 v86 h-6Z M20 168 h34 v6 h-34Z');P('#fffbea','M-52 210 q-14 14 -26 4 q14 0 12 -14Z',2)}if(s===7){P('#e9b445','M26 150 h26 q0 26 -10 28 l0 14 h10 v5 h-26 v-5 h10 l0 -14 q-10 -2 -10 -28Z')}
 }
 if(desenho===4){
 // Símbolos da fé dentro de uma mandorla.
 const y=H*.55,k=W/100,s=i%8,D=(c,d,w=3)=>{g.save();g.translate(cx,y);g.scale(k,k);const p=new Path2D(d);if(c){g.fillStyle=c;g.fill(p)}g.lineWidth=w/k;g.strokeStyle=chumbo19;g.stroke(p);g.restore()},ou='#f3c64e',br='#fff8e4',ve='#c23a40'
 g.save();g.translate(cx,y);for(let a=0;a<20;a++){g.rotate(Math.PI/10);forma(a%2?cores[1]:cores[4],[-7*k,-24*k],[0,-62*k],[7*k,-24*k])}g.restore();disco(cx,y,33*k,cores[3]);disco(cx,y,28*k,s===6?cores[4]:cores[0])
 if(s===0){D(ou,'M-13 -2 H13 Q12 12 3 14 V20 L12 26 H-12 L-3 20 V14 Q-12 12 -13 -2Z');disco(cx,y-13*k,9*k,br);D(null,'M0 -19 V-7 M-5 -14 H5',2)}
 if(s===1)D(br,'M0 -20 L6 -8 Q22 -16 25 -2 Q14 2 8 8 L10 22 L0 15 L-10 22 L-8 8 Q-14 2 -25 -2 Q-22 -16 -6 -8Z')
 if(s===2){D(ve,'M0 22 Q-26 2 -18 -10 Q-8 -18 0 -6 Q8 -18 18 -10 Q26 2 0 22Z');D(ou,'M-6 -14 Q-6 -24 0 -27 Q6 -24 6 -14 Q0 -9 -6 -14Z');D(null,'M-15 0 Q0 10 15 -2',2.4)}
 if(s===3){D(br,'M-18 20 L-18 -8 L-9 -8 L0 6 L9 -8 L18 -8 L18 20 L11 20 L11 4 L0 18 L-11 4 L-11 20Z');D(ou,'M-13 -13 L-15 -25 L-7 -19 L0 -27 L7 -19 L15 -25 L13 -13Z')}
 if(s===4){for(const j of [-1,1]){g.save();g.translate(cx,y);g.rotate(j*.7);g.translate(-cx,-y);D(j>0?ou:'#dfe6e8','M-3 22 V-8 A9 9 0 1 1 3 -8 V22 H12 V14 H3 M-3 22 H3');g.restore()}}
 if(s===5){for(const [a,b] of [[-6,-4],[6,-4],[0,-12],[-10,-12],[10,-12],[0,4],[-5,-20],[5,-20]])disco(cx+a*k,y+b*k+4*k,5.4*k,'#7d3b83',2);D(ou,'M-24 22 Q-10 6 -2 12 M24 22 Q10 6 2 12');D('#3f8a55','M0 -22 Q12 -34 18 -20 Q8 -16 0 -22Z')}
 if(s===6){D(br,'M-20 6 Q-24 -10 -8 -10 L4 -10 Q6 -20 15 -18 Q23 -12 16 -6 L12 8 L10 20 H5 L4 10 H-10 L-12 20 H-17 L-17 8Z');D(ve,'M14 -22 L26 -24 V-14 L14 -13Z');D(null,'M14 -26 V16',2.6)}
 if(s===7){g.font='bold '+30*k+'px Georgia';g.textAlign='center';g.lineWidth=5;g.strokeStyle=chumbo19;g.strokeText('IHS',cx,y+12*k);g.fillStyle=ou;g.fillText('IHS',cx,y+12*k);D(ou,'M-1.6 -27 h3.4 v5 h5 v3 h-5 v7 h-3.4 v-7 h-5 v-3 h5Z',2)}
 for(let j=0;j<2;j++)if(j?H-y>W*.75:y>W*.95)disco(cx,j?H-W*.27:W*.42,W*.13,cores[1])
 }
 // Orla.
 const o=W*.085;g.save();g.beginPath();g.rect(0,0,W,H);g.moveTo(o,H-o);g.lineTo(o,r);g.arc(cx,r,r-o,Math.PI,0);g.lineTo(W-o,H-o);g.closePath();g.clip('evenodd')
 for(let y=0;y<H;y+=W*.16)for(const x of [0,W/2]){g.fillStyle=cores[(Math.round(y/(W*.16))+(x?1:0))%2?1:3];g.fillRect(x,y,W/2,W*.16);g.strokeStyle=chumbo19;g.lineWidth=2.4;g.strokeRect(x,y,W/2,W*.16)}g.restore()
 g.beginPath();g.moveTo(o,H-o);g.lineTo(o,r);g.arc(cx,r,r-o,Math.PI,0);g.lineTo(W-o,H-o);g.closePath();linha(4)
 // Irregularidades do vidro soprado.
 for(let k=0;k<W*H/160;k++){g.fillStyle=k%2?'rgba(255,255,255,.07)':'rgba(20,10,30,.09)';g.beginPath();g.ellipse(rnd(k,3)*W,rnd(k,9)*H,1+rnd(k,5)*7,1+rnd(k,7)*3,rnd(k,1)*3,0,7);g.fill()}
}
function texVidro19(chave,W,H,pinta){
 let v=vidros19.get(chave)
 if(!v){const c=document.createElement('canvas');c.width=W;c.height=H;pinta(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;v={map:t,mat:new T.MeshBasicMaterial({map:t,side:T.DoubleSide}),geos:new Map()};vidros19.set(chave,v);brilho19(v.mat)}
 return v
}
let escuro19=0
// De dia o vidro brilha para quem está dentro; à noite, para quem está fora.
function brilho19(m){const k=escuro19;if(room)m.color.setRGB(.98-.76*k,.96-.7*k,.92-.52*k);else m.color.setRGB(.6+1.15*k,.64+.74*k,.7+.22*k)}
function arco19(w,H,folga=0,n=16){const r=w/2+folga,p=[[-r,0],[-r,H]];for(let i=1;i<n;i++){const a=Math.PI*(1-i/n);p.push([Math.cos(a)*r,H+Math.sin(a)*r])}p.push([r,H],[r,0]);return p}
function geoVidro19(v,w,H){
 const k=[w,H].map(a=>a.toFixed(2)).join();let g=v.geos.get(k)
 if(!g){const sh=new T.Shape(arco19(w,H).map(([x,y])=>new T.Vector2(x,y)));g=new T.ShapeGeometry(sh);const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/(H+w/2));g.userData.finish=v.mat;v.geos.set(k,g)}
 return g
}
function vitral19(w,H,i=0,d=taste()){
 const pal=Math.min(paleta19.length-1,d.glass||0),des=Math.min(4,d.pattern||0),q=des>2?((i%8)+8)%8:0,raz=Math.round((H+w/2)/w*8)/8,W=des>2?224:160
 return texVidro19([des,pal,q,raz].join(),W,Math.round(W*raz),g=>pintaVitral19(g,W,Math.round(W*raz),des,paleta19[pal],q))
}
// Moldura de pedra: um perfil percorre o contorno do arco. Pontos do perfil: [afastamento da abertura, profundidade].
function moldura19(w,H,perfil,reto=false){
 const k=[w.toFixed(2),H.toFixed(2),perfil.join(),reto].join('|');let g=formas19.get(k);if(g)return g
 const linhas=perfil.map(([f,z])=>(reto?[[-w/2-f,0],[-w/2-f,H+f],[w/2+f,H+f],[w/2+f,0]]:arco19(w,H,f)).map(([x,y])=>[x,y,z])),n=linhas[0].length,pos=[]
 for(let i=0;i<linhas.length-1;i++)for(let j=0;j<n-1;j++){const a=linhas[i][j],b=linhas[i][j+1],c=linhas[i+1][j],d=linhas[i+1][j+1];pos.push(...a,...c,...b,...b,...c,...d)}
 g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();formas19.set(k,g);return g
}
const caixilho19=[[-.035,.04],[-.035,.075],[.0,.075],[.015,.06],[.11,.2],[.125,.2],[.125,.25],[.235,.25],[.235,.17],[.27,.17],[.27,0]]
function janela19(w,H,i=0){
 const v=vitral19(w,H,i),ferro=0x2d2522
 put(geoVidro19(v,w,H),0,0,.045,1,1,1,0xffffff)
 put(moldura19(w,H,caixilho19),0,0,0,1,1,1,trim,true)
 // Só travessas finas: nenhuma barra corta o desenho do vidro ao meio.
 for(let k=Math.max(2,Math.round(H/.95)),i=1;i<=k;i++)B(0,H*i/k,.06,w,.02,.02,ferro)
 // Peitoril inteiro com pingadeira, e fecho encaixado na moldura.
 put(peitoril28(w+.68),0,-.03,0,1,1,1,ivory11,true)
 fecho28(0,H+w/2+.03,.16,.29,.27,ivory11,.8)
}
// Perfis de pedra puxados de uma ponta à outra. Pontos do perfil: [saliência, altura].
function barra28(nome,larg,perfil){
 const k=nome+larg.toFixed(2);let g=formas19.get(k)
 if(!g){g=new T.ExtrudeGeometry(new T.Shape(perfil.map(([z,y])=>new T.Vector2(z,y))),{depth:larg,bevelEnabled:false});g.rotateY(-Math.PI/2);g.translate(larg/2,0,0);formas19.set(k,g)}
 return g
}
const peitoril28=l=>barra28('peitoril',l,[[0,.06],[.3,.03],[.36,.0],[.36,-.07],[.27,-.08],[.24,-.13],[.12,-.17],[.08,-.23],[0,-.25]])
// Cornija do portal, apoiada em duas mísulas.
function cornija28(f,portal){
 const l=portal?4.4:3.5,z=portal?.4:0
 put(barra28('cornija'+portal,l,[[-.02,.2],[z+.3,.16],[z+.36,.12],[z+.36,.05],[z+.27,.02],[z+.23,-.05],[z+.13,-.08],[z+.1,-.14],[-.02,-.14]]),0,4.12,.02+f,1,1,1,ivory11,true)
 if(!portal)for(const j of [-1,1])put(barra28('misula',.17,[[0,0],[.22,0],[.23,-.08],[.16,-.16],[.12,-.28],[.13,-.36],[.07,-.43],[0,-.46]]),j*1.6,3.99,.1+f,1,1,1,trim,true)
}
// Frontão: triângulo recuado, duas cornijas inclinadas e um medalhão no meio.
function frontao28(y,f,l,h){
 const w=l/2,c=.2;put(solido28('timpano'+l,[[-w+.1,0],[w-.1,0],[0,h-.06]],.3),0,y,.16+f,1,1,1,trim)
 put(solido28('rampa'+l,[[-w-.05,0],[-w+c*w/h*1.05,0],[0,h-c*1.05],[w-c*w/h*1.05,0],[w+.05,0],[w+.05,.07],[0,h+.1],[-w-.05,.07]],.7),0,y,.36+f,1,1,1,ivory11,true)
 C(0,y+h*.36,.34+f,h*.34,.07,h*.34,ivory11,true,Math.PI/2);cross(0,y+h*.36,.4+f,h*.24,gold)
}
// A mesma chamada que o jogo usava para as janelas.
window11=function(x,y,z,h,turn){const w=paneW11(),H=h-2.69+.22*(taste().pane||0);local12(x,y,z,turn,()=>janela19(w,H,lugar30(x,z)))}
rose11=function(x,y,z,k=1){
 const d=taste(),pal=Math.min(5,d.glass||0),v=texVidro19('rosa'+pal,320,320,g=>{
 const c=paleta19[pal];g.translate(160,160);g.fillStyle=c[3];g.fillRect(-160,-160,320,320);g.strokeStyle=chumbo19;g.lineJoin='round'
 const petala=(a,r0,r1,l,cor)=>{g.save();g.rotate(a);const p=new Path2D('M0 -'+r0+' Q-'+l+' -'+(r0+r1)/2+' 0 -'+r1+' Q'+l+' -'+(r0+r1)/2+' 0 -'+r0+'Z');g.fillStyle=cor;g.fill(p);g.lineWidth=4;g.stroke(p);g.restore()}
 for(let i=0;i<24;i++)petala(i*Math.PI/12,96,158,30,c[i%3?i%2?0:2:1]);for(let i=0;i<12;i++)petala(i*Math.PI/6,40,122,34,c[i%2?4:1])
 for(let i=0;i<12;i++){g.save();g.rotate((i+.5)*Math.PI/6);g.beginPath();g.arc(0,-116,13,0,7);g.fillStyle=c[0];g.fill();g.stroke();g.restore()}
 for(const [r,q] of [[44,c[0]],[33,c[4]]]){g.beginPath();g.arc(0,0,r,0,7);g.fillStyle=q;g.fill();g.lineWidth=5;g.stroke()}for(let i=0;i<4;i++)petala(i*Math.PI/2,2,32,15,c[1])
 })
 let disco=v.geos.get('d');if(!disco){disco=new T.CircleGeometry(.5,40);disco.userData.finish=v.mat;v.geos.set('d',disco)}
 let aro=formas19.get('aro');if(!aro){aro=new T.LatheGeometry([[.42,.2],[.43,.42],[.47,.62],[.5,1],[.52,1],[.56,1.35],[.66,1.35],[.68,1],[.72,.9],[.72,0]].map(([r,v])=>new T.Vector2(r,v)),40).rotateX(Math.PI/2);formas19.set('aro',aro)}
 put(disco,x,y,z+.05,2.2*k,2.2*k,1,0xffffff);put(aro,x,y,z,2.5*k,2.5*k,.24*k,trim,true)
 for(let i=0;i<8;i++){const a=i*Math.PI/4;beam(x+.26*k*Math.sin(a),y+.26*k*Math.cos(a),z+.1*k,x+1.06*k*Math.sin(a),y+1.06*k*Math.cos(a),z+.1*k,.065*k,ivory11);O(x+1.42*k*Math.sin(a),y+1.42*k*Math.cos(a),z+.3*k,.17*k,.17*k,.12*k,leaf11)}
 put(aro,x,y,z+.04,.5*k,.5*k,.14*k,ivory11)
}

// A maior rosácea que cabe na empena, entre o portal e a linha do telhado.
function rosacea19(w,h,r){
 const base=[4.16,4.5,5.55][taste().portal||0],c=Math.cos(Math.atan2(r,w)),R=Math.min(1.65,((h+r-base)*c-.42)/(1+c));if(R<.5)return null
 const teto=h+r-(R+.42)/c;return {y:clamp(h+r*.3,base+R,teto),k:R/1.8}
}
// Raios dourados em volta da cruz, na parede do altar.
function resplendor19(x,y,z,R){
 for(let i=0;i<48;i++){const a=i*Math.PI/24,k=[1,.7,.84,.7][i%4]*R;put(raio19,x+Math.sin(a)*(k+.32*R)/2,y+Math.cos(a)*(k+.32*R)/2,z+(i%2?.02:.05),.085*R,k-.32*R,.04,i%2?bronze11:leaf11,false,0,0,-a)}
 C(x,y,z+.05,.74*R,.08,.74*R,leaf11,true,Math.PI/2);C(x,y,z+.1,.6*R,.06,.6*R,0x7c2430,false,Math.PI/2);cross(x,y,z+.17,.46*R,leaf11)
}
const raio19=new T.CylinderGeometry(.08,.5,1,4)
// Mostrador de relógio das torres.
function relogio19(x,y,z){
 C(x,y,z+.075,1.694,.15,1.694,walnut,true,Math.PI/2);C(x,y,z+.17,1.494,.09,1.494,ivory11,true,Math.PI/2)
 for(let k=0;k<12;k++)B(x+.633*Math.cos(k*.524),y+.633*Math.sin(k*.524),z+.224,.134,.047,.041,ebony11,false,0,0,k*.524)
 beam(x,y,z+.257,x-.31,y+.26,z+.257,.063,ebony11);beam(x,y,z+.257,x+.39,y+.37,z+.257,.053,ebony11)
}

/* Porta */
const madeira19=[0x5b3320,0x8a4e2c,0x3f5a48,0x7c2d2a,0x3c5877],PORTA19={w:2,h:1.95,piso:.6,e:.45}
// Uma folha de porta, com a dobradiça em x=0 e a frente para +z. arco: altura extra que acompanha a curva.
function folha19(L,h,arco,j){
 const d=taste(),t=d.porta||0,c=madeira19[d.portacor||0],esc=new T.Color(c).multiplyScalar(.62).getHex(),cla=new T.Color(c).multiplyScalar(1.28).getHex(),ferro=0x2f2a28,R=L+.02
 const n=9;for(let i=0;i<n;i++){const u=(i+.5)/n*L,H=h+(arco?Math.sqrt(Math.max(0,R*R-(R-u)**2))-.05:0);B(u,H/2+.02,0,L/n+.003,H,.075,t===1&&i%2?cla:c)}
 const face=(fn)=>{fn(1);fn(-1)}
 if(t===1)face(q=>{for(const y of [.3,1.05,h-.18]){B(L*.44,y,q*.05,L*.8,.07,.024,ferro);for(const x of [.12,.36,.6])O(x*L,y,q*.066,.045,.045,.03,0x55504c);for(const s of [-1,1])B(L*.82,y+s*.05,q*.05,.16,.035,.022,ferro,false,0,0,s*.7)}for(let y=.62;y<h-.3;y+=.42)for(const x of [.2,.5,.8])G(x*L,y,q*.05,.05,.05,.045,0x55504c)})
 else face(q=>{
 // Montantes, travessas e almofadas com relevo.
 for(const x of [.055,L-.055])B(x,h/2+.02,q*.05,.1,h,.03,cla);for(const y of [.1,h*.42,h-.04])B(L/2,y,q*.05,L-.1,.12,.03,cla)
 const almofada=(y,a)=>{B(L/2,y,q*.044,L-.3,a,.02,esc);B(L/2,y,q*.056,L-.42,a-.12,.03,c,true);B(L/2,y,q*.07,L-.56,a-.26,.02,cla)}
 if(t===0){almofada(h*.245,h*.27);almofada(h*.7,h*.43)}
 if(t===2){almofada(h*.245,h*.27);B(L/2,h*.7,q*.046,L-.3,h*.44,.02,esc);B(L/2,h*.7,q*.066,.09,h*.38,.05,leaf11,true);B(L/2,h*.76,q*.066,.36,.09,.05,leaf11,true);for(const [x,y] of [[-.14,-.12],[.14,-.12],[-.14,.17],[.14,.17]])O(L/2+x,h*.7+y,q*.055,.09,.09,.04,cla)}
 if(t===3){almofada(h*.245,h*.27);const w=L-.34,H=h*.47-w/2,v=vitral19(w,H,j<0?0:1,{...d,pattern:3});put(geoVidro19(v,w,H),L/2,h*.47,q*.046,1,1,1,0xffffff);local12(L/2,h*.47,q*.04,q>0?0:2,()=>put(moldura19(w,H,[[-.02,0],[-.02,.03],[.04,.05],[.07,.03],[.07,0]]),0,0,0,1,1,1,cla))}
 })
 face(q=>{B(L-.13,h*.5,q*.06,.07,.24,.03,bronze11);turn11(L-.13,h*.44,q*.09,.07,.08,leaf11,bell11);O(L-.13,h*.5,q*.1,.085,.085,.07,leaf11)})
 for(const y of [.28,h*.52,h-.12])C(0,y,0,.07,.18,.07,ferro)
}
const ordens19=[[0,-.42],[0,-.27],[.07,-.27],[.09,-.25],[.12,-.25],[.12,-.09],[.19,-.09],[.21,-.07],[.24,-.07],[.24,.09],[.33,.09],[.345,.12],[.345,.17],[.42,.17],[.42,0]]
// Portal: arquivoltas recuadas, bandeira de vitral, folhas abertas e lanternas. z é a face da parede.
function portal19(z){
 const {w,h,piso}=PORTA19,d=taste(),b=d.bandeira||0,pedra=trim
 local12(0,piso,z,0,()=>{
 put(moldura19(w,h,ordens19),0,0,0,1,1,1,pedra,true)
 for(const j of [-1,1]){
 // Colunelos nos recuos, com base e capitel.
 for(const [x,Z] of [[w/2+.105,-.19],[w/2+.225,-.01]]){C(j*x,h/2,Z,.085,h-.3,.085,ivory11);turn11(j*x,0,Z,.17,.2,ivory11,foot11);turn11(j*x,h-.18,Z,.2,.18,leaf11,bell11.map(([r,y])=>[r,1-y]))}
 // Imposta: uma pedra inteira do vidro até a face da parede.
 B(j*(w/2+.21),h+.01,-.11,.45,.085,.64,ivory11,true)
 // Lanterna de ferro.
 local12(j*(w/2+(d.portal?s.blocks?.8:.886:.78)),h*.86,d.portal?s.blocks?.45:.56:.02,0,()=>{B(0,.05,-.006,.13,.34,.121,0x2f2a28);beam(0,.18,.04,0,.24,.3,.035,0x2f2a28);C(0,.05,.3,.17,.26,.17,room?0xffe2a0:pane15(0xf2dca4,true));for(const q of [-1,1])for(const u of [-1,1])B(q*.075,.05,.3+u*.075,.02,.28,.02,0x2f2a28);cone(0,.25,.3,.3,.16,.3,0x2f2a28);C(0,-.1,.3,.2,.03,.2,0x2f2a28);if(night15())flame15(0,.06,.32,1.1)})
 }
 fecho28(0,h+w/2+.1,.05,.36,.36,ivory11,1.05);O(0,h+w/2+.3,.235,.12,.12,.05,leaf11)
 if(b!==3){
 // Vitral no arco, acima da verga.
 const v=bandeira30(b,Math.min(5,d.glass||0))
 let g=v.geos.get('m');if(!g){const sh=new T.Shape();sh.absarc(0,0,.5,0,Math.PI);g=new T.ShapeGeometry(sh,24);const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)+.5,p.getY(i)*2);g.userData.finish=v.mat;v.geos.set('m',g)}
 put(g,0,h+.06,-.34,w,w,1,0xffffff);B(0,h+.03,-.32,w,.13,.16,madeira19[d.portacor||0],true)
 // O vidro fica preso só pela borda: nenhuma madeira corta o desenho.
 put(moldura19(w,0,[[-.075,0],[-.075,.05],[-.02,.07],[.0,.07],[.0,0]]),0,h+.06,-.335,1,1,1,madeira19[d.portacor||0],true)
 }
 for(const j of [-1,1])local12(j*(w/2-.02),.02,-.02,0,()=>folha48(j<0?-1.2:3.2,j<0?0:Math.PI,()=>folha19(w/2-.01,h,b===3,j)))
 B(0,.015,-.2,w+.1,.03,.5,0xcdbb99,true)
 })
}
// Retira de uma caixa maciça o vão da porta e a sala que fica atrás dela.
function oco19([x0,x1,y0,y1,z0,z1],c,V){
 const caixa=(a,b,p,q,u,v)=>{if(b-a>.01&&q-p>.01&&v-u>.01)B((a+b)/2,(p+q)/2,(u+v)/2,b-a+(a>x0?.012:0)+(b<x1?.012:0),q-p+.012,v-u,c)}
 if(!V||x1<=V.cx-V.L/2||x0>=V.cx+V.L/2||z1<=V.zf-V.e-V.P)return B((x0+x1)/2,(y0+y1)/2,(z0+z1)/2,x1-x0,y1-y0,z1-z0,c,true)
 const a=Math.max(x0,V.cx-V.L/2),b=Math.min(x1,V.cx+V.L/2),fundo=V.zf-V.e-V.P,dentro=V.zf-V.e
 caixa(x0,x1,y0,V.piso,z0,z1);caixa(x0,a,V.piso,y1,z0,z1);caixa(b,x1,V.piso,y1,z0,z1);caixa(a,b,V.teto,y1,z0,z1);caixa(a,b,V.piso,V.teto,z0,fundo)
 const f=Math.max(z0,dentro);if(z1<=f)return
 const m=V.arco?.36:.05,l=V.cx-V.w/2-m,r=V.cx+V.w/2+m
 caixa(a,Math.min(b,l),V.piso,V.teto,f,z1);caixa(Math.max(a,r),b,V.piso,V.teto,f,z1)
 if(!V.arco)return caixa(Math.max(a,l),Math.min(b,r),V.piso+V.h+.05,V.teto,f,z1)
 // Uma placa inteira com o recorte da porta esconde as emendas da parede.
 const Rf=V.w/2+m,k=[a,b,x0,x1,V.piso,y1,V.cx,Rf].map(q=>q.toFixed(2)).join();let g=formas19.get(k);if(!g){const s=new T.Shape(),u=q=>q-V.cx;s.moveTo(u(x0),V.piso);s.lineTo(u(x0),y1);s.lineTo(u(x1),y1);s.lineTo(u(x1),V.piso);s.lineTo(Rf,V.piso);s.lineTo(Rf,V.piso+V.h);s.absarc(0,V.piso+V.h,Rf,0,Math.PI);s.lineTo(-Rf,V.piso);g=new T.ShapeGeometry(s,24);formas19.set(k,g)}
 put(g,V.cx,0,z1+.008,1,1,1,c)
 const R=V.w/2+m,n=18;for(let i=0;i<n;i++){const u=(i+.5)/n*2-1;caixa(Math.max(a,V.cx+(i/n*2-1)*R),Math.min(b,V.cx+((i+1)/n*2-1)*R+.002),V.piso+V.h+R*Math.sqrt(1-u*u),V.teto,f,z1)}
}
function vaoIgreja19(cx,zf,largura,fundura){
 const {w,h,piso,e}=PORTA19;return {cx,zf,w,h,piso,e,arco:true,L:Math.max(w+1,Math.min(5.4,largura-.7)),P:Math.max(1.4,Math.min(5,fundura-e-.5)),teto:piso+h+w/2+.42}
}
// A nave que aparece pela porta: piso, passadeira, bancos, pias e o altar aceso ao fundo.
function nave19(V){
 const {cx,zf,e,P,L,piso}=V,z0=zf-e-P,H=V.teto-piso,parede=walls[taste().wall||0],t=[0xd2b793,0xe2ddce,0xb97c60][taste().floor||0],t2=new T.Color(t).multiplyScalar(.82).getHex()
 local12(cx,piso,z0,0,()=>{
 for(let i=0,n=Math.ceil(L/.5);i<n;i++)for(let j=0,m=Math.ceil((P+e)/.5);j<m;j++)B(-L/2+(i+.5)*L/n,.012,(j+.5)*(P+e)/m,L/n-.01,.024,(P+e)/m-.01,(i+j)%2?t:t2)
 B(0,.03,P*.6,1.05,.02,P*.98,0x92302f);for(const j of [-1,1])B(j*.48,.036,P*.6,.045,.02,P*.98,gold)
 B(0,H/2,.03,L,H,.06,parede);for(const j of [-1,1]){B(j*(L/2-.03),H/2,P/2,.06,H,P,parede);B(j*(L/2-.07),.5,P/2,.05,1,P,0x8a5a3a);B(j*(L/2-.09),1.02,P/2,.07,.07,P,walnut)
 for(let z=P*.42;z<P-.75;z+=.92)local12(j*(L/4+.36),0,z,0,()=>{const w=L/2-.95;if(w<.4)return;B(0,.44,.02,w,.07,.4,timber,true);B(0,.72,.24,w,.56,.06,walnut,true);for(const q of [-1,1])B(q*w/2,.5,.05,.07,1,.5,walnut,true)})
 // Pia de água benta.
 local12(j*(w19(V)),0,P-.32,0,()=>{turn11(0,0,0,.3,.84,ivory11,foot11);turn11(0,.82,0,.52,.2,trim,[[0,0],[.2,0],[.44,.5],[.5,1],[.43,1],[.36,.6],[0,.55]]);C(0,.96,0,.42,.012,.42,0x9fc3cb)})}
 // Presbitério.
 B(0,.07,.75,L-.2,.14,1.5,0xd8c6a4,true);B(0,.62,.5,1.8,.98,.6,0x7a4429,true);B(0,1.13,.5,1.96,.07,.72,0xfffaec,true);B(0,.97,.87,1.96,.26,.02,0xfffaec)
 B(0,1.75,.14,1.5,1.4,.12,0x5b3320,true);B(0,2.48,.16,1.7,.1,.2,leaf11,true);cross(0,1.95,.26,.72,leaf11);B(0,1.34,.24,.42,.4,.24,leaf11,true)
 for(const j of [-1,1])for(let i=0;i<2;i++){const x=j*(.42+i*.28);C(x,1.24,.42,.05,.16,.05,leaf11);C(x,1.42,.42,.05,.24,.05,0xfff5d8);O(x,1.59,.42,.05,.11,.05,0xffb93f);flame15(x,1.6,.46,.55)}
 flame15(0,1.7,.75,3.2)
 })
}
const w19=V=>Math.min(V.L/2-.45,V.w/2+.35)
// Rodapé que contorna o prédio e se interrompe na porta.
function rodape19(w,d,y,alto,folga,c,V){
 const W=w+folga/2,D=d+folga/2
 for(const j of [-1,1])B(j*(w-.1),y,0,.2+folga,alto,2*D,c,true);B(0,y,-d+.1,2*W,alto,.2+folga,c,true)
 const m=V.w/2+.42;for(const j of [-1,1])B(j*(m+W)/2,y,d-.1,W-m,alto,.2+folga,c,true)
}
// Casa de Helena: a sala simples que se vê da entrada.
const casaV19=()=>({cx:0,zf:3.9,w:1.24,h:2.12,piso:.19,e:.2,arco:false,L:3.6,P:3.4,teto:2.5})
function salaVista19(V){
 const {zf,e,P,L,piso}=V,r=s.ch.rep,cor=r>=3?0xf3ecda:0xdfceaa,H=V.teto-piso
 local12(0,piso,zf-e-P,0,()=>{
 B(0,.01,(P+e)/2,L,.02,P+e,0x8f7d66);for(let i=1;i<4;i++)B(0,.022,i,L,.006,.02,0x776650)
 B(0,H/2,.03,L,H,.06,cor);for(const j of [-1,1]){B(j*(L/2-.03),H/2,P/2,.06,H,P,cor);B(j*(L/2-.065),.5,P/2,.02,1,P,r>=2?0x9db3b0:0xa8a284)}
 for(let i=0;i<14;i++)B(-1.3+i*.2,1.35,.12+.02*Math.sin(i*1.9),.21,2.3,.03,[0xfdf9ee,0xf0eadb,0xf8f3e6][i%3])
 B(0,1.95,.2,.07,.6,.05,0x5b3d29,true);B(0,2.05,.2,.38,.07,.05,0x5b3d29,true)
 B(0,.45,.6,1.5,.86,.6,0xfffaf0,true);B(0,.9,.6,1.62,.05,.7,0xfffdf6,true)
 for(const j of [-1,1]){C(j*.5,1.05,.6,.05,.26,.05,0xfff5d8);O(j*.5,1.23,.6,.05,.11,.05,0xffb93f);flame15(j*.5,1.24,.64,.6)}
 flame15(0,1.3,.9,2.6)
 })
}

/* Luz dentro da igreja */
let vaos19=[]
// Arandela com vela, entre as janelas.
function arandela19(x,y,z,r){local12(x,y,z,r,()=>{
 O(0,0,.04,.2,.3,.07,bronze11);beam(0,-.05,.05,0,-.12,.24,.035,bronze11);C(0,-.05,.27,.2,.04,.2,leaf11);C(0,.1,.27,.075,.26,.075,0xfff4d6);O(0,.28,.27,.065,.14,.065,0xffb93f);flame15(0,.3,.33,1.15)
})}
// Lâmpada do Santíssimo: acesa enquanto há hóstias consagradas no sacrário.
function santissimo19(x,y,z){if(s.blocks&&at12(x,get12('altar').z-.2))y=1.68;local12(x,y,z,0,()=>{
 beam(0,.95,-.1,0,1.05,.55,.045,bronze11);for(let i=0;i<3;i++){const a=i*2.09;beam(.1*Math.sin(a),.12,.55+.1*Math.cos(a),0,1.02,.55,.014,leaf11)}
 turn11(0,-.2,.55,.3,.3,leaf11,[[0,0],[.1,.05],[.42,.45],[.5,.8],[.44,1],[0,1]]);if(vazio27())C(0,.16,.55,.16,.18,.16,0x6b2f33);else{C(0,.16,.55,.16,.18,.16,0xd8343a);O(0,.2,.55,.07,.13,.07,0xffb93f);flame15(0,.18,.62,1.2)}
})}
// Luz dos vitrais: o sol atravessa cada janela e colore piso, bancos e pessoas, com borda suave.
// O atlas guarda uma versão desfocada de cada vitral. O sombreador projeta cada ponto de volta até a janela.
const LJ19=12,LC19=16,ALT19=1.7,alvo19=new T.WebGLRenderTarget(384,384,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,generateMipmaps:false}),TW19=32,TH19=64,atlas19=(()=>{const t=new T.DataTexture(new Uint8Array(TW19*8*TH19*4),TW19*8,TH19);t.colorSpace=T.SRGBColorSpace;t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return t})()
const ladrilhos19=new Map(),luzJ19={luzN19:{value:-1},luzA19:{value:Array.from({length:LJ19},()=>new T.Vector4())},luzB19:{value:Array.from({length:LJ19},()=>new T.Vector4())},luzD19:{value:new V(-.72,-1,.3)},luzF19:{value:0},luzT19:{value:atlas19},chN19:{value:0},chA19:{value:Array.from({length:LC19},()=>new T.Vector4())},chC19:{value:Array.from({length:LC19},()=>new V())},relevo19:{value:alvo19.texture},relevoA19:{value:new T.Vector4(0,0,1,1)},relevoQ19:{value:0}}
let janelas19=0
function ladrilho19(v,w,H){
 let n=ladrilhos19.get(v);if(n!=null)return n
 n=ladrilhos19.size%8;for(const [k,i] of ladrilhos19)if(i===n)ladrilhos19.delete(k);ladrilhos19.set(v,n)
 // O vidro ocupa o miolo do ladrilho; a sobra em volta recebe a penumbra.
 const c=document.createElement('canvas'),W=TW19*.76,h=TH19*.86,x0=TW19*.12,y0=TH19*.07;c.width=TW19;c.height=TH19;const g=c.getContext('2d',{willReadFrequently:true}),m=document.createElement('canvas');m.width=10;m.height=22;const f=m.getContext('2d');f.imageSmoothingQuality='high'
 let origem=v.map.image;for(let a=origem.width;a>40;){a=Math.round(a/2);const q=document.createElement('canvas');q.width=a;q.height=Math.round(origem.height*a/origem.width);q.getContext('2d').drawImage(origem,0,0,q.width,q.height);origem=q}
 f.drawImage(origem,0,0,10,22);g.imageSmoothingQuality='high';g.drawImage(m,x0,y0,W,h);g.drawImage(m,0,0,1,22,0,y0,x0+1,h);g.drawImage(m,9,0,1,22,x0+W-1,y0,x0+2,h);g.drawImage(c,0,Math.ceil(y0),TW19,1,0,0,TW19,y0);g.drawImage(c,0,Math.floor(y0+h)-1,TW19,1,0,y0+h-1,TW19,y0+2)
 const d=g.getImageData(0,0,TW19,TH19).data,o=atlas19.image.data,claro=(taste().glass||0)===0,total=H+w/2,liso=(e,a)=>{const t=clamp(a/e+.5,0,1);return t*t*(3-2*t)}
 for(let y=0;y<TH19;y++)for(let x=0;x<TW19;x++){
 const i=(y*TW19+x)*4,u=((x+.5-x0)/W-.5)*w,z=(1-(y+.5-y0)/h)*total,dist=z>H?w/2-Math.hypot(u,z-H):Math.min(w/2-Math.abs(u),z),k=liso(.2*w,dist)
 let r=d[i]/255,gg=d[i+1]/255,b=d[i+2]/255;const l=(r+gg+b)/3,sat=claro?1.05:2.1,ganho=claro?1.2:1.22,cor=q=>clamp((l+(q-l)*sat)*ganho,0,1);r=cor(r);gg=cor(gg);b=cor(b)
 if(claro){r=r*.35+.65;gg=gg*.35+.56;b=b*.35+.4}
 const j=((TH19-1-y)*TW19*8+n*TW19+x)*4,q=Math.pow(k,1/2.2)*255;o[j]=r*q;o[j+1]=gg*q;o[j+2]=b*q;o[j+3]=255
 }
 atlas19.needsUpdate=true;return n
}
T.MeshLambertMaterial.prototype.onBeforeCompile=function(sh){
 Object.assign(sh.uniforms,luzJ19)
 sh.fragmentShader=sh.fragmentShader.replace('void main() {',`uniform int luzN19;uniform vec4 luzA19[${LJ19}];uniform vec4 luzB19[${LJ19}];uniform vec3 luzD19;uniform float luzF19;uniform sampler2D luzT19;
uniform int chN19;uniform vec4 chA19[${LC19}];uniform vec3 chC19[${LC19}];uniform sampler2D relevo19;uniform vec4 relevoA19;uniform float relevoQ19;
float alto19(vec2 p){vec2 q=(p-relevoA19.xy)/relevoA19.zw;return texture2D(relevo19,vec2(q.x,1.-q.y)).r*${ALT19.toFixed(2)};}
// Sombra de contato: quanto o relevo em volta encobre este ponto.
float contato19(vec3 p,vec3 n){
 if(relevoQ19<.5||p.y>${ALT19.toFixed(2)})return 1.;
 float o=0.;vec2 c=p.xz+n.xz*.14;
 for(int i=0;i<10;i++){float a=float(i)*2.4,r=.1+.075*float(i);o+=clamp((alto19(c+vec2(cos(a),sin(a))*r)-p.y-.05)/(r*1.5),0.,1.)*(1.-.05*float(i));}
 return 1.-min(.78,o*.17);
}
// Bancos, altar e colunas barram o sol que vem da janela.
float livre19(vec3 p){
 if(relevoQ19<.5)return 1.;
 float l=1.;
 for(int i=1;i<9;i++){float t=.045+float(i*i)*.024;vec3 q=p-luzD19*t;if(q.y>${ALT19.toFixed(2)})break;l=min(l,1.-smoothstep(-.03,.1+.3*t,alto19(q.xz)-q.y));}
 return l;
}
vec3 vitral19(vec3 p){
 vec3 soma=vec3(0.);
 for(int i=0;i<${LJ19};i++){
 if(i>=luzN19)break;
 vec4 a=luzA19[i],b=luzB19[i];vec3 n=vec3(b.x,0.,b.y),r=p-a.xyz;float s=dot(luzD19,n);if(s<.05)continue;
 float t=dot(r,n)/s;if(t<.02)continue;
 vec3 q=r-luzD19*t;vec2 uv=vec2(dot(q,vec3(b.y,0.,-b.x))/a.w*.76+.5,q.y/b.z*.86+.07);
 if(uv.x<=.02||uv.x>=.98||uv.y<=.01||uv.y>=.99)continue;
 soma+=texture2D(luzT19,vec2((b.w+uv.x)*.125,uv.y)).rgb;
 }
 return soma;
}
void main() {`).replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
 if(luzN19>=0){
 vec3 pw=(-vViewPosition-viewMatrix[3].xyz)*mat3(viewMatrix),nw=normal*mat3(viewMatrix);
 float ao=contato19(pw,nw);reflectedLight.indirectDiffuse*=ao;reflectedLight.directDiffuse*=mix(1.,ao,.55);
 vec3 mais=vec3(0.);
 float inc=max(0.,dot(nw,normalize(-luzD19)));
 if(inc>0.&&luzF19>0.){vec3 cor=vitral19(pw);if(cor.r+cor.g+cor.b>.01)mais+=cor*inc*luzF19*livre19(pw+nw*.03);}
 for(int i=0;i<${LC19};i++){
 if(i>=chN19)break;
 vec3 v=chA19[i].xyz-pw;float d2=dot(v,v),raio=chA19[i].w;if(d2>raio*raio)continue;
 float d=sqrt(d2),f=1.-d2/(raio*raio);mais+=chC19[i]*(max(0.,dot(nw,v/max(d,.001))*.8+.2)*f*f/(.35+d2))*mix(1.,ao,.6);
 }
 reflectedLight.directDiffuse+=material.diffuseColor*mais/(1.+.42*max(mais.r,max(mais.g,mais.b)));
 }`)
}
// Em aparelho lento, as sombras finas são desligadas.
let quadro19=0,lentos19=0,simples19=false
function ritmo19(){const t=performance.now(),d=t-quadro19;quadro19=t;if(!room||simples19||d>250)return;lentos19=clamp(lentos19+(d>45?1:-1),0,90);if(lentos19>80){simples19=true;luzJ19.relevoQ19.value=0}}
// Mapa de alturas do interior, visto de cima, feito uma vez a cada mudança.
const matRelevo19=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:'varying float y19;void main(){\n#include <begin_vertex>\n#include <project_vertex>\nvec4 w=vec4(position,1.);\n#ifdef USE_INSTANCING\nw=instanceMatrix*w;\n#endif\ny19=(modelMatrix*w).y;}',fragmentShader:`varying float y19;void main(){gl_FragColor=vec4(vec3(gl_FrontFacing?clamp(y19/${ALT19.toFixed(2)},0.,1.):1.),1.);}`})
const cenaRelevo19=new T.Scene(),camRelevo19=new T.OrthographicCamera(-1,1,1,-1,.01,ALT19+2);cenaRelevo19.overrideMaterial=matRelevo19;cenaRelevo19.matrixWorldAutoUpdate=false
function relevo19(){
 const [w,d]=half(),m=.6;let x0=casa20()?-6.1:-w,x1=w,z0=-d,z1=d
 for(const p of s.blocks?low12():[]){x0=Math.min(x0,p.x);x1=Math.max(x1,p.x+p.w);z0=Math.min(z0,p.z);z1=Math.max(z1,p.z+p.d)}
 x0-=m;x1+=m;z0-=m;z1+=m;luzJ19.relevoA19.value.set(x0,z0,x1-x0,z1-z0)
 Object.assign(camRelevo19,{left:-(x1-x0)/2,right:(x1-x0)/2,top:(z1-z0)/2,bottom:-(z1-z0)/2});camRelevo19.up.set(0,0,-1);camRelevo19.position.set((x0+x1)/2,ALT19,(z0+z1)/2);camRelevo19.lookAt((x0+x1)/2,0,(z0+z1)/2);camRelevo19.updateProjectionMatrix();camRelevo19.updateMatrixWorld()
 root.updateMatrixWorld(true);const some=[];root.traverse(o=>{if(o.visible&&(o.isSprite||o.isLine||o.userData.feixe||o.userData.elenco||o===char||o.material?.transparent)){some.push(o);o.visible=false}})
 cenaRelevo19.children=[root];const alvo=gl.getRenderTarget(),cor=gl.getClearColor(new T.Color()),alfa=gl.getClearAlpha();gl.setClearColor(0,1);gl.setRenderTarget(alvo19);gl.clear();gl.render(cenaRelevo19,camRelevo19);gl.setRenderTarget(alvo);gl.setClearColor(cor,alfa);cenaRelevo19.children=[]
 for(const o of some)o.visible=true
 luzJ19.relevoQ19.value=simples19?0:1;gl.shadowMap.needsUpdate=true
}
// Velas e arandelas próximas formam uma só fonte. Cada mancha de sol também devolve cor ao ambiente.
let chamas19=[],rebate19=[]
const pontoC19=new V()
function chamasDaCena19(){
 chamas19=[];root.updateMatrixWorld(true)
 root.traverse(o=>{if(!o.userData.glow||o.scale.x>2.5)return;o.getWorldPosition(pontoC19);const q=chamas19.find(c=>Math.hypot(c.x/c.n-pontoC19.x,c.y/c.n-pontoC19.y,c.z/c.n-pontoC19.z)<.95);if(q){q.x+=pontoC19.x;q.y+=pontoC19.y;q.z+=pontoC19.z;q.n++;q.k+=o.scale.x}else chamas19.push({x:pontoC19.x,y:pontoC19.y,z:pontoC19.z,n:1,k:o.scale.x})})
 chamas19.sort((a,b)=>b.k-a.k)
}
function acende19(noite,forca){
 let n=0;const A=luzJ19.chA19.value,C=luzJ19.chC19.value
 if(room){
 for(const c of chamas19){if(n>=LC19-(forca>0?6:0))break;const k=Math.min(2.6,Math.sqrt(c.k))*(.35+1.9*noite);A[n].set(c.x/c.n,c.y/c.n+.05,c.z/c.n,4.2+2.4*noite);C[n++].set(1*k,.6*k,.27*k)}
 if(forca>0)for(const c of rebate19){if(n>=LC19)break;A[n].set(c.x,.35,c.z,4);C[n++].set(c.r*forca*.42,c.g*forca*.42,c.b*forca*.42)}
 }
 luzJ19.chN19.value=n
}
// Só a cena do jogo recebe esta luz; miniaturas e retratos, não.
const antesCena19=Elenco.prepara3d;Elenco.prepara3d=function(...a){antesCena19.apply(this,a);luzJ19.luzN19.value=room?janelas19:-1;ritmo19()};scene.onAfterRender=()=>{luzJ19.luzN19.value=-1}
const matFeixe19=new T.MeshBasicMaterial({map:atlas19,vertexColors:true,blending:T.AdditiveBlending,transparent:true,depthWrite:false,side:T.DoubleSide,opacity:.1})
const dentro19=window11
window11=function(x,y,z,h,turn){
 if(room){const w=paneW11();pt.set(x,y,z);const n=new V(Math.sin(turn*Math.PI/2),0,Math.cos(turn*Math.PI/2));if(transform12){pt.applyMatrix4(transform12);n.transformDirection(transform12)}vaos19.push({x:pt.x,y:pt.y,z:pt.z,nx:n.x,nz:n.z,w,H:h-2.69+.22*(taste().pane||0),i:lugar30(x,z)})}
 dentro19(x,y,z,h,turn)
}
const matClarao19=new T.SpriteMaterial({map:glowMap15,color:0xfff0d2,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:0})
// Um só sol para todas as janelas. No ar, folhas finas e transparentes mostram os raios.
beams15=function(){
 const lista=vaos19;vaos19=[];janelas19=0;rebate19=[];if(!room||studio?.view==='altar'||pobre18())return
 const D=luzJ19.luzD19.value.set(-1.12,-1,clamp(.34+(hourNow15()-12)*.05,.14,.56)),pos=[],cor=[],uvs=[],F=9,dadosA=atlas19.image.data
 for(const j of lista){
 const s=D.x*j.nx+D.z*j.nz;if(s<.05||janelas19>=LJ19)continue
 const total=j.H+j.w/2,n=ladrilho19(vitral19(j.w,j.H,j.i),j.w,j.H),ux=j.nz,uz=-j.nx,k=janelas19++,meio=(j.y+total*.5)
 {let r=0,g=0,b=0;for(let y=8;y<56;y+=4)for(let x=6;x<26;x+=4){const i=(y*TW19*8+n*TW19+x)*4;r+=dadosA[i];g+=dadosA[i+1];b+=dadosA[i+2]}const q=1/(60*255);rebate19.push({x:j.x+D.x*meio,z:j.z+D.z*meio,r:Math.pow(r*q,2.2),g:Math.pow(g*q,2.2),b:Math.pow(b*q,2.2)})}
 {const h=new T.Sprite(matClarao19);h.scale.set(j.w*3.4,total*2.1,1);h.position.set(j.x+j.nx*.5,j.y+total*.55,j.z+j.nz*.5);h.renderOrder=4;root.add(h)}
 luzJ19.luzA19.value[k].set(j.x,j.y,j.z,j.w);luzJ19.luzB19.value[k].set(j.nx,j.nz,total,n)
 for(let i=0;i<F;i++){
 const c=(i+.5)/F,u=(c-.5)*j.w,x=j.x+ux*u+j.nx*.08,z=j.z+uz*u+j.nz*.08,U=(n+.12+c*.76)/8,ponto=(v,q)=>{const y=j.y+total*v,t=(y-.05)*q;pos.push(x+D.x*t,y-t,z+D.z*t);uvs.push(U,.07+v*.86);const f=Math.min(1,.45+q*3)*(Math.pow(1-q,1.2)*.85+.1*(1-q));cor.push(f,f,f)}
 for(let q=0;q<4;q++){const a=q/4,b=(q+1)/4;for(const [v,e] of [[0,a],[1,a],[0,b],[1,a],[1,b],[0,b]])ponto(v*1.12-.06,e)}
 }}
 if(pos.length){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(cor,3));g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));const m=new T.Mesh(g,matFeixe19);m.renderOrder=3;m.userData.feixe=true;m.frustumCulled=false;root.add(m)}
}
const luzAntes19=light15
light15=function(){
 luzAntes19();const m=mood15(hourNow15()),k=m.dark,altar=studio?.view==='altar',rica=!pobre18();escuro19=k
 for(const v of vidros19.values())brilho19(v.mat)
 const dia=1-k,forca=dia*(m.power>1.4?1:.55);luzJ19.luzF19.value=((taste().glass||0)?1.95:1.7)*forca;matFeixe19.opacity=((taste().glass||0)?.06:.045)*forca;matClarao19.opacity=.09*forca;acende19(k,forca)
 if(!room)return
 // De dia, penumbra quente e claridade das janelas. À noite, velas e o altar em destaque.
 if(rica&&!altar){ambient.intensity=m.fill*(.62-.06*k);ambient.groundColor.lerp(mixA15.set(0x9c6a44),.35*dia);sun.intensity*=1-.42*dia;ambient.color.lerp(mixA15.set(0xffd9ab),.4*dia)}
 lamps15.forEach((l,i)=>{
 const base=l.userData.base||0,janela=i>1&&rica
 l.color.set(janela?mixA15.set(paleta19[Math.min(5,taste().glass||0)][4]).lerp(mixB15.set(0xffb469),.35+.65*k).getHex():0xffb871)
 l.userData.base=base*(altar?1.25:.6)+(altar?0:dia*(i===0?2.4:janela?1.2:.5));l.intensity=l.userData.base*(1+fervor15*.7)
 })
 dirty=true
}
const postes19=placeLamps15
placeLamps15=function(){
 postes19();if(room){chamasDaCena19();relevo19()}if(!room||pobre18())return
 // Duas luzes ficam perto das janelas da direita e uma sobre o altar.
 const [w,d]=half(),a=altar11(),z=line11();lampAt15=[[a?a.x:0,2.9,(a?.z??z-2)+1.5,1.5],[-.6,4.2,(z+d)*.42,1.1],[w*.62,3,z*.4+d*.15,.95],[w*.62,3,d*.68,.95]]
}
