// 第一单元打卡第 1～7 天内容（照 14 天打卡清单与任务要求排好；不改动原有文件）
// 单词取 U1A_WORDS（一单元内容.js）与 U1_WORDS（每日内容.js），句子取 S1（一单元内容.js）与 REVIEW_LINES（素材和图.js）

// 第 1 天选做小绘本：The Red Bag（8 页，一页一句）
const U1_BOOK1 = [
  { en: 'Today I see a red bag.', zh: '今天我看见一个红色的包。', snd: '录音_视频原声/bk1.mp3', pic: '做页面/打卡/绘本图/bk1.jpg' },
  { en: 'Where is it from?', zh: '它从哪里来？', snd: '录音_视频原声/bk2.mp3', pic: '做页面/打卡/绘本图/bk2.jpg' },
  { en: 'Is it from the UK?', zh: '它来自英国吗？', snd: '录音_视频原声/bk3.mp3', pic: '做页面/打卡/绘本图/bk3.jpg' },
  { en: 'Is it from Canada?', zh: '它来自加拿大吗？', snd: '录音_视频原声/bk4.mp3', pic: '做页面/打卡/绘本图/bk4.jpg' },
  { en: 'Is it from the USA?', zh: '它来自美国吗？', snd: '录音_视频原声/bk5.mp3', pic: '做页面/打卡/绘本图/bk5.jpg' },
  { en: 'Is it from China?', zh: '它来自中国吗？', snd: '录音_视频原声/bk6.mp3', pic: '做页面/打卡/绘本图/bk6.jpg' },
  { en: 'Yes! It is from China.', zh: '是的！它来自中国。', snd: '录音_视频原声/bk7.mp3', pic: '做页面/打卡/绘本图/bk7.jpg' },
  { en: 'It is from my friend!', zh: '它是我朋友送的！', snd: '录音_视频原声/bk8.mp3', pic: '做页面/打卡/绘本图/bk8.jpg' }
];

// 第一单元 7 站（第 1～7 天）
const U1_STOPS = [
  ['school', 'New School', '新学校'],
  ['friends', 'New Friends', '新朋友'],
  ['neighbours', 'My Neighbours', '我的邻居'],
  ['classmates', 'My Classmates', '我的同学'],
  ['music', 'Music Room', '音乐室'],
  ['food', 'Food Festival', '美食节'],
  ['party', 'Friend Party', '朋友派对']
];

// 按音拼写分块（同一音的字母连成一块；没有单音录音，写错只读整词）
const U1_SP1 = {
  where: ['wh', 'ere'],
  from: ['f', 'r', 'o', 'm'],
  about: ['a', 'b', 'ou', 't'],
  UK: ['U', 'K'],
  China: ['Ch', 'i', 'n', 'a'],
  Canada: ['C', 'a', 'n', 'a', 'd', 'a'],
  USA: ['U', 'S', 'A'],
  today: ['t', 'o', 'd', 'ay'],
  teacher: ['t', 'ea', 'ch', 'er'],
  student: ['s', 't', 'u', 'd', 'e', 'n', 't'],
  after: ['a', 'f', 't', 'er'],
  neighbour: ['n', 'eigh', 'b', 'our'],
  girl: ['g', 'ir', 'l'],
  who: ['wh', 'o'],
  boy: ['b', 'oy'],
  man: ['m', 'a', 'n'],
  woman: ['w', 'o', 'm', 'a', 'n'],
  Mr: ['M', 'r'],
  classmate: ['c', 'l', 'a', 'ss', 'm', 'ate'],
  he: ['h', 'e'],
  English: ['E', 'n', 'g', 'l', 'i', 'sh'],
  she: ['sh', 'e'],
  very: ['v', 'e', 'r', 'y']
};

