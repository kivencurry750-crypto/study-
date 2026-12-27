# 英语第二单元 Part A 讲稿和录音清单的源文件。改台词只改这里，再运行一次。做法照第一单元 做PartB讲稿.py
# 汤=汤圆 Zephyr，包=包子 Leda（读女孩），男=Puck（读男孩），等=留时间给孩子，拼=单音拼接
import re
L=[]; n={'a':0,'t':0,'p':0}; cur='a'; sent={}
SHOW=lambda p:p.replace('ɫ','l')
def h(x): L.append(('#',x))
def a(who,txt,pic,brd=''):
    n[cur]+=1; L.append((f'{cur}{n[cur]:02d}',who,txt,pic,brd))
def w(txt,pic='话筒亮',brd='轮到你读'): L.append(('—','等',txt,pic,brd))
def say(q,s,z,pic):
    b=f'{s}<br>{z}' if z else s
    if s in sent:
        q0=[x for x in L if x[0]==sent[s]][0][1]; L.append((sent[s],q0,s,'重用录音，'+pic,b))
    else: a(q,s,pic,b); sent[s]=L[-1][0]
LONG='It has a long body and short legs.'; TAIL='It has long ears and a short tail.'
# 词, 意思, 单音, 分块, 提醒|单音|板书, 引出句子的话, 谁读, 句子, 意思, 画面
W=[
('has','看这只小狗，它有长长的身体。说它有什么，就用 has。',[('h','h'),('a','æ'),('s','z')],[('h','h'),('as','æz')],'末尾的 s，在这里读这个音，嗓子要出声。|z|s 读 /z/','听男孩说说这只小狗的样子。','男',LONG,'它有长长的身体和短短的腿。','第 16 页上图，圈出小狗'),
('long','小狗的身体长长的。long，长的。',[('l','l'),('o','ɔː'),('ng','ŋ')],[('l','l'),('ong','ɔːŋ')],'末尾的 n、g 在一起，声音从鼻子里出来，读这个音。|ŋ|ng 读 /ŋ/','有只猫，尾巴也很长。','汤','His tail is long.','他的尾巴很长。','小狗的身体从头到尾画一条线'),
('body','看小狗长长的身子，这一段就是身体。body，身体。',[('b','b'),('o','ɑː'),('d','d'),('y','i')],[('bo','bɑː'),('dy','di')],'末尾的 y，读这个音，要短一点。|i|y 读 /i/','再听一遍，找一找 body。','男',LONG,'它有长长的身体和短短的腿。','小狗的身体亮起来'),
('short','身体长长的，腿却短短的。short，短的。',[('sh','ʃ'),('or','ɔːr'),('t','t')],[('sh','ʃ'),('ort','ɔːrt')],'中间的 o、r 在一起，读这个音。|ɔːr|or 读 /ɔːr/','那只猫的腿也很短。','汤','His legs are short.','他的腿很短。','一长一短两条线比一比'),
('leg','小狗有四条腿。leg，腿。',[('l','l'),('e','e'),('g','g')],[('l','l'),('eg','eg')],'不止一条腿，后面要加 s，leg 变成 legs。||一条 leg<br>几条 legs','听一听，句子里是 leg，还是 legs？','汤','His legs are short.','他的腿很短。','小狗的腿一条一条亮'),
('right','别人说对了，就可以说 right。right，对的。',[('r','r'),('igh','aɪ'),('t','t')],[('r','r'),('ight','aɪt')],'中间的 i、g、h 在一起，g 和 h 不出声，读这个音。|aɪ|igh 读 /aɪ/<br>gh 不出声','小狗的主人这样回答。','男',"Yes, that's right.",'对，说得没错。','小狗的主人点点头，旁边一个对钩'),
('fat','请翻到课本第十七页，看这只猫，圆滚滚的。fat，胖的。',[('f','f'),('a','æ'),('t','t')],[('f','f'),('at','æt')],'','一会儿要学一首歌谣，里面有只猫，又老又胖。','汤',"He's old and fat,",'他又老又胖，','第 17 页，圈出胖猫'),
('thin','旁边这只狗，瘦瘦的。thin，瘦的。',[('th','θ'),('i','ɪ'),('n','n')],[('th','θ'),('in','ɪn')],'t 和 h 在一起，舌尖轻轻伸到牙齿中间，往外吹气。|θ|th 读 /θ/，咬舌尖，吹气','一只胖，一只瘦，连起来读。','汤','fat, thin','胖的，瘦的','圈出瘦狗，再和胖猫并排'),
('slow','乌龟爬得慢慢的。slow，慢的。',[('s','s'),('l','l'),('ow','oʊ')],[('sl','sl'),('ow','oʊ')],'o 和 w 在一起，读这个音，嘴巴由大变小。|oʊ|ow 读 /oʊ/','那首歌谣里的猫，走路也很慢。','汤',"And he's also very slow.",'而且他也很慢。','圈出乌龟，乌龟慢慢爬一小段'),
('love','非常非常喜欢，就用 love。love，爱。',[('l','l'),('o','ʌ'),('ve','v')],[('l','l'),('ove','ʌv')],'末尾的 e 不出声。o 在这里读这个音。|ʌ|o 读 /ʌ/<br>e 不出声','这个女孩很爱她的兔子。','包','I love my rabbit.','我爱我的兔子。','女孩抱着兔子，一颗心'),
('tail','兔子后面，有一条短短的尾巴。tail，尾巴。',[('t','t'),('ai','eɪ'),('l','ɫ')],[('t','t'),('ail','eɪɫ')],'中间的 a、i 在一起，读这个音。|eɪ|ai 读 /eɪ/','听她介绍兔子的耳朵和尾巴。','包',TAIL,'它有长长的耳朵和短短的尾巴。','圈出兔子尾巴'),
]
h('视频一　New words（Part A，11 个词，约 6 分钟）')
a('汤','同学们好，我是汤圆老师！今天学第二单元 Part A 的十一个单词，学会了，再去看课文。','11 张单词卡一起出现，再收起来','11 个词')
a('汤','请打开课本第十六页。','课本第 16 页','Page 16')
for (wd,mean,ph,ch,tip,lead,who,s,zh,pic) in W:
    h('　'+wd)
    a('汤',mean,pic,wd); a('汤',wd+'.','单词变大',wd)
    L.append(('重用','汤','来，拼一拼。','单词按块分开',' ｜ '.join(c for c,_ in ch)))
    L.append(('—','拼','，'.join('/'+SHOW(p)+'/' for _,p in ph),'念到哪个音，哪个字母亮',' '.join(f'{x} /{SHOW(p)}/' for x,p in ph)))
    a('汤','，'.join('〔'+c+' /'+SHOW(p)+'/〕' for c,p in ch)+f'，{wd}.','先一块一块亮，再合成整词',' ＋ '.join(c for c,_ in ch)+' ＝ '+wd)
    w(f'孩子读 {wd}','话筒亮，留 2 秒')
    if tip:
        t,p,b=(tip.split('|')+['',''])[:3]; a('汤',t,'相关字母标红'+(f'，话说完接单音 /{p}/' if p else ''),b)
    a('汤',lead,'胖猫和瘦狗两张照片并排，先不写词' if wd=='thin' else '换成课本句子的图，画里先不写句子')
    say(who,s,zh,'胖猫和瘦狗的照片，读到哪个词哪张亮' if wd=='thin' else '歌谣里那只猫的图，句中单词标红' if who=='汤' else '谁说话谁张嘴，句中单词标红')
    if wd=='leg': a('汤','是 legs，因为猫有四条腿。','legs 的 s 标红，四条腿依次亮','legs')
    w('孩子读这两个词' if wd=='thin' else '孩子读这一句','留够读一遍的时间')
