// O coro na Missa: os cantores ensaiados ficam no fundo da capela. Com o coro alto pronto, sobem e cantam lá de cima.
const cantores30=()=>coro20()||livre13()?vozes20().filter(i=>s.ch.people[i]):[]
function coroAlto30(){
 if(yard()||pobre18())return null
 const a=s.blocks&&get12('coro');if(a)return {x:a.x+a.w/2,z:a.z+a.d/2,w:a.w,d:a.d,y:3.5}
 if(!s.blocks&&taste().loft)return {x:0,z:half()[1]-1.39,w:2*half()[0]-.5,d:2.5,y:3.5}
 return null
}
const orgao30=()=>taste().loft===2
function lugaresCoro30(n,fundo){
 const alto=coroAlto30(),l=[]
 if(alto){
 // Junto ao parapeito; com o órgão, metade de cada lado do teclado.
 const largo=alto.d>=3.9,z=alto.z-alto.d/2+(largo?1.2:.68),e=escada34(),v=[];for(const f of largo?[0,1,2]:[0,1])for(let x=orgao30()&&!largo?.98:.31;x<alto.w/2-.6;x+=.62)for(const j of [-1,1])if(z+f*.66<alto.z+alto.d/2-(orgao30()?1.5:.4)-(largo&&orgao30()?.5:0)&&!(e&&j===e.q&&(alto.x+j*x-e.x)*e.q>-.95&&z+f*.66>e.z-1))v.push([alto.x+j*x,z+f*.66,alto.y])
 return v.slice(0,n)
 }
 if(yard()){for(let i=0;i<n;i++)l.push([-.95-(i%3)*.62,6.45+Math.floor(i/3)*.72]);return l}
 // No chão: fileiras encostadas ao fundo, de um lado da porta, fora do corredor e longe dos bancos.
 const [ex,ez]=s.blocks?entry12():[0,half()[1]],b=s.blocks?bounds12():[-half()[0],0,half()[0],ez],livre=(x,z)=>{
 if(s.blocks?!at12(x-.3,z)||!at12(x+.3,z)||!at12(x,z+.3)||!at12(x,z-.3):Math.abs(x)>half()[0]-.36||z>ez-.34)return false
 if(typeof pilar17==='function'&&s.blocks&&pilar17(x,z,.5,.5))return false
 return !s.items.some(a=>{if(!inside(a)||['altar','coro','tapete','passadeira','medalhao18','quadro'].includes(a.type)||defs[a.type]?.parede30)return false;const [w,d]=size(a);return Math.abs(x-a.x)<w/2+.27&&Math.abs(z-a.z)<d/2+.25})
 }
 let melhor=[]
 for(const lado of [1,-1]){
 const v=[];for(let f=0;f<8&&v.length<n;f++){const z=ez-.45-f*.66;for(let k=0;k<9&&v.length<n;k++){const x=ex+lado*(1.05+k*.6);if(x<b[0]+.3||x>b[2]-.3)break;if(livre(x,z))v.push([x,z])}}
 const peso=q=>q.length*10-(q.length?q.reduce((a,p)=>a+ez-p[1],0)/q.length:0);if(peso(v)>peso(melhor)&&v.length)melhor=v
 }
 return melhor
}
// A varanda e os arcos da frente ficam separados do resto da sala, para a câmera da Missa poder escondê-los.
const interior30=interior
interior=function(){
 frente30.length=0;const r=interior30.apply(this,arguments);if(pobre18())return r
 if(frente30.length){start();for(const [x,z,side,f] of frente30)local12(x,0,z,side?1:0,f);bake().userData.cena30='arco'}
 const a=pecaCoro34()
 if(a){start();local12(a.x,0,a.z+a.d/2-1.5,0,()=>varandaCoro30(a.w/2,a.d,orgao30(),escada34()?.q||0));bake().userData.cena30='coro'}
 return r
}
const semCoro30=/Serm|Ep[ií]stola|Evangelho|Consagra|Eleva|segunda|Ao pé|Oraç/i
function coroMissa30(form,fundo){
 const ids=cantores30(),lug=lugaresCoro30(ids.length,fundo);if(!lug.length)return null
 const gente=lug.map(([x,z,y],i)=>{
 const f=figure(4,ids[i]);f.g.position.set(x,y??floor9(x,z),z);f.g.rotation.y=Math.PI;f.opts.covered=true
 start();B(0,0,0,.3,.018,.22,0x7d3238,false,.6);B(0,.012,0,.27,.012,.2,0xfaf3e2,false,.6);for(let k=0;k<4;k++)B(0,.02,-.07+k*.045,.22,.003,.006,0x8a3a2c)
 const p=bake();p.removeFromParent();p.visible=false;f.g.children[0].add(p);return {f,x,z,y,p,i}
 })
 const c={gente,canta:true,alto:lug[0][2]!=null,x:lug.reduce((a,p)=>a+p[0],0)/lug.length,z:lug.reduce((a,p)=>a+p[1],0)/lug.length,y:lug[0][2]??0}
 // O coro alto fica entre a câmera e o altar: ele só aparece quando a câmera olha para ele.
 c.mostra=v=>{c.visto=v;if(!c.alto)return;for(const p of gente)p.f.g.visible=v;for(const m of root.children)if(m.userData.cena30==='coro')m.visible=v}
 c.titulo=t=>{c.canta=!semCoro30.test(t)}
 c.quadro=t=>{for(const {f,p,i} of gente){
 const u=t+i*1.7,k=c.canta?1:.55;f.opts.canta=c.canta;f.opts.look=.05*Math.sin(u*.7);f.pose(0,1,.03+.02*Math.sin(u*1.3)*k,0,0)
 const y=c.canta?1.13+.012*Math.sin(u*1.3):1.02;f.reach(0,-.13,y,.32);f.reach(1,.13,y,.32)
 const J=f.alma?.J?.braco;p.visible=!!J;if(J){const a=J[-1]?.pulso,b=J[1]?.pulso;if(a&&b)p.position.set((a[0]+b[0])/2,(a[1]+b[1])/2+.05,(a[2]+b[2])/2+.06);p.rotation.x=.75}
 }}
 return c
}
