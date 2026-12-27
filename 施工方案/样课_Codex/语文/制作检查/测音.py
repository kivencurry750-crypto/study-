from pathlib import Path
import subprocess,struct,array,math,json,sys,statistics
folder=Path('../../../样课_配音/荷花录音')
def read(f):
 b=subprocess.check_output(['./解码',str(f)])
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
 m={}
 for i in range(1,58):
  f=folder/('H%02d.mp3'%i)
  if not f.exists():print('缺',i);continue
  a=m[f.stem]=measure(f)
  print(i,a['d'],a['head'],a['tail'],' '.join('%.2f-%.2f'%tuple(g) for g in a['gaps'] if g[1]-g[0]>.17))
 print(sum(x['d'] for x in m.values()))
 Path('实测.json').write_text(json.dumps(m,indent=1))
