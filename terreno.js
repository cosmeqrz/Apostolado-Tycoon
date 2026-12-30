function custom11(t,a){
 if(Paisagem28.modelo(t,a)||arte18.objeto(t,a))return true
 let l=a.lv||0,i=a.style||0,wood=woods[i],tile=tiles11[i],color=colors11[i]
 switch(t){
 case 'sala':hall12(l,i);return true
 case 'casa':rectory12(l,i);return true
 case 'retiro':retreat12(l,i);return true
 case 'oficina':atelie25(l,i);return true
 case 'lojinha':lojinha25(l,i);return true
 case 'estacionamento':parking12(l,i);return true
 case 'pergola':pergola12(l,i);return true
 case 'via':
 B(0,.028,0,2,.056,4,0xcdb288)
 for(let j of [-1,1])for(let k=-4;k<4;k++)B(j*.914,.067,k*.5+.25,.154,.131,.491,trim,true)
 for(let i=0;i<63;i++)O(random()*1.54-.77,.056,random()*3.86-1.93,.113,.028,.082,i%2?0xdac598:0xb99674)
 return true

 case 'quadro':frame14(a);return true
 case 'santo':col11(0,0,0,1.063,.568,ivory11);statue11(0,1.093,0,1.417,2);return true
 case 'banco2':case 'banco3':
 for(let j of [-1,1]){
 B(j*1.201,.541,0,.133,1.088,.74,ebony11,true)
 B(j*1.201,.107,0,.194,.21,.791,timber,true)
 O(j*1.201,1.107,.194,.159,.237,.214,gold)
 }
 B(0,.494,0,2.568,.144,.64,timber,true)
 B(0,.604,0,2.291,.089,.551,t==='banco2'?0x634439:0x8b3940,true)
 for(let j=-7;j<=7;j++)B(j*.151,.938,.317,.105,.662,.092,t==='banco2'?timber:walnut,true)
 B(0,1.267,.312,2.578,.113,.149,walnut,true)
 if(t==='banco3')for(let j of [-1,1])cross(j*1.159,1.457,.299,.243,gold)
 return true
 case 'velario':
 turn11(0,.007,0,.514,1.22,0xb28141,foot11)
 for(let j of [-1,0,1]){beam(0,1.138,0,j*.289,1.22,0,.048,gold);wax11(j*.289,1.22,0,j?.833:1.095)}
 return true
 case 'rosas':case 'flor':bouquet11(0,0,0,1.421,t==='rosas'?0xbe433e:ivory11);return true
 case 'luminaria':turn11(0,0,0,.41,1.395,slate,foot11);O(0,1.66,0,.423,.553,.42,0xffe3ac);flame15(0,1.66,0,3);turn11(0,1.91,0,.558,.22,slate,dome11);return true
 case 'passadeira':B(0,.024,0,1.45,.042,4,0x344965);for(let i of [-1,1])B(i*.646,.049,0,.052,.014,4,leaf11);return true
 }
 return false
}
