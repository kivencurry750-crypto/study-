# -*- coding: utf-8 -*-
# 英语 Part C 讲稿和录音清单的源文件。改台词只改这里，再运行一次。汤=汤圆 Zephyr，包=包子 Leda，男=Puck，等=留时间给孩子
L=[]; n={'c':0,'r':0}; cur='c'; seen={}
def h(x): L.append(('#',x))
def a(q,t,pic,brd=''):
    if (q,t) in seen: L.append((seen[q,t],q,t,'重用录音。'+pic,brd)); return
    n[cur]+=1; k=f'{cur}{n[cur]:02d}'; seen[q,t]=k; L.append((k,q,t,pic,brd))
def w(t,pic=''): L.append(('—','等',t,pic,'轮到你读'))
def e(q,s,z,pic='气泡和说话的人亮'): a(q,s,pic,f'{s}<br>{z}')
h('视频一　Project（第 22～23 页，约 5 分钟）')
a('汤','同学们好，我是汤圆老师！请打开课本第二十二页。这节课，我们画思维导图，说说和宠物、朋友的友谊。','课本第 22 页标题亮','Project: Make mind maps of how we show friendship<br>画思维导图，说说友谊')
a('汤','第一题要听录音打勾，等上课听了录音再做。先看第二题，说说自己的宠物。','第一题变淡，写“上课听录音再做”，移到第二题','pet 宠物')
h('　Think about your pets or friends. Choose some words and talk in pairs.　第 22 页，说宠物')
a('汤','I have a pet friend.','金色的小狗、兔子和乌龟亮','I have a pet friend.<br>我有一个宠物朋友。')
a('汤','吴斌斌问 Mike 有没有宠物。听，他们怎么说？','吴斌斌和 Mike 的头像放大，旁边是金色的小动物')
e('男','Do you have a pet?','你有宠物吗？','吴斌斌张嘴')
e('男','Yes, I have a dog.','有，我有一只狗。','Mike 张嘴，狗亮')
e('男',"It's thin.",'它瘦瘦的。','Mike 张嘴，狗亮')
e('男','It has a long body.','它有长长的身体。','Mike 张嘴，狗的身体亮')
e('男','I like it.','我喜欢它。','Mike 张嘴，一颗心')
a('汤',"先说有什么宠物，用 I have。说它是什么样，用 It's。说它身上有什么，用 It has。",'三个开头一行一行亮，各连着狗的一处',"I have … 我有……<br>It's … 它是……<br>It has … 它有……")
a('汤','下面的词都可以用。big, fast, fat, long, short, slow, small, tall, thin.','九个词排成三行，读到哪个哪个亮','big 大的　fast 快的　fat 胖的<br>long 长的　short 短的　slow 慢的<br>small 小的　tall 高的　thin 瘦的')
a('汤','你来说说乌龟。它爬得快还是慢，腿长还是短？','只留乌龟，九个词缩小放在旁边，停 4 秒',"It's ______.<br>It has ______ legs.")
a('汤',"It's slow. It has short legs.",'乌龟慢慢爬，腿亮',"It's slow. 它慢慢的。<br>It has short legs. 它有短短的腿。"); w('孩子读两句','话筒亮，两句留在板上')
h('　Think about your pets or friends. Choose some words and talk in pairs.　第 22 页，说朋友')
a('汤','再来说说好朋友。好朋友在一起，会做些什么？','粉色的好朋友图放大，唱歌的一对和打伞的一对依次亮')
a('汤','I am a good friend.','粉色的好朋友图亮','I am a good friend.<br>我是一个好朋友。')
e('男','Do you listen to your friend with care?','你会认真听朋友说话吗？','吴斌斌张嘴')
e('男','Yes, I do.','会的。','Mike 张嘴')
e('男','Do you often play together?','你们常常一起玩吗？','吴斌斌张嘴')
a('汤','with care，认真地，用心地。together，一起。第二个问题，Mike 没有说答案，留给你来答。','with care 和 together 依次标红，Mike 的气泡是三个点','with care 认真地<br>together 一起')
w('孩子回答 Yes, I do. 或 No, I don\'t.','话筒亮，两个回答都摆出来')
a('汤','好朋友能一起做这六件事。我读一个，你跟一个，边读边做动作。','六件事的小图排成两行','')
for s,z in [('draw a picture','画一幅画'),('listen with care','认真听'),('make a birthday card','做一张生日贺卡'),('play together','一起玩'),('share my toys','分享我的玩具'),('sing and dance','唱歌跳舞')]: e('汤',s,z,'对应的小图亮，后面留跟读时间')
h('　Use activity 2 to help make your mind maps.　第 23 页')
a('汤','翻到第二十三页，来画思维导图。就是把一件事写在中间，再连出几条线，写上想到的话。','第 23 页两张空的图','mind map 思维导图')
a('汤','第一张，说宠物。我们用 Mike 的小狗试一试，先写 I have a dog。','第一张图放大，a dog 飞进左边的框','I have a dog.')
a('汤',"再连三条线。It is thin. It has a long body. We often play together.",'三条线依次画出来，词依次飞进框','It is thin.<br>It has a long body.<br>We often play together.')
a('汤','第二张，中间写着 Ways to show friendship，表达友谊的办法。第一个框里有数字一，就是刚才六件事里的第一件，画一幅画。','第二张图放大，1 亮，连到 draw a picture','Ways to show friendship<br>表达友谊的办法')
a('汤','还有三个框，你想选哪三件？把前面的数字写进去。','三个空框闪，六件事带着数字排在旁边，停在这里等孩子写','1　__　__　__')
h('　Share your mind maps in class.　第 23 页')
a('汤','画好了，就可以说给同学听。先听吴斌斌说朋友。','吴斌斌的气泡放大')
a('男','John is my friend. We share. We often draw pictures together.','吴斌斌张嘴','John is my friend. We share. We often draw pictures together.<br>John 是我的朋友。我们会分享。我们常常一起画画。')
a('汤','课本上开头是三个点，要换成你朋友的名字。share，分享。','John 标成另一种颜色，再标 share','______ is my friend.<br>share 分享')
w('孩子介绍自己的朋友','话筒亮，句子留在板上')
a('汤','再听 Mike 说他的小狗。','Mike 的气泡放大')
a('男',"I have a dog. It's thin. It has a long body. We often play together.",'Mike 张嘴',"I have a dog. It's thin. It has a long body. We often play together.<br>我有一只狗。它瘦瘦的，有长长的身体。我们常常一起玩。")
a('汤',"课本上 It's 和 It has 后面也是三个点，换成你的宠物的样子。",'两处三个点标成另一种颜色',"I have a ______.<br>It's … It has …")
w('孩子介绍自己的宠物，没有宠物就说喜欢的小动物','话筒亮，句子留在板上')
h('　Self-assessment　第 23 页')
a('汤','这一单元快学完了，看看这四件事，你做得怎么样？点紫色小怪兽，是还需要帮忙。点蓝色的，是大部分会了。点黄色的，是我会了！还不太会的，不要紧，可以回去再看一遍。','先出三个小怪兽和它们的话，再依次出四句，每句旁边三个小怪兽供孩子自己点，不计分','I still need help. 还需要帮忙<br>I can mostly do it. 大部分会了<br>I can do it! 我会了！<br>1. I can describe my pet. 我会说自己的宠物是什么样。<br>2. I can say how I show my love to my family. 我会说自己怎样向家人表达爱。<br>3. I can describe ways people show feelings. 我会说人们表达感情的办法。<br>4. I can read and spell words with "-e". 我会读、会拼末尾是 -e 的词。')
a('汤','后面还有一篇好玩的短文，水果也能变成小动物。我们下个视频见！','汤圆挥手','看完啦！')
cur='r'
h('视频二　Reading time（第 24～25 页，约 5 分钟）')
a('汤','同学们好，我是汤圆老师！请打开课本第二十四页。Be creative! Have fun! 动动脑筋，玩个痛快！','第 24 页标题放大','Be creative! 动动脑筋！<br>Have fun! 玩个痛快！')
a('汤','先完整地听一遍。想一想，水果可以用来做什么？','五个数字圆牌排好，读到哪一段再亮哪一段','水果可以用来做什么？')
S=[('第 1 段',[('汤','We like fruit.','我们喜欢水果。'),('汤','We can have fun with fruit.','我们可以用水果玩。'),('汤','We can make animals with fruit.','我们可以用水果做小动物。'),('包','It has a long body.','它有长长的身体。'),('包','It has a big mouth.','它有大大的嘴巴。'),('包','It has short legs.','它有短短的腿。')]),
('第 2 段',[('汤','We have friends.','我们有朋友。'),('汤','We can make fruit friends too.','我们也可以做水果朋友。'),('包','We dance.','我们跳舞。'),('男','We sing.','我们唱歌。'),('包','We talk.','我们说话。')]),
('第 3 段',[('汤','We can act as fruit.','我们可以扮成水果。'),('汤','We can be tall or short.','我们可以高，也可以矮。'),('汤','We can be fat or thin.','我们可以胖，也可以瘦。')]),
('第 4 段',[('汤','We can also "write" with fruit.','我们还可以用水果“写字”。')]),
('第 5 段',[('汤','We can express our ideas in different ways!','我们可以用不同的办法表达想法！'),('汤','It is fun!','真好玩！')])]
h('　整篇听一遍')
for t,ss in S:
    for q,s,z in ss: e(q,s,z,t+'，这一句亮，'+{'第 3 段':'装扮成水果的小朋友亮','第 5 段':'小朋友跳起来的图亮'}.get(t,'说到的水果图亮'))
