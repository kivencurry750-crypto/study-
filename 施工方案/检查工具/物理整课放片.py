# python3 -B 物理整课放片.py 课号 网页文件名 输出夹 从第几句 到第几句 [倍速4]：打开视频，跳到那一句开始快放，课中小题先答错再答对；每句快说完存一张图并拼大图，记卡住和报错
import sys,json,time,os,urllib.parse; from chrome import Page; import 拼图
L,U,O,A,B=sys.argv[1:6]; A,B=int(A),int(B); R=float(sys.argv[6]) if len(sys.argv)>6 else 4; os.makedirs(O,exist_ok=True)
p=Page('http://localhost:18765/'+urllib.parse.quote('新界面预览/'+U)+'#kx1',1280,760); J=p.js
for _ in range(60):
    if J("!!(window.VIDEOS&&window.VIDEOS['kx1-l%s'])"%L): break
    time.sleep(.3)
J("(()=>{const q=HTMLMediaElement.prototype,f=q.play;q.play=function(){this.defaultPlaybackRate=this.playbackRate=%g;window.__a=this;return f.call(this)}})()"%R)
SH=json.loads(J("JSON.stringify(window.VIDEOS['kx1-l%s'].map(s=>s.q?'题':(s.v?.sc)))"%L)); N=len(SH)
J("(()=>{const u=UNITS.find(x=>x.id==='kx1'),l=u.lessons.find(x=>x.id==='l%s');watch(u,l,l.steps.find(s=>s.id==='talk'))})()"%L); time.sleep(1.5); J("document.querySelector('#v0')?.click()"); time.sleep(.5)
SUB="(document.querySelector('#vsub')?.innerText||'')"
for _ in range(A): J("document.querySelector('#vnx').click()"); time.sleep(.12)
seen=[]; imgs=[]; last=None; since=time.time(); t0=since; tries=0; n=A; why=''
while time.time()-since<14:
    s=json.loads(J("JSON.stringify({t:"+SUB+",c:window.__a?window.__a.currentTime:0,d:window.__a?window.__a.duration||0:0,q:[...document.querySelectorAll('.v-q .o button')].filter(b=>!b.disabled).length,end:/看完啦/.test(document.querySelector('.v-end,#vb')?.innerText||'')&&!!window.__a?.ended,cv:!document.querySelector('#vcover,.vcover')?.hidden})"))
    k=(s['t'],round(s['c'],1),s['q'])
    if k!=last: since=time.time(); last=k
    if s['t'] and s['t'] not in seen and s['d'] and s['c']>=s['d']-1.1: seen.append(s['t']); f=f'{O}/{A+len(seen):02d}.jpg'; p.shot(f,60); imgs.append(f)
    if s['q'] and (s['c']>=s['d']-.2): 
        J("(()=>{const q=window.VIDEOS['kx1-l%s'].filter(s=>s.q),t=document.querySelector('.v-q')?.innerText||'',x=q.find(z=>t.includes(z.q))||q[0],b=[...document.querySelectorAll('.v-q .o button')],i=b.findIndex(e=>e.innerText.includes(x.o[x.a]));b[%s].click()})()"%(L,'(i+1)%b.length' if tries%2==0 else 'i')); tries+=1; time.sleep(.6); f=f'{O}/q{tries}.jpg'; p.shot(f,60); imgs.append(f)
    if len(seen)>=B-A: why='放完这一段'; break
    time.sleep(.07)
print(f'第 {A}～{B} 句：',why or '停住：'+str(last),'放到',len(seen),'答题点了',tries,'用时',round(time.time()-t0),'报错',p.err); p.shot(O+'/end.jpg',60); imgs.append(O+'/end.jpg'); p.close(); 拼图.go(imgs,O+'/大图')
