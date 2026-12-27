# 英语 Part B 讲稿和录音清单的源文件。改台词只改这里，再运行一次。
# 谁说：汤=汤圆 Zephyr，包=包子 Leda（读 Amy），男=Puck（读张鹏和男邻居），等=留时间给孩子，拼=单音拼接
L=[]; n={'b':0,'t':0}; cur='b'
SHOW=lambda p:p.replace('ɫ','l')
def h(x): L.append(('#',x))
def a(who,txt,pic,brd=''):
    n[cur]+=1; L.append((f'{cur}{n[cur]:02d}',who,txt,pic,brd))
def w(txt,pic,brd=''): L.append(('—','等',txt,pic,brd))
# (词, 意思, 单音, 分块, 提醒, 引出句子的话, 谁读句子, 句子, 句子意思, 画面)
W=[
('after','先看小女孩，她帮忙拉开了门，请别人先走。after，在……后面。',[('a','ɑː'),('f','f'),('t','t'),('er','ə(r)')],[('af','ɑːf'),('ter','tə(r)')],'末尾的 e、r 在一起，读这个音。|ə(r)|er 读 /ə(r)/','请别人先走，就这样说。','包','After you!','您先请！','第 7 页上图，Amy 拉着门'),
('neighbour','住在你家旁边的人，是你的邻居。neighbour，邻居。',[('n','n'),('eigh','eɪ'),('b','b'),('our','ə(r)')],[('neigh','neɪ'),('bour','bə(r)')],'中间的 e、i、g、h 在一起，g 和 h 不出声，读这个音。|eɪ|eigh 读 /eɪ/<br>gh 不出声','Amy 刚搬来，邻居这样介绍她。','男',"That's our new neighbour, Amy.",'那是我们的新邻居，Amy。','两座挨着的房子，两家人招手'),
('girl','刚才拉门的 Amy，是个女孩。girl，女孩。',[('g','g'),('ir','ɜː'),('l','ɫ')],[('g','g'),('irl','ɜːl')],'中间的 i、r 在一起，读这个音。|ɜː|ir 读 /ɜː/','指着她，这样介绍。','汤','The girl is my neighbour.','那个女孩是我的邻居。','圈出 Amy'),
('who','想知道一个人是谁，就用 who。',[('wh','h'),('o','uː')],[('wh','h'),('o','uː')],'这里的 w 不出声，w、h 在一起，读这个音。|h|wh 读 /h/','看见不认识的女孩，就这样问。','汤',"Who's that girl?",'那个女孩是谁？','一个人的影子，旁边一个问号'),
('boy','请翻到课本第八页。左边背书包的，是个男孩。boy，男孩。',[('b','b'),('oy','ɔɪ')],[('b','b'),('oy','ɔɪ')],'o 和 y 在一起，读这个音。|ɔɪ|oy 读 /ɔɪ/','指着他，这样介绍。','汤','The boy is my neighbour.','那个男孩是我的邻居。','第 8 页，圈出左边的男孩'),
('man','再看招手的这位叔叔。man，男人。',[('m','m'),('a','æ'),('n','n')],[('m','m'),('an','æn')],'','Amy 不认识他，就问张鹏。','包',"Who's that man?",'那个男人是谁？','圈出招手的男士'),
('woman','他旁边是一位阿姨。woman，女人。',[('w','w'),('o','ʊ'),('m','m'),('a','ə'),('n','n')],[('wo','wʊ'),('man','mən')],'后面也有 m、a、n，在这里读得很轻。||man 在这里读 /mən/','指着她，这样介绍。','汤','The woman is my neighbour.','那位女士是我的邻居。','圈出他旁边的女士'),
('Mr','招手的叔叔姓林，就叫他 Mr Lin，林先生。Mr，先生。',None,[('mis','mɪs'),('ter','tə(r)')],'只写两个字母，M 要大写，读的时候要读完整。||写 Mr，读 /ˈmɪstə(r)/','张鹏这样告诉 Amy。','男',"That's my new neighbour, Mr Lin.",'那是我的新邻居，林先生。','林先生的名牌：Mr Lin'),
('classmate','请翻到课本第九页。和你同班的同学，叫 classmate。',[('c','k'),('l','l'),('a','ɑː'),('ss','s'),('m','m'),('a_e','eɪ'),('t','t')],[('class','klɑːs'),('mate','meɪt')],'class 是班级。mate 末尾有 e，和 cake 一样，a 读这个音。|eɪ|class 班级<br>a_e 读 /eɪ/','Amy 这样介绍 Mike。','包','Mike is my classmate.','Mike 是我的同班同学。','教室里，Amy 和 Mike 坐在一起'),
('he','说到一个男孩或男人，后面可以用 he。he，他。',[('h','h'),('e','iː')],[('h','h'),('e','iː')],'','接着说 Mike，就用 he。','包','He is from Canada.','他来自加拿大。','从 Mike 连到 he'),
('English','我们现在学的就是 English，英语。',[('E','ɪ'),('n','ŋ'),('g','g'),('l','l'),('i','ɪ'),('sh','ʃ')],[('En','ɪŋ'),('glish','glɪʃ')],'English 的 E，永远要大写。||E 要大写','Amy 的英语老师是谁？听。','包','Miss White is my English teacher.','怀特老师是我的英语老师。','英语书，封面写 English'),
('she','说到一个女孩或女人，后面可以用 she。she，她。',[('sh','ʃ'),('e','iː')],[('sh','ʃ'),('e','iː')],'s 和 h 在一起，读这个音。|ʃ|sh 读 /ʃ/','接着说怀特老师，就用 she。','汤',"She's an English teacher.",'她是一位英语老师。','从 Miss White 连到 she'),
('very','比一般的好还要好，就在前面加上 very。very，非常。',[('v','v'),('er','er'),('y','i')],[('ver','ver'),('y','i')],'读 v 的时候，上牙轻轻碰着下嘴唇，嗓子要出声。|v|v 读 /v/，嗓子出声','Amy 这样夸怀特老师。','包','She is very nice.','她人非常好。','nice 一颗心，very nice 三颗心'),
]
h('视频一　New words（Part B，13 个词，约 7 分钟）')
a('汤','同学们好，我是汤圆老师！今天学 Part B 的十三个单词，学会了，再去看课文。','13 张单词卡一起出现，再收起来','13 个词')
a('汤','请打开课本第七页。','课本第 7 页','Page 7')
sent={}
for (wd,mean,ph,ch,tip,lead,who,s,zh,pic) in W:
    h('　'+wd)
    a('汤',mean,pic,wd)
    a('汤',wd+'.','单词变大',wd)
    L.append(('重用','汤','来，拼一拼。','单词按块分开',' ｜ '.join(c for c,_ in ch)))
    if ph: L.append(('—','拼','，'.join('/'+SHOW(p)+'/' for _,p in ph),'念到哪个音，哪个字母亮',' '.join(f'{x} /{SHOW(p)}/' for x,p in ph)))
    a('汤','，'.join(('〔'+c+' /'+p+'/〕') for c,p in ch)+f'，{wd}.','先一块一块亮，再合成整词',' ＋ '.join(c for c,_ in ch)+' ＝ '+wd)
    w(f'孩子读 {wd}','话筒亮，留 2 秒','轮到你读')
    if tip:
        t,p,b=(tip.split('|')+['',''])[:3]; a('汤',t,'相关字母标红'+(f'，话说完接单音 /{p}/' if p else ''),b)
    a('汤',lead,'换成课本句子的图','')
    if s in sent: L.append((sent[s],who,s,'重用同一段录音，句中单词标红',f'{s}<br>{zh}'))
    else: a(who,s,'谁说话谁张嘴，句中单词标红',f'{s}<br>{zh}'); sent[s]=L[-1][0]
    w('孩子读这一句','留够读一遍的时间','轮到你读')
