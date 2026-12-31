// Peças que vivem encostadas nas paredes: Via Sacra, arandelas, pia de água benta, ambões. E a pia batismal.
const romanos31=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV']
const passos31=['Jesus é condenado à morte','Jesus toma a cruz aos ombros','Jesus cai pela primeira vez','Jesus encontra sua Mãe','Simão de Cirene ajuda Jesus','A Verônica enxuga o rosto de Jesus','Jesus cai pela segunda vez','Jesus consola as mulheres de Jerusalém','Jesus cai pela terceira vez','Jesus é despojado das vestes','Jesus é pregado na cruz','Jesus morre na cruz','Jesus é descido da cruz','Jesus é colocado no sepulcro']
// Faixa de altura que cada peça ocupa na parede: peças em alturas diferentes não se atrapalham.
const parede31={quadro:[1.45,3],via31:[1.55,2.62],arandela31:[2.1,3],agua31:[0,1.45],ambaoA31:[0,1.7],ambaoB31:[0,3.5],ambaoC31:[0,2.6]}
const ambao31=t=>/^ambao[ABC]31$/.test(t),rente31=t=>!!parede31[t]&&!ambao31(t)
const fixo31=t=>t==='altar'||t==='coro'||!!parede31[t]
;[['via31','Quadro da Via Sacra',.62,.16,0,'image','Uma das catorze estações do caminho da Cruz.'],
 ['arandela31','Arandela de parede',.5,.34,70,'lamp','Duas velas em braços de metal, presas na parede.'],
 ['agua31','Pia de água benta',.56,.42,160,'droplets','Concha de pedra presa na parede. Fica bem ao lado da porta: os fiéis molham os dedos e fazem o sinal da cruz.'],
 ['ambaoA31','Ambão de madeira',1.25,1.1,260,'book-open','Estante simples de madeira, com um degrau. O padre faz o sermão nele.'],
 ['ambaoB31','Púlpito entalhado',1.7,1.62,680,'book-open','Madeira talhada, com colunas, degraus e o quebra-voz em cima. O padre faz o sermão nele.',1],
 ['ambaoC31','Púlpito de pedra',2.75,1.4,980,'book-open','Alto, de pedra clara, com uma escadinha junto à parede. O padre faz o sermão nele.',1],
 ['batismo31','Pia batismal',1.5,1.5,420,'droplets','Oito lados de pedra e tampa de madeira com a cruz. Só recebe água no dia do Batismo.']
].forEach(([k,n,w,d,p,ic,txt,lv=0])=>{defs[k]=[n,w,d,p,ic,1,lv];desc16[k]=txt})
for(const [ks,nomes] of [[['arandela31'],['Latão','Bronze','Prata']],[['agua31','batismo31','ambaoC31'],['Travertino','Granito','Alabastro']],[['ambaoA31','ambaoB31'],['Cedro','Nogueira','Carvalho']]])for(const k of ks){arte18.acabamentos[k]=nomes;evolution11[k]=[[defs[k][0]],[0],nomes]}
passable11.push('via31','arandela31','agua31')
categories11.in.splice(2,0,['Paredes','frame','quadro arandela31 agua31'])
categories11.in[1][2]=categories11.in[1][2].split(' ').filter(k=>k!=='quadro').join(' ')
{const m=categories11.in.find(c=>c[0]==='Móveis');m[2]=m[2].split(' ').filter(k=>!['pulpito','ar'].includes(k)).join(' ')}
categories11.in.splice(4,0,['Celebração','book-open','ambaoA31 ambaoB31 ambaoC31 batismo31 pia18'])
{const m=categories11.in.find(c=>c[0]==='Móveis');m[2]=m[2].split(' ').filter(k=>k!=='pia18').join(' ')}

