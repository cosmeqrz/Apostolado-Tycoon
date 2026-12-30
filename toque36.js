const dica36=(dedo,mouse)=>matchMedia('(pointer:coarse)').matches?dedo:mouse
// Zoom e movimento da vista por toque, iguais em todos os modos de jogo.
const meio36=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2,n:Math.hypot(a.x-b.x,a.y-b.y)})
const botoes36=()=>'<div class=lupa36>'+[['zoom-in','Aproximar'],['zoom-out','Afastar'],['scan','Ver tudo']].map(([k,n])=>'<button type=button aria-label="'+n+'">'+icon(k)+'</button>').join('')+'</div>'

// Jogo normal: o ponto entre os dois dedos fica parado debaixo deles, para aproximar e arrastar juntos.
function pinca36(e,old){
 const outro=[...fingers.values()].find(f=>f.pointerId!==e.pointerId),q=meio36(old,outro),p=meio36(e,outro),a=groundAt(q.x,q.y)
 if(p.n>8&&q.n>8)lens(q.n/p.n)
 lastDist=p.n;camera();const d=a.sub(groundAt(p.x,p.y));position(panX+d.x,panZ+d.z);camera()
}

// Cenas com câmera própria (Missa, encontros, sacrário): a lente do jogador fica por cima da câmera da cena.
const cena36=()=>!studio&&(cinema||document.body.classList.contains('hudless'))
const desvio36={x:0,y:0};let volta36=null
function solta36(){cam.zoom=1;desvio36.x=desvio36.y=0;cam.clearViewOffset();cam.updateProjectionMatrix();volta36?.remove();volta36=null;dirty=true}
function aplica36(){
 if(cinema)lente43('cena').k=clamp(cam.zoom,.5,1.6);if(Math.abs(cam.zoom-1)<.02)return solta36()
 const W=innerWidth,H=innerHeight,k=Math.max(0,cam.zoom-1)/2
 desvio36.x=clamp(desvio36.x,-W*k,W*k);desvio36.y=clamp(desvio36.y,-H*k,H*k)
 cam.setViewOffset(W,H,desvio36.x,desvio36.y,W,H);dirty=true
 if(!volta36){volta36=document.createElement('button');volta36.type='button';volta36.className='volta36';volta36.innerHTML=icon('scan')+'<span>Ver tudo</span>';volta36.setAttribute('aria-label','Ver a cena inteira');volta36.onclick=()=>{lente43('cena').k=1;solta36()};document.body.append(volta36)}
}
function lupa36(f,x,y){
 const z=clamp(cam.zoom*f,.5,3.8),k=z/cam.zoom,X=x-innerWidth/2,Y=y-innerHeight/2
 desvio36.x=(X+desvio36.x)*k-X;desvio36.y=(Y+desvio36.y)*k-Y;cam.zoom=z;aplica36()
}
function gesto36(e,old){
 if(fingers.size===2){
 const outro=[...fingers.values()].find(f=>f.pointerId!==e.pointerId),q=meio36(old,outro),p=meio36(e,outro)
 desvio36.x-=p.x-q.x;desvio36.y-=p.y-q.y;lupa36(p.n>8&&q.n>8?p.n/q.n:1,p.x,p.y)
 }else if(fingers.size===1&&cam.zoom>1){desvio36.x-=e.x-old.x;desvio36.y-=e.y-old.y;aplica36()}
}
addEventListener('resize',()=>{if(cam.zoom!==1)aplica36()})

// Trabalhos na casinha: mesma vista da limpeza, com dois dedos, roda do mouse ou botões.
function vista36(redesenha){
 const dedos=new Map(),span0=span,x0=panX,z0=panZ;let tudo=span,um=false,dois=false
 const inteira=()=>{span=tudo;panX=x0;panZ=z0;redesenha()}
 const leva=(x,z)=>{panX=clamp(panX+x,x0-6.5,x0+6.5);panZ=clamp(panZ+z,z0-6.5,z0+6.5);redesenha()}
 const lupa=(f,x=innerWidth/2,y=innerHeight/2)=>{const a=groundAt(x,y);span=clamp(span*f,tudo*.2,tudo*1.7);camera();const d=a.sub(groundAt(x,y));leva(d.x,d.z)}
 return {
 inteira,k:()=>Math.min(1.7,Math.max(.9,(tudo/span)**.6)),leva:v=>um=v,
 desce(e){if(e.isPrimary){dedos.clear();dois=false}dedos.set(e.pointerId,{x:e.clientX,y:e.clientY});um=false;if(dedos.size>1)dois=true;return dois},
 move(e){
 const old=dedos.get(e.pointerId);if(!old)return dois;const eu={x:e.clientX,y:e.clientY};dedos.set(e.pointerId,eu)
 if(dois){
 if(dedos.size===2){const outro=[...dedos.values()].find(f=>f!==eu),q=meio36(old,outro),p=meio36(eu,outro),a=groundAt(q.x,q.y),b=groundAt(p.x,p.y);leva(a.x-b.x,a.z-b.z);if(p.n>8&&q.n>8)lupa(q.n/p.n,p.x,p.y)}
 return true
 }
 if(um){const a=groundAt(old.x,old.y),b=groundAt(eu.x,eu.y);leva(a.x-b.x,a.z-b.z);return true}
 return false
 },
 sobe(e){dedos.delete(e.pointerId);if(!dedos.size)um=dois=false},
 roda(e){e.preventDefault();lupa(Math.exp(e.deltaY*.001),e.clientX,e.clientY)},
 liga(ui){ui.querySelectorAll('.lupa36 button').forEach((b,i)=>b.onclick=()=>i===2?inteira():lupa(i?1.35:.74))},
 fim(){span=span0;panX=x0;panZ=z0;dirty=true}
 }
}
