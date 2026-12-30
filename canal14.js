const formats14=[
 ['Reels: mensagem breve',0,0,12,9,'Um minuto de reflexão, em pé na chácara'],
 ['Stories: perguntas dos fiéis',0,0,16,12,'Respostas curtas a quem escreve'],
 ['Aula de catecismo',1,0,24,17,'A doutrina explicada, na casa do padre']]
const media14=()=>s.ch.media,retreat14=()=>s.items.some(a=>a.type==='retiro'&&nivel22(a)>=0)||livre13(),office14=()=>retreat14()&&media14().desk
const trend14=()=>Math.floor(daily7(953)*3),rate14=()=>media14().rounds<2?0:.15
function officePreview14(){
 let m=media14(),wood=['#ac7749','#634235','#eadcc3'][m.wood||0]
 return '<svg viewBox="0 0 360 138" aria-label="Estúdio do padre"><rect width="360" height="138" fill="'+['#56685a','#967157','#9abbb3'][m.palette]+'"/>'+[
 [0,1,2,3].map(i=>'<path stroke="#473325" stroke-width="6" d="M0 '+(i*31+27)+'h360"/>'+Array.from({length:31},(_,j)=>'<rect x="'+j*12+'" y="'+(i*31+6)+'" width="10" height="18" fill="'+['#753e2a','#a98f5e','#233940','#80372d'][(i+j*j)%4]+'"/>').join('')).join(''),
 '<path stroke="#f6dba2" stroke-width="7" d="M180 15v65m-20-46h40"/><path stroke="#493e34" stroke-width="4" d="M120 70v25m120 0V70"/>',
 '<circle cx="248" cy="32" r="18" fill="#fff1b4"/><path fill="#50654d" d="M0 100Q70 8 130 62T360 41V140H0Z"/><path stroke="#fff3dc" stroke-width="6" d="M100 0v100m160 0V0"/>'][m.palette]+'<path fill="'+wood+'" d="M0 94h360v44H0Z"/><rect x="128" y="65" width="104" height="57" rx="4" fill="#26363a"/><circle cx="180" cy="93" r="5" fill="#d6bd83"/><path stroke="#242728" stroke-width="5" d="M266 111v-42m-12 43h24"/><rect x="258" y="48" width="16" height="32" rx="8" fill="#212327"/></svg>'
}
function record14(i){
 let m=media14(),[title,,,energy,notes]=formats14[i]
 if(cinema||m.draft||!workOK(energy))return
 let prev=[prayer,combo8];prayer=combo8=0;const palco=grava23();cinema=true;keys.clear();dest=[];D.close();document.body.classList.add('hudless')
 recitation(()=>{
 let score=Math.min(100,Math.round(prayer*.86+Math.min(14,combo8*2))+(m.team.edit?10:0)+(m.gear.light?8:0)+(office14()&&!m.palette?5:0))
 m.draft={i,score,top:i===trend14(),as:m.as||0};conclui41('aula')
 palco?.acaba();[prayer,combo8]=prev;cinema=false;document.body.classList.remove('hudless');award(0,0,energy);done();net15='posts';channel14()
 },()=>{},{title,notes,tier:i,seed:m.rounds*233+i*31,ease:(m.gear.mic ? .035 : 0)+rank14('mentor')*.012})
}
function publish14(d,hits){
 let m=media14()
 if(!d||m.draft!==d)return
 let helpers=staff14(2)+Math.min(10,Math.floor((m.support||0)/25))+(m.team.reach?8:0)+2*rank14('team')+(office14()&&m.palette===2?4:0)
 let views=Math.round((14+d.score*.65+Math.sqrt(m.followers)*3+(hits+helpers)*2.3)*(1+.12*rank14('voice')+(m.gear.cam ? .2 : 0)+(office14() ? .2 : 0)+(m.team.press ? .25 : 0))*(d.top?1.3:1)*(1+d.i*.2))
 let fans=Math.max(1,Math.floor(views*(.034+.009*rank14('charm')+(m.team.press ? .009 : 0)))+(office14()&&m.palette===1?2:0))
 let gross=Math.min(55,Math.round(views*.095)),fee=Math.round(gross*rate14()),net=gross-fee,xp=4+Math.floor(d.score/10)+d.i*3
 let r={...d,day:s.day,hits,helpers,views,fans,gross,fee,net,xp,free:!rate14()}
 m.history.unshift(r);m.history.length=Math.min(12,m.history.length);m.draft=null;m.rounds++;m.followers+=fans;m.views+=views;m.support=(m.support||0)+hits
 if(!today('video'))s.done.push('video')
 award(xp,0,0,net);done()
 app15='rede';net15='posts';sound15('level');frame15('<span></span><b>Publicado!</b><span></span>',report14(r)+btn('Ver no perfil',()=>phone15('rede'),'gold pub15'),'light social')
}

