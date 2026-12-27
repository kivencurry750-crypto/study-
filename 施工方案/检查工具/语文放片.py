# python3 -B 语文放片.py 网页(从项目根算) 输出文件夹 [倍速6]：给语文页用（播放.js 那一套）。从头快放，小题先错再对，每句快说完时存图拼大图，记漏放、停住和报错；最后试手机横竖屏
import sys,json,time,os,urllib.parse; from chrome import Page
import 拼图
U,O=sys.argv[1:3]; R=float(sys.argv[3]) if len(sys.argv)>3 else 6; os.makedirs(O,exist_ok=True); url='http://localhost:18765/'+urllib.parse.quote(U)
p=Page(url+'?x=%d'%time.time(),1280,760); J=p.js; time.sleep(1); imgs=[]
J(f"window.LOG=[];rate={R};(()=>{{const o=speak;speak=function(n,...a){{LOG.push(+n);return o(n,...a)}}}})()"); J('start(seq[0],true)')
seq=json.loads(J('JSON.stringify(seq)')); qs=json.loads(J('JSON.stringify(questions)')); print(U,'章节',J('JSON.stringify(chapters)'),'小题',list(qs))
got=set(); last=None; since=time.time(); why=''
while time.time()-since<14:
    s=json.loads(J("JSON.stringify({m:mode,s:shot,c:clip,e:elapsed,d:D[clip]?.d||0,ph:phase,q:quiz?quiz.tries.length+(quiz.done?10:0):-1})"))
    if s['m']!='video': why='放完了'; break
    k=(s['s'],s['c'],round(s['e'],1),s['ph'],s['q'])
    if k!=last: last=k; since=time.time()
    if s['ph']=='failed': why='声音放不出来'; break
    key=(s['c'] if s['q']<0 else f"q{s['s']}_{s['q']}")
    if key not in got and s['e']>=s['d']-.6: got.add(key); n=f"{key:03d}" if isinstance(key,int) else key; p.shot(f'{O}/{n}.jpg',60); imgs.append(n)
    if 0<=s['q']<10 and s['ph']=='idle':
        a=qs[str(s['s'])][1]; J("(()=>{const b=[...document.querySelectorAll('.task .o button')],w=b.findIndex((x,i)=>i!==%d&&!x.classList.contains('wrong'));b[%s].click()})()"%(a,'w' if s['q']==0 else str(a))); time.sleep(.3); n=f"a{s['s']}_{s['q']}"; p.shot(f'{O}/{n}.jpg',60); imgs.append(n); since=time.time()
    if s['ph']=='practice': J("document.querySelector('.practice-next')?.click()"); time.sleep(.3)
    time.sleep(.05)
log=json.loads(J('JSON.stringify(LOG)')); time.sleep(.3); p.shot(O+'/end.jpg',60); imgs.append('end')
print(' ',why or f'停住了：{last}','漏放',[n for n in seq if n not in log],'分数字样',J("document.body.innerText.match(/\\d+ ?分(?!钟)/g)"),'报错',p.err); p.close()
拼图.go([f'{O}/{n}.jpg' for n in imgs],O+'/大图')
for t,w,h in (('竖',390,844),('横',844,390)):
    p=Page(url,w,h); time.sleep(.6); p.js(f'play({seq[len(seq)//2]})'); time.sleep(1.5); p.shot(f'{O}/手机{t}.jpg',60); print('  手机',t,'横向多出',p.js('document.documentElement.scrollWidth-innerWidth'),p.err); p.close()
