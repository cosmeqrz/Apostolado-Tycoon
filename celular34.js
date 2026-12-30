// Celular: imagem mais clara, firme e leve. Vale só para telas de toque.
if(toque31){
 // Nitidez e sombras na medida do aparelho. Se ele não acompanhar, a resolução desce um degrau de cada vez e não volta a subir, para a imagem não ficar piscando.
 const fraco=(navigator.deviceMemory||4)<4,degraus=fraco?[1.5,1.25]:[2,1.5,1.25]
 let degrau=0,antes34=0,lentos34=0
 const nitidez=()=>{gl.setPixelRatio(Math.min(degraus[degrau],devicePixelRatio));dirty=true}
 sun.shadow.map?.dispose();sun.shadow.map=null;sun.shadow.mapSize.set(fraco?1024:2048,fraco?1024:2048);if(fraco){sun.shadow.bias=-.0006;sun.shadow.normalBias=.05}
 nitidez()
 // Antes as sombras finas ligavam e desligavam conforme a velocidade; no celular ficam sempre no modo leve.
 simples19=true;luzJ19.relevoQ19.value=0
 const mede=t=>{
 requestAnimationFrame(mede);const d=t-antes34;antes34=t
 if(!cinema||document.hidden||d>400)return lentos34=0
 lentos34=clamp(lentos34+(d>46?1:-1),0,75)
 if(lentos34>=75&&degrau<degraus.length-1){degrau++;lentos34=0;nitidez()}
 }
 requestAnimationFrame(mede)
 // Luz um pouco mais aberta, de dia e de noite. As cores continuam as mesmas.
 const claro34=new T.Color(),branco34=new T.Color(0xfff6e6),mistura34=(c,d,k)=>claro34.set(c).lerp(outro34.set(d),k).getHex(),outro34=new T.Color(),abre=(c,k)=>claro34.set(c).lerp(branco34,k).getHex(),humor=mood15
 mood15=function(h){const m=humor(h);m.fill*=(room?1.17:1.22)+.8*m.dark;m.power*=1.05+.45*m.dark;m.out=abre(m.out,.08*(1-m.dark));m.in=abre(m.in,.2-.14*m.dark)
 // Beta 35: a luz do ambiente fica menos amarelada de dia. O branco limpa e o verde aparece mais.
 const dia=1-m.dark;m.sky=mistura34(m.sky,0xffffff,.45*dia);m.soil=mistura34(m.soil,0xf3f0e6,.5*dia);m.sun=mistura34(m.sun,0xfff8ea,.35*dia);m.in=mistura34(m.in,0xd9cbb0,.42*dia);m.out=mistura34(m.out,0xb4c485,.4*dia)
 return m}
}
// O celular pode descartar a imagem quando o jogo fica em segundo plano. Ao voltar, tudo é desenhado de novo.
gl.domElement.addEventListener('webglcontextrestored',()=>setTimeout(()=>{sun.shadow.map=null;gl.shadowMap.needsUpdate=true;if(!cinema&&!studio)rebuild();dirty=true},60))
document.addEventListener('visibilitychange',()=>{if(!document.hidden){gl.shadowMap.needsUpdate=true;dirty=true}})
