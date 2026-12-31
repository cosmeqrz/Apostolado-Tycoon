// Pausa: um botão no alto da tela durante a Missa, as procissões, as gravações e os trajetos. Tudo para, som também, e segue de onde estava.
const folga48=document.createElement('button');folga48.id='folga48b';folga48.type='button';folga48.innerHTML=icon('pause');folga48.setAttribute('aria-label','Pausar');folga48.hidden=true
let folgaTela48=null
const cenas48='.sac48,.coro48,.film,.rite15,.proc45,.volante29,.dirige26'
function pausar48(){
 if(folgaTela48||relogioT.parado())return
 relogioT.para();const e=folgaTela48=document.createElement('div');e.id='folga48'
 const pinta=()=>{e.innerHTML='<div><h2>Jogo em pausa</h2><button type=button class=vai48>'+icon('play')+'Continuar</button><button type=button class=som48>'+icon(mute15?'volume-x':'volume-2')+'Som: '+(mute15?'desligado':'ligado')+'</button></div>';icons()
 e.querySelector('.vai48').onclick=continuar48;e.querySelector('.som48').onclick=()=>{setMute15(!mute15);pinta()}};pinta()
 for(const t of ['pointerdown','pointerup','pointermove','click','keydown'])e.addEventListener(t,q=>q.stopPropagation())
 document.body.append(e)
}
function continuar48(){if(!folgaTela48)return;folgaTela48.remove();folgaTela48=null;relogioT.segue()}
folga48.onpointerdown=e=>{e.stopPropagation();e.preventDefault()};folga48.onclick=e=>{e.stopPropagation();pausar48()}
document.body.append(folga48);icons()
setInterval(()=>{folga48.hidden=!document.querySelector(cenas48)||D.open},200)
addEventListener('keydown',e=>{if(e.code!=='Escape'&&e.code!=='KeyP'||e.target.closest?.('input,textarea'))return;if(folgaTela48){e.stopPropagation();continuar48()}else if(e.code==='KeyP'&&!folga48.hidden)pausar48()},true)
// Quem sai do aplicativo no meio da cena encontra o jogo em pausa quando volta.
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!folga48.hidden)pausar48()})