// 第一单元 Let's spell 的 9 个例词（6 个 a-e + 3 个 a；后接 S1.ls1 的 6 句，共 15 项）
const U1_SPELL_WORDS = [
  { w: 'cake', py: 'keɪk', full: '蛋糕', snd: '录音_一单元/w_cake.mp3', red: [1, 3], tip: 'a-e 读 /eɪ/，末尾的 e 不出声' },
  { w: 'name', py: 'neɪm', full: '名字', snd: '录音_一单元/w_name.mp3', red: [1, 3], tip: 'a-e 读 /eɪ/，末尾的 e 不出声' },
  { w: 'make', py: 'meɪk', full: '做', snd: '录音_一单元/w_make.mp3', red: [1, 3], tip: 'a-e 读 /eɪ/，末尾的 e 不出声' },
  { w: 'game', py: 'ɡeɪm', full: '游戏', snd: '录音_一单元/w_game.mp3', red: [1, 3], tip: 'a-e 读 /eɪ/，末尾的 e 不出声' },
  { w: 'date', py: 'deɪt', full: '日期', snd: '录音_一单元/w_date.mp3', red: [1, 3], tip: 'a-e 读 /eɪ/，末尾的 e 不出声' },
  { w: 'hate', py: 'heɪt', full: '讨厌', snd: '录音_一单元/w_hate.mp3', red: [1, 3], tip: 'a-e 读 /eɪ/，末尾的 e 不出声' },
  { w: 'cat', py: 'kæt', full: '猫', snd: '录音_一单元/w_cat.mp3', red: [1], tip: 'a 读 /æ/' },
  { w: 'dad', py: 'dæd', full: '爸爸', snd: '录音_一单元/w_dad.mp3', red: [1], tip: 'a 读 /æ/' },
  { w: 'hat', py: 'hæt', full: '帽子', snd: '录音_一单元/w_hat.mp3', red: [1], tip: 'a 读 /æ/' }
];

// 第一单元第 1～7 天说一说配图（均取已有一单元图片）
const U1_CHAT_PICS = {
  1: '做页面/打卡/一单元图/a2.jpg',
  2: '做页面/打卡/一单元图/a1.jpg',
  3: '做页面/打卡/课文图/u1b06.jpg',
  4: '做页面/打卡/一单元图/e3.jpg',
  5: '做页面/打卡/一单元图/c2.jpg',
  6: '做页面/打卡/复习图/c2.jpg',
  7: '做页面/打卡/一单元图/a2.jpg'
};

