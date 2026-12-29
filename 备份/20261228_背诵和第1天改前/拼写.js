// 第二单元 24 个词完整数据（Part A 11 词 + Part B 13 词，字段与单音录音路径均取自 英语_单词.html 的 W）
// 另含 Part B 13 个词的词图（补进 WPIC，图形定义编号前缀 wq-，避免和已有编号重名）与拼写辅助
const U2_WORDS = [
  {
    w: 'has', cn: '具有', full: '具有', pos: 'v.',
    pre: '<small>（have 的第三人称单数形式）</small>',
    note: '<small>（某种外表、特性或特征）</small>',
    py: 'hæz', snd: '录音_连读定稿/剪开/has.wav', part: 'A',
    vb: '400 290 400 260',
    sp: [
      ['h', 'h', '录音_连读定稿/剪开/has_0.wav'],
      ['a', 'æ', '录音_连读定稿/剪开/has_1.wav'],
      ['s', 'z', '录音_连读定稿/剪开/has_2.wav']
    ]
  },
  {
    w: 'long', cn: '长的', full: '长的', pos: 'adj.',
    pre: '<small>（长度或距离）</small>', note: '',
    py: 'lɒŋ', snd: '录音_连读定稿/剪开/long.wav', part: 'A',
    vb: '400 290 400 260',
    sp: [
      ['l', 'l', '录音_连读定稿/剪开/l_统一.wav'],
      ['o', 'ɒ', '录音_连读定稿/剪开/long_1.wav'],
      ['ng', 'ŋ', '录音_连读定稿/剪开/long_2.wav']
    ]
  },
  {
    w: 'body', cn: '身体', full: '身体', pos: 'n.',
    pre: '', note: '',
    py: 'ˈbɒdi', snd: '录音_连读定稿/剪开/body.wav', part: 'A',
    vb: '400 290 400 260',
    sp: [
      ['b', 'ˈb', '录音_连读定稿/剪开/body_0.wav'],
      ['o', 'ɒ', '录音_连读定稿/剪开/body_1.wav'],
      ['d', 'd', '录音_连读定稿/剪开/body_2.wav'],
      ['y', 'i', '录音_连读定稿/剪开/body_3衣.wav']
    ]
  },
  {
    w: 'short', cn: '短的；个子矮的', full: '短的；个子矮的', pos: 'adj.',
    pre: '', note: '',
    py: 'ʃɔːt', snd: '录音_连读定稿/剪开/short.wav', part: 'A',
    vb: '400 290 400 260',
    sp: [
      ['sh', 'ʃ', '录音_连读定稿/剪开/short_0.wav'],
      ['or', 'ɔː', '录音_连读定稿/剪开/short_1.wav'],
      ['t', 't', '录音_连读定稿/剪开/short_2.wav']
    ]
  },
  {
    w: 'leg', cn: '腿', full: '腿', pos: 'n.',
    pre: '', note: '',
    py: 'leg', snd: '录音_连读定稿/剪开/leg.wav', part: 'A',
    vb: '400 290 400 260',
    sp: [
      ['l', 'l', '录音_连读定稿/剪开/l_统一.wav'],
      ['e', 'e', '录音_连读定稿/剪开/leg_1.wav'],
      ['g', 'g', '录音_连读定稿/剪开/leg_2.wav']
    ]
  },
  {
    w: 'right', cn: '准确，确切，恰当', full: '准确，确切，恰当', pos: 'adj.',
    pre: '<small>（意见或判断）</small>', note: '',
    py: 'raɪt', snd: '录音_连读定稿/剪开/right.wav', part: 'A',
    vb: '690 120 300 230',
    sp: [
      ['r', 'r', '录音_连读定稿/剪开/r_统一.wav'],
      ['igh', 'aɪ', '录音_连读定稿/剪开/right_1.wav'],
      ['t', 't', '录音_连读定稿/剪开/right_2.wav']
    ]
  },
  {
    w: 'fat', cn: '肥的；肥胖的', full: '肥的；肥胖的', pos: 'adj.',
    pre: '', note: '',
    py: 'fæt', snd: '录音_连读定稿/剪开/fat.wav', part: 'A',
    vb: '0 0 300 380',
    sp: [
      ['f', 'f', '录音_连读定稿/剪开/fat_0.wav'],
      ['a', 'æ', '录音_连读定稿/剪开/fat_1.wav'],
      ['t', 't', '录音_连读定稿/剪开/fat_2.wav']
    ]
  },
  {
    w: 'thin', cn: '瘦的', full: '瘦的', pos: 'adj.',
    pre: '', note: '',
    py: 'θɪn', snd: '录音_连读定稿/剪开/thin.wav', part: 'A',
    vb: '0 0 300 380',
    sp: [
      ['th', 'θ', '录音_连读定稿/剪开/thin_0.wav'],
      ['i', 'ɪ', '录音_连读定稿/剪开/thin_1.wav'],
      ['n', 'n', '录音_连读定稿/剪开/thin_2.wav']
    ]
  },
  {
    w: 'slow', cn: '缓慢的；慢的', full: '缓慢的；慢的', pos: 'adj.',
    pre: '', note: '',
    py: 'sləʊ', snd: '录音_连读定稿/剪开/slow.wav', part: 'A',
    vb: '0 0 300 380',
    sp: [
      ['s', 's', '录音_连读定稿/剪开/slow_0.wav'],
      ['l', 'l', '录音_连读定稿/剪开/l_统一.wav'],
      ['ow', 'əʊ', '录音_连读定稿/剪开/slow_2.wav']
    ]
  },
  {
    w: 'love', cn: '喜爱；爱', full: '喜爱；爱', pos: 'v.',
    pre: '', note: '',
    py: 'lʌv', snd: '录音_连读定稿/剪开/love.wav', part: 'A',
    vb: '240 40 640 500',
    sp: [
      ['l', 'l', '录音_连读定稿/剪开/l_统一.wav'],
      ['o', 'ʌ', '录音_连读定稿/剪开/love_1.wav'],
      ['ve', 'v', '录音_连读定稿/剪开/love_2.wav']
    ]
  },
  {
    w: 'tail', cn: '尾；尾巴', full: '尾；尾巴', pos: 'n.',
    pre: '', note: '',
    py: 'teɪl', snd: '录音_连读定稿/剪开/tail.wav', part: 'A',
    vb: '0 0 300 380',
    sp: [
      ['t', 't', '录音_连读定稿/剪开/tail_0.wav'],
      ['ai', 'eɪ', '录音_连读定稿/剪开/tail_1.wav'],
      ['l', 'l', '录音_连读定稿/剪开/all.wav']
    ]
  },
  {
    w: 'her', cn: '她；她的', full: '她；她的', pos: 'pron.',
    pre: '', note: '',
    py: 'hɜː(r)', snd: '录音_连读定稿/剪开/her.wav', part: 'B',
    vb: '0 0 1040 560',
    sp: [
      ['h', 'h', '录音_连读定稿/剪开/her_0.wav'],
      ['er', 'ɜː(r)', '录音_连读定稿/剪开/her_1.wav']
    ]
  },
  {
    w: 'gift', cn: '礼物', full: '礼物', pos: 'n.',
    pre: '', note: '',
    py: 'gɪft', snd: '录音_连读定稿/剪开/gift.wav', part: 'B',
    vb: '0 0 1040 560',
    sp: [
      ['g', 'g', '录音_连读定稿/剪开/gift_0.wav'],
      ['i', 'ɪ', '录音_连读定稿/剪开/gift_1.wav'],
      ['f', 'f', '录音_连读定稿/剪开/gift_2.wav'],
      ['t', 't', '录音_连读定稿/剪开/gift_3.wav']
    ]
  },
  {
    w: 'picture', cn: '图画；绘画', full: '图画；绘画', pos: 'n.',
    pre: '', note: '',
    py: 'ˈpɪktʃə(r)', snd: '录音_连读定稿/剪开/picture.wav', part: 'B',
    vb: '300 60 440 500',
    sp: [
      ['p', 'ˈp', '录音_连读定稿/剪开/picture_0.wav'],
      ['i', 'ɪ', '录音_连读定稿/剪开/picture_1.wav'],
      ['c', 'k', '录音_连读定稿/剪开/picture_2.wav'],
      ['ture', 'tʃə(r)', '录音_连读定稿/剪开/picture_3.wav']
    ]
  },
  {
    w: 'card', cn: '贺卡；慰问卡；卡片', full: '贺卡；慰问卡；卡片', pos: 'n.',
    pre: '', note: '',
    py: 'kɑːd', snd: '录音_连读定稿/剪开/card.wav', part: 'B',
    vb: '230 372 560 188',
    sp: [
      ['c', 'k', '录音_连读定稿/剪开/card_0.wav'],
      ['ar', 'ɑː', '录音_连读定稿/剪开/card_1.wav'],
      ['d', 'd', '录音_连读定稿/剪开/card_2.wav']
    ]
  },
  {
    w: 'sing', cn: '唱（歌）；演唱', full: '唱（歌）；演唱', pos: 'v.',
    pre: '', note: '',
    py: 'sɪŋ', snd: '录音_连读定稿/剪开/sing.wav', part: 'B',
    vb: '560 0 420 330',
    sp: [
      ['s', 's', '录音_连读定稿/剪开/sing_0.wav'],
      ['i', 'ɪ', '录音_连读定稿/剪开/sing_1.wav'],
      ['ng', 'ŋ', '录音_连读定稿/剪开/sing_2.wav']
    ]
  },
  {
    w: 'dance', cn: '跳舞', full: '跳舞', pos: 'v.',
    pre: '', note: '',
    py: 'dɑːns', snd: '录音_连读定稿/剪开/dance.wav', part: 'B',
    vb: '410 200 210 360',
    sp: [
      ['d', 'd', '录音_连读定稿/剪开/dance_0.wav'],
      ['a', 'ɑː', '录音_连读定稿/剪开/dance_1.wav'],
      ['n', 'n', '录音_连读定稿/剪开/dance_2.wav'],
      ['ce', 's', '录音_连读定稿/剪开/dance_3.wav']
    ]
  },
  {
    w: 'face', cn: '脸；面孔', full: '脸；面孔', pos: 'n.',
    pre: '', note: '',
    py: 'feɪs', snd: '录音_连读定稿/剪开/face.wav', part: 'B',
    vb: '250 0 540 480',
    sp: [
      ['f', 'f', '录音_连读定稿/剪开/face_0.wav'],
      ['a', 'eɪ', '录音_连读定稿/剪开/face_1.wav'],
      ['ce', 's', '录音_连读定稿/剪开/face_2.wav']
    ]
  },
  {
    w: 'all', cn: '所有；全部', full: '所有；全部', pos: 'pron.',
    pre: '', note: '',
    py: 'ɔːl', snd: '录音_连读定稿/剪开/all.wav', part: 'B',
    vb: '340 40 360 500',
    sp: [
      ['a', 'ɔː', '录音_连读定稿/剪开/all_0.wav'],
      ['ll', 'l', '录音_词尾l/甲.wav']
    ]
  },
  {
    w: 'so', cn: '这么，那么', full: '这么，那么', pos: 'adv.',
    pre: '<small>（表示大小或数量）</small>', note: '',
    py: 'səʊ', snd: '录音_连读定稿/剪开/so.wav', part: 'B',
    vb: '90 70 860 430',
    sp: [
      ['s', 's', '录音_连读定稿/剪开/so_0.wav'],
      ['o', 'əʊ', '录音_连读定稿/剪开/so_1.wav']
    ]
  },
  {
    w: 'talk', cn: '讲，说；说话', full: '讲，说；说话', pos: 'v.',
    pre: '<small>（用某种语言）</small>', note: '',
    py: 'tɔːk', snd: '录音_连读定稿/剪开/talk.wav', part: 'B',
    vb: '0 0 1040 560',
    sp: [
      ['t', 't', '录音_连读定稿/剪开/talk_0.wav'],
      ['al', 'ɔː', '录音_连读定稿/剪开/talk_1.wav'],
      ['k', 'k', '录音_连读定稿/剪开/talk_2.wav']
    ]
  },
  {
    w: 'song', cn: '歌；歌曲', full: '歌；歌曲', pos: 'n.',
    pre: '', note: '',
    py: 'sɒŋ', snd: '录音_连读定稿/剪开/song.wav', part: 'B',
    vb: '0 0 400 300',
    sp: [
      ['s', 's', '录音_连读定稿/剪开/song_0.wav'],
      ['o', 'ɒ', '录音_连读定稿/剪开/song_1.wav'],
      ['ng', 'ŋ', '录音_连读定稿/剪开/song_2.wav']
    ]
  },
  {
    w: 'or', cn: '或；或者；还是', full: '或；或者；还是', pos: 'conj.',
    pre: '', note: '',
    py: 'ɔː(r)', snd: '录音_连读定稿/剪开/or.wav', part: 'B',
    vb: '0 60 1040 440',
    sp: [
      ['or', 'ɔː(r)', '录音_连读定稿/剪开/or_0.wav']
    ]
  },
  {
    w: 'much', cn: '许多；大量', full: '许多；大量', pos: 'pron.',
    pre: '', note: '',
    py: 'mʌtʃ', snd: '录音_连读定稿/剪开/much.wav', part: 'B',
    vb: '340 80 360 440',
    sp: [
      ['m', 'm', '录音_连读定稿/剪开/much_0.wav'],
      ['u', 'ʌ', '录音_连读定稿/剪开/much_1.wav'],
      ['ch', 'tʃ', '录音_连读定稿/剪开/much_2.wav']
    ]
  }
];

