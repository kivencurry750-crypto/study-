from p4 import *
import shutil,subprocess,time
I=B+'index.html';E=P+'三下预习课_双击有声音.html';BK=P+'备份/2026-12-24_闪卡对时间和集字配图前/'
st={f:os.stat(f).st_mtime_ns for f in(I,E)}
i=patch(open(I,newline='').read(),False); e=patch(open(E,newline='').read(),False)
for f,t in(('i.html',i),('e.html',e)):
    open(W+f,'w',newline='').write(t); o=subprocess.run(['python3',W+'chk.py',W+f],capture_output=True,text=True).stdout; print(f,o.strip()); assert 'bad 0' in o
assert all(os.stat(f).st_mtime_ns==v for f,v in st.items()),'文件刚被别人改过'
os.makedirs(BK+'制作脚本'); [shutil.copy2(f,BK) for f in(I,E)]
[shutil.copy(W+f,BK+'制作脚本/') for f in('p4.py','p4live.py','nr/hy.py','nr/fin.py','nr/chkall.py','nr/real.json','yp/ji.jpg')]
def put(f,t): open(f+'.tmp','w',newline='').write(t); os.replace(f+'.tmp',f)
put(I,i); put(E,e); print('ok',time.ctime(),[os.path.getsize(f) for f in(I,E)])
