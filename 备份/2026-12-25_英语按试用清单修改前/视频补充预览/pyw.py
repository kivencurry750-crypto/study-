# 单词视频：三步、teacher 示范、每个词拆音、结尾默写
import json
T=json.load(open('m4a/P.json',encoding='utf-8')); W=json.load(open('/Users/yulan/测试/三下预习/英语音库/单词拆法.json',encoding='utf-8'))['words']
J=lambda x:json.dumps(x,ensure_ascii=False)
N=lambda v,say,more={}:f"  EN1N({J(v)}, {J(say)}, {J(more)}),"
RD='（你来读）'
def spell(w,off=0):
    n=len(W[w]); t=T[w]['t']; return [[t[i],[i,n+i]] for i in range(n)]+[[t[n],list(range(2*n))]]
def al(w): return [[0,list(range(2*len(W[w])))]]
def fo(w): return [[0,[2*len(W[w])]]]
def say(w): return w+'.'+('\u200c' if w in('where','from','about') else '')
def on(w,ix): n=len(W[w]); return [[0,ix+[n+i for i in ix]]]
def word(w,tip='',pt=None,ix=[]):
    s=[T[w]['k'],RD,say(w)]; fl=[spell(w),fo(w),al(w)]
    if pt: s.append(pt); fl.append(on(w,ix))
    return N({'t':'py','w':w,'tip':tip,'fl':fl},s,{'s':(pt or ' + '.join(x[0] for x in W[w])+' = '+w)})
head=[N({'t':'r3','fl':[[[0,[]],[2000,[0]]],[[0,[1]]],[[0,[2]]]]},['记单词有三步。第一步，会读，一个音一个音拼起来。','第二步，会记，听到一个音，就想到它的字母。','第三步，会默写。遮住单词，边读边写，写完对一对。'],{'c':'三步记单词','s':'记单词三步：① 会读　② 会记　③ 会默写','f':'happy'})]
w='teacher'
demo=[N({'t':'py','w':w,'fl':[[],spell(w),fo(w),al(w)]},['我们用 teacher 试一遍。先读。',T[w]['k'],RD,say(w)],{'s':'第一步，读：t + ea + ch + er = teacher'}),
 N({'t':'py','w':w,'tip':'ea 读一个音 · er 常在词尾','fl':[[[0,[]],[480,on(w,[1])[0][1]]],on(w,[1]),on(w,[3]),on(w,[3])]},['再记。e 和 a 在一起，读一个音。','/iː/','e 和 r 在一起，也读一个音，常常放在词尾。','/ər/'],{'s':'第二步，记：ea 读一个音，er 也读一个音。','f':'think'}),
 N({'t':'py','w':w,'wr':0,'noi':1,'say2':'听音，写字母','fl':[[]]},['现在默写。单词遮住了，听到一个音，就写出它的字母。'],{'s':'第三步，默写：听到一个音，就写出它的字母。'})]
for i,x in enumerate(W[w]): demo.append(N({'t':'py','w':w,'wr':i,'noi':1,'say2':'听音，写字母','fl':[[[0,[9]]],[[0,[8]],[1300,[i]]]]},[f'/{x[1]}/','（你来写）'],{'s':f'听到 /{x[1]}/，写什么字母？'}))
demo.append(N({'t':'py','w':w,'fl':[[],al(w)]},['写完了，打开对一对。',say(w)],{'s':'写完了，打开对一对。','f':'happy'}))
P2=dict(where=word('where','ere 这块要记住','后面这三个字母，和平常的读法不一样，要记住。',[1]),
 **{'from':word('from','o 这块要记住','中间写的是 o，读音和平常不一样，要记住。',[2])},
 about=word('about','ou 读一个音','o 和 u 在一起，读一个音。',[2]),
 UK=word('UK'),China=word('China','C 要大写','国家的名字，第一个字母要大写。',[0]),
 Canada=word('Canada','三个 a，C 要大写','里面有三个 a，一个也别漏。',[1,3,5]),
 USA=word('USA','U S A 都大写','三个字母都要大写。',[0,1,2]),
 today=word('today','o 这块要记住','前面的 o 读得很轻，写的时候别忘了它。',[1]),
 student=word('student','中间 u，末尾 nt','中间是一个 u，末尾是 n 和 t，别漏掉。',[2,5,6]).replace('[[0, [2, 5, 6, 9, 12, 13]]]','[[0, [2, 9]], [1900, [5, 6, 12, 13]]]'))
end=[]
for i,(w,a) in enumerate((('from','第一个词。一边念，一边写。'),('today','第二个词。'))):
    n=len(W[w]); t=T[w]['t']; s=(['最后来默写两个词。请拿出纸和笔。'] if i==0 else [])+[a,say(w),T[w]['k'],'（你来写）长']
    end.append(N({'t':'py','w':w,'wr':0,'noi':1,'say2':'在纸上写一写','fl':[[[0,[99]]]]*(len(s)-1)+[[[0,[2*n]]]]},s,{'s':('最后默写两个词。' if i==0 else '')+a,**({'c':'默写'} if i==0 else {})}))
    end.append(N({'t':'py','w':w,'fl':[[],al(w)]+([[]] if i else [])},['写完了，打开对一对。',say(w)]+(['写对了，给自己画一颗星。写错了，看一眼，再写一遍。'] if i else []),{'s':'写完了，打开对一对。','f':'happy'}))
