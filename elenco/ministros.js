// Ministros sagrados e objetos do altar, no mesmo traço do elenco.
;(function(E){
const {db,shade}=E,ink='#29232b',linen='#fffbee',ouro='#e3b04f',prata='#d8dde0'
// Dalmática do diácono e tunicela do subdiácono: a segunda é mais simples.
function dalmatica(K,o){
 const {path:P,line:L,oval:O,at:A,clip}=K,cor=db.cor[o.cor||0],col=cor.tecido,n=db.casula[o.modelo||0].grau,gold=n===3?'#e4ebed':n>=4?'#f6cd69':cor.galão,deep=shade(col,-41),painel=col==='#f4ecda'?'#905923':shade(col,-28);let d='M-14 -2 Q-34 0 -45 14 L-38 62 L-45 166 Q0 178 45 166 L38 62 L45 14 Q34 0 14 -2 Q0 14 -14 -2Z'
 if(o.tela)d='M-70 -12 H70 V168 H-70Z'
 P(d,col,o.tela?null:ink)
 clip(d,()=>{
 for(let j of [-1,1])A(0,0,()=>{P('M-36 60 L-29 90 L-38 176 L-48 172Z',deep+'79',null);P('M-9 30 L-12 172 L-4 173Z',shade(col,28)+'80',null)},0,j,1)
 if(n>=2)for(let y=16;y<170;y+=17)for(let x=-40+((y-16)%34?0:9);x<44;x+=18)K.star(x,y,3.6,o.cor===0?'#aa854781':gold+'80',4)
 for(let j of [-1,1]){L('M'+j*22+' 0 V176',shade(gold,-60),9.5);L('M'+j*22+' 0 V176',gold,7.5);L('M'+j*22+' 0 V176',painel,3)}
 for(let y of o.sub?[134]:[118,146]){L('M-22 '+y+' H22',shade(gold,-60),9);L('M-22 '+y+' H22',gold,7);L('M-22 '+y+' H22',painel,2.6)}
 if(!o.sub){L('M-22 44 H22',shade(gold,-60),9);L('M-22 44 H22',gold,7);L('M-22 44 H22',painel,2.6)}
 L(o.tela?'M-70 161 H70':'M-46 163 Q0 175 46 163',gold,4)
 })
 if(!o.tela)L(d,ink,2.1);P('M-15 -3 Q0 11 15 -3 L18 4 Q0 21 -18 4Z',gold,ink,1.3);L('M-13 -3 Q0 7 13 -3',linen,3.6)
 for(let j of [-1,1])for(let k=0;k<4;k++)L('M'+(j*22-3+k*2)+' 171 v7',gold,1.3)
}
// Véu umeral: cobre os ombros e as mãos do subdiácono.
function umeral(K,o){
 const {path:P,line:L,at:A}=K,cor=db.cor[o.cor||0],col=cor.tecido,gold=cor.galão
 if(o.back){P('M-72 -4 H72 V88 H-72Z',col);L('M-72 81 H72',gold,3);E.cruz(K,0,38,2,gold);return}
 for(let j of [-1,1])A(0,0,()=>{P('M12 -14 H72 V88 H44 L22 116 L8 112 L16 60Z',col);L('M14 -2 L19 58 L11 110 M41 90 L24 112',gold,2.6)},0,j,1)
}
function chama(K,x,y,t){
 K.at(x,y,()=>{K.oval(0,-6,13,15,'#ffd97a40',null);K.path('M0 4 Q-7 -2 0 -17 Q7 -2 0 4Z','#ffb63d','#b86a1c',1);K.path('M0 2 Q-3 -2 0 -9 Q3 -2 0 2Z','#fff6c8',null)},Math.sin(t*7)*.09)
}
const livro=(K,cor)=>{K.path('M-25 -15 H25 V18 H-25Z',cor);K.path('M-22 -13 H22 V15 H-22Z',null,ouro,1.6);E.cruz(K,0,1,1.5,ouro)}
// Desenhos dos objetos. Servem para as mãos dos ministros e para a preparação do altar.
const objetos={
 tocha(K,o){K.path('M-3 -84 H3 L4 74 L-4 74Z','#b98a3c');K.oval(0,-32,6,4,ouro);K.oval(0,20,6,4,ouro);K.path('M-11 -92 H11 L7 -82 H-7Z',ouro);K.path('M-5 -118 H5 V-91 H-5Z',linen);chama(K,0,-120,o.time||0)},
 turibulo(K,o){
 let a=o.balanco??Math.sin((o.time||0)*3.1)*.42
 K.at(0,0,()=>{K.line('M-3 0 L-9 58 M3 0 L9 58 M0 0 V44',ink,2.6);K.line('M-3 0 L-9 58 M3 0 L9 58 M0 0 V44',ouro,1.2)
 K.path('M-12 60 Q-13 46 0 38 Q13 46 12 60Z',ouro);K.path('M-14 60 H14 Q13 78 5 82 L8 88 H-8 L-5 82 Q-13 78 -14 60Z','#c9923a');K.oval(-5,54,1.6,2.4,'#5b3510',null);K.oval(4,52,1.6,2.4,'#5b3510',null);K.oval(0,37,3,3,ouro)},a)},
 naveta(K){K.path('M-19 0 Q0 6 19 0 Q17 17 0 18 Q-17 17 -19 0Z',ouro);K.path('M-19 0 Q0 -10 19 0 Q0 6 -19 0Z','#f3d489');K.path('M-4 18 H4 L8 26 H-8Z',ouro)},
 missal(K){livro(K,'#8a2f33');K.path('M-20 18 H20 L26 26 H-26Z','#6d4326');for(let i=0;i<3;i++)K.line('M'+(-6+i*6)+' 18 l'+(i-1)*2+' 12',['#b43b42','#4d8157','#d8b04d'][i],2)},
 aberto(K){K.path('M0 -13 Q-14 -21 -30 -15 V14 Q-14 8 0 15 Q14 8 30 14 V-15 Q14 -21 0 -13Z',linen);K.line('M0 -13 V15',ink,1.6);for(let y=-9;y<8;y+=5)K.line('M-25 '+y+' Q-15 '+(y-3)+' -5 '+(y+1)+' M5 '+(y+1)+' Q15 '+(y-3)+' 25 '+y,y<-6?'#a93b3f':'#8b8378',1.3)},
 evangeliario(K){livro(K,'#a8792c');for(let x of [-19,19])for(let y of [-10,12])K.oval(x,y,2.4,2.4,'#a83239',ink,.8)},
 velado(K,o){let c=db.cor[o.cor||0];K.path('M-13 -21 H13 L24 24 Q0 31 -24 24Z',c.tecido);K.line('M-21 20 Q0 27 21 20',c.galão,2.6);E.cruz(K,0,4,1.7,c.galão);K.path('M-16 -27 H16 V-20 H-16Z',c.tecido);K.line('M-15 -22 H15',c.galão,1.6)},
 calice(K){K.path('M-13 -22 Q-13 2 0 3 Q13 2 13 -22Z',ouro);K.oval(0,-22,13,3.6,'#fff0b8');K.path('M-3 3 H3 L4 14 H-4Z',ouro);K.oval(0,8,6,4,'#c98d31');K.path('M-4 14 H4 L14 23 H-14Z',ouro)},
 patena(K){K.oval(0,0,21,6,ouro);K.oval(0,-1,14,3.4,'#fff0b8',null)},
 galheta(K){K.path('M-5 -13 H5 L10 6 Q11 17 0 17 Q-11 17 -10 6Z','#dff1f2d8');K.path('M-9 3 H9 Q11 15 0 15 Q-11 15 -9 3Z','#8d2740',null);K.path('M-4 -19 H4 V-13 H-4Z',ouro)},
 lavabo(K){K.path('M-20 4 H20 Q16 17 0 17 Q-16 17 -20 4Z',prata);K.path('M-6 -18 H7 L10 1 H-9Z','#dff1f2d8');K.line('M10 -14 Q19 -12 11 -3',ink,2.6);K.path('M14 6 H25 V28 H14Z',linen)},
 sineta(K){for(let [x,y] of [[-11,4],[11,4],[0,-2]]){K.path('M'+(x-7)+' '+(y+10)+' Q'+(x-6)+' '+(y-6)+' '+x+' '+(y-6)+' Q'+(x+6)+' '+(y-6)+' '+(x+7)+' '+(y+10)+'Z',ouro);K.oval(x,y+12,2,2,'#8b5a20')}K.line('M-13 -4 Q0 -20 13 -4',ink,5);K.line('M-13 -4 Q0 -20 13 -4','#8b5a20',2.6)},
 velas2(K,o){for(let x of [-13,13]){K.path('M'+(x-7)+' 26 H'+(x+7)+' L'+(x+2)+' 17 V4 H'+(x-2)+' V17Z',ouro);K.path('M'+(x-3.5)+' -18 h7 v22 h-7Z',linen);K.at(x,-19,()=>chama(K,0,0,o.time||0),0,.62)}},
 velas6(K,o){for(let i=0;i<6;i++){let x=-30+i*12,y=Math.abs(i-2.5)*2.4;K.path('M'+(x-4)+' 26 h8 l-3 -7 v-12 h-2 v12Z',ouro,ink,1.4);K.path('M'+(x-2.4)+' '+(y-19)+' h4.8 V7 h-4.8Z',linen,ink,1.4);K.at(x,y-20,()=>chama(K,0,0,o.time||0),0,.42)}},
 sacras(K){for(let [x,w,h] of [[-24,8,13],[24,8,13],[0,13,17]]){K.path('M'+(x-w)+' '+(16-2*h)+' h'+2*w+' v'+2*h+' h-'+2*w+'Z',ouro);K.path('M'+(x-w+3)+' '+(19-2*h)+' h'+(2*w-6)+' v'+(2*h-6)+' h-'+(2*w-6)+'Z',linen,null);for(let y=24-2*h;y<13;y+=4)K.line('M'+(x-w+5)+' '+y+' h'+(2*w-10),'#a2763f',1.1)}},
 umeral(K,o){let c=db.cor[o.cor||0];K.path('M-30 -14 Q0 -24 30 -14 L27 22 L17 22 L16 0 Q0 -6 -16 0 L-17 22 L-27 22Z',c.tecido);K.line('M-27 17 H-17 M17 17 H27',c.galão,2.6);E.cruz(K,0,-10,1.1,c.galão)},
 dalmatica(K,o){K.at(0,-26,()=>{E.dalmatica(K,o);for(let j of [-1,1])K.at(0,0,()=>K.path('M42 12 L72 48 L52 66 L38 46Z',db.cor[o.cor||0].tecido),0,j,1)},0,.31)},
 mitra(K){K.path('M-17 18 L-20 -4 L0 -26 L20 -4 L17 18Z',linen);K.line('M-17 14 H17 M0 -22 V14',ouro,3.4)},
 ostensorio(K){for(let i=0;i<16;i++)K.at(0,-8,()=>K.path('M-1.6 -9 L0 -'+(i%2?18:23)+' L1.6 -9Z',ouro,null),i*Math.PI/8);K.oval(0,-8,10,10,ouro);K.oval(0,-8,6,6,linen);K.path('M-3 2 H3 L4 16 L13 24 H-13 L-4 16Z',ouro)},
 umbela(K){K.path('M-29 0 Q-22 -26 0 -26 Q22 -26 29 0 Q14 -7 0 0 Q-14 -7 -29 0Z',linen);K.line('M0 -26 V0 M-28 -1 Q-14 -8 0 -1 Q14 -8 28 -1',ouro,2);K.line('M0 0 V28',ink,4);K.line('M0 0 V28',ouro,2)}
}
// Onde o objeto fica no corpo e onde as mãos o seguram: [x, y, frente], medidas na altura do peito.
const pegas={
 tocha:{em:[34,34,4],maos:[[18,64,4],[35,38,4]]},turibulo:{em:[30,52,14],maos:[[-8,58],[30,48]]},naveta:{em:[2,64,20],maos:[[-14,72],[17,72]]},
 missal:{em:[0,52,22],maos:[[-21,66],[21,66]]},aberto:{em:[0,56,26],maos:[[-25,68],[25,68]]},evangeliario:{em:[0,46,22],maos:[[-21,60],[21,60]]},velado:{em:[0,52,20],maos:[[-15,70],[14,34]]},
 patena:{em:[0,30,18],maos:[[-9,40],[11,40]]},galheta:{em:[16,56,20],maos:[[-7,66],[16,66]]},lavabo:{em:[2,60,22],maos:[[-16,72],[16,72]]},calice:{em:[0,46,20],maos:[[-5,62],[6,56]]},sineta:{em:[18,72,18],maos:[[-5,62],[18,60]]}
}
function miniatura(c,k,o={}){
 let g=c.getContext('2d'),K=E.kit(g),alto=k==='tocha'?130:k==='turibulo'?96:62
 g.clearRect(0,0,c.width,c.height)
 let v=Math.min(c.width/(k==='velas6'||k==='sacras'?78:66),c.height/alto)*.94
 K.at(c.width/2,c.height/2,()=>K.at(0,k==='tocha'?62:k==='turibulo'?-44:1,()=>objetos[k](K,{cor:1,modelo:0,balanco:0,...o})),0,v)
}
const visitantes=[{nome:'Padre Anselmo',curto:'Pe. Anselmo',oficio:'Diácono',p:E.gerar('pe-anselmo',{mulher:false,idade:61,porte:2,pele:1,rosto:2,cabelo:3,fios:5,barba:2,oculos:1,cabeca:0,acessorio:0,altura:1})},{nome:'Padre Bento',curto:'Pe. Bento',oficio:'Subdiácono',p:E.gerar('pe-bento',{mulher:false,idade:31,porte:0,pele:5,rosto:3,cabelo:2,fios:7,barba:0,oculos:0,cabeca:0,acessorio:0,altura:1})}]
Object.assign(E,{dalmatica,umeral,objetos,pegas,miniatura,visitantes})
})(Elenco)
