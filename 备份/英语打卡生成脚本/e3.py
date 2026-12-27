import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
import os,re,subprocess,shutil
src=open(HERE+'e2.py').read()
ns={'__file__':__file__}
exec(src[:src.index("R=[")]+src[src.index("def check"):src.index("B='备份")],ns); check=ns['check']
R=[
("pic = words ? wordPic(x) : x.sc ? crop(x.sc) : '';","pic = words ? wordPic(x) : '';"),
("`<div class=\"kl ${pic ? 'two' : ''} ${words ? 'wd' : ''}\">","`<div class=\"kl ${pic ? 'two' : ''} ${words ? 'wd' : soloOf(x.en)}\">"),
("sc = sceneOf(l, t, k); W.at(k);","W_ = 0; W.at(k);"),
("`<div class=\"kl ${sc ? 'two' : ''}\">${sc ? `<div class=\"kpic\">${crop(sc)}</div>` : ''}<div class=\"kr\">${toolHTML(who, false)}","`<div class=\"kl ${soloOf(en)}\"><div class=\"kr\">${toolHTML(who, false)}"),
("`<div class=\"kl ${x.sc ? 'two' : ''}\">${x.sc ? `<div class=\"kpic\">${crop(x.sc)}</div>` : ''}<div class=\"kr\">","`<div class=\"kl ${soloOf(x.en)}\"><div class=\"kr\">"),
("// 跟读、朗读、认单词：一步一题\n","// 打卡页不放课本截图，句子放大居中；长句子小一号\nconst soloOf = en => en.length > 60 ? 'solo long' : 'solo';\n// 跟读、朗读、认单词：一步一题\n"),
]
R[2]=(", sc = sceneOf(l, t, k); W.at(k);","; W.at(k);")
CSS='''/* 12. 2026-12-23 英语打卡页去掉课本截图，句子放大居中 */
.walk .kl.solo .wtxt{align-items:center;text-align:center;gap:12px}
.walk .kl.solo .we{font-size:clamp(34px,5vw,72px);line-height:1.3}
.walk .kl.solo.long .we{font-size:clamp(28px,3.8vw,54px)}
.walk .kl.solo .wz{font-size:clamp(20px,2.3vw,32px)}
@media(orientation:landscape) and (max-height:520px){.walk .kl.solo .we{font-size:32px}.walk .kl.solo.long .we{font-size:26px}}
'''
B='备份/2026-12-23_去课本截图前/'; out=[]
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
