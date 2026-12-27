import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
import os,re,subprocess,shutil
src=open(HERE+'e2.py').read()
ns={'__file__':__file__}
exec(src[:src.index("R=[")]+src[src.index("def check"):src.index("B='备份")],ns); check=ns['check']
R=[
("    function res() {\n      box().classList.remove('one'); focus(-1);","    function res() {\n      box().classList.remove('one'); box().classList.toggle('zh', zh); focus(-1);"),
]
CSS='''/* 14. 英语打卡对话页：桌面端一屏放下，不出滚动条，字号不变 */
@media (min-width:861px) and (min-height:640px){
  .walk.ckin:has(.tk) .wbrd{padding-bottom:12px!important}
  .ckin .tkl{padding:0 4px!important}
  .ckin .tkl:not(.one){gap:4px!important}
  .ckin .tkl.one .tkn.on{gap:8px!important}
}
@media (min-width:861px) and (min-height:521px) and (max-height:760px){
  .ckin .tkl.one .face{width:60px!important}
  .ckin .tkl.one .tc{margin-top:2px!important}
  .walk.ckin .tk{gap:4px!important}
  .ckin .tk .wact{min-height:0!important}
  .ckin .tk .wmic{width:76px!important;height:76px!important}
}
'''
B='备份/2026-12-23_打卡对话页去滚动条前/'; out=[]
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
