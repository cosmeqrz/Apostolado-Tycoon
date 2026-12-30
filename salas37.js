// Interiores dos encontros. As superfícies repetidas usam as mesmas malhas e materiais.
const Salas37=(()=>{
 const madeira=0x67422e,escuro=0x442a20,mel=0x996239,ouro=0xc29752,linho=0xefe1c5,azul=0x385369,vinho=0x7c3840,prata=0xb5af9f
 const {sin,cos,PI}=Math
 const torno=(x,y,z,perfil,c,k=1)=>put(Torno29.torno(perfil),x,y,z,k,k,k,c)
 const haste=(a,b,c,r=.009)=>beam(...a,...b,r,c)
 const aula=[
 ['Virtudes teologais','Quais são as virtudes teologais?',['Fé','Esperança','Caridade'],'Como praticamos a caridade?','Começamos em casa, amando e servindo o próximo por amor de Deus.'],
 ['Virtudes cardeais','Quais são as virtudes cardeais?',['Prudência','Justiça','Fortaleza','Temperança'],'O que é a prudência?','É a virtude que nos ajuda a escolher os meios certos para fazer o bem.'],
 ['Os sete sacramentos','Quantos são os sacramentos?',['Batismo','Confirmação','Eucaristia','Penitência','Extrema-Unção','Ordem','Matrimônio'],'Como nos preparamos para a Confissão?','Começamos pelo exame de consciência e pedimos a Deus a graça do arrependimento.'],
 ['Dons do Espírito Santo','Quais são os sete dons?',['Sabedoria','Entendimento','Conselho','Fortaleza','Ciência','Piedade','Temor de Deus'],'O que é o dom da fortaleza?','É o dom que nos dá coragem para perseverar no bem diante das dificuldades.']
 ]
 const tema=()=>aula[s.day%aula.length]
 function moldura(x,y,z,w,h){
 B(x,y,z,w+.16,h+.16,.075,madeira,true)
 for(const lado of [-1,1])for(const [d,l,c] of [[.061,.034,escuro],[.033,.025,mel],[.009,.018,ouro]]){
 B(x+lado*(w/2+d),y,z+.046,l,h+2*d,.03,c)
 B(x,y+lado*(h/2+d),z+.046,w+2*d,l,.03,c)
 }}
 function estampa(x,y,z,w,id){
 const h=w*800/512;moldura(x,y,z,w,h)
 put(Galeria26.tela(id),x,y,z+.049,w,h,1,0xffffff)
 }
 function livros(x,y,z,n){
 for(let k=0;k<n;k++){
 const X=x+.073*k,h=.215+.049*sin(k*11+.4)
 B(X,y+h/2,z,.069,h,.16,[azul,vinho,escuro,0x53604b,0x985f3c][k%5])
 B(X,y+h-.008,z,.055,.01,.144,linho)
 for(const t of [.13,.7,.85])B(X,y+h*t,z+.081,.065,.009,.005,ouro)
 }}
 function paineis(w,z){
 const n=Math.round(w/.7)
 for(let i=0;i<=n;i++)B(-w/2+i*w/n,.52,z+.047,.039,.94,.047,madeira)
 for(const y of [.068,.93,1.074])B(0,y,z+.063,w,.045,.045,y===1.074?mel:madeira)
 }
 function aula37(){
 start();paineis(9.4,-3.6)
 for(const z of [-1.6,1.1])janela23(z,4.7)
 const x=.65,y=1.88,z=-3.49,w=3.75,h=1.69
 moldura(x,y,z,w,h)
 B(x,y-h/2-.065,z+.09,w+.24,.045,.18,madeira)
 for(let k=0;k<3;k++)B(x+.21*k,y-h/2-.027,z+.135,.15,.025,.025,k===1?0xe1bc68:linho)
 B(1.99,.997,-3.36,.28,.064,.109,escuro)
 B(1.99,1.031,-3.36,.26,.028,.105,mel)
 estampa(-2.05,2.08,-3.51,.78,0);estampa(3.37,2.08,-3.51,.78,2)
 // Estante baixa com o catecismo e um livro aberto sobre a tribuna.
 B(3.48,.485,-3.375,1.73,.97,.14,escuro,true)
 for(const j of [-1,1])B(3.48+j*.848,.504,-3.11,.063,.96,.53,madeira)
 for(const y of [.11,.53,.96]){
 B(3.48,y,-3.11,1.81,.075,.55,mel)
 livros(2.78,y+.04,-2.992,y>.8?9:17)
 }
 B(-2.47,.53,-2.21,.69,1.04,.47,madeira,true)
 B(-2.47,.55,-1.965,.55,.78,.025,mel)
 B(-2.47,.55,-1.943,.46,.695,.028,madeira)
 for(const [dy,w,h] of [[0,.044,.4],[.076,.25,.042]])B(-2.47,.56+dy,-1.915,w,h,.027,ouro)
 B(-2.47,.08,-2.21,.83,.15,.61,escuro);B(-2.47,1.065,-2.21,.9,.095,.65,mel,true)
 for(const j of [-1,1]){
 B(-2.47+j*.146,1.136,-2.18,.295,.04,.41,vinho)
 B(-2.47+j*.145,1.171,-2.18,.275,.04,.38,linho,false,0,0,-j*.095)
 for(let k=0;k<10;k++)B(-2.47+j*.145,1.195,-2.32+.029*k,.209,.002,.003,0x84705a,false,0,0,-j*.095)
 }
 bake()
 const c=document.createElement('canvas');c.width=1536;c.height=692
 const g=c.getContext('2d'),[titulo,pergunta,respostas]=tema()
 const tinta=g.createLinearGradient(0,0,1536,692);tinta.addColorStop(0,'#304940');tinta.addColorStop(1,'#182e2d')
 g.fillStyle=tinta;g.fillRect(0,0,1536,692)
 for(let i=0;i<8000;i++){g.fillStyle=i%2?'#e9efde0b':'#090c110d';g.fillRect((i*57.15)%1536,345+344*sin(17.3*i),3+i%21,2)}
 g.strokeStyle='#d6c386';g.lineWidth=3;g.strokeRect(30,28,1476,636)
 g.fillStyle='#e4c890';g.textAlign='center';g.font='bold 34px Georgia';g.fillText('✠    C A T E C I S M O    M A I O R    •    S Ã O    P I O    X    ✠',768,87)
 g.fillStyle='#fffbeb';g.font='italic 86px Georgia';g.fillText(titulo,768,196)
 g.fillStyle='#eddbad';g.font='italic 52px Georgia';g.fillText(pergunta,768,279)
 const ext=respostas.length>4
 g.textAlign=ext?'left':'center';g.font=(ext?57:64)+'px Georgia'
 respostas.forEach((r,i)=>{const X=ext?i<4?210:804:768,Y=366+(ext?i%4:i)*78
 g.fillStyle='#fcf6df';g.fillText((ext?(i+1)+'.  ':'')+r,X,Y)})
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8
 const q=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx}))
 q.position.set(x,y,z+.049);q.userData.custom=true;root.add(q)
 }
 function vela(x,y,z){
 torno(x,y,z,[[0,0],[.078,0],[.08,.014],[.055,.024],[.046,.037],[.019,.055],[.014,.099],[.028,.119],[.015,.14],[.017,.178],[.058,.184],[.057,.2],[0,.199]],ouro)
 C(x,y+.299,z,.052,.207,.052,0xffefd8);C(x,y+.407,z,.006,.017,.006,escuro)
 flame15(x,y+.435,z,.5)
 }
 function jarra(x,y,z,c,k=1){
 torno(x,y,z,[[0,0],[.069,0],[.07,.018],[.087,.038],[.098,.094],[.094,.149],[.07,.195],[.052,.21],[.055,.249],[.068,.257],[.068,.268],[.052,.268],[.047,.232],[0,.219]],c,k)
 for(let i=0;i<10;i++){
 const pt=t=>[x+k*(.073+.068*sin(t)),y+k*(.163+.076*cos(t)),z]
 haste(pt(i*PI/10),pt((i+1)*PI/10),c,.014*k)
 }
 for(const [d,r] of [[.025,.082],[.14,.097],[.25,.062]])C(x,y+d*k,z,2*r*k,.009*k,2*r*k,ouro)
 }
 function buque(x,y,z){
 jarra(x,y,z,azul,1.31)
 for(let i=0;i<9;i++){
 const a=i*2.4,X=x+sin(a)*.143,Z=z+cos(a)*.115,Y=y+.5+.11*cos(i*3.2)
 haste([x,y+.28,z],[X,Y,Z],0x4e6138,.007)
 for(let l=0;l<6;l++)O(X+.028*sin(l*PI/3),Y+.022*cos(l*PI/3),Z+.019*cos(l*PI/3),.048,.048,.043,i%3?linho:vinho)
 O(X,Y,Z+.023,.035,.035,.033,ouro)
 }}

 function naMao(cafe){
 if(!cafe){
 B(0,0,.026,.017,.009,.138,prata)
 O(0,.002,.109,.043,.014,.062,prata)
 return
 }
 torno(0,-.04,.062,[[0,0],[.032,0],[.048,.032],[.05,.08],[.045,.08],[.042,.061],[0,.06]],linho)
 C(0,.028,.062,.09,.005,.09,0x39251a)
 for(let i=0;i<7;i++){const p=t=>[0,.023*cos(t),.02-.029*sin(t)];haste(p(i*PI/7),p((i+1)*PI/7),linho,.007)}
 }
 function lugar(x,z,a,cafe){
 local12(x,.765,z,a,()=>{
 // Prato com filete de cobalto, guardanapo de tecido e talheres.
 torno(0,0,0,[[0,0],[.09,0],[.143,.018],[.141,.025],[.09,.011],[0,.011]],linho)
 torno(0,0,0,[[.128,.022],[.136,.0247],[.135,.027],[.127,.024]],azul)
 B(-.199,.006,.018,.088,.011,.213,0x874443)
 for(let l of [-.08,.081])B(-.199,.013,l,.087,.002,.009,ouro)
 for(let i of [-1,1]){
 const naMao=x!==-1.328&&Math.abs(Math.round(x*3+Math.sign(z)))%2===0
 if(naMao&&!cafe&&i===1)continue
 const X=i*.188;B(X,.02,.045,.016,.009,.168,prata)
 if(i<0)for(let j=-1;j<=1;j++)B(X+j*.011,.02,-.062,.006,.009,.067,prata)
 else O(X,.021,-.066,.043,.012,.067,prata)
 }
 if(cafe){
 if(x!==-1.328&&Math.abs(Math.round(x*3+Math.sign(z)))%2===0)return
 torno(0,.012,0,[[0,0],[.032,0],[.048,.032],[.05,.08],[.045,.08],[.042,.061],[0,.06]],linho)
 C(0,.08,0,.09,.005,.09,0x39251a)
 for(let i=0;i<7;i++){const p=t=>[.044+.029*sin(t),.06+.023*cos(t),0];haste(p(i*PI/7),p((i+1)*PI/7),linho,.007)}
 }else{
 torno(0,.012,0,[[0,0],[.051,0],[.084,.032],[.101,.073],[.092,.073],[.078,.038],[0,.027]],0xf3e8d4)
 C(0,.071,0,.176,.007,.176,0xc98741)
 for(let i=0;i<9;i++)B(.053*sin(i*4),.077,.049*cos(i*2.1),.017,.007,.014,[0x687335,0xd06927,0xe8c180][i%3],false,0,i)
 torno(.205,0,-.143,[[0,0],[.035,0],[.036,.006],[.009,.013],[.008,.062],[.036,.083],[.042,.112],[.041,.146],[.035,.146],[.032,.104],[0,.087]],0xb2c2c0)
 C(.205,.131,-.143,.07,.008,.07,0x628487)
 }
 })
 }
 function mesa(cafe){
 for(const j of [-1,1])for(const i of [-1,1])torno(j*1.305,0,i*.332,[[0,0],[.055,0],[.044,.06],[.028,.14],[.04,.52],[.062,.58],[.049,.64],[.049,.76]],madeira)
 B(0,.737,0,3,.055,.98,linho,true)
 B(0,.767,0,2.98,.004,.262,cafe?0x47665b:vinho)
 for(const j of [-1,1]){
 B(0,.644,j*.49,3,.241,.013,linho)
 for(const y of [.548,.575,.724])B(0,y,j*.498,3,.009,.005,vinho)
 for(let i=0;i<26;i++)B(-1.436+i*.115,.65,j*.499,.04,.04,.006,0xb08b53,false,0,0,PI/4)
 B(0,.771,.111*j,2.98,.003,.008,ouro)
 }
 for(const X of [-1,0,1])lugar(X,.306,0,cafe)
 for(const X of [-.95,.95])lugar(X,-.306,2,cafe)
 lugar(-1.328,0,-1,cafe)
 if(!cafe){
 for(const X of [-.69,.69])vela(X,.77,0)
 torno(0,.77,0,[[0,0],[.08,0],[.121,.046],[.138,.104],[.134,.13],[.144,.135],[.136,.15],[.105,.168],[.02,.19],[.028,.212],[0,.221]],0x385469)
 for(const i of [-1,1])O(i*.144,.889,0,.074,.028,.046,ouro)
 C(0,.909,0,.29,.013,.29,ouro)
 }else{
 C(.08,.789,0,.342,.036,.342,0xf5ebe0)
 torno(.08,.806,0,[[.14,0],[.146,.066],[.138,.093],[.127,.1],[.048,.104],[.04,.099],[.04,0]],0xce8b3f)
 jarra(.66,.77,0,linho)
 }
 jarra(1.294,.77,0,azul,.94)
 torno(-.386,.772,0,[[0,0],[.11,0],[.151,.068],[.149,.078],[.139,.078],[.112,.037],[0,.025]],mel)
 for(let i=0;i<4;i++){
 const X=-.386+sin(i*2.2)*.069,Z=cos(i*2.2)*.051,Y=i===3?.922:.862
 O(X,Y,Z,.119,.074,.085,0xc18643)
 for(let j=-1;j<=1;j++)B(X+.02*j,Y+.037,Z,.006,.003,.038,0xf6d999,false,0,.4)
 }
 }
 function casa(cafe){
 start();paineis(7.4,-3);mesa(cafe)
 janela23(-.9,3.7)
 for(const j of [-1,1]){
 for(let k=0;k<6;k++){
 const x=3.55+.034*cos(3*k),z=-.9+j*(.51+.049*k)
 C(x,1.871,z,.092,1.564,.091,k%2?0xb8966c:0xdec399)
 }
 B(3.54,1.91,-.9+j*.66,.16,.064,.34,ouro)
 }
 B(3.55,2.71,-.9,.1,.07,1.85,madeira)
 // Aparador com portas de almofada e puxadores de latão.
 B(1.43,.545,-2.687,2.68,.857,.47,madeira,true)
 for(const y of [.123,.955,1.006])B(1.43,y,-2.683,2.775,.065,.559,y===.955?escuro:mel)
 for(let i=0;i<4;i++){
 const x=.444+.657*i
 B(x,.545,-2.44,.62,.703,.052,mel)
 B(x,.545,-2.408,.528,.608,.036,madeira)
 B(x,.545,-2.384,.451,.529,.029,0x8f603f)
 O(x+(i%2?-.202:.202),.61,-2.332,.048,.048,.041,ouro)
 }
 estampa(.936,1.978,-2.897,.822,1);estampa(1.94,1.978,-2.897,.822,0)
 buque(.406,1.043,-2.661);jarra(2.526,1.04,-2.66,linho,1.22)
 for(let i=0;i<6;i++)C(2.133,1.05+.022*i,-2.625,.254,.019,.254,i%2?0xd2c4a7:linho)
 livros(.83,1.04,-2.7,7)
 // Crucifixo e estante da casa.
 crucifixo(-1.51,1.94,-2.89,1)
 B(-2.947,1.08,-2.715,1.136,2.16,.311,escuro)
 for(let i=0;i<5;i++){
 const y=.225+i*.405;B(-2.947,y,-2.674,1.2,.051,.44,mel);livros(-3.426,y+.026,-2.524,10+(i%3)*2)
 }
 B(-2.947,2.221,-2.67,1.255,.115,.485,madeira)
 for(let j of [-1,1])B(-2.947+j*.572,1.08,-2.533,.069,2.14,.18,madeira)
 bake()
 }
 function crucifixo(x,y,z,k){
 B(x,y,z,.093*k,1.07*k,.066*k,escuro)
 B(x,y+.242*k,z,.643*k,.085*k,.064*k,escuro)
 put(santos19.geo('corpus'),x,y-.328*k,z+.074*k,.39*k,.39*k,.39*k,0xffffff)
 B(x,y+.45*k,z+.06*k,.18*k,.067*k,.027*k,ouro)
 }
 function retiro(){
 paineis(9.4,-3.7)
 crucifixo(-.2,2.068,-3.58,1.34)
 estampa(-3.31,2.05,-3.61,.88,4);estampa(1.05,2.05,-3.61,.78,8)
 for(const z of [-1.8,.9])janela23(z,4.7)
 // Credência com duas velas diante da cruz.
 B(-.2,1.042,-3.377,1.68,.069,.46,madeira,true)
 for(const j of [-1,1]){
 const X=-.2+.632*j
 B(X,.524,-3.31,.079,1.02,.086,escuro)
 vela(X,1.08,-3.345)
 }
 B(-1.6,.55,-2.3,.53,1.1,.4,madeira,true)
 B(-1.6,.51,-2.086,.413,.83,.042,mel)
 B(-1.6,.51,-2.061,.345,.75,.027,madeira)
 B(-1.6,.08,-2.3,.645,.16,.49,escuro)
 B(-1.6,1.16,-2.24,.65,.06,.47,mel,true,.35)
 B(-1.6,1.197,-2.224,.48,.04,.33,vinho,false,.35)
 for(const j of [-1,1])B(-1.6+j*.112,1.221,-2.211,.217,.036,.307,linho,false,.35,0,-j*.06)
 B(2.954,1.19,-3.56,1.74,2.31,.115,escuro)
 for(let j of [-1,1])B(2.954+j*.862,1.19,-3.409,.084,2.31,.412,madeira)
 for(let k=0;k<6;k++){
 const y=.214+.415*k;B(2.954,y,-3.38,1.785,.062,.401,mel)
 if(k<5)livros(2.209,y+.031,-3.291,17+(k%3)*2)
 }
 B(2.954,2.368,-3.388,1.916,.107,.466,madeira)
 buque(2.413,2.423,-3.4)
 }
 function caderno(){
 B(0,-.024,.05,.225,.024,.278,vinho)
 B(0,-.007,.05,.204,.022,.262,linho)
 B(-.078,.006,.05,.003,.002,.256,0xb36743)
 for(let k=0;k<10;k++)B(.009,.006,-.043+.02*k,.152,.002,.002,azul)
 }
 function biblioteca(){
 for(let j=0;j<5;j++){
 const y=.405+j*.528
 B(-.2,y,-2.62,4.48,.059,.337,madeira)
 for(const k of [-1,1])livros(-.2+k*1.27-.803,y+.03,-2.547,20+(j%3))
 if(j<2)livros(-.57,y+.03,-2.547,9)
 }
 for(const k of [-1,1])for(const d of [.427,2.207])B(-.2+k*d,1.501,-2.628,.059,2.9,.353,escuro)
 B(-.2,2.978,-2.63,4.57,.136,.4,mel)
 B(-.2,2.22,-2.643,.8,1.477,.141,madeira)
 }
 function estudio(){
 for(let j of [-1,1]){
 B(-.2+j*.565,.425,-.735,1.027,.652,.051,madeira)
 B(-.2+j*.565,.425,-.701,.937,.559,.022,mel)
 B(-.2+j*.565,.425,-.687,.912,.538,.021,madeira)
 }
 B(-.2,.08,-1.1,2.385,.13,.768,escuro)
 B(-.2,.81,-1.1,2.375,.048,.769,ouro)
 B(-.76,.925,-1.05,.54,.041,.408,vinho)
 for(let j of [-1,1]){
 const x=-.76+.127*j
 B(x,.963,-1.05,.249,.041,.37,linho,false,0,0,-j*.071)
 for(let i=0;i<9;i++)B(x,.985,-1.17+.03*i,.166,.002,.004,0x917d62,false,0,0,-j*.071)
 }
 vela(.707,.903,-1.148)
 crucifixo(-.2,2.206,-2.393,.89)
 }
 return {casa,aula37,tema,naMao,retiro,caderno,estudio,biblioteca}
})()
