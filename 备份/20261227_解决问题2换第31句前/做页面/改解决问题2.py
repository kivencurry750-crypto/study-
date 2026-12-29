# python3 -B 做页面/改解决问题2.py ：照数学统一要求改 解决问题2 的画面（录音、台词不动），可反复跑；跑完再跑 换草莓.py 解决问题2
import os
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));R=H.split('/施工方案/')[0];rd=lambda p:open(p,encoding='utf-8').read()
s=rd(R+'/备份/20261227_解决问题2统一要求前/数学_解决问题2.html');k=rd(H+'/做页面/题目信息.js')
k=k[:k.index('// 题目信息：一直写在')]+k[k.index('function infoBar('):k.index('const HL=')]      # 公用部分
k=k.replace("let x=450-sum/2;","const K=Math.min(1,880/sum);let x=-sum/2;").replace("return put(X,-31,box(","return put(450+X*K,-31,box(").replace("on?1.05:1)\n }).join('')","(on?1.05:1)*K)\n }).join('')")
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);s=s.replace(a,b)
rep("function drawLesson(",k+rd(H+'/做页面/解决问题2_新画面.js')+"\nfunction drawLesson(")
rep("return svg(drawLesson({n,t,state,Y,T,P,S,d,flash,idx,read,calc,chain}),n)","return svg(infoBar(n,t,state==='preview')+newLesson(n,state==='preview'?D[n].d:t,()=>drawLesson({n,t,state,Y,T,P,S,d,flash,idx,read,calc,chain})),n)")
rep("""return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 500" width="900" height="500" role="img" aria-label="'+D[n].id+'">'+s+'</svg>'""","""const top=INFO.some(([a,b])=>n>=a&&n<=b)?-62:-31;return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 '+top+' 900 562" width="900" height="562" role="img" aria-label="'+D[n].id+'">'+s+'</svg>'""")
open(H+'/数学_解决问题2.html','w',encoding='utf-8').write(s)
# 找不到的词
import re,json
i=s.index('[',s.index('D='));D,_=json.JSONDecoder().raw_decode(s[i:]);js=rd(H+'/做页面/解决问题2_新画面.js');js=js[js.index('switch(n){'):]
for m in re.split(r'\n case (?=\d)',js)[1:]:
    ns=[int(x) for x in re.findall(r'(?:^|case )(\d+):',m[:40])]
    for w in sorted(set(re.findall(r"(?:Y|S)\('([^']+)'",m)+re.findall(r"(?:glow|word)\(c,'([^']+)'",m)+re.findall(r"gs\('([^']+)'",m)+re.findall(r"(?:blue|red|green),'([^']+)'\]",m)+re.findall(r"say:\['[^']+','([^']+)'",m)+re.findall(r"P\('([^']+)'",m))):
        if not any(w.lstrip('~') in D[n]['s'] for n in ns): print('找不到',ns,w)
