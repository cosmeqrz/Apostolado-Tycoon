// Mudar a igreja só acontece pela opção de reformar. Trocar o altar nunca troca a construção.
let reformaOk27=false
function reforma27(tab='roof'){
 sheet15('v15-small','Reformar a igreja','<p class=lead15>A casinha dá lugar à capela nova. Você escolhe o tamanho, o telhado e as torres, e depois o lugar no terreno.</p>'+card('Nada muda agora','A casinha só é trocada quando você confirmar a obra no fim. Saindo antes, tudo fica como está.')+
 btn(icon('wand-sparkles')+'Gerar uma igreja pronta',()=>gerador33(),'gold')+btn(icon('hammer')+'Montar eu mesmo',()=>{D.close();reformaOk27=true;try{open11(tab)}finally{reformaOk27=false}},'')+btn('Ficar com a casinha',()=>D.close(),''))
}
function altarBloqueado27(){
 sound15('bad')
 sheet15('v15-small','Precisa reformar a igreja',card(icon('lock')+'Este altar não cabe na casinha','O altar com retábulo, castiçais e sacrário grande é da capela nova. Primeiro reforme a igreja e depois escolha o altar.')+
 btn(icon('church')+'Reformar a igreja',()=>reforma27('roof'),'gold')+btn(icon('image')+'Trocar as pinturas do altar portátil',()=>{D.close();Galeria26.abre()},'')+btn('Agora não',()=>D.close(),''))
}
// Só no modo desenvolvedor: desfaz a troca da casinha pela capela. O projeto da capela fica guardado.
function voltaCasinha27(){
 sheet15('v15-small','Voltar para a casinha?',card('A capela volta a ser a casinha','O projeto da capela fica guardado. Para usá-lo de novo, escolha Reformar a igreja.')+btn(icon('house')+'Voltar para a casinha',()=>{
 D.close();story14().house=true;room=false;[ac,az]=door();dest=[];goal=null;home();rebuild();[ac,az]=door();save();hud();note('A casinha voltou.')},'gold')+btn('Cancelar',()=>settings(),''))
}
