// MODO DESENVOLVEDOR
// true: tudo rende 10 vezes mais XP e pontos, só para testar o jogo mais depressa.
// Para lançar o jogo ao público, troque true por false. É a única mudança necessária.
const DESENVOLVEDOR=true
const VEZES_DEV=10

const devLigado27=()=>DESENVOLVEDOR&&s.dev10!==false
const xp27=n=>n*(devLigado27()?VEZES_DEV:1)
// Os textos das telas mostram o mesmo valor que foi creditado. O sinal invisível evita multiplicar duas vezes.
const textoXP27=t=>devLigado27()&&typeof t==='string'?t.replace(/\+(\d+)( XP\b| pontos?\b| pts\b)/g,(_,n,u)=>'+'+xp27(+n)+'\u2060'+(u===' ponto'?' pontos':u)):t
