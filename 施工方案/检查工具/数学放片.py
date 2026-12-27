# -*- coding: utf-8 -*-
# python3 -B 数学放片.py 网页(从项目根算) 输出文件夹 [倍速6] [连看：只放“从本题连看”才有的小题]：给数学页用（图形播放.js 那一套）。
# 从头快放主课，再逐题放课本题讲解；小题先错再对，遇到“我做好了”自动点；每句快说完存图拼大图；记没放到的句子、停住和报错；最后试手机横竖屏
import sys,json,time,os,urllib.parse; from chrome import Page
import 拼图
U,O=sys.argv[1:3]; R=float(sys.argv[3]) if len(sys.argv)>3 else 6; os.makedirs(O,exist_ok=True); url='http://localhost:18765/'+urllib.parse.quote(U)
p=Page(url+'?x=%d'%time.time(),1280,760); J=p.js; time.sleep(1.2); imgs=[]; got=set(); out=[]
J("(()=>{const q=HTMLMediaElement.prototype,f=q.play;q.play=function(){this.defaultPlaybackRate=this.playbackRate=%g;return f.call(this)};window.LOG=[];const o=speak;speak=function(n,...a){LOG.push(+n);return o(n,...a)}})()"%R)
info=json.loads(J("JSON.stringify({end:lesson.end||0,q:lesson.q,ex:lesson.ex.map(e=>[e[0],e[1],e[2]]),n:Object.keys(D).map(Number).filter(n=>n>0&&D[n])})")); print(U,'主课',info['end'],'句；课本题',len(info['ex']),'；一共',len(info['n']),'句')
def snap(n):
    if n in got: return
    got.add(n); p.shot(f'{O}/{n}.jpg',60); imgs.append(n)
def run(name):
    last=None; since=time.time(); tried={}
    while time.time()-since<14:
        s=json.loads(J("JSON.stringify({m:mode,s:shot,e:elapsed,d:D[shot]?.d||0,ph:phase,q:quiz?1:0,done:quiz?!!quiz.done:false,w:!!waiting,c:LOG[LOG.length-1]})"))
        if s['m']!='video': return '放完'
        k=json.dumps({**s,'e':round(s['e'],1)})
        if k!=last: last=k; since=time.time()
        if s['ph']=='failed': return f"声音放不出来 {s['s']}"
        d=J(f"D[{s['c']}]?.d||0")
        if s['ph']=='voice' and s['e']>=d-.7: snap(f"{s['c']:03d}")
        if s['w']: snap(f"{s['s']:03d}_停"); J('resumeHold()')
        elif s['q'] and not s['done'] and s['ph']=='idle' and J("!!document.querySelector('.quizrow button:not([disabled])')"):
            t=tried.get(s['s'],0); tried[s['s']]=t+1; snap(f"{s['s']:03d}_题{t}")
            key=json.dumps(info['q'][str(s['s'])][1],ensure_ascii=False)
            J("(()=>{const b=[...document.querySelectorAll('.quizrow button')],o=b.slice(0,-1).filter(x=>!x.disabled),w=o.find(x=>x.value!==%s),r=o.find(x=>x.value===%s);((%d===0&&w)||r||o[0]).click();b[b.length-1].click()})()"%(key,key,t))
        time.sleep(.04)
    return f'停住了：{last}'
if info['end'] and '连看' not in sys.argv: J('start(1,true)'); out.append(('主课',run('主课')))
for i in range(len(info['ex']) if '连看' not in sys.argv else 0):
    J(f'work({i})'); time.sleep(.25); snap(f'题卡{i+1:02d}'); J("document.querySelector('#act .pri').click()"); time.sleep(.2); out.append((f'第{i+1}题',run(i)))
for i in map(int,json.loads(J('JSON.stringify(Object.keys(lesson.extra||{}))'))):   # “从本题连看”才有的小题
    J(f'series=true;work({i})'); time.sleep(.25); J("document.querySelector('#act .pri').click()"); time.sleep(.2); out.append((f'连看第{i+1}题',run(i))); J('series=false')
log=set(json.loads(J('JSON.stringify(LOG)')))
print('  没放完：',[o for o in out if o[1]!='放完'],'没念到的句子',[n for n in info['n'] if n not in log],'分数字样',J("document.body.innerText.match(/\\d+ ?分(?![钟之])/g)"),'报错',p.err); p.close()
拼图.go([f'{O}/{n}.jpg' for n in imgs],O+'/大图')
for t,w,h in (('竖',390,844),('横',844,390)):
    p=Page(url,w,h); time.sleep(.8); p.js('lesson.end?start(Math.ceil(lesson.end/2)):work(0)'); time.sleep(1.8); p.shot(f'{O}/手机{t}.jpg',60); print('  手机',t,'横向多出',p.js('document.documentElement.scrollWidth-innerWidth'),p.err); p.close()
