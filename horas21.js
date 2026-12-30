// Horários do dia: cores das famílias, hora da Missa e sorteio diário usados na agenda e no passeio.
const cores21=['#b98341','#b0697a','#56877f','#84759f','#64859f','#74854f'],hex21=[0xe2a13a,0xc9657c,0x3f8f86,0x7d68b4,0x4f86bd,0x7d9a45]
// Três famílias no começo; quatro quando o padre já tem prática.
const nivel21=()=>{const n=s.ch.rotas||0;return n>=3||level()>=3?1:0}
const hora21=v=>String(Math.floor(v)).padStart(2,'0')+'h'+(v%1?'30':'')
function sorte21(n){let x=(s.day+3)*7919+n*104729>>>0;return ()=>{x=Math.imul(x^x>>>15,2246822519)+374761393>>>0;x^=x>>>13;return (x>>>0)/4294967296}}
const missaHoje21=()=>eventAt15(s.day)?clock15[massAt15().h]:null
