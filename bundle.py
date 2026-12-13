from pathlib import Path
import base64,json,mimetypes,shutil
public=Path('public')
out=Path('dist')
(out/'server').mkdir(parents=True,exist_ok=True)
for folder in ['.openai','drizzle']:
 if folder==".openai" and not Path(folder).is_dir(): continue
 shutil.copytree(folder,out/folder,dirs_exist_ok=True)
assets={}
for f in sorted(public.rglob('*')):
 if f.is_file():
  data=f.read_bytes()
  assets['/'+str(f.relative_to(public))]=[mimetypes.guess_type(f.name)[0],base64.b64encode(data).decode(),len(data)]
(out/'server/index.js').write_text('const assets='+json.dumps(assets)+';\n'+Path('worker.js').read_text())
