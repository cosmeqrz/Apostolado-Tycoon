// Sons do jogo, gerados na hora. Nenhum arquivo de áudio é necessário.
let audio15=null,mute15=false,bus15=null
try{mute15=localStorage.getItem('terra_de_fe_som')==='0'}catch(e){}
function ear15(){
 if(mute15)return null
 try{
 if(!audio15){
 audio15=new (window.AudioContext||window.webkitAudioContext)()
 bus15=audio15.createGain();bus15.gain.value=.5
 // Eco curto, como o de uma nave pequena.
 let delay=audio15.createDelay(1),back=audio15.createGain(),wet=audio15.createGain(),soft=audio15.createBiquadFilter()
 delay.delayTime.value=.17;back.gain.value=.42;wet.gain.value=.3;soft.type='lowpass';soft.frequency.value=2100
 bus15.connect(audio15.destination);bus15.connect(delay);delay.connect(soft);soft.connect(back);back.connect(delay);soft.connect(wet);wet.connect(audio15.destination)
 }
 if(audio15.state==='suspended')audio15.resume().catch(()=>{})
 return audio15
 }catch(e){return null}
}
function tone15(freq,dur=.3,type='sine',vol=.2,when=0,attack=.01){
 let a=ear15();if(!a)return
 let o=a.createOscillator(),g=a.createGain(),t=a.currentTime+when
 o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+dur)
 o.connect(g);g.connect(bus15);o.start(t);o.stop(t+dur+.05)
}
// Tubos de órgão: fundamental, oitava e quinta.
function organ15(freq,dur=.6,vol=.13,when=0){for(let [k,v] of [[.5,.5],[1,1],[2,.42],[3,.16],[4,.1]])tone15(freq*k,dur,'sine',vol*v,when,.035)}
function ring15(freq=1180,vol=.17,when=0){for(let [k,v,d] of [[1,1,1.5],[2.01,.55,1],[2.98,.32,.7],[4.17,.2,.45]])tone15(freq*k,d,'sine',vol*v,when,.003)}
const mode15=[261.63,293.66,329.63,349.23,392,440,493.88,523.25,587.33]
function sound15(k){
 if(k==='tick')tone15(620,.07,'triangle',.07)
 if(k==='good'){tone15(523,.18,'triangle',.13);tone15(784,.32,'triangle',.13,.09)}
 if(k==='bad'){tone15(196,.22,'triangle',.15);tone15(165,.28,'triangle',.12,.08)}
 if(k==='level')[523,659,784,1047].forEach((f,i)=>tone15(f,.45,'triangle',.12,i*.08))
 if(k==='dawn'){ring15(660,.1);ring15(784,.08,.35)}
 if(k==='bell')ring15(1320,.2)
 if(k==='place'){tone15(180,.12,'sine',.22);tone15(420,.08,'triangle',.08,.03)}
 if(k==='shot'){tone15(1900,.04,'square',.04);tone15(900,.06,'square',.04,.06)}
 if(k==='win')[[392,494,587],[440,554,659],[523,659,784]].forEach((c,i)=>c.forEach(f=>organ15(f,i===2?1.8:.5,.07,i*.38)))
}
function setMute15(v){mute15=v;try{localStorage.setItem('terra_de_fe_som',v?'0':'1')}catch(e){}if(v)audio15?.suspend?.();else sound15('good')}
let pad15=null
function drone15(on){
 if(pad15){let p=pad15;pad15=null;try{p.g.gain.linearRampToValueAtTime(.0001,audio15.currentTime+.8);p.o.forEach(o=>o.stop(audio15.currentTime+.9))}catch(e){}}
 if(!on)return
 let a=ear15();if(!a)return
 let g=a.createGain();g.gain.value=.0001;g.gain.linearRampToValueAtTime(.055,a.currentTime+1.4);g.connect(bus15)
 let o=[130.81,196,261.63].map((f,i)=>{let n=a.createOscillator();n.type=i?'sine':'triangle';n.frequency.value=f;n.detune.value=i*3;n.connect(g);n.start();return n})
 pad15={g,o}
}
