# -*- coding: utf-8 -*-
# 英语第二单元 Part B 讲稿和录音清单的源文件。改台词只改这里，再运行一次。做法照 做PartA讲稿.py
# 汤=汤圆 Zephyr，包=包子 Leda（读女孩），男=Puck（读吴斌斌、John、哥哥），等=留时间给孩子，拼=单音拼接
import re
L=[]; n={'b':0,'d':0}; cur='b'; sent={}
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
HER="No, I don't. I often make her gifts."; ALL='Our mouth, face and body can all "talk".'; MUCH='A smile can say so much!'
# 词, 意思, 单音, 分块, 提醒|单音|板书, 引出句子的话, 谁读, 句子, 意思, 画面
W=[
('her','吴斌斌给妈妈做了礼物。说给“她”，用 her。',[('h','h'),('er','ɜːr')],[('h','h'),('er','ɜːr')],'后面的 e、r 在一起，读这个音。|ɜːr|er 读 /ɜːr/','你常常对妈妈说爱她吗？吴斌斌这样回答。','男',HER,'不，我不常说。我常常给她做礼物。','贺卡上画着妈妈，圈出妈妈的画像'),
('gift','桌上的早餐和贺卡，都是送给妈妈的。gift，礼物。',[('g','g'),('i','ɪ'),('f','f'),('t','t')],[('gi','gɪ'),('ft','ft')],'末尾的 f 和 t 都要读出来，轻轻的。||f、t 都要读','不止一样礼物，后面加 s，变成 gifts。再听一遍，找一找。','男',HER,'不，我不常说。我常常给她做礼物。','想象泡放大，圈出早餐和贺卡'),
('picture','请翻到课本第二十页。小女孩正在画画。picture，图画。',[('p','p'),('i','ɪ'),('c','k'),('ture','tʃər')],[('pic','pɪk'),('ture','tʃər')],'末尾的 t、u、r、e 在一起，读这个音。|tʃər|ture 读 /tʃər/','画一幅画，歌谣里这样说。','汤','Draw a picture.','画一幅画。','第 20 页，圈出女孩手下的画'),
('card','哥哥在画好的纸上写字，做成一张贺卡。card，贺卡。',[('c','k'),('ar','ɑːr'),('d','d')],[('c','k'),('ard','ɑːrd')],'中间的 a、r 在一起，读这个音，舌头往后卷。|ɑːr|ar 读 /ɑːr/','哥哥想到了好主意，听他说。','男',"Let's make a card.",'我们来做一张贺卡吧。','圈出桌上的贺卡'),
('sing','再看第三幅，爸爸和兄妹俩在唱歌。sing，唱歌。',[('s','s'),('i','ɪ'),('ng','ŋ')],[('s','s'),('ing','ɪŋ')],'末尾的 n、g 在一起，声音从鼻子里出来，读这个音。|ŋ|ng 读 /ŋ/','妹妹也有一个好主意。','包',"Let's sing and dance.",'我们来唱歌跳舞吧。','爸爸弹吉他，爸爸和兄妹俩都张着嘴，音符飘出来'),
('dance','妹妹举起手，跳起舞来。dance，跳舞。',[('d','d'),('a','æ'),('n','n'),('ce','s')],[('d','d'),('ance','æns')],'末尾的 e 不出声，c 在这里读这个音。|s|ce 读 /s/','大家一起跳，歌谣里这样说。','汤','Dance together.','一起跳舞。','圈出举手跳舞的妹妹'),
('face','请翻到课本第二十一页。先指一指自己的脸。face，脸。',[('f','f'),('a','eɪ'),('ce','s')],[('f','f'),('ace','eɪs')],'末尾的 e 不出声。a 在这里读它的字母音。|eɪ|a 读 /eɪ/<br>e 不出声','我们的脸也会“说话”。听一听。','汤',ALL,'我们的嘴巴、脸和身体都会“说话”。','一个小朋友的脸，圈出来'),
('all','嘴巴、脸、身体，一个也不少。all，全部，都。',[('a','ɔː'),('ll','ɫ')],[('a','ɔː'),('ll','ɫ')],'两个 l 在一起，读这个音。|ɫ|ll 读 /l/','我们每个人都爱笑，歌谣里这样说。','汤','We all like to smile.','我们都喜欢微笑。','嘴巴、脸、身体依次亮，最后一起亮'),
('so','好多好多，要说“这么”多，就用 so。',[('s','s'),('o','oʊ')],[('s','s'),('o','oʊ')],'o 在这里读它的字母音。|oʊ|o 读 /oʊ/','一个微笑，能告诉别人这么多。','汤',MUCH,'一个微笑能表达这么多！','一颗心，变成一大片心'),
('talk','两个小朋友面对面说话。talk，说话。',[('t','t'),('al','ɔː'),('k','k')],[('t','t'),('alk','ɔːk')],'中间的 l 不出声。a、l 在一起，读这个音。|ɔː|al 读 /ɔː/<br>l 不出声','我们用嘴巴说话。','汤','We talk.','我们说话。','两个小朋友面对面说话，气泡一来一回'),
('song','合唱队的小朋友在唱一首歌。song，歌。',[('s','s'),('o','ɔː'),('ng','ŋ')],[('s','s'),('ong','ɔːŋ')],'唱歌是 sing，唱的那首歌是 song，中间的字母不一样。||sing 唱歌<br>song 歌曲','唱一首歌，歌谣里这样说。','汤','Sing a song.','唱一首歌。','圈出合唱的小朋友'),
('or','两样里可以选一样，中间就用 or。or，或者。',[('or','ɔːr')],[('or','ɔːr')],'','唱歌，或者跳舞，都能表达心情。','汤','We sing songs or dance.','我们唱歌或者跳舞。','左边唱歌，右边跳舞，中间一个 or'),
('much','装得满满的，就是很多。much，许多。',[('m','m'),('u','ʌ'),('ch','tʃ')],[('m','m'),('uch','ʌtʃ')],'末尾的 c、h 在一起，读这个音。|tʃ|ch 读 /tʃ/','前面学过的 so，和 much 连在一起，就是“这么多”。','汤',MUCH,'一个微笑能表达这么多！','一杯水，慢慢倒满'),
]
h('视频一　New words（Part B，13 个词，约 7 分钟）')
a('汤','同学们好，我是汤圆老师！今天学第二单元 Part B 的十三个单词，学会了，再去看课文。','13 张单词卡一起出现，再收起来','13 个词')
a('汤','请打开课本第十九页。','课本第 19 页','Page 19')
for (wd,mean,ph,ch,tip,lead,who,s,zh,pic) in W:
    h('　'+wd)
    a('汤',mean,pic,wd); a('汤',wd+'.','单词变大',wd)
    if len(ph)>1:
        L.append(('重用','汤','来，拼一拼。','单词按块分开',' ｜ '.join(c for c,_ in ch)))
        L.append(('—','拼','，'.join('/'+SHOW(p)+'/' for _,p in ph),'念到哪个音，哪个字母亮',' '.join(f'{x} /{SHOW(p)}/' for x,p in ph)))
        if len(ch)>1: a('汤','，'.join('〔'+c+' /'+SHOW(p)+'/〕' for c,p in ch)+f'，{wd}.','先一块一块亮，再合成整词',' ＋ '.join(c for c,_ in ch)+' ＝ '+wd)
    else: a('汤','两个字母在一起，读这个音，舌头往后卷。','字母 or 一起亮，话说完接单音 /ɔːr/','or /ɔːr/')
    w(f'孩子读 {wd}','话筒亮，留 2 秒')
    if tip:
        t,p,b=(tip.split('|')+['',''])[:3]; a('汤',t,'相关字母标红'+(f'，话说完接单音 /{p}/' if p else ''),b)
    a('汤',lead,'换成课本句子的图，画里先不写句子')
    say(who,s,zh,'配图放大，句中单词标红' if who=='汤' else '谁说话谁张嘴，句中单词标红'); w('孩子读这一句','留够读一遍的时间')
