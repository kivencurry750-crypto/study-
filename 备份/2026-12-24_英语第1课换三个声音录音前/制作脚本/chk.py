import re,sys,subprocess,tempfile
s=open(sys.argv[1]).read();bad=0;n=0
for a,b in re.findall(r'<script([^>]*)>(.*?)</script>',s,re.S):
    if 'src=' in a or 'json' in a: continue
    n+=1; open('/private/tmp/claude-501/s/175999882238/scratchpad/en/_s.js','w').write(b)
    c="var t=read('/private/tmp/claude-501/s/175999882238/scratchpad/en/_s.js');try{new Function(%s)}catch(e){print('ERR '+e)}"%('"return async()=>{"+t+"\\n}"')
    o=subprocess.run(['/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc','-e',c],capture_output=True,text=True).stdout
    if o.strip(): bad+=1; print(n,a,o[:200])
print('scripts',n,'bad',bad)
