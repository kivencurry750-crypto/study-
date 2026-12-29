# 生成 做页面/打卡/一单元内容.js、录音清单、配图清单。改内容改这里，再重跑。
import re,json,os
B='/Users/yulan/协作/三下预习/施工方案/第二单元/英语/'
BOY={f'at1_0{i}':f'录音_课文视频男声/at1_0{i}.mp3' for i in (1,2,3,4,5,6)}|{"bt1_02":"录音_课文视频男声/bt1_02.mp3"}
src=open(B+'做页面/打卡/每日内容.js',encoding='utf-8').read()+open(B+'做页面/打卡/素材和图.js',encoding='utf-8').read()
old={}
for m in re.finditer(r'"?en"?: "((?:[^"\\]|\\.)*)",\s*"?zh"?: ["\'](.*?)["\'],\s*"?snd"?: ["\'](.*?)["\'](?:,\s*"?pic"?: ["\'](.*?)["\'])?',src): old.setdefault(m[1].replace('\\"','"'),(m[3],m[4]))
R='录音_一单元/';T='做页面/打卡/一单元图/'
D={
'at1':[("Hi! I'm Zhang Peng. What's your name?",'你好！我是张鹏。你叫什么名字？','a1'),("My name's Amy Green. I'm new here.",'我叫 Amy Green。我是新来的。','a1'),("Me too!",'我也是！','a1'),("Where are you from?",'你来自哪里？','a2'),("I'm from the UK. What about you?",'我来自英国。你呢？','a2'),("I'm from Shandong, China.",'我来自中国山东。','a3')],
'ac1':[('Say "Hello!" and be nice.','说声“你好”，友好一点。','b1'),("A new friend is here.",'来了一位新朋友。','b1'),("Give it a try!",'试一试吧！','b1'),("Wave your hand and be nice.",'挥挥手，友好一点。','b2'),("A new friend is here.",'来了一位新朋友。','b2'),("Don't be shy!",'别害羞！','b2'),("We are friends. We like to play.",'我们是朋友。我们喜欢一起玩。','b3'),("A boy from China, a girl from the UK.",'一个中国男孩，一个英国女孩。','b4'),("Students from Canada and the USA.",'来自加拿大和美国的学生。','b5'),("We are friends. We like to play.",'我们是朋友。我们喜欢一起玩。','b3')],
'al1':[("We have two new friends today.",'今天我们有两位新朋友。','c1'),("Hi! I'm Amy. I'm from the UK.",'你好！我是 Amy。我来自英国。','c1'),("What's your name?",'你叫什么名字？','a1'),("Where are you from?",'你来自哪里？','a2'),("How old are you?",'你几岁了？','c2')],
'ls1':[("My name is Jake.",'我叫 Jake。','d1'),("I like my name.",'我喜欢我的名字。','d1'),("I can make a cake.",'我会做蛋糕。','d2'),("Hello, Jake.",'你好，Jake。','d3'),("My name is Dave.",'我叫 Dave。','d3'),("Let's play a game.",'我们玩个游戏吧。','d4')],
'bt1':[("Let me help. After you!",'我来帮忙。您先请！',''),("Thank you.",'谢谢你。','=u1b02'),("You're welcome.",'不客气。',''),("Who's that girl?",'那个女孩是谁？',''),("That's our new neighbour, Amy.",'那是我们的新邻居，Amy。','')],
'bl1':[("Hi, Zhang Peng!",'你好，张鹏！','e1'),("Who's that man?",'那个男人是谁？','e1'),("That's my new neighbour, Mr Lin.",'那是我的新邻居，林先生。',''),("The man is my neighbour.",'那位先生是我的邻居。','e2'),("Nice to see you.",'见到你真高兴。',''),("The boy is my neighbour.",'那个男孩是我的邻居。',''),("Nice to see you too.",'见到你我也很高兴。','=u1b06'),("The woman is my neighbour.",'那位女士是我的邻居。','e3'),("How are you today?",'你今天好吗？','e3'),("The girl is my neighbour.",'那个女孩是我的邻居。','e4'),("Let's go out and play!",'我们出去玩吧！','')],
'br1':[("Mike is my classmate.",'Mike 是我的同班同学。','f1'),("He is from Canada.",'他来自加拿大。','f1'),("Zhang Peng is my classmate.",'张鹏是我的同班同学。','f2'),("He is my neighbour too.",'他也是我的邻居。','f2'),("Miss White is my English teacher.",'怀特老师是我的英语老师。','f3'),("She is very nice.",'她人非常好。','f3'),("Mum, I like my new school.",'妈妈，我喜欢我的新学校。','f4')],
'c1b':[("Hello! I'm from Thailand.",'你好！我来自泰国。','=c2'),("Thank you.",'谢谢你。','=c3'),("Hi! I'm Mary. I'm from the USA.",'你好！我是 Mary。我来自美国。','=mary'),("Nihao! I'm Linlin.",'你好！我是林林。','=linlin'),("I'm Malee. I'm from Thailand.",'我是 Malee。我来自泰国。','g1'),("Hello! I'm Amy. I'm from the UK.",'你好！我是 Amy。我来自英国。','g2'),("Hi! I'm Mike. I'm from Canada.",'你好！我是 Mike。我来自加拿大。','g3'),("What's this boy's name?",'这个男孩叫什么名字？','g3'),("Where is he from?",'他来自哪里？','g3'),("He's from Canada.",'他来自加拿大。','g3'),("Where is she from?",'她来自哪里？','=mary')],
'c1c':[("Zoom, look! This book is so cool!",'Zoom，快看！这本书太酷了！','h1'),("Welcome to Russia! Where are you from?",'欢迎来俄罗斯！你们来自哪里？','h2'),("We're from China.",'我们来自中国。','h2'),("Hello! I'm Zip. What's your name?",'你好！我是 Zip。你叫什么名字？','h3'),("Hi! I'm Ra. Nice to meet you.",'你好！我是 Ra。很高兴认识你。','h3'),("Bear, who's that?",'大熊，那是谁？','=r3'),("Look! Pandas! We're back in China!",'看！大熊猫！我们回到中国啦！','=r4'),("What a trip!",'多棒的旅行啊！','h4'),("What fun!",'真好玩！','h4'),("She's Mary.",'她是 Mary。','=mary')]}
W=[('where','weə(r)','adv.','在哪里；到哪里'),('from','frɒm','prep.','（表示来源）来自，从……来'),('about','əˈbaʊt','adv.','大约；左右'),('UK','ˌjuː ˈkeɪ','n.','英国'),('China','ˈtʃaɪnə','n.','中国'),('Canada','ˈkænədə','n.','加拿大'),('USA','ˌjuː es ˈeɪ','n.','美国'),('today','təˈdeɪ','adv.','今天'),('teacher','ˈtiːtʃə(r)','n.','教师'),('student','ˈstjuːdnt','n.','学生')]
rec=[];S1={};by={}
def pic(p,en):
    if p.startswith('='):
        q=p[1:]; return ('做页面/打卡/课文图/' if q[0]=='u' else '做页面/打卡/复习图/')+q+'.jpg'
    return T+p+'.jpg'