h('　连读一遍')
a('汤','十三个词都学完了，我们连起来读一遍。','13 张卡排成三行')
L.append(('重用','汤','13 个词依次读，每个词后留 1 秒','读到哪张哪张亮',''))
a('汤','读得真好！先去看课文，看完课文再去打卡吧！','汤圆挥手','看完啦！')

cur='d'
h("视频二　Let's talk, Let's learn & Read and write（Part B，约 8 分钟）")
h("　Let's talk　第 19 页")
a('汤','同学们好，我是汤圆老师！请打开课本第十九页。How do we show our feelings? 我们怎样表达自己的感情？看，两个男孩到学校了。先完整地听一遍。','第 19 页三幅图完整放好','How do we show our feelings?<br>怎样表达自己的感情？')
D=[('Bye, Mum. Love you!','再见，妈妈。爱你！','John 抱着妈妈，张嘴'),('Bye, Dad.','再见，爸爸。','吴斌斌向爸爸挥手，张嘴'),('Do you often say that to your mum?','你常常对妈妈说这句话吗？','吴斌斌张嘴'),('Yes, I do. What about you?','是的，我常说。你呢？','John 张嘴'),(HER,'不，我不常说。我常常给她做礼物。','吴斌斌张嘴，想象泡里的早餐和贺卡亮'),("That's nice.",'真好。','John 张嘴')]
for s,z,p in D: say('男',s,z,p)
a('汤','听完了，我们一句一句看。John 抱着妈妈，说了什么？','回到上图，圈出 John 和妈妈')
say('男',*D[0])
a('汤','Love you，就是“爱你”。和家人说再见的时候，也可以说一句。','Love you! 标红，一颗心','Love you! 爱你！'); w('孩子读 Bye, Mum. Love you!')
say('男',*D[1]); say('男',*D[2])
a('汤','often，常常。吴斌斌说的 that，就是 John 刚才那句 Love you。','从 that 连一条线到 Love you!','often 常常<br>that → Love you!')
say('男',*D[3])
a('汤','常常这样做，就回答 Yes, I do。再问问对方，What about you？你呢？','两句依次亮','Yes, I do. 是的。<br>What about you? 你呢？'); w('孩子读一问一答')
say('男',*D[4])
a('汤','不常这样做，就回答 No, I don\'t。吴斌斌不常说，他常常做礼物送给妈妈。','No, I don\'t. 标红，再亮早餐和贺卡',"No, I don't. 不。<br>I often … 我常常……"); w('孩子读')
say('男',*D[5])
a('汤','John 说得对，说出来，做出来，都能让妈妈知道你爱她。','左边说 Love you!，右边早餐和贺卡，中间一颗心')
h('　Do a survey　第 19 页')
a('汤','再看下面，Do a survey，做个小调查。','调查表整张放好','Do a survey<br>做个小调查')
say('汤','How do you show your love to your parents?','你怎样向爸爸妈妈表达爱？','调查表上方的问句亮')
a('汤','表里有四种办法，贺卡、拥抱、鲜花、点心和牛奶。','四个小图依次亮','贺卡　拥抱　鲜花　点心和牛奶')
a('汤','女孩拿着点心和牛奶的图，来问 John。','女孩和 John，她手里的图亮')
say('包','Do you often do this, John?','John，你常常这样做吗？','女孩张嘴，最后一格亮')
say('男',"No, I don't.",'不，我不常做。','John 张嘴，最后一格先空着')
a('汤','John 说不，这一格就打叉。他常常做的，只有一样。看表，是哪一样？','最后一格出现叉，前三格的叉和勾也都出来，不放大。停 3 秒')
a('汤','是拥抱，这一格打了勾。你也拿这张表，去问问同学吧。','四格全部显示，拥抱那格放大','× √ × ×')
h("　Let's learn　第 20 页")
a('汤','翻到第二十页。Mum, we love you! 妈妈，我们爱你！兄妹俩想给妈妈一个惊喜，看看他们想了哪些办法。','第 20 页大图','Mum, we love you!<br>妈妈，我们爱你！')
for x,z,p in [('draw a picture','画一幅画','女孩画画'),('make a card','做一张贺卡','哥哥做贺卡'),('sing and dance','唱歌跳舞','一家人唱歌跳舞')]: say('汤',x,z,p+'这幅亮')
w('孩子读三个短语')
say('男',"Let's make a card.",'我们来做一张贺卡吧。','哥哥张嘴'); say('包',"Let's sing and dance.",'我们来唱歌跳舞吧。','妹妹张嘴')
a('汤',"想约别人一起做事，就用 Let's 开头。想约人画画，怎么说？你来试一试。","Let's 标红，后面空着。停 4 秒","Let's ______.")
a('汤',"Let's draw a picture.",'draw a picture 飞进空格',"Let's draw a picture.")
h('　Listen and chant　第 20 页')
a('汤','读一首歌谣。听一听，做了这些事，妈妈会怎么样？','歌谣和小朋友的图')
for s,z in [('Make a card.','做一张贺卡。'),('Draw a picture.','画一幅画。'),('Make your mum smile.','让你的妈妈笑一笑。'),('Sing a song.','唱一首歌。'),('Dance together.','一起跳舞。'),('We all like to smile.','我们都喜欢微笑。')]: say('汤',s,z,'这一行亮，小朋友做对应的事')
a('汤','妈妈笑啦！再来一遍，我读一句，你跟一句。','六句按课本排好，每句后留跟读时间')
h('　Read and write　第 21 页')
a('汤','翻到第二十一页。这篇短文说，我们有很多办法表达自己。一边听，一边看下面四张照片。','绿框短文和四张照片，方框空着','Read and number the pictures.<br>读一读，给图标号')
R4=[('We express ourselves in many ways.','我们用很多种方式表达自己。'),('We talk.','我们说话。'),(ALL,'我们的嘴巴、脸和身体都会“说话”。'),('We draw pictures or make cards.','我们画画或者做贺卡。'),('We sing songs or dance.','我们唱歌或者跳舞。'),('Smile!','笑一笑！'),(MUCH,'一个微笑能表达这么多！')]
for s,z in R4: say('汤',s,z,'短文里这一句亮，照片不亮')
a('汤','express，表达。这个词也在单元名字里，就是把心里想的，让别人知道。','express 标红','express 表达')
a('汤','现在给照片标号。第一张，白圈里是她的手，她在用手和小狗打招呼。这是第几条？','第一张照片放大，圈出手。停 4 秒')
a('汤','第一条，身体也会“说话”，写一。第二张，草地上的小朋友在做什么？','第一张填 1，第二张放大。停 4 秒','1')
a('汤','他们在笑，写四。第三张，小朋友举着自己的画，写几？','第二张填 4，第三张放大。停 3 秒','1　4')
a('汤','画画，写二。最后一张，合唱队在唱歌，写三。','第三张填 2，第四张填 3','1　4　2　3')
h('　Look, choose and write.　第 21 页')
a('汤','下面请拿出笔。这只小狗的身体和腿是什么样子？从灰色的词里选，写在横线上。','小狗和两条空的四线格，六个灰色的词排在下面，停在这里等孩子写','I love my dog.<br>It has a ______ body and ______ legs.<br>big　fat　long　short　slow　thin')
a('汤','I love my dog. It has a long body and short legs.','long 和 short 依次写进四线格','I love my dog.<br>It has a long body and short legs.')
a('汤','小松鼠也来说一说。','小松鼠和气泡')
a('汤','I often make a card for my dad. What about you?','小松鼠的气泡亮','I often make a card for my dad.<br>我常常给爸爸做贺卡。<br>What about you? 你呢？')
a('汤','你常常为家人做什么？从灰色的词里选一个，写一句自己的话。','四线格空着，四个灰色的词排在下面，停在这里等孩子写','I ______.<br>dance　draw a picture　make a card　sing')
a('汤','比如这样写，I often draw a picture for my mum. 你写的和我不一样，也是对的。','例句写进四线格','例：I often draw a picture for my mum.<br>我常常给妈妈画一幅画。')
a('汤','今天学会了问别人 Do you often，还学会了用说话、画画、唱歌和微笑表达感情。先对家人说一句 Love you，再去打卡吧！','问句和四个小图依次出现，再清板','Do you often …?<br>Love you!<br>看完啦！')