h('　连读一遍')
a('汤','十一个词都学完了，我们连起来读一遍。','11 张卡排成三行')
L.append(('重用','汤','11 个词依次读，每个词后留 1 秒','读到哪张哪张亮',''))
a('汤','读得真好！先去看课文，看完课文再去打卡吧！','汤圆挥手','看完啦！')

cur='t'
h("视频二　Let's talk & Let's learn（Part A，约 7 分钟）")
h('　Listen and chant　第 15 页')
a('汤','同学们好，我是汤圆老师！第二单元叫 Expressing yourself，学着说出自己的想法和心情。请打开课本第十五页，先读一首歌谣。','第 14、15 页跨页，标单元名','Expressing yourself<br>表达自己')
C1=[('You are happy.','你很快乐。'),('Jump and dance.','跳一跳，跳支舞。'),('Smile and sing.','笑一笑，唱首歌。'),('Love makes you happy,','爱让你快乐，'),('And love is everything!','爱就是一切！')]
for i in (0,1,0,2,3,4): say('汤',*C1[i],'歌谣这一行亮，小朋友跟着做动作')
a('汤','再来一遍，我读一句，你跟一句，边读边做动作。','六句按课本排好，每句后留跟读时间')
h("　Let's talk　第 16 页")
a('汤','翻到第十六页。How do we describe things? 我们怎样说出一样东西的样子？看，两个男孩在路上遇见了，中间有只小狗。先完整地听一遍。','第 16 页两幅图完整放好','How do we describe things?<br>怎样说出它的样子？')
D=[('Your dog is cute.','你的狗真可爱。','绿衣服男孩张嘴'),(LONG,'它有长长的身体和短短的腿。','绿衣服男孩张嘴，小狗亮'),("Yes, that's right.",'对，说得没错。','紫衣服男孩张嘴'),('Do you like dogs?','你喜欢狗吗？','紫衣服男孩张嘴'),('Yes, I do.','是的，我喜欢。','绿衣服男孩张嘴'),('Dogs are friendly.','狗很友好。','绿衣服男孩张嘴'),('They can help us too.','它们还能帮助我们。','绿衣服男孩张嘴，想象泡里的警犬亮')]
for s,z,p in D: say('男',s,z,p)
a('汤','听完了，我们一句一句看。绿衣服的男孩先夸小狗，再说它的样子。','回到上图')
say('男',*D[0]); say('男',*D[1])
a('汤','cute，可爱的。说一只小狗有什么，用 It has。先说身体 a long body，再说腿 short legs。','先标 It has，再依次标 a long body、short legs，小狗身上对应的地方亮','It has a long body and short legs.<br>它有……')
a('汤','说自己有什么，用 have，I have a dog。说它有什么，have 要变成 has，It has。','上下两行，have 和 has 标红','I have …　我有……<br>It has …　它有……')
w('孩子读 It has a long body and short legs.')
say('男',*D[2])
a('汤','对方说对了，就回答 That\'s right。','紫衣服男孩点头',"That's right. 说得对。"); w('孩子读')
say('男',*D[3]); say('男',*D[4])
a('汤','问别人喜不喜欢，用 Do you like 开头。喜欢，就回答 Yes, I do。不喜欢，就说 No, I don\'t。','两个回答上下排开','Do you like …? 你喜欢……吗？<br>Yes, I do.　No, I don\'t.'); w('孩子读一问一答')
say('男',*D[5]); say('男',*D[6])
a('汤','friendly，友好的。看男孩想到的这只狗，它在闻箱子，身上写着警犬。它能帮助我们，help us。','想象泡放大，点警犬背上的字','friendly 友好的<br>help us 帮助我们'); w('孩子读两句')
h('　Describe and choose　第 16 页')
a('汤','再看下面，Describe and choose，说一说，选一选。一个人说样子，另一个人猜是谁。你也来猜。','五只动物排好：兔子、金鱼、猴子、狐狸、熊猫','Describe and choose')
say('男',"It's orange.",'它是橙色的。','男孩张嘴，动物都不亮')
a('汤','橙色的有两只，金鱼和狐狸。接着往下听。','金鱼和狐狸亮')
say('男','It has a long tail and big ears.','它有长长的尾巴和大大的耳朵。','男孩张嘴。停 3 秒')
say('包',"It's the fox.",'是狐狸。','女孩张嘴，狐狸亮，尾巴和耳朵各圈一下')
a('汤','猜对了！先说颜色，再说身上有什么。兔子呢？你来说一说。','只留兔子。先不出答案，停 4 秒',"It's ______.<br>It has ______.")
a('汤',"可以这样说，It's white. It has long ears and a short tail.",'兔子的耳朵和尾巴依次亮',"It's white.<br>It has long ears and a short tail.")
h("　Let's learn　第 17 页")
a('汤','翻到第十七页。黑板上写着 Pet Show，宠物展。有四只小动物来了，看着图读一读。','第 17 页黑板和四张照片','Pet Show 宠物展')
for x,z in [('long','长的'),('short','短的'),('fat','胖的'),('thin','瘦的'),('slow','慢的')]: L.append(('重用','汤',x+'.','重用视频一的单词录音，对应照片亮',f'{x} {z}'))
a('汤','听，这个女孩在介绍她的兔子。','女孩和兔子照片')
say('包','I love my rabbit.','我爱我的兔子。','女孩张嘴'); say('包',TAIL,'它有长长的耳朵和短短的尾巴。','兔子的耳朵、尾巴依次亮')
a('汤','两只耳朵，用 ears。一条尾巴，用 a tail。long 和 short，都放在前面。','ears 的 s 和 a tail 的 a 标红','long ears　长长的耳朵<br>a short tail　短短的尾巴'); w('孩子读两句')
h('　Listen and chant　第 17 页')
a('汤','最后读一首歌谣，说的是一只老猫。听一听，他长什么样？','歌谣和猫的图')
C2=[('I have a cat.','我有一只猫。'),("He's old and fat,",'他又老又胖，'),("And he's also very slow.",'而且他也很慢。'),('His tail is long.','他的尾巴很长。'),('His legs are short.','他的腿很短。'),("But I love him, don't you know?",'可是我很爱他，你知道吗？')]
for s,z in C2: say('汤',s,z,'这一行亮，猫做对应的样子')
a('汤','猫又老、又胖、又慢，可是小主人还是很爱他。再来一遍，我读一句，你跟一句。','六句按课本排好，每句后留跟读时间')
a('汤',"今天学会了用 It has 说出小动物的样子，还会问 Do you like dogs。去看 Let's spell 吧！",'两句话依次出现，再清板','It has a long body and short legs.<br>Do you like dogs?<br>看完啦！')