a('汤','想到了吗？水果可以用来做什么？','四个空框，每框一个问号，停 4 秒','水果可以用来做什么？')
a('汤','水果可以做小动物，做朋友，可以扮一扮，还能写字。','四段的小图依次亮','做小动物　做朋友<br>扮一扮　写字')
h('　一段一段读')
T=[('先看第一段。长长的蛇，是用什么做的？大嘴巴的，又是什么？','蛇是草莓和香蕉片串起来的。大嘴巴的是鲨鱼，短腿的是小乌龟，都是西瓜做的。with fruit，就是用水果。','with fruit 用水果<br>animal 动物'),
('第二段，水果有了表情，变成朋友。看，它们在做什么？','香蕉皮在跳舞，橙子张着嘴在唱歌，两颗樱桃在说悄悄话。','dance 跳舞　sing 唱歌　talk 说话'),
('翻到第二十五页，看第三段。小朋友穿上了水果和蔬菜的衣服。','act as，就是扮成。tall 和 short 相反，fat 和 thin 相反，中间用 or 连起来。','act as 扮成<br>tall 高　short 矮<br>fat 胖　thin 瘦'),
('第四段。看这些水果排成的字母，你能拼出是什么词吗？','E, X, P, R, E, S, S, express，表达，就是我们这个单元的名字里的词。','express 表达'),
('最后一段，大家高兴得跳了起来。','ideas，想法。different ways，不同的办法。','ideas 想法<br>different ways 不同的办法')]
for (t,ss),(pre,post,brd) in zip(S,T):
    a('汤',pre,t+'的图放大，先不亮句子'+('，停 3 秒' if '？' in pre else ''),t)
    for q,s,z in ss: e(q,s,z,'这一段放大，这一句亮，说到的图动一动')
    a('汤',post,'相关的词依次标红' if t=='第 5 段' else '相关的词标红，对应的图依次亮',brd); w('孩子跟读这一段的句子','话筒亮，这一段的句子留在板上')
