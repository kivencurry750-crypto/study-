import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
import re,subprocess,os;os.makedirs(W,exist_ok=True)
for f in ('新界面预览/index.html','三下预习课_双击有声音.html'):
    s=open(f,encoding='utf8').read();bad=0;n=0
    for a,b in re.findall(r'<script([^>]*)>(.*?)</script>',s,re.S):
        if 'src=' in a or 'json' in a: continue
        n+=1;open(W+'_s.js','w').write(b)
        c="var t=read('"+W+"_s.js');try{new Function('return async()=>{'+t+'\\n}')}catch(e){print('ERR '+e)}"
        o=subprocess.run(['/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc','-e',c],capture_output=True,text=True).stdout.strip()
        if o: bad+=1;print(n,a,o)
    print(f,n,'bad',bad)