for k,L in D.items():
    S1[k]=[]
    for i,(en,zh,p) in enumerate(L,1):
        o=old.get(en)
        if o: snd=o[0]
        elif en in by: snd=by[en]
        else: snd=R+f'{k}_{i:02}.mp3';by[en]=snd;rec.append((f'{k}_{i:02}',en))
        snd=BOY.get(f'{k}_{i:02}',snd)   # 张鹏用课文视频里的男声
        S1[k].append(dict(en=en,zh=zh,snd=snd,pic=pic(p,en) if p else o[1]))
A=[]
for w,py,pos,full in W:
    A.append(dict(w=w,py=py,pos=pos,full=full,snd=R+f'w_{w}.mp3'));rec.append((f'w_{w}',f'{w}（/{py}/）'))
for w,py in(('cake','keɪk'),('name','neɪm'),('make','meɪk'),('game','ɡeɪm'),('date','deɪt'),('hate','heɪt'),('cat','kæt'),('dad','dæd'),('hat','hæt')): rec.append((f'w_{w}',f'{w}（/{py}/）'))
open(B+'做页面/打卡/一单元内容.js','w',encoding='utf-8').write('// 由 做十四天内容.py 生成，不要手改\nconst S1='+json.dumps(S1,ensure_ascii=False,indent=1)+';\nconst U1A_WORDS='+json.dumps(A,ensure_ascii=False,indent=1)+';\n')
os.makedirs(B+R,exist_ok=True);os.makedirs(B+T,exist_ok=True)
H=open(B+'录音清单_打卡2到7.txt',encoding='utf-8').read().split('\n\n')[0].replace('录音_打卡2到7','录音_一单元').replace('u1b01.mp3','at1_01.mp3')
open(B+'录音清单_一单元.txt','w',encoding='utf-8').write(H+'\nUK 读两个字母，USA 读三个字母。where、teacher 末尾的 r 不卷舌。\n\n'+'\n'.join(f'{a}：{b}' for a,b in rec)+'\n')
pics=sorted({x['pic'][len(T):-4] for L in S1.values() for x in L if x['pic'].startswith(T)})
print('句子',sum(map(len,S1.values())),'要录',len(rec),'要画',len(pics),pics)
for L in S1.values():
    for x in L:
        if not x['snd'].startswith(R) and not os.path.exists(B+x['snd']): print('缺声',x)
        if not x['pic'].startswith(T) and not os.path.exists(B+x['pic']): print('缺图',x)

# 最后把句子换成视频原声（kevin 2026-12-29）
_p=B+'做页面/打卡/一单元内容.js';_t=open(_p,encoding='utf-8').read()
for _a,_b in json.load(open(B+'做页面/打卡/视频原声对应.json',encoding='utf-8')).items(): _t=_t.replace(_a,_b)
open(_p,'w',encoding='utf-8').write(_t)