// 第一单元第 1～7 天每日打卡配置（先复习再新学）
const U1_DAYS = {
  '1': {
    steps: [
      { key: 'ar', title: '跟读 Part A', kind: 'wread', src: 'U1A', tag: '今天新学' },
      { key: 'as', title: '看词选中文', kind: 'wsee', src: 'U1A', tag: '今天新学' },
      { key: 'at', title: "Let's talk A", kind: 'follow', src: 'at1', tag: '今天新学' },
      { key: 'ac', title: '两首歌谣', kind: 'follow', src: 'ac1', tag: '今天新学' },
      { key: 'al', title: 'A 句子', kind: 'follow', src: 'al1', tag: '今天新学' },
      { key: 'book', title: '小绘本 The Red Bag', kind: 'follow', src: 'book1', tag: '选做', optional: true, unit: '页' }
    ],
    chat: {
      en: 'Where are you from?',
      zh: '你来自哪里？',
      snd: '录音_课文视频男声/at1_04.mp3',
      tag: '今天新学',
      hints: [
        ["I'm from China.", '我来自中国。']
      ]
    }
  },
  '2': {
    steps: [
      { key: 'ar', title: '跟读 Part A', kind: 'wread', src: 'U1A', tag: '复习' },
      { key: 'ah', title: '听音选中文', kind: 'whear', src: 'U1A', tag: '复习' },
      { key: 'at', title: "Let's talk A", kind: 'follow', src: 'at1', tag: '复习' },
      { key: 'ac', title: '两首歌谣', kind: 'follow', src: 'ac1', tag: '复习' },
      { key: 'ls', title: "Let's spell", kind: 'spell', src: 'ls1', tag: '今天新学' }
    ],
    chat: {
      en: "What's your name?",
      zh: '你叫什么名字？',
      snd: '录音_视频原声/al1_03.mp3',
      hints: [
        ['My name is ….', '我叫……']
      ]
    }
  },
  '3': {
    steps: [
      { key: 'as', title: '按音拼写 A', kind: 'sp1', src: 'U1A', tag: '复习' },
      { key: 'at', title: "背 Let's talk A", kind: 'recite', mode: 'cn', src: 'at1', seg: '1At', tag: '复习' },
      { key: 'ls', title: "Let's spell", kind: 'spell', src: 'ls1', tag: '复习' },
      { key: 'al', title: 'A 句子', kind: 'follow', src: 'al1', tag: '复习' },
      { key: 'br', title: '跟读 Part B', kind: 'wread', src: 'U1B', tag: '今天新学' },
      { key: 'bs', title: '看词选中文', kind: 'wsee', src: 'U1B', tag: '今天新学' },
      { key: 'bt', title: "Let's talk B", kind: 'follow', src: 'bt1', tag: '今天新学' }
    ],
    chat: {
      en: 'Nice to see you.',
      zh: '见到你真高兴。',
      snd: '录音_视频原声/u1b06.mp3',
      hints: [
        ['Nice to see you too.', '见到你我也很高兴。']
      ]
    }
  },
  '4': {
    steps: [
      { key: 'br', title: '跟读 Part B', kind: 'wread', src: 'U1B', tag: '复习' },
      { key: 'bh', title: '听音选中文', kind: 'whear', src: 'U1B', tag: '复习' },
      { key: 'bt', title: "Let's talk B", kind: 'follow', src: 'bt1', tag: '复习' },
      { key: 'bl', title: 'B 句子', kind: 'follow', src: 'bl1', tag: '今天新学' },
      { key: 'bd', title: '日记短文', kind: 'follow', src: 'br1', tag: '今天新学' }
    ],
    chat: {
      en: 'How are you today?',
      zh: '你今天好吗？',
      snd: '录音_视频原声/bl1_09.mp3',
      hints: [
        ["I'm fine, thank you.", '我很好，谢谢你。']
      ]
    }
  },
  '5': {
    steps: [
      { key: 'as', title: '按音拼写 A', kind: 'sp1', src: 'U1A', tag: '复习' },
      { key: 'at', title: "背 Let's talk A", kind: 'recite', mode: 'pic', src: 'at1', seg: '1At', tag: '复习' },
      { key: 'ls', title: "Let's spell", kind: 'spell', src: 'ls1', tag: '复习' },
      { key: 'bs1', title: '按音拼写 B', kind: 'sp1', src: 'U1B', tag: '复习' },
      { key: 'bt', title: "背 Let's talk B", kind: 'recite', mode: 'cn', src: 'bt1', seg: '1Bt', tag: '复习' },
      { key: 'bl', title: 'B 句子', kind: 'follow', src: 'bl1', tag: '复习' }
    ],
    chat: {
      en: 'How old are you?',
      zh: '你几岁了？',
      snd: '录音_视频原声/al1_05.mp3',
      hints: [
        ["I'm nine.", '我九岁了。']
      ]
    }
  },
  '6': {
    steps: [
      { key: 'ac', title: '两首歌谣', kind: 'follow', src: 'ac1', tag: '复习' },
      { key: 'bd', title: '日记短文', kind: 'follow', src: 'br1', tag: '复习' },
      { key: 'c1a', title: 'Part C 一组', kind: 'follow', src: 'REVIEW', tag: '今天新学' },
      { key: 'c1b', title: 'Part C 二组', kind: 'follow', src: 'c1b', tag: '今天新学' },
      { key: 'c1c', title: 'Part C 三组', kind: 'follow', src: 'c1c', tag: '今天新学' }
    ],
    chat: {
      en: 'Do you like pineapple rice?',
      zh: '你喜欢菠萝饭吗？',
      snd: '录音_草莓补8句/c03.mp3',
      hints: [
        ['Yes, I do.', '是的，我喜欢。'],
        ["No, I don't.", '不，我不喜欢。']
      ]
    }
  },
  '7': {
    steps: [
      { key: 'as2', title: '字母拼写 A', kind: 'sp2', src: 'U1A', tag: '复习' },
      { key: 'at', title: "背 Let's talk A", kind: 'recite', mode: 'all', src: 'at1', seg: '1At', tag: '复习' },
      { key: 'ls', title: "Let's spell", kind: 'spell', src: 'ls1', tag: '复习' },
      { key: 'bs1', title: '按音拼写 B', kind: 'sp1', src: 'U1B', tag: '复习' },
      { key: 'bt', title: "背 Let's talk B", kind: 'recite', mode: 'pic', src: 'bt1', seg: '1Bt', tag: '复习' },
      { key: 'c1b', title: 'Part C 二组', kind: 'follow', src: 'c1b', tag: '复习' }
    ],
    chat: {
      en: 'Where are you from?',
      zh: '你来自哪里？',
      snd: '录音_课文视频男声/at1_04.mp3',
      hints: [
        ["I'm from China.", '我来自中国。']
      ]
    }
  }
};