h('　想一想')
a('汤','考考你。哪一个水果动物，有大大的嘴巴？','蛇、西瓜鲨鱼、小乌龟三幅图排开，不亮答案，停 4 秒','It has a big mouth.')
a('汤','是中间这只西瓜鲨鱼，嘴巴张得真大！','中间一幅亮，嘴巴圈出来','It has a big mouth.')
a('汤','你也可以和大人一起，用水果做一只小动物，再用 It has 说一说它。做完，去打卡吧！','香蕉和葡萄拼成一只小狗，汤圆挥手','看完啦！')
R={'汤':'汤圆','包':'包子','男':'男声','等':'等孩子'}; V={'汤':'汤圆 Zephyr','包':'包子 Leda','男':'男声 Puck'}
T0='\n\n| 编号 | 谁说 | 台词 | 画面 | 板上的字 |\n|---|---|---|---|---|\n'
o='# 英语第二单元 Part C 讲稿\n\n三年级下册 · 第 22～25 页。由 `做PartC讲稿.py` 生成，改台词改那里。编号再次出现的用同一段录音。\n\n第 22 页第一题 Listen and tick 没有录音和答案，先不讲，写明上课再做。\n'
for i,r in enumerate(L):
    if r[0]=='#': o+=('\n### '+r[1].strip() if r[1][0]=='　' else '\n## '+r[1])+(T0 if L[i+1][0]!='#' else '\n')
    else: o+=f'| {r[0]} | {R[r[1]]} | {r[2]} | {r[3]} | {r[4]} |\n'
open('PartC_讲稿.md','w',encoding='utf-8').write(o)
d={}; [d.setdefault(r[0],r) for r in L if r[0][0] in 'cr']
D='/Users/yulan/协作/三下预习/'
puck='\n'.join(l for l in open('录音清单_PartB.txt',encoding='utf-8').read().split('\n') if l.startswith('男声 Puck'))
q=f'''英语第二单元 Part C 录音清单。汤圆用 Zephyr，和 {D}英语视频新录/v81.mp3 同一个声音、一样响、一样的格式。包子用 Leda。男声用 Puck。
每句一个 mp3，文件名就是编号，放进 {D}施工方案/第二单元/英语/录音/ 。那个文件夹里已有的文件一个都不动。
只念冒号后面的字，不改、不加、不漏。中文稍慢；英文用标准美音，慢而清楚，不拖长。中文句子里单独的英文字母念字母名。
{puck}

'''+''.join(f'{r[0]}（{V[r[1]]}）：{r[2]}\n' for r in d.values())
open('录音清单_PartC.txt','w',encoding='utf-8').write(q); print('Part C 要录',len(d),n)
