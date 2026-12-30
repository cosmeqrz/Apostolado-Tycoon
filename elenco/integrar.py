from pathlib import Path
def edit(f,a,b):
 p=Path(f)
 s=p.read_text(encoding="utf-8-sig")
 if b in s:return
 assert a in s,(f,a)
 p.write_text(s.replace(a,b,1),encoding='utf-8')
tag='<script src=oficios18.js></script>' if 'src=oficios18.js' in Path('index.html').read_text(encoding='utf-8-sig') else '<script src=celebrar.js></script>'
edit('index.html',tag,'<link rel=stylesheet href=elenco/elenco.css>'+''.join('<script src=elenco/'+n+'.js></script>' for n in 'catalogo desenho paramentos corpo jogo atelier'.split())+tag)
edit('celebrar.js','initChapter();init14();','Elenco.instalar();initChapter();init14();')
edit('menu15.js',"const avatar15=(n,cls='')=>'<span class=\"ava15 '+cls+'\" style=\"background:'+tint15(n)+'\">'+initials15(n)+'</span>'","const avatar15=ElencoAvatar\nfunction ElencoAvatar(n,cls=''){return Elenco.avatar(n,cls)}")
edit('menu15.js',"""<span class=face15>'+icon('user')+'</span><div><b>Padre Antônio""","""'+Elenco.retrato(Elenco.estado().padre,'big')+'<div><b>Padre Antônio""")
edit('menu15.js',"html+=row('users','Famílias',","html+=row('shirt','Guarda-roupa','Aparência e casulas',()=>Elenco.armario())\n html+=row('users','Famílias',")
edit('menu15.js',"""<span class=boy15>'+icon(p.server?on?'check':'user':'lock')+'</span>""","""'+Elenco.retrato(Elenco.fiel(i))+'""")
edit('dev10.js',"['livre','Modo livre']", "['livre','Modo livre'],['padre','Personalizar padre'],['casulas','Casulas'],['elenco','Gerar personagens']")
if 'elenco:()=>Elenco.elenco()' not in Path('dev10.js').read_text(encoding='utf-8-sig'):edit('dev10.js','const jump={imagens:',"const jump={padre:()=>Elenco.armario(),casulas:()=>Elenco.armario(s.form,null,'casula'),elenco:()=>Elenco.elenco(),imagens:")

edit('celebrar.js','host.position.set(0,father.g.position.y+h,Z+d)','host.scale.setScalar(.51);host.position.set(-.055*(offer-back),father.g.position.y+h,Z+d)')
