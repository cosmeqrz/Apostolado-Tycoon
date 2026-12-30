// Perfis locais de marcenaria. As instâncias compartilham a mesma malha em toda a nave.
const Oficio41=(()=>{
 const cache=new Map()
 function perfil(id,desenho){
  if(!cache.has(id)){
   const s=new T.Shape();desenho(s)
   const g=new T.ExtrudeGeometry(s,{depth:1,curveSegments:5,bevelEnabled:false})
   g.translate(0,0,-.5);g.rotateY(-Math.PI/2)
   cache.set(id,g)
  }
  return cache.get(id)
 }
 const friso=()=>perfil('friso',s=>{
  s.moveTo(-.5,-.5);s.lineTo(.36,-.5);s.lineTo(.36,-.28)
  s.quadraticCurveTo(.35,-.12,.48,.02);s.quadraticCurveTo(.56,.49,.33,.5)
  s.lineTo(-.33,.5);s.quadraticCurveTo(-.56,.49,-.48,.02);s.lineTo(-.36,-.28);s.lineTo(-.36,-.5);s.closePath()
 })
 // Leva o peso da dobradiça no pé do banco até a travessa da almofada.
 const braco=()=>perfil('braço',s=>{
  s.moveTo(.212,.20);s.quadraticCurveTo(.205,.30,.302,.29)
  s.bezierCurveTo(.395,.28,.424,.108,.588,.108)
  s.lineTo(.727,.108);s.lineTo(.727,.053);s.lineTo(.542,.053)
  s.bezierCurveTo(.40,.053,.353,.177,.255,.179);s.quadraticCurveTo(.22,.18,.212,.20)
 })
 function joelheira(w,m,pano,frente=false){
  const z=frente?-.82:.64,L=w-.36
  for(const j of [-1,1]){
   const x=j*(w/2-.18)
   if(!frente){
    put(braco(),x,0,0,.068,1,1,m)
    C(x,.237,.255,.088,.109,.088,bronze11,false,0,0,Math.PI/2)
    C(x-j*.058,.237,.255,.034,.014,.034,leaf11,false,0,0,Math.PI/2)
   }
   B(x,.083,z,.082,.07,.228,m,true)
   B(x,.028,z,.065,.056,.126,walnut)
  }
  B(0,.091,z,L,.052,.224,m,true)
  put(Torno29.almofada(),0,.148,z,L-.016,.081,.218,pano)
  for(const j of [-1,1])put(friso(),0,.133,z+j*.105,L-.085,.01,.008,shade18(pano))
 }
 // A batina pendurada abre do cabide até a bainha em pregas verticais.
 function veste(){
  if(!cache.has('pano')){
   const g=new T.CylinderGeometry(1,1,1,32,9,true),p=g.attributes.position
   for(let i=0;i<p.count;i++){
    const t=Math.atan2(p.getX(i),p.getZ(i)),v=.5-p.getY(i),a=Math.cos(t)
    const fold=Math.sin(8*t+.5*v)*(.012+.012*v)
    p.setXYZ(i,Math.sin(t)*(.047+.018*v+fold),.5-v-.065*Math.abs(a)*(1-v)**6+.006*Math.sin(t*5)*v**4,a*(.17+.044*v+fold))
   }
   g.computeVertexNormals();cache.set('pano',g)
  }
  return cache.get('pano')
 }
 return {friso,joelheira,veste}
})()
// Marcenaria, tecelagem, cantaria e jardim. Medidas em metros, origem no centro da base.
const arte18=(()=>{
 const madeiras=['Cedro','Nogueira','Carvalho'],tecidos=['Bordô','Azul-noite','Mirto'],metais=['Latão','Bronze','Prata'],pedras=['Travertino','Granito','Alabastro']
 const acabamentos={}
 function familia(itens,nomes){
 for(let k of itens.split(' ')){
 acabamentos[k]=nomes
 evolution11[k]=[[defs[k][0].split(' • ')[0]],[0],nomes]
 }}
 function novo(cat,i,k,n,w,d,preco,ic,txt,lv=0){
 defs[k]=[n,w,d,preco,ic,cat==='in'?1:0,lv];desc16[k]=txt
 categories11[cat][i][2]+=' '+k
 }
 novo('in',0,'banco4','Banco de medalhões',2.6,.86,285,'armchair','Estofado de veludo, painéis esculpidos e cruz nas laterais.',1)
 novo('in',1,'crucifixo18','Crucifixo de procissão',.85,.74,275,'cross','Cruz de altar sobre haste com pé torneado.')
 novo('in',1,'jose18','São José',.95,.95,335,'church','Com o Menino Jesus nos braços e o lírio, sinal de pureza.')
 novo('in',1,'coracao19','Sagrado Coração',.95,.95,390,'church','Jesus abençoa e mostra o Coração, com raios dourados.')
 novo('in',1,'fatima19','Nossa Senhora de Fátima',.95,.95,390,'church','De manto branco com orla de ouro, coroa e terço nas mãos.')
 novo('in',1,'antonio19','Santo Antônio',.95,.95,360,'church','Com o Menino Jesus sobre o livro e um lírio na mão.')
 novo('in',1,'teresinha19','Santa Teresinha',.95,.95,360,'church','Abraça o crucifixo e um ramo de rosas.')
 novo('in',1,'miguel19','São Miguel Arcanjo',1.3,1.1,680,'church','De espada erguida e balança na mão, vence o dragão.',1)
 novo('in',1,'anjo19','Anjo adorador',.95,1.2,420,'church','Ajoelhado em oração. Fica bem aos pares, um de cada lado do altar.',1)
 novo('in',2,'votivo18','Velário de promessas',1.36,.78,195,'flame','Duas fileiras de velas em copos de vidro.')
 novo('in',2,'ramalhete18','Ânfora de peônias',.95,.95,135,'flower-2','Pétalas em camadas e folhas de dois tons.')
 novo('in',3,'pia18','Pia de água benta',.89,.89,185,'droplets','Bacia de pedra polida com pé esculpido.')
 novo('in',3,'credencia18','Credência',1.36,.68,245,'archive','Mesa lateral com toalha, galhetas e bandeja.')
 novo('in',3,'estante18','Biblioteca baixa',1.86,.56,265,'archive','Livros encadernados, frisos e puxadores.')
 novo('in',3,'leitor18','Estante de missal',.86,.76,170,'archive','Livro aberto em suporte inclinado.')
 novo('in',4,'medalhao18','Tapete de rosetas',2.1,2.7,175,'scroll','Medalhão central com orla de folhas e franjas.')
 novo('out',1,'trelica18','Arco de roseiras',2.65,.88,255,'flower-2','Arco transitável de madeira com roseiras nas laterais.')
 novo('out',1,'urna18','Floreira de pedra',1.82,.78,120,'sprout','Jardineira com três moitas floridas.')
 novo('out',1,'aves18','Bebedouro de aves',1.5,1.5,215,'droplets','Taça de cantaria com dois pássaros esculpidos.')
 novo('out',1,'cipreste18','Cipreste italiano',1.35,1.35,95,'trees','Folhagem alta e estreita em canteiro circular.')
 novo('out',3,'mesa18','Mesa de piquenique',2.55,2.34,205,'house','Conjunto de madeira com bancos e toalha xadrez.')
 novo('out',3,'balaustre18','Balaustrada',2.4,.49,125,'columns-3','Guarda-corpo de pedra para delimitar caminhos.')
 novo('out',3,'lampiao18','Lampião duplo',1.62,.7,190,'lamp','Duas lanternas de vidro âmbar e braços de ferro.')
 passable11.push('trelica18')
 familia('banco banco2 banco3 banco4 assento armario confessor imagem genuflexorio credencia18 estante18 leitor18 mesa18 pulpito',madeiras)
 familia('santo jose18 coracao19 fatima19 antonio19 teresinha19 miguel19 anjo19 pia18 aves18 balaustre18 fonte cruz poco',pedras)
 familia('vela velario votivo18 crucifixo18 poste luminaria lampiao18',metais)
 familia('tapete medalhao18',tecidos)
 familia('passadeira',[tecidos[1],tecidos[2],tecidos[0]])
 familia('ramalhete18 jardim trelica18 urna18 rosas',['Rosa antigo','Marfim','Damasco'])
 familia('flor',['Branco','Pêssego','Amarelo'])
 familia('cipreste18 arbusto',['Oliva','Pinheiro','Sálvia'])
 const made=[0x965831,0x603929,0xc49156],metal=[0xd0a34e,0x976039,0xc2c6c8],stone=[0xdec191,0x827972,0xf6ebd7],cloth=[0x893f44,0x354c69,0x386154],rose=[0xbd545a,0xfff3d9,0xea9666],green=[0x657540,0x355843,0x778a63]
 // Gera uma única textura por padrão. Sem alterar a semente do mapa ou dos NPCs.
 const geometries=new Map()
 function padrao(id){
 if(geometries.has(id))return geometries.get(id)
 let cv=document.createElement('canvas'),c=cv.getContext('2d'),rug=id.startsWith('rug'),vert=id==='veioV'
 cv.width=512;cv.height=rug?1024:512
 let seed=3471,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 c.fillStyle='#f6f5f3';c.fillRect(0,0,512,1024)
 function linha(color,width,...pts){
 c.beginPath();c.moveTo(...pts.shift());for(let a of pts)c.lineTo(...a);c.strokeStyle=color;c.lineWidth=width;c.stroke()
 }
 if(vert){c.translate(512,0);c.rotate(Math.PI/2)}
 if(id.startsWith('veio')){
 for(let j=0;j<285;j++){
 let y=rand()*512,f=rand()*6
 let pts=[]
 for(let x=0;x<=512;x+=4){
 let d=y+6*Math.sin(x*.019+y*.06)+2*Math.sin(x*.054+f)
 for(let [a,b] of [[147,207],[352,417]])d+=Math.sign(y-b)*18*Math.exp(-(((x-a)/86)**2+((y-b)/36)**2))
 pts.push([x,d+rand()*1.4])
 }
 linha(j%5?'#6438202c':'#fffde79e',.6+rand()*3,...pts)
 }
 for(let [x,y] of [[147,207],[352,417]])for(let i=1;i<6;i++){c.beginPath();c.ellipse(x,y,i*8,i*2.9,-.045,0,7);c.strokeStyle='#602e1c47';c.stroke()}
 }else if(id==='xadrez'){
 for(let i=0;i<512;i+=64){c.fillStyle='#a3313799';c.fillRect(i,0,32,512);c.fillRect(0,i,512,32)}
 }else if(id==='pedra'){
 for(let j=0;j<14;j++){let y=rand()*512,pts=[];for(let x=0;x<520;x+=5){y+=rand()*12-4.4;pts.push([x,y])}linha('#846e6026',1+rand()*3,...pts)}
 }else if(rug){
 const i=+id.at(-1),base=['#8a3036','#2f4465','#305747'][i%3],dark=['#4a1f29','#1e2b43','#203b34'][i%3],oro='#d2a75f',flor='#f7dfad'
 c.fillStyle=base;c.fillRect(0,0,512,1024)
 function estrela(x,y,r,n,fill,cor){
 c.beginPath()
 for(let j=0;j<n*2;j++){let a=j*Math.PI/n,d=j%2?r*.67:r;c.lineTo(x+d*Math.sin(a),y+d*Math.cos(a))}
 c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=cor;c.lineWidth=2;c.stroke()
 }
 for(let j=0;j<18;j++)for(let k=0;k<10;k++)estrela(k*56+(j%2)*28,j*60,12,4,dark,'#bc884e')
 for(let [v,w,col] of [[36,67,dark],[10,6,oro],[19,2,flor],[60,3,flor],[69,7,oro],[79,2,oro]]){
 c.lineWidth=w;c.strokeStyle=col;c.strokeRect(v,v,512-2*v,1024-2*v)
 }
 for(let j=0;j<2;j++){
 for(let y=40;y<1020;y+=45)estrela(j?472:40,y,15,6,oro,flor)
 for(let x=84;x<460;x+=43)estrela(x,j?984:40,14,6,oro,flor)
 }
 for(let y of i>=3?[512]:[229,512,795]){
 c.save();c.translate(256,y);c.scale(1,i>=3?1.86:1)
 for(let [r,col] of [[151,oro],[141,dark],[113,oro],[97,base],[58,flor],[43,dark],[18,oro]])estrela(0,0,r,i>=3?12:8,col,flor)
 for(let n=0;n<16;n++){c.rotate(Math.PI/8);c.beginPath();c.ellipse(0,72,6,14,0,0,7);c.fillStyle=oro;c.fill()}
 c.restore()
 }
 }
 for(let i=0;i<(rug?74000:24000);i++){c.fillStyle=i%2?'#36282423':'#ffffff63';c.fillRect(rand()*512,rand()*cv.height,1+rand()*2,1+rand()*2)}
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const geo=new T.BoxGeometry()
 geo.userData.finish=new T.MeshLambertMaterial({map})
 geometries.set(id,geo);return geo
 }
 const grain=new Set([timber,walnut,ebony11,0x714127,0x80442b,0x905235,0x714429,0x865031,0x734025,0x532e21,0x482519,...made])
 function superficie(g,c,w,h,d){
 if(g!==cube||Math.max(w,h,d)<.23)return g
 if(grain.has(c))return padrao(h>Math.max(w,d)?'veioV':'veio')
 if([plaster,ivory11,trim,...stone].includes(c))return padrao('pedra')
 return g
 }
 function piso(c,inside){
 const ctx=c.getContext('2d');ctx.save();ctx.resetTransform()
 let a=57,r=()=>((a=Math.imul(a,1664525)+1013904223>>>0)/4294967296)
 if(inside){
 for(let x=0;x<c.width;x+=16)for(let y=0;y<c.height;y+=16){
 ctx.fillStyle='#fff4cd50';ctx.fillRect(x+1,y+1,14,1);ctx.fillRect(x+1,y+1,1,13)
 ctx.fillStyle='#59342137';ctx.fillRect(x+1,y+15,15,1);ctx.fillRect(x+15,y+1,1,14)
 if((x+y)%64===0){ctx.beginPath();ctx.moveTo(x-2,y);ctx.lineTo(x,y-2);ctx.lineTo(x+2,y);ctx.lineTo(x,y+2);ctx.fillStyle='#806247b0';ctx.fill()}
 }
 for(let j=0;j<31000;j++){
 let x=r()*1024,y=r()*1024;ctx.fillStyle=j%2?'#7a503120':'#fff9da45';ctx.fillRect(x,y,1+r()*3,1)
 }
 }else{
 for(let i=0;i<23000;i++){
 const x=r()*1370+339,y=r()*786+471
 for(let j=-1;j<=1;j++){ctx.strokeStyle=j?'#4a612723':'#e4e19a47';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+j*(1+r()*2),y-1-r()*3);ctx.stroke()}
 }
 }
 ctx.restore()
 }


 function moldura(x,y,z,w,h,cor,b){
 B(x,y,z,w,h,.044,cor,true)
 for(let j of [-1,1]){
 B(x+j*(w/2-.042),y,z+.032,.044,h-.054,.04,b)
 B(x,y+j*(h/2-.042),z+.032,w-.068,.04,.04,b)
 }}
 function roseta(x,y,z,r,b){
 for(let k=0;k<8;k++){let a=k*.7854;O(x+r*.62*Math.sin(a),y+r*.62*Math.cos(a),z,r*.38,r*.79,.031,b,false,0,0,-a)}
 O(x,y,z+.02,r*.61,r*.61,.042,leaf11)
 }
 function cruz(x,y,z,h,c){B(x,y,z,h*.126,h,.033,c);B(x,y+h*.159,z,h*.68,h*.127,.04,c)}
 function banco(t,w,i){
 const n=['assento','banco','banco2','banco3','banco4'].indexOf(t),m=made[i],b=n>=3?leaf11:walnut
 for(let j of [-1,1]){
 let x=j*(w/2-.107)
 B(x,.08,0,.195,.16,.8,m,true);B(x,.174,0,.16,.045,.727,walnut)
 B(x,.34,0,.124,.31,.599,m,true)
 B(x,.759,.209,.135,.759,.275,m,true)
 B(x,.663,-.044,.146,.194,.38,m)
 B(x,.78,-.006,.169,.069,.62,m,true)
 B(x,.818,-.004,.177,.022,.59,m)
 for(const v of [-1,1])B(x+v*.076,.682,-.068,.013,.092,.319,shade18(m))
 O(x,.755,-.305,.167,.123,.14,m)
 if(n>=2){
 turn11(x,.265,-.238,.135,.488,m,foot11)
 O(x,1.13,.214,.158,.254,.254,m)
 local12(x+j*.069,.89,.209,j,()=>{cruz(0,0,0,.243,b);if(n>=3)roseta(0,.245,0,.083,b)})
 }
 }
 for(let k=-1;k<=1;k++)B(0,.497,k*.203-.047,w-.218,.103,.194,m,true)
 if(n>=2)put(Torno29.almofada(),0,.572,-.048,w-.327,.095,.55,n===4?cloth[i]:0x62372a)
 if(n===0){for(let y of [.72,.91,1.1])B(0,y,.279,w-.15,.137,.092,m,true);return}
 B(0,.84,.309,w-.243,.531,.089,m,true)
 put(Oficio41.friso(),0,1.166,.303,w-.131,.05,.178,m)
 B(0,.417,.184,w-.246,.092,.073,walnut)
 if(n===1)put(Oficio41.friso(),0,.517,-.339,w-.257,.07,.052,m)
 for(let y of [.591,1.119]){
 B(0,y,.303,w-.151,.073,.166,m,true)
 B(0,y-.041,.314,w-.202,.022,.144,b)
 }
 for(let j=-1;j<=1;j++)for(let v of [-1,1])local12(j*.741,.861,.309+v*.05,v<0?2:0,()=>{
 moldura(0,0,0,.71,.401,n===4?cloth[i]:m,n===1?m:walnut)
 if(n===3)cruz(0,0,.036,.224,b)
 if(n===4)roseta(0,0,.035,.117,b)
 })
 }
 function gabinete(t,i){
 const m=made[i],w=defs[t][1],d=defs[t][2],f=d/2-(['confessor','armario'].includes(t)?.177:.084),l=t==='estante18',h=l?1.53:t==='imagem'?2.35:2.55
 B(0,h/2,-f,w-.083,h,.125,m,true)
 for(let j of [-1,1]){B(j*(w/2-.089),h/2,0,.103,h,d-.08,m,true);col11(j*(w/2-.12),.135,f,h-.246,.12,m,bronze11)}
 for(let [y,k] of [[.079,0],[.175,.06],[h-.087,.089],[h,.02],[h+.07,0]]){
 B(0,y,0,w-k,y===.079?.158:.075,d-k,m,true)
 if(y===h)B(0,y-.044,f+.043,w-.061,.014,.035,leaf11)
 }
 if(l){
 for(let j=0;j<3;j++){
 let y=.21+j*.425
 B(0,y,0,w-.231,.049,d-.04,m,true)
 for(let k=0;k<14;k++){
 let x=(k-6.5)*.106,h=.27+.085*Math.sin((k+j)*3.75)**2
 B(x,y+.025+h/2,.012,.101,h,.316,[0x813d34,0x364650,0x997149,0x495037,0x5f3027][(j*5+k)%5])
 for(let dy of [.063,h-.018,h-.045])B(x,y+dy,.174,.087,.011,.013,leaf11)
 }}
 }else if(t==='armario'){
 for(let j of [-1,1]){
 B(j*.449,1.327,f-.036,.882,2.254,.085,m,true)
 for(let [y,h] of [[.642,.762],[1.73,1.298]])moldura(j*.449,y,f+.03,.794,h,m,walnut)
 roseta(j*.449,1.97,f+.07,.136,bronze11)
 O(j*.105,1.226,f+.119,.083,.089,.11,leaf11)
 }
 }else if(t==='confessor'){
 for(let j of [-1,1]){
 moldura(j*.714,1.31,f,.41,2.211,m,walnut)
 for(let k=-2;k<=2;k++)B(j*.714+k*.057,1.49,f+.04,.023,.65,.027,walnut)
 }
 for(let k=-9;k<=9;k++){
 const len=2.06-.004*k*k
 O(k*.054,h-.027-len*.5,f-.04,.128,len+.061,.142,k%2?0x632333:0x812e3f)
 }
 B(0,2.293,f+.057,1.05,.193,.126,m,true);roseta(0,2.29,f+.128,.083,leaf11)
 B(0,.292,f,.98,.206,.117,m,true)
 }else{
 moldura(0,1.34,-f+.078,w-.32,1.875,0x414b60,leaf11)
 B(0,.43,0,w-.31,.134,d-.052,m,true)
 imagem19('maria',0,.5,.02,.72)
 for(let j of [-1,1])wax11(j*.468,.501,.121,.66)
 }
 if(!l&&t!=='armario'){turn11(0,h+.1,0,.389,.154,m,dome11);cruz(0,h+.443,0,.464,leaf11)}
 }
 function flores(x,y,z,r,cor,n=7){
 for(let j=0;j<n;j++){
 let a=j*2.4,u=x+Math.sin(a)*r*(j?1:0),v=z+Math.cos(a)*r*(j?1:0),h=y+r*(j?1.3+.55*Math.sin(3.13*a):2.25)
 beam(x,y-.083,z,u,h,v,.02,0x465d32)
 for(let k=0;k<3;k++)put(Torno29.folha(),x+(u-x)*(.35+.25*k),y+(h-y)*(.2+.27*k),z+(v-z)*(.35+.25*k),r*.9,r*.8,r*1.15,green[(j+k)%3],false,-.25*k,a+(k-1)*1.3)
 put(Torno29.flor('rosa'),u,h-.12*r,v,1.22*r,1.12*r,1.22*r,j%3?cor:shade18(cor),false,j?.42:0,a)
 }}
 function mesa(t,i){
 const m=made[i],b=t==='genuflexorio'
 for(let j of [-1,1]){
 if(b){
 B(j*.488,.07,0,.126,.14,.799,m,true)
 turn11(j*.474,.118,-.26,.169,.882,m,foot11)
 }else for(let k of [-1,1])turn11(j*.54,0,k*.218,.168,.932,m,foot11)
 }
 if(b){
 moldura(0,.566,-.26,.687,.668,m,walnut);cruz(0,.588,-.212,.433,leaf11)
 for(const j of [-1,1]){
  B(j*.382,.572,-.259,.124,.066,.064,walnut)
  B(j*.29,.55,-.287,.026,.67,.03,walnut)
 }
 put(Oficio41.friso(),0,.888,-.26,.913,.059,.087,m)
 B(0,.163,.112,1.148,.122,.506,m,true);put(Torno29.almofada(),0,.262,.112,1.1,.13,.47,cloth[i])
 B(0,1,-.248,1.184,.115,.317,m,true);put(Torno29.almofada(),0,1.085,-.248,1.14,.1,.3,cloth[i])
 }else{
 B(0,.851,0,1.156,.137,.469,m,true);B(0,.946,0,1.343,.094,.657,m,true)
 B(0,1,0,.778,.022,.67,ivory11)
 B(0,.876,.329,.777,.258,.018,ivory11);cruz(0,.866,.344,.155,bronze11)
 C(0,1.029,0,.659,.038,.385,leaf11)
 for(let j of [-1,1]){turn11(j*.146,1.052,0,.176,.269,j<0?0x863f46:0x9bafae,urn11);C(j*.146,1.333,0,.127,.037,.127,leaf11);O(j*.146,1.371,0,.056,.063,.056,leaf11)}
 }}
 function leitura(t,i){
 let m=made[i],p=t==='pulpito',h=p?1.56:1.17
 if(p){
 C(0,.031,0,1.31,.062,1.31,walnut)
 C(0,.227,0,1.23,.074,1.23,walnut)
 C(0,.269,0,1.255,.036,1.255,m)
 for(let j=0;j<8;j++)local12(0,0,0,j*.5,()=>{
 moldura(0,.846,.566,.446,1.129,m,walnut)
 cruz(0,.868,.602,.306,leaf11)
 turn11(.222,.244,.549,.092,1.132,m,foot11)
 })
 for(let y of [.12,1.427])put(Torno29.torno([[0,0],[.46,0],[.5,.12],[.5,.34],[.47,.42],[.47,.6],[.5,.7],[.5,.9],[.47,1],[0,1]]),0,y-.084,0,1.409,.168,1.409,m)
 }else turn11(0,0,0,.56,1.154,m,foot11)
 B(0,h,0,.766,.062,.524,m,true,.33)
 for(let j of [-1,1]){
 B(j*.159,h+.057,0,.308,.043,.411,ivory11,true,.33,0,j*.085)
 for(let k=-3;k<=3;k++)B(j*.16,h+.099-k*.013,k*.038,.204,.006,.009,k===-3?0x883233:0x584632,false,.33,0,j*.085)
 }
 B(0,h-.021,.245,.756,.089,.043,walnut)
 }


 function luz(t,i){
 let m=metal[i],n=t==='lampiao18',h=t==='luminaria'?1.34:2.22
 turn11(0,0,0,.46,.702,m,foot11)
 C(0,.69+(h-.69)/2,0,.111,h-.69,.111,0x3e3935)
 for(let y of [.69,.81,h-.29,h-.073,h])C(0,y,0,.166,.051,.166,m)
 for(let j of n?[-1,1]:[0]){
 const x=j*.55
 if(n){
 beam(0,h,0,x,h,0,.081,m);beam(0,h-.41,0,x,h,0,.044,m)
 put(ring14,j*.231,h-.105,0,.198,.198,.198,m)
 }
 turn11(x,h,0,.435,.144,m,foot11)
 C(x,h+.413,0,.334,.546,.334,0xffe0a6)
 for(let k=0;k<6;k++){let a=k*1.0472;C(x+Math.sin(a)*.176,h+.408,Math.cos(a)*.176,.029,.562,.029,0x473831)}
 for(let y of [.155,.659])C(x,h+y,0,.45,.047,.45,m)
 turn11(x,h+.682,0,.521,.206,0x374347,dome11);O(x,h+.906,0,.099,.108,.099,m);flame15(x,h+.42,0,2)
 }}
 function bacia(t,i){
 let m=stone[i],a=t==='aves18',w=a?1.4:.84
 turn11(0,0,0,w*.657,.852,m,foot11)
 turn11(0,.831,0,w,.269,m,[[0,0],[.21,.06],[.33,.21],[.472,.63],[.501,.839],[.5,1],[.421,1],[.416,.69],[0,.4]])
 C(0,1.047,0,w*.847,.03,w*.847,0x7ba2a0)
 for(let k=0;k<16;k++)O(.37*w*Math.sin(k*.393),.935,.37*w*Math.cos(k*.393),.079,.127,.081,m)
 if(a)for(let j of [-1,1]){
 put(Torno29.passaro(),j*.6,1.12,j*.08,.62,.62,.62,0xffffff,false,j<0?.22:-.08,-j*1.35)
 for(const q of [-1,1])beam(j*.6,1.17,j*.08+q*.03,j*.6,1.085,j*.08+q*.035,.012,0x8a5a3a)
 }}
 const verde29=[0x6f8f52,0x5f8049,0x82a05e]
 function trelica(i){
 for(let j of [-1,1]){
 for(let z of [-.243,.243]){
 B(j*1.071,1.086,z,.122,2.172,.133,timber,true)
 for(let k=0;k<8;k++){let a=k*.19635;beam(j*1.071*Math.cos(a),2.17+.84*Math.sin(a),z,j*1.071*Math.cos(a+.19635),2.17+.84*Math.sin(a+.19635),z,.121,timber)}
 }
 for(let k=0;k<7;k++){
 let y=.231+k*.287;B(j*1.071,y,0,.076,.071,.599,walnut)
 beam(j*1.081,y,-.24,j*1.081,y+.31,.24,.034,timber)
 Paisagem28.ramo(j*1.084,y+.04,Math.sin(k)*.16,.42,.5,.62,verde29[k%3],k)
 if(k%2===0)flores(j*1.075,y,-.214,.135,rose[i],4)
 }
 for(let k=0;k<5;k++){
 let a=(k+.5)*.314,x=j*1.071*Math.cos(a),y=2.17+.84*Math.sin(a)
 B(x,y,0,.082,.13,.757,timber);Paisagem28.ramo(x,y+.075,.006,.6,.42,.78,verde29[k%3],k*1.7)
 flores(x,y-.126,.297,.139,rose[i],4)
 }}
 }
 function porta(z,w,h){
 for(let j of [-1,1]){
 let x=j*w*.245
 for(let [y,H] of [[1.044,.67],[2.157,.725]]){
 moldura(x,y,z,w*.397,H,walnut,timber)
 B(x,y,z+.037,w*.31,H-.176,.024,0x905235,true)
 roseta(x,y,z+.056,.107,bronze11)
 }
 for(let y of [.786,1.794,2.518]){
 let X=j*w*.415;B(X,y,z+.07,w*.17,.057,.031,0x423732)
 for(let k of [-1,1])O(X+k*.116,y,z+.095,.028,.033,.024,leaf11)
 }
 B(j*.033,1.635,z+.025,.064,2,.055,walnut,true)
 B(j*.168,h,z+.045,.138,.274,.051,0x65432b,true)
 O(j*.168,h,z+.116,.106,.134,.11,leaf11)
 }
 }
 function exterior18(t,i){
 const rock=stone[i],water=0x689598
 if(t==='cruz'){
 for(let j=0;j<3;j++)B(0,j*.17+.085,0,1.538-j*.218,.168,1.538-j*.218,rock,true)
 col11(0,.51,0,.81,.603,rock,bronze11)
 B(0,1.6,0,.171,1,.093,walnut);turn11(0,1.1,0,.42,.16,rock,[[0,0],[.5,0],[.5,.3],[.42,.5],[.42,.7],[.3,1],[0,1]])
 cross14(0,2.96,0,1.599,bronze11)
 return
 }
 if(t==='fonte'){
 const sombra=shade18(rock)
 turn11(0,0,0,2.97,.383,rock,[[0,0],[.5,0],[.5,.21],[.47,.23],[.47,.36],[.45,.45],[.451,.77],[.466,.82],[.466,.98],[0,.98]])
 C(0,.096,0,2.917,.025,2.917,sombra)
 C(0,.306,0,2.78,.054,2.78,sombra)
 C(0,.39,0,2.582,.044,2.582,water)
 for(let j=0;j<24;j++){
 let a=j*Math.PI/12;B(1.351*Math.sin(a),.423,1.351*Math.cos(a),.347,.158,.223,rock,true,0,a)
 }
 turn11(0,.398,0,.81,1.013,rock,foot11)
 for(const [y,r] of [[.497,.742],[.646,.416],[1.108,.441],[1.224,.336]]){
 C(0,y,0,r,.034,r,sombra)
 }
 for(let i=0;i<16;i++){
 const a=i*Math.PI/8
 put(orb,.41*Math.sin(a),1.385,.41*Math.cos(a),.138,.156,.457,sombra,false,-.4,a)
 }
 turn11(0,1.21,0,1.478,.321,rock,[[0,0],[.118,0],[.367,.45],[.47,.66],[.5,1],[0,1]])
 C(0,1.536,0,1.356,.026,1.356,water)
 turn11(0,1.54,0,.342,.445,rock,foot11)
 C(0,1.915,0,.28,.049,.28,sombra)
 turn11(0,1.967,0,.238,.302,0xaa8450,[[0,0],[.37,0],[.5,.2],[.45,.54],[.31,.78],[0,1]])
 C(0,1.511,0,1.476,.036,1.476,sombra)
 for(let j=0;j<8;j++){
 let a=j*.7854,x=Math.cos(a),z=Math.sin(a)
 for(let k=0;k<6;k++){
 let v=k/6,u=(k+1)/6
 beam(x*(.661+.351*v),1.55-1.14*v*v,z*(.661+.351*v),x*(.661+.351*u),1.55-1.14*u*u,z*(.661+.351*u),.022,0xb2d7ce)
 }
 put(anel24,x,.429,z,.125,.071,.125,0xc5dcd4)
 }
 return
 }
 C(0,.069,0,2.446,.138,2.446,rock,true)
 for(let j=0;j<6;j++)for(let k=0;k<17;k++){
 let a=(k+j%2*.5)*Math.PI*2/17
 B(Math.sin(a),.218+j*.172,Math.cos(a),.368,.172,j===5?.366:.284,rock,true,0,a)
 }
 C(0,.509,0,1.833,.047,1.833,0x304448)
 for(let j of [-1,1]){
 B(j*1.021,1.897,0,.166,1.878,.166,timber,true)
 beam(j*1.021,2.179,0,j*.478,2.868,0,.093,walnut)
 for(let y of [1.184,1.318,2.153])B(j*1.021,y,0,.2,.049,.203,bronze11)
 }
 C(0,1.988,0,.135,2.442,.135,walnut,true,0,0,1.571)
 for(let j=-4;j<=4;j++)C(j*.032,1.988,0,.191,.03,.191,trim,false,0,0,1.571)
 C(0,1.677,.084,.028,.643,.028,trim)
 C(0,1.285,.084,.413,.367,.413,timber,true);for(let y of [1.15,1.404])C(0,y,.084,.427,.043,.427,slate)
 for(let j of [-1,1]){
 B(0,2.74,j*.499,2.47,.107,1.206,walnut,true,j*.57)
 for(let k=-7;k<=7;k++)C(k*.162,2.798,j*.502,.15,1.197,.15,0xb35d3c,false,1.571+j*.57)
 }
 C(0,3.108,0,.187,2.524,.187,0x914a34,false,0,0,1.571)
 }
 function objeto(t,a){
 let i=a.style||0,m=metal[i],w=defs[t]?.[1],d=defs[t]?.[2]
 switch(t){
 case 'fonte':case 'cruz':case 'poco':exterior18(t,i);break
 case 'banco':case 'banco2':case 'banco3':case 'banco4':case 'assento':banco(t,w,i);break
 case 'confessor':case 'armario':case 'estante18':case 'imagem':gabinete(t,i);break
 case 'genuflexorio':case 'credencia18':mesa(t,i);break
 case 'leitor18':case 'pulpito':leitura(t,i);break
 case 'tapete':case 'passadeira':case 'medalhao18':
 if(t==='passadeira')i=(i+1)%3
 put(padrao('rug'+(i+(t==='medalhao18'?3:0))),0,.034,0,w,.039,d-.087,0xffffff,true)
 for(let j of [-1,1])for(let k=-20;k<=20;k++)B(k*w/42,.027,j*(d/2-.034),w/71,.021,.067,0xe9cd97)
 break
 case 'santo':case 'jose18':
 pedestal19(.82,.64,stone[i]);imagem19(t==='santo'?'maria':'jose',0,.82,-.02,.88);break
 case 'coracao19':case 'fatima19':case 'antonio19':case 'teresinha19':case 'miguel19':pedestal19(t==='miguel19'?.7:.82,t==='miguel19'?.94:.64,stone[i]);imagem19(t.slice(0,-2),0,t==='miguel19'?.7:.82,-.02,t==='miguel19'?.92:.88);break
 case 'anjo19':pedestal19(.4,.92,stone[i]);imagem19('anjo',0,.4,.04,.95);break
 case 'vela':case 'velario':case 'crucifixo18':
 turn11(0,0,0,.466,1.078,m,foot11)
 if(t==='crucifixo18'){C(0,1.21,0,.041,.557,.041,m);cross14(0,1.924,0,.891,m);break}
 for(let j of (t==='vela'?[0]:[-1,0,1])){
 if(j)beam(0,.911,0,j*.276,1.086,0,.043,m)
 wax11(j*.276,1.08,0,j?.736:.914)
 }break
 case 'votivo18':
 for(let x of [-.548,.548])for(let j of [-1,1])turn11(x,0,j*.263,.171,j===1?.862:1.055,m,foot11)
 for(let j of [-1,1]){
 let y=j===1?.865:1.051
 B(0,y,j*.18,1.297,.082,.349,m,true)
 for(let k=-3;k<4;k++){
 C(k*.174,y+.115,j*.18,.133,.163,.133,0x8b2833)
 C(k*.174,y+.197,j*.18,.113,.014,.113,ivory11)
 O(k*.174,y+.247,j*.18,.043,.108,.043,0xffb04e)
 }}
 cruz(0,1.449,-.304,.489,m);C(0,1.14,-.304,.042,.214,.042,m)
 break
 case 'pia18':case 'aves18':bacia(t,i);break
 case 'flor':case 'rosas':case 'ramalhete18':
 turn11(0,0,0,.437,.621,ivory11,urn11)
 for(let y of [.052,.604])C(0,y,0,.419,.029,.419,leaf11)
 flores(0,.593,0,w*.314,t==='flor'?[ivory11,0xe59475,0xf5d889][i]:rose[i],t==='ramalhete18'?13:7);break
 case 'luminaria':case 'poste':case 'lampiao18':luz(t,i);break
 case 'trelica18':trelica(i);break
 case 'balaustre18':
 for(let y of [.091,.974]){B(0,y,0,2.397,.162,.431,stone[i],true);B(0,y+.09,0,2.397,.057,.476,stone[i])}
 for(let j=-3;j<=3;j++)turn11(j*.333,.201,0,.279,.697,stone[i],foot11)
 break
 case 'mesa18':
 for(let j of [-1,1]){
 for(let k of [-1,1])beam(j*.836,.035,k*.758,j*.836,.85,-k*.293,.114,made[i])
 B(j*.834,.406,0,.139,.144,2.083,made[i],true)
 for(let k of [-1,1])B(0,.507,j*.889+k*.115,2.501,.095,.212,made[i],true)
 }
 for(let k=-2;k<=2;k++)B(0,.884,k*.203,2.519,.104,.199,made[i],true)
 put(padrao('xadrez'),0,.945,0,.776,.023,1.024,0xffffff)
 for(let j of [-1,1])put(padrao('xadrez'),0,.79,j*.514,.776,.335,.018,0xffffff)
 bouquet11(0,.962,0,.719,rose[i]);break
 case 'ar':
 B(0,1,0,1.134,2,.663,0xe6e2d9,true);B(0,1.421,.339,1.039,.709,.026,0x464d4f)
 for(let j=0;j<11;j++)B(0,1.118+.058*j,.348,1.014,.028,.043,0xc4bfb4,false,-.34)
 B(0,.17,0,1.157,.17,.678,0xcac4b9,true)
 for(let n=0;n<6;n++)B(0,.308+n*.043,.336,.964,.019,.018,0x817e77)
 for(const j of [-1,1])B(j*.568,1.25,0,.018,.13,.26,0xb7b2aa)
 B(.32,.834,.365,.09,.034,.018,0x6b926e)
 B(0,.772,.34,.986,.275,.021,0xd4cec2,true);B(0,.841,.361,.173,.067,.021,slate)
 break
 default:return false
 }
 return true
 }
 return {superficie,piso,objeto,acabamentos,banco,porta}
})()

