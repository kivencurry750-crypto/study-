# python3 -B 看中途.py 页面 输出前缀 录音编号:时刻1,时刻2…（占整句的几成） …：看一句念到一半时标在哪里
import sys,json,time,urllib.parse; sys.path.insert(0,'/Users/yulan/协作/三下预习/施工方案/检查工具')
from chrome import Page; import 拼图
U,O=sys.argv[1:3]; p=Page('http://localhost:18765/'+urllib.parse.quote('施工方案/第二单元/英语/'+U)+'?x=%d'%time.time(),900,510); J=p.js; time.sleep(.8); J("range();enter('video')"); fs=[]
for a in sys.argv[3:]:
    id,q=a.split(':')
    for v in q.split(','):
        J("(()=>{const n=D.findIndex(x=>x&&x.id==='%s'),t=D[n].d*%s;clip=shot=n;elapsed=t;board.innerHTML='';paint(n,t,false)})()"%(id,v)); time.sleep(.12); f=f'{O}{id}_{v}.jpg'; p.shot(f,62); fs.append(f)
print(U,p.err); p.close(); 拼图.go(fs,O+'图')
