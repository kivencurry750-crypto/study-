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
lib+='\n'+art.replace('  return {\n    more, home,','  return {\n    friend, face, anb, micA: mic, DF, more, home,')+'\n'+open(H+'art2.js',encoding='utf8').read()+'\nA2.defs=SCN.DF+A2.DF;'
D=P+'英语打卡新录/';E=P+'英语新录/'
f={'w_where':E+'e66.mp3','w_from':E+'e48.mp3','w_about':E+'e76.mp3','w_UK':E+'e80.mp3','w_China':D+'d16.mp3','w_Canada':D+'d39.mp3','w_USA':D+'d40.mp3','w_today':D+'d41.mp3','w_teacher':D+'d42.mp3','w_student':D+'d43.mp3',
 't1':E+'e03.mp3','t2':E+'e04.mp3','t3':E+'e05.mp3','t4':E+'e06.mp3','t5':E+'e07.mp3','t6':E+'e08.mp3','s1':D+'d31.mp3','s2':D+'d27.mp3','_right':H+'right.m4a','_wrong':H+'wrong.m4a','_oou':H+'oou.m4a'}
f.update({f'v{i}':H+f'sv{i}.m4a' for i in (1,2,3)}); f.update({f'c{i}':H+f'ch{i}.mp3' for i in range(1,6)})
# 句子里能单独点读的词：第 1、2 批单词录音
for l in open(D+'录音清单.txt',encoding='utf8').read().split('\n')+open(D+'录音清单-第2批.txt',encoding='utf8').read().split('\n'):
    m=re.match(r"(d\d+)［汤圆］：([A-Za-z']+)\.$",l)
    if m and os.path.exists(D+m[1]+'.mp3'): f.setdefault('g_'+m[2].lower(),D+m[1]+'.mp3')
f['g_name']=E+'e47.mp3'
# 第 2 天：Let's learn 歌谣、Let's spell 的词和歌谣。v19、v21、v22 在视频待录清单里，录好就自动放进来
f.update({'c6':D+'d32.mp3','c7':D+'d28.mp3','c8':D+'d33.mp3','j3':D+'d36.mp3','j4':D+'d34.mp3','j7':D+'d35.mp3','w_name':E+'e47.mp3'})
f.update({'w_'+w:D+f'd{n}.mp3' for w,n in dict(cake=44,make=45,game=46,cat=47,hat=48,dad=49,date=50,hate=51).items()})
f.update({k:P+'英语视频新录/'+v for k,v in {'j1':'v19.mp3','j2':'v21.mp3','j6':'v22.mp3'}.items() if os.path.exists(P+'英语视频新录/'+v)})
f.update({k:v for k,v in {'g_'+w:D+f'd{n}.mp3' for w,n in [('hello',165),('nice',166)]+list(zip('jake dave say be friend give it try wave hand don\'t shy'.split(),range(169,181)))}.items() if os.path.exists(v)})
snd={k:base64.b64encode(open(v,'rb').read()).decode() for k,v in f.items()}
h=open(H+'page.html',encoding='utf8').read()
m=re.findall(r'<link[^>]*andika[^>]*>',s); h=h.replace('/*FONT*/','\n'.join(m))

# 课本配图、头像、音标释义都从打卡页里取
pg=json.loads(re.search(r'window\.EN_PAGES=(\{.*?\});?\n',s)[1])
a0=s.rfind('<script>',0,s.index('window.FIGS = {'))+8;b0=s.rfind('<script>',0,s.index('e_where: sv('))+8
js=s[a0:s.index('</script>',a0)]+'\n'+s[b0:s.index('</script>',b0)]+'\nprint(JSON.stringify(Object.fromEntries(["e_where","e_from","e_about","e_today","e_name","e_cake","e_make","e_game"].map(k=>[k.slice(2),window.FIGS.ART[k]]))))'
t=tempfile.NamedTemporaryFile('w',suffix='.js',delete=False,encoding='utf8');t.write('var window=globalThis,document={createElementNS:()=>({}),getElementById:()=>null,querySelectorAll:()=>[]};\n'+js);t.close()
o=subprocess.run(['/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc',t.name],capture_output=True,text=True);assert o.stdout.startswith('{'),o.stderr;os.unlink(t.name)
lib+='\nconst ART='+o.stdout.strip()+';\nconst PAGES='+json.dumps({k:pg[k] for k in '456'})+';\n'+line('const crop =')+'\n'+line('const TEA =')
g0=s.index("const G = { 'what",s.index('const LOOK = (() =>'));lib+='\nconst GLOSS'+s[g0+7:s.index('\n',g0)]+'''
Object.entries({ canada: ['加拿大', 'ˈkænədə'], today: ['今天', 'təˈdeɪ'], teacher: ['老师', 'ˈtiːtʃə'], student: ['学生', 'ˈstjuːdnt'], jake: ['杰克，公鸡的名字', 'dʒeɪk'], dave: ['戴夫，狐狸的名字', 'deɪv'], cake: ['蛋糕', 'keɪk'], make: ['做；制作', 'meɪk'], game: ['游戏', 'ɡeɪm'], say: ['说', 'seɪ'], be: ['是；成为', 'biː'], give: ['给', 'ɡɪv'], it: ['它', 'ɪt'], try: ['尝试', 'traɪ'], wave: ['挥动', 'weɪv'], hand: ['手', 'hænd'], "don't": ['不要', 'dəʊnt'], shy: ['害羞的', 'ʃaɪ'] }).forEach(([k, v]) => { GLOSS[k] ||= v; });'''
h=h.replace('/*LIB*/',lib).replace('/*SND*/',json.dumps(snd)).replace('<div id="st">','<svg id="dfs" width="0" height="0" style="position:absolute" aria-hidden="true"></svg><div id="st">').replace("const $ = (s, e","document.getElementById('dfs').innerHTML=A2.defs;\nconst $ = (s, e",1)
open(O,'w',encoding='utf8').write(h); print(O,len(h),'font',bool(m))
