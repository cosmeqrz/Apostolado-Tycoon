// Desenho vetorial local. Origem na linha central, chão em y=410.
;(function(E){
const {db}=E,ink='#272329',white='#fff9ec',paths=new Map()
const shade=(hex,n)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,parseInt(hex.slice(i,i+2),16)+n)).toString(16).padStart(2,'0')).join('')
function kit(c){
 c.lineCap=c.lineJoin='round'
 function draw(p,f,s=ink,w=2.15){
 if(f){c.fillStyle=f;c.fill(p)}
 if(s&&w){c.lineWidth=w;c.strokeStyle=s;c.stroke(p)}
 }
 function path(d,...args){
 let p=paths.get(d)
 if(!p){p=new Path2D(d);if(paths.size<1500)paths.set(d,p)}
 draw(p,...args)
 }
 function line(d,s=ink,w=1.45){path(d,null,s,w)}
 function oval(x,y,rx,ry,f,s=ink,w=1.8,r=0){let p=new Path2D();p.ellipse(x,y,rx,ry,r,0,7);draw(p,f,s,w)}
 function at(x,y,fn,rot=0,sx=1,sy=sx){c.save();c.translate(x,y);c.rotate(rot);c.scale(sx,sy);fn();c.restore()}
 function clip(d,fn){c.save();c.clip(new Path2D(d));fn();c.restore()}
 function star(x,y,r,color,n=6){let p=new Path2D();for(let i=0;i<2*n;i++){let a=i*Math.PI/n,k=i%2?r*.38:r;p.lineTo(x+Math.sin(a)*k,y-Math.cos(a)*k)}p.closePath();draw(p,color,null)}
 return {c,path,line,oval,at,clip,star}
}
// Cabelos vistos de lado (rosto para a direita) e de costas. Um desenho para cada corte.
const orelha=' L-16 21 Q-12 14 -15 8 Q-17 -4 -8 -6 L-3 -4 '
const perfil=['M25 -24 Q32 -40 12 -45 Q-10 -50 -28 -36 Q-38 -20 -34 2 Q-32 14 -27 21'+orelha+'L-2 5 L4 3 L5 -13 Q12 -22 25 -24Z','M26 -20 Q36 -30 28 -39 Q20 -50 8 -45 Q-4 -54 -15 -45 Q-31 -44 -32 -30 Q-41 -20 -35 -8 Q-39 4 -32 10 Q-31 20 -24 23'+orelha+'L-2 6 L4 4 L6 -12 Q12 -14 16 -22 Q20 -17 26 -20Z','M24 -26 L23 -36 L8 -42 L-12 -42 L-27 -33 L-34 -14 L-32 8 L-27 18'+orelha+'L-2 1 L3 0 L4 -13 L10 -23Z','M0 -41 Q-26 -44 -34 -18 Q-36 4 -28 20'+orelha+'L-2 5 L4 3 L4 -12 Q3 -20 -7 -25 Q-1 -32 0 -41Z','M-31 -16 Q-38 6 -28 20'+orelha+'L-2 3 L3 1 L3 -9 Q-10 -20 -31 -16Z','M24 -18 Q36 -20 32 -31 Q36 -43 22 -44 Q14 -56 2 -48 Q-10 -57 -19 -47 Q-33 -47 -34 -34 Q-46 -26 -38 -15 Q-46 -3 -36 4 Q-38 16 -27 20'+orelha+'L-2 6 L5 4 Q9 -3 5 -10 Q14 -9 15 -18 Q20 -14 24 -18Z','M27 -22 L33 -32 Q24 -46 4 -46 Q-16 -50 -24 -38 L-34 -32 L-32 -20 L-37 -8 L-31 2 Q-32 14 -26 20'+orelha+'L-2 5 L4 3 L6 -14 Q16 -16 27 -22Z']
perfil[7]=perfil[0]
const presoLado='M23 -23 Q29 -42 2 -44 Q-30 -44 -35 -12 Q-36 4 -28 15 Q-20 17 -15 8 Q-16 -4 -8 -6 L-3 -4 L-1 3 Q6 -6 8 -16 Q14 -22 23 -23Z'
perfil.push(presoLado,'M23 -23 Q30 -44 2 -45 Q-34 -44 -38 -8 L-42 27 Q-20 33 3 27 Q2 8 6 -6 Q8 -18 23 -23Z','M23 -23 Q30 -44 2 -45 Q-34 -44 -38 -8 Q-38 28 -50 52 Q-28 62 -8 50 Q4 30 2 6 Q5 -14 23 -23Z',presoLado,'M23 -23 Q32 -43 4 -46 Q-34 -46 -39 -12 Q-48 2 -41 13 Q-52 26 -44 36 Q-52 48 -36 55 Q-22 62 -12 52 Q2 48 -3 35 Q8 26 1 14 Q8 4 3 -4 Q8 -18 23 -23Z',presoLado)
const presoTras='M-34 2 Q-38 -42 0 -44 Q38 -42 34 2 Q28 22 0 25 Q-28 22 -34 2Z'
const costas=['M-34 0 Q-39 -40 2 -45 Q37 -42 35 -8 L32 8 L26 23 Q0 30 -25 23 L-31 8Z','M-33 8 Q-42 0 -36 -10 Q-44 -24 -33 -31 Q-36 -44 -17 -42 Q-8 -53 4 -45 Q18 -52 25 -40 Q40 -38 35 -25 Q43 -14 35 -6 Q40 6 32 10 Q32 22 22 22 Q14 29 4 24 Q-6 30 -14 24 Q-28 26 -33 8Z','M-33 4 L-34 -24 L-21 -38 L-4 -42 L19 -39 L33 -25 L32 4 L26 18 L-25 18Z','M-34 0 Q-38 -38 0 -43 Q37 -40 35 -8 L32 8 L26 22 Q0 28 -25 22 L-31 8Z','M-34 -10 Q-16 -1 0 -1 Q18 -1 34 -10 Q38 6 26 22 Q0 28 -26 22 Q-37 6 -34 -10Z','M-32 10 Q-44 4 -38 -8 Q-48 -20 -37 -28 Q-42 -41 -25 -40 Q-22 -54 -8 -46 Q2 -56 11 -46 Q24 -53 27 -40 Q42 -40 37 -27 Q48 -19 38 -8 Q45 4 33 10 Q34 24 21 22 Q12 31 2 24 Q-8 31 -17 23 Q-32 25 -32 10Z','M-33 8 L-38 -14 L-31 -22 L-34 -32 Q-20 -34 -14 -45 Q16 -49 28 -36 L36 -28 L33 -14 L35 0 L27 21 L14 25 L4 21 L-8 26 L-25 20Z']
costas[7]=costas[0]
costas.push(presoTras,'M-37 24 Q-44 -42 0 -45 Q44 -42 37 24 Q0 34 -37 24Z','M-36 -6 Q-42 -44 0 -45 Q42 -44 36 -6 Q36 30 42 54 Q0 64 -42 54 Q-36 30 -36 -6Z',presoTras,'M-37 -8 Q-42 -45 0 -46 Q42 -45 37 -8 Q46 6 38 18 Q48 32 39 44 Q34 62 12 56 Q0 64 -12 56 Q-34 62 -39 44 Q-48 32 -38 18 Q-46 6 -37 -8Z',presoTras)
function face(K,p,o){
 const {path:P,line:L,oval:O,at:A}=K,h=db.fios[p.fios],skin=db.pele[p.pele],dark=shade(skin,[-32,-32,-30,-27,-24,-20,-15,-12][p.pele]),light=shade(h,32),b=p.barba,hair=p.cabelo,back=o.back,side=o.side,f=p.mulher,old=p.idade>56
 const faces=['M-30 -5 Q-31 -39 0 -38 Q31 -40 31 -7 L29 10 C27 24 14 38 5 39 Q-9 40 -24 23 Z','M-31 -4 Q-34 -38 0 -38 Q34 -40 30 -6 L30 16 L16 35 Q13 39 2 39 L-9 38 L-28 21 Z','M-34 -4 Q-34 -40 1 -37 Q35 -39 34 -3 L35 13 C33 32 15 39 3 39 Q-25 39 -32 18 Z','M-27 -2 Q-31 -41 0 -41 Q28 -41 28 -6 L26 19 Q20 41 6 42 L-5 41 L-23 27 Z','M-31 -4 Q-33 -37 2 -37 Q35 -34 30 -4 L32 10 L18 29 Q12 40 4 39 Q-4 40 -16 29 L-32 9Z','M-32 -5 Q-31 -41 0 -37 Q34 -38 32 -6 L31 21 Q29 37 15 38 L-8 38 Q-25 36 -30 20 Z']
 const fringe=['M-33 5 L-36 -20 Q-34 -37 -21 -38 Q-14 -49 10 -44 Q34 -41 34 -20 L30 1 L25 -17 L13 -28 Q-2 -16 -22 -18 L-25 4Z','M-31 4 Q-45 -18 -32 -29 Q-42 -40 -19 -39 Q-12 -54 4 -45 C18 -53 25 -38 32 -38 Q42 -28 34 -13 L29 1 L24 -17 Q13 -15 6 -27 Q-2 -13 -20 -20 L-24 3Z','M-32 1 L-33 -25 L-21 -37 L-5 -42 L19 -39 L32 -27 L31 0 L26 -3 L22 -22 L6 -24 L-20 -23 L-26 -5Z','M-32 5 Q-41 -34 -13 -38 Q-23 -29 -24 -17 L-25 3Z M30 1 L23 -17 Q28 -31 10 -38 Q36 -36 34 -13Z','M-33 6 Q-39 -6 -32 -20 Q-26 -13 -25 -3 L-26 7Z M31 5 L26 -4 Q28 -14 31 -19 Q37 -8 33 4Z','M-32 5 Q-43 2 -38 -10 Q-48 -20 -36 -27 Q-42 -38 -24 -38 Q-23 -52 -9 -45 Q1 -55 10 -46 Q19 -52 26 -41 Q40 -42 36 -29 Q47 -19 36 -11 L29 3 L23 -15 Q16 -11 12 -21 Q0 -15 -5 -21 Q-17 -13 -22 -18 L-24 2Z','M-34 0 L-39 -20 L-29 -24 L-33 -33 Q-18 -33 -14 -45 Q17 -48 29 -34 L35 -26 L31 0 L24 -18 L16 -26 Q0 -13 -24 -12 L-25 2Z','M-33 3 Q-45 -42 -3 -43 Q36 -48 33 -16 L31 1 L23 -17 L14 -26 Q4 -16 -19 -22 L-24 3Z']
 const lado=!back&&Math.abs(Math.sin(o.angle))>.94,giro=Math.abs(Math.sin(o.angle)),preso=!o.covered&&!(o.veiling>.47),fita=db.base[p.base]
 // O que fica atrás da cabeça: desliza da nuca para trás conforme o rosto vira.
 function long(){
 if(hair===8)A(-24*giro,-36+12*giro,()=>{O(0,0,19,17,h);L('M-9 -7 Q0 -13 9 -6 M-11 2 Q0 -5 12 3',light,1.5)})
 if(hair===13&&preso)A(16*(1-giro),0,()=>{P('M-19 -25 Q-54 -44 -47 2 Q-53 27 -65 36 Q-33 40 -29 10Z',h);L('M-38 -20 Q-44 2 -42 14 Q-46 26 -52 32',light,1.5)})
 if(hair===11&&preso)for(let i=0;i<8;i++)O(-31+2*Math.sin(i),i*9+11,7,9,h,ink,1.2,i%2?.45:-.45)
 if(lado)return
 if(hair===9)P('M-36 21 Q-45 -33 -12 -38 Q31 -48 36 0 L41 27 Q30 32 22 30 L20 20 L-20 20 L-20 30 Q-30 32 -38 29Z',h)
 if(hair===10)P('M-37 -6 Q-42 -39 -4 -40 Q34 -44 36 -5 Q34 32 46 52 Q31 62 18 50 Q27 34 24 18 L-22 18 Q-26 34 -17 50 Q-32 62 -46 51 Q-38 30 -37 -6Z',h)
 if(hair===12)P('M-37 -8 Q-42 -41 -4 -43 Q38 -44 37 -8 Q46 6 38 18 Q48 32 40 42 Q34 60 18 50 Q27 34 24 18 L-22 18 Q-27 34 -17 50 Q-34 60 -40 42 Q-48 32 -38 18 Q-46 6 -37 -8Z',h)
 }
 if(!back)long()
 if(lado){
 P('M-30 -7 Q-29 -40 6 -38 Q28 -36 30 -14 L29 -3 L37 6 Q38 10 29 10 L28 22 Q28 35 18 37 L3 36 Q-24 29 -30 8Z',skin)
 P('M-32 4 L-18 6 Q-10 27 18 34 L2 36 Q-23 29 -32 4Z',dark,null)
 if(o.blink)L('M12 2 Q17 6 26 1',ink,2)
 else{P('M11 1 Q13 -8 22 -6 L27 2 Q20 9 11 1Z',white,ink,1.55);O(22,0,3,4,db.olhos[p.olhos]);O(23,-2,1,1,white,null)}
 L('M11 -10 Q17 -14 25 -11',h,2.5)
 O(-9,5,6,9,skin,ink,1.45);L('M-12 2 Q-9 -2 -6 7',dark,1.5)
 if(b>1&&b<5)P(['M-3 0 L4 0 Q6 18 19 20 L28 23 Q28 35 18 38 L3 37 Q-5 28 -3 0Z','M-3 0 L4 0 Q8 16 20 18 L30 21 Q32 38 21 49 Q6 48 -2 35 Q-5 20 -3 0Z','M14 26 L28 24 L27 40 L20 46 L13 36Z'][b-2],b===2?shade(h,23):h,ink,1.2)
 if(b===1||b===3||b===5)P('M13 21 Q19 14 27 15 L31 19Z',h,ink,1)
 if(o.talk)O(23,22,4,2.5,'#974847');else L('M18 21 Q25 23 28 20',ink,1.6)
 if(p.oculos){L('M-7 -2 L14 -1',ink,2);if(p.oculos===1)O(22,0,8,9.5,'#9fc6d830',ink,1.8);else P('M14 -7 Q22 -9 29 -7 L28 6 Q22 9 15 6Z','#9fc6d830',ink,p.oculos===3?1:1.9)}
 P(perfil[hair],h)
 L(hair===4?'M-26 -6 Q-28 6 -23 14':hair===3?'M-10 -36 Q-24 -30 -27 -14 M-27 -4 Q-28 8 -23 15':hair===5?'M-28 -21 Q-26 -33 -17 -30 M-8 -34 Q-1 -42 5 -37 M12 -35 Q22 -38 25 -30':'M14 -38 Q-6 -42 -21 -29 M17 -32 Q-4 -36 -18 -22 M-28 -10 Q-29 4 -24 13',light,1.6)
 if(hair===10||hair===12)L('M-28 0 Q-28 28 -38 47 M-16 12 Q-14 32 -22 50',light,1.6)
 if(hair===7)P('M-3 -4 L-2 5 L4 3 L5 -11 Q-8 -18 -20 -10 Q-28 0 -25 14 L-17 14 Q-17 -4 -8 -6Z','#bab2a4',null)
 if([11,13].includes(hair)&&preso)O(hair===13?-26:-28,hair===13?-20:7,4,5,fita,ink,1.2)
 }else if(!back){
 P(faces[p.rosto],skin)
 P('M-28 -7 Q-22 14 -12 23 Q2 35 19 29 Q10 41 -3 37 Q-22 31 -28 13Z',dark,null)
 O(-30,5,6.8,10,skin,ink,1.6,-.33);L('M-33 2 Q-29 -1 -27 7 L-30 9',dark,1.9)
 if(!side)O(30,5,5,9,skin,ink,1.4,.24)
 if(b===2||b===3||b===4)P(b===4?'M-7 24 L19 23 L14 38 L5 44 L-4 37Z':b===3?'M-26 4 L-12 21 Q2 14 23 20 L29 7 L30 27 Q26 43 7 49 L-13 43 L-26 25Z':'M-26 6 Q-18 28 6 28 Q24 27 29 11 L27 27 Q8 51 -17 31Z',b===2?shade(h,23):h,ink,1.2)
 A(side?11:2,0,()=>{
 for(let j of [-1,1]){
 let x=j*(side?10:13),w=side&&j===1?.66:1
 A(x,0,()=>{
 if(o.blink)L('M-8 1 Q0 5 8 0',ink,2)
 else{
 P('M-8 0 Q-2 -7 5 -4 L9 0 Q3 6 -5 3Z','#fffcf4',ink,1.5)
 O(1,0,3.2,3.65,db.olhos[p.olhos],ink,.7);O(1.5,.1,1.7,2.45,ink,null);O(1.8,-1.8,1,1,white,null)
 if(f)L('M-8 0 L-10 -2 M6 -3 L8 -5',ink,1.25)
 }
 L(j===1?'M-7 -10 Q-1 -15 8 -10':'M-9 -11 Q-3 -15 7 -11',h===db.fios[6]?'#796653':h,f?2.1:3.1)
 if(old)L('M-7 7 Q0 12 6 8 M-8 4 L-11 5',shade(skin,-52),1.15)
 },o.talk?j*.08:0,w,1)
 }
 if(old)L('M-10 -19 Q-2 -17 8 -20 M-7 -23 L6 -24',dark,1.05)
 if(p.oculos){
 for(let j of [-1,1])A(j*(side?10:13),1,()=>{
 P(p.oculos===1?'M-11 0 A11 10 0 1 0 11 0 A11 10 0 1 0 -11 0Z':'M-11 -7 Q0 -10 11 -7 L9 5 Q6 10 -6 8 Q-11 7 -11 -7Z','#8cbdd41f',ink,p.oculos===3?.9:2)
 L('M-7 -4 L-3 -5','#fff9',1.6)
 },0,side&&j===1?.68:1,1)
 L('M-3 -1 Q0 -4 3 -1 M-24 -3 L-34 -5',ink,1.9)
 }
 A(0,0,()=>{P(side?'M3 -3 L12 10 Q12 14 3 14':'M2 -3 Q4 5 8 10 Q8 13 1 13',skin,ink,1.45);L('M-2 12 L-4 11',ink,1.2)},0,f?.77:1,1)
 if(o.talk)O(2,23,7,4.2,'#703c37',ink,1.3)
 else L(f?'M-6 21 Q3 24 10 20':'M-6 21 Q1 23 10 21',f?'#823e3f':ink,f?2.45:1.65)
 if(!b)L('M-1 27 L5 27',dark,1.5)
 if(b===1||b===3||b===5)P('M-12 22 Q-9 12 1 16 Q9 12 15 21 L5 20 L1 18 L-2 20Z',h,ink,1.05)
 },0,side?.9:1,1)
 }else{
 O(0,0,33,35,skin);if(![9,10,12].includes(hair))for(let j of [-1,1])O(j*33,5,5,9,skin,ink,1.6)
 P(costas[hair],h)
 if(hair===3)O(0,-27,13,9,skin,null)
 L(hair===5?'M-27 -26 Q-24 -36 -14 -34 M-4 -40 Q4 -46 10 -39 M-28 -6 Q-22 -14 -14 -9 M8 -14 Q16 -22 23 -14 M-8 8 Q0 0 8 7':hair===4?'M-25 4 Q-22 14 -16 17 M24 4 Q21 14 15 17':[8,11,13].includes(hair)?'M-26 -18 Q-24 0 -8 8 M26 -18 Q24 0 8 8 M-10 -38 Q-12 -24 -5 -12 M10 -38 Q12 -24 5 -12':hair>8?'M-24 -20 Q-28 6 -24 24 M-9 -36 Q-13 -4 -9 24 M9 -36 Q13 -4 9 24 M24 -20 Q28 6 24 24':'M-24 -20 Q-26 2 -17 15 M-9 -36 Q-14 -6 -7 18 M10 -36 Q15 -6 8 18 M24 -20 Q26 2 18 15',light,1.4)
 if(hair===7)for(let j of [-1,1])A(0,0,()=>P('M34 -14 Q26 0 28 16 L31 8 L34 0Z','#bab2a4',null),0,j,1)
 if(hair===8){O(0,-20,20,18,h);L('M-10 -28 Q0 -36 10 -27 M-13 -18 Q0 -27 13 -17 M-10 -9 Q0 -17 11 -8',light,1.5)}
 if(preso&&hair===13){P('M-7 -14 Q-20 12 -13 44 Q0 58 13 44 Q20 12 7 -14Z',h);L('M-6 2 Q-11 24 -6 43 M6 2 Q11 24 6 43',light,1.5);O(0,-12,8,4.5,fita,ink,1.3)}
 if(preso&&hair===11){for(let i=0;i<8;i++)O(1.5*Math.sin(i*2),i*9+14,8,9,h,ink,1.2,i%2?.45:-.45);O(0,84,6,4,fita,ink,1.2)}
 }
 if(!back&&!lado)P(hair<8?fringe[hair]:'M-34 3 Q-42 -43 -2 -43 Q32 -43 36 -11 L31 9 Q26 -20 11 -28 Q1 -16 -24 -10 L-27 6Z',h)
 if(!back&&!lado&&hair!==3&&hair!==4)L(hair===5?'M-30 -21 Q-28 -33 -19 -30 M-8 -32 Q-1 -40 4 -35 M13 -35 Q24 -36 26 -29':'M-25 -26 Q-8 -28 3 -38 M-16 -24 Q-6 -25 6 -34 M18 -34 Q27 -29 28 -23',light,1.7)
 if(hair===7&&!back&&!lado)P('M-33 -16 Q-27 -10 -25 3 L-32 3Z M33 -16 Q28 -10 27 0 L31 1Z','#bab2a4',null)
 if(f&&(o.veiling!=null||o.covered||o.covered==null&&[1,2].includes(p.cabeca)))E.renda(K,p,o)
 else if(!o.covered&&o.veiling==null&&p.cabeca===3){O(0,-24,50,9,'#cfa965');P('M-32 -27 L-26 -47 Q-13 -53 0 -47 Q21 -52 27 -45 L32 -26 Q2 -20 -32 -27Z','#e7c488');L('M-29 -33 Q0 -28 30 -33','#614130',5)}
 else if(!o.covered&&p.cabeca===4)P(back?'M-37 -14 Q-46 -45 -8 -49 Q38 -50 38 -14 Q0 -22 -37 -14Z':'M-34 -17 Q-49 -43 -20 -47 Q21 -54 39 -27 L46 -22 L-8 -25Z',db.base[p.base])
}
E.kit=kit;E.shade=shade;E.face=face
})(Elenco)

