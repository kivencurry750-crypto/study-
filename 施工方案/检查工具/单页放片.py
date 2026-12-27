# python3 -B 单页放片.py 网页(从项目根算) 输出文件夹 main|题号,题号 [倍速3]：给“单独一页”的课用。从头快放，遇到动手按钮就点，小题先错一次再答对；每句快说完时存图并拼成大图，记卡住和报错
import sys,json,time,os,urllib.parse; from chrome import Page
U,O,W=sys.argv[1:4]; R=float(sys.argv[4]) if len(sys.argv)>4 else 3; os.makedirs(O,exist_ok=True)
p=Page('http://localhost:18765/'+urllib.parse.quote(U)+'?x=%d'%time.time(),1280,760); J=p.js; time.sleep(1)
J(f"window.LOG=[];window.__fb=[];rate={R};(()=>{{const o=speak;speak=function(n,...a){{LOG.push(n);return o(n,...a)}};if(typeof playFeedback=='function'){{const f=playFeedback;playFeedback=function(n,k,...a){{__fb.push(n+k);return f(n,k,...a)}}}}}})()")
rep=[]; imgs=[]
for part in W.split(','):
    if part=='main': J('start(1,true)')
    else: J(f"work({part})"); time.sleep(.5); p.shot(f'{O}/w{part}.jpg',60); imgs.append(f'w{part}'); J("(typeof launch=='function'?1:0)"); 
    if part!='main':
        for _ in range(60):
            r=J("(()=>{const b=[...document.querySelectorAll('#act button')],k=b.find(b=>/看讲解|准备好了|写好了|开始读题/.test(b.textContent)&&!b.disabled);if(k){k.click();return 1}if(!window['__c%s']){window['__c%s']=1;b.find(b=>/读题|听题/.test(b.textContent))?.click()}return '没找到按钮:'+$('#act').innerText})()"%(part,part))
            if r==1: break
            time.sleep(.4)
        if r!=1: rep.append([part,r]); continue
    time.sleep(.3); seq=json.loads(J('JSON.stringify(seq)')); got=set(); last=None; since=time.time(); why='';holds=0;fbs=set()
    while time.time()-since<14:
        s=json.loads(J("JSON.stringify({m:mode,s:shot,e:elapsed,d:D[shot]?.d||0,ph:phase,w:!!waiting,fb:feedback,q:!!quiz&&!!document.querySelector('.quizrow')})"))
        if s['m']!='video': why='放完了'; break
        k=(s['s'],round(s['e'],1),s['ph'],s['w'],s['fb'])
        if k!=last: last=k; since=time.time()
        if s['ph']=='failed': why='声音放不出来'; break
        if s['s'] not in got and s['e']>=s['d']-.5: got.add(s['s']); p.shot(f"{O}/{s['s']:02d}.jpg",60); imgs.append(f"{s['s']:02d}")
        if s['fb'] and (s['s'],s['fb']) not in fbs: fbs.add((s['s'],s['fb'])); time.sleep(.2); n=f"q{s['s']}_{s['fb']}"; p.shot(f'{O}/{n}.jpg',60); imgs.append(n)
        if s['w']: holds+=1; J("$('#hold button').click()"); time.sleep(.15)
        elif s['q'] and s['ph']=='idle':
            J("(()=>{const key=lesson.q[shot][1],b=[...document.querySelectorAll('.quizrow button')],o=b.filter(x=>x.value&&!x.disabled);if(!o.length)return;const t=o.find(x=>x.value!==key)||o[0];t.click();b.at(-1).click()})()"); time.sleep(.2); since=time.time()
        time.sleep(.06)
    rep.append([part,why or f'停住了：{last}','漏放',[n for n in seq if n not in json.loads(J('JSON.stringify(LOG)'))],'动手按钮',holds])
time.sleep(.3); p.shot(O+'/end.jpg',60); imgs.append('end'); fb=J('JSON.stringify(__fb)'); print(U,rep,'反馈',fb,'报错',p.err); p.close()
import 拼图; 拼图.go([f'{O}/{n}.jpg' for n in imgs],O+'/大图')