/* As paredes que aparecem na vista de dentro */
let muros31cache=null
function muros31(){
 if(pobre18()||casa20())return []
 const chave=JSON.stringify([s.blocks,s.design.width,s.design.lengthN,s.design.bay,s.design.wing,s.design.window,s.design.pane,s.design.apse,s.design.screen,s.stage])
 if(muros31cache?.chave===chave)return muros31cache.lista
 const l=[],meia=paneW11()/2+.3
 if(s.blocks){
 for(const a of low12())edges12(a,(X,Z,L,r)=>{
 if(r===0||r===3||L<1)return
 const n=Math.max(1,Math.floor(L/(3.95-.61*(taste().window||0)))),jan=[]
 if(L>2)for(let i=0;i<n;i++){const u=L*((i+.5)/n-.5);if(!(a.k==='altar'&&Math.abs(u)<2.06))jan.push([u,meia])}
 l.push({X,Z,L,r,k:a.k,jan,fecha:a.k==='altar'?[[0,2.7]]:[],off:.13})
 })
 }else{
 const [w,d]=half(),e=wing11()
 l.push({X:w,Z:0,L:2*d,r:1,k:'nave',jan:panes11().map(z=>[z/coords(1,0,1)[1],meia]),fecha:[],off:.3})
 if(!e)l.push({X:0,Z:-d,L:2*w,r:2,k:'altar',jan:[],fecha:[[0,2.9]],off:.3})
 }
 muros31cache={chave,lista:l};return l
}
const portas31=()=>{const [ex,ez]=s.blocks?entry12():[0,half()[1]];return [-1,1].map(j=>({X:ex+j*1.72,Z:ez,L:1.2,r:0,k:'porta',jan:[],fecha:[],off:.12}))}
// O púlpito também pode se apoiar em um pilar da arcada, virado para a nave.
const pilares31=t=>!s.blocks||t==='ambaoC31'?[]:pilares17().map(([X,Z])=>({X,Z,L:.1,r:X>axis12()?1:3,k:'pilar',jan:[],fecha:[],off:.24}))
const apoios31=t=>[...(t==='agua31'?portas31():[]),...muros31().filter(m=>!(ambao31(t)&&['altar','sac','torre'].includes(m.k))),...(ambao31(t)?pilares31(t):[])]
function ponto31(m,u,off){const [x,z]=coords(u,-off,m.r);return {x:m.X+x,z:m.Z+z,r:(m.r+2)%4}}
const recuo31=(t,m)=>t==='quadro'?.31:m.off+(ambao31(t)?defs[t][2]/2+.03:0)
// A peça cabe neste trecho da parede? Quem fica na altura das janelas precisa do espaço entre elas.
function cabe31(t,m,u){
 const w=defs[t][1]/2,alto=parede31[t]
 if(m.k==='pilar')return Math.abs(u)<.03
 if(Math.abs(u)+w>m.L/2-(m.k==='porta'?0:.24))return false
 if(m.fecha.some(([c,q])=>Math.abs(u-c)<q+w))return false
 return ambao31(t)&&alto[1]<2.7||alto[1]<1.5||!m.jan.some(([c,q])=>Math.abs(u-c)<q+(ambao31(t)?.1:w))
}
function encaixa31(a,px,pz){
 let melhor=null
 const olha=(m,peso=0)=>{
 const [ux,uz]=coords(1,0,m.r),u0=(px-m.X)*ux+(pz-m.Z)*uz,lim=m.L/2
 for(let k=0;k<=24;k++)for(const j of k?[-1,1]:[0]){
 const u=Math.round((clamp(u0,-lim,lim)+j*k*.1)*20)/20;if(!cabe31(a.type,m,u))continue
 const q=ponto31(m,u,recuo31(a.type,m)),d=Math.hypot(q.x-px,q.z-pz)+peso;if(!melhor||d<melhor.d)melhor={...q,d,m,u};if(d<.05)return
 }
 }
 for(const m of apoios31(a.type))olha(m)
 if(melhor)Object.assign(a,{x:+melhor.x.toFixed(3),z:+melhor.z.toFixed(3),r:melhor.r})
 return melhor
}
const antesIssue31=issue11
issue11=function(a){
 const t=a.type;if(!parede31[t]||!inside(a))return antesIssue31(a)
 if(t==='quadro'&&(pobre18()||casa20()))return antesIssue31(a)
 const q=encaixa31({type:t},a.x,a.z)
 if(!q)return pobre18()||casa20()?'Esta peça precisa das paredes da igreja.':'Não há parede livre para esta peça.'
 if(Math.hypot(q.x-a.x,q.z-a.z)>.12||q.r!==a.r)return 'Encoste a peça em uma parede, longe das janelas.'
 const lado=a.r%2?'z':'x',fundo=a.r%2?'x':'z'
 for(const b of s.items){
 if(b.id===a.id||!parede31[b.type]||b.type==='via31'&&t!=='via31'||!inside(b)||b.r!==a.r||Math.abs(b[fundo]-a[fundo])>1.2)continue
 const p=parede31[t],o=parede31[b.type];if(p[0]>=o[1]||o[0]>=p[1])continue
 if(Math.abs(b[lado]-a[lado])<(defs[t][1]+defs[b.type][1])/2+.03)return 'Espaço ocupado por '+defs[b.type][0]+'.'
 }
 return ambao31(t)?antesIssue31(a):''
}
const antesSearch31=search11
search11=function(a,x,z,step,max){
 if(!parede31[a.type]||!room||pobre18()||casa20())return antesSearch31(a,x,z,step,max)
 const vagas=[];for(const m of apoios31(a.type))for(let u=m.k==='pilar'?0:-Math.floor(m.L*2)/4;u<=m.L/2;u+=.25)if(cabe31(a.type,m,u)){const q=ponto31(m,Math.round(u*20)/20,recuo31(a.type,m));vagas.push({...q,d:Math.hypot(q.x-x,q.z-z)-(m.k==='porta'?40:m.k==='pilar'?6:0)})}
 vagas.sort((p,q)=>p.d-q.d)
 return measured11(()=>{for(const q of vagas){Object.assign(a,{x:+q.x.toFixed(3),z:+q.z.toFixed(3),r:q.r});if(!issue11(a))return true}Object.assign(a,{x,z});return false},a)
}

