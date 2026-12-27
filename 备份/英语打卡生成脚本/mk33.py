import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
S=HERE+''
g=open(S+'gen32_A.py',encoding='utf8').read()
def e(a,b,n=1):
    global g
    assert g.count(a)==n,(g.count(a),a[:110]); g=g.replace(a,b)
i=g.index(" st(4,'w','quiz',N,'单词跟读、词汇识义',14"); j=g.index('r(line("    { id: \'dl\', type:')
g=g[:i]+r''' st(4,'w','quiz','A '+N,'单词跟读、词汇识义',10,'先跟读，再选意思',2.5,wd(('fol',W2),('zhw',W3))),
 st(4,'c','talk','A '+C,'朗读',6,'不听原音，自己读歌谣',1.5,tk('cr')),
 st(4,'t','talk','A '+T,'背诵',6,'看着中文和第一个词，把课文背出来',2,tk('cu')),
 st(4,'bt','talk','B '+T,'跟读',5,RR,1.5,tk('Bt')),
 st(4,'bc','talk','B '+CS,'跟读',5,'两个小情景，听一句，读一句',1,tk('Bc')),
 st(4,'x','talk',X,'填空、选回答、听对话、连词成句',8,'做对了都大声读出来',3,"rounds: ['x4'], take: 8"),
 st(5,'w','quiz','A '+LN,'听音选词、单词拼写',10,'听声音，选单词、拼单词',3,wd(('ear',W2),('dct','China Canada teacher student'))),
 st(5,'s','quiz','A '+P,'单词拼写',4,'听声音，拼出 a-e 的单词',1.5,wd(('dct',W3))),
 st(5,'n','talk','A '+LN,'跟读',6,RR,1.5,tk('lf')),
 st(5,'v','talk','A '+V,'朗读',4,RC,1,tk('vr')),
 st(5,'bt','talk','B '+T,'跟读',5,RR,1.5,tk('Bt')),
 st(5,'bl','talk','B '+LN,'跟读',4,RR,1,tk('Bl')),
 st(5,'x','talk',X,'填空、选回答、看中文说英文、连线',9,'做对了都大声读出来',3.5,"rounds: ['x5'], take: 9"),
 st(6,'t','talk','A '+T,'检查背诵',6,'不看提示，把课文背出来',2,tk('ck')),
 st(6,'bw','quiz','B '+N,'单词跟读',10,'10 个新单词，听一个，读一个',2.5,wd(('fol',B1))),
 st(6,'bl','quiz','B '+LN,'单词跟读',4,'boy、girl、woman、man，听一个，读一个',1,wd(('fol',B2))),
 st(6,'bt','talk','B '+T,'跟读',5,RR,1.5,tk('Bt')),
 st(6,'bd','talk','B '+LD,'跟读',8,RR,2,tk('Bd')),
 st(6,'br','talk','B '+RW,'跟读',4,RR,1.5,tk('Br')),
 st(6,'x','talk',X,'前两天做错的题，加新题',8,'先练做错的，再做新题',2.5,"rounds: ['x6'], take: 8"),
 st(7,'bl','quiz','B '+LN,'跟读、看图、听音、识义、拼写',14,'四个单词，五种练法',3.5,wd(('fol',B2),('img','boy man'),('ear','woman girl'),('zhw','man woman'),('dct',B2))),
 st(7,'bw','quiz','B '+N,'看图识词、听音选词、词汇识义',10,'选对了都大声读出来',2.5,wd(('img','neighbour classmate English'),('ear','who he she Mr'),('zhw','after also very'))),
 st(7,'br','talk','B '+RW,'跟读',4,RR,1.5,tk('Br')),
 st(7,'bn','talk','B '+LN,'朗读',4,RC,1,tk('Blr')),
 st(7,'bt','talk','B '+T,'朗读',5,RC,1,tk('Btr')),
 st(7,'bd','talk','B '+LD,'朗读',8,RC,2,tk('Bdr')),
 st(8,'bw','quiz','B '+N,'看图识词、听音选词、词汇识义',14,'选对了都大声读出来',3.5,wd(('img','boy girl woman man who'),('ear','neighbour classmate after also English very'),('zhw','he she Mr'))),
 st(8,'bd','talk','B '+LD,'跟读',8,RR,2,tk('Bd')),
 st(8,'br','talk','B '+RW,'跟读',4,RR,1.5,tk('Br')),
 st(8,'bn','talk','B '+LN,'朗读',4,RC,1,tk('Blr')),
 st(8,'x','talk',X,'填空、选回答、听对话、连词成句',10,'B 部分的重点，做对了都大声读出来',3.5,"rounds: ['x8'], take: 10"),
 st(9,'cs','talk','C '+RT,'全文跟读',13,'故事一共 13 句，听一句，读一句',3.5,tk('Cs')),
 st(9,'x','talk',X,'单元复习',13,'先练第 8 天做错的，再复习 A、B、C',4.5,"rounds: ['x9'], take: 13"),
 st(10,'cs','talk','C '+RT,'全文朗读',13,RC,3,tk('Csr')),
 st(10,'v','talk','A '+V,'做英文名片',3,'说说自己的名字、家乡和年龄',1.5,tk('card')),
 st(10,'x','talk',X,'单元复习',10,'先练第 9 天做错的，再复习 A、B、C',3.5,"rounds: ['x10'], take: 10")]
'''+g[j:]
e('W1="where from','CS="Choose and say"; LD="Listen and do"; RW="Read and write"; RT="Reading time"; B1="who after neighbour Mr classmate he she also English very"; B2="boy girl woman man"\nW1="where from')
e('第一单元 A 部分（第 1、2、3 课）合在一起，挂在第 1 课上，连着打 6 天；视频还是一课一课看','第一单元 7 课合在一起，挂在第 1 课上，连着打 10 天：A 是第 1 到 6 天，B 是第 4 到 8 天，C 是第 9、10 天；视频还是一课一课看')
e('第一单元 A 部分：第 1、2、3 课合起来，连着打 6 天','第一单元 A、B、C 合起来，连着打 10 天')
e("// 第 2、3 课只留视频和提问，练习都在 A 部分的打卡里\\n  l.grp = 'Part A'; u.lessons.slice(1, 3).forEach(x => { x.in = 'l1'; x.steps = x.steps.filter(s => s.type === 'video' || s.type === 'ask'); });",
  "// 别的课只留视频、提问、做海报和自我检查，练习都在这 10 天的打卡里\\n  l.grp = '打卡'; u.lessons.slice(1).forEach(x => { x.in = 'l1'; x.steps = x.steps.filter(s => s.type === 'video' || s.type === 'ask' || s.id === 'ps' || s.id === 'sc').map(s => s.type === 'read' ? { ...s, opt: true } : s); });")
