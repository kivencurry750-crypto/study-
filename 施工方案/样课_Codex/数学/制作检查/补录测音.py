from 测音 import measure,Path,json
r={}
for f in sorted(Path('../../../样课_配音/数学补录').glob('A*.mp3')):
 t=measure(f)
 r[f.stem]=t
 print(f.stem, {k:v for k,v in t.items() if k!='lip'})
assert len(r)==9
Path('补录实测.json').write_text(json.dumps(r,indent=1))
