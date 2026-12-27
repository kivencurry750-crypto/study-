# python3 -B 荷花放片.py 输出文件夹 [从第几句 到第几句]：在后台静音从头放，记停顿和报错，每句快说完时存一张图。小题自动先答错一次再答对
import sys,json,time,os; from chrome import Page
O=sys.argv[1]; os.makedirs(O,exist_ok=True); p=Page('http://localhost:18765/施工方案/样课_Codex/语文/语文荷花_Codex.html')
a,b=(int(sys.argv[2]),int(sys.argv[3])) if len(sys.argv)>3 else (0,999)
seq=json.loads(p.js('JSON.stringify(seq)'))[a:b]; stop=time.time()+60*22
p.js(f"window.LOG=[];(()=>{{const o=speak;speak=function(n,e,d,f){{LOG.push([n,performance.now()]);return o(n,e,d,f)}}}})();start({seq[0]},true)")
stall=[]; got=set(); log=[]; last=None; since=time.time(); why=''
while time.time()<stop:
    st=json.loads(p.js("JSON.stringify({m:mode,s:shot,c:clip,e:elapsed,d:D[clip]?.d||0,ph:phase,tip:$('#vtip').hidden?'':$('#vtip').textContent,q:!!quiz,done:quiz?.done,tr:quiz?.tries.length})"))
    if st['m']!='video': why='放完了'; break
    key=(st['c'],round(st['e'],1),st['ph'])
    if key!=last:
        if time.time()-since>2.5 and last and last[0]==st['c'] and not st['q']: stall.append([st['c'],round(last[1],1),round(time.time()-since,1),time.strftime('%H:%M:%S')])
        last=key; since=time.time()
    elif time.time()-since>45: why=f"第 {st['s']} 句停住 45 秒：{st}"+p.js("JSON.stringify([aud.readyState,aud.networkState,aud.paused,aud.ended,aud.currentTime,aud.duration,aud.error?.message,aud.buffered.length?aud.buffered.end(0):0,document.hidden,aud.src.slice(-12)])"); break
    if st['ph']=='failed': why=f"第 {st['c']} 句声音放不出来"; break
    if st['c'] not in got and st['e']>=st['d']-.35: got.add(st['c']); p.shot(f"{O}/{len(got):02d}_H{st['c']:02d}.jpg",70); log.append(st['c'])
    if st['q'] and not st['done'] and st['e']>=st['d']-.1:
        i=st['tr'] or 0; p.js(f"document.querySelectorAll('.v-q .o button')[{0 if i==0 else 1}].click()"); time.sleep(.4); since=time.time()
    if st['s'] not in seq: why='放到指定的地方了'; break
    time.sleep(.12)
if why=='放完了': time.sleep(.6); p.shot(O+'/结尾页.jpg',70)
L=json.loads(p.js('JSON.stringify(LOG)')); D=json.loads(p.js('JSON.stringify(D.map(x=>x?.d))')); G=json.loads(p.js('JSON.stringify(D.map((x,n)=>gap(n)))'))
long_=[(n,round((L[i+1][1]-t)/1000-D[n],1)) for i,(n,t) in enumerate(L[:-1]) if (L[i+1][1]-t)/1000-D[n]>G[n]+1.2]
r=dict(结果=why or '超时',放了几句=len(L),该放=len(seq),比设定多停一秒以上=long_,中途卡住=stall,网页报错=p.err,没放到=[n for n in seq if n not in [x[0] for x in L]]); print(json.dumps(r,ensure_ascii=False)); json.dump(r,open(O+'/结果.json','w'),ensure_ascii=False,indent=1); p.close()