i=g.index('r("ICO.lx = \'"'); j=g.index('\n',i)
g=g[:i]+r'''r("ICO.lx = '","{ const L = UNITS.find(x => x.id === 'en1').lessons[0].steps, V = r => /card/.test(r) ? ICO.ps : /^x/.test(r) ? ICO.qz : r === 'o3' ? ICO.sc : /^(lr|rd|vr|cr|ck|cu|Btr|Blr|Bdr|Csr)$/.test(r) ? ICO.ld : ICO.js; L.forEach(s => { if (s.sec) ICO[s.id] = s.play ? ICO.wa : V(s.rounds[0]); }); } ICO.lx = '")'''+g[j:]
e("LAYS = [1, 2, 3, 4, 5, 6, 7, 8, 15]","LAYS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15]")
e("和第 1 课合在一起，照 A 部分的 6 天练","和第 1 课合在一起，照第一单元的 10 天练"); e("${[1, 2, 3, 4, 5, 6].map(d","${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(d")
# 单词库
e("A 部分的单词：第 1、2、3 课的放在一起","A 部分是第 1、2、3 课的单词，B 部分加上第 4、5、6 课的")
e("const partWords = u => u.lessons.slice(0, 3).flatMap(l => wordsOf(l).items);","const partWords = (u, n = 6) => u.lessons.slice(0, n).flatMap(l => wordsOf(l).items);")
e("const all = partWords(u), by =","const all = partWords(u, st.id.includes('b') ? 6 : 3), by =")
# 课文
e("  const CH = (l.data.find",r"""  // B、C 部分的课文。第 4 个是谁来读：Amy 和齐普是饺子，别的都是汤圆
  const dt = (n, k) => u.lessons[n].data.find(d => d.id === k).lines, G1 = /^(Amy|Zip|Ra)$/, vo = a => a.map(([w, en, z]) => [w, en, z, G1.test(w) ? GIRL : '']), BD = dt(4, 'c').map(([, en, z], i) => ['', en, z, i % 2 ? GIRL : '']);
  const BT = vo(dt(3, 't')), BL = vo(dt(4, 't')), BR = vo(dt(5, 't')), CR = vo(dt(6, 's')), BC = [['', 'Let me help.', '我来帮忙。', GIRL], ['', 'Thank you.', '谢谢你。', ''], ['', 'After you.', '您先请。', ''], ['', 'Thank you.', '谢谢你。', GIRL], ['', 'You\\'re welcome.', '不客气。', '']];
  const CH = (l.data.find""")
