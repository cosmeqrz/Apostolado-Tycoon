let cinema=false,showYard=false,filmToken=0
const chapter=()=>!s.ch.finished,ready=()=>s.ch.rep===3,required=()=>!!special()&&!today('missa'),yard=()=>showYard,priest='Pe. Antônio',mean=()=>Math.round(s.ch.people.reduce((v,a)=>v+a.spirit,0)/100),gainSpirit=(p,n)=>p.spirit=clamp(p.spirit+n,0,100)
function initChapter(){
 if(!s.ch){
 let first='Bento Helena Joaquim Ana Mateus Gabriel Maria Laura André Tomás Cecília Paulo Rosa Luís Teresa Francisco João Beatriz Carlos Marina Inês Tiago Clara Vicente Pedro'.split(' '),last='Almeida Moreira Ribeiro Costa Figueiredo Martins Vieira Rocha Almeida Lopes Barreto Campos Cardoso Nogueira Ramos Batista Mendes Pereira Xavier Castro'.split(' ')
 let people=Array.from({length:100},(_,i)=>({name:first[i%25]+' '+last[(i*7+Math.floor(i/25)*2)%20],spirit:8+(i*13)%19,server:i===5||i===16,visits:0}))
 s.ch={people,xp:0,points:0,energy:100,rep:0,crew:[],intro:false,finished:false};save()
 }
 prepare7();showYard=!s.own||required()&&!ready()
 if(showYard){room=false;s.view=null}
}
function backyard(){
 floorTexture(false);privateArea();start()
 fence(-9,-8,-9,9);fence(-9,9,9,9);fence(9,9,9,-8);fence(-9,-8,9,-8)
 bake();start();for(let x=-16;x<18;x+=3){tree(x,-11-random()*3,1.1+random()*.55);tree(x,13+random()*4,1.17)}
 for(let z=-8;z<=9;z+=4){tree(-12,z,1.2);tree(12,z,1.1);hedge(-8,z,.9);hedge(8,z,.85)}
 tree(-6,-4,1.35);tree(-7,6,1.1);tree(6,5,1.1)
 bake().userData.foliage=true;start();for(let x=-8;x<8;x+=.5){hedge(x,-7,.71);for(let j of [-1,1])O(x,.51,-6.65+j*.25,.22,.27,.21,pick([0xd7837b,0xffedbc,0xe7a454]))}
 quintal18()
 bake()
 start();furniture('altar');bake(0,-4.08).position.y=.21
 start();B(0,1.93,0,7,3.86,7,0xf3cf97,true);roof(7,7,3.86,2,0xb65b36)
 for(let j of [-1,1]){arch(-3.57,1.25,j*2,1.08,1.42,0x608298,3);arch(j*1.84,1.25,3.55,1.16,1.38,0x567785)}
 B(-3.58,1.25,0,.18,2.5,1.31,walnut,true);B(-3.85,.13,0,.75,.26,1.92,trim,true);bake(8.57,-3.9)
 for(let z of [1.45,3.35,5.25])for(let x of [-2.18,2.18]){start();bench(2.8);bake(x,z)}
 if(required()){
 let id=0,ids=ids26()
 for(let z of [1.45,3.35,5.25])for(let x of [-2.18,2.18])for(let offset of [-.6,.6]){
 if(id>=Math.min(ids.length,turnout()-2))continue
 let p=figure(0,ids[id++]);p.g.userData.waiting=true;p.g.position.set(x+offset,0,z);p.g.rotation.y=Math.PI;p.pose(0,.66,.14,true)
 }}
 for(let x of [-2.1,2.1]){start();lata18();bake(x,-3.61).position.y=.22}
}
function stagePlace(y,inRoom=false){
 showYard=y;room=!y&&inRoom;dest=[];goal=null;panel.hidden=true;tool=false;D.close();[ac,az]=y?[0,6.65]:room?spawn12():door();home();rebuild();hud();save()
}
function opening(){
 D.classList.add('opening');panX=-4.5;panZ=-2;dirty=true
 modal('Um altar no quintal','<small>Capítulo I · Vale do Cedro</small><p>Na sexta-feira, o padre Antônio entregou as chaves da capela. Perseguido por pregar a verdade de Jesus Cristo e se opor aos valores do mundo moderno, perdeu também a casa onde vivia.</p><p>Seus pais lhe deram abrigo. As <b>100 famílias</b> do apostolado ficaram sem um lugar para celebrar a Missa.</p><div class=story>“Meu filho, o altar está no quintal. Vou abrir o portão. Mesmo que venham poucos, hoje é domingo.”</div><p>Seis fiéis se sentaram nos bancos. Outros dois vieram acolitar. Atenda as confissões, escolha os acólitos e vista os paramentos para a primeira Missa.</p>'+card('Reúna as 100 famílias','Você começa com 1.200 D. Durante a semana, visite as famílias e responda aos recados para arrecadar fundos. Até restaurar a capela, celebre aos domingos no quintal.')+btn('Preparar o domingo '+icon('arrow-right'),()=>{s.ch.intro=true;home();save();D.classList.remove('opening');services()},'gold')+btn('Resumir este domingo',()=>{s.ch.intro=true;home();save();D.classList.remove('opening');results(0,true,turnout(),true)},''))
}
D.addEventListener('cancel',e=>{if(!s.ch.intro||D.classList.contains('ritual'))e.preventDefault()})
D.addEventListener('close',()=>{if(!D.open){D.classList.remove('opening','ritual','wide');if(!s.ch.intro)opening()}})
function chapterDoor(){
 if(yard())return services()
 if(!s.own)return proposal()
 if(room)return stagePlace(false)
 walk(...door(),()=>stagePlace(false,true))
}
function stats6(){let c=s.ch;modal('O apostolado',card(priest,c.xp+' XP • '+c.energy+'/'+energy14()+' de energia. Dormir recupera a energia.')+card('100 famílias • '+mean()+'% de disposição',c.points+' pontos dos fiéis. Distribua seus pontos no menu Progresso.')+card(cash(s.funds),'As esmolas da Missa e das visitas sustentam o apostolado.')+btn('Ver as famílias',()=>families())+btn('Recursos de teste',settings,''))}
