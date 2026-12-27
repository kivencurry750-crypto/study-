# 把物理第 2 课换进正式网页：先备份，再整份替换；网页在线版和双击版都换
import os,re,shutil,sys
B='/Users/yulan/协作/三下预习/'; F=['新界面预览/index.html','三下预习课_双击有声音.html']; N='小学物理启蒙/第2课_正式素材/'; P=B+'小学物理启蒙/第2课_新配图预览/'
code=open('/private/tmp/claude-501/s/723213812361/scratchpad/src/build4.py',encoding='utf-8').read()
def r(a,b):
    global code
    assert code.count(a)==1,(code.count(a),a); code=code.replace(a,b)
r("SRC=B+'新界面预览/index.html'; OUT=B+'新界面预览/物理第2课预览.html'","SRC=os.environ['SRC']; OUT=os.environ['OUT']")
r("h=h[:q]+iso+h[q:]","""h=h.replace('小学物理启蒙/第2课_新配图预览/','小学物理启蒙/第2课_正式素材/')
# 旧视频看到一半的位置对不上新视频，只清一次这一课的“看到哪里”；学完、得分等记录不动
m=re.search(r"try \\{ if \\(!localStorage\\.getItem\\('yuxi-yw1l1-v2'\\)\\)",h); assert m
h=h[:m.start()]+"try { if (!localStorage.getItem('yuxi-kx1l2-v2')) { delete VPOS['kx1-l2']; localStorage.setItem('yuxi-at', JSON.stringify(VPOS)); localStorage.setItem('yuxi-kx1l2-v2', '1'); } } catch (e) {}\\n"+h[m.start():]
assert 'ph2pv-' not in h""")
bk=B+'备份/2026-12-24_物理第2课换新视频前/'
if not os.path.exists(bk):
    os.makedirs(bk+'新界面预览'); [shutil.copy2(B+f,bk+f) for f in F]
for f in F: assert open(B+f,'rb').read()==open(bk+f,'rb').read(),'正式页在备份后变过 '+f
os.environ['REC']=B+'物理第2课新录'; tmp=[]
for i,f in enumerate(F):
    os.environ['SRC']=bk+f; os.environ['OUT']=t=B+f+'.new'; exec(compile(code,'b','exec'),{'__name__':'x'}); tmp.append((t,B+f))
os.makedirs(B+N+'voice',exist_ok=True); shutil.copytree(P+'img_l2',B+N+'img_l2',dirs_exist_ok=True)
for x in os.listdir(P+'voice'):
    if re.match(r'l2n_w\d\d[ab]?\.(mp3|wav)$',x): shutil.copy2(P+'voice/'+x,B+N+'voice/'+x)
for t,o in tmp: os.replace(t,o)
print('已换',[os.path.getsize(B+f) for f in F],len(os.listdir(B+N+'voice')))