/* Via Sacra: comprada uma vez, instala sozinha o que couber e guarda o resto */
const via31=()=>s.ch.via31??={fora:[]}
const estacoes31=()=>s.items.filter(a=>a.type==='via31').sort((a,b)=>a.n-b.n)
function vagasVia31(quantas=99){
 const out=[]
 for(const m of muros31().filter(m=>!['altar','sac','torre'].includes(m.k))){
 // Trechos entre as janelas, de uma ponta à outra da parede.
 const cortes=[[-m.L/2-.3,-m.L/2+.3],...m.jan.map(([c,q])=>[c-q-.04,c+q+.04]),...m.fecha.map(([c,q])=>[c-q,c+q]),[m.L/2-.3,m.L/2+.3]].sort((a,b)=>a[0]-b[0]),[ux,uz]=coords(1,0,m.r)
 for(const b of s.items)if(parede31[b.type]&&b.type!=='via31'&&b.r===(m.r+2)%4&&parede31[b.type][1]>1.55&&inside(b)){const u=(b.x-m.X)*ux+(b.z-m.Z)*uz,q=ponto31(m,u,0);if(Math.abs(u)<m.L/2+.3&&Math.hypot(q.x-b.x,q.z-b.z)<1.2)cortes.push([u-defs[b.type][1]/2,u+defs[b.type][1]/2])}
 cortes.sort((a,b)=>a[0]-b[0]);const trecho=[]
 for(let i=0,fim=cortes[0][1];i<cortes.length;i++){const [a,b]=cortes[i];if(a-fim>=.62){const n=Math.floor((a-fim+.16)/.8)||1;for(let k=0;k<n;k++){const u=fim+(a-fim)*(k+.5)/n;if(Math.abs(u)<m.L/2-.3)trecho.push(u)}}fim=Math.max(fim,b)}
 // Norte: da esquerda para a direita. Leste: do altar para a porta.
 const pts=trecho.map(u=>ponto31(m,Math.round(u*20)/20,m.off)).filter(q=>true);pts.sort((p,q)=>m.r===2?p.x-q.x:p.z-q.z);out.push(...pts.map(q=>({...q,parede:m.r})))
 }
 const alvo=Math.min(quantas,out.length);out.sort((p,q)=>p.parede===q.parede?(p.parede===2?p.x-q.x||p.z-q.z:p.z-q.z||p.x-q.x):q.parede-p.parede)
 return alvo>=out.length?out:Array.from({length:alvo},(_,i)=>out[Math.floor((i+.5)*out.length/alvo)])
}
// Chamado antes de cada desenho da igreja. Só mexe nos quadros quando a igreja ou a escolha mudou.
function ajustaVia31(){
 if(typeof defs.via31==='undefined'||!s.ch)return
 const tipo=s.own&&!pobre18()&&!casa20()?s.design?.viasacra||0:0,v=s.ch.via31
 if(!tipo){if(s.items.some(a=>a.type==='via31'))s.items=s.items.filter(a=>a.type!=='via31');if(v)v.marca='';return}
 const w=via31(),marca=JSON.stringify([s.blocks,s.design.width,s.design.lengthN,s.design.bay,s.design.wing,s.design.window,s.design.pane,s.items.filter(a=>parede31[a.type]&&a.type!=='via31'&&inside(a)).map(a=>[a.type,a.x,a.z])])
 for(const a of s.items)if(a.type==='via31')a.style=tipo
 if(w.marca==='34'+marca)return
 w.marca='34'+marca
 // Os que o jogador moveu ficam onde estão, se a parede ainda existe. Os outros são distribuídos de novo.
 const era=room;room=true
 try{measured11(()=>{
 const ficam=[];s.items=s.items.filter(a=>a.type!=='via31'||(a.movido&&!issue11(a)&&ficam.push(a)))
 const falta=romanos31.map((_,i)=>i+1).filter(n=>!w.fora.includes(n)&&!ficam.some(a=>a.n===n)),livres=vagasVia31(falta.length).filter(q=>!issue11({type:'via31',id:-1,x:q.x,z:q.z,r:q.r})&&!ficam.some(a=>a.r===q.r&&Math.hypot(a.x-q.x,a.z-q.z)<.66))
 livres.slice(0,falta.length).forEach((q,i)=>s.items.push({type:'via31',x:+q.x.toFixed(3),z:+q.z.toFixed(3),r:q.r,n:falta[i],style:tipo,id:s.serial++}))
 })}finally{room=era}
}
function resumoVia31(){
 const n=estacoes31().length,g=14-n
 return !s.design?.viasacra?'':'<p class=aviso31>'+icon(g?'package':'check')+'<span>'+(g?(n?'<b>'+n+' de 14 nas paredes.</b> ':'<b>Ainda não há parede para os quadros.</b> ')+(g>1?'Os outros '+g+' estão guardados':'Falta 1, que está guardado')+' e entram quando a igreja crescer.':'<b>As 14 estações estão nas paredes.</b>')+' Para trocar um quadro de lugar, use Móveis e arraste.</span></p>'
}
const antesRebuild31=rebuild
rebuild=function(){ajustaVia31();return antesRebuild31.apply(this,arguments)}

