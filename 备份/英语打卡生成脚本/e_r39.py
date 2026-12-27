import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
import os,re,subprocess,shutil
src=open(HERE+'e2.py').read()
ns={'__file__':__file__}
exec(src[:src.index("R=[")]+src[src.index("def check"):src.index("B='备份")],ns); check=ns['check']
R=[('  e_about: sv(\'\u5173\u4e8e\uff0c\u4f60\u5462\', `<path d="M66 8H134Q144 8 144 18V44Q144 54 134 54H88L70 68L74 54H66Q56 54 56 44V18Q56 8 66 8Z" fill="#fff" stroke="#7440c4" stroke-width="3" stroke-linejoin="round"/>${q(100, 44, \'#7440c4\', 36)}<path d="M82 100H112" fill="none" stroke="#7440c4" stroke-width="6" stroke-linecap="round"/><path d="M108 88L126 100L108 112Z" fill="#7440c4"/>${man({ x: 42, y: 56, s: .66, ...BOY })}${man({ x: 160, y: 56, s: .66, hair: \'long\', hc: \'#c98a3a\', top: \'#e0709a\' })}`),', '  e_about: `<svg viewBox="38 0 124 138" role="img" aria-label="\u4e00\u672c\u5173\u4e8e\u718a\u732b\u7684\u4e66"><path d="M56 6H150Q156 6 156 12V128Q156 134 150 134H56Z" fill="#e9e4da"/><path d="M58 128H151M58 122H153" stroke="#c9c1b2" stroke-width="2"/><path d="M52 4H142Q150 4 150 12V112Q150 120 142 120H52Q44 120 44 128V12Q44 4 52 4Z" fill="#52b9ee"/><path d="M44 128V12Q44 4 52 4H60V120H52Q44 120 44 128Z" fill="#2f97cf"/><path d="M44 128Q44 120 52 120H150V134H52Q44 134 44 128Z" fill="#2f97cf"/><path d="M54 123.500H150V130.500H54Q49 130.500 49 127T54 123.500Z" fill="#fffdf6"/><circle cx="105" cy="64" r="42" fill="#fff3c4"/><circle cx="80" cy="37" r="12" fill="#33303a"/><circle cx="130" cy="37" r="12" fill="#33303a"/><path d="M105 28C130 28 141 46 141 65C141 88 125 98 105 98S69 88 69 65C69 46 80 28 105 28Z" fill="#fff" stroke="#33303a" stroke-width="2.5"/><ellipse cx="88" cy="63" rx="10" ry="13" transform="rotate(28 88 63)" fill="#33303a"/><ellipse cx="122" cy="63" rx="10" ry="13" transform="rotate(-28 122 63)" fill="#33303a"/><circle cx="90" cy="61" r="4.500" fill="#fff"/><circle cx="120" cy="61" r="4.500" fill="#fff"/><ellipse cx="105" cy="76" rx="6" ry="4.500" fill="#33303a"/><path d="M95 83Q100 89 105 83Q110 89 115 83" fill="none" stroke="#33303a" stroke-width="2.800" stroke-linecap="round"/><ellipse cx="83" cy="81" rx="5.5" ry="3.8" fill="#ffc2d3"/><ellipse cx="127" cy="81" rx="5.5" ry="3.8" fill="#ffc2d3"/></svg>`,')]
CSS=''
B='备份/2026-12-23_about配图换书前/'; out=[]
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
