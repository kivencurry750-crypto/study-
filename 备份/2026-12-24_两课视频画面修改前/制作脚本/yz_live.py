# kevin 12-24 01:07Z 提的画面修改；先备份，可退回
import os,shutil,subprocess
from yz_patch import patch,W
P='/Users/yulan/测试/三下预习/';F=[P+'新界面预览/index.html',P+'三下预习课_双击有声音.html'];BK=P+'备份/2026-12-24_两课视频画面修改前/'
st=[os.stat(f).st_mtime_ns for f in F];out=[]
for f in F:
    s=patch(open(f,newline='').read()); out.append(s); open(W+'t.html','w',newline='').write(s)
    o=subprocess.run(['python3',W+'chk.py',W+'t.html'],capture_output=True,text=True).stdout; print(o.strip()); assert 'bad 0' in o
assert st==[os.stat(f).st_mtime_ns for f in F],'文件刚被别人改过'
os.makedirs(BK);[shutil.copy2(f,BK) for f in F]
for f,s in zip(F,out): open(f+'.tmp','w',newline='').write(s); os.replace(f+'.tmp',f)
print('ok',[os.path.getsize(f) for f in F])