h('　连读一遍')
a('汤','十三个词都学完了，我们连起来读一遍。','13 张卡排成三行','')
L.append(('重用','汤','13 个词依次读，每个词后留 1 秒','读到哪张哪张亮',''))
a('汤','读得真好！先去看课文，看完课文再去打卡吧！','汤圆挥手','看完啦！')
cur='t'
h("视频二　Let's talk, Let's learn & Read and write（Part B，约 8 分钟）")
h("　Let's talk　第 7 页")
a('汤','同学们好，我是汤圆老师！请打开课本第七页。How can we be polite? 怎样做一个有礼貌的人？我们看看 Amy 是怎么做的。','课本第 7 页，标 How can we be polite?','How can we be polite?<br>怎样才算有礼貌？')
a('汤','包子来读 Amy。先完整地听一遍，Amy 帮了谁？','两幅图完整放好，包子出来招手','Amy 帮了谁？')
D=[('包','Let me help. After you!','我来帮忙。您先请！'),('汤','Thank you.','谢谢你。'),('包',"You're welcome.",'不客气。'),('汤',"Who's that girl?",'那个女孩是谁？'),('男',"That's our new neighbour, Amy.",'那是我们的新邻居，Amy。')]
for q,s,z in D:
    a(q,s,'课本图上对应的气泡和人物亮',f'{s}<br>{z}'); sent[s]=L[-1][0]