/* Desenho das peças */
const atlasVia31=[new Image(),new Image()],telas31=new Map()
atlasVia31.forEach((img,i)=>{
 img.onload=()=>{for(const [n,t] of telas31)if(Math.floor((n-1)/8)===i)pintaEstacao31(n,t.cv,t.map);dirty=true;if(typeof studio!=='undefined'&&studio)render11()}
 img.src='arte48-'+i+'.webp'
})
function pintaEstacao31(n,cv,map){
 const c=cv.getContext('2d'),i=n-1,img=atlasVia31[Math.floor(i/8)]
 c.fillStyle='#351e1b';c.fillRect(0,0,384,576)
 if(img.naturalWidth){const w=img.naturalWidth/4,h=img.naturalHeight/2;c.drawImage(img,i%4*w+3,(Math.floor(i/4)%2)*h+3,w-6,h-6,7,7,370,492)}
 for(const d of [2,6]){c.lineWidth=2;c.strokeStyle='#d6b668';c.strokeRect(d,d,384-2*d,576-2*d)}
 c.fillStyle='#f8db8a';c.textAlign='center';c.font='bold 47px Georgia';c.fillText(romanos31[i],192,552)
 for(const x of [65,319]){c.fillRect(x-33,533,66,2);c.save();c.translate(x,534);c.rotate(.785);c.fillRect(-6,-6,12,12);c.restore()}
 map.needsUpdate=true
}
function telaEstacao31(n){
 let t=telas31.get(n);if(t)return t.geo
 const cv=document.createElement('canvas');cv.width=384;cv.height=576;const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const geo=new T.PlaneGeometry();geo.userData.finish=new T.MeshBasicMaterial({map});t={cv,map,geo};telas31.set(n,t);pintaEstacao31(n,cv,map);return geo
}
const made31=[0x965831,0x603929,0xc49156],pedra31=[0xdec191,0x9a9188,0xf6ebd7],metal31=[0xd0a34e,0x976039,0xc2c6c8]
function almofada31(x,y,z,w,h,c,b){B(x,y,z,w,h,.04,c,true);for(const j of [-1,1]){B(x+j*(w/2-.03),y,z+.026,.04,h-.03,.036,b);B(x,y+j*(h/2-.03),z+.026,w-.05,.04,.036,b)}}
const cruz31=(x,y,z,h,c)=>{B(x,y,z,h*.13,h,.034,c);B(x,y+h*.16,z,h*.66,h*.13,.04,c)}
function livro31(x,y,z){
 B(x,y,z,.74,.05,.5,walnut,true,.36);for(const j of [-1,1]){B(x+j*.15,y+.05,z,.29,.04,.39,ivory11,true,.36,0,j*.07);for(let k=-3;k<=3;k++)B(x+j*.15,y+.082-k*.0135,z+k*.037,.2,.006,.009,k===-3?0x883233:0x584632,false,.36,0,j*.07)}
 B(x,y-.075,z+.235,.72,.08,.04,walnut);for(const j of [-1,1])B(x+j*.05,y-.02,z+.27,.03,.26,.01,j<0?0x8d2f35:0xc79a3e,false,.1)
}
// Tambor de oito lados com painéis. Deixa aberto o lado da escada.
function tambor31(y,h,R,m,b,pedra,pula=[]){
 const l=2*R*Math.tan(Math.PI/8)
 for(let i=0;i<8;i++){if(pula.includes(i))continue
 const a=i*Math.PI/4;local12(0,y,0,0,()=>{const x=Math.sin(a)*R,z=Math.cos(a)*R,g=put.length;void g
 B(x,h/2,z,l+.02,h,.09,m,true,0,a);const X=Math.sin(a)*(R+.05),Z=Math.cos(a)*(R+.05)
 // Painel em relevo com arco.
 B(X,h*.47,Z,l*.72,h*.62,.03,b,true,0,a);B(Math.sin(a)*(R+.072),h*.47,Math.cos(a)*(R+.072),l*.6,h*.52,.02,m,false,0,a)
 local12(Math.sin(a)*(R+.095),0,Math.cos(a)*(R+.095),0,()=>{if(i%2===0){B(0,h*.47,0,l*.09,h*.36,.02,leaf11,false,0,a);B(0,h*.53,0,l*.36,h*.07,.022,leaf11,false,0,a)}else for(let k=0;k<6;k++)O(Math.cos(a)*Math.sin(k*1.047)*l*.13,h*.47+Math.cos(k*1.047)*l*.13,-Math.sin(a)*Math.sin(k*1.047)*l*.13,l*.13,l*.13,.03,pedra?b:leaf11)})
 const q=a+Math.PI/8,Rq=R/Math.cos(Math.PI/8);turn11(Math.sin(q)*(Rq+.01),0,Math.cos(q)*(Rq+.01),.11,h,b,foot11)
 for(const [v,e] of [[.05,.13],[h-.03,.15]])B(Math.sin(a)*(R+.015),v,Math.cos(a)*(R+.015),l+.09,.09,e,b,true,0,a)
 })}
}
function pecas31(t,a){
 const i=a.style||0
 switch(t){
 case 'via31':{
 const tipo=(a.style||1),m=[0x6b4227,0x6b4227,0xc79a45,0xe4d6bb][tipo],b=[0x8c5b35,0x8c5b35,0xe6c67e,0xfaf2e0][tipo],y=2.02
 B(0,y,.02,.56,.8,.05,m,true);put(telaEstacao31(a.n||1),0,y,.052,.46,.69,1,0xffffff)
 for(const j of [-1,1]){B(j*.252,y,.055,.05,.8,.035,b,true);B(0,y+j*.372,.055,.55,.05,.035,b,true);if(tipo>1)for(const k of [-1,1])O(j*.252,y+k*.372,.075,.075,.075,.03,leaf11)}
 for(const j of [-1,1]){
 B(.234*j,y,.08,.012,.739,.02,0xe2b65e);B(0,y+.353*j,.082,.485,.012,.02,0xe2b65e)
 beam(j*.289,y+.402,.059,0,y+.486,.059,.019,m)
 beam(j*.28,y+.41,.066,0,y+.49,.066,.007,0xdfb15d)
 for(let q=0;q<14;q++)O(.262*j,y-.313+.048*q,.078,.019,.019,.018,0xc19654)
 }
 // Todo quadro da Via Sacra leva uma cruz de madeira em cima.
 if(tipo>1)for(const j of [-1,1])O(j*.1,y+.43,.045,.15,.055,.035,b);cruz31(0,y+.51,.045,.2,0x5b3a22)
 return true}
 case 'arandela31':{
 const m=metal31[i],y=2.35;O(0,y,.03,.17,.36,.05,m,true);O(0,y,.055,.1,.24,.03,leaf11)
 for(const j of [-1,1]){beam(0,y-.06,.05,j*.12,y-.13,.17,.028,m);beam(j*.12,y-.13,.17,j*.18,y-.02,.2,.026,m);turn11(j*.18,y-.03,.2,.13,.05,m,[[0,0],[.18,0],[.5,.7],[.5,1],[0,1]]);C(j*.18,y+.1,.2,.05,.2,.05,0xfff4d6);O(j*.18,y+.24,.2,.045,.11,.045,0xffb93f);flame15(j*.18,y+.25,.24,.72)}
 return true}
 case 'agua31':{
 const m=pedra31[i],porta=a.r===2
 if(porta){B(0,.62,-.02,.5,1.24,.2,m,true);B(0,.09,-.01,.6,.18,.28,m,true);B(0,1.27,0,.62,.09,.28,m,true)}
 B(0,1.12,.05,.46,.52,.07,m,true);O(0,1.38,.05,.46,.3,.07,m,true);cruz31(0,1.36,.1,.2,leaf11)
 turn11(0,.66,.19,.44,.32,m,[[0,0],[.1,.02],[.16,.14],[.12,.26],[.3,.46],[.47,.72],[.5,1],[.43,1],[.36,.84],[0,.8]]);C(0,.945,.19,.35,.01,.35,0x9fc7d2)
 for(let k=-3;k<=3;k++)beam(k*.028,.79,.19+.13,k*.062,.95,.19+.2-Math.abs(k)*.02,.017,shade.set(m).multiplyScalar(.9).getHex())
 return true}
 case 'batismo31':{
 const m=pedra31[i],oito=(y,h,R,c)=>{const l=2*R*Math.tan(Math.PI/8);for(let k=0;k<4;k++)B(0,y,0,l,h,2*R,c,true,0,k*Math.PI/4)}
 oito(.07,.14,.74,m);oito(.2,.13,.56,m)
 for(let k=0;k<8;k++){const q=k*Math.PI/4+Math.PI/8;turn11(Math.sin(q)*.3,.26,Math.cos(q)*.3,.12,.46,m,foot11)}C(0,.48,0,.36,.44,.36,m)
 oito(.76,.1,.47,m);oito(.94,.27,.52,m)
 for(let k=0;k<8;k++){const q=k*Math.PI/4;local12(Math.sin(q)*.53,.94,Math.cos(q)*.53,0,()=>{B(0,0,0,.3,.19,.03,ivory11,false,0,q);if(k%2)B(Math.sin(q)*.02,0,Math.cos(q)*.02,.035,.14,.02,leaf11,false,0,q),B(Math.sin(q)*.02,.02,Math.cos(q)*.02,.1,.032,.022,leaf11,false,0,q)})}
 oito(1.1,.07,.56,m)
 // Tampa de madeira talhada, fechada quando não há Batismo.
 oito(1.17,.08,.51,0x6b4227);for(let k=0;k<8;k++){const q=k*Math.PI/4+Math.PI/8;beam(Math.sin(q)*.5,1.21,Math.cos(q)*.5,0,1.66,0,.045,0x8c5b35)}
 turn11(0,1.2,0,.94,.46,0x7a4b2c,[[.5,0],[.49,.2],[.38,.5],[.2,.8],[.07,1],[0,1]]);O(0,1.69,0,.12,.12,.12,leaf11);cruz31(0,1.88,0,.3,leaf11)
 return true}
 case 'ambaoA31':{
 const m=made31[i],b=i===2?0x9a6a3a:walnut
 B(0,.09,-.02,1.2,.18,1.02,m,true);B(0,.185,-.1,1.14,.012,.84,0x7d2f33)
 for(const j of [-1,1])B(j*.3,.76,.28,.08,1.16,.42,m,true)
 almofada31(0,.76,.46,.62,1.1,m,b);cruz31(0,.84,.5,.42,leaf11);B(0,.25,.44,.74,.12,.14,b,true);B(0,1.33,.33,.76,.07,.5,b,true);livro31(0,1.41,.27)
 return true}
 case 'ambaoB31':{
 const m=made31[i],b=[0x744326,0x47281c,0xa87542][i]
 // Base torneada, tambor com painéis, degraus do lado e quebra-voz preso na parede.
 B(0,.06,0,1.5,.12,1.4,m,true);turn11(0,.12,.08,1,.5,b,[[.5,0],[.48,.12],[.24,.4],[.24,.6],[.5,1],[0,1]]);for(let k=0;k<4;k++)B(0,.66,.08,.53,.1,1.28,m,true,0,k*Math.PI/4)
 local12(0,0,.08,0,()=>tambor31(.7,.98,.58,m,b,false,[4,6]))
 for(let k=0;k<3;k++)B(-.74+.07*k,.12+.1*(k+1),-.42,.36-.07*k,.2*(k+1),.52,k%2?m:b,true)
 local12(0,0,.46,0,()=>livro31(0,1.75,.2))
 B(0,2.35,-.66,.9,2.2,.07,m,true);almofada31(0,2.4,-.61,.66,1.4,b,m);cruz31(0,2.5,-.57,.62,leaf11)
 for(let k=0;k<4;k++)B(0,3.28,-.02,.6,.12,1.42,b,true,0,k*Math.PI/4);for(let k=0;k<4;k++)B(0,3.37,-.02,.66,.07,1.56,m,true,0,k*Math.PI/4)
 for(let k=0;k<8;k++){const q=k*Math.PI/4;O(Math.sin(q)*.72,3.18,-.02+Math.cos(q)*.72,.09,.14,.09,leaf11)}
 turn11(0,3.4,-.02,1.1,.36,b,[[.5,0],[.42,.3],[.2,.62],[.09,1],[0,1]]);O(0,3.8,-.02,.13,.13,.13,leaf11);cruz31(0,3.98,-.02,.3,leaf11);C(0,3.161,-.02,.026,.131,.026,leaf11);pomba31(0,3.17,-.02)
 return true}
 case 'ambaoC31':{
 const m=pedra31[i],b=[0xc7a773,0x7f776f,0xe3d5ba][i],X=.68
 // O tambor fica à direita e a escada sobe rente à parede, da esquerda.
 local12(X,0,.02,0,()=>{
 for(let k=0;k<4;k++)B(0,.08,0,.5,.16,1.2,b,true,0,k*Math.PI/4)
 turn11(0,.16,0,.86,.86,m,[[.5,0],[.5,.06],[.3,.14],[.28,.62],[.36,.78],[.5,.92],[.5,1],[0,1]]);for(let k=0;k<8;k++){const q=k*Math.PI/4;turn11(Math.sin(q)*.38,.2,Math.cos(q)*.38,.13,.74,b,foot11)}
 for(let k=0;k<4;k++)B(0,1.06,0,.5,.14,1.2,m,true,0,k*Math.PI/4)
 tambor31(1.12,.94,.56,m,b,true,[6]);local12(0,0,.4,0,()=>livro31(0,2.13,.16))
 })
 for(let k=0;k<6;k++){const h=.185*(k+1),x=-1.24+k*.235;B(x,h/2,-.24,.24,h,.74,m,true);B(x,h-.02,-.24,.27,.05,.8,b,true)
 turn11(x,h,.1,.1,.62,b,foot11)}
 beam(-1.26,.86,.1,.06,1.92,.1,.1,m);turn11(-1.3,0,.1,.2,.98,b,foot11);O(-1.3,1.05,.1,.2,.2,.2,m)
 return true}
 }
 return false
}
function pomba31(x,y,z){O(x,y-.06,z,.1,.09,.2,ivory11);O(x,y-.07,z+.12,.07,.07,.08,ivory11);for(const j of [-1,1])O(x+j*.15,y-.045,z,.26,.02,.12,ivory11,false,0,j*.3)}
const antesObjeto31=arte18.objeto
arte18.objeto=function(t,a){return pecas31(t,a)||antesObjeto31(t,a)}

