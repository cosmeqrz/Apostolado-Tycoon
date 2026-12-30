// Retratos ilustrados em 2D. Cada pessoa tem formato de rosto, olhos, nariz, boca, sobrancelha, orelhas, cabelo e roupa próprios,
// tirados da mesma ficha do boneco 3D. São desenhos vetoriais: ficam nítidos em qualquer tamanho.
const Retratos29=(()=>{
 const db=Elenco.db,feitos=new Map(),T0='#3b2a22'
 const f=n=>+n.toFixed(2)
 const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hex=a=>'#'+a.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('')
 const mix=(a,b,t)=>{a=rgb(a);b=rgb(b);return hex(a.map((v,i)=>v+(b[i]-v)*t))},luz=h=>{const [r,g,b]=rgb(h);return .3*r+.59*g+.11*b}
 const dado=s=>{let v=7;for(const c of String(s))v=Math.imul(v^c.charCodeAt(0),16777619)>>>0;const n=()=>{v=(v+0x6D2B79F5)>>>0;let t=Math.imul(v^v>>>15,1|v);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296};return {n,e:(a,b)=>a+(b-a)*n(),um:a=>a[Math.floor(n()*a.length)]}}
 const FUNDO=['#ead9b8','#d5dcc6','#e6cdbf','#cbd8da','#ddd0dd','#ead3a6','#cfd3c0','#e3d6c8']
 function desenha(p){
 const r=dado(p.seed+'|'+p.idade),mu=!!p.mulher,cr=!!p.crianca,id=p.idade||40,velho=id>=62,maduro=id>=45,padre=p.seed==='antonio'||/^pe-/.test(p.seed)
 const pele=db.pele[p.pele],esc=luz(pele)<120,som=mix(pele,esc?'#2c1712':'#a4513a',esc?.36:.3),luzp=mix(pele,'#fff3dd',esc?.2:.42),fio=db.fios[p.fios]||db.fios[0],fioE=mix(fio,'#1c1210',.42),fioC=mix(fio,'#ffe6c0',luz(fio)<70?.2:.34),traco=mix(som,'#2a1712',.55)
 const rouba=db.tecido[p.tecido],roupaE=mix(rouba,'#241a1a',.3),roupaC=mix(rouba,'#fff6e2',.35)
 // Medidas do rosto: formato da ficha e variação de cada um.
 const F=[[18.6,14.4,6.4,72.5],[18.4,15.4,7.6,73],[20.6,17,8.6,71.5],[17.4,13.4,6.4,76],[19.8,13.2,5.2,72.5],[18.8,16.4,9.6,73.5]][p.rosto||0]
 let w=F[0]+r.e(-.8,.8)-(mu?.5:0),j=F[1]+r.e(-.9,.9)-(mu?1.5:0),c=F[2]+r.e(-.8,.8)-(mu?1.5:0),Y=F[3]+r.e(-1.2,1.2)-(mu?1:0),oy=47+r.e(-1,1)
 if(p.porte===2&&!mu){w+=1;j+=1.6;c+=1.2}
 if(cr){w=18.6+r.e(-.6,.8);j=15.6+r.e(-1,1);c=6.2;Y=68+r.e(-1,1);oy=49.5}
 if(velho)j+=.8
 const topo=27,giro=f(r.e(-4,4)),olha=r.um([-.8,-.4,0,0,.4,.8]),L=[]
 const rosto='M'+[f(50-w),44]+' C'+[f(50-w-.4),33,f(50-w*.62),topo-1,50,topo-1]+' S'+[f(50+w+.4),33,f(50+w),44]+' C'+[f(50+w+.3),52,f(50+j+1.4),57,f(50+j),f(Y-11)]+' C'+[f(50+j-1.6),f(Y-5),f(50+c+3),f(Y-1),f(50+c*.6),f(Y)]+' Q'+[50,f(Y+1.3),f(50-c*.6),f(Y)]+' C'+[f(50-c-3),f(Y-1),f(50-j+1.6),f(Y-5),f(50-j),f(Y-11)]+' C'+[f(50-j-1.4),57,f(50-w-.3),52,f(50-w),44]+'Z'
 const P=(d,a='')=>'<path d="'+d+'" '+a+'/>',E=(x,y,a,b,k='')=>'<ellipse cx="'+f(x)+'" cy="'+f(y)+'" rx="'+f(a)+'" ry="'+f(b)+'" '+k+'/>',fill=k=>'fill="'+k+'"',li=(k,g,o=1)=>'fill="none" stroke="'+k+'" stroke-width="'+g+'" stroke-linecap="round" stroke-linejoin="round" opacity="'+o+'"'
 const espelho=s=>s+'<g transform="matrix(-1 0 0 1 100 0)">'+s+'</g>'
 const k=p.cabelo,chapeu=p.cabeca===3||p.cabeca===4,longo=mu&&[9,10,11,12].includes(k),uid='r'+(desenha.n=(desenha.n||0)+1)
 // Cabelo de trás
 let tras=''
 if(k===10)tras=P('M29 42 C24 60 25 78 23 92 Q36 97 50 96 Q64 97 77 92 C75 78 76 60 71 42 C70 24 30 24 29 42Z',fill(fioE))
 if(k===12)tras=P('M28 42 C20 50 27 58 21 66 C17 74 25 80 21 90 Q36 96 50 95 Q64 96 79 90 C75 80 83 74 79 66 C73 58 80 50 72 42 C70 22 30 22 28 42Z',fill(fioE))
 if(k===9)tras=P('M28.5 42 C25 54 25 63 27 70 Q34 74 40 71 L60 71 Q66 74 73 70 C75 63 75 54 71.5 42 C70 24 30 24 28.5 42Z',fill(fioE))
 if(k===8&&!chapeu)tras=E(50,20,9.5,8.6,fill(fioE))+P('M43 18 Q50 12 57 18 M42.5 22 Q50 16 57.5 22',li(fioC,1,.6))
 if(k===13)tras=P('M66 28 C80 28 84 44 79 58 C78 66 82 70 78 77 C72 74 71 66 72 58 C74 48 72 38 64 34Z',fill(fioE))+P('M70 33 C78 38 78 50 75.5 60',li(fioC,.9,.5))
 if(k===11)tras=P('M29 42 C27 52 29 58 32 62 L68 62 C71 58 73 52 71 42 C70 24 30 24 29 42Z',fill(fioE))
 if(k===5&&mu)tras=E(50,42,25,22,fill(fioE))
 // Pescoço e roupa
 const pc=mu||cr?7:9.4,om=cr?25:mu?28:33+(p.porte===2?3:0)
 let corpo=P('M'+[50-pc,60]+' L'+[50-pc-.6,80]+' Q50 90 '+(50+pc+.6)+' 80 L'+[50+pc,60]+'Z',fill(pele))+P('M'+[50-pc,f(Y-7)]+' Q'+[50,f(Y+9),50+pc,f(Y-7)]+' L'+[50+pc,f(Y-1)]+' Q'+[53,f(Y+9),50-pc,f(Y+3)]+'Z',fill(som)+' opacity=".75"')
 const tronco='M'+[50-om-6,104]+' C'+[50-om-3,90,50-om+7,85,50-pc-3,80]+' L'+[50+pc+3,80]+' C'+[50+om-7,85,50+om+3,90,50+om+6,104]+'Z',t=p.traje
 const decote=(d,cor=rouba)=>P(tronco,fill(cor))+P(d,fill(pele))
 if(padre){
 corpo+=P(tronco,fill('#2a2829'))+P('M'+[50-pc-3,80]+' Q50 '+f(Y+16)+' '+(50+pc+3)+' 80 L'+(50+pc+1.6)+' 75.5 Q50 84 '+(50-pc-1.6)+' 75.5Z',fill('#343132'))+P('M45.6 80.4 Q50 82.4 54.4 80.4 L54 84.6 Q50 86.2 46 84.6Z',fill('#fbf8ef'))+P('M50 87 V104',li('#161415',1))+[90,95,100].map(y=>E(50,y,.9,.9,fill('#57504e'))).join('')+P('M30 88 Q26 94 25 103',li('#4a4646',1,.8))
 }else if([2,8,9].includes(t)){
 corpo+=P(tronco,fill(rouba))+P('M'+[50-pc-1,79]+' L50 101 L'+[50+pc+1,79]+' Q50 90 '+(50-pc-1)+' 79Z',fill('#f6efdf'))+espelho(P('M'+[50-pc-2,78.5]+' L'+[50-pc-10,85]+' L'+[50-pc-5.5,90]+' L'+[50-pc-8,92]+' L50 104 L49 99Z',fill(roupaE)))+espelho(P('M'+[50-pc-1,77.4]+' L'+[50-pc-3,84]+' L47.6 87.6Z',fill('#fffaf0')))
 }else if(t===3){corpo+=P(tronco,fill('#f3ead8'))+espelho(P('M'+[50-pc-3,79.5]+' C'+[50-om+7,85,50-om-3,90,50-om-6,104]+' L46 104 Q43 92 '+(50-pc-3)+' 79.5Z',fill(rouba)))+P('M46 104 Q43 92 '+(50-pc-3)+' 79.5 M54 104 Q57 92 '+(50+pc+3)+' 79.5',li(roupaC,1.4))
 if(mu)corpo+=P('M'+[50-pc-1,79]+' Q50 93 '+(50+pc+1)+' 79Z',fill(pele))}
 else if(t===4){corpo+=P(tronco,fill('#f3ead8'))+P('M'+[50-pc-6,81.5]+' L50 100 L'+[50+pc+6,81.5]+' L'+[50+pc+11,84]+' L'+[50+pc+10,104]+' L'+[50-pc-10,104]+' L'+[50-pc-11,84]+'Z',fill(rouba))+espelho(P('M'+[50-pc-1,77.4]+' L'+[50-pc-3,84.6]+' L48 87Z',fill('#fffaf0')))}
 else if(mu&&(t===7||t===11)){corpo+=decote('M'+[50-pc-3,79]+' Q'+(r.n()<.5?'50 97 ':'50 91 ')+(50+pc+3)+' 79Z')
 if(t===11)for(let i=0;i<11;i++){const x=22+i*5.6,y=90+(i*37%11);corpo+=E(x,y,1.3,1.3,fill(i%2?'#fff4dc':roupaC))+E(x,y,.5,.5,fill('#d29a4a'))}
 corpo+=P('M'+[50-pc-3,79]+' Q50 '+(r.n()<.5?96:92)+' '+(50+pc+3)+' 79',li(roupaC,1.5))}
 else{corpo+=P(tronco,fill(rouba))
 if(t===5)corpo+='<g clip-path="url(#'+uid+'t)">'+[20,29,38,47,56,65,74,83].map(x=>P('M'+x+' 78 V104',li(roupaE,2.2,.5))).join('')+[84,91,98].map(y=>P('M10 '+y+' H90',li(roupaC,1.6,.6))).join('')+'</g>'
 if(t===10)corpo+='<g clip-path="url(#'+uid+'t)">'+[18,24,30,36,42,48,54,60,66,72,78,84].map(x=>P('M'+x+' 78 V104',li(roupaC,1.3,.7))).join('')+'</g>'
 corpo+=P('M'+[50-pc-1.4,78.6]+' Q50 90 '+(50+pc+1.4)+' 78.6 L50 91Z',fill(pele))+espelho(P('M'+[50-pc-1.4,76.8]+' L'+[50-pc-4.6,84]+' L46.4 90.5 L50 88 Q'+[50-pc+1,84,50-pc-1.4,76.8]+'Z',fill(t===1?roupaC:mix(rouba,'#ffffff',.2)))+P('M'+[50-pc-4.6,84]+' L46.4 90.5 L50 88',li(roupaE,.8,.7)))+P('M50 91 V104',li(roupaE,.9,.7))+E(51.6,96,.8,.8,fill(roupaC))}
 if(!padre){const g=p.gola
 if(g===1&&!mu&&t!==1)corpo+=P('M47.6 88 L52.4 88 L51.4 91 L53.6 104 L46.4 104 L48.6 91Z',fill(mix(db.base[p.base],'#7d3238',.35)))
 if(g===2)corpo+=P('M'+[50-pc-2,77.6]+' Q50 88 '+(50+pc+2)+' 77.6 Q'+[50+pc+3,83,54,86.5]+' L58 95 L51 90 L47 97 L46 86.5 Q'+[50-pc-3,83,50-pc-2,77.6]+'Z',fill(mix(db.base[p.base],'#d99a7a',.45)))
 if(g===3)corpo+=P('M'+[50-pc,80]+' Q50 101 '+(50+pc)+' 80',li('#c79a3e',.8))+P('M50 90.4 V96 M48.2 92.2 H51.8',li('#d8ab4a',1.3))
 if(g===4)corpo+=[-6,-4.4,-2.3,0,2.3,4.4,6].map(x=>E(50+x,88-Math.abs(x)*Math.abs(x)*.14,1.15,1.15,fill('#fbf3e2')+' stroke="#c9b48c" stroke-width=".3"')).join('')}
 corpo+=P('M'+[50-om-6,104]+' C'+[50-om-3,90,50-om+7,85,50-pc-3,80]+' M'+[50+pc+3,80]+' C'+[50+om-7,85,50+om+3,90,50+om+6,104],li(T0,.9,.55))
 // Orelhas
 const ow=2.7+r.e(0,1),oh=5+r.e(-.4,.9),orelha=longo&&k!==11?'':espelho(E(50-w-.8,oy+3.4,ow,oh,fill(pele)+' stroke="'+traco+'" stroke-width=".8"')+P('M'+[f(50-w-1.6),f(oy+1)]+' q-1.6 2 .2 5',li(som,.9))+(mu&&r.n()<.62?E(50-w-1.2,oy+9.6,1.1,1.1,fill('#d8ab4a')):''))
 // Sombra e luz do rosto
 const clip='clip-path="url(#'+uid+')"';let face=P(rosto,fill(pele))+'<g '+clip+'>'+P('M'+[f(50+w+3),30]+' L'+[f(50+w*.62),34]+' C'+[f(50+w*.72),50,f(50+j*.55),60,f(50+c*.2),f(Y+3)]+' L80 80Z',fill(som)+' opacity=".34"')+E(41,34,8,5.6,fill(luzp)+' opacity=".42"')+espelho(E(50-w*.62,oy+11,4.4,3,fill(esc?'#a34a36':'#dc7257')+' opacity="'+(mu||cr?.3:.17)+'"'))+'</g>'
 // Traços: olhos, sobrancelhas, nariz e boca
 const dx=(cr?8.6:8.1)+r.e(-.7,.7),ta=(cr?4.7:mu?4.5:4)+r.e(-.35,.45),al=(cr?3.5:mu?2.8:2.3)+r.e(-.4,.5)-(velho?.5:0),cai=r.e(-1,1.1)+(velho?.9:0),iris=db.olhos[p.olhos]
 const x0=-ta,olho=(sg)=>{const cx=50+sg*dx,a=cx-sg*ta,b=cx+sg*ta,yb=oy+cai*.5;return P('M'+[f(a),f(oy+.5)]+' Q'+[f(cx),f(oy-al*1.75),f(b),f(yb)]+' Q'+[f(cx),f(oy+al*1.3),f(a),f(oy+.5)]+'Z',fill('#fffaf0'))+E(cx+olha,oy-.1,cr?2.5:2.1,cr?2.6:2.2,fill(iris))+E(cx+olha,oy-.1,1.05,1.05,fill('#1d1412'))+E(cx+olha+.75,oy-.95,.6,.6,fill('#fff'))+P('M'+[f(a),f(oy+.5)]+' Q'+[f(cx),f(oy-al*1.75),f(b+sg*(mu?1.2:.3)),f(yb-(mu?.6:0))],li(T0,mu?1.6:1.25))+(mu&&!cr?P('M'+[f(b-sg*.6),f(yb-.9)]+' l'+[f(sg*2),-1.5],li(T0,.9)):'')+P('M'+[f(a+sg*.6),f(oy-al-1)]+' Q'+[f(cx),f(oy-al*1.75-1.4),f(b),f(yb-1.9)],li(som,.7,.8))+(maduro?P('M'+[f(a+sg),f(oy+al+1.5)]+' Q'+[f(cx),f(oy+al+3),f(b-sg*.6),f(yb+al+.8)],li(som,.8,.8)):'')+(velho?P('M'+[f(b+sg*1.4),f(yb-1)]+' l'+[f(sg*2.2),-1]+' M'+[f(b+sg*1.4),f(yb+.8)]+' l'+[f(sg*2.2),.8],li(som,.7,.8)):'')}
 const bs=(mu?1.15:cr?1.1:2)+r.e(-.2,.7),bi=r.e(-1.1,1.1),ba=r.e(.6,2.2),by=oy-al-(cr?4.6:3.7)-r.e(0,1.2),sob=sg=>P('M'+[f(50+sg*(dx-ta-.4)),f(by+bi+.6)]+' Q'+[f(50+sg*(dx-.2)),f(by-ba),f(50+sg*(dx+ta+1)),f(by+1.2)],li(p.fios===6?'#b7b0a0':luz(fio)>150?mix(fio,T0,.35):fioE,f(bs)))
 const ny=oy+(cr?8.6:11.4)+r.e(-1,1.2),nw=(cr?2.4:mu?2.9:3.7)+r.e(-.4,.9)+(p.pele>4?.7:0),tn=Math.floor(r.n()*4)
 const nariz=[P('M'+[f(48.4),f(oy+2)]+' Q'+[f(48-nw*.3),f(ny-3),f(50-nw),f(ny-.4)]+' Q'+[50,f(ny+2.2),f(50+nw*.9),f(ny-.3)],li(traco,1,.85)),
 P('M'+[51.4,f(oy+1.6)]+' Q'+[f(52.6),f(ny-4),f(50+nw),f(ny-.8)]+' Q'+[f(50+nw*.6),f(ny+1.5),f(49),f(ny+1)],li(traco,1,.85)),
 P('M'+[f(50-nw),f(ny-1.2)]+' q-1 1.7 1.3 1.7 M'+[f(50+nw),f(ny-1.2)]+' q1 1.7 -1.3 1.7 M'+[f(50-nw*.45),f(ny+.9)]+' Q'+[50,f(ny+2),f(50+nw*.45),f(ny+.9)],li(traco,1,.85)),
 P('M'+[48.8,f(oy+1)]+' C'+[f(46.8),f(oy+5),f(47.8),f(ny-4),f(50-nw*.9),f(ny-1)]+' Q'+[f(50-nw*.6),f(ny+1.6),50,f(ny+1.2)]+' T'+[f(50+nw*.8),f(ny-.6)],li(traco,1,.85))][tn]+P('M'+[51.2,f(oy+3)]+' L'+[f(50+nw*.7),f(ny-1.4)]+' Q'+[52,f(ny),51.2,f(ny-.4)]+'Z',fill(som)+' opacity=".4"')
 const my=Math.min(Y-6.4,ny+(cr?5:6.4)+r.e(-.4,.8)),mw=(cr?4.6:5.6)+r.e(-.9,1.2),so=r.e(.4,2.3),lab=esc?mix(pele,'#7c2f2f',.5):mix(pele,mu?'#b23f42':'#a5503f',mu?.72:.5),tm=Math.floor(r.n()*4)
 let boca
 if(tm===0)boca=P('M'+[f(50-mw),f(my)]+' Q'+[50,f(my+so*2.6),f(50+mw),f(my)]+' Q'+[50,f(my+so*2.6+3.2),f(50-mw),f(my)]+'Z',fill('#fff8ec')+' stroke="'+lab+'" stroke-width="1.1" stroke-linejoin="round"')+P('M'+[f(50-mw),f(my)]+' Q'+[50,f(my+so*2.4),f(50+mw),f(my)],li(traco,1.1))
 else if(tm===1)boca=P('M'+[f(50-mw),f(my)]+' Q'+[f(50-mw*.35),f(my-1.8),50,f(my-.7)]+' Q'+[f(50+mw*.35),f(my-1.8),f(50+mw),f(my)]+' Q'+[50,f(my+3.6),f(50-mw),f(my)]+'Z',fill(lab))+P('M'+[f(50-mw),f(my)]+' Q'+[50,f(my+so),f(50+mw),f(my)],li(traco,.9))
 else if(tm===2)boca=P('M'+[f(50-mw),f(my+.6)]+' Q'+[f(51),f(my+so*1.7),f(50+mw),f(my-1)],li(traco,1.3))+P('M'+[f(48),f(my+3.2)]+' q2.2 .9 4.4 0',li(som,1,.8))
 else boca=P('M'+[f(50-mw*.9),f(my)]+' Q'+[50,f(my+so*1.5),f(50+mw*.9),f(my)],li(traco,1.2))+P('M'+[f(50-mw*.6),f(my+1.2)]+' Q'+[50,f(my+so+3.1),f(50+mw*.6),f(my+1.2)]+'Z',fill(lab)+' opacity=".9"')
 let tra=olho(-1)+olho(1)+sob(-1)+sob(1)+nariz+boca
 if(maduro)tra+=espelho(P('M'+[f(50-nw-1.2),f(ny)]+' Q'+[f(50-mw-1.8),f(my-3.4),f(50-mw-1.4),f(my+.6)],li(som,.9,.85)))
 if(velho)tra+=P('M43 '+f(by-3.4)+' Q50 '+f(by-4.8)+' 57 '+f(by-3.4)+' M44.6 '+f(by-6)+' Q50 '+f(by-7)+' 55.4 '+f(by-6),li(som,.8,.75))
 if(r.n()<(p.fios===3?.8:cr?.3:.1)&&!esc)tra+=[[-10,9],[-7.4,10.6],[-12,11.4],[9.8,9],[7.4,10.8],[12,11.2],[-4.4,8.6],[4.6,8.4]].map(([x,y])=>E(50+x,oy+y,.55,.5,fill(som))).join('')
 if(r.n()<.13)tra+=E(50+r.um([-9,8,-5]),my-r.e(1,5),.85,.85,fill(traco))
 // Barba
 const barb=p.barba,bc=velho&&p.fios!==6?mix(fio,'#d9d5c6',.35):fio,contorno='M'+[f(50-w+.2),f(oy+4)]+' C'+[f(50-j-1.6),f(Y-14),f(50-j-.6),f(Y-9),f(50-j+.2),f(Y-9)]
 const bigode=(g,q)=>espelho(P('M50 '+f(ny+2.6)+' C'+[f(47),f(ny+1.6),f(50-mw),f(ny+3),f(50-mw-q),f(my+1.6)]+' C'+[f(50-mw*.7),f(my+g*.2),f(48),f(my-.4),50,f(my-1)]+'Z',fill(bc)))
 let pelo=''
 if(barb===3||barb===2){const d=barb===3?r.e(3.5,8):.6;pelo='<g'+(barb===2?' opacity=".62" '+clip:'')+'>'+P('M'+[f(50-w+.3),f(oy+4)]+' C'+[f(50-j-2.4),f(Y-13),f(50-j-1.6),f(Y-3+d*.2),f(50-c-2),f(Y+d*.7)]+' Q'+[50,f(Y+d*1.35+1),f(50+c+2),f(Y+d*.7)]+' C'+[f(50+j+1.6),f(Y-3+d*.2),f(50+j+2.4),f(Y-13),f(50+w-.3),f(oy+4)]+' C'+[f(50+w-3),f(ny+2),f(50+mw+3),f(ny+2.4),f(50+mw*.7),f(ny+2.4)]+' Q'+[50,f(ny+1.4),f(50-mw*.7),f(ny+2.4)]+' C'+[f(50-mw-3),f(ny+2.4),f(50-w+3),f(ny+2),f(50-w+.3),f(oy+4)]+'Z M'+[f(50-mw),f(my)]+' Q'+[50,f(my-2.4),f(50+mw),f(my)]+' Q'+[50,f(my+4),f(50-mw),f(my)]+'Z',fill(bc)+' fill-rule="evenodd"')+'</g>';if(barb===3)pelo+=P('M44 '+f(my+6)+' q-1 4 1 '+f(d+2)+' M50 '+f(my+6)+' v'+f(d+3)+' M56 '+f(my+6)+' q1 4 -1 '+f(d+2),li(fioE,.8,.45))}
 if(barb===4)pelo=bigode(1,.2)+P('M'+[f(50-mw*.9),f(my+2.4)]+' Q'+[50,f(my+4.6),f(50+mw*.9),f(my+2.4)]+' Q'+[f(50+mw*.8),f(Y+2),50,f(Y+3.4)]+' Q'+[f(50-mw*.8),f(Y+2),f(50-mw*.9),f(my+2.4)]+'Z',fill(bc))
 if(barb===1||barb===3)pelo+=bigode(2,r.e(1,3));if(barb===5)pelo=espelho(P('M49.4 '+f(my-2.2)+' Q'+[f(50-mw*.6),f(my-3),f(50-mw-1),f(my-.2)],li(bc,1.5)))
 // Cabelo da frente
 const T1=24.6-r.e(0,1.8),lado=oy+r.e(-1,4),mechas=(l,o=.55)=>P(l,li(fioC,1,o))
 const base=(frente)=>'M'+[f(50-w-1.8),f(lado)]+' C'+[f(50-w-3.6),32,f(50-w*.7),f(T1-4),50,f(T1-4.4)]+' S'+[f(50+w+3.6),32,f(50+w+1.8),f(lado)]+' '+frente+'Z'
 let cab=''
 const cos=f(50-w+.6),dir=f(50+w-.6)
 if(k===0)cab=P(base('Q'+[dir,40,f(50+w-3),36]+' Q'+[52,37,f(42),29]+' Q'+[f(38),36,f(50-w+1.8),38.5]+' Q'+[cos,42,f(50-w-1.8),f(lado)]),fill(fio))+mechas('M42 28 Q48 23 58 25 M44 30 Q54 27 65 33 M39 29 Q34 31 32 37')
 if(k===1)cab=P(base('Q'+[dir,41,f(50+w-2),37]+' Q61 39 58 33 Q53 39 48 33 Q43 40 39 34 Q35 38 '+f(50-w+1.4)+' 40 Q'+[cos,43,f(50-w-1.8),f(lado)]),fill(fio))+mechas('M36 27 q5 -4 9 -1 q5 -4 10 0 q5 -2 8 3 M33 33 q3 -3 6 -2')
 if(k===2)cab=P(base('L'+[f(50+w-1.2),38]+' Q'+[50,30.6,f(50-w+1.2),38]+' L'+[f(50-w-1),f(lado)]),fill(fio))+mechas('M38 27 l1.6 -3 M44 25.6 l1 -3 M50 25 v-3 M56 25.6 l-1 -3 M62 27 l-1.6 -3',.45)
 if(k===3)cab=P(base('Q'+[dir,40,f(50+w-2.4),35]+' Q62 27 57 27.4 Q50 34 43 27.4 Q38 27 '+f(50-w+2.4)+' 35 Q'+[cos,40,f(50-w-1.8),f(lado)]),fill(fio))+mechas('M46 26 Q50 22 55 25')
 if(k===4)cab=espelho(P('M'+[f(50-w-1.9),f(oy+5)]+' C'+[f(50-w-4),f(oy-4),f(50-w-1.6),33,f(50-w+2.6),32]+' Q'+[f(50-w+1.4),40,f(50-w+.9),f(oy+4)]+'Z',fill(fio)))+P('M43 25.8 Q50 23.6 57 25.8',li(luzp,1.6,.7))
 if(k===5){for(let i=0;i<13;i++){const a=Math.PI*(1.06+.88*i/12)*1,R=w+3;cab+=E(50+Math.cos(a)*R*1.02,41+Math.sin(a)*(R-3.6)+(mu?0:0),5.4,5.2,fill(i%3?fio:fioE))}for(let i=0;i<7;i++)cab+=E(35+i*5,29.8+Math.abs(i-3)*.9,4.4,3.9,fill(i%2?fio:mix(fio,fioC,.25)));cab+=mechas('M37 27 q2 -3 5 -1 M47 24 q3 -3 5 0 M57 26 q3 -2 5 2 M33 35 q0 -4 4 -4')}
 if(k===6)cab=P(base('Q'+[dir,42,f(50+w-1.8),37]+' Q56 38 40 28 Q36 33 '+f(50-w+1.8)+' 40 Q'+[cos,43,f(50-w-1.8),f(lado)]),fill(fio))+mechas('M40 26 Q52 22 65 33 M42 28 Q54 28 66 37 M37 28 Q33 31 31.5 36')
 if(k===7)cab=P(base('Q'+[dir,40,f(50+w-2.4),36]+' Q'+[50,29,f(50-w+2.4),36]+' Q'+[cos,40,f(50-w-1.8),f(lado)]),fill(fio))+espelho(P('M'+[f(50-w-1.8),f(lado)]+' C'+[f(50-w-2.8),40,f(50-w-1.6),36,f(50-w+.6),33.6]+' Q'+[f(50-w+2),38,cos,f(lado-1)]+'Z',fill('#cfcabb')))
 if(k===8)cab=P(base('Q'+[f(50+w+.4),39,f(50+w-3.4),35]+' Q58 28.6 50 28.4 Q42 28.6 '+f(50-w+3.4)+' 35 Q'+[f(50-w-.4),39,f(50-w-1.8),f(lado)]),fill(fio))+mechas('M50 28 V20.6 M42.6 29 Q43.6 23 46.4 20.6 M57.4 29 Q56.4 23 53.6 20.6 M36.4 32 Q36 26 40 23 M63.6 32 Q64 26 60 23')
 if(k===9){cab=P('M'+[f(50-w-3.2),64]+' C'+[f(50-w-6),40,f(50-w*.7),f(T1-4),50,f(T1-4.4)]+' S'+[f(50+w+6),40,f(50+w+3.2),64]+' Q'+[f(50+w-1),66,f(50+w-1.4),52]+' Q'+[f(50+w-.4),42,f(50+w-3),37]+(r.n()<.5?' Q50 40.6 '+f(50-w+3)+' 37':' Q56 36 47 28.6 Q42 35 '+f(50-w+3)+' 38')+' Q'+[f(50-w+.4),42,f(50-w+1.4),52]+' Q'+[f(50-w+1),66,f(50-w-3.2),64]+'Z',fill(fio))+mechas('M30 44 Q28.6 54 30 62 M70 44 Q71.4 54 70 62 M38 27 Q46 21.6 56 23.6')}
 if(k===10||k===12||k===13||k===11){const meio=k===10?50:44,fim=k===13?f(lado):k===11?56:78,ab=k===12?3.4:2
 cab=P('M'+[f(50-w-ab),fim]+' C'+[f(50-w-5.4),40,f(50-w*.7),f(T1-4),50,f(T1-4.4)]+' S'+[f(50+w+5.4),40,f(50+w+ab),fim]+(k===13?' ':' Q'+[f(50+w-1.6),60,f(50+w-.6),46]+' ')+' Q'+[f(50+w-2),36,meio,28.2]+' Q'+[f(50-w+2),36,f(50-w+.6),46]+(k===13?' ':' Q'+[f(50-w+1.6),60,f(50-w-ab),fim])+'Z',fill(fio))+mechas('M'+meio+' 27.6 Q38 29 33 40 M'+meio+' 27.6 Q60 28 67 40'+(k===13||k===11?'':' M30.4 46 Q28 58 28.6 70 M69.6 46 Q72 58 71.4 70'))
 if(k===11)cab+=[0,1,2,3,4].map(i=>P('M66 '+(60+i*7)+' q6 -2.4 7.6 2.6 q-1 6 -5.4 6 q-4.6 -2.4 -2.2 -8.6Z',fill(i%2?fio:mix(fio,fioC,.3))+' stroke="'+fioE+'" stroke-width=".7"')).join('')+E(69.4,97,2.2,1.4,fill(rouba))
 if(k===13)cab+=P('M65 27.6 q4 1.6 4.6 5',li(rouba,2.4))}
 if(cr&&mu&&r.n()<.6)cab+=P('M64 24 q-5 -5 -6.4 -.4 q.4 4 6.4 .4 q5 -5 6.6 -.6 q-.2 4.2 -6.6 .6Z',fill(mix(rouba,'#c9576a',.4))+' stroke="'+T0+'" stroke-width=".5"')
 // Chapéus
 let ch=''
 if(p.cabeca===3)ch=E(50,29.6,31,6.2,fill('#c99a55'))+E(50,28.4,31,5.8,fill('#e2bd78'))+P('M34.6 28.6 C35 14 41 12.4 50 13.4 C59 12.4 65 14 65.4 28.6 Q50 32.6 34.6 28.6Z',fill('#e8c684'))+P('M34.7 25.4 Q50 30 65.3 25.4 L65.4 29 Q50 33 34.6 29Z',fill('#6d4632'))+P('M39 17 Q42 22 41 25 M50 15 V26 M60 17 Q58 22 59 25 M24 29 Q36 33 50 33 M76 29 Q64 33 50 33',li('#b98a48',.8,.7))
 if(p.cabeca===4){const b=mix(db.base[p.base],'#3c3a36',.25);ch=P('M27.6 30 C24 17 40 12.6 52 14 C66 14 77 20 72.6 30 Q50 25.6 27.6 30Z',fill(b))+P('M29.6 29.4 Q50 24.6 70.4 29.4 L71 33.6 Q50 28.6 29 33.6Z',fill(mix(b,'#17120f',.35)))+P('M33 22 Q44 15.6 56 17 M50 14 v-1.4',li(mix(b,'#ffffff',.35),1,.7))}
 if(p.cabeca===1||p.cabeca===2){const b=p.cabeca===1?'#fbf6ea':'#33302f';ch=P('M50 17 C28 16 25 40 23 62 C21 78 18 88 16 100 L32 100 C33 84 30 60 34 42 C37 30 44 28.6 50 28.4 C56 28.6 63 30 66 42 C70 60 67 84 68 100 L84 100 C82 88 79 78 77 62 C75 40 72 16 50 17Z',fill(b)+' stroke="'+T0+'" stroke-width=".6" opacity=".94"')}
 // Óculos
 let oc='';if(p.oculos){const A=p.oculos,cor=A===2?'#3a2f2b':'#8a6a35',q=sg=>A===1?E(50+sg*dx,oy+.3,ta+1.9,ta+1.5,li(cor,1.1)+' '):A===2?'<rect x="'+f(50+sg*dx-ta-1.9)+'" y="'+f(oy-3.9)+'" width="'+f(ta*2+3.8)+'" height="8" rx="2.2" '+li(cor,1.4)+'/>':P('M'+[f(50+sg*dx-ta-1.7),f(oy-.6)]+' q.4 5.2 '+f(ta+1.7)+' 5.2 t'+f(ta+1.7)+' -5.2',li(cor,1.1))
 oc='<g><g opacity=".16">'+E(50-dx,oy,ta+1.6,ta+1.2,fill('#fff'))+E(50+dx,oy,ta+1.6,ta+1.2,fill('#fff'))+'</g>'+q(-1)+q(1)+P('M'+[f(50-dx+ta+1.8),f(oy-.4)]+' Q50 '+f(oy-2)+' '+f(50+dx-ta-1.8)+' '+f(oy-.4)+' M'+[f(50-dx-ta-1.8),f(oy-.8)]+' L'+[f(50-w-.4),f(oy-1.4)]+' M'+[f(50+dx+ta+1.8),f(oy-.8)]+' L'+[f(50+w+.4),f(oy-1.4)],li(cor,1))+'</g>'}
 const bg=padre?'#e6d5b1':FUNDO[Math.floor(r.n()*FUNDO.length)]
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+(p.cabeca===3?'9 8 82 82':chapeu?'9 10 82 82':'10 12.5 80 80')+'"><defs><clipPath id="'+uid+'"><path d="'+rosto+'"/></clipPath><clipPath id="'+uid+'t"><path d="'+tronco+'"/></clipPath></defs><rect width="100" height="100" fill="'+bg+'"/><circle cx="34" cy="30" r="40" fill="#fff" opacity=".16"/><g transform="rotate('+giro+' 50 78)">'+tras+'</g>'+corpo+'<g transform="rotate('+giro+' 50 78)">'+orelha+face+P(rosto,li(traco,.9,.7))+tra+pelo+(chapeu&&k!==4?'<g clip-path="url(#'+uid+'c)">'+cab+'</g><defs><clipPath id="'+uid+'c"><rect x="0" y="27.5" width="100" height="77"/></clipPath></defs>':cab)+oc+ch+'</g></svg>'
 }
 function url(p){const k=JSON.stringify(p);let u=feitos.get(k);if(!u){u='data:image/svg+xml,'+encodeURIComponent(desenha(p));feitos.set(k,u)}return u}
 const retrato=(p,cls='')=>'<span class="ava15 retrato-el '+cls+'"><img src="'+url(p)+'" alt="" draggable=false></span>'
 Elenco.retrato=retrato
 Elenco.avatar=(n,cls='')=>{const id=s.ch.people.findIndex(p=>p.name===n);return retrato(/^(Padre|Pe\.) Antônio/.test(n)?Elenco.estado().padre:Elenco.fiel(id<0?n:id),cls)}
 return {desenha,url,retrato}
})()