cur='p'
h("视频三　Let's spell（Part A，约 4 分钟）")
h('　Listen, repeat and chant.　第 18 页')
a('汤','同学们好，我是汤圆老师！请打开课本第十八页，Let\'s spell。有些短短的词，里面只有一个 e，放在末尾。它读什么音呢？','第 18 页，标 -e',"Let's spell<br>-e")
a('汤','he, she, we. 这三个词，都只有一个 e，在最后面。你听，它读这个音。','三个词上下排，读到哪个哪个亮，e 标红，话说完接单音 /iː/','he　she　we<br>e 读 /iː/')
C3=[('He likes to run.','他喜欢跑步。'),('She likes to jump.','她喜欢跳。'),('We sing and dance.','我们唱歌跳舞。'),('Be happy and have fun!','开开心心，玩个痛快！')]
a('汤','看图听一首歌谣。跑步的男孩是 he，跳绳的女孩是 she，大家一起，就是 we。','图上依次亮跑步的男孩、跳绳的女孩、前面四个小朋友','he 他　she 她　we 我们')
for s,z in C3: say('汤',s,z,'这一行亮，开头那个词的 e 标红，图上对应的人动')
a('汤','再来一遍，我读一句，你跟一句。','四句排好，每句后留跟读时间')
h('　拼一拼')
a('汤','会读这个 e，这五个词就都能拼出来。','五张词条：be he me she we，e 标红','be　he　me　she　we')
for wd,ph in [('be',[('b','b'),('e','iː')]),('he',[('h','h'),('e','iː')]),('me',[('m','m'),('e','iː')]),('she',[('sh','ʃ'),('e','iː')]),('we',[('w','w'),('e','iː')])]:
    L.append(('—','拼','，'.join(f'/{p}/' for _,p in ph),'字母一个一个亮',' ＋ '.join(x for x,_ in ph)))
    a('汤',wd+'.','合成整词',wd); w('孩子读 '+wd)