/* O número romano aparece quando o quadro é escolhido */
const antesPeca31=pieceDock15
pieceDock15=function(a){
 let h=antesPeca31(a)
 if(parede31[a.type])h=h.replace(/<button[^>]*data-do="(?:rot|line16)"[\s\S]*?<\/button>/g,'')
 if(a.type==='via31')h=h.replace(/<div class=ttl15><div><b>[\s\S]*?<\/b>/,'<div class=ttl15><i class=romano31>'+romanos31[a.n-1]+'</i><div><b>'+passos31[a.n-1]+'</b>').replace(/<button[^>]*data-do="(?:add|level)"[\s\S]*?<\/button>/g,'')
 return h
}
const antesMove31=move11
move11=function(a){if(a.type==='via31')a.movido=1;return antesMove31(a)}
// Quadro retirado da parede fica guardado até o jogador pedir de volta.
const antesUnplace31=unplace15
unplace15=function(a){
 if(a.type!=='via31')return antesUnplace31(a)
 s.items=s.items.filter(b=>b.id!==a.id);const v=via31();if(!v.fora.includes(a.n))v.fora.push(a.n)
}
function voltaVia31(){mark11();const v=via31();v.fora=[];v.marca='';sound15('place');draw11(true)}

/* O padre prega no ambão */
function lugarAmbao31(){
 const a=s.items.filter(a=>ambao31(a.type)&&inside(a)).sort((p,q)=>q.type<p.type?-1:1)[0];if(!a)return null
 const w=(x,z)=>{const [u,v]=coords(x,z,a.r);return [a.x+u,a.z+v]},L={ambaoA31:[[0,-.1],[-1,-.1],[-.75,-.1]],ambaoB31:[[0,.04],[-1.3,-.42],[-.5,-.4]],ambaoC31:[[.68,.02],[-1.72,-.24],[.1,-.24]]}[a.type]
 const [x,z]=w(...L[0]);return {a,x,z,pe:w(...L[1]),degrau:w(...L[2])}
}
function alturaAmbao31(l,x,z){
 if(!l)return 0
 const a=l.a,dx=x-a.x,dz=z-a.z,[ux,uz]=coords(1,0,a.r),[vx,vz]=coords(0,1,a.r),u=dx*ux+dz*uz,v=dx*vx+dz*vz,[W,D]=defs[a.type].slice(1,3)
 if(Math.abs(u)>W/2+.1||Math.abs(v)>D/2+.05)return 0
 const k=(de,ate,h)=>clamp((u-de)/(ate-de),0,1)*h
 return a.type==='ambaoA31'?k(-.68,-.52,.19):a.type==='ambaoB31'?k(-.95,-.4,.78):k(-1.38,.12,1.13)
}

