# python3 -B 看帧.py 页面 输出前缀 [从 到]：不放声音，直接画出每一步（取快说完时），拼大图，并查文字有没有出框
import sys,json,time,urllib.parse; sys.path.insert(0,'/Users/yulan/协作/三下预习/施工方案/检查工具')
from chrome import Page; import 拼图
U,O=sys.argv[1:3]; a,b=map(int,sys.argv[3:5]) if len(sys.argv)>4 else (1,999)
p=Page('http://localhost:18765/'+urllib.parse.quote('施工方案/第二单元/英语/'+U)+'?x=%d'%time.time(),1120,630); J=p.js; time.sleep(.8)
J("range();enter('video')"); n=int(J('lesson.end')); fs=[]; last=''; bad=[]
for i in range(a,min(b,n)+1):
    k=J("(()=>{const n=%d,t=D[n].d-.05;clip=shot=n;elapsed=t;board.innerHTML='';paint(n,t,false);return board.innerHTML})()"%i)
    q=json.loads(J("(()=>{const B=document.querySelector('#vb>svg').getBoundingClientRect();return JSON.stringify([...document.querySelectorAll('#vb text')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.left<B.left-1||r.right>B.right+1||r.bottom>B.bottom+2||r.top<B.top-2)}).map(e=>e.textContent))})()"))
    if q: bad.append((i,q))
    if k==last: continue
    last=k; time.sleep(.12); f=f'{O}{i:03d}.jpg'; p.shot(f,62); fs.append(f)
print(U,n,'出框',bad,'报错',p.err); p.close(); 拼图.go(fs,O+'图')