a('汤','Amy 帮抱着宝宝的邻居拉开了门。我们一句一句看。','回到上图，标门和宝宝','')
def rep(s): 
    q=[x for x in L if x[0]==sent[s]][0][1]; L.append((sent[s],q,s,'重用录音，放大这一句',s))
rep('Let me help. After you!')
a('汤','看到别人需要帮忙，就说 Let me help，我来帮忙。请别人先走，说 After you，您先请。','先标 Let me help.，再标 After you!','Let me help. 我来帮忙。<br>After you! 您先请！')
w('孩子读','','轮到你读')
rep('Thank you.'); rep("You're welcome.")
a('汤','别人帮了你，要说 Thank you。别人谢谢你，就回答 You\'re welcome，不客气。','两个气泡用箭头连起来，一去一回',"Thank you. → You're welcome.")
w('孩子读两句','','轮到你读')
rep("Who's that girl?"); rep("That's our new neighbour, Amy.")
a('汤',"问远一点的人是谁，用 Who's that。回答的时候，用 That's 开头。",'图上从说话的人画虚线到远处的 Amy',"Who's that girl? 那个女孩是谁？<br>That's … 那是……")
w('孩子读两句','','轮到你读')
h('　Choose and say　第 7 页')
a('汤','再看下面，Choose and say，选一选，说一说。第一幅，有人抱着大箱子，小女孩会说哪一句？对方听了，说 Thank you.','第一幅线稿放大，四句话排在左边。停 4 秒',"1. After you.<br>2. You're welcome.<br>3. Let me help.<br>4. Thank you.")
a('包','Let me help.','第 3 句飞进气泡','3')
L.append((sent['Thank you.'],'汤','Thank you.','重用录音，右边气泡亮','Thank you.'))
a('汤','对，看到箱子重，就说我来帮忙。第二幅，男孩拉开门，他先说什么？女孩怎么回答？男孩最后又说什么？','第二幅放大，三个空气泡按 ①②③ 依次闪。停 5 秒','① ② ③')
a('男','After you.','第 1 句飞进左上气泡','① After you.')
L.append((sent['Thank you.'],'汤','Thank you.','重用录音，飞进右边气泡','② Thank you.'))
a('男',"You're welcome.",'第 2 句飞进左下气泡',"③ You're welcome.")
h("　Let's learn　第 8 页")
a('汤','翻到课本第八页。Amy 和张鹏在路上，看见了一家人。先听他们说什么。','第 8 页大图','Page 8')
for q,s,z in [('男','Hi, Zhang Peng!','你好，张鹏！'),('男','Hi!','你好！'),('包',"Who's that man?",'那个男人是谁？'),('男',"That's my new neighbour, Mr Lin.",'那是我的新邻居，林先生。')]:
    if s in sent: L.append((sent[s],q,s,'重用录音，对应气泡亮',f'{s}<br>{z}'))
    else: a(q,s,'对应气泡和人物亮',f'{s}<br>{z}'); sent[s]=L[-1][0]
a('汤',"问男孩，把 man 换成 boy。Who's that boy？问女士呢？你来换一换。",'man 的位置变成空格，boy 飞进去，再留空',"Who's that man?<br>Who's that boy?<br>Who's that ______?")
w("孩子说 Who's that woman?",'停 3 秒，再出 woman',"Who's that woman?")
a('汤',"Who's that woman?",'woman 飞进空格',"Who's that woman?")
h('　Listen and do　第 8 页')
a('汤','接着看 Listen and do。伸出一只手，我们让手指来扮演四位邻居，边听边动一动。','一只手，拇指到小指亮一遍','Listen and do')
for s,z,f in [('The man is my neighbour.','那位先生是我的邻居。','拇指'),('Nice to see you.','见到你真高兴。','拇指点点头'),('The boy is my neighbour.','那个男孩是我的邻居。','中指'),('Nice to see you too.','见到你我也很高兴。','中指点点头'),('The woman is my neighbour.','那位女士是我的邻居。','食指'),('How are you today?','你今天好吗？','食指点点头'),('The girl is my neighbour.','那个女孩是我的邻居。','小指'),("Let's go out and play!",'我们出去玩吧！','几根手指一起动')]:
    if s in sent: L.append((sent[s],'汤',s,'重用录音，'+f,f'{s}<br>{z}'))
    else: a('汤',s,f,f'{s}<br>{z}'); sent[s]=L[-1][0]
