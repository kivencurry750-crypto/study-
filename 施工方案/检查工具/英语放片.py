# python3 -B 英语放片.py 输出文件夹 秒数：从头放单词视频，记下每句字幕出现的时间，每次换字幕存一张图
import sys,json,time,os; from chrome import Page
O,T=sys.argv[1],int(sys.argv[2]); os.makedirs(O,exist_ok=True); p=Page('http://localhost:18765/shikan-yingyu-shipin.html?x=10#en1',1280,800); J=p.js
for _ in range(60):
    if J("document.querySelectorAll('[data-s=vw]').length>0"): break
    time.sleep(.5)
J("document.querySelector('[data-s=vw]').click()"); time.sleep(1.5); J("document.querySelector('#v0')?.click()"); t0=time.time(); last=None; n=0
while time.time()-t0<T:
    x=J("(document.querySelector('#vsub')?.textContent||'')+' | '+(document.querySelector('.vtm')?.textContent||'')")
    a=x.split(' | ')[0]
    if a and a!=last: last=a; n+=1; time.sleep(.6); p.shot(f'{O}/{n:02d}.jpg',60); print(round(time.time()-t0-.6,1),x)
    time.sleep(.1)
print(J("document.querySelector('.vtm')?.textContent"),'报错',p.err); p.close()
