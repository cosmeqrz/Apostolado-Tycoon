// Complementos da Imaculada. Mesma transformação, luz, seleção e chamada de desenho da escultura.
function talhe31(g,tinta){
 const {sin,cos,PI}=Math,{cor,tom,tabela}=Elenco.F3,M=new Elenco.Malha(18000)
 const ouro=cor('#d9a546'),luz=cor('#f3cd76'),linho=cor(tinta?'#efe3ca':'#efe6d2'),azul=cor(tinta?'#d1bea2':'#254777'),castanho=cor(tinta?'#dac5a8':'#48271c')
 const tau=2*PI
 // Uma superfície contínua, do ombro à dobra do punho, com retorno interno.
 for(const j of [-1,1]){
 const perfil=[[0,.12,1.52,.048,.002,.002],[.095,.131,1.496,.055,.065,.059],[.23,.146,1.45,.066,.078,.068],[.43,.157,1.365,.085,.073,.076],[.54,.15,1.317,.115,.068,.069],[.66,.139,1.294,.146,.081,.092],[.78,.125,1.314,.155,.085,.095],[.9,.097,1.333,.16,.087,.093],[.955,.094,1.334,.16,.079,.084],[1,.151,1.308,.135,.013,.016]]
 M.grade(48,44,(u,v,o)=>{
 const a=tau*u,b=tabela(perfil,v,4),d=tabela(perfil,v,5),ang=tabela([[0,0],[.23,-.24],[.39,-.13],[.5,.12],[.595,.93],[.69,1.82],[.88,2.04],[1,2.08]],v,1)
 const onda=1+.052*cos(a*7+v*4)+.029*sin(11*a-7*v)+.045*sin(4*a+29*v)
 const x=cos(a)*b*onda
 o[0]=j*(tabela(perfil,v,1)+x*cos(ang))
 o[1]=tabela(perfil,v,2)+x*sin(ang)
 o[2]=tabela(perfil,v,3)+sin(a)*d*onda
 },(u,v)=>{const k=Math.round(47*v);return [37,40,41,42].includes(k)?ouro:k===43?luz:tom(linho,(.92+.075*cos(tau*u*7+v*4))*(v>.932?.66:1))},null,true)
 // Fios da risca do cabelo, acompanhando a inclinação do rosto.
 for(let k=0;k<5;k++){
 const f=k*.011
 M.tubo([[-j*.003,1.699+f,.148-f*.71],[j*.027,1.704+f*.78,.144-f*.72],[j*.054,1.698+f*.51,.131-f*.58],[j*.073,1.673+f*.46,.095-f*.37]],v=>[.007*sin(PI*v)+.004,.005],13,8,tom(castanho,.78+.08*k),null,[0,1,0])
 }
 }
 M.tubo([[0,1.694,.141],[0,1.719,.135],[0,1.747,.118],[0,1.76,.091]],v=>[.013,.005],18,14,castanho)
 // Manto contínuo de brocado. As pregas abrem na barra e os fios de ouro seguem as curvas do tecido.
 const manto=[[0,1.58,.083,.08,.03,1.44],[.064,1.507,.184,.118,.02,1.42],[.125,1.43,.249,.158,.017,1.49],[.23,1.3,.263,.164,.006,1.54],[.53,.927,.274,.19,.002,1.01],[.81,.568,.292,.225,0,.92],[.95,.374,.325,.251,0,.9],[1,.316,.36,.256,0,.83]]
 const pano=(u,v,o)=>{
 const a=(2*u-1)*(PI-tabela(manto,v,5)),b=a*10+.7*sin(3*a+v*3)
 const f=(.008+.011*v)*cos(b)+.004*cos(2*b)+.004*sin(17*a-5*v)
 o[0]=(tabela(manto,v,2)+f)*sin(a)
 o[1]=tabela(manto,v,1)+(.005*cos(b)+.012*cos(4*a))*v**5
 o[2]=tabela(manto,v,4)-(tabela(manto,v,3)+f)*cos(a)
 }
 M.grade(66,124,pano,(u,v)=>{
 const x=Math.min(u,1-u)*124,y=(1-v)*65
 if(x<1.2||y<1.2)return ouro
 if(Math.abs(x-3)<.2||Math.abs(y-3)<.2)return luz
 const faixa=x<3||y<3
 return tom(azul,faixa?.62:1.12+.11*cos(26*u+3*v))
 })
 // Rosetas aplicadas às duas orlas.
 for(let j=0;j<2;j++)for(let i=0;i<10;i++){
 const v=.2+i*.079,u=j?1-.043:.043,p=[]
 pano(u,v,p)
 const a=j?-1:1
 for(let k=0;k<4;k++){
 const h=k*PI/2
 M.esfera([p[0]+a*(.004+sin(h)*.0045),p[1]+cos(h)*.008,p[2]+.004+sin(h)*.006],[.0048,.0052,.0048],5,6,ouro)
 }
 }
 // Véu de marfim sobre as têmporas, caindo em ondas sobre o manto.
 const veu=[[0,1.785,.001,.001,.066],[.12,1.776,.047,.053,.064],[.25,1.741,.092,.104,.036],[.4,1.675,.109,.121,.015],[.52,1.618,.118,.13,.007],[.72,1.545,.168,.148,.001],[.87,1.492,.223,.174,.002],[1,1.418,.258,.192,.003]]
 M.grade(50,82,(u,v,o)=>{
 const t=(u*2-1)*(2.51-.5*v),d=v**2*(.007*sin(t*12+v*3)+.004*sin(21*t))
 o[0]=(tabela(veu,v,2)+d)*sin(t)
 o[1]=tabela(veu,v,1)+v**4*(.016*sin(t*5)+.02*Math.abs(t))
 o[2]=tabela(veu,v,4)-(tabela(veu,v,3)+d)*cos(t)
 },(u,v)=>u<.013||u>.987||v>.977?ouro:tom(linho,1.045))
 // Pé torneado em azul e ouro e fiada de pérolas sob os querubins.
 M.torno([0,0,0],[[.002,.053],[.278,.053],[.29,.044],[.291,.036],[.3,.032],[.307,.023],[.307,.014],[.314,.009],[.315,.001],[.002,.001]],80,(u,v)=>[2,3,7,8].includes(Math.round(v*9))?ouro:azul)
 for(let i=0;i<52;i++){
 const a=tau*i/52
 M.esfera([.307*sin(a),.022,.307*cos(a)],[.009,.009,.009],6,8,i%2?ouro:luz)
 }
 // Globo azul sob a lua, curva contínua da serpente.
 M.esfera([0,.117,-.005],[.273,.192,.257],25,56,(u,v)=>tom(tinta?linho:cor('#45688e'),.89+.11*cos(u*tau*8)*sin(v*PI)))
 M.tubo([[-.278,.14,.12],[-.253,.219,.142],[-.17,.253,.213],[-.074,.229,.26],[.048,.266,.255],[.153,.242,.203],[.235,.265,.162],[.269,.33,.207]],v=>{const r=.003+.017*Math.sin(v*2.36);return [r,r]},65,14,(u,v)=>tom(tinta?linho:cor('#526036'),.85+.15*cos(6.28*u*4+v*100)),null,[0,0,1])
 // Ordem dos componentes na malha detalhada de 50.840 vértices. Descartar só os trechos substituídos.
 const I=[],n=g.attributes.position.count
 const f=g.index.array
 for(let k=0;k<f.length;k+=3){const a=f[k];if((a>=3859&&a<17651)||(a>=18871&&a<24556)||(a>=31240&&a<31351)||(a>=31455&&a<=31594))continue;I.push(a,f[k+1],f[k+2])}
 const extra=M.pronta()
 for(const x of extra.index.array)I.push(n+x)
 for(const attr of ['position','color','normal']){
 const src=g.attributes[attr],add=extra.attributes[attr],out=new Float32Array((n+add.count)*3)
 out.set(src.array);out.set(add.array,n*3)
 if(attr==='normal'){for(let i=0;i<3*n;i++)out[i]/=127}
 g.setAttribute(attr,new T.BufferAttribute(out,3))
 }
 g.setIndex(I);extra.dispose()
}
