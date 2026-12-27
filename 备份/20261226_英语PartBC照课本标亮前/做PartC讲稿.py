# 英语 Part C 讲稿和录音清单的源文件。改台词只改这里，再运行一次。汤=汤圆 Zephyr，包=包子 Leda，男=Puck，等=留时间给孩子
L=[]; n={'p':0,'r':0}; cur='p'; seen={}
def h(x): L.append(('#',x))
def a(q,t,pic,brd=''):
    if (q,t) in seen: L.append((seen[q,t],q,t,'重用录音。'+pic,brd)); return
    n[cur]+=1; k=f'{cur}{n[cur]:02d}'; seen[q,t]=k; L.append((k,q,t,pic,brd))
def w(t,pic=''): L.append(('—','等',t,pic,'轮到你读'))
def e(q,s,z,pic='气泡和说话的人亮'): a(q,s,pic,f'{s}<br>{z}')
h('视频一　Project（第 10～11 页，约 5 分钟）')
a('汤','同学们好，我是汤圆老师！请打开课本第十页。学校有一个美食节，大家要做一张海报。','课本第 10 页标题亮','Project: Make a poster for the food festival<br>做一张美食节海报')
a('汤','第一题要听录音连线，等上课听了录音再做。我们先看第二题，美食节上发生了什么？','第一题变淡，写“上课听录音再做”，移到第二题','What happens at the food festival?')
h('　Look and role-play　第 10 页')
a('汤','John 来到河南的摊位，他想认识摊位上的女孩。听，他怎么说？','第一幅图放大，灯笼上的“河南”亮','')
e('男',"Hi! I'm John. Where are you from?",'你好！我是 John。你来自哪里？')
e('包',"I'm from Henan, China. My name is Linlin.",'我来自中国河南。我叫林林。')
a('汤','林林说来自哪里，先说河南，再说中国。英语里先说小地方，再说大地方。','Henan 和 China 依次标红，图上小圈在大圈里','Henan, China<br>小地方 → 大地方')
w('孩子读林林的两句')
a('汤','再看下一个摊位。这位姐姐来自泰国，英语是 Thailand。她先用泰语说了一句你好。','第二幅图放大，Thailand 亮','Thailand 泰国<br>Sawat di kha! 泰语的“你好”')
e('汤',"Sawat di kha! Hello! I'm from Thailand. Do you like pineapple rice?",'你好！我来自泰国。你喜欢菠萝饭吗？')
e('男','Yes.','喜欢。')
a('汤','pineapple rice，就是菠萝饭。','菠萝饭放大','pineapple rice 菠萝饭')
a('汤','菠萝饭端来了，吴斌斌请 John 先拿。想一想，请别人先，要说哪一句？','第三幅图放大，两个气泡先空着，停 3 秒','______')
e('男','After you.','您先请。','左边男孩的气泡亮')
a('汤','John 应该怎么回答？','停 3 秒','______')
e('男','Thank you.','谢谢你。','John 的气泡亮')
w('孩子和家人分角色读三幅图','三幅图一起出，点哪句读哪句')
h('　Make your poster for the food festival　第 11 页')
a('汤','翻到课本第十一页，看看大家做好的海报。看看他们是怎么介绍自己的。','海报整张放大','Food Festival 美食节')
e('汤',"Hi! I'm Mary. I'm from the USA.",'你好！我是 Mary。我来自美国。','Mary 和汉堡亮')
e('包',"Nihao! I'm Linlin. Welcome to China!",'你好！我是林林。欢迎来中国！','林林和火锅亮')
e('汤',"Sawat di kha! I'm Malee. I'm from Thailand.",'你好！我是 Malee。我来自泰国。','Malee 和菠萝饭亮')
e('包',"Hello! I'm Amy. I'm from the UK.",'你好！我是 Amy。我来自英国。','Amy 和炸鱼薯条亮')
e('男',"Hi! I'm Mike. I'm from Canada.",'你好！我是 Mike。我来自加拿大。','Mike 和枫糖浆亮')
a('汤','林林没有写 I\'m from China，她写的是 Welcome to China，欢迎来中国。','林林那一块放大','Welcome to China! 欢迎来中国！')
w('孩子读这一句')
a('汤','现在轮到你。在纸上画出自己和一种喜欢的食物，再写上你是谁，来自哪里。','空白海报，旁边只留两行开头。暂停按钮亮',"Hi! I'm ______.<br>I'm from ______, China.")
h('　Share your poster in class　第 11 页')
a('汤','海报做好了，拿给同学看，一个问，一个答。问男孩的名字，这样问。','指着海报上的 Mike','')
e('汤',"What's this boy's name?",'这个男孩叫什么名字？','Mike 亮')
a('汤','boy 后面加上撇号和 s，boy\'s，就是男孩的。','boy\'s 标红',"boy 男孩<br>boy's 男孩的")
e('男',"He's Mike.",'他是 Mike。','Mike 亮')
e('汤','Where is he from?','他来自哪里？','Mike 和枫糖浆亮')
e('男',"He's from Canada.",'他来自加拿大。','Canada 亮')
a('汤','换成女孩 Mary，boy\'s 换成什么？he 又换成什么？你先问问看。','移到 Mary，boy\'s 和 he 变成空格，停 4 秒',"What's this ______ name?<br>Where is ______ from?")
e('汤',"What's this girl's name?",'这个女孩叫什么名字？',"girl's 飞进空格")
e('包',"She's Mary.",'她是 Mary。','Mary 亮')
e('汤','Where is she from?','她来自哪里？','she 飞进空格')
e('包',"She's from the USA.",'她来自美国。','the USA 亮')
h('　Self-assessment　第 11 页')
a('汤','这一单元快学完了，看看这四件事，你做得怎么样？点紫色小怪兽，是还需要帮忙。点蓝色的，是大部分会了。点黄色的，是我会了！还不太会的，不要紧，可以回去再看一遍。','先出三个小怪兽和它们的话，再依次出四句，每句旁边三个小怪兽供孩子自己点，不计分',"I still need help. 还需要帮忙<br>I can mostly do it. 大部分会了<br>I can do it! 我会了！<br>1. I can greet new people and politely offer help. 我会和新朋友打招呼，会有礼貌地帮助别人。<br>2. I can say the name of different countries. 我会说不同国家的名字。<br>3. I can introduce my teachers and classmates. 我会介绍老师和同学。<br>4. I can read and spell words with \"a-e\". 我会读、会拼有 a-e 的单词。")
a('汤','后面还有一个好玩的故事，小熊和小松鼠跳进了一本书里。我们下个视频见！','汤圆挥手','看完啦！')
cur='r'
h('视频二　Reading time（第 12～13 页，约 5 分钟）')
a('汤','同学们好，我是汤圆老师！请打开课本第十二页。小松鼠 Zip 和小熊 Zoom，发现了一本神奇的书。','两页合成一本立体书，Zip、Zoom 名字出现','Zip 小松鼠　Zoom 小熊')
a('汤','先完整地听一遍。数一数，他们一共去了几个国家？','只有立体书的封面，听到哪一站再亮哪一站','几个国家？')
S=[('书外面',[('包','Zoom, look! This book is so cool!','Zoom，快看！这本书太酷了！'),('男','Wow!','哇！')]),
('1　Russia 俄罗斯',[('汤','Welcome to Russia! Where are you from?','欢迎来俄罗斯！你们来自哪里？'),('男',"We're from China.",'我们来自中国。')]),
('2　Egypt 埃及',[('包',"Hello! I'm Zip. What's your name?",'你好！我是 Zip。你叫什么名字？'),('汤',"Hi! I'm Ra. Nice to meet you.",'你好！我是 Ra。很高兴认识你。'),('男','Nice to meet you too.','我也很高兴认识你。')]),
('3　Canada 加拿大',[('包',"Bear, who's that?",'大熊，那是谁？'),('汤',"That's my neighbour, Beaver.",'那是我的邻居，河狸。')]),
('4　China 中国',[('包',"Look! Pandas! We're back in China!",'看！大熊猫！我们回到中国啦！'),('男','East or west, home is best!','走到哪里，都是家里最好！')]),
('走出书本',[('包','What a trip!','多棒的旅行啊！'),('男','What fun!','真好玩！')])]
h('　整个故事听一遍')
for t,ss in S:
    for q,s,z in ss: e(q,s,z,t+'，气泡和说话的动物亮')