h('　Read, listen and number.　第 18 页')
a('汤','拿出笔，听我读，按先后写上一到五。准备好了吗？','五张词条，方框空着','Read, listen and number.')
for x in ('me','she','be','we','he'): L.append(('重用','汤',x+'.','重用上面的单词录音，每个读两遍，词条不亮，后面留 3 秒',''))
a('汤','对一对。第一个，me。第二个，she。第三个，be。第四个，we。第五个，he。','说到哪个，哪个方框填上数字','be 3　he 5　me 1　she 2　we 4')
a('汤','老师上课放的录音，先后可能不一样，要听老师的。','五张词条不动')
h('　Listen, circle and write.　第 18 页')
a('汤','再看下面四幅画。上面有两个 e。左边的 e，像 leg 里那样读，短短的。','两个 e 左右排开，左边亮，话说完接单音 /e/','e　leg /e/')
a('汤','右边这个，放在末尾，像 he 里那样读，长长的。','右边亮，话说完接单音 /iː/','e　leg /e/　　-e　he /iː/')
Q=[('三个小朋友在唱歌，说“我们”，是哪个词？圈哪个 e？','we','we，我们。e 在末尾，圈右边这个。','第一幅：三个小朋友唱歌'),('男孩指着远处的人，说“他”，是哪个词？','he','he，他。也圈右边这个。','第二幅：男孩指着远处的男人'),('第三幅是一张床，bed。听一听，e 在中间，还是在末尾？','bed','bed，床。e 在中间，圈左边这个。','第三幅：床'),('第四幅，火烈鸟站着，长长的是什么？','leg','leg，腿。e 在中间，圈左边这个。','第四幅：火烈鸟，圈出腿')]
for q,x,ans,pic in Q:
    a('汤',q,pic+'。停 4 秒','e　　-e'); 
    a('汤',ans,'圈出对的 e，词写进四线格',x)
