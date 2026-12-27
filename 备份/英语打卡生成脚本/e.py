import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
import os,re,subprocess
S=HERE+''
R=[("id: 'dl', type: 'talk', rounds: ['h', 'f'], tail: 'fw', title: '听音跟读', info: '先听，再一句一句跟读，约 2 分钟'","id: 'dl', type: 'talk', rounds: ['f'], tail: 'fw', title: '听音跟读', info: '听一句，跟读一句，再跟读单词，约 2 分钟'"),
("${R.length < 2 ? 'hidden' : ''}>${R.map((x, i) =>","${r.ask && R.length < 2 ? 'hidden' : ''}>${R.map((x, i) =>")]
for n,f in enumerate(['新界面预览/index.html','三下预习课_双击有声音.html']):
    b=open(f,'rb').read()
    for o,w in R:
        o,w=o.encode(),w.encode(); assert b.count(o)==1,(f,o); b=b.replace(o,w)
    t=f+'.tmp'; open(t,'wb').write(b); os.replace(t,f)
    bad=k=0
    for m in re.finditer(rb'<script([^>]*)>(.*?)</script>',b,re.S):
        if b'src=' in m[1] or b'json' in m[1]: continue
        k+=1; p=S+'x.js'; open(p,'wb').write(m[2])
        q=S+'c.js'; open(q,'w').write("try{%s}catch(e){print('ERR '+e)}"%("new Function(read('%s'))"%p if b'module' not in m[1] else "checkModuleSyntax(read('%s'))"%p))
        r=subprocess.run(['/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc',q],capture_output=True,text=True)
        if r.stdout.strip() or r.returncode: bad+=1; print(f,k,r.stdout[:300],r.stderr[:300])
    print(f,'scripts',k,'errors',bad)
