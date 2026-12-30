from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
import re
from urllib.request import urlopen
module=Path('elenco')
for file in ['Banco-de-Personagens.zip','Elenco-Codigo.zip']:
 old=Path(file)
 with ZipFile(old) as z:
  data={name:z.read(name) for name in z.namelist() if not name.startswith('elenco/')}
 with ZipFile(old,'w',ZIP_DEFLATED) as z:
  for name,b in data.items():z.writestr(name,b)
  for path in module.iterdir():
   if path.is_file():z.write(path)
 with ZipFile(old) as z:
  assert z.testzip() is None
  assert z.read('elenco/integrar.py')==Path('elenco/integrar.py').read_bytes()
  print(file,len(z.namelist()))
 assert len(urlopen("http://localhost:8080/"+file).read())==old.stat().st_size
with ZipFile("Terra-de-Fe-Elenco.zip","w",ZIP_DEFLATED) as z:
 html=Path('index.html').read_text(encoding='utf-8-sig')
 for f in ['index.html','miniaturas21.png','miniaturas26.png','quintal29.png','miniaturas26.txt','LICENSE-three.txt','LICENSE-lucide.txt']+re.findall(r'(?:src|href)=["\']?([\w./-]+\.(?:css|js))',html):
  z.write(f)
 for f in [*Path('.').glob('*30.webp'),*Path('esculturas').glob('*.js'),Path('quintal29.txt')]:
  if f.is_file() and f.as_posix() not in z.namelist():z.write(f)
 for f in module.iterdir():
  if f.is_file() and f.as_posix() not in z.namelist():z.write(f)
 print(z.namelist())