a('汤','he、she、we，只有一个 e，在末尾，读得长。e 在中间，bed、leg，读得短。去打卡吧！','两组词上下排开，再清板','he　she　we　/iː/<br>bed　leg　/e/<br>看完啦！')

R={'汤':'汤圆','包':'包子（读女孩）','男':'男声（读男孩）','等':'等孩子','拼':'单音拼接'}
o='# 英语第二单元 Part A 讲稿\n\n三年级下册 · 第 14～18 页。由 `做PartA讲稿.py` 生成，改台词改那里。照 `技能包/英语.md`。\n\n编号是 `重用` 或前面出现过的，用已有录音，不再录。单词视频不写字，不介绍怎么记。\n第 15 页 Listen and sing 的歌词在课本第 78 页，没有曲子录音，先不做。第 14 页的大问题、第 15 页 Look and think 的两个问题，是上课看图讨论用的，没有标准答案，视频不讲，放到打卡“说一说”里再问。第 18 页 number 的先后和四幅画的词，课本没有写答案：先后是我们自己排的，四个词是看图定的。\n\n课本对照：第 15 页歌谣、第 16 页对话和猜动物、第 17 页看图和歌谣在视频二。第 16、17 页的 11 个词在视频一。第 18 页在视频三。\n'
for r in L:
    if r[0]=='#': o+=('\n### '+r[1].strip() if r[1].startswith('　') else '\n## '+r[1])+'\n\n| 编号 | 谁说 | 台词 | 画面 | 板上的字 |\n|---|---|---|---|---|\n'
    else: o+=f'| {r[0]} | {R[r[1]]} | {r[2].replace("|","／")} | {r[3]} | {r[4]} |\n'
