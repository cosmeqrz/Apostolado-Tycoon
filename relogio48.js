(function(){
var w=window;w.audio15x=function(){try{return audio15}catch(e){return null}}
// Relógio do jogo: na pausa, ou enquanto um momento é guardado, tudo para (animações, tempos e som) e depois segue de onde estava.
var P=performance.now.bind(performance),R=w.requestAnimationFrame.bind(w),C=w.cancelAnimationFrame.bind(w),S=w.setTimeout.bind(w),L=w.clearTimeout.bind(w),I=w.setInterval.bind(w),K=w.clearInterval.bind(w)
var parado=false,desde=0,fora=0,quadros=[],n=1e9,tempos=new Map(),anima=[]
var agora=function(){return (parado?desde:P())-fora}
performance.now=agora
w.requestAnimationFrame=function(f){var id=++n;if(parado)quadros.push([id,f]);else tempos.set(id,{q:R(function(){tempos.delete(id);if(parado)quadros.push([id,f]);else f(agora())})});return id}
w.cancelAnimationFrame=function(id){var t=tempos.get(id);if(t){C(t.q);tempos.delete(id)}quadros=quadros.filter(function(q){return q[0]!==id})}
function arma(id,t){t.fim=agora()+t.falta;t.s=S(function(){if(t.cada==null)tempos.delete(id);else{t.falta=t.cada;arma(id,t)}t.f.apply(w,t.a)},Math.max(0,t.falta))}
function novo(f,d,a,cada){if(typeof f!=='function')return S(f,d);var id=++n,t={f:f,a:a,falta:+d||0,cada:cada?Math.max(4,+d||0):null};tempos.set(id,t);if(!parado)arma(id,t);return id}
w.setTimeout=function(f,d){return novo(f,d,[].slice.call(arguments,2),false)}
w.setInterval=function(f,d){return novo(f,d,[].slice.call(arguments,2),true)}
w.clearTimeout=w.clearInterval=function(id){var t=tempos.get(id);if(t){L(t.s);tempos.delete(id)}else if(id<1e9)L(id)}
w.relogioT={S:S,L:L,I:I,K:K,P:P,parado:function(){return parado},fora:function(){return fora},
 para:function(){if(parado)return;desde=P();parado=true;tempos.forEach(function(t){if(t.f){L(t.s);t.falta=Math.max(0,t.fim-agora())}});anima=document.getAnimations?document.getAnimations().filter(function(a){return a.playState==='running'&&!(a.effect&&a.effect.target&&a.effect.target.closest&&a.effect.target.closest('#momentoT,#pilulaT,#escreveT,#folga48'))}):[];anima.forEach(function(a){a.pause()});try{if(w.audio15x&&audio15x())audio15x().suspend()}catch(e){}},
 segue:function(){if(!parado)return;fora+=P()-desde;parado=false;tempos.forEach(function(t,id){if(t.f)arma(id,t)});anima.forEach(function(a){try{a.play()}catch(e){}});anima=[];var q=quadros;quadros=[];q.forEach(function(q){var id=q[0];tempos.set(id,{q:R(function(){tempos.delete(id);if(parado)quadros.push(q);else q[1](agora())})})});try{if(w.audio15x&&audio15x())audio15x().resume()}catch(e){}}}
})()