// Rendas desenhadas no espaço da cabeça. O tule e os pontos são reutilizados por corte e vista.
;(function(E){
const cache=new Map()
E.veu=p=>({preto:p.cabeca===2||p.cabeca!==1&&(p.veu?p.veu===2:!!((E.hash(p.seed+'cor')>>>13)&1)),tipo:p.renda??(E.hash('renda'+p.seed)%4)})
function ease(v){v=Math.min(1,Math.max(0,v));return v*v*(3-2*v)}
E.gesto=u=>{
 let abrir=ease((u-.13)/.24),subir=ease((u-.31)/.29),descer=ease((u-.6)/.26)
 return {x:16+27*abrir-6*subir+8*descer,y:111-34*abrir-118*subir+78*descer,forca:ease(u/.17)*(1-ease((u-.84)/.16)),soltar:descer}
}
function montar({tipo:i,preto:b},vista){
 const id=[i,b,vista].join()
 if(cache.has(id))return cache.get(id)
 const canvas=document.createElement('canvas');canvas.width=420;canvas.height=540
 const c=canvas.getContext('2d');c.scale(3,3);c.translate(70,60)
 const {path:P,line:L,oval:O,at:A,clip}=E.kit(c)
 const fio=b?'#14151d':'#fffef9',meio=b?'#535263':'#e4dfce',borda=b?'#161422':'#a69e8b',luz=b?'#94919b':'#ffffff'
 const h=[62,72,58,84][i],v=[84,100,68,110][i],lado=vista===2
 const topo='M-53 '+h+' C-38 1 -59 -53 0 -53 C56 -53 38 4 53 '+h
 let d=topo+(vista===0?' Q42 '+(h+8)+' 29 '+(h-5)+' C42 4 31 -35 0 -35 C-32 -35 -39 5 -29 '+(h-5)+' Q-42 '+(h+8)+' -53 '+h:lado?'':' Q0 '+(2*v-h)+' -53 '+h)+'Z'
 if(lado)d='M14 -51 C-34 -62 -56 -30 -53 '+(h-20)+' L-58 '+v+' Q-32 '+(v+9)+' -8 '+(v-6)+' C6 '+(h-22)+' -14 6 -5 -12 Q2 -30 19 -37 Q24 -45 14 -51Z'
 P(d,b?'#171621ce':'#fffdf2d4',borda,1.8)
 clip(d,()=>{
 for(let j=-200;j<200;j+=8){
 L('M'+j+' -56 l128 180 M'+j+' -56 l-128 180',b?'#9894a147':'#a899864f',.65)
 }
 for(let j=-4;j<=7;j++)for(let k=-3;k<=3;k++){
 A(k*19+9*(j%2),j*17,()=>{
 if(i===0){for(let n=0;n<5;n++)A(0,0,()=>O(0,-2.5,1.1,2,fio,null),n*1.257);O(0,0,1,1,meio,null)}
 if(i===1){L('M-3 9 Q6 0 -3 -9',fio,1.2);O(-2,1,1.6,3,fio,null,0,-.6);O(2,-3,1.7,3,luz,null,0,.73)}
 if(i===2){L('M0 -5 V6 M-4 -1 H4',fio,1.6);O(9,7,1,1,luz,null)}
 if(i===3){P('M0 -7 L5 0 L0 7 L-5 0Z',null,fio,1.2);O(0,0,1.5,2,meio,null)}
 })
 }
 for(let j of [-1,1])A(0,0,()=>{L('M28 -32 Q42 -7 43 66',b?'#0004':'#81796644',4);L('M32 -30 Q45 -2 47 69',luz,1.15)},0,j,1)
 })
 // Festões contíguos na orla e na pala.
 L(d,fio,2.1)
 const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d',d)
 const len=path.getTotalLength(),n=Math.round(len/7)
 for(let k=0;k<n;k++){
 let a=path.getPointAtLength(len*k/n),z=path.getPointAtLength(len*(k+1)/n)
 A(a.x,a.y,()=>{L('M0 0 Q3.5 -6 7 0',borda,2.3);L('M0 0 Q3.5 -6 7 0',fio,1.55);O(3.5,-2,1,1,luz,null)},Math.atan2(z.y-a.y,z.x-a.x))
 }
 cache.set(id,canvas);return canvas
}
E.renda=(K,p,o)=>{
 const u=o.veiling,q=E.veu(p),{c}=K
 if(u!=null&&u<.54)return
 const r=u==null?1:ease((u-.54)/.21)
 c.save();c.globalAlpha*=u==null?1:ease((u-.54)/.07);c.translate(0,-7*(1-r));c.scale(1,.33+.67*r)
 c.drawImage(montar(q,o.back?1:Math.abs(Math.sin(o.angle))>.94?2:0),-70,-60,140,180);c.restore()
}
E.pano=(K,p,u)=>{
 const a=E.gesto(u),b=E.veu(p).preto,{at:A,path:P,line:L,c}=K
 if(u>.61||u<.1)return
 c.save();c.globalAlpha*=ease((u-.1)/.09)*(1-ease((u-.54)/.07))
 A(0,a.y,()=>{
 const d='M-41 0 Q0 12 41 0 L33 37 Q10 54 0 55 Q-17 51 -33 37Z'
 P(d,b?'#1e1e29bf':'#fffef3bb',b?'#201d2c':'#b9af99',1.6)
 K.clip(d,()=>{for(let j=-98;j<102;j+=7)L('M'+j+' 0l48 56 M'+j+' 0l-48 56',b?'#918b9a88':'#fff',.9)})
 L('M-41 0 Q0 12 41 0 M-33 37 Q0 70 33 37',b?'#15131c':'#fffdf5',3)
 },0,a.x/41,1-.68*ease((u-.45)/.15));c.restore()
}
})(Elenco)