R={'汤':'汤圆','包':'包子（读女孩）','男':'男声（读男孩）','等':'等孩子','拼':'单音拼接'}
o='# 英语第二单元 Part B 讲稿\n\n三年级下册 · 第 19～21 页。由 `做PartB讲稿.py` 生成，改台词改那里。照 `技能包/英语.md`。\n\n编号是 `重用` 或前面出现过的，用已有录音，不再录。单词视频不写字，不介绍怎么记。编号用 b、d 开头，不和 Part A 的 a、t、p 重名。\n第 21 页 number 的答案，课本没有写，是看图和短文定的：1、4、2、3。\n\n课本对照：第 19～21 页的 13 个词在视频一；第 19 页对话和调查、第 20 页看图和歌谣、第 21 页短文和写一写在视频二。\n'
for r in L:
    if r[0]=='#': o+=('\n### '+r[1].strip() if r[1].startswith('　') else '\n## '+r[1])+'\n\n| 编号 | 谁说 | 台词 | 画面 | 板上的字 |\n|---|---|---|---|---|\n'
    else: o+=f'| {r[0]} | {R[r[1]]} | {r[2].replace("|","／")} | {r[3]} | {r[4]} |\n'
o=re.sub(r"(## 视频二[^\n]*\n)\n\| 编号[^\n]*\n\|---[^\n]*\n(?=\n###)",r'\1',o)
open('PartB_讲稿.md','w',encoding='utf-8').write(o)
seen=[]; [seen.append(r) for r in L if re.match(r'[bd]\d',r[0]) and r[0] not in [x[0] for x in seen]]
V={'汤':'汤圆 Zephyr','包':'包子 Leda','男':'男声 Puck'}
D='/Users/yulan/协作/三下预习/'
old=open(D+'施工方案/第一单元/英语/录音清单_PartB.txt',encoding='utf-8').read(); puck='\n'.join(l for l in old.split('\n') if l.startswith('男声 Puck'))
q=f'''英语第二单元 Part B 录音清单。汤圆用 Zephyr，和 {D}英语视频新录/v81.mp3 同一个声音、一样响、一样的格式。包子用 Leda。男声用 Puck。
每句一个 mp3，文件名就是编号，放进 {D}施工方案/第二单元/英语/录音/ 。那个文件夹里已有的文件一个都不动。
只念冒号后面的字，不改、不加、不漏。中文稍慢；英文用标准美音，慢而清楚，不拖长。
中文句子里单独的英文字母念字母名。〔 〕里是单词的一块，后面斜线里是它的音标：只按音标念这一块，不念字母名，不念斜线。每一块之间停一下，最后读整个单词。
her 念 /hɜːr/。dance 念 /dæns/。talk 念 /tɔːk/，l 不出声。song 念 /sɔːŋ/。often 念 /ˈɔːfn/。
{puck}

'''+''.join(f'{r[0]}（{V[r[1]]}）：{r[2]}\n' for r in seen)
have='æ f t ər uː n eɪ b m w ə k s iː er i d r h g ɜːr ɫ l ɔɪ ʊ ɪ ŋ ʃ v ʌ z ɔː ɑː ɔːr e aɪ θ oʊ'.split()
need=[]; [need.append(p) for x in W for y in (x[2],[(0,(x[4].split('|')+[''])[1])] if x[4] else []) for _,p in y if p and p not in need]
SY=[('p','p','picture 开头的音，双唇一碰就放开，只有气声'),('ture','tʃər','picture 末尾的音，念得轻，念得短，不拖长'),('ar','ɑːr','card 中间的音，要卷舌，念大约 1 秒'),('ch','tʃ','much 末尾的音，只有气声，很短')]
assert set(need)-set(have)=={x[1] for x in SY}, set(need)-set(have)
q+='\n【单独的音，最容易错】全部汤圆 Zephyr。只发斜线里的这个音，不念字母名，后面不多加“呃”。\n'+''.join(f's_{x}（汤圆 Zephyr）：/{p}/　{t}\n' for x,p,t in SY)
open('录音清单_PartB.txt','w',encoding='utf-8').write(q); print('句',len(seen),n,'单音',len(SY))
