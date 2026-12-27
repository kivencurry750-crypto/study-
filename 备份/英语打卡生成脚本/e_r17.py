import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
import os,re,subprocess,shutil
src=open(HERE+'e2.py').read()
ns={'__file__':__file__}
exec(src[:src.index("R=[")]+src[src.index("def check"):src.index("B='备份")],ns); check=ns['check']
R=[('gap:8px;padding:28px 20px;border-radius:36px;background:#2b2440', 'gap:clamp(4px,1vh,8px);padding:clamp(10px,2.2vh,28px) 20px;border-radius:36px;background:#2b2440'), ('.ckin .phn .face{width:clamp(110px,14vw,170px)!important}', '.ckin .phn .face{width:clamp(84px,min(14vw,15.5vh),170px)!important}'), ('.phn b{font:700 34px/1.3', '.phn b{font:700 30px/1.25'), ('align-items:center;padding:22px 24px}.cdb>i', 'align-items:center;padding:clamp(10px,1.8vh,22px) 24px}.cdb>i'), ('.cdb dl{display:grid;gap:10px}', '.cdb dl{display:grid;gap:clamp(4px,1vh,10px)}'), ('.cdb dd{min-height:52px;', '.cdb dd{min-height:46px;'), ('700 clamp(26px,2.8vw,36px)/48px var(--ck-en);color:#1f2230;overflow-wrap', '700 clamp(26px,2.8vw,36px)/43px var(--ck-en);color:#1f2230;overflow-wrap'), ('@media (max-height:620px),(max-width:860px){.ckw{--hw:52px', '@media (max-height:700px),(max-width:860px){.ckw{--hw:52px')]
CSS=''
B='备份/2026-12-23_电话高度调整前/'; out=[]
for f in ['新界面预览/index.html','三下预习课_双击有声音.html']:
    st=os.stat(f); b=open(f,'rb').read()
    for o,w in R:
        o,w=o.encode(),w.encode(); assert b.count(o)==1,(f,b.count(o),o.decode()); b=b.replace(o,w)
    i=b.index(b'<style id="yw-card-match">'); j=b.index(b'</style>',i); b=b[:j]+CSS.encode()+b[j:]
    assert check(b,f)==0; out.append((f,b,st.st_mtime_ns))
for f,b,t in out:
    assert os.stat(f).st_mtime_ns==t,'changed'
    os.makedirs(os.path.dirname(B+f),exist_ok=True); assert not os.path.exists(B+f); shutil.copy2(f,B+f)
    open(f+'.tmp','wb').write(b); os.replace(f+'.tmp',f)
