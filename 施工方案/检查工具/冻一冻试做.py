# 自动把“冻一冻”从头做到尾，每一步截图，记每句话多久出来。python3 -B 冻一冻试做.py 输出文件夹
import sys,json,time; from chrome import Page
O=sys.argv[1]; p=Page('http://localhost:18765/新界面预览/物理第2课_新样式预览.html?x=2#kx1-l2-lab',1280,800); J=p.js
for _ in range(60):
    if J("!!document.querySelector('[data-lab=cold]')"): break
    time.sleep(.5)
J("document.querySelector('[data-lab=cold]').click()"); time.sleep(1); n=0
J("window.LG=[];new MutationObserver(()=>{const s=document.querySelector('.lb-say p').textContent;const S=PH2.X().S;if(LG.at(-1)?.[1]!==s)LG.push([+(performance.now()/1000).toFixed(1),s,+S.T.toFixed(1),+S.f.toFixed(2)])}).observe(document.querySelector('.lb-say p'),{childList:true,characterData:true,subtree:true})")
def shot(k):
    global n; n+=1; p.shot(f'{O}/冻{n:02d}_{k}.jpg')
def drag(a,b,back=0):
    J(f"(()=>{{const X=PH2.X();X.down({{x:{a[0]},y:{a[1]}}});for(let i=1;i<=10;i++)X.move({{x:{a[0]}+({b[0]}-{a[0]})*i/10,y:{a[1]}+({b[1]}-{a[1]})*i/10}});{'X.move({x:%d,y:%d});X.move({x:%d,y:%d});'%(a[0]-70,a[1],a[0]+70,a[1]) if back else ''}}})()")
def up(): J("PH2.X().up()")
def wait(c,m=60):
    for _ in range(m*4):
        if J(c): return
        time.sleep(.25)
    print('没等到',c)
S='PH2.X().S.'; C=(560,428); F=(986,430)
shot('开始'); drag(C,(630,428),1); time.sleep(.1); shot('晃'); up(); time.sleep(.6)
drag(C,F); up(); time.sleep(.5); shot('放进去'); J("PH2.X().down({x:1229,y:300})"); up(); wait(S+'f>.5'); shot('结冰'); wait(S+'cold'); shot('零下18')
J("PH2.X().down({x:986,y:250})"); up(); time.sleep(.5); drag(F,C); up(); time.sleep(.5); shot('拿出来'); drag(C,(630,428),1); time.sleep(.15); shot('再晃'); up(); wait(S+'f<.5'); shot('化冰'); wait(S+'end'); time.sleep(1.5); shot('做完')
J("document.querySelector('[data-a=ans][data-v=\"1\"]').click()"); time.sleep(.8); shot('答错'); J("document.querySelector('[data-a=ans][data-v=\"0\"]').click()"); wait("document.querySelector('.lb-ak').textContent.includes('最后会降到')",20); J("document.querySelector('[data-a=ans][data-v=\"1\"]').click()"); wait("document.querySelector('.lb-ak').textContent.includes('做完了')",20); shot('结束')
for l in json.loads(J("JSON.stringify(LG)")): print(l)
p.close(); print('错误',p.err)
