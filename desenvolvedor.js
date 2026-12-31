// MODO DESENVOLVEDOR
// true: tudo rende 10 vezes mais XP e pontos, só para testar o jogo mais depressa.
// Para lançar o jogo ao público, troque true por false. É a única mudança necessária.
const DESENVOLVEDOR=true
const VEZES_DEV=10

const devLigado27=()=>DESENVOLVEDOR&&s.dev10!==false
// O zelo e a estima crescem devagar, no passo da história. Tudo o que é ganho passa por aqui.
const RITMO48=.5
const xp27=n=>!n?0:Math.sign(n)*Math.max(1,Math.round(Math.abs(n)*RITMO48))*(devLigado27()?VEZES_DEV:1)
// Os textos das telas mostram o mesmo valor que foi creditado. O sinal invisível evita multiplicar duas vezes.
const textoXP27=t=>typeof t==='string'?t.replace(/\+(\d+)( XP\b| de zelo\b| de estima\b| pontos?\b| pts\b)/g,(_,n,u)=>'+'+xp27(+n)+'\u2060'+(/XP|zelo/.test(u)?' de zelo':' de estima')):t