const U2_WORD_MAP = Object.fromEntries(U2_WORDS.map(w => [w.w, w]));
const U2_WORDS_A = U2_WORDS.filter(w => w.part === 'A');
const U2_WORDS_B = U2_WORDS.filter(w => w.part === 'B');

// 与 单词测试.js 一致：和读音对不上的字母标红提醒
const SPELL_RED = {
  has: [2], love: [1, 3], right: [2, 3], dance: [4], face: [3], talk: [2], all: [0]
};

function spellChunkHTML(w, i) {
  if (!w.sp) return w.w;
  const k = w.sp.slice(0, i).reduce((n, x) => n + x[0].length, 0);
  const reds = SPELL_RED[w.w] || [];
  return [...w.sp[i][0]].map((l, j) => (reds.includes(k + j) ? `<u>${l}</u>` : l)).join('');
}

// 补充 Part B 与拼读常用词的点词注释及近音表（不改动原有文件）
Object.assign(GLOSS, {
  her: ['她；她的', 'hɜː(r)', '录音_连读定稿/剪开/her.wav'],
  gift: ['礼物', 'ɡɪft', '录音_连读定稿/剪开/gift.wav'],
  gifts: ['礼物（复数）', 'ɡɪfts', '录音_连读定稿/剪开/gift.wav'],
  picture: ['图画；绘画', 'ˈpɪktʃə(r)', '录音_连读定稿/剪开/picture.wav'],
  pictures: ['图画（复数）', 'ˈpɪktʃəz', '录音_连读定稿/剪开/picture.wav'],
  card: ['贺卡；卡片', 'kɑːd', '录音_连读定稿/剪开/card.wav'],
  cards: ['贺卡（复数）', 'kɑːdz', '录音_连读定稿/剪开/card.wav'],
  sing: ['唱（歌）；演唱', 'sɪŋ', '录音_连读定稿/剪开/sing.wav'],
  dance: ['跳舞', 'dɑːns', '录音_连读定稿/剪开/dance.wav'],
  face: ['脸；面孔', 'feɪs', '录音_连读定稿/剪开/face.wav'],
  all: ['所有；全部', 'ɔːl', '录音_连读定稿/剪开/all.wav'],
  so: ['这么，那么', 'səʊ', '录音_连读定稿/剪开/so.wav'],
  talk: ['讲，说；说话', 'tɔːk', '录音_连读定稿/剪开/talk.wav'],
  song: ['歌；歌曲', 'sɒŋ', '录音_连读定稿/剪开/song.wav'],
  songs: ['歌曲（复数）', 'sɒŋz', '录音_连读定稿/剪开/song.wav'],
  or: ['或；或者；还是', 'ɔː(r)', '录音_连读定稿/剪开/or.wav'],
  much: ['许多；大量', 'mʌtʃ', '录音_连读定稿/剪开/much.wav'],
  he: ['他', 'hiː', '录音_打卡2到7/w_he.mp3'],
  she: ['她', 'ʃiː', '录音_打卡2到7/w_she.mp3'],
  we: ['我们', 'wiː', '录音_打卡2到7/w_we.mp3'],
  be: ['是', 'biː', '整词_打卡/be.wav'],
  me: ['我', 'miː', '整词_打卡/me.wav'],
  mum: ['妈妈', 'mʌm'],
  dad: ['爸爸', 'dæd'],
  bye: ['再见', 'baɪ'],
  often: ['常常；经常', 'ˈɒfn'],
  say: ['说', 'seɪ'],
  make: ['制作；使', 'meɪk'],
  draw: ['画', 'drɔː'],
  together: ['一起', 'təˈɡeðə(r)'],
  express: ['表达', 'ɪkˈspres'],
  ourselves: ['我们自己', 'ˌaʊəˈselvz'],
  many: ['许多', 'ˈmeni'],
  ways: ['方式（复数）', 'weɪz'],
  our: ['我们的', 'ˈaʊə(r)'],
  mouth: ['嘴', 'maʊθ'],
  pet: ['宠物', 'pet'],
  have: ['有', 'hæv'],
  listen: ['听', 'ˈlɪsn'],
  friend: ['朋友', 'frend'],
  friends: ['朋友（复数）', 'frendz'],
  care: ['关心；认真', 'keə(r)'],
  play: ['玩', 'pleɪ'],
  fruit: ['水果', 'fruːt'],
  fun: ['乐趣；好玩', 'fʌn'],
  animals: ['动物（复数）', 'ˈænɪmlz'],
  act: ['表演；扮演', 'ækt'],
  tall: ['高的', 'tɔːl'],
  also: ['也；还', 'ˈɔːlsəʊ'],
  write: ['写', 'raɪt'],
  ideas: ['想法（复数）', 'aɪˈdɪəz'],
  different: ['不同的', 'ˈdɪfrənt'],
  run: ['跑', 'rʌn'],
  likes: ['喜欢（第三人称单数）', 'laɪks'],
  neighbour: ['邻居', 'ˈneɪbə(r)', '录音_打卡2到7/w_neighbour.mp3'],
  after: ['在……后面', 'ˈɑːftə(r)', '录音_打卡2到7/w_after.mp3'],
  girl: ['女孩', 'ɡɜːl', '录音_打卡2到7/w_girl.mp3'],
  boy: ['男孩', 'bɔɪ', '录音_打卡2到7/w_boy.mp3'],
  who: ['谁', 'huː', '录音_打卡2到7/w_who.mp3'],
  nice: ['美好的；令人愉快的', 'naɪs'],
  welcome: ['欢迎；不客气', 'ˈwelkəm'],
  new: ['新的', 'njuː'],
  go: ['去', 'ɡəʊ'],
  out: ['出去', 'aʊt'],
  what: ['什么', 'wɒt'],
  about: ['关于；……怎么样', 'əˈbaʊt'],
  for: ['为；给', 'fɔː(r)'],
  to: ['向；到；去', 'tuː'],
  with: ['用；和……一起', 'wɪð'],
  in: ['在……里；用', 'ɪn'],
  big: ['大的', 'bɪɡ'],
  my: ['我的', 'maɪ'],
  the: ['这；那', 'ðə'],
  see: ['看见；见到', 'siː'],
  let: ['让', 'let'],
  "let's": ['让我们（let us）', 'lets'],
  "you're": ['你是（you are）', 'jʊə(r)'],
  "who's": ['谁是（who is）', 'huːz'],
  "it's": ['它是（it is）', 'ɪts'],
  mr: ['先生', 'ˈmɪstə(r)', '录音_打卡2到7/w_Mr.mp3']
});