a('汤','再来一遍，我读一句，你跟一句。','八句按课本两栏排好，每句后留跟读时间','')
h('　Read and write　第 9 页')
a('汤','翻到课本第九页。这是 Amy 的本子，她写了三个新认识的人。一边听，一边想，右边哪幅画是他？','第 9 页本子，右边三幅画先不连线','Page 9')
for i,(ss,zz,g) in enumerate([(['Mike is my classmate.','He is from Canada.'],['Mike 是我的同班同学。','他来自加拿大。'],'这一段提到 Canada。找一找，哪幅画里也说了 Canada？'),(['Zhang Peng is my classmate.','He is my neighbour too.'],['张鹏是我的同班同学。','他也是我的邻居。'],'先放一放，看完第三段再来连张鹏。'),(['Miss White is my English teacher.','She is very nice.'],['怀特老师是我的英语老师。','她人非常好。'],'画里哪一位是大人？')]):
    for s,z in zip(ss,zz):
        if s in sent: L.append((sent[s],'包',s,'重用录音，本子上这一句亮',f'{s}<br>{z}'))
        else: a('包',s,'本子上这一句亮',f'{s}<br>{z}'); sent[s]=L[-1][0]
    a('汤',g,'停 3 秒','')
    if i==0: a('男',"I'm from Canada.",'第一段连到中间那幅画',"Mike → I'm from Canada.<br>我来自加拿大。")
    if i==2: a('汤',"Hi! What's your name?",'第三段连到最下面那幅画',"Miss White → Hi! What's your name?<br>你好！你叫什么名字？")
a('汤','剩下的张鹏，连最上面这幅。听，他在帮 Amy。','第二段连到最上面那幅画','')
a('男','Let me help.','张鹏的气泡亮','Zhang Peng → Let me help.<br>我来帮忙。')
a('汤','Amy 写完了，对妈妈说了一句心里话。','镜头移到 Amy 和妈妈','')
a('包','Mum, I like my new school.','Amy 的气泡亮','Mum, I like my new school.<br>妈妈，我喜欢我的新学校。')
a('汤','下面请你拿出笔。第一题，Mike 来自哪里？第二题，怀特老师教英语，她是做什么的？从灰色的词里选，写在横线上。','两题一起出，灰色的六个词排在下面，停在这里等孩子写',"That's Mike. He's from ______.<br>That's Miss White. She's an English ______.")
a('汤',"Who's that boy? That's Mike. He's from Canada.",'Canada 写进横线',"He's from Canada.")
a('汤',"Who's that woman? That's Miss White. She's an English teacher.",'teacher 写进横线',"She's an English teacher.")
a('汤',"Where are you from?",'小熊气泡亮','Where are you from?<br>你来自哪里？')
a('汤','小熊问你来自哪里。先写你的城市，再写 China。每个地名的第一个字母，都要大写。','小熊气泡亮，两条横线上方标“城市”“国家”',"Where are you from?<br>I'm from ______, China.")
a('汤',"I'm from Beijing, China.",'横线上先出 Beijing，再出 China','例：I\'m from Beijing, China.')
a('汤',"今天学会了帮助别人说 Let me help，请人先走说 After you，还会问远处的人是谁，Who's that。去打卡吧！",'三句话依次出现，再清板',"Let me help.<br>After you!<br>Who's that …?<br>看完啦！")

R={'汤':'汤圆','包':'包子（读 Amy）','男':'男声','等':'等孩子','拼':'单音拼接'}
o='# 英语第一单元 Part B 讲稿\n\n三年级下册 · 第 7～9 页。由 `做PartB讲稿.py` 生成，改台词改那里。照 `技能包/英语.md` 和第 1 课样板。\n\n编号是 `重用` 或前面出现过的，用已有录音，不再录。单音用已有录音，缺的见录音清单。单词视频不写字，不介绍怎么记。\n'
for r in L:
    if r[0]=='#':
        o+=('\n### '+r[1].strip() if r[1].startswith('　') else '\n## '+r[1])+'\n\n| 编号 | 谁说 | 台词 | 画面 | 板上的字 |\n|---|---|---|---|---|\n'
    else: o+=f'| {r[0]} | {R[r[1]]} | {r[2].replace("|","／")} | {r[3]} | {r[4]} |\n'