// 补充第一单元点词释义与近音表（运行在 拼写.js 之后，不改原有文件）
if (typeof GLOSS !== 'undefined') {
  Object.assign(GLOSS, {
    where: ['在哪里；到哪里', 'weə(r)', '录音_一单元/w_where.mp3'],
    from: ['来自，从……来', 'frɒm', '录音_一单元/w_from.mp3'],
    about: ['大约；关于', 'əˈbaʊt', '录音_一单元/w_about.mp3'],
    uk: ['英国', 'ˌjuː ˈkeɪ', '录音_一单元/w_UK.mp3'],
    china: ['中国', 'ˈtʃaɪnə', '录音_一单元/w_China.mp3'],
    canada: ['加拿大', 'ˈkænədə', '录音_一单元/w_Canada.mp3'],
    usa: ['美国', 'ˌjuː es ˈeɪ', '录音_一单元/w_USA.mp3'],
    today: ['今天', 'təˈdeɪ', '录音_一单元/w_today.mp3'],
    teacher: ['教师', 'ˈtiːtʃə(r)', '录音_一单元/w_teacher.mp3'],
    student: ['学生', 'ˈstjuːdnt', '录音_一单元/w_student.mp3'],
    students: ['学生（复数）', 'ˈstjuːdnts', '录音_一单元/w_student.mp3'],
    man: ['男人', 'mæn', '录音_打卡2到7/w_man.mp3'],
    woman: ['女人', 'ˈwʊmən', '录音_打卡2到7/w_woman.mp3'],
    classmate: ['同班同学', 'ˈklɑːsmeɪt', '录音_打卡2到7/w_classmate.mp3'],
    english: ['英语', 'ˈɪŋɡlɪʃ', '录音_打卡2到7/w_English.mp3'],
    very: ['非常', 'ˈveri', '录音_打卡2到7/w_very.mp3'],
    cake: ['蛋糕', 'keɪk', '录音_一单元/w_cake.mp3'],
    name: ['名字', 'neɪm', '录音_一单元/w_name.mp3'],
    make: ['做；制作', 'meɪk', '录音_一单元/w_make.mp3'],
    game: ['游戏', 'ɡeɪm', '录音_一单元/w_game.mp3'],
    date: ['日期', 'deɪt', '录音_一单元/w_date.mp3'],
    hate: ['讨厌', 'heɪt', '录音_一单元/w_hate.mp3'],
    cat: ['猫', 'kæt', '录音_一单元/w_cat.mp3'],
    dad: ['爸爸', 'dæd', '录音_一单元/w_dad.mp3'],
    hat: ['帽子', 'hæt', '录音_一单元/w_hat.mp3'],
    hi: ['你好', 'haɪ'],
    hello: ['你好', 'həˈləʊ'],
    "i'm": ['我是（I am）', 'aɪm'],
    "what's": ['是什么（what is）', 'wɒts'],
    "name's": ['名字是（name is）', 'neɪmz'],
    "she's": ['她是（she is）', 'ʃiːz'],
    "he's": ['他是（he is）', 'hiːz'],
    "we're": ['我们是（we are）', 'wɪə(r)'],
    here: ['这里', 'hɪə(r)'],
    give: ['给', 'ɡɪv'],
    try: ['尝试', 'traɪ'],
    wave: ['挥手', 'weɪv'],
    hand: ['手', 'hænd'],
    shy: ['害羞的', 'ʃaɪ'],
    two: ['二；两个', 'tuː'],
    how: ['怎样；多大', 'haʊ'],
    old: ['……岁的；老的', 'əʊld'],
    thank: ['谢谢', 'θæŋk'],
    this: ['这；这个', 'ðɪs'],
    meet: ['认识；遇见', 'miːt'],
    east: ['东', 'iːst'],
    west: ['西', 'west'],
    home: ['家', 'həʊm'],
    best: ['最好的', 'best'],
    pineapple: ['菠萝', 'ˈpaɪnæpl'],
    rice: ['米饭', 'raɪs'],
    thailand: ['泰国', 'ˈtaɪlænd'],
    russia: ['俄罗斯', 'ˈrʌʃə'],
    school: ['学校', 'skuːl'],
    miss: ['小姐；女士', 'mɪs'],
    book: ['书', 'bʊk'],
    cool: ['酷的', 'kuːl'],
    look: ['看', 'lʊk'],
    bear: ['熊', 'beə(r)'],
    pandas: ['大熊猫（复数）', 'ˈpændəz'],
    back: ['回来', 'bæk'],
    trip: ['旅行', 'trɪp'],
    fine: ['很好', 'faɪn'],
    nine: ['九', 'naɪn'],
    red: ['红色的', 'red'],
    bag: ['包；书包', 'bæɡ']
  });
}

