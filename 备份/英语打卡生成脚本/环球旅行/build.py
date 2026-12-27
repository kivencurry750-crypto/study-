# 生成小样：python3 build.py，只读旧文件，写 新界面预览/英语打卡新样.html
import re,os,base64,json
H=os.path.dirname(os.path.abspath(__file__))+'/';P='/Users/yulan/测试/三下预习/';Y=H+'../样板/';D=P+'英语打卡新录/';E=P+'英语新录/'
s=open(P+'shikan.html',encoding='utf8').read()
i=s.index("const ty = (id = 'a'");ty=re.split(r'\n(?=\n?// -{5})',s[i:s.index('\nwindow.FIGS =',i)].rstrip())[0]
hero=[x for x in s.split('\n') if x.startswith('const heroHTML =')];assert len(hero)==1
f={'w_UK':E+'e80.mp3','w_China':D+'d16.mp3','w_Canada':D+'d39.mp3','w_USA':D+'d40.mp3','w_where':E+'e66.mp3','w_today':D+'d41.mp3','w_from':E+'e48.mp3','w_about':E+'e76.mp3','w_teacher':D+'d42.mp3','w_student':D+'d43.mp3','s1':D+'d31.mp3','s2':D+'d27.mp3',**{f'v{n}':Y+f'sv{n}.m4a' for n in (1,2,3)},**{f'c{n}':Y+f'ch{n}.mp3' for n in range(1,6)},'_right':Y+'right.m4a','_wrong':Y+'wrong.m4a','_oou':Y+'oou.m4a',**{f't{n}':E+f'e0{n+2}.mp3' for n in range(1,7)}}
f.update({k:D+f'd{n}.mp3' for k,n in [(f'b{i}',180+i) for i in range(1,9)]+[('g_i',189),('g_see',190),('g_red',191),('g_bag',192),('g_yes',193)] if os.path.exists(D+f'd{n}.mp3')})
print('绘本录音',sum(k[0]=='b' for k in f),'/ 8')
snd={k:base64.b64encode(open(v,'rb').read()).decode() for k,v in f.items()}
# 拼一拼：拆法和单音都直接用 英语音库/，那边换了录音，这里重新生成一次就跟着换
YK=P+'英语音库/';PY=json.load(open(YK+'单词拆法.json',encoding='utf8'))['words']
snd.update({'py_'+x[2]:base64.b64encode(open(YK+x[2]+'.m4a','rb').read()).decode() for b in PY.values() for x in b})
snd={**json.load(open(H+'点词声音.json')),**snd}
h=open(H+'page.html',encoding='utf8').read()
for a,b in {'/*FONT*/':'\n'.join(re.findall(r'<link[^>]*andika[^>]*>',s)),'/*LIB*/':'const F={};\n'+ty+'\nF.ty=ty;\n'+hero[0],'/*SND*/':json.dumps(snd)+',PY='+json.dumps(PY,ensure_ascii=False),'/*DICT*/':open(H+'点词和打分.js',encoding='utf8').read(),'/*ART*/':open(H+'课本人物.js',encoding='utf8').read()+'const WP='+open(H+'单词图.json',encoding='utf8').read()+';\n'+open(H+'art.js',encoding='utf8').read(),'/*APP*/':open(H+'app.js',encoding='utf8').read()}.items():
    assert h.count(a)==1,a;h=h.replace(a,b)
O=P+'新界面预览/英语打卡新样.html';open(O,'w',encoding='utf8').write(h);print(len(h))
