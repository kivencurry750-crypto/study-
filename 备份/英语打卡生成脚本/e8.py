import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
import os,re,subprocess,shutil
src=open(HERE+'e2.py').read()
ns={'__file__':__file__}
exec(src[:src.index("R=[")]+src[src.index("def check"):src.index("B='备份")],ns); check=ns['check']
R=[
("  .ckin .tk .wmic{width:76px!important;height:76px!important}\n}","  .ckin .tk .wmic{width:76px!important;height:76px!important}\n  .ckin .tk .wact:has(#ra){grid-template-columns:auto auto!important;justify-content:center!important;align-items:center!important;gap:8px 14px!important}\n  .ckin .tk .wact:has(#ra) .stars{justify-self:end}\n  .ckin .tk .wact:has(#ra) p{justify-self:start;margin:0!important}\n  .ckin .tk .wact:has(#ra)~.tkh{display:none!important}\n}"),
]
CSS=''
B='备份/2026-12-23_打卡对话页矮窗口前/'; out=[]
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
