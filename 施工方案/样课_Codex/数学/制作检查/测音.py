from pathlib import Path
import subprocess,struct,array,math,json,sys,statistics
folder=Path('../../../数学下一课/录音')
def read(f):
 b=subprocess.check_output(['./读素材',str(f)])
 hz,n=struct.unpack('II',b[:8])
 a=array.array('f',b[8:])
 assert len(a)==n>hz
 return hz,a
def db(x):return 10*math.log10(x+1e-14)
def measure(f):
 hz,a=read(f); k=hz//100
 e=[sum(v*v for v in a[i:i+k])/k for i in range(0,len(a),k)]
 p=max(map(abs,a))
 live=[j for j,m in enumerate(e) if db(m)>-46]
 start=live[0]; end=live[-1]+1
 gaps=[[(i+1)/100,j/100] for i,j in zip(live,live[1:]) if j-i>10]
 r=round(db(statistics.mean(x for x in e if db(x)>-46)),1)
 return dict(d=round(len(a)/hz,3),r=r,pk=round(db(p*p),2),head=start*10,tail=round(len(a)/hz*1000)-end*10,gaps=gaps,lip=''.join(str(min(4,max(0,int((db(max(e[i:i+8]))+50)/9)))) for i in range(0,len(e),8)))
if __name__=='__main__':
 files=sorted(folder.glob('A*.mp3'))
 assert [x.stem for x in files]==['A%02d'%i for i in range(1,64)]
 m={}
 for f in files+sorted(Path('../../../../数学新录').glob('s*.mp3'))[:5]:
  t=measure(f)
  print(f.stem,t['d'],t['r'],t['pk'],t['head'],t['tail'],' '.join('%g-%g'%tuple(g) for g in t['gaps']))
  if f.stem.startswith('A'):m[f.stem]=t
 Path('实测.json').write_text(json.dumps(m,indent=1))