Object.assign(SAME_WORD, {
  her: /^(her|hear|here)$/,
  or: /^(or|ore|oar)$/,
  so: /^(so|sew|sow)$/,
  all: /^(all|awl)$/,
  be: /^(be|bee|b)$/,
  we: /^(we|wee)$/,
  me: /^(me|mi)$/,
  he: /^(he|hee)$/,
  she: /^(she|sea|see)$/
});

Object.assign(NEAR_WORD, Object.fromEntries(Object.entries({
  her: 'huh hurt hers sir hair',
  gift: 'gifts give lift shift',
  picture: 'pictures pitcher victor',
  card: 'cards car cart guard hard',
  sing: 'thing sin ring song king',
  dance: 'dances dense chance glance',
  face: 'faces faith vase pace',
  all: 'hall ball call fall wall awl',
  so: 'sew sow show go low',
  talk: 'talks chalk walk dock',
  song: 'songs long wrong strong',
  or: 'ore oar are our awe',
  much: 'match march touch dutch',
  he: 'hi hey key knee',
  she: 'sea see ski tea',
  we: 'wee wheel will',
  be: 'bee big bit',
  me: 'mi my knee'
}).map(([k, v]) => [k, new Set(v.split(' '))])));

// Part B 13 个词的图（取自 英语_单词.html 的 W[i].svg，编号加 wq- 前缀）
Object.assign(WPIC, {
  her: '<svg x="0" y="0" width="520" height="290" viewBox="0 0 1040 560" preserveAspectRatio="xMidYMid meet" style="font-family:-apple-system,BlinkMacSystemFont,Andika,system-ui,sans-serif"><use href="#wq-B-art-mumc"/></svg>',
  gift: '<svg x="0" y="0" width="520" height="290" viewBox="0 0 1040 560" preserveAspectRatio="xMidYMid meet" style="font-family:-apple-system,BlinkMacSystemFont,Andika,system-ui,sans-serif"><use href="#wq-B-art-gifts"/></svg>',
  picture: '<svg x="0" y="0" width="520" height="290" viewBox="300 60 440 500" preserveAspectRatio="xMidYMid meet" style="font-family:-apple-system,BlinkMacSystemFont,Andika,system-ui,sans-serif"><use href="#wq-B-art-l1"/></svg>',
  card: '<svg x="0" y="0" width="520" height="290" viewBox="230 372 560 188" preserveAspectRatio="xMidYMid meet" style="font-family:-apple-system,BlinkMacSystemFont,Andika,system-ui,sans-serif"><use href="#wq-B-art-l2"/></svg>',
  sing: '<svg x="0" y="0" width="520" height="290" viewBox="560 0 420 330" preserveAspectRatio="xMidYMid meet" style="font-family:-apple-system,BlinkMacSystemFont,Andika,system-ui,sans-serif"><use href="#wq-B-art-l3"/></svg>',
  dance: '<svg x="0" y="0" width="520" height="290" viewBox="410 200 210 360" preserveAspectRatio="xMidYMid meet" style="font-family:-apple-system,BlinkMacSystemFont,Andika,system-ui,sans-serif"><use href="#wq-B-art-l3"/></svg>',
  face: '<svg x="0" y="0" width="520" height="290" viewBox="250 0 540 480" preserveAspectRatio="xMidYMid meet" style="font-family:-apple-system,BlinkMacSystemFont,Andika,system-ui,sans-serif"><use href="#wq-B-art-wface"/></svg>',
  all: '<svg x="0" y="0" width="520" height="290" viewBox="340 40 360 500" preserveAspectRatio="xMidYMid meet" style="font-family:-apple-system,BlinkMacSystemFont,Andika,system-ui,sans-serif"><use href="#wq-B-art-body"/></svg>',
  so: '<svg x="0" y="0" width="520" height="290" viewBox="90 70 860 430" preserveAspectRatio="xMidYMid meet" style="font-family:-apple-system,BlinkMacSystemFont,Andika,system-ui,sans-serif"><use href="#wq-B-art-hearts"/></svg>',
  talk: '<svg x="0" y="0" width="520" height="290" viewBox="0 0 1040 560" preserveAspectRatio="xMidYMid meet" style="font-family:-apple-system,BlinkMacSystemFont,Andika,system-ui,sans-serif"><use href="#wq-B-art-talk"/></svg>',
  song: '<svg x="0" y="0" width="520" height="290" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" style="font-family:-apple-system,BlinkMacSystemFont,Andika,system-ui,sans-serif"><use href="#wq-B-art-choir"/></svg>',
  or: '<svg x="0" y="0" width="520" height="290" viewBox="0 60 1040 440" preserveAspectRatio="xMidYMid meet" style="font-family:-apple-system,BlinkMacSystemFont,Andika,system-ui,sans-serif"><use href="#wq-B-art-orr"/></svg>',
  much: '<svg x="0" y="0" width="520" height="290" viewBox="340 80 360 440" preserveAspectRatio="xMidYMid meet" style="font-family:-apple-system,BlinkMacSystemFont,Andika,system-ui,sans-serif"><use href="#wq-B-art-much"/></svg>'
});

