// Celular: o que muda fora do estilo.
// Pelo endereço do computador (http://192.168…) o navegador não oferece crypto.randomUUID, e as fotos enviadas dependiam dele.
if(!crypto.randomUUID)crypto.randomUUID=()=>([1e7]+-1e3+-4e3+-8e3+-1e11).replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16))
const toque31=matchMedia('(pointer:coarse)').matches
if(toque31){
 // Tela pequena com muitos pontos: sombras e resolução na medida, para o jogo correr liso.
 gl.setPixelRatio(Math.min(1.5,devicePixelRatio));sun.shadow.mapSize.set(1024,1024)
 for(const e of ['gesturestart','gesturechange'])document.addEventListener(e,q=>q.preventDefault(),{passive:false})
 document.addEventListener('contextmenu',e=>{if(!e.target.closest('input,textarea'))e.preventDefault()})
}
// Tela cheia, onde o navegador permite (o Safari do iPhone não permite).
const podeCheia31=()=>toque31&&!!document.documentElement.requestFullscreen
function telaCheia31(){const f=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen({navigationUI:'hide'});f?.catch?.(()=>note('Este navegador não abriu a tela cheia.'))}