/* Água benta: quem entra e quem sai molha os dedos e faz o sinal da cruz */
const lugarAgua31=a=>{const [dx,dz]=coords(0,(a.type==='pia18'?.8:.62),a.r);return [a.x+dx,a.z+dz]}
function aguaBenta31(p,quando){
 if(!room||p.agua===quando||yard())return false
 p.agua=quando;const [X,Z]=spawn12(),q=s.items.filter(a=>['agua31','pia18'].includes(a.type)&&inside(a)).sort((a,b)=>Math.hypot(a.x-X,a.z-Z)-Math.hypot(b.x-X,b.z-Z))[0]
 if(!q||Math.hypot(q.x-X,q.z-Z)>9)return false
 const [x,z]=lugarAgua31(q);p.pia=q;return go16(p,x,z,'agua')
}
// Testa, peito, ombro esquerdo e ombro direito. A mão direita é a de índice 0.
function sinalCruz31(a,t){
 const P=[[-.16,1.02,.46],[-.16,.98,.5],[-.02,1.62,.24],[-.02,1.2,.27],[.19,1.42,.22],[-.2,1.42,.22],[-.03,1.24,.27]],T=[0,.7,1.35,1.95,2.5,3,3.5]
 let i=0;while(i<T.length-2&&t>T[i+1])i++
 const u=clamp((t-T[i])/(T[i+1]-T[i]),0,1),e=u*u*(3-2*u);a.opts.pray=false
 a.reach(0,...P[i].map((v,k)=>v+(P[i+1][k]-v)*e));a.reach(1,.05,1.16,.25)
}