o=re.sub(r"(## 视频[二三][^\n]*\n)\n\| 编号[^\n]*\n\|---[^\n]*\n(?=\n###)",r'\1',o)
open('PartA_讲稿.md','w',encoding='utf-8').write(o)
seen=[]; [seen.append(r) for r in L if re.match(r'[atp]\d',r[0]) and r[0] not in [x[0] for x in seen]]
V={'汤':'汤圆 Zephyr','包':'包子 Leda','男':'男声 Puck'}
D='/Users/yulan/协作/三下预习/'
old=open(D+'施工方案/第一单元/英语/录音清单_PartB.txt',encoding='utf-8').read(); puck='\n'.join(l for l in old.split('\n') if l.startswith('男声 Puck'))
q=f'''英语第二单元 Part A 录音清单。汤圆用 Zephyr，和 {D}英语视频新录/v81.mp3 同一个声音、一样响、一样的格式。包子用 Leda。男声用 Puck。
每句一个 mp3，文件名就是编号，放进 {D}施工方案/第二单元/英语/录音/ 。别的文件一个都不动。
只念冒号后面的字，不改、不加、不漏。中文稍慢；英文用标准美音，慢而清楚，不拖长。
中文句子里单独的英文字母念字母名。〔 〕里是单词的一块，后面斜线里是它的音标：只按音标念这一块，不念字母名，不念斜线。每一块之间停一下，最后读整个单词。
has 念 /hæz/。long 念 /lɔːŋ/。body 念 /ˈbɑːdi/。thin 开头咬舌尖，念 /θɪn/，不念 sin。“长长的”cháng，“长什么样”zhǎng，“圆滚滚”yuán gǔn gǔn，“一团”yì tuán。
{puck}

'''+''.join(f'{r[0]}（{V[r[1]]}）：{r[2]}\n' for r in seen)
need=[]; [need.append(p) for x in W for _,p in x[2] if p not in need]
have='æ f t ər uː n eɪ b m w ə k s iː er i d r h g ɜːr ɫ l ɔɪ ʊ ɪ ŋ ʃ v ʌ'.split()
SY=[('z','z','has 末尾的音，嗓子要出声，念大约 1 秒'),('aw','ɔː','long 中间的音，念大约 1 秒'),('ah','ɑː','body 里第一个元音，嘴巴张大，念大约 1 秒'),('or','ɔːr','short 中间的音，要卷舌，念大约 1 秒'),('e','e','leg 中间的音，也是 bed 中间的音，短'),('igh','aɪ','right 中间的音，也是 I 的音'),('th','θ','thin 开头的音，舌尖放在牙齿中间，只有气声，念大约 1 秒'),('ow','oʊ','slow 末尾的音')]
assert set(need)-set(have)=={x[1] for x in SY}, set(need)-set(have)
q+='\n【单独的音，最容易错】全部汤圆 Zephyr。只发斜线里的这个音，不念字母名，后面不多加“呃”。\n'+''.join(f's_{x}（汤圆 Zephyr）：/{p}/　{t}\n' for x,p,t in SY)
open('录音清单_PartA.txt','w',encoding='utf-8').write(q); print('句',len(seen),n,'单音',len(SY))