e("...Object.fromEntries(['o3', 'x4', 'x5', 'x6']","...Object.fromEntries(Object.entries({ Bt: BT, Bc: BC, Bl: BL, Bd: BD, Br: BR, Cs: CR }).flatMap(([k, set]) => [[k, { s: '跟读', n: '跟读', me: 'all', set }], [k + 'r', { s: '朗读', n: '朗读', me: 'all', set, cold: 1 }]])), ...Object.fromEntries(['o3', 'x4', 'x5', 'x6', 'x8', 'x9', 'x10']")
e('"isMe = all || who === r.me, s = spk(who), say1','"isMe = all || who === r.me, s = L[i][3] ?? spk(who), say1')
# 习题
e("x.rev ? x.who : x.who === A ? B : A, play","x.rev ? x.who : x.me ?? (x.who === A ? B : A), play")
e("duoSay(spk(x.who === A ? B : A) + x.a); let miss","duoSay(spk(x.me ?? (x.who === A ? B : A)) + x.a); let miss")
e("  const EX = {\n    o3:",r"""  // B 部分（第 4、5、6 课）的题
  const an = (z, up, a, no, ex, who = '', me = who === B ? '' : B) => ({ z, up, a, no, ex, who, me, ear: 1 }), rv = (a, up, no, ex, who = '', me = who === B ? '' : B) => ({ a, up, no, ex, who, me, rev: 1 });
  const M = {
    help: fl('我来帮忙。', 'Let me _.', 'help', ['go', 'play', 'like'], 'help 是帮忙，想帮别人就说 Let me help.', B), after: fl('您先请！', '_ you!', 'After', ['Who', 'About', 'Thank'], '让别人先走，说 After you! Thank you 是谢谢你。', B),
    whos: fl('那个女孩是谁？', '_ that girl?', 'Who\\'s', ['What\\'s', 'Where', 'How'], '问“是谁”用 Who\\'s，它就是 Who is。'), that: fl('那是我们的新邻居，埃米。', '_ our new neighbour, Amy.', 'That\\'s', ['Who\\'s', 'What\\'s', 'I\\'m'], 'That\\'s 就是 That is，“那是”。'),
    our: fl('那是我们的新邻居，埃米。', 'That\\'s _ new neighbour, Amy.', 'our', ['my', 'your', 'we'], 'our 是“我们的”，my 是“我的”。'), man: fl('那位男士是谁？', 'Who\\'s that _?', 'man', ['woman', 'boy', 'girl'], 'man 是成年男子，woman 是成年女子。', B),
    mr: fl('那是我的新邻居，林先生。', 'That\\'s my new neighbour, _ Lin.', 'Mr', ['Miss', 'man', 'he'], '称呼男士，在姓前面加 Mr。Miss 用来称呼女士。'), wom: fl('这位女士是我的邻居。', 'The _ is my neighbour.', 'woman', ['man', 'girl', 'boy'], 'woman 是成年女子，girl 是女孩。'),
    cls: fl('迈克是我的同班同学。', 'Mike is my _.', 'classmate', ['neighbour', 'teacher', 'student'], 'classmate 是同班同学，neighbour 是邻居。', B), also: fl('他也是我的邻居。', 'He is _ my neighbour.', 'also', ['too', 'very', 'about'], '“也”放在句子中间用 also，放在最后用 too。', B),
    eng: fl('怀特老师是我的英语老师。', 'Miss White is my _ teacher.', 'English', ['the UK', 'China', 'Canada'], 'English 是英语的，第一个字母要大写。', B), she: fl('（怀特老师）她人很好。', '_ is very nice.', 'She', ['He', 'I', 'We'], '说女士用 She，说男士用 He。', B),
    he: fl('（迈克）他来自加拿大。', '_ is from Canada.', 'He', ['She', 'We', 'I'], 'Mike 是男孩，用 He。', B), very: fl('她人很好。', 'She is _ nice.', 'very', ['also', 'too', 'new'], 'very 是“很，非常”。', B),
    out: fl('我们出去玩吧！', 'Let\\'s go _ and play!', 'out', ['to', 'from', 'here'], 'go out 是出去。', B), thank: an('', 'Thank you.', 'You\\'re welcome.', ['After you!', 'Me too!'], '别人说谢谢，回答 You\\'re welcome.'),
    who: an('', 'Who\\'s that man?', 'That\\'s my new neighbour, Mr Lin.', ['I\\'m from the UK.', 'You\\'re welcome.'], '问那位男士是谁，回答 That\\'s 加上他是谁。', B), who2: an('', 'Who\\'s that girl?', 'That\\'s our new neighbour, Amy.', ['That\\'s my new neighbour, Mr Lin.', 'Thank you.'], '问的是女孩，Mr Lin 是男士。', '', ''),
    help2: an('', 'Let me help. After you!', 'Thank you.', ['I\\'m nine.', 'Who\\'s that girl?'], '别人帮了你，要说 Thank you.', B), see: an('', 'Nice to see you.', 'Nice to see you too.', ['Me too!', 'Thank you.'], '对方说很高兴见到你，回答的时候最后加 too。', B),
    rw: rv('You\\'re welcome.', 'Thank you.', ['Who\\'s that girl?', 'Where are you from?'], '“不客气”前面，对方说的是“谢谢你”。'), rm: rv('That\\'s my new neighbour, Mr Lin.', 'Who\\'s that man?', ['How old are you?', 'What\\'s your name?'], '回答的是那个人是谁，上一句用 Who\\'s 来问。', B)
  };
  const J = {
    mike: TQ([[B, 'Mike is my classmate. He is from Canada.']], '听一听，Mike 来自哪里？', '加拿大', ['美国', '中国'], 'Canada 是加拿大。', 'Mike is my classmate. He is from Canada.', B), zp: TQ([[B, 'Zhang Peng is my classmate. He is also my neighbour.']], '听一听，张鹏是 Amy 的什么人？', '同学，也是邻居', ['只是同学', '只是邻居'], 'also 是“也”，所以两样都是。', 'Zhang Peng is my classmate. He is also my neighbour.', B),
    miss: TQ([[B, 'Miss White is my English teacher. She is very nice.']], '听一听，怀特老师教什么？', '英语', ['语文', '数学'], 'English teacher 是英语老师。', 'Miss White is my English teacher. She is very nice.', B), door: TQ([[B, 'Let me help. After you!'], ['', 'Thank you.']], '听对话，女孩在做什么？', '帮别人的忙', ['问别人的名字', '介绍邻居'], 'Let me help. 是“我来帮忙”。', 'Let me help. After you!', B),
    lin: TQ([[B, 'Who\\'s that man?'], ['', 'That\\'s my new neighbour, Mr Lin.']], '听对话，那位男士是谁？', '林先生', ['怀特老师', '迈克'], 'Mr Lin 就是林先生。', 'That\\'s my new neighbour, Mr Lin.', ''),
    // C 部分的故事
    rus: TQ([['', 'Welcome to Russia! Where are you from?']], '听一听，他们到了哪个国家？', '俄罗斯', ['埃及', '中国'], 'Russia 是俄罗斯，Welcome to 是“欢迎来到”。', 'Welcome to Russia! Where are you from?', ''), bea: TQ([[B, 'Bear, who\\'s that?'], ['', 'That\\'s my neighbour, Beaver.']], '听对话，Bear 的邻居是谁？', '河狸 Beaver', ['拉 Ra', '祖姆 Zoom'], 'Beaver 是河狸。', 'That\\'s my neighbour, Beaver.', ''),
    pan: TQ([[B, 'Look! Pandas! We\\'re back in China!']], '听一听，他们回到了哪里？', '中国', ['俄罗斯', '加拿大'], 'back in China 是“回到中国”。', 'Look! Pandas! We\\'re back in China!', B)
  };
  const Y = {
    meet: an('', 'Hi! I\\'m Ra. Nice to meet you.', 'Nice to meet you too.', ['You\\'re welcome.', 'I\\'m nine.'], '第一次见面，对方说很高兴认识你，回答的时候最后加 too。', B), wf: an('', 'Welcome to Russia! Where are you from?', 'We\\'re from China.', ['Nice to meet you too.', 'What fun!'], '问的是来自哪里，“我们来自”说 We\\'re from。', '', ''),
    we: fl('我们来自中国。', '_ from China.', 'We\\'re', ['I\\'m', 'We', 'He\\'s'], 'We\\'re 就是 We are，“我们是”。'), home: fl('走东走西，还是家里最好！', 'East or west, _ is best!', 'home', ['here', 'China', 'school'], 'home 是家。这句话说的是，走到哪里都是家最好。'),
    book: fl('这本书太酷了！', 'This _ is so cool!', 'book', ['boy', 'cake', 'game'], 'book 是书。', B), cool: zs('多棒的旅行！', 'What a trip!', B), fun: zs('真好玩！', 'What fun!'), mt: zs('我也很高兴认识你。', 'Nice to meet you too.')
  };
  const EX = {
    o3:""")