a('汤','你数到了几个国家？','四站的图先收起来，停 3 秒','几个国家？')
a('汤','对，四个。Russia, Egypt, Canada, China.','四个国家的书页依次亮','Russia 俄罗斯<br>Egypt 埃及<br>Canada 加拿大<br>China 中国')
h('　一站一站读')
T=[(None,'Zip 说 so cool，就是太酷了。看到特别棒的东西，你也可以说 Wow！','so cool 太酷了<br>Wow! 哇！'),
('第一站，俄罗斯。白白的北极熊来欢迎他们。','Zoom 和 Zip 是两个小伙伴，所以说 We\'re，我们是。只说自己，就用 I\'m。',"I'm from China. 我来自中国。<br>We're from China. 我们来自中国。"),
('第二站，埃及。这里有沙漠，有金字塔，还有一只骆驼。','第一次见面，说 Nice to meet you。对方也这样想，就加上 too，也。','Nice to meet you.<br>Nice to meet you too.'),
('第三站，加拿大。远处的小动物是谁？','想知道远处的是谁，就问 who\'s that。neighbour，邻居，这个词学过了。',"Bear, who's that?<br>That's my neighbour, Beaver."),
('第四站。看，大熊猫！猜一猜，他们回到哪里了？','East 是东，west 是西。东走西走，还是自己的家最好。','East 东　west 西<br>home is best 家最好'),
(None,'走出这本书，他们还觉得真好玩！','What a trip! 多棒的旅行啊！<br>What fun! 真好玩！')]
for (t,ss),(pre,post,brd) in zip(S,T):
    if pre: a('汤',pre,'翻到'+(t if t[0]!='4' else '第 4 站，先只写 4　？，读完 We\'re back in China! 再亮出 China 中国'),t if t[0]!='4' else '4　？')
    for q,s,z in ss: e(q,s,z,'这一站放大，气泡亮')
    a('汤',post,'相关的词标红',brd); w('孩子跟读这一站的句子')
