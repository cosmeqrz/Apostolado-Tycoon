// Fotos do elenco feitas com o modelo, as roupas e a iluminação do próprio jogo.
const Foto32=(()=>{
 function ficha(i){
 const [seed,mulher,idade,pele,fios,cabelo,barba,oculos,cabeca]=fichas30[i]
 if(i<3)return {...Elenco.estado().padre,seed,idade,pele,fios,cabelo,barba,oculos,cabeca}
 return Elenco.fiel(i<103?i-3:seed.split('|')[0])
 }
 function desenha(g,p,fundo){
 const n=Elenco.hash(p.seed)>>>0,rand=k=>((n>>>k)&31)/31
 const ang=(rand(0)-.5)*1.72,ab=p.cabeca===3?.481:p.cabeca===4?.413:p.crianca?.41:.345+rand(8)*.042
 const f=document.createElement('canvas');f.width=f.height=384
 const sacerdote=p.seed==='antonio'||p.clero||String(p.seed).startsWith('pe-')
 Elenco.render3d(f,{...p,sorriso:sacerdote?.005:.004+rand(11)*.009,olhar:-ang*.0038},{portrait:true,covered:false,angle:ang,role:sacerdote?'padre':'fiel',fase:0,alturaFoto:.53+rand(4)*.924,virar:-ang*.49+(rand(17)-.5)*.25,inclinar:(rand(21)-.5)*.29,baixar:-.07-rand(4)*.09+(rand(12)-.5)*.09,enquadrar:ab,centroY:p.cabeca>=3?-.014:-.026})
 g.save()
 if(fundo){
 const w=fundo.width,h=fundo.height,k=Math.min(w,h)*.69
 g.save();g.filter='blur(4.5px)';g.drawImage(fundo,(w-k)*rand(15),(h-k)*rand(6),k,k,-18,-18,292,292);g.restore()
 }else{
 const grad=g.createLinearGradient(0,0,70,256)
 grad.addColorStop(0,'#e3d3b6');grad.addColorStop(1,'#84917a');g.fillStyle=grad;g.fillRect(0,0,256,256)
 }
 g.translate(128,128);g.rotate((rand(25)-.5)*.11)
 g.drawImage(f,-128+(rand(16)-.5)*14,-128,256,256)
 g.restore()
 }
 function folha(inicio,fim,fundo){
 const c=document.createElement('canvas');c.width=(fim-inicio)*256;c.height=256
 const g=c.getContext('2d')
 for(let i=inicio;i<fim;i++){g.save();g.translate((i-inicio)*256,0);g.beginPath();g.rect(0,0,256,256);g.clip();desenha(g,ficha(i),Array.isArray(fundo)?fundo[i%fundo.length]:fundo);g.restore()}
 return c.toDataURL('image/webp',.95)
 }
 return {ficha,desenha,folha}
})()
