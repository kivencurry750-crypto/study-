# 生成样板页 yangban.html：python3 build.py [输出路径]。只读正式文件，不改
import re,sys,os,base64,json,subprocess,tempfile
H=os.path.dirname(os.path.abspath(__file__))+'/'; B=H+'../'; P='/Users/yulan/测试/三下预习/'
O=sys.argv[1] if len(sys.argv)>1 else P+'yangban.html'
s=open(P+'shikan.html',encoding='utf8').read()
def line(k):
    a=[l for l in s.split('\n') if l.startswith(k)]; assert len(a)==1,(k,len(a)); return a[0]
def block(a,b): i=s.index(a); return s[i:s.index(b,i)]
lib='const F={};\n'+block("const ty = (id = 'a'",'\nwindow.FIGS =').rstrip()
lib=re.split(r'\n(?=\n?// -{5})',lib)[0]
lib+='\nF.ty=ty;\n'+line('const heroHTML =')+'\n'+line('let jzN = 0; const jiaoHTML')+'\n'+line('const expand =')+'\n'+block('const NUMW =','\nlet readTo')
art=open(B+'art.js',encoding='utf8').read(); assert art.count('  return {\n    more, home,')==1
def rp(t,a,b,c=1):
    assert t.count(a)==c,(a[:50],t.count(a)); return t.replace(a,b)
art=rp(art,"const CC = [['co', '#c5564a'], ['yy', '#c97f12'], ['bb', '#2675b8']];","const CC = [['yy', '#c97f12'], ['yo', '#c97f12'], ['yy', '#c97f12']];")
art=rp(art,"${rg('pk', [","${rg('yo', ['#ffe0a8', '#ffbd62', '#f09a35'])}${rg('pk', [")
art=rp(art,"${ci(272, '#c5564a', 30)}${ci(272, '#ff9f88', 22)}${ci(278, '#ffd0c2', 5)}","${ci(272, '#6fa9cb', 30)}${ci(272, '#d3ecfa', 22)}${ci(278, '#fff', 6)}")
art=rp(art,'<g stroke="#2675b8" stroke-width="4" stroke-linejoin="round" fill="#7cc4ee"><path d="M176 558','<g stroke="#6fa9cb" stroke-width="4" stroke-linejoin="round" fill="#d3ecfa"><path d="M176 558')
art=rp(art,'<circle cx="60" cy="60" r="53" fill="url(#d-co)" stroke="#c5564a" stroke-width="5"/>','<circle cx="60" cy="60" r="53" fill="url(#d-yy)" stroke="#c97f12" stroke-width="5"/>')
art=rp(art,'<path d="M18 50H122V110H18Z" fill="#fffaf0"/>','<path d="M18 50H122V110H18Z" fill="#cfeafa"/><path d="M18 92H122V110H18Z" fill="#a9d6ef"/><path d="M34 60L52 60L34 88ZM62 60H72L46 100H36Z" fill="#fff" opacity=".7"/>')
lib+='\n'+art.replace('  return {\n    more, home,','  return {\n    friend, anb, micA: mic, DF, more, home,')+'\n'+open(H+'art2.js',encoding='utf8').read()+'\nA2.defs=SCN.DF+A2.DF;'
D=P+'英语打卡新录/';E=P+'英语新录/'
f={'w_where':E+'e66.mp3','w_from':E+'e48.mp3','w_about':E+'e76.mp3','w_UK':E+'e80.mp3','w_China':D+'d16.mp3','w_Canada':D+'d39.mp3','w_USA':D+'d40.mp3','w_today':D+'d41.mp3','w_teacher':D+'d42.mp3','w_student':D+'d43.mp3',
 't1':E+'e03.mp3','t2':E+'e04.mp3','t3':E+'e05.mp3','t4':E+'e06.mp3','t5':E+'e07.mp3','t6':E+'e08.mp3','s1':D+'d31.mp3','s2':D+'d27.mp3','_right':H+'right.m4a','_wrong':H+'wrong.m4a','_oou':H+'oou.m4a'}
f.update({f'v{i}':H+f'sv{i}.m4a' for i in (1,2,3)}); f.update({f'c{i}':H+f'ch{i}.mp3' for i in range(1,6)})
# 句子里能单独点读的词：第 1、2 批单词录音
for l in open(D+'录音清单.txt',encoding='utf8').read().split('\n')+open(D+'录音清单-第2批.txt',encoding='utf8').read().split('\n'):
    m=re.match(r"(d\d+)［汤圆］：([A-Za-z']+)\.$",l)
    if m and os.path.exists(D+m[1]+'.mp3'): f.setdefault('g_'+m[2].lower(),D+m[1]+'.mp3')
f['g_name']=E+'e47.mp3'
snd={k:base64.b64encode(open(v,'rb').read()).decode() for k,v in f.items()}
h=open(H+'page.html',encoding='utf8').read()
m=re.findall(r'<link[^>]*andika[^>]*>',s); h=h.replace('/*FONT*/','\n'.join(m))

# 课本配图、头像、音标释义都从打卡页里取
pg=json.loads(re.search(r'window\.EN_PAGES=(\{.*?\});?\n',s)[1])
a0=s.rfind('<script>',0,s.index('window.FIGS = {'))+8;b0=s.rfind('<script>',0,s.index('e_where: sv('))+8
js=s[a0:s.index('</script>',a0)]+'\n'+s[b0:s.index('</script>',b0)]+'\nprint(JSON.stringify(Object.fromEntries(["e_where","e_from","e_about","e_today"].map(k=>[k.slice(2),window.FIGS.ART[k]]))))'
t=tempfile.NamedTemporaryFile('w',suffix='.js',delete=False,encoding='utf8');t.write('var window=globalThis,document={createElementNS:()=>({}),getElementById:()=>null,querySelectorAll:()=>[]};\n'+js);t.close()
o=subprocess.run(['/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc',t.name],capture_output=True,text=True);assert o.stdout.startswith('{'),o.stderr;os.unlink(t.name)
lib+='\nconst ART='+o.stdout.strip()+';\nconst PAGES='+json.dumps({k:pg[k] for k in '45'})+';\n'+line('const crop =')+'\n'+line('const TEA =')
g0=s.index("const G = { 'what",s.index('const LOOK = (() =>'));lib+='\nconst GLOSS'+s[g0+7:s.index('\n',g0)]
h=h.replace('/*LIB*/',lib).replace('/*SND*/',json.dumps(snd)).replace('<div id="st">','<svg id="dfs" width="0" height="0" style="position:absolute" aria-hidden="true"></svg><div id="st">').replace("const $ = (s, e","document.getElementById('dfs').innerHTML=A2.defs;\nconst $ = (s, e",1)
open(O,'w',encoding='utf8').write(h); print(O,len(h),'font',bool(m))
