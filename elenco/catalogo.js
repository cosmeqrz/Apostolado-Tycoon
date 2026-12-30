// Catálogo serializável. Os índices são persistentes. Adicionar novas opções no fim.
window.Elenco=(()=>{
const db={
 versao:1,
 rosto:['Oval','Anguloso','Largo','Alongado','Maçãs altas','Queixo forte'],
 pele:['#f8d8bd','#edbb95','#deb08b','#ce906b','#b97752','#9b6046','#754934','#57382d'],
 cabelo:['Repartido','Ondulado','Curto','Entradas','Calvo','Cacheado','Lateral','Grisalho nas têmporas','Coque','Chanel','Comprido','Trança','Ondas longas','Rabo de cavalo'],
 fios:['#302b2c','#48312b','#694531','#985736','#bf915a','#88817a','#d9d5c6','#191e28'],
 barba:['Rosto liso','Bigode','Barba rente','Barba cheia','Cavanhaque','Bigode fino'],
 olhos:['#463125','#416050','#436582','#292835','#916336'],
 oculos:['Sem óculos','Redondos','Retangulares','Meia armação'],
 porte:['Esguio','Médio','Robusto','Ombros largos'],
 traje:['Camisa social','Polo','Paletó','Cardigã','Colete','Camisa xadrez','Blusa com gola','Vestido','Jaqueta','Blazer','Camisa listrada','Vestido floral'],
 tecido:['#41667b','#944d45','#5a6e64','#c4945a','#635780','#e4dac6','#437e80','#833e54','#47526b','#939eaf','#c98572','#937457','#b6c9c3','#ae8050','#70865c','#726456'],
 base:['#414459','#3d565c','#78594c','#45424a','#3b506d','#6d4c60','#9e8060','#696452'],
 acessorio:['Nenhum','Missal','Terço','Bolsa','Bengala','Pasta','Flores','Guarda-chuva','Carta','Cesto','Celular'],
 gola:['Simples','Gravata','Lenço','Cruz','Colar'],
 sapato:['#30292b','#644338','#824c36','#384052','#452f32'],
 rendas:['Flor de lis','Ramos','Cruzes','Losangos'],
 cabeca:['Livre','Véu branco','Véu preto','Chapéu de palha','Boina'],
 cor:[
 {id:'branco',nome:'Branco',tecido:'#f4ecda',galão:'#a57b37',uso:'Natal, Páscoa e festas de Nossa Senhora'},
 {id:'verde',nome:'Verde',tecido:'#276454',galão:'#ddbc75',uso:'Domingos depois da Epifania e de Pentecostes'},
 {id:'vermelho',nome:'Vermelho',tecido:'#a53239',galão:'#f2ca77',uso:'Pentecostes e mártires'},
 {id:'roxo',nome:'Roxo',tecido:'#644478',galão:'#e6c380',uso:'Advento, Septuagésima e Quaresma'},
 {id:'rosa',nome:'Rosa',tecido:'#c57c86',galão:'#ffe3af',uso:'Domingos Gaudete e Laetare'},
 {id:'preto',nome:'Preto',tecido:'#2b2c36',galão:'#d2cfc1',uso:'Missas de defuntos'}],
 casula:[
 ['Romana de linho','Galão simples e cruz de linha',1,0,'romana',0],
 ['Gótica de sarja','Faixa em Y com borda dupla',1,0,'gotica',0],
 ['Romana de seda','Coluna com losangos bordados',2,145,'romana',1],
 ['Gótica de damasco','Ramos e folhas de seda',3,260,'gotica',2],
 ['São José','Lírios em brocado e franjas',4,420,'romana',2],
 ['Estrela da manhã','Estrelas e orla de fio de prata',5,650,'gotica',3],
 ['Cristo Rei','Monograma IHS e fio de ouro',6,900,'romana',4],
 ['Glória','Brocado de ouro, medalhão e pedraria',8,1450,'gotica',5],
 ['Pax','Cruz romana, canutilho e raios dourados',10,2100,'romana',5]
 ].map(([nome,descricao,nivel,preco,corte,grau],id)=>({id,nome,descricao,nivel,preco,corte,grau})),
 pecas:['Amito','Alva','Cíngulo','Manípulo','Estola','Casula'],
 formas:['Rezada','Cantada','Solene']
}
function hash(s){let h=2166136261;for(let c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
function gerar(seed,op={}){
 let v=hash(seed)||71
 const rand=n=>{v^=v<<13;v^=v>>>17;v^=v<<5;return (v>>>0)%n},pick=a=>a[rand(a.length)]
 let mulher=op.mulher??!!rand(2),idade=op.idade??(18+rand(62)),idoso=idade>=60
 return {seed,mulher,idade,rosto:rand(6),pele:rand(8),cabelo:mulher?8+rand(6):pick(idoso?[0,2,3,4,7]:[0,1,2,3,5,6]),fios:idoso?pick([5,6,5,1]):rand(5),barba:mulher?0:pick([0,0,0,0,1,2,3,4,5]),olhos:rand(5),oculos:rand(idoso?4:10)%4*(idoso||rand(3)===0?1:0),porte:rand(4),traje:pick(mulher?[3,6,7,8,9,10,11]:[0,1,2,3,4,5,8,10]),tecido:rand(16),base:rand(8),sapato:rand(5),cabeca:mulher?pick([0,0,1,2,3,0]):pick([0,0,0,3,4]),acessorio:pick(idoso?[4,1,2,4,7,0]:mulher?[0,1,2,3,3,6,7,8,9,10]:[0,1,2,5,7,8,10]),gola:pick(mulher?[0,2,3,4]:[0,0,1,3]),altura:.92+rand(13)*.01,...op}
}
const padre=()=>gerar('antonio',{idade:43,mulher:false,porte:1,pele:2,rosto:1,cabelo:0,fios:1,olhos:0,barba:0,oculos:0,cabeca:0,acessorio:0,gola:0,altura:1})
function pascoa(y){
 let a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114
 return Date.UTC(y,Math.floor(n/31)-1,n%31+1)
}
// Sugestão para as datas do jogo, editável pelo jogador.
function corDoDia(data){
 const y=data.getFullYear(),m=data.getMonth(),d=data.getDate(),k=(m+1)*100+d,t=Date.UTC(y,m,d),p=(t-pascoa(y))/864e5,natal=Date.UTC(y,11,25),a=(natal-t)/864e5-((new Date(natal).getUTCDay()+6)%7+1)
 if(k===1102||p===-2)return 5
 if([629,1213,1226,1228].includes(k)||p>=49&&p<=55)return 2
 if([101,106,202,319,325,624,815,1012,1101,1208,1225,1227].includes(k)||k>=1225||k<=113||p===-3||p>=0&&p<=48||p===56||p===60)return 0
 if(p===-21||a===7)return 4
 if(p>=-63&&p<0||a>=0&&a<=21||k===1224)return 3
 return 1
}
return {db,gerar,padre,hash,corDoDia}
})()