h('　想一想')
a('汤','考考你。Beaver 是谁的邻居？翻到第三站找一找。','第三站的图，不亮答案，停 4 秒','Beaver 是谁的邻居？<br>Zoom　／　加拿大的大熊')
a('汤','是加拿大的大熊。大熊说，That\'s my neighbour，那是我的邻居。','大熊亮，my 标红',"That's my neighbour, Beaver.")
a('汤','故事讲完了，和家里人分角色读一读吧！读完，去打卡吧！','四站小图排成一行，汤圆挥手','看完啦！')
R={'汤':'汤圆','包':'包子','男':'男声','等':'等孩子'}; V={'汤':'汤圆 Zephyr','包':'包子 Leda','男':'男声 Puck'}
T0='\n\n| 编号 | 谁说 | 台词 | 画面 | 板上的字 |\n|---|---|---|---|---|\n'
o='# 英语第一单元 Part C 讲稿\n\n三年级下册 · 第 10～13 页。由 `做PartC讲稿.py` 生成，改台词改那里。编号再次出现的用同一段录音。\n\n第 10 页第一题 Listen and match 没有录音和答案，先不讲，写明上课再做。\n'
for i,r in enumerate(L):
    if r[0]=='#': o+=('\n### '+r[1].strip() if r[1][0]=='　' else '\n## '+r[1])+(T0 if L[i+1][0]!='#' else '\n')
    else: o+=f'| {r[0]} | {R[r[1]]} | {r[2]} | {r[3]} | {r[4]} |\n'
open('PartC_讲稿.md','w',encoding='utf-8').write(o)
d={}; [d.setdefault(r[0],r) for r in L if r[0][0] in 'pr']
open('录音清单_PartC.txt','w',encoding='utf-8').write('英语第一单元 Part C 录音清单。声音、音量、格式和 录音清单_PartB.txt 开头写的一样，放进同一个 录音/ 文件夹，文件名就是编号。只念冒号后面的字，不改、不加、不漏。\nSawat di kha 是泰语“你好”，念 /sà.wàt.diː kʰâ/。Malee 念 /ˈmɑːliː/。Linlin 念中文“林林”。Henan 念中文“河南”。Thailand 念 /ˈtaɪlænd/，开头是 t 的音。Nihao 念中文“你好”。Ra 念 /rɑː/。Beaver 念 /ˈbiːvər/。\n男声 Puck 的陈述句按这段语气：Calm, clear, natural, warm standard American English narration, steady moderate pace, gentle friendly tone, like a clean textbook audio recording. Do not exaggerate or deepen the voice.\n男声 Puck 的问句按这段语气：Calm, clear, natural, warm standard American English narration, gentle questioning tone, steady moderate pace, like a clean textbook audio recording. Do not exaggerate or deepen the voice.\n\n'+''.join(f'{r[0]}（{V[r[1]]}）：{r[2]}\n' for r in d.values()))
print('Part C 要录',len(d),n)