// 注入 Part B 图形定义（编号加 wq- 前缀）
if (!document.getElementById('wq-b-defs')) {
  document.body.insertAdjacentHTML('afterbegin', `<svg id="wq-b-defs" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none" aria-hidden="true">` +
`<g id="wq-B-art-mumc"><rect x="0" y="0" width="1040" height="560" fill="url(#wq-B-zg7)"></rect><g transform="translate(512 290) rotate(0) scale(2.7000 2.7000)"><path d="M-150 -70L130 -90L160 60L-130 84Z" fill="#fffdf6" stroke="#e2b8a0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-120" cy="-50" rx="9" ry="9" fill="#e8476a"></ellipse><ellipse cx="-120" cy="-50" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="-90" cy="50" rx="9" ry="9" fill="#f0a020"></ellipse><ellipse cx="-90" cy="50" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="-116" cy="10" rx="9" ry="9" fill="#4aa0d0"></ellipse><ellipse cx="-116" cy="10" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="110" cy="-60" rx="9" ry="9" fill="#f0a020"></ellipse><ellipse cx="110" cy="-60" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="126" cy="30" rx="9" ry="9" fill="#e8476a"></ellipse><ellipse cx="126" cy="30" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="80" cy="54" rx="9" ry="9" fill="#59a84a"></ellipse><ellipse cx="80" cy="54" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="-60" cy="-60" rx="9" ry="9" fill="#59a84a"></ellipse><ellipse cx="-60" cy="-60" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="60" cy="-72" rx="9" ry="9" fill="#8d6ac8"></ellipse><ellipse cx="60" cy="-72" rx="4" ry="4" fill="#fff"></ellipse><path d="M-28 -40Q-50 10 -40 30Q-10 40 6 30Q24 40 48 28Q56 6 38 -40Z" fill="#4a3324"></path><path d="M-44 60Q-40 6 0 4Q44 6 50 52Z" fill="#f2c94a"></path><ellipse cx="4" cy="-24" rx="30" ry="30" fill="#f8d2b0"></ellipse><path d="M-30 -20Q-40 -66 4 -66Q50 -66 40 -16L30 -36Q4 -48 -20 -36Z" fill="#4a3324"></path><path d="M-8 -16Q4 -6 16 -16" fill="none" stroke="#c8443a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-6" cy="-26" rx="3" ry="4" fill="#222"></ellipse><ellipse cx="16" cy="-26" rx="3" ry="4" fill="#222"></ellipse></g></g><linearGradient id="wq-B-zg7" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf1e6"></stop><stop offset="1" stop-color="#fffaf2"></stop></linearGradient>` +
`<g id="wq-B-art-gifts"><rect x="0" y="0" width="1040" height="560" fill="url(#wq-B-zg13)"></rect><ellipse cx="520" cy="300" rx="460" ry="240" fill="#fff"></ellipse><g transform="translate(480 310) rotate(0) scale(1.6000 1.6000)"><path d="M-250 60L-60 -40L300 0L170 120Z" fill="url(#wq-B-zg14)"></path><path d="M-250 60L170 120V150L-250 88Z" fill="#6f4a28"></path><path d="M170 120L300 0V30L170 150Z" fill="#7d5630"></path><path d="M-210 54L-70 -20L90 0L-30 84Z" fill="#e8c6bc" stroke="#c99a90" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-80" cy="30" rx="84" ry="30" fill="#fff" stroke="#cfd4d8" stroke-width="3"></ellipse><path d="M-136 20Q-140 -34 -96 -32Q-54 -34 -58 20Z" fill="#f0c56a" stroke="#c48f3a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-118 14V-22M-98 16V-28M-78 14V-22" fill="none" stroke="#fbe6b0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-40" cy="34" rx="17" ry="14" fill="#d98a5a"></ellipse><ellipse cx="-14" cy="30" rx="17" ry="14" fill="#c87848"></ellipse><path d="M12 -50L18 14H54L60 -50Z" fill="#fff" stroke="#b9c9d2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="36" cy="-50" rx="24" ry="7" fill="#eef6fa" stroke="#b9c9d2" stroke-width="3"></ellipse><path d="M-120 60Q-90 74 -40 66" fill="none" stroke="#8d98a4" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M84 -10L84 -130L206 -140V-4Z" fill="#fffdf4" stroke="#7fb85a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"></path><path d="M206 -140L270 -116V12L206 -4Z" fill="#fdf6e0" stroke="#e8a0b8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path><text x="94" y="-82" font-size="34" font-weight="700" fill="#d8457a">Mum,</text><text x="94" y="-44" font-size="18" font-weight="700" fill="#d8457a">we love you!</text><ellipse cx="238" cy="-74" rx="15" ry="17" fill="#f5cba8"></ellipse><path d="M222 -78Q222 -100 240 -98Q256 -96 254 -74L248 -84L228 -86Z" fill="#4a3324"></path><path d="M224 -50L238 -58L252 -48L250 -10L226 -16Z" fill="#f2c94a"></path></g></g><linearGradient id="wq-B-zg13" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf1e6"></stop><stop offset="1" stop-color="#fffaf2"></stop></linearGradient><linearGradient id="wq-B-zg14" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a87a48"></stop><stop offset="1" stop-color="#8a5f34"></stop></linearGradient>` +
`<g id="wq-B-art-l1"><rect x="0" y="0" width="1040" height="560" fill="url(#wq-B-zg15)"></rect><g transform="translate(480 190) rotate(0) scale(1.1000 1.1000)"><path d="M-24.0 66V122Q2 138 28.0 122V66Z" fill="#f0bd9b"></path><path d="M-44 104Q-120 114 -134 200L-142 420H142L134 200Q120 114 48 104Q0 138 -44 104Z" fill="url(#wq-B-zg16)"></path><path d="M-84 150L-60 116L-40 190H46L62 116L90 150L104 420H-104Z" fill="url(#wq-B-zg17)"></path><g transform="translate(0 0) rotate(0) scale(1.0000 1.0000)"><path d="M-92 -20Q-96 -118 4 -120Q92 -116 94 -30Q96 20 104 56Q108 98 72 104Q44 104 46 78L-30 84Q-40 118 -84 106Q-124 92 -108 48Q-92 20 -92 -20Z" fill="url(#wq-B-zg4)"></path><path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"></path><path d="M-86 -4Q-92 -108 4 -112Q88 -108 88 -10L72 -24L54 -14L36 -26L16 -14L-4 -26L-24 -14L-42 -22Q-60 0 -56 44Q-82 34 -86 -4Z" fill="url(#wq-B-zg4)"></path><path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#2b2629" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="12" cy="-4" rx="11.049999999999999" ry="13" fill="#2a2326"></ellipse><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"></circle><ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2a2326"></ellipse><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"></circle><path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"></ellipse><path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"></path></g></g><path d="M0 400L1040 340V560H0Z" fill="url(#wq-B-zg18)"></path><g transform="translate(520 460) rotate(0) scale(1.0000 1.0000)"><path d="M-150 -70L130 -90L160 60L-130 84Z" fill="#fffdf6" stroke="#e2b8a0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-120" cy="-50" rx="9" ry="9" fill="#e8476a"></ellipse><ellipse cx="-120" cy="-50" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="-90" cy="50" rx="9" ry="9" fill="#f0a020"></ellipse><ellipse cx="-90" cy="50" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="-116" cy="10" rx="9" ry="9" fill="#4aa0d0"></ellipse><ellipse cx="-116" cy="10" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="110" cy="-60" rx="9" ry="9" fill="#f0a020"></ellipse><ellipse cx="110" cy="-60" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="126" cy="30" rx="9" ry="9" fill="#e8476a"></ellipse><ellipse cx="126" cy="30" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="80" cy="54" rx="9" ry="9" fill="#59a84a"></ellipse><ellipse cx="80" cy="54" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="-60" cy="-60" rx="9" ry="9" fill="#59a84a"></ellipse><ellipse cx="-60" cy="-60" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="60" cy="-72" rx="9" ry="9" fill="#8d6ac8"></ellipse><ellipse cx="60" cy="-72" rx="4" ry="4" fill="#fff"></ellipse><path d="M-28 -40Q-50 10 -40 30Q-10 40 6 30Q24 40 48 28Q56 6 38 -40Z" fill="#4a3324"></path><path d="M-44 60Q-40 6 0 4Q44 6 50 52Z" fill="#f2c94a"></path><ellipse cx="4" cy="-24" rx="30" ry="30" fill="#f8d2b0"></ellipse><path d="M-30 -20Q-40 -66 4 -66Q50 -66 40 -16L30 -36Q4 -48 -20 -36Z" fill="#4a3324"></path><path d="M-8 -16Q4 -6 16 -16" fill="none" stroke="#c8443a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-6" cy="-26" rx="3" ry="4" fill="#222"></ellipse><ellipse cx="16" cy="-26" rx="3" ry="4" fill="#222"></ellipse></g><path d="M370 380Q350 460 440 470" fill="none" stroke="#fad2b8" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"></path><path d="M610 380Q680 420 610 456" fill="none" stroke="#fad2b8" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"></path><path d="M596 452L650 360" fill="none" stroke="#3f62b0" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"></path></g><linearGradient id="wq-B-zg15" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf6"></stop><stop offset="1" stop-color="#fff6e6"></stop></linearGradient><linearGradient id="wq-B-zg16" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe08a"></stop><stop offset="1" stop-color="#f0c95a"></stop></linearGradient><linearGradient id="wq-B-zg17" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ea6cc"></stop><stop offset="1" stop-color="#5c86b0"></stop></linearGradient><linearGradient id="wq-B-zg4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a464c"></stop><stop offset="1" stop-color="#1d1b1f"></stop></linearGradient><linearGradient id="wq-B-zg18" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0c48a"></stop><stop offset="1" stop-color="#dca868"></stop></linearGradient>` +
`<g id="wq-B-art-l2"><rect x="0" y="0" width="1040" height="560" fill="url(#wq-B-zg19)"></rect><g transform="translate(520 170) rotate(0) scale(1.1000 1.1000)"><path d="M-24.0 66V122Q2 138 28.0 122V66Z" fill="#f0bd9b"></path><path d="M-44 104Q-120 114 -134 200L-142 420H142L134 200Q120 114 48 104Q0 138 -44 104Z" fill="url(#wq-B-zg20)"></path><path d="M-46 100L-60 140L-14 134L2 148L20 134L64 140L50 102Q2 138 -46 100Z" fill="#4f7f98"></path><path d="M2 148V196" fill="none" stroke="#5f88a6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"></path><ellipse cx="-70" cy="6" rx="15" ry="22" fill="#f6c9a8"></ellipse><path d="M-74 -4Q-64 4 -68 16" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-86 16Q-104 -112 4 -118Q104 -112 88 -8L70 -30L48 -20L26 -34L4 -20L-20 -34L-40 -22L-50 -2L-62 -14Q-78 -12 -74 24Z" fill="url(#wq-B-zg4)"></path><path d="M-56 -78Q-10 -104 44 -88" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0.28"></path><path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#2b2629" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="12" cy="-4" rx="11.049999999999999" ry="13" fill="#2a2326"></ellipse><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"></circle><ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2a2326"></ellipse><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"></circle><path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"></ellipse><path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"></path></g><path d="M0 400L1040 340V560H0Z" fill="url(#wq-B-zg21)"></path><g transform="translate(510 462) rotate(0) scale(0.9400 0.9400)"><path d="M-260 -60L-10 -80L0 74L-250 96Z" fill="#fffdf6" stroke="#e2b8a0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><g transform="translate(-130 8) rotate(0) scale(0.8000 0.8000)"><g transform="translate(0 0) rotate(0) scale(1.0000 1.0000)"><path d="M-150 -70L130 -90L160 60L-130 84Z" fill="#fffdf6" stroke="#e2b8a0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-120" cy="-50" rx="9" ry="9" fill="#e8476a"></ellipse><ellipse cx="-120" cy="-50" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="-90" cy="50" rx="9" ry="9" fill="#f0a020"></ellipse><ellipse cx="-90" cy="50" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="-116" cy="10" rx="9" ry="9" fill="#4aa0d0"></ellipse><ellipse cx="-116" cy="10" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="110" cy="-60" rx="9" ry="9" fill="#f0a020"></ellipse><ellipse cx="110" cy="-60" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="126" cy="30" rx="9" ry="9" fill="#e8476a"></ellipse><ellipse cx="126" cy="30" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="80" cy="54" rx="9" ry="9" fill="#59a84a"></ellipse><ellipse cx="80" cy="54" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="-60" cy="-60" rx="9" ry="9" fill="#59a84a"></ellipse><ellipse cx="-60" cy="-60" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="60" cy="-72" rx="9" ry="9" fill="#8d6ac8"></ellipse><ellipse cx="60" cy="-72" rx="4" ry="4" fill="#fff"></ellipse><path d="M-28 -40Q-50 10 -40 30Q-10 40 6 30Q24 40 48 28Q56 6 38 -40Z" fill="#4a3324"></path><path d="M-44 60Q-40 6 0 4Q44 6 50 52Z" fill="#f2c94a"></path><ellipse cx="4" cy="-24" rx="30" ry="30" fill="#f8d2b0"></ellipse><path d="M-30 -20Q-40 -66 4 -66Q50 -66 40 -16L30 -36Q4 -48 -20 -36Z" fill="#4a3324"></path><path d="M-8 -16Q4 -6 16 -16" fill="none" stroke="#c8443a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-6" cy="-26" rx="3" ry="4" fill="#222"></ellipse><ellipse cx="16" cy="-26" rx="3" ry="4" fill="#222"></ellipse></g></g><path d="M-10 -80L240 -60L260 84L0 74Z" fill="#fffdf6" stroke="#7fb85a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"></path><text x="40" y="-6" font-size="46" font-weight="700" fill="#d8457a">Mum,</text><text x="24" y="44" font-size="34" font-weight="700" fill="#d8457a">we love you!</text></g><path d="M410 370Q380 440 460 470" fill="none" stroke="#fad2b8" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"></path><path d="M640 370Q730 410 700 450" fill="none" stroke="#fad2b8" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"></path><path d="M690 446L740 350" fill="none" stroke="#e0603a" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"></path></g><linearGradient id="wq-B-zg19" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf6"></stop><stop offset="1" stop-color="#fff6e6"></stop></linearGradient><linearGradient id="wq-B-zg20" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9c8d8"></stop><stop offset="1" stop-color="#84aabd"></stop></linearGradient><linearGradient id="wq-B-zg21" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8805a"></stop><stop offset="1" stop-color="#96603e"></stop></linearGradient>` +
`<g id="wq-B-art-l3"><rect x="0" y="0" width="1040" height="560" fill="url(#wq-B-zg26)"></rect><rect x="0" y="470" width="1040" height="90" fill="#f0d8c4"></rect><g transform="translate(190 190) rotate(0) scale(0.8600 0.8600)"><path d="M-21.0 70V126Q4 142 29.0 126V70Z" fill="#f0bd9b"></path><path d="M-46 104Q-120 116 -132 210L-140 440H140L132 210Q120 116 50 104Q0 140 -46 104Z" fill="url(#wq-B-zg27)"></path><path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"></path><ellipse cx="-70" cy="6" rx="15" ry="22" fill="#f6c9a8"></ellipse><path d="M-74 -4Q-64 4 -68 16" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-92 6Q-124 -10 -106 -44Q-128 -76 -88 -94Q-82 -136 -34 -124Q0 -152 34 -126Q80 -134 88 -92Q122 -72 100 -38L78 -34Q30 -62 -46 -40Q-52 -10 -64 26Q-92 40 -92 6Z" fill="url(#wq-B-zg5)"></path><path d="M-90 -26Q-20 -78 88 -52L92 -32Q10 -58 -82 -4Z" fill="#33272b"></path><path d="M-70 -84Q-50 -110 -24 -96M0 -118Q26 -122 34 -100M58 -96Q80 -96 82 -74" fill="none" stroke="#c8745a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".8"></path><path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#6a2a1c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="12" cy="-4" rx="11.049999999999999" ry="13" fill="#2f5b45"></ellipse><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"></circle><ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2f5b45"></ellipse><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"></circle><path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"></ellipse><path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"></path></g><path d="M130 360Q200 420 300 360" fill="none" stroke="#fad2b8" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"></path><g transform="translate(330 310) rotate(0) scale(0.6200 0.6200)"><g transform="translate(0 0) rotate(0) scale(0.6000 0.6000)"><path d="M-260 -60L-10 -80L0 74L-250 96Z" fill="#fffdf6" stroke="#e2b8a0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><g transform="translate(-130 8) rotate(0) scale(0.8000 0.8000)"><g transform="translate(0 0) rotate(0) scale(1.0000 1.0000)"><path d="M-150 -70L130 -90L160 60L-130 84Z" fill="#fffdf6" stroke="#e2b8a0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-120" cy="-50" rx="9" ry="9" fill="#e8476a"></ellipse><ellipse cx="-120" cy="-50" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="-90" cy="50" rx="9" ry="9" fill="#f0a020"></ellipse><ellipse cx="-90" cy="50" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="-116" cy="10" rx="9" ry="9" fill="#4aa0d0"></ellipse><ellipse cx="-116" cy="10" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="110" cy="-60" rx="9" ry="9" fill="#f0a020"></ellipse><ellipse cx="110" cy="-60" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="126" cy="30" rx="9" ry="9" fill="#e8476a"></ellipse><ellipse cx="126" cy="30" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="80" cy="54" rx="9" ry="9" fill="#59a84a"></ellipse><ellipse cx="80" cy="54" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="-60" cy="-60" rx="9" ry="9" fill="#59a84a"></ellipse><ellipse cx="-60" cy="-60" rx="4" ry="4" fill="#fff"></ellipse><ellipse cx="60" cy="-72" rx="9" ry="9" fill="#8d6ac8"></ellipse><ellipse cx="60" cy="-72" rx="4" ry="4" fill="#fff"></ellipse><path d="M-28 -40Q-50 10 -40 30Q-10 40 6 30Q24 40 48 28Q56 6 38 -40Z" fill="#4a3324"></path><path d="M-44 60Q-40 6 0 4Q44 6 50 52Z" fill="#f2c94a"></path><ellipse cx="4" cy="-24" rx="30" ry="30" fill="#f8d2b0"></ellipse><path d="M-30 -20Q-40 -66 4 -66Q50 -66 40 -16L30 -36Q4 -48 -20 -36Z" fill="#4a3324"></path><path d="M-8 -16Q4 -6 16 -16" fill="none" stroke="#c8443a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-6" cy="-26" rx="3" ry="4" fill="#222"></ellipse><ellipse cx="16" cy="-26" rx="3" ry="4" fill="#222"></ellipse></g></g><path d="M-10 -80L240 -60L260 84L0 74Z" fill="#fffdf6" stroke="#7fb85a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"></path><text x="40" y="-6" font-size="46" font-weight="700" fill="#d8457a">Mum,</text><text x="24" y="44" font-size="34" font-weight="700" fill="#d8457a">we love you!</text></g></g><g transform="translate(720 140) rotate(0) scale(0.9200 0.9200)"><path d="M-25.0 66V124Q2 140 29.0 124V66Z" fill="#f0bd9b"></path><path d="M-46 104Q-130 120 -144 220L-140 470H140L144 220Q130 120 50 104Q0 140 -46 104Z" fill="url(#wq-B-zg28)" stroke="#c0ced6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"></path><ellipse cx="-70" cy="6" rx="15" ry="22" fill="#f6c9a8"></ellipse><path d="M-74 -4Q-64 4 -68 16" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-86 14Q-108 -104 -20 -120Q82 -130 90 -44L82 -24Q74 -62 44 -68Q4 -64 -32 -74Q-44 -44 -50 -12L-62 -16Q-78 -14 -74 22Z" fill="url(#wq-B-zg4)"></path><path d="M-56 -78Q-10 -104 44 -88" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0.28"></path><path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#4a3524" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="12" cy="-4" rx="11.049999999999999" ry="13" fill="#2a2326"></ellipse><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"></circle><ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2a2326"></ellipse><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"></circle><path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"></ellipse><path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"></path><path d="M-56 -8H-14V22H-56ZM14 -8H56V22H14ZM-14 4H14" fill="none" stroke="#4a4a50" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path></g><g transform="translate(720 390) rotate(0) scale(1.0000 1.0000)"><path d="M-150 20Q-170 -60 -90 -60Q-50 -50 -20 -44Q20 -66 60 -40Q80 0 50 44Q10 70 -30 50Q-70 90 -130 70Q-160 50 -150 20Z" fill="url(#wq-B-zg29)" stroke="#8a5520" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-30" cy="2" rx="24" ry="24" fill="#5a3418"></ellipse><path d="M40 -10L260 -110L268 -92L50 16Z" fill="#6b4022"></path><path d="M-90 14L250 -100" fill="none" stroke="#f3e6c8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path></g><path d="M610 330Q600 420 690 400" fill="none" stroke="#f7fbfc" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"></path><path d="M830 320Q900 340 900 310" fill="none" stroke="#f7fbfc" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="690" cy="398" rx="22" ry="18" fill="#fad2b8"></ellipse><ellipse cx="902" cy="304" rx="20" ry="18" fill="#fad2b8"></ellipse><path d="M462 400Q400 330 460 250" fill="none" stroke="#fad2b8" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"></path><path d="M566 400Q620 330 556 250" fill="none" stroke="#fad2b8" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"></path><g transform="translate(510 310) rotate(0) scale(0.6600 0.6600)"><path d="M-24.0 66V122Q2 138 28.0 122V66Z" fill="#f0bd9b"></path><path d="M-44 104Q-120 114 -134 200L-142 420H142L134 200Q120 114 48 104Q0 138 -44 104Z" fill="url(#wq-B-zg30)"></path><path d="M-84 150L-60 116L-40 190H46L62 116L90 150L104 420H-104Z" fill="url(#wq-B-zg31)"></path><g transform="translate(0 0) rotate(0) scale(1.0000 1.0000)"><path d="M-92 -20Q-96 -118 4 -120Q92 -116 94 -30Q96 20 104 56Q108 98 72 104Q44 104 46 78L-30 84Q-40 118 -84 106Q-124 92 -108 48Q-92 20 -92 -20Z" fill="url(#wq-B-zg4)"></path><path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"></path><path d="M-86 -4Q-92 -108 4 -112Q88 -108 88 -10L72 -24L54 -14L36 -26L16 -14L-4 -26L-24 -14L-42 -22Q-60 0 -56 44Q-82 34 -86 -4Z" fill="url(#wq-B-zg4)"></path><path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#2b2629" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="12" cy="-4" rx="11.049999999999999" ry="13" fill="#2a2326"></ellipse><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"></circle><ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2a2326"></ellipse><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"></circle><path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"></ellipse><path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"></path></g></g><g transform="translate(900 370) rotate(0) scale(-0.6000 0.6000)"><path d="M-24.0 66V122Q2 138 28.0 122V66Z" fill="#f0bd9b"></path><path d="M-44 104Q-120 114 -134 200L-142 420H142L134 200Q120 114 48 104Q0 138 -44 104Z" fill="url(#wq-B-zg32)"></path><path d="M-46 100L-60 140L-14 134L2 148L20 134L64 140L50 102Q2 138 -46 100Z" fill="#4f7f98"></path><path d="M2 148V196" fill="none" stroke="#5f88a6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"></path><ellipse cx="-70" cy="6" rx="15" ry="22" fill="#f6c9a8"></ellipse><path d="M-74 -4Q-64 4 -68 16" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-86 16Q-104 -112 4 -118Q104 -112 88 -8L70 -30L48 -20L26 -34L4 -20L-20 -34L-40 -22L-50 -2L-62 -14Q-78 -12 -74 24Z" fill="url(#wq-B-zg4)"></path><path d="M-56 -78Q-10 -104 44 -88" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0.28"></path><path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#2b2629" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="12" cy="-4" rx="11.049999999999999" ry="13" fill="#2a2326"></ellipse><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"></circle><ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2a2326"></ellipse><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"></circle><path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"></ellipse><path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"></path></g><text x="560" y="110" font-size="60" font-weight="700" fill="#e8476a">♪</text><text x="400" y="150" font-size="60" font-weight="700" fill="#7440c4">♫</text><text x="960" y="190" font-size="60" font-weight="700" fill="#0c7785">♫</text><text x="860" y="90" font-size="60" font-weight="700" fill="#f08a24">♪</text></g><linearGradient id="wq-B-zg26" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"></stop><stop offset="1" stop-color="#fff2ee"></stop></linearGradient><linearGradient id="wq-B-zg27" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0c86a"></stop><stop offset="1" stop-color="#dba842"></stop></linearGradient><linearGradient id="wq-B-zg5" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a4631"></stop><stop offset="1" stop-color="#5c2118"></stop></linearGradient><linearGradient id="wq-B-zg28" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f9fb"></stop><stop offset="1" stop-color="#cfdfe6"></stop></linearGradient><linearGradient id="wq-B-zg29" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0a452"></stop><stop offset="1" stop-color="#b87630"></stop></linearGradient><linearGradient id="wq-B-zg30" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe08a"></stop><stop offset="1" stop-color="#f0c95a"></stop></linearGradient><linearGradient id="wq-B-zg31" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ea6cc"></stop><stop offset="1" stop-color="#5c86b0"></stop></linearGradient><linearGradient id="wq-B-zg32" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9c8d8"></stop><stop offset="1" stop-color="#84aabd"></stop></linearGradient>` +
`<g id="wq-B-art-wface"><rect x="0" y="0" width="1040" height="560" fill="url(#wq-B-zg35)"></rect><g transform="translate(520 250) rotate(0) scale(1.9000 1.9000)"><path d="M-23.0 66V122Q2 138 27.0 122V66Z" fill="#f0bd9b"></path><path d="M-44 104Q-120 114 -134 200H134Q120 114 48 104Q0 138 -44 104Z" fill="#5aa7c8"></path><path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"></path><ellipse cx="-70" cy="6" rx="15" ry="22" fill="#f6c9a8"></ellipse><path d="M-74 -4Q-64 4 -68 16" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-86 16Q-104 -112 4 -118Q104 -112 88 -8L70 -30L48 -20L26 -34L4 -20L-20 -34L-40 -22L-50 -2L-62 -14Q-78 -12 -74 24Z" fill="url(#wq-B-zg4)"></path><path d="M-56 -78Q-10 -104 44 -88" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0.28"></path><path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#2b2629" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="12" cy="-4" rx="11.049999999999999" ry="13" fill="#2a2326"></ellipse><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"></circle><ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2a2326"></ellipse><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"></circle><path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"></ellipse><path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"></path></g></g><linearGradient id="wq-B-zg35" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf0c8"></stop><stop offset="1" stop-color="#fdf8e6"></stop></linearGradient>` +
`<g id="wq-B-art-body"><rect x="0" y="0" width="1040" height="560" fill="url(#wq-B-zg36)"></rect><ellipse cx="520" cy="526" rx="120" ry="14" fill="#cfe0cc"></ellipse><g transform="translate(520 150) rotate(0) scale(0.7200 0.7200)"><path d="M-100 160L-160 110L-170 20" fill="none" stroke="#fad2b8" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-23.0 66V122Q2 138 27.0 122V66Z" fill="#f0bd9b"></path><path d="M-40 330V500" fill="none" stroke="#5d6a8a" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"></path><path d="M44 330V500" fill="none" stroke="#5d6a8a" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-34" cy="520" rx="38" ry="18" fill="#e8604a"></ellipse><ellipse cx="54" cy="520" rx="38" ry="18" fill="#e8604a"></ellipse><path d="M-44 104Q-112 112 -122 170L-92 214L-84 330H88L96 214L126 170Q112 112 48 104Q0 138 -44 104Z" fill="#4aa3c8"></path><path d="M-100 160L-160 110" fill="none" stroke="#4aa3c8" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"></path><path d="M104 160L160 220L220 230" fill="none" stroke="#fad2b8" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"></path><path d="M104 160L160 220" fill="none" stroke="#4aa3c8" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"></path><ellipse cx="-70" cy="6" rx="15" ry="22" fill="#f6c9a8"></ellipse><path d="M-74 -4Q-64 4 -68 16" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-86 16Q-104 -112 4 -118Q104 -112 88 -8L70 -30L48 -20L26 -34L4 -20L-20 -34L-40 -22L-50 -2L-62 -14Q-78 -12 -74 24Z" fill="url(#wq-B-zg4)"></path><path d="M-56 -78Q-10 -104 44 -88" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0.28"></path><path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#2b2629" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="12" cy="-4" rx="11.049999999999999" ry="13" fill="#2a2326"></ellipse><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"></circle><ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2a2326"></ellipse><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"></circle><path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"></ellipse><path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"></path></g></g><linearGradient id="wq-B-zg36" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8f3ee"></stop><stop offset="1" stop-color="#fdf8e6"></stop></linearGradient>` +
`<g id="wq-B-art-hearts"><rect x="0" y="0" width="1040" height="560" fill="url(#wq-B-zg37)"></rect><path transform="translate(150 130) scale(0.62)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(274 148) scale(0.74)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(398 130) scale(0.86)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(522 148) scale(0.62)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(646 130) scale(0.74)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(770 148) scale(0.86)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(894 130) scale(0.62)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(150 258) scale(0.74)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(274 240) scale(0.86)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(398 258) scale(0.62)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(522 240) scale(0.74)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(646 258) scale(0.86)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(770 240) scale(0.62)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(894 258) scale(0.74)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(150 350) scale(0.86)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(274 368) scale(0.62)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(398 350) scale(0.74)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(522 368) scale(0.86)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(646 350) scale(0.62)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(770 368) scale(0.74)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(894 350) scale(0.86)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(150 478) scale(0.62)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(274 460) scale(0.74)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(398 478) scale(0.86)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(522 460) scale(0.62)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(646 478) scale(0.74)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(770 460) scale(0.86)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(894 478) scale(0.62)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path></g><linearGradient id="wq-B-zg37" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdeef2"></stop><stop offset="1" stop-color="#fff8f4"></stop></linearGradient>` +
`<g id="wq-B-art-talk"><rect x="0" y="0" width="1040" height="560" fill="url(#wq-B-zg41)"></rect><g transform="translate(300 330) rotate(0) scale(1.0000 1.0000)"><path d="M-24.0 66V122Q2 138 28.0 122V66Z" fill="#f0bd9b"></path><path d="M-44 104Q-120 114 -134 200L-142 420H142L134 200Q120 114 48 104Q0 138 -44 104Z" fill="url(#wq-B-zg42)"></path><path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"></path><ellipse cx="-70" cy="6" rx="15" ry="22" fill="#f6c9a8"></ellipse><path d="M-74 -4Q-64 4 -68 16" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-86 16Q-104 -112 4 -118Q104 -112 88 -8L70 -30L48 -20L26 -34L4 -20L-20 -34L-40 -22L-50 -2L-62 -14Q-78 -12 -74 24Z" fill="url(#wq-B-zg4)"></path><path d="M-56 -78Q-10 -104 44 -88" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0.28"></path><path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#2b2629" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="12" cy="-4" rx="11.049999999999999" ry="13" fill="#2a2326"></ellipse><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"></circle><ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2a2326"></ellipse><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"></circle><path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"></ellipse><path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"></path></g><g transform="translate(740 330) rotate(0) scale(-1.0000 1.0000)"><path d="M-24.0 66V122Q2 138 28.0 122V66Z" fill="#f0bd9b"></path><path d="M-44 104Q-120 114 -134 200L-142 420H142L134 200Q120 114 48 104Q0 138 -44 104Z" fill="url(#wq-B-zg43)"></path><ellipse cx="-66" cy="-112" rx="42" ry="40" fill="url(#wq-B-zg4)"></ellipse><path d="M-92 -76Q-70 -96 -40 -100" fill="none" stroke="#e2703a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"></path><ellipse cx="-70" cy="6" rx="15" ry="22" fill="#f6c9a8"></ellipse><path d="M-74 -4Q-64 4 -68 16" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-86 16Q-104 -112 4 -118Q104 -112 88 -8L70 -30L48 -20L26 -34L4 -20L-20 -34L-40 -22L-50 -2L-62 -14Q-78 -12 -74 24Z" fill="url(#wq-B-zg4)"></path><path d="M-78 20Q-86 50 -74 74" fill="none" stroke="#2a272c" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-56 -78Q-10 -104 44 -88" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0.28"></path><path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#2b2629" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="12" cy="-4" rx="11.049999999999999" ry="13" fill="#2a2326"></ellipse><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"></circle><ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2a2326"></ellipse><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"></circle><path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"></ellipse><path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"></path></g><path d="M150 40H440Q470 40 470 70V130Q470 160 440 160H360L330 200L326 160H150Q120 160 120 130V70Q120 40 150 40Z" fill="#fff" stroke="#3a3a40" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M600 40H890Q920 40 920 70V130Q920 160 890 160H714L700 200L672 160H600Q570 160 570 130V70Q570 40 600 40Z" fill="#fff" stroke="#3a3a40" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="235" cy="100" rx="14" ry="14" fill="#8d98a4"></ellipse><ellipse cx="295" cy="100" rx="14" ry="14" fill="#8d98a4"></ellipse><ellipse cx="355" cy="100" rx="14" ry="14" fill="#8d98a4"></ellipse><ellipse cx="685" cy="100" rx="14" ry="14" fill="#8d98a4"></ellipse><ellipse cx="745" cy="100" rx="14" ry="14" fill="#8d98a4"></ellipse><ellipse cx="805" cy="100" rx="14" ry="14" fill="#8d98a4"></ellipse></g><linearGradient id="wq-B-zg41" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e4f1f8"></stop><stop offset="1" stop-color="#f8f6ea"></stop></linearGradient><linearGradient id="wq-B-zg42" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fc47a"></stop><stop offset="1" stop-color="#6fa85c"></stop></linearGradient><linearGradient id="wq-B-zg43" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2a8b8"></stop><stop offset="1" stop-color="#e0859a"></stop></linearGradient>` +
`<g id="wq-B-art-choir"><rect x="0" y="0" width="400" height="300" fill="url(#wq-B-zg44)"></rect><g transform="translate(200 84) rotate(0) scale(0.5000 0.5000)"><path d="M-23.0 66V122Q2 138 27.0 122V66Z" fill="#f0bd9b"></path><path d="M-44 104Q-120 114 -132 196L-140 330H140L132 196Q120 114 48 104Q0 138 -44 104Z" fill="#fff" stroke="#cfd6dc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-20 116L-34 170H4L4 130L10 170H46L30 116Z" fill="#f08a4a"></path><path d="M-130 330H130V420H-150Z" fill="#2f4a6b"></path><path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"></path><ellipse cx="-70" cy="6" rx="15" ry="22" fill="#f6c9a8"></ellipse><path d="M-74 -4Q-64 4 -68 16" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-86 16Q-104 -112 4 -118Q104 -112 88 -8L70 -30L48 -20L26 -34L4 -20L-20 -34L-40 -22L-50 -2L-62 -14Q-78 -12 -74 24Z" fill="url(#wq-B-zg4)"></path><path d="M-56 -78Q-10 -104 44 -88" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0.28"></path><path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#2b2629" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="12" cy="-4" rx="11.049999999999999" ry="13" fill="#2a2326"></ellipse><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"></circle><ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2a2326"></ellipse><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"></circle><path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"></ellipse><path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"></path></g><g transform="translate(92 120) rotate(0) scale(0.5000 0.5000)"><path d="M-23.0 66V122Q2 138 27.0 122V66Z" fill="#f0bd9b"></path><path d="M-44 104Q-120 114 -132 196L-140 330H140L132 196Q120 114 48 104Q0 138 -44 104Z" fill="#fff" stroke="#cfd6dc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-20 116L-34 170H4L4 130L10 170H46L30 116Z" fill="#f08a4a"></path><path d="M-130 330H130V420H-150Z" fill="#2f4a6b"></path><ellipse cx="-66" cy="-112" rx="42" ry="40" fill="url(#wq-B-zg4)"></ellipse><path d="M-92 -76Q-70 -96 -40 -100" fill="none" stroke="#e2703a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"></path><ellipse cx="-70" cy="6" rx="15" ry="22" fill="#f6c9a8"></ellipse><path d="M-74 -4Q-64 4 -68 16" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-86 16Q-104 -112 4 -118Q104 -112 88 -8L70 -30L48 -20L26 -34L4 -20L-20 -34L-40 -22L-50 -2L-62 -14Q-78 -12 -74 24Z" fill="url(#wq-B-zg4)"></path><path d="M-78 20Q-86 50 -74 74" fill="none" stroke="#2a272c" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-56 -78Q-10 -104 44 -88" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0.28"></path><path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#2b2629" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="12" cy="-4" rx="11.049999999999999" ry="13" fill="#2a2326"></ellipse><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"></circle><ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2a2326"></ellipse><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"></circle><path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"></ellipse><path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"></path></g><g transform="translate(310 122) rotate(0) scale(0.5000 0.5000)"><path d="M-23.0 66V122Q2 138 27.0 122V66Z" fill="#f0bd9b"></path><path d="M-44 104Q-120 114 -132 196L-140 330H140L132 196Q120 114 48 104Q0 138 -44 104Z" fill="#fff" stroke="#cfd6dc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-20 116L-34 170H4L4 130L10 170H46L30 116Z" fill="#f08a4a"></path><path d="M-130 330H130V420H-150Z" fill="#2f4a6b"></path><g transform="translate(0 0) rotate(0) scale(1.0000 1.0000)"><path d="M-88 -30Q-90 -126 6 -126Q100 -122 96 -24Q120 10 104 46Q130 90 100 128Q70 150 52 120L40 60L-40 66Q-34 130 -74 146Q-116 150 -122 112Q-146 84 -120 46Q-128 10 -88 -30Z" fill="url(#wq-B-zg4)"></path><path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"></path><path d="M-84 20Q-98 -112 10 -116Q96 -112 90 -10Q74 -60 30 -84Q-20 -70 -46 -28Q-56 0 -60 36Z" fill="url(#wq-B-zg4)"></path><path d="M-58 -52Q-20 -98 30 -98M-104 60Q-118 90 -96 118M100 50Q112 80 96 108" fill="none" stroke="#77727a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".6"></path><path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#2b2629" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="12" cy="-4" rx="11.049999999999999" ry="13" fill="#2a2326"></ellipse><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"></circle><ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2a2326"></ellipse><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"></circle><path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"></ellipse><path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"></path></g></g><path d="M146 206V300" fill="none" stroke="#6b6f75" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="146" cy="192" rx="14" ry="22" fill="#4a4a50"></ellipse><path d="M366 206V300" fill="none" stroke="#6b6f75" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="366" cy="192" rx="14" ry="22" fill="#4a4a50"></ellipse></g><linearGradient id="wq-B-zg44" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6f4ee"></stop><stop offset="1" stop-color="#cde6d6"></stop></linearGradient>` +
`<g id="wq-B-art-orr"><svg x="0" y="60" width="440" height="440" viewBox="40 0 340 300"><rect x="0" y="0" width="400" height="300" fill="url(#wq-B-zg45)"></rect><g transform="translate(200 84) rotate(0) scale(0.5000 0.5000)"><path d="M-23.0 66V122Q2 138 27.0 122V66Z" fill="#f0bd9b"></path><path d="M-44 104Q-120 114 -132 196L-140 330H140L132 196Q120 114 48 104Q0 138 -44 104Z" fill="#fff" stroke="#cfd6dc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-20 116L-34 170H4L4 130L10 170H46L30 116Z" fill="#f08a4a"></path><path d="M-130 330H130V420H-150Z" fill="#2f4a6b"></path><path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"></path><ellipse cx="-70" cy="6" rx="15" ry="22" fill="#f6c9a8"></ellipse><path d="M-74 -4Q-64 4 -68 16" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-86 16Q-104 -112 4 -118Q104 -112 88 -8L70 -30L48 -20L26 -34L4 -20L-20 -34L-40 -22L-50 -2L-62 -14Q-78 -12 -74 24Z" fill="url(#wq-B-zg4)"></path><path d="M-56 -78Q-10 -104 44 -88" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0.28"></path><path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#2b2629" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="12" cy="-4" rx="11.049999999999999" ry="13" fill="#2a2326"></ellipse><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"></circle><ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2a2326"></ellipse><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"></circle><path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"></ellipse><path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"></path></g><g transform="translate(92 120) rotate(0) scale(0.5000 0.5000)"><path d="M-23.0 66V122Q2 138 27.0 122V66Z" fill="#f0bd9b"></path><path d="M-44 104Q-120 114 -132 196L-140 330H140L132 196Q120 114 48 104Q0 138 -44 104Z" fill="#fff" stroke="#cfd6dc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-20 116L-34 170H4L4 130L10 170H46L30 116Z" fill="#f08a4a"></path><path d="M-130 330H130V420H-150Z" fill="#2f4a6b"></path><ellipse cx="-66" cy="-112" rx="42" ry="40" fill="url(#wq-B-zg4)"></ellipse><path d="M-92 -76Q-70 -96 -40 -100" fill="none" stroke="#e2703a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"></path><ellipse cx="-70" cy="6" rx="15" ry="22" fill="#f6c9a8"></ellipse><path d="M-74 -4Q-64 4 -68 16" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-86 16Q-104 -112 4 -118Q104 -112 88 -8L70 -30L48 -20L26 -34L4 -20L-20 -34L-40 -22L-50 -2L-62 -14Q-78 -12 -74 24Z" fill="url(#wq-B-zg4)"></path><path d="M-78 20Q-86 50 -74 74" fill="none" stroke="#2a272c" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-56 -78Q-10 -104 44 -88" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0.28"></path><path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#2b2629" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="12" cy="-4" rx="11.049999999999999" ry="13" fill="#2a2326"></ellipse><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"></circle><ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2a2326"></ellipse><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"></circle><path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"></ellipse><path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"></path></g><g transform="translate(310 122) rotate(0) scale(0.5000 0.5000)"><path d="M-23.0 66V122Q2 138 27.0 122V66Z" fill="#f0bd9b"></path><path d="M-44 104Q-120 114 -132 196L-140 330H140L132 196Q120 114 48 104Q0 138 -44 104Z" fill="#fff" stroke="#cfd6dc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-20 116L-34 170H4L4 130L10 170H46L30 116Z" fill="#f08a4a"></path><path d="M-130 330H130V420H-150Z" fill="#2f4a6b"></path><g transform="translate(0 0) rotate(0) scale(1.0000 1.0000)"><path d="M-88 -30Q-90 -126 6 -126Q100 -122 96 -24Q120 10 104 46Q130 90 100 128Q70 150 52 120L40 60L-40 66Q-34 130 -74 146Q-116 150 -122 112Q-146 84 -120 46Q-128 10 -88 -30Z" fill="url(#wq-B-zg4)"></path><path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"></path><path d="M-84 20Q-98 -112 10 -116Q96 -112 90 -10Q74 -60 30 -84Q-20 -70 -46 -28Q-56 0 -60 36Z" fill="url(#wq-B-zg4)"></path><path d="M-58 -52Q-20 -98 30 -98M-104 60Q-118 90 -96 118M100 50Q112 80 96 108" fill="none" stroke="#77727a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".6"></path><path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#2b2629" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="12" cy="-4" rx="11.049999999999999" ry="13" fill="#2a2326"></ellipse><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"></circle><ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2a2326"></ellipse><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"></circle><path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"></ellipse><path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"></path></g></g><path d="M146 206V300" fill="none" stroke="#6b6f75" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="146" cy="192" rx="14" ry="22" fill="#4a4a50"></ellipse><path d="M366 206V300" fill="none" stroke="#6b6f75" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="366" cy="192" rx="14" ry="22" fill="#4a4a50"></ellipse></svg><svg x="600" y="60" width="440" height="440" viewBox="258 112 550 440"><rect x="0" y="0" width="1040" height="560" fill="url(#wq-B-zg46)"></rect><rect x="0" y="470" width="1040" height="90" fill="#bfe0a0"></rect><g transform="translate(300 226) rotate(0) scale(0.5000 0.5000)"><path d="M-100 160L-140 110L-150 40" fill="none" stroke="#fad2b8" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-23.0 66V122Q2 138 27.0 122V66Z" fill="#f0bd9b"></path><path d="M-40 330V500" fill="none" stroke="#8f8168" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"></path><path d="M44 330L90 400L60 470" fill="none" stroke="#8f8168" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-34" cy="528" rx="38" ry="18" fill="#5a4638"></ellipse><ellipse cx="62" cy="498" rx="38" ry="18" fill="#5a4638"></ellipse><path d="M-44 104Q-112 112 -122 170L-92 214L-84 330H88L96 214L126 170Q112 112 48 104Q0 138 -44 104Z" fill="#5d7f4c"></path><path d="M-100 160L-140 110" fill="none" stroke="#5d7f4c" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"></path><path d="M104 160L150 120L170 50" fill="none" stroke="#fad2b8" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"></path><path d="M104 160L150 120" fill="none" stroke="#5d7f4c" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"></path><ellipse cx="-70" cy="6" rx="15" ry="22" fill="#f6c9a8"></ellipse><path d="M-74 -4Q-64 4 -68 16" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-86 16Q-104 -112 4 -118Q104 -112 88 -8L70 -30L48 -20L26 -34L4 -20L-20 -34L-40 -22L-50 -2L-62 -14Q-78 -12 -74 24Z" fill="url(#wq-B-zg4)"></path><path d="M-56 -78Q-10 -104 44 -88" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0.28"></path><path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#2b2629" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="12" cy="-4" rx="11.049999999999999" ry="13" fill="#2a2326"></ellipse><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"></circle><ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2a2326"></ellipse><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"></circle><path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"></ellipse><path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"></path></g><g transform="translate(450 206) rotate(0) scale(0.5000 0.5000)"><path d="M-100 160L-150 200L-130 270" fill="none" stroke="#fad2b8" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-23.0 66V122Q2 138 27.0 122V66Z" fill="#f0bd9b"></path><path d="M-40 330V500" fill="none" stroke="#8a7458" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"></path><path d="M44 330V500" fill="none" stroke="#8a7458" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-34" cy="528" rx="38" ry="18" fill="#4a3a30"></ellipse><ellipse cx="54" cy="528" rx="38" ry="18" fill="#4a3a30"></ellipse><path d="M-44 104Q-112 112 -122 170L-92 214L-84 330H88L96 214L126 170Q112 112 48 104Q0 138 -44 104Z" fill="#cf4034"></path><path d="M-100 160L-150 200" fill="none" stroke="#cf4034" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"></path><path d="M104 160L150 90L150 20" fill="none" stroke="#fad2b8" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"></path><path d="M104 160L150 90" fill="none" stroke="#cf4034" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"></path><ellipse cx="-70" cy="6" rx="15" ry="22" fill="#f6c9a8"></ellipse><path d="M-74 -4Q-64 4 -68 16" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-86 14Q-108 -104 -20 -120Q82 -130 90 -44L82 -24Q74 -62 44 -68Q4 -64 -32 -74Q-44 -44 -50 -12L-62 -16Q-78 -14 -74 22Z" fill="url(#wq-B-zg47)"></path><path d="M-56 -78Q-10 -104 44 -88" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0.28"></path><path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#4a3524" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="12" cy="-4" rx="11.049999999999999" ry="13" fill="#2c4a6e"></ellipse><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"></circle><ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2c4a6e"></ellipse><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"></circle><path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"></ellipse><path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"></path></g><g transform="translate(600 232) rotate(0) scale(-0.5000 0.5000)"><path d="M-100 160L-150 100L-140 30" fill="none" stroke="#fad2b8" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-23.0 66V122Q2 138 27.0 122V66Z" fill="#f0bd9b"></path><path d="M-40 330L-80 410L-40 470" fill="none" stroke="#8d5fa8" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"></path><path d="M44 330V500" fill="none" stroke="#8d5fa8" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-36" cy="498" rx="38" ry="18" fill="#f0c0d8"></ellipse><ellipse cx="54" cy="528" rx="38" ry="18" fill="#f0c0d8"></ellipse><path d="M-44 104Q-112 112 -122 170L-92 214L-84 330H88L96 214L126 170Q112 112 48 104Q0 138 -44 104Z" fill="#3d4a6b"></path><path d="M-100 160L-150 100" fill="none" stroke="#3d4a6b" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"></path><path d="M104 160L160 190L200 140" fill="none" stroke="#fad2b8" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"></path><path d="M104 160L160 190" fill="none" stroke="#3d4a6b" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-66" cy="-112" rx="42" ry="40" fill="url(#wq-B-zg4)"></ellipse><path d="M-92 -76Q-70 -96 -40 -100" fill="none" stroke="#e2703a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"></path><ellipse cx="-70" cy="6" rx="15" ry="22" fill="#f6c9a8"></ellipse><path d="M-74 -4Q-64 4 -68 16" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-86 16Q-104 -112 4 -118Q104 -112 88 -8L70 -30L48 -20L26 -34L4 -20L-20 -34L-40 -22L-50 -2L-62 -14Q-78 -12 -74 24Z" fill="url(#wq-B-zg4)"></path><path d="M-78 20Q-86 50 -74 74" fill="none" stroke="#2a272c" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-56 -78Q-10 -104 44 -88" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0.28"></path><path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#2b2629" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="12" cy="-4" rx="11.049999999999999" ry="13" fill="#2a2326"></ellipse><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"></circle><ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2a2326"></ellipse><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"></circle><path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"></ellipse><path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"></path></g><g transform="translate(750 218) rotate(0) scale(-0.5000 0.5000)"><path d="M-100 160L-160 130L-190 70" fill="none" stroke="#fad2b8" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-23.0 66V122Q2 138 27.0 122V66Z" fill="#f0bd9b"></path><path d="M-40 330V500" fill="none" stroke="#45a39c" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"></path><path d="M44 330L80 430L70 500" fill="none" stroke="#45a39c" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-34" cy="528" rx="38" ry="18" fill="#e8a05c"></ellipse><ellipse cx="76" cy="528" rx="38" ry="18" fill="#e8a05c"></ellipse><path d="M-44 104Q-112 112 -122 170L-92 214L-84 330H88L96 214L126 170Q112 112 48 104Q0 138 -44 104Z" fill="#45a39c"></path><path d="M-100 160L-160 130" fill="none" stroke="#45a39c" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"></path><path d="M104 160L150 210L210 220" fill="none" stroke="#fad2b8" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"></path><path d="M104 160L150 210" fill="none" stroke="#45a39c" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"></path><path d="M-92 -20Q-96 -118 4 -120Q92 -116 94 -30Q96 20 104 56Q108 98 72 104Q44 104 46 78L-30 84Q-40 118 -84 106Q-124 92 -108 48Q-92 20 -92 -20Z" fill="url(#wq-B-zg1)"></path><path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"></path><path d="M-86 -4Q-92 -108 4 -112Q88 -108 88 -10L72 -24L54 -14L36 -26L16 -14L-4 -26L-24 -14L-42 -22Q-60 0 -56 44Q-82 34 -86 -4Z" fill="url(#wq-B-zg1)"></path><path d="M-60 -50Q-30 -92 20 -92M-80 40Q-90 70 -70 88M80 10Q90 50 78 82" fill="none" stroke="#d3764c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".75"></path><path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#8c3f22" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="12" cy="-4" rx="11.049999999999999" ry="13" fill="#2f5b45"></ellipse><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"></circle><ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2f5b45"></ellipse><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"></circle><path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"></ellipse><path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"></path></g><path transform="translate(120 130) scale(1)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><path transform="translate(920 130) scale(1.2)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"></path><text x="60" y="260" font-size="60" font-weight="700" fill="#e8476a">♪</text><text x="200" y="90" font-size="60" font-weight="700" fill="#7440c4">♫</text><text x="870" y="300" font-size="60" font-weight="700" fill="#0c7785">♪</text><text x="540" y="70" font-size="60" font-weight="700" fill="#f08a24">♫</text></svg><text x="484" y="300" font-size="56" font-weight="700" fill="#7440c4">or</text></g><linearGradient id="wq-B-zg45" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6f4ee"></stop><stop offset="1" stop-color="#cde6d6"></stop></linearGradient><linearGradient id="wq-B-zg46" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf0c8"></stop><stop offset="1" stop-color="#fdf8e6"></stop></linearGradient><linearGradient id="wq-B-zg47" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2a85c"></stop><stop offset="1" stop-color="#b87a34"></stop></linearGradient><linearGradient id="wq-B-zg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b8502c"></stop><stop offset="1" stop-color="#8c3118"></stop></linearGradient>` +
`<g id="wq-B-art-much"><rect x="0" y="0" width="1040" height="560" fill="url(#wq-B-zg48)"></rect><rect x="0" y="470" width="1040" height="90" fill="#e2bf92"></rect><path d="M400 110L430 490H610L640 110Z" fill="#f4fbfe" stroke="#7f98a8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"></path><path d="M408 170L432 484H608L632 170Q520 190 408 170Z" fill="url(#wq-B-zg49)"></path><ellipse cx="520" cy="170" rx="112" ry="18" fill="#cdeefb"></ellipse><path d="M446 210L460 420" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity=".7"></path></g><linearGradient id="wq-B-zg48" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf5fa"></stop><stop offset="1" stop-color="#fdf8e6"></stop></linearGradient><linearGradient id="wq-B-zg49" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9dcf5"></stop><stop offset="1" stop-color="#6fb8e0"></stop></linearGradient></svg>`);
}