i=g.index("    x6: [kq('uk2')"); j=g.index("  };\n  // 做这道题最后读的是哪一句",i)
g=g[:i]+r"""    x6: [M.help, kq('uk2'), M.thank, H.hat, M.whos, N.boy, M.help2, REV[4], { zh: sq(5) }, J.door, kq('full'), H.boy, M.after, ANS[6], zs('她是一位老师。', 'She is a teacher.'), kq('where', 1), Hnew, REV[5], kq('full', 1), kq('old', 1), { zh: sq(2) }, kq('from', 1), kq('full', 2), kq('lip'), { ord: sq(8) }, kq('zp')],
    x8: [M.whos, M.who, M.wom, J.mike, od('那是我的新邻居，林先生。', 'That\\'s my new neighbour, Mr Lin.'), M.she, M.also, M.rw, zs('我来帮忙。', 'Let me help.', B), M.after, M.mr, J.zp, M.cls, M.see, od('我们出去玩吧！', 'Let\\'s go out and play!', B), M.that, M.rm, M.eng, zs('不客气。', 'You\\'re welcome.', B), J.lin],
    x9: [M.he, Y.meet, J.rus, kq('uk'), M.man, od('我们来自中国。', 'We\\'re from China.'), M.thank, Y.book, N.day, M.very, J.bea, REV[0], zs('那个女孩是谁？', 'Who\\'s that girl?'), Y.we, M.our, N.cake, J.miss, Y.cool, kq('old'), M.out, M.who2, H.stu, M.help, kq('place'), Y.mt, M.cls],
    x10: [Y.home, Y.wf, M.eng, J.pan, od('她人很好。', 'She is very nice.', B), kq('about'), M.who2, N.tea, Y.fun, M.out, Y.we, M.also, H.cake, kq('whats'), M.mr, Y.mt, ANS[4], M.she, J.zp, od('那是我的邻居，河狸。', 'That\\'s my neighbour, Beaver.')]
"""+g[j:]
i=g.index("  // 第 6 天：前两天选错的先练"); j=g.index("\n",g.index("  const redo = ",i))
g=g[:i]+r"""  // 第 6、9、10 天：前面选错的先练，最多占一大半，剩下的用新题
  const RE = { x6: ['a4x', 'a5x'], x9: ['a8x'], x10: ['a9x'] }, redo = id => { const from = RE[id] || [], bad = from.flatMap(k => D[`s_${u.id}-${l.id}-${k}`]?.lg || []).filter(y => y[2] === false).map(y => y[0]); return from.flatMap(k => EX['x' + k.slice(1, -1)]).filter((x, i, a) => bad.includes(enOfQ(x)) && a.findIndex(z => enOfQ(z) === enOfQ(x)) === i).slice(0, 6); };"""+g[j:]
