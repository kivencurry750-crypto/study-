import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
import os,re,subprocess,shutil
src=open(HERE+'e2.py').read()
ns={'__file__':__file__}
exec(src[:src.index("R=[")]+src[src.index("def check"):src.index("B='备份")],ns); check=ns['check']
R=[('async function duoSay0(t, rate = 1) {\n', "// \u7b2c 1 \u8bfe\u6253\u5361\u7528\u56fa\u5b9a\u7684\u4e09\u4e2a\u58f0\u97f3\uff1a\u8001\u5e08\u6c64\u5706\u3001\u5973\u5b69\u997a\u5b50\uff08\u6f14 Amy\uff09\u3001\u7537\u5b69\u5f20\u9e4f\u3002\u5f55\u97f3\u7684\u952e\u672b\u5c3e\u5e26\u770b\u4e0d\u89c1\u7684\u8bb0\u53f7\uff0c\u548c\u522b\u5904\u5206\u5f00\nconst CKZ = '\\u200d', ckKey = t => { if (!plainUI()) return ''; const b = bareT(t), w = b.replace(/[.!?]$/, ''), k = t.startsWith(BOY) ? BOY + b + CKZ : isJ(t) ? b + CKZ + CKZ : /^(the )?[A-Za-z']+$/i.test(w) ? w.toLowerCase() + '.' + CKZ : ''; return k && REC.has(k) ? k : ''; };\nasync function duoSay0(t, rate = 1) {\n"), ('  const rec = async () => { if (!REC.has(t)) return false; REC.unlock(); try { return await REC.play(t, rate, () => {}); }', '  const ck = ckKey(t), rec = async () => { if (!ck && !REC.has(t)) return false; REC.unlock(); try { return await REC.play(ck || t, rate, () => {}); }'), ('  if (!own || VOX.rec(rate)) ok = await rec();\n  if (!ok && tok === sayTok && own) try { await VLOG', '  if (ck || !own || VOX.rec(rate)) ok = await rec();\n  if (!ok && tok === sayTok && own) try { await VLOG'), ('let dk = 0; const sayQ = async () => { if (!q.dia) return enSay(q.say || q.big);', 'let dk = 0; const sayQ = async () => { if (!q.dia) return (W.plain ? duoSay : enSay)(q.say || q.big);'), ("$('.qv', P).onclick = () => enSay(x.en); if (lv < 3) enSay(x.en); }", "const sx = () => W.plain ? sayW(x) : enSay(x.en); $('.qv', P).onclick = sx; if (lv < 3) sx(); }"), ("q: '\u542c\u6c64\u5706\u7684\u95ee\u9898\uff0c\u600e\u4e48\u56de\u7b54\uff1f'", "q: '\u542c\u5f20\u9e4f\u7684\u95ee\u9898\uff0c\u600e\u4e48\u56de\u7b54\uff1f'"), ("q: '\u542c\u5bf9\u8bdd\uff0c\u6c64\u5706\u6765\u81ea\u54ea\u91cc\uff1f'", "q: '\u542c\u5bf9\u8bdd\uff0c\u5f20\u9e4f\u6765\u81ea\u54ea\u91cc\uff1f'"), ("'\u53ea\u6709\u6c64\u5706'", "'\u53ea\u6709\u5f20\u9e4f'"), ("(isJ(x) ? '\u997a\u5b50\uff1a' : '\u6c64\u5706\uff1a') + bareT(x)", "(isJ(x) ? '\u997a\u5b50\uff1a' : x.startsWith(BOY) ? BOY : '\u6c64\u5706\uff1a') + bareT(x)")]
CSS='\n'
B='备份/2026-12-23_打卡换新录音代码前/'; out=[]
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
