// A roupa de cerimônia é temporária. A ficha civil nunca é alterada.
const Vestes48=(()=>{
 const participantes=new Map()
 const textos={filhas:'Vestido e véu brancos, faixa azul-celeste e medalha.',mariana:'Terno escuro, gravata e fita azul-marinho.',apostolado:'Fita vermelha e medalha do Sagrado Coração.',cruzada:'Fita dourada com a cruz azul da Cruzada.'}
 const serve=(k,p)=>k==='cruzada'?p.crianca:!p.crianca&&(k==='mariana'?!p.mulher:k==='filhas'?p.mulher&&p.idade<=35:true)
 function vestir(p,k){
 const q={...p,confraria:k,acessorio:0,gola:0,cabeca:p.mulher?(p.veu||1):0}
 if(k==='filhas')Object.assign(q,{traje:7,gola:4,veu:1,cabeca:1})
 if(k==='mariana')Object.assign(q,{traje:2,gola:1,sapato:0})
 return q
 }
 function prepara(leigos){
 participantes.clear()
 const d=date(),grupos=conf47().g
 const agenda=d.getDate()<8?({5:'apostolado',6:'mariana',0:'cruzada'})[d.getDay()]:d.getDate()<15&&d.getDay()===0?'filhas':null
 const k=s.ch.proxima48||agenda
 if(!k||!grupos[k])return null
 for(const i of leigos){
 const p=Elenco.fiel(i)
 if(serve(k,p))participantes.set(i,vestir(p,k))
 if(participantes.size>=grupos[k].n)break
 }
 leigos.sort((a,b)=>Number(participantes.has(b))-Number(participantes.has(a)))
 return k
 }
 function controle(k){
 const h=s.ch.proxima48===k
 return '<div class="vestes48"><canvas width=270 height=468 id=traje48></canvas><div><b>'+({mariana:'Primeiro sábado',filhas:'Segundo domingo',cruzada:'Primeiro domingo',apostolado:'Primeira sexta-feira'})[k]+'</b><p>'+textos[k]+'</p>'+
 btn(h?'Retirar da próxima Missa':s.ch.proxima48?'Trocar a confraria da próxima Missa':'Participar da próxima Missa',()=>{s.ch.proxima48=h?null:k;save();confrarias47(k)},h?'':'gold')+'</div></div>'
 }
 function mostra(k,c=document.querySelector('#traje48')){
 if(!c)return
 for(let i=0;i<100;i++){const p=Elenco.fiel(i);if(serve(k,p)){Elenco.render3d(c,vestir(p,k),{angle:-.19,covered:p.mulher});break}}
 }
 function fita(G,p,J){
 const F=Elenco.F3,k=p.confraria,m=F.corpoDe(p),ouro=F.cor('#d7a34e'),azul=F.cor('#164279'),c=F.cor(CONF47[k].fita)
 const aoPeito=(x,y,d)=>{
 const [a,b]=m(y),t=Math.min(.97,Math.abs(x)/(a+.018)),r=Math.sqrt(1-t**(2/.86))
 const busto=p.mulher&&!p.crianca?.022*F.gauss(x,y,.07*Math.sign(x||1),.36,.05,.05):0
 return J.no(x,y,(b+.024)*r+busto+.008*F.gauss(y,0,.36,0,.1,1)+d)
 }
 for(const j of [-1,1])G.grade(G.leve?11:21,7,(u,v,o)=>{
 const y=.568-.29*v,x=j*(.082-.073*v)+(u-.5)*.036
 const a=aoPeito(x,y,.0018*Math.sin(3.14*u)+.001*j)
 for(let t=0;t<3;t++)o[t]=a[t]
 },(u,v)=>u<.06||u>.94?ouro:F.tom(c,.89+.22*Math.sin(6*u+v)))
 const medalha=(x,y,z,w,h,d,cor)=>G.esfera(aoPeito(x,y,z),[w,h,d],7,14,cor)
 medalha(0,.26,.009,.034,.042,.009,ouro)
 medalha(0,.26,.016,.028,.035,.005,k==='cruzada'?F.cor('#fff2c8'):c)
 if(k==='apostolado'){
 for(const j of [-1,1])medalha(.007*j,.262,.022,.011,.012,.002,ouro)
 medalha(0,.251,.023,.01,.012,.003,ouro)
 }else{
 const esmalte=k==='cruzada'?azul:ouro
 medalha(0,.26,.023,.004,.024,.003,esmalte);medalha(0,.267,.024,.017,.004,.003,esmalte)
 }
 }
 return {controle,mostra,prepara,vestir,fita,pessoa:(id,p)=>participantes.get(id)||p,fim:k=>{participantes.clear();if(k&&s.ch.proxima48===k)s.ch.proxima48=null}}
})()