if (typeof SAME_WORD !== 'undefined') {
  Object.assign(SAME_WORD, {
    where: /^(where|wear|ware)$/,
    UK: /^(uk|youk)$/,
    USA: /^(usa)$/,
    Mr: /^(mr|mister)$/,
    who: /^(who|hoo|hu)$/,
    boy: /^(boy|buoy)$/
  });
}

if (typeof NEAR_WORD !== 'undefined') {
  Object.assign(NEAR_WORD, Object.fromEntries(Object.entries({
    where: 'were hair bear there',
    from: 'form farm prom',
    about: 'boat bout',
    UK: 'okay you',
    China: 'china shiner',
    Canada: 'canadian',
    USA: 'use say',
    today: 'day to',
    teacher: 'teach feature',
    student: 'students',
    after: 'laughter',
    neighbour: 'neighbor neighbors',
    girl: 'girls curl pearl',
    who: 'how whose whom',
    boy: 'boys toy joy',
    man: 'men pan van fan',
    woman: 'women',
    Mr: 'mister missed',
    classmate: 'classmates class',
    English: 'anglish',
    very: 'berry ferry marry',
    cake: 'bake lake take wake',
    name: 'same came game',
    make: 'take bake cake',
    game: 'name came same',
    date: 'late gate fate',
    hate: 'eight ate late',
    cat: 'hat bat rat sat mat',
    dad: 'bad sad mad had',
    hat: 'cat bat rat sat mat'
  }).map(([k, v]) => [k, new Set(v.split(' '))])));
}