e("Q = [...(r.id === 'x6' ? redo() : []), ...Array.from({ length: tk }, (_, i) => Q0[(k0 + i) % Q0.length])].slice(0, tk)","R0 = redo(r.id), Q = [...R0, ...Array.from({ length: tk }, (_, i) => Q0[(k0 + i) % Q0.length]).filter(x => !R0.some(y => enOfQ(y) === enOfQ(x)))].slice(0, tk)")
# 点词
e("hate: ['讨厌', 'heɪt'] }","hate: ['讨厌', 'heɪt'], let: ['让', 'let'], help: ['帮忙', 'help'], thank: ['谢谢', 'θæŋk'], 'you\\\\'re': ['你是', 'jɔː'], welcome: ['欢迎；You\\\\'re welcome 是不客气', 'ˈwelkəm'], 'who\\\\'s': ['是谁', 'huːz'], that: ['那个', 'ðæt'], 'that\\\\'s': ['那是', 'ðæts'], our: ['我们的', 'ˈaʊə'], lin: ['林，林先生的姓', ''], see: ['看见', 'siː'], go: ['去', 'ɡəʊ'], out: ['出去，在外面', 'aʊt'], mike: ['迈克，男孩的名字', 'maɪk'], miss: ['小姐；女老师', 'mɪs'], white: ['怀特，老师的姓', 'waɪt'], mum: ['妈妈', 'mʌm'], school: ['学校', 'skuːl'], look: ['看', 'lʊk'], 'this': ['这个', 'ðɪs'], book: ['书', 'bʊk'], so: ['这么；太', 'səʊ'], cool: ['酷的', 'kuːl'], wow: ['哇', 'waʊ'], russia: ['俄罗斯', 'ˈrʌʃə'], 'we\\\\'re': ['我们是', 'wɪə'], zip: ['齐普，松鼠的名字', 'zɪp'], zoom: ['祖姆，小熊的名字', 'zuːm'], ra: ['拉，骆驼的名字', 'rɑː'], bear: ['熊', 'beə'], beaver: ['河狸', 'ˈbiːvə'], pandas: ['大熊猫', 'ˈpændəz'], back: ['回来', 'bæk'], 'in': ['在……里', 'ɪn'], east: ['东', 'iːst'], or: ['或者', 'ɔː'], west: ['西', 'west'], home: ['家', 'həʊm'], best: ['最好的', 'best'], trip: ['旅行', 'trɪp'], fun: ['乐趣', 'fʌn'] }")
e("grid-template-columns:150px 1fr;gap:20px;margin-top:10px;min-height:420px}.eyd{display:grid;gap:8px;align-content:start}","grid-template-columns:230px 1fr;gap:20px;margin-top:10px;min-height:450px}.eyd{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-content:start}")
g=g.replace("open(S+'r32.py'","open(S+'r33.py'")
open(S+'gen33.py','w',encoding='utf8').write(g)