o=o.replace('视频一　New words（Part B，13 个词，约 7 分钟）\n\n| 编号 | 谁说 | 台词 | 画面 | 板上的字 |\n|---|---|---|---|---|\n| b01','视频一　New words（Part B，13 个词，约 7 分钟）\n\n| 编号 | 谁说 | 台词 | 画面 | 板上的字 |\n|---|---|---|---|---|\n| b01')
import re
o=re.sub(r"(## 视频二[^\n]*\n)\n\| 编号[^\n]*\n\|---[^\n]*\n(?=\n###)",r'\1',o)
open('PartB_讲稿.md','w',encoding='utf-8').write(o)
seen=[]; [seen.append(r) for r in L if r[0][0] in 'bt' and r[0] not in [x[0] for x in seen]]
V={'汤':'汤圆 Zephyr','包':'包子 Leda','男':'男声 Puck'}
q='英语第一单元 Part B 录音清单。汤圆用 Zephyr，和 /Users/yulan/协作/三下预习/英语视频新录/v81.mp3 同一个声音、一样响、一样的格式。包子用 Leda。男声用 Puck，自然亲切的美式英语，像和朋友说话。\n每句一个 mp3，文件名就是编号，放进 /Users/yulan/协作/三下预习/施工方案/第一单元/英语/录音/ 。别的文件一个都不动。\n只念冒号后面的字，不改、不加、不漏。中文稍慢；英文用标准美音，慢而清楚，不拖长。\n中文句子里单独的英文字母念字母名。〔 〕里是单词的一块，后面斜线里是它的音标：只按音标念这一块，不念字母名，不念斜线。每一块之间停一下，最后读整个单词。\nMr 念 /ˈmɪstə(r)/。very 念 /ˈvɛri/，里面的 er 和 where 的 ere 一样，不念 /ər/。neighbour 念 /ˈneɪbər/。“长”“着”按意思读。\n男声 Puck 的陈述句按这段语气：Calm, clear, natural, warm standard American English narration, steady moderate pace, gentle friendly tone, like a clean textbook audio recording. Do not exaggerate or deepen the voice.\n男声 Puck 的问句按这段语气：Calm, clear, natural, warm standard American English narration, gentle questioning tone, steady moderate pace, like a clean textbook audio recording. Do not exaggerate or deepen the voice.\n\n'+''.join(f'{r[0]}（{V[r[1]]}）：{r[2]}\n' for r in seen)
have=set()
need=[]
for x in W:
    for _,p in (x[2] or []):
        if p not in need: need.append(p)
open('录音清单_PartB.txt','w',encoding='utf-8').write(q)
SY=[('h','h','who 开头的音。只有轻轻的呼气声'),('g','g','girl 开头的音。短，后面不拖“呃”'),('ir','ɜːr','girl 中间的音，要卷舌，念大约 1 秒'),('l1','ɫ','只用在 girl 末尾的音，舌尖顶住上牙后面，声音靠后'),('l2','l','let 开头的音，清楚、短'),('oy','ɔɪ','boy 后面的音'),('oo','ʊ','woman 里第一个元音，也是 good 中间的音，短'),('ih','ɪ','English 开头的音，也是 sit 中间的音，短'),('ng','ŋ','sing 末尾的音，从鼻子出来，念大约 1 秒'),('sh','ʃ','she 开头的音，只有气声，念大约 1 秒'),('v','v','very 开头的音，上牙轻碰下嘴唇，嗓子要出声，念大约 1 秒')]
have='æ f t ər uː n eɪ b m w ə k s iː er i'.split()      # i 用 iː 的录音，收短
assert set(need)-set(have)=={x[1] for x in SY}, set(need)^set(have)
open('录音清单_PartB.txt','a',encoding='utf-8').write('\n【单独的音，最容易错】全部汤圆 Zephyr。只发斜线里的这个音，不念字母名，后面不多加“呃”。\n'+''.join(f's_{a}：/{p}/　{t}\n' for a,p,t in SY).replace('：/','（汤圆 Zephyr）：/'))
print('单音',len(SY),'要录',len(seen),n,'用到的单音',need)
