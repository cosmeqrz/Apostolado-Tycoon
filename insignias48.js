// Insígnias originais para as quatro associações. O mesmo desenho passa ao menu e ao tecido.
const Insignias48=(()=>{
 const cache=new Map()
 function selo(k){
 if(cache.has(k))return cache.get(k)
 const c=document.createElement('canvas');c.width=c.height=480
 const g=c.getContext('2d'),ouro=g.createLinearGradient(0,15,0,226),azul='#143963',claro='#fff5d6',vinho='#8c1d2c'
 g.scale(2,2)
 ;['#a9792c','#ffeb9b','#bd8534','#f7d785','#975622'].forEach((v,i)=>ouro.addColorStop(i/4,v))
 const linha=(d,cor,w=2,fill=null)=>{const a=new Path2D(d);if(fill){g.fillStyle=fill;g.fill(a)}if(w){g.strokeStyle=cor;g.lineWidth=w;g.stroke(a)}}
 const disco=(x,y,r,cor,fio=ouro,w=3)=>{g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fillStyle=cor;g.fill();g.lineWidth=w;g.strokeStyle=fio;g.stroke()}
 const estrela=(x,y,r)=>{g.save();g.translate(x,y);g.scale(r,r);linha('M0 -1 L.235 -.32 .95 -.31 .38 .12 .59 .81 0 .4 -.59 .81 -.38 .12 -.95 -.31 -.235 -.32Z',null,0,claro);g.restore()}
 const raios=(x,y,r,R,n,cor)=>{g.save();g.translate(x,y);for(let i=0;i<n;i++){g.rotate(2*Math.PI/n);linha('M0 '+r+' L0 '+(i%2?R:R*.87),cor,2)}g.restore()}
 g.lineJoin='round'
 if(k==='mariana'){
 const d='M120 6 L220 63 V177 L120 234 20 177 V63Z'
 linha(d,'#754a22',5,ouro);g.save();g.translate(12,12);g.scale(.9,.9);linha(d,azul,3,azul);g.restore()
 g.save();g.translate(19,19);g.scale(.842,.842);linha(d,ouro,2);g.restore()
 linha('M76 160 L85 94 120 146 155 94 164 160 M86 174 L120 82 154 174 M96 142 H144 M65 161 H91 M149 161 H175 M77 175 H99 M141 175 H163',ouro,8)
 linha('M92 72 L85 48 105 61 120 42 135 61 155 48 148 72Z',ouro,3,ouro)
 for(const [x,y] of [[86,46],[120,39],[155,46],[120,196],[51,113],[189,113]])estrela(x,y,7)
 }else{
 const fundo=k==='apostolado'?vinho:k==='filhas'?'#4580ad':azul
 disco(120,120,114,ouro,'#6c4821');disco(120,120,105,fundo);disco(120,120,81,'#fff1cd')
 for(let i=0;i<12;i++){const a=i*Math.PI/6;estrela(120+93*Math.sin(a),120+93*Math.cos(a),6.5)}
 if(k==='apostolado'){
 raios(120,120,43,78,44,'#d6a345')
 linha('M120 106 C76 68 50 122 120 177 C190 122 164 68 120 106Z','#5e1419',4,vinho)
 linha('M102 95 Q90 76 109 68 Q106 80 116 83 Q128 75 129 59 Q148 76 138 94Z','#a25b21',2,'#e09b2f')
 linha('M120 43 V85 M104 57 H136','#553823',7)
 for(let i=0;i<2;i++)linha('M78 '+(115+i*6)+' Q119 '+(140+i*6)+' 162 '+(115+i*6),'#42261d',3.6)
 for(let i=0;i<7;i++)linha('M'+(81+i*11)+' '+(112+14*Math.sin(i*.52))+'l8 17 -1 -17','#34231b',2)
 linha('M130 150l9 -6','#edc176',3)
 }else if(k==='filhas'){
 raios(120,103,21,64,29,'#d5ae53')
 disco(120,81,23,ouro);disco(120,82,11,claro,azul,2)
 linha('M120 60 Q103 61 101 89 L72 124 87 130 106 111 89 161 Q116 173 152 161 L135 112 153 131 168 123 139 87 Q137 61 120 60 M105 97 Q120 78 134 98 L143 154 Q118 164 97 154Z',azul,3,'#6797bb')
 for(let j of [-1,1])for(let i=0;i<3;i++)linha('M'+(120+38*j)+' 129 l'+((-18+i*13)*j)+' 28',ouro,2.8)
 linha('M72 155 Q120 196 168 155 Q126 226 72 155Z',azul,2,ouro)
 }else{
 raios(120,120,30,78,38,'#d4a13e')
 linha('M96 55 H144 L134 96 H184 V143 L134 134 144 184 H96 L106 134 56 144 V96 L106 106Z',ouro,3,azul)
 disco(120,120,31,claro);g.textAlign='center';g.fillStyle=vinho;g.font='bold 23px Georgia';g.fillText('IHS',120,128);linha('M120 97v13 M114 102h12',vinho,2)
 }}
 cache.set(k,c);return c
 }
 const urls={}
 function emblema(k,cls=''){
 urls[k]??=selo(k).toDataURL()
 return '<i class="fita47 brasao48 '+cls+'" style="--f:'+CONF47[k].fita+'"><img alt="'+CONF47[k].n+'" src="'+urls[k]+'"></i>'
 }
 function pano(k){
 const pd=padroeiro45(),c=document.createElement('canvas');c.width=512;c.height=768
 const g=c.getContext('2d'),cor=k?CONF47[k].fita:'#782935',ouro='#f4d182'
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8
 const p=new Path2D('M0 0H512V664L405 736 339 678 256 765 173 678 107 736 0 664Z')
 g.fillStyle=cor;g.fill(p);g.clip(p)
 for(let i=0;i<512;i++){
 g.fillStyle='rgba(18,10,30,'+(.14+.105*Math.cos(i*.062))+')';g.fillRect(i,0,1,768)
 }
 g.strokeStyle=ouro;for(const d of [12,27,34]){g.lineWidth=d===27?6:2;g.strokeRect(d,d,512-d*2,664-2*d)}
 for(let i=0;i<10;i++)for(let j=0;j<15;j++){g.fillStyle='#fff0ba23';g.font='25px Georgia';g.fillText('⚜',i*54,j*51)}
 g.textAlign='center';g.fillStyle='#fff5ce';g.font='bold 33px Georgia'
 const n=k?CONF47[k].n:pd.n
 g.fillText(n,256,98,412);g.fillText(k?CONF47[k].lema:pd.k==='coracao'?'Miserere nobis':'Ora pro nobis',256,596,407)
 if(k)g.drawImage(selo(k),58,143,396,396)
 else{g.strokeStyle=ouro;g.lineWidth=12;g.strokeRect(87,130,338,417);Acervo48.estampa(pd.k,g,87,130,338,417,()=>tx.needsUpdate=true)}
 g.strokeStyle=ouro;g.lineWidth=18;g.stroke(p)
 return tx
 }
 function estandarte(k){
 const tx=pano(k)
 const geo=new T.PlaneGeometry(.81,1.215,36,14),po=geo.attributes.position
 for(let i=0;i<po.count;i++)po.setZ(i,.019*Math.sin(po.getX(i)*38)*(.71-po.getY(i)))
 geo.computeVertexNormals()
 const m=new T.Mesh(geo,new T.MeshLambertMaterial({map:tx,alphaTest:.5,side:T.DoubleSide}));m.position.set(0,1.91,.08);m.userData.custom=true
 const q=objeto45(()=>{
 C(0,1.31,0,.042,2.62,.042,0x613e28);beam(-.485,2.54,.06,.485,2.54,.06,.032,0xba8744)
 B(0,2.72,0,.034,.31,.033,0xd6a452);B(0,2.749,0,.18,.031,.032,0xd6a452)
 for(const j of [-1,1]){
 O(.481*j,2.54,.06,.084,.084,.084,0xe5b969)
 beam(.468*j,2.52,.06,.456*j,2.14,.071,.012,0xe5b969);O(.456*j,2.1,.071,.061,.128,.062,0xdeae57)
 }
 })
 q.add(m);return q
 }
 return {emblema,estandarte,selo,pano}
})()
