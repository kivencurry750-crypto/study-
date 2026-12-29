// 第二单元打卡第 1 天素材：单词数据（同 英语_单词.html 的 W）、Part A 课文与歌谣（同 英语_PartA课文.html）、
// 草莓老师形象（相对路径引用 施工方案/人物形象/Q版零件/）、环球旅行矢量图

const K = '#5a3d28';

// 1. Part A 11 个单词数据（图、中文、音标与 英语_单词.html 的 W 一致；声音用 录音_连读定稿/剪开/词.wav）
const WORDS = [
  {
    w: 'has', cn: '具有', full: '具有', pos: 'v.',
    pre: '<small>（have 的第三人称单数形式）</small>',
    note: '<small>（某种外表、特性或特征）</small>',
    py: 'hæz', snd: '录音_连读定稿/剪开/has.wav', part: 'A',
    vb: '400 290 400 260', art: 'art-d1'
  },
  {
    w: 'long', cn: '长的', full: '长的', pos: 'adj.',
    pre: '<small>（长度或距离）</small>', note: '',
    py: 'lɒŋ', snd: '录音_连读定稿/剪开/long.wav', part: 'A',
    vb: '400 290 400 260', art: 'art-d1'
  },
  {
    w: 'body', cn: '身体', full: '身体', pos: 'n.',
    pre: '', note: '',
    py: 'ˈbɒdi', snd: '录音_连读定稿/剪开/body.wav', part: 'A',
    vb: '400 290 400 260', art: 'art-d1b'
  },
  {
    w: 'short', cn: '短的；个子矮的', full: '短的；个子矮的', pos: 'adj.',
    pre: '', note: '',
    py: 'ʃɔːt', snd: '录音_连读定稿/剪开/short.wav', part: 'A',
    vb: '400 290 400 260', art: 'art-d1l'
  },
  {
    w: 'leg', cn: '腿', full: '腿', pos: 'n.',
    pre: '', note: '',
    py: 'leg', snd: '录音_连读定稿/剪开/leg.wav', part: 'A',
    vb: '400 290 400 260', art: 'art-d1l'
  },
  {
    w: 'right', cn: '准确，确切，恰当', full: '准确，确切，恰当', pos: 'adj.',
    pre: '<small>（意见或判断）</small>', note: '',
    py: 'raɪt', snd: '录音_连读定稿/剪开/right.wav', part: 'A',
    vb: '690 120 300 230', art: 'art-d1ok'
  },
  {
    w: 'fat', cn: '肥的；肥胖的', full: '肥的；肥胖的', pos: 'adj.',
    pre: '', note: '',
    py: 'fæt', snd: '录音_连读定稿/剪开/fat.wav', part: 'A',
    vb: '0 0 300 380', art: 'art-pf'
  },
  {
    w: 'thin', cn: '瘦的', full: '瘦的', pos: 'adj.',
    pre: '', note: '',
    py: 'θɪn', snd: '录音_连读定稿/剪开/thin.wav', part: 'A',
    vb: '0 0 300 380', art: 'art-pt'
  },
  {
    w: 'slow', cn: '缓慢的；慢的', full: '缓慢的；慢的', pos: 'adj.',
    pre: '', note: '',
    py: 'sləʊ', snd: '录音_连读定稿/剪开/slow.wav', part: 'A',
    vb: '0 0 300 380', art: 'art-pu'
  },
  {
    w: 'love', cn: '喜爱；爱', full: '喜爱；爱', pos: 'v.',
    pre: '', note: '',
    py: 'lʌv', snd: '录音_连读定稿/剪开/love.wav', part: 'A',
    vb: '240 40 640 500', art: 'art-girlH'
  },
  {
    w: 'tail', cn: '尾；尾巴', full: '尾；尾巴', pos: 'n.',
    pre: '', note: '',
    py: 'teɪl', snd: '录音_连读定稿/剪开/tail.wav', part: 'A',
    vb: '0 0 300 380', art: 'art-pr'
  }
];

// 复习：第一单元 Part C 10 句（第 10～13 页，学后第 3 天），草莓重录
const REVIEW_LINES = [
  { en: "Hi! I'm John. Where are you from?", zh: '你好！我是 John。你来自哪里？', snd: '录音_复习一单元C/c01.mp3', pic: 'c1' },
  { en: "I'm from Henan, China. My name is Linlin.", zh: '我来自中国河南。我叫林林。', snd: '录音_复习一单元C/c02.mp3', pic: 'c1' },
  { en: "Do you like pineapple rice?", zh: '你喜欢菠萝饭吗？', snd: '录音_复习一单元C/c03.mp3', pic: 'c2' },
  { en: "After you.", zh: '您先请。', snd: '录音_复习一单元C/c04.mp3', pic: 'c3' },
  { en: "Welcome to China!", zh: '欢迎来中国！', snd: '录音_复习一单元C/c05.mp3', pic: 'linlin' },
  { en: "What's this girl's name?", zh: '这个女孩叫什么名字？', snd: '录音_复习一单元C/c06.mp3', pic: 'mary' },
  { en: "She's from the USA.", zh: '她来自美国。', snd: '录音_复习一单元C/c07.mp3', pic: 'mary' },
  { en: "Nice to meet you too.", zh: '我也很高兴认识你。', snd: '录音_复习一单元C/c08.mp3', pic: 'r2' },
  { en: "That's my neighbour, Beaver.", zh: '那是我的邻居，河狸。', snd: '录音_复习一单元C/c09.mp3', pic: 'r3' },
  { en: "East or west, home is best!", zh: '走到哪里，都是家里最好！', snd: '录音_复习一单元C/c10.mp3', pic: 'r4' }
];

// 2. 第 16 页 Let's talk 7 句（取自已定稿 英语_PartA课文.html）
const TALK_LINES = [
  { en: 'Your dog is cute.', zh: '你的狗真可爱。', snd: '录音_课文视频男声/at2_01.mp3', art: 'art-d1', who: 'left', ring: null },
  { en: 'It has a long body and short legs.', zh: '它有长长的身体和短短的腿。', snd: '录音_课文视频男声/at2_02.mp3', art: 'art-d1', who: 'left', ring: [440, 330, 310, 206] },
  { en: "Yes, that's right.", zh: '对，说得没错。', snd: '录音_课文视频男声/at2_03.mp3', art: 'art-d1', who: 'right', ring: null },
  { en: 'Do you like dogs?', zh: '你喜欢狗吗？', snd: '录音_课文视频男声/at2_04.mp3', art: 'art-d2', who: 'left', ring: null },
  { en: 'Yes, I do.', zh: '是的，我喜欢。', snd: '录音_课文视频男声/at2_05.mp3', art: 'art-d2', who: 'right', ring: null },
  { en: 'Dogs are friendly.', zh: '狗很友好。', snd: '录音_课文视频男声/at2_06.mp3', art: 'art-d2', who: 'right', ring: null },
  { en: 'They can help us too.', zh: '它们还能帮助我们。', snd: '录音_课文视频男声/at2_07.mp3', art: 'art-d2', who: 'right', ring: [590, 20, 430, 300] }
];

// 3. 第 15 页歌谣 6 句（取自已定稿 英语_PartA课文.html）
const CHANT_LINES = [
  { en: 'You are happy.', zh: '你很快乐。', snd: '录音/t02.mp3' },
  { en: 'Jump and dance.', zh: '跳一跳，跳支舞。', snd: '录音_英式/t03.mp3' },
  { en: 'You are happy.', zh: '你很快乐。', snd: '录音/t02.mp3' },
  { en: 'Smile and sing.', zh: '笑一笑，唱首歌。', snd: '录音/t04.mp3' },
  { en: 'Love makes you happy,', zh: '爱让你快乐，', snd: '录音/t05.mp3' },
  { en: 'And love is everything!', zh: '爱就是一切！', snd: '录音/t06.mp3' }
];

// 4. 说一说（草莓问 Do you like dogs?）
const CHAT_ITEM = {
  en: 'Do you like dogs?',
  zh: '你喜欢狗吗？用英语说一说吧',
  snd: '录音_课文视频男声/at2_04.mp3',
  hints: [
    { en: 'Yes, I do.', zh: '是的，我喜欢。', snd: '录音_课文视频男声/at2_05.mp3' },
    { en: "No, I don't.", zh: '不，我不喜欢。', snd: '' }
  ]
};

// 5. 环球旅行 7 站（第二单元 7 天打卡站点）
const STOPS = [
  ['park', 'Pet Park', '宠物公园'],
  ['show', 'Pet Show', '宠物展'],
  ['family', 'My Family', '我的家人'],
  ['gift', 'Gift Shop', '礼物店'],
  ['music', 'Music Room', '音乐室'],
  ['art', 'Art Class', '美术课'],
  ['party', 'Friend Party', '朋友派对']
];

// 6. 草莓老师组件（使用相对路径引用 施工方案/人物形象/Q版零件/ 里的定稿图）
function strawberryHTML(viewBox = '245 60 480 645', cls = 'cm') {
  const base = '../../人物形象/Q版零件/';
  return `<svg viewBox="${viewBox}" class="${cls}" role="img" aria-label="草莓老师">
    <g transform="translate(876 0) scale(-1 1)">
      <image href="${base}身体.png" width="876" height="710"/>
      <image class="tm1" href="${base}嘴1.png" x="377" y="339" width="130" height="95" opacity="0"/>
      <image class="tm2" href="${base}嘴2.png" x="377" y="339" width="130" height="95" opacity="0"/>
      <image class="tm3" href="${base}嘴3.png" x="377" y="339" width="130" height="95" opacity="0"/>
      <image class="tb" href="${base}眨眼.png" x="330" y="255" width="230" height="90" opacity="0"/>
    </g>
  </svg>`;
}

// 年糕（男孩）头像：飞机里坐的是他，头顶留出空
function niangaoHTML() {
  return '<svg viewBox="188 0 500 680" class="ng" role="img" aria-label="年糕"><image href="../../人物形象/年糕零件/身体.png" width="876" height="710"/></svg>';
}

// 7. 矢量辅助画法（粗棕边、平涂，沿用环球旅行画风）
const ART = (() => {
  const o = (d, fl, w = 4, x = '') => `<path d="${d}" fill="${fl}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
  const f = (d, c, x = '') => `<path d="${d}" fill="${c}" ${x}/>`;
  const l = (d, w = 3, c = K) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const c = (x, y, r, q, w = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${q}" stroke="${K}" stroke-width="${w}"/>`;
  const at = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${k})">${b}</g>`;
  const cloud = (x, y, k) => at(x, y, k, f('M-80 24Q-112 22-108-4Q-98-28-70-20Q-56-58-18-50Q16-74 44-40Q82-44 88-10Q114-4 106 16Q100 26 84 24Z', '#fff'));

  // 7 站小地标（底边中点在 0,0）
  const M = {
    park: () =>
      o('M-92 0V-14H92V0Z', '#a9d98b') +
      o('M-64-14V-76H-52V-14Z', '#c98a4b', 3.5) +
      c(-58, -96, 32, '#78b85a', 4) +
      o('M-16-14V-48Q-16-72 16-72Q48-72 48-48V-14Z', '#fbe3b4', 4) +
      o('M-26-48L16-86L58-48Z', '#e0704f', 4) +
      o('M4-14V-40H28V-14Z', '#7a4628', 3.5) +
      // 牌子上的小爪印
      c(66, -34, 16, '#ffd97a', 3.5) +
      c(66, -31, 5, '#5a3d28', 0) +
      c(59, -39, 2.8, '#5a3d28', 0) + c(66, -42, 2.8, '#5a3d28', 0) + c(73, -39, 2.8, '#5a3d28', 0),
    show: () =>
      o('M-84-16V-114H84V-16Z', '#4f8f6a') +
      o('M-92-16H92V-6H-92Z', '#c98a4b') +
      l('M-56-6V0M56-6V0', 7) +
      `<text x="0" y="-56" text-anchor="middle" font-family="Andika,system-ui" font-weight="700" font-size="34" fill="#fff">PET</text>`,
    family: () =>
      o('M-68 0V-68H12V0Z', '#fbe3b4') +
      o('M-80-68L-28-112L24-68Z', '#5fa6cf') +
      o('M-40 0V-36H-16V0Z', '#8a5a35') +
      o('M24 0V-52H84V0Z', '#ffd9c7') +
      o('M14-52L54-88L94-52Z', '#e0704f') +
      o('M44-36H64V-18H44Z', '#cfeaf7', 3),
    gift: () =>
      o('M-54 0V-66H54V0Z', '#f7b3cc') +
      o('M-62-66H62V-86H-62Z', '#e0704f') +
      o('M-10 0V-86H10V0Z', '#ffd95c', 3) +
      o('M-2-86Q-32-116-42-92Q-46-78-2-86Z', '#ffd95c', 3.5) +
      o('M2-86Q32-116 42-92Q46-78 2-86Z', '#ffd95c', 3.5),
    music: () =>
      o('M-66 0V-74H66V0Z', '#efe2ff') +
      o('M-76-74L0-118L76-74Z', '#8d6ac8') +
      c(-16, -24, 12, '#e0533d', 3.5) + c(22, -32, 12, '#e0533d', 3.5) +
      l('M-4-24V-66L34-74V-32', 5, '#5a3d28'),
    art: () =>
      l('M-42 0L0-112L42 0M0-112V-126', 6) +
      o('M-54-88H54V-26H-54Z', '#fffdf6', 4) +
      c(-22, -56, 12, '#f2b53a', 3) +
      o('M-6-32L18-70L42-32Z', '#78b85a', 3),
    party: () =>
      c(-38, -104, 24, '#f29aa5') + c(36, -114, 26, '#7db6d6') + c(0, -138, 26, '#f2b53a') +
      l('M-38-80L0-20M36-88L0-20M0-112V-20') +
      o('M-22 0V-32H22V0Z', '#b98ad0')
  };

  const planeB = `<svg class="p" viewBox="0 0 250 170" aria-hidden="true"><path d="M150 74L112 24H134L186 74Z" fill="#7db6d6" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></svg>`;
  const planeF = `<svg class="p" viewBox="0 0 250 170" aria-hidden="true">${o('M30 88L10 40H38L66 80Z', '#e0704f')}${o('M24 92Q30 74 78 74H196Q238 78 240 98Q236 126 188 130H88Q44 130 24 92Z', '#fffdf6')}${f('M46 116Q64 128 92 128H188Q222 126 236 106Q190 116 46 116Z', '#f2b53a')}${o('M24 92Q30 74 78 74H196Q238 78 240 98Q236 126 188 130H88Q44 130 24 92Z', 'none')}${o('M194 84Q218 84 226 96H198Z', '#cfeaf7', 3.5)}${o('M112 104H162L116 156H92Z', '#7db6d6')}${c(66, 96, 7, '#cfeaf7', 3)}</svg>`;

  const I = {
    tri: '<svg viewBox="0 0 46 46" aria-hidden="true"><path d="M13 8L37 23L13 38Z" fill="currentColor"/></svg>',
    bk: '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M18 4L8 14L18 24"/></svg>',
    hm: '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M3 14L14 4L25 14M7 12V24H21V12"/></svg>',
    nx: '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M10 4L20 14L10 24"/></svg>',
    spk: '<svg viewBox="0 0 46 46" aria-hidden="true"><path d="M7 17h8L26 8v30L15 29H7Z"/><path d="M33 16q6 7 0 14"/></svg>',
    redo: '<svg viewBox="0 0 36 36" aria-hidden="true"><path d="M27 16a10 10 0 1 1-3-7"/><path d="M24 4v6h-6"/></svg>',
    mic: '<svg viewBox="0 0 52 60" aria-hidden="true"><rect x="16" y="3" width="20" height="34" rx="10" fill="#fff"/><path d="M7 26Q7 45 26 45Q45 45 45 26M26 45V56M16 56H36" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>'
  };
  for (const k of ['hm', 'bk', 'nx', 'spk', 'redo']) {
    I[k] = I[k].replace(/<path /g, `<path fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" `);
  }
  const star = '<svg viewBox="0 0 60 60" aria-hidden="true">' + o('M30 5L38 22L56 24L43 37L46 55L30 46L14 55L17 37L4 24L22 22Z', '#ffc83d', 3.5) + '</svg>';
  const step = {
    rev: '<svg viewBox="0 0 46 46" aria-hidden="true">' + l('M37 16A16 16 0 1 0 39 27', 4) + l('M38 7V17H28', 4) + l('M23 15V24L29 28', 3.5) + '</svg>',
    read: '<svg viewBox="0 0 46 46" aria-hidden="true">' + o('M5 24L41 8L30 38L22 28Z', '#7db6d6', 3) + l('M22 28L41 8', 3) + '</svg>',
    see: '<svg viewBox="0 0 46 46" aria-hidden="true">' + o('M6 8H40V38H6Z', '#fff1cf', 3) + o('M12 16H22V24H12Z', '#f2b53a', 2.5) + l('M26 18H35M26 26H35M12 31H35', 3) + '</svg>',
    talk: '<svg viewBox="0 0 46 46" aria-hidden="true">' + o('M4 6H34V26H18L10 34V26H4Z', '#fff1cf', 3) + o('M22 20H42V36H38V42L31 36H22Z', '#f7b3cc', 3) + '</svg>',
    chant: '<svg viewBox="0 0 46 46" aria-hidden="true">' + c(15, 32, 6, '#e0704f', 3) + c(32, 28, 6, '#f2b53a', 3) + l('M21 32V12L38 8V28', 3.5) + '</svg>',
    chat: '<svg viewBox="0 0 46 46" aria-hidden="true">' + `<rect x="16" y="4" width="14" height="23" rx="7" fill="#e0533d" stroke="${K}" stroke-width="3"/>` + l('M9 19Q9 33 23 33Q37 33 37 19M23 33V41M15 41H31', 3) + '</svg>'
  };
  return { o, f, l, c, at, cloud, M, planeB, planeF, I, star, step };
})();

// 8. 注入 Part A 单词与课本定稿 SVG 图形（取自 英语_单词.html 和 英语_PartA课文.html）
function injectArtDefs() {
  if (document.getElementById('u2-art-defs')) return;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.id = 'u2-art-defs';
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
  svg.innerHTML = `<defs>
    <linearGradient id="zg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b8502c"/><stop offset="1" stop-color="#8c3118"/></linearGradient>
    <linearGradient id="zg4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a464c"/><stop offset="1" stop-color="#1d1b1f"/></linearGradient>
    <linearGradient id="zg50" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf0c8"/><stop offset="1" stop-color="#fdf8e6"/></linearGradient>
    <linearGradient id="zg51" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2a85c"/><stop offset="1" stop-color="#b87a34"/></linearGradient>
    <linearGradient id="zg52" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3f0"/><stop offset="1" stop-color="#eef8f4"/></linearGradient>
    <linearGradient id="zg53" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9bb9f"/><stop offset="1" stop-color="#ab9b7d"/></linearGradient>
    <linearGradient id="zg54" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1ece2"/><stop offset="1" stop-color="#e4dccd"/></linearGradient>
    <linearGradient id="zg55" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a5836"/><stop offset="1" stop-color="#573420"/></linearGradient>
    <linearGradient id="zg56" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5232"/><stop offset="1" stop-color="#5c321c"/></linearGradient>
    <linearGradient id="zg57" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3f0"/><stop offset="1" stop-color="#eef8f4"/></linearGradient>
    <linearGradient id="zg58" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ece4d4"/><stop offset="1" stop-color="#ddd2bd"/></linearGradient>
    <linearGradient id="zg59" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c79a62"/><stop offset="1" stop-color="#9a703e"/></linearGradient>
    <linearGradient id="zg60" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8955c"/><stop offset="1" stop-color="#a87642"/></linearGradient>
    <linearGradient id="zg61" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a5836"/><stop offset="1" stop-color="#573420"/></linearGradient>
    <linearGradient id="zg62" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4628"/><stop offset="1" stop-color="#4f2b18"/></linearGradient>
    <linearGradient id="A-zg33" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdeef4"/><stop offset="1" stop-color="#fff7ec"/></linearGradient>
    <linearGradient id="A-zg34" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c0d4"/><stop offset="1" stop-color="#e79ab8"/></linearGradient>
    <linearGradient id="A-zg35" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e6e4ec"/></linearGradient>
    <linearGradient id="A-zg44" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa04a"/><stop offset="1" stop-color="#2f6f2e"/></linearGradient>
    <linearGradient id="A-zg45" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e6e4ec"/></linearGradient>
    <linearGradient id="A-zg46" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfaf6"/><stop offset="1" stop-color="#dedad0"/></linearGradient>
    <linearGradient id="A-zg47" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d99a5c"/><stop offset="1" stop-color="#b87438"/></linearGradient>
    <linearGradient id="A-zg48" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fc25a"/><stop offset="1" stop-color="#5f9a38"/></linearGradient>
    <linearGradient id="A-zg49" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6a3c"/><stop offset="1" stop-color="#5f3d20"/></linearGradient>
  </defs>
  <g id="art-kids">
    <rect x="0" y="0" width="1040" height="560" fill="url(#zg50)"/>
    <rect x="0" y="470" width="1040" height="90" fill="#bfe0a0"/>
    <g transform="translate(300 226) scale(0.5)">
      <path d="M-100 160L-140 110L-150 40" fill="none" stroke="#fad2b8" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-23 66V122Q2 138 27 122V66Z" fill="#f0bd9b"/>
      <path d="M-40 330V500" fill="none" stroke="#8f8168" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M44 330L90 400L60 470" fill="none" stroke="#8f8168" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="-34" cy="528" rx="38" ry="18" fill="#5a4638"/><ellipse cx="62" cy="498" rx="38" ry="18" fill="#5a4638"/>
      <path d="M-44 104Q-112 112 -122 170L-92 214L-84 330H88L96 214L126 170Q112 112 48 104Q0 138 -44 104Z" fill="#5d7f4c"/>
      <path d="M-100 160L-140 110" fill="none" stroke="#5d7f4c" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M104 160L150 120L170 50" fill="none" stroke="#fad2b8" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M104 160L150 120" fill="none" stroke="#5d7f4c" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"/>
      <ellipse cx="-70" cy="6" rx="15" ry="22" fill="#f6c9a8"/>
      <path d="M-74 -4Q-64 4 -68 16" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-86 16Q-104 -112 4 -118Q104 -112 88 -8L70 -30L48 -20L26 -34L4 -20L-20 -34L-40 -22L-50 -2L-62 -14Q-78 -12 -74 24Z" fill="url(#zg4)"/>
      <path d="M-56 -78Q-10 -104 44 -88" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity="0.28"/>
      <path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#2b2629" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="12" cy="-4" rx="11" ry="13" fill="#2a2326"/><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"/>
      <ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2a2326"/><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"/>
      <path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"/>
      <path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"/>
    </g>
    <g transform="translate(450 206) scale(0.5)">
      <path d="M-100 160L-150 200L-130 270" fill="none" stroke="#fad2b8" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-23 66V122Q2 138 27 122V66Z" fill="#f0bd9b"/>
      <path d="M-40 330V500" fill="none" stroke="#8a7458" stroke-width="50" stroke-linecap="round"/>
      <path d="M44 330V500" fill="none" stroke="#8a7458" stroke-width="50" stroke-linecap="round"/>
      <ellipse cx="-34" cy="528" rx="38" ry="18" fill="#4a3a30"/><ellipse cx="54" cy="528" rx="38" ry="18" fill="#4a3a30"/>
      <path d="M-44 104Q-112 112 -122 170L-92 214L-84 330H88L96 214L126 170Q112 112 48 104Q0 138 -44 104Z" fill="#cf4034"/>
      <path d="M-100 160L-150 200" fill="none" stroke="#cf4034" stroke-width="44" stroke-linecap="round"/>
      <path d="M104 160L150 90L150 20" fill="none" stroke="#fad2b8" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M104 160L150 90" fill="none" stroke="#cf4034" stroke-width="44" stroke-linecap="round"/>
      <path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"/>
      <ellipse cx="-70" cy="6" rx="15" ry="22" fill="#f6c9a8"/>
      <path d="M-74 -4Q-64 4 -68 16" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round"/>
      <path d="M-86 14Q-108 -104 -20 -120Q82 -130 90 -44L82 -24Q74 -62 44 -68Q4 -64 -32 -74Q-44 -44 -50 -12L-62 -16Q-78 -14 -74 22Z" fill="url(#zg51)"/>
      <path d="M-56 -78Q-10 -104 44 -88" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity="0.28"/>
      <path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#4a3524" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="12" cy="-4" rx="11" ry="13" fill="#2c4a6e"/><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"/>
      <ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2c4a6e"/><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"/>
      <path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"/>
      <path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"/>
    </g>
    <g transform="translate(600 232) scale(-0.5 0.5)">
      <path d="M-100 160L-150 100L-140 30" fill="none" stroke="#fad2b8" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-23 66V122Q2 138 27 122V66Z" fill="#f0bd9b"/>
      <path d="M-40 330L-80 410L-40 470" fill="none" stroke="#8d5fa8" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M44 330V500" fill="none" stroke="#8d5fa8" stroke-width="50" stroke-linecap="round"/>
      <ellipse cx="-36" cy="498" rx="38" ry="18" fill="#f0c0d8"/><ellipse cx="54" cy="528" rx="38" ry="18" fill="#f0c0d8"/>
      <path d="M-44 104Q-112 112 -122 170L-92 214L-84 330H88L96 214L126 170Q112 112 48 104Q0 138 -44 104Z" fill="#3d4a6b"/>
      <path d="M-100 160L-150 100" fill="none" stroke="#3d4a6b" stroke-width="44" stroke-linecap="round"/>
      <path d="M104 160L160 190L200 140" fill="none" stroke="#fad2b8" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M104 160L160 190" fill="none" stroke="#3d4a6b" stroke-width="44" stroke-linecap="round"/>
      <ellipse cx="-66" cy="-112" rx="42" ry="40" fill="url(#zg4)"/>
      <path d="M-92 -76Q-70 -96 -40 -100" fill="none" stroke="#e2703a" stroke-width="9" stroke-linecap="round"/>
      <path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"/>
      <ellipse cx="-70" cy="6" rx="15" ry="22" fill="#f6c9a8"/>
      <path d="M-74 -4Q-64 4 -68 16" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round"/>
      <path d="M-86 16Q-104 -112 4 -118Q104 -112 88 -8L70 -30L48 -20L26 -34L4 -20L-20 -34L-40 -22L-50 -2L-62 -14Q-78 -12 -74 24Z" fill="url(#zg4)"/>
      <path d="M-78 20Q-86 50 -74 74" fill="none" stroke="#2a272c" stroke-width="8" stroke-linecap="round"/>
      <path d="M-56 -78Q-10 -104 44 -88" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity="0.28"/>
      <path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#2b2629" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="12" cy="-4" rx="11" ry="13" fill="#2a2326"/><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"/>
      <ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2a2326"/><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"/>
      <path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"/>
      <path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"/>
    </g>
    <g transform="translate(750 218) scale(-0.5 0.5)">
      <path d="M-100 160L-160 130L-190 70" fill="none" stroke="#fad2b8" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-23 66V122Q2 138 27 122V66Z" fill="#f0bd9b"/>
      <path d="M-40 330V500" fill="none" stroke="#45a39c" stroke-width="50" stroke-linecap="round"/>
      <path d="M44 330L80 430L70 500" fill="none" stroke="#45a39c" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="-34" cy="528" rx="38" ry="18" fill="#e8a05c"/><ellipse cx="76" cy="528" rx="38" ry="18" fill="#e8a05c"/>
      <path d="M-44 104Q-112 112 -122 170L-92 214L-84 330H88L96 214L126 170Q112 112 48 104Q0 138 -44 104Z" fill="#45a39c"/>
      <path d="M-100 160L-160 130" fill="none" stroke="#45a39c" stroke-width="44" stroke-linecap="round"/>
      <path d="M104 160L150 210L210 220" fill="none" stroke="#fad2b8" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M104 160L150 210" fill="none" stroke="#45a39c" stroke-width="44" stroke-linecap="round"/>
      <path d="M-92 -20Q-96 -118 4 -120Q92 -116 94 -30Q96 20 104 56Q108 98 72 104Q44 104 46 78L-30 84Q-40 118 -84 106Q-124 92 -108 48Q-92 20 -92 -20Z" fill="url(#zg1)"/>
      <path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"/>
      <path d="M-86 -4Q-92 -108 4 -112Q88 -108 88 -10L72 -24L54 -14L36 -26L16 -14L-4 -26L-24 -14L-42 -22Q-60 0 -56 44Q-82 34 -86 -4Z" fill="url(#zg1)"/>
      <path d="M-60 -50Q-30 -92 20 -92M-80 40Q-90 70 -70 88M80 10Q90 50 78 82" fill="none" stroke="#d3764c" stroke-width="6" stroke-linecap="round" opacity=".75"/>
      <path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#8c3f22" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="12" cy="-4" rx="11" ry="13" fill="#2f5b45"/><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"/>
      <ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2f5b45"/><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"/>
      <path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"/>
      <path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"/>
    </g>
    <path transform="translate(120 130)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"/>
    <path transform="translate(920 130) scale(1.2)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"/>
    <text x="60" y="260" font-size="60" font-weight="700" fill="#e8476a">♪</text>
    <text x="200" y="90" font-size="60" font-weight="700" fill="#7440c4">♫</text>
    <text x="870" y="300" font-size="60" font-weight="700" fill="#0c7785">♪</text>
    <text x="540" y="70" font-size="60" font-weight="700" fill="#f08a24">♫</text>
  </g>
  <g id="art-d1">
    <rect x="0" y="0" width="1040" height="560" fill="url(#zg52)"/>
    <ellipse cx="0" cy="196" rx="64" ry="46" fill="#8fbf5a"/><ellipse cx="62" cy="204" rx="64" ry="46" fill="#6fa544"/><ellipse cx="124" cy="212" rx="64" ry="46" fill="#8fbf5a"/><ellipse cx="186" cy="196" rx="64" ry="46" fill="#6fa544"/><ellipse cx="248" cy="204" rx="64" ry="46" fill="#8fbf5a"/><ellipse cx="310" cy="212" rx="64" ry="46" fill="#6fa544"/><ellipse cx="372" cy="196" rx="64" ry="46" fill="#8fbf5a"/><ellipse cx="434" cy="204" rx="64" ry="46" fill="#6fa544"/><ellipse cx="496" cy="212" rx="64" ry="46" fill="#8fbf5a"/><ellipse cx="558" cy="196" rx="64" ry="46" fill="#6fa544"/><ellipse cx="620" cy="204" rx="64" ry="46" fill="#8fbf5a"/><ellipse cx="682" cy="212" rx="64" ry="46" fill="#6fa544"/><ellipse cx="744" cy="196" rx="64" ry="46" fill="#8fbf5a"/><ellipse cx="806" cy="204" rx="64" ry="46" fill="#6fa544"/><ellipse cx="868" cy="212" rx="64" ry="46" fill="#8fbf5a"/><ellipse cx="930" cy="196" rx="64" ry="46" fill="#6fa544"/><ellipse cx="992" cy="204" rx="64" ry="46" fill="#8fbf5a"/><ellipse cx="1054" cy="212" rx="64" ry="46" fill="#6fa544"/>
    <ellipse cx="0" cy="232" rx="64" ry="46" fill="#a7cf6a"/><ellipse cx="62" cy="240" rx="64" ry="46" fill="#83b550"/><ellipse cx="124" cy="248" rx="64" ry="46" fill="#a7cf6a"/><ellipse cx="186" cy="232" rx="64" ry="46" fill="#83b550"/><ellipse cx="248" cy="240" rx="64" ry="46" fill="#a7cf6a"/><ellipse cx="310" cy="248" rx="64" ry="46" fill="#83b550"/><ellipse cx="372" cy="232" rx="64" ry="46" fill="#a7cf6a"/><ellipse cx="434" cy="240" rx="64" ry="46" fill="#83b550"/><ellipse cx="496" cy="248" rx="64" ry="46" fill="#a7cf6a"/><ellipse cx="558" cy="232" rx="64" ry="46" fill="#83b550"/><ellipse cx="620" cy="240" rx="64" ry="46" fill="#a7cf6a"/><ellipse cx="682" cy="248" rx="64" ry="46" fill="#83b550"/><ellipse cx="744" cy="232" rx="64" ry="46" fill="#a7cf6a"/><ellipse cx="806" cy="240" rx="64" ry="46" fill="#83b550"/><ellipse cx="868" cy="248" rx="64" ry="46" fill="#a7cf6a"/><ellipse cx="930" cy="232" rx="64" ry="46" fill="#83b550"/><ellipse cx="992" cy="240" rx="64" ry="46" fill="#a7cf6a"/><ellipse cx="1054" cy="248" rx="64" ry="46" fill="#83b550"/>
    <path d="M0 250Q520 220 1040 250V372Q520 340 0 372Z" fill="url(#zg53)"/>
    <path d="M10 256q34 -16 66 2q14 26 -10 36q-40 10 -60 -8q-10 -16 4 -30ZM88 290q34 -16 66 2q14 26 -10 36q-40 10 -60 -8q-10 -16 4 -30ZM166 256q34 -16 66 2q14 26 -10 36q-40 10 -60 -8q-10 -16 4 -30ZM244 290q34 -16 66 2q14 26 -10 36q-40 10 -60 -8q-10 -16 4 -30ZM322 256q34 -16 66 2q14 26 -10 36q-40 10 -60 -8q-10 -16 4 -30ZM400 290q34 -16 66 2q14 26 -10 36q-40 10 -60 -8q-10 -16 4 -30ZM478 256q34 -16 66 2q14 26 -10 36q-40 10 -60 -8q-10 -16 4 -30ZM556 290q34 -16 66 2q14 26 -10 36q-40 10 -60 -8q-10 -16 4 -30ZM634 256q34 -16 66 2q14 26 -10 36q-40 10 -60 -8q-10 -16 4 -30ZM712 290q34 -16 66 2q14 26 -10 36q-40 10 -60 -8q-10 -16 4 -30ZM790 256q34 -16 66 2q14 26 -10 36q-40 10 -60 -8q-10 -16 4 -30ZM868 290q34 -16 66 2q14 26 -10 36q-40 10 -60 -8q-10 -16 4 -30ZM946 256q34 -16 66 2q14 26 -10 36q-40 10 -60 -8q-10 -16 4 -30ZM1024 290q34 -16 66 2q14 26 -10 36q-40 10 -60 -8q-10 -16 4 -30Z" fill="#d8ccb4" stroke="#9c8c6e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M0 368Q520 336 1040 368V560H0Z" fill="url(#zg54)"/>
    <ellipse cx="330" cy="528" rx="90" ry="14" fill="#cfc5b2"/><ellipse cx="560" cy="528" rx="130" ry="12" fill="#cfc5b2"/><ellipse cx="830" cy="528" rx="90" ry="14" fill="#cfc5b2"/>
    <g transform="translate(320 252) scale(0.5)">
      <path d="M-100 160L-116 240L-90 330" fill="none" stroke="#fad2b8" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-23 66V122Q2 138 27 122V66Z" fill="#f0bd9b"/>
      <path d="M-40 330V500" fill="none" stroke="#4d8a94" stroke-width="50" stroke-linecap="round"/>
      <path d="M44 330V500" fill="none" stroke="#4d8a94" stroke-width="50" stroke-linecap="round"/>
      <ellipse cx="-34" cy="528" rx="38" ry="18" fill="#5d5a5c"/><ellipse cx="54" cy="528" rx="38" ry="18" fill="#5d5a5c"/>
      <path d="M-44 104Q-112 112 -122 170L-92 214L-84 330H88L96 214L126 170Q112 112 48 104Q0 138 -44 104Z" fill="#79bf52"/>
      <path d="M-100 160L-116 240" fill="none" stroke="#79bf52" stroke-width="44" stroke-linecap="round"/>
      <path d="M-46 100L-58 138L-12 134L2 150L18 134L62 138L50 102Q2 136 -46 100Z" fill="#3f8a3c"/>
      <path d="M2 150V196" fill="none" stroke="#3f8a3c" stroke-width="9" stroke-linecap="round"/>
      <path d="M104 160L140 236L190 300" fill="none" stroke="#fad2b8" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M104 160L140 236" fill="none" stroke="#79bf52" stroke-width="44" stroke-linecap="round"/>
      <path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"/>
      <ellipse cx="-70" cy="6" rx="15" ry="22" fill="#f6c9a8"/>
      <path d="M-74 -4Q-64 4 -68 16" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round"/>
      <path d="M-86 16Q-104 -112 4 -118Q104 -112 88 -8L70 -30L48 -20L26 -34L4 -20L-20 -34L-40 -22L-50 -2L-62 -14Q-78 -12 -74 24Z" fill="url(#zg4)"/>
      <path d="M-56 -78Q-10 -104 44 -88" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity="0.28"/>
      <path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#2b2629" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="12" cy="-4" rx="11" ry="13" fill="#2a2326"/><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"/>
      <ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2a2326"/><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"/>
      <path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"/>
      <path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"/>
    </g>
    <path d="M752 392Q690 380 566 424" fill="none" stroke="#8d98a4" stroke-width="5" stroke-linecap="round"/>
    <g transform="translate(828 252) scale(-0.5 0.5)">
      <path d="M104 160L122 240L104 320" fill="none" stroke="#fad2b8" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-23 66V122Q2 138 27 122V66Z" fill="#f0bd9b"/>
      <path d="M-40 330V500" fill="none" stroke="#6f7378" stroke-width="50" stroke-linecap="round"/>
      <path d="M44 330V500" fill="none" stroke="#6f7378" stroke-width="50" stroke-linecap="round"/>
      <ellipse cx="-34" cy="528" rx="38" ry="18" fill="#f0f0f2"/><ellipse cx="54" cy="528" rx="38" ry="18" fill="#f0f0f2"/>
      <path d="M-44 104Q-112 112 -122 170L-92 214L-84 330H88L96 214L126 170Q112 112 48 104Q0 138 -44 104Z" fill="#8d72b8"/>
      <path d="M104 160L122 240" fill="none" stroke="#8d72b8" stroke-width="44" stroke-linecap="round"/>
      <g transform="translate(4 214) scale(0.9)">
        <path d="M-30 -30L-24 -56L-8 -40H8L24 -56L30 -30Q34 10 0 16Q-34 10 -30 -30Z" fill="#5a3f86"/>
        <ellipse cx="-11" cy="-20" rx="4" ry="6" fill="#fff"/><ellipse cx="11" cy="-20" rx="4" ry="6" fill="#fff"/>
        <ellipse cx="0" cy="-4" rx="12" ry="8" fill="#e9dff6"/>
      </g>
      <path d="M-100 160L-130 230L-156 280" fill="none" stroke="#fad2b8" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-100 160L-130 230" fill="none" stroke="#8d72b8" stroke-width="44" stroke-linecap="round"/>
      <path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"/>
      <ellipse cx="-70" cy="6" rx="15" ry="22" fill="#f6c9a8"/>
      <path d="M-74 -4Q-64 4 -68 16" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round"/>
      <path d="M-90 10Q-118 -10 -100 -44Q-116 -84 -76 -96Q-60 -134 -20 -120Q10 -146 44 -122Q84 -126 88 -86Q108 -64 92 -34Q84 -20 72 -34Q60 -50 40 -40Q24 -56 4 -42Q-16 -54 -34 -36Q-52 -30 -54 -4Q-60 26 -76 26Z" fill="url(#zg55)"/>
      <path d="M-70 -70Q-50 -100 -24 -88M4 -104Q30 -112 40 -90M-84 -20Q-84 -40 -66 -44" fill="none" stroke="#b98458" stroke-width="6" stroke-linecap="round" opacity=".7"/>
      <path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#4a2f1e" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="12" cy="-4" rx="11" ry="13" fill="#4a3524"/><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"/>
      <ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#4a3524"/><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"/>
      <path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"/>
      <path d="M14 48Q34 60 52 46" fill="none" stroke="#a5342c" stroke-width="5" stroke-linecap="round"/>
    </g>
    <ellipse cx="752" cy="392" rx="20" ry="20" fill="#3e4a56"/><ellipse cx="752" cy="392" rx="9" ry="9" fill="#c8d2dc"/>
    <g transform="translate(566 452) scale(0.6)">
      <path d="M210 -30Q262 -50 270 -104" fill="none" stroke="#6b3d24" stroke-width="16" stroke-linecap="round"/>
      <path d="M-30 40V96Q-30 108 -50 108H-10V40Z" fill="#6b3d24"/>
      <path d="M6 40V96Q6 108 -14 108H26V40Z" fill="#4f2b18"/>
      <path d="M170 40V96Q170 108 150 108H190V40Z" fill="#6b3d24"/>
      <path d="M204 40V96Q204 108 184 108H224V40Z" fill="#4f2b18"/>
      <ellipse cx="-36" cy="106" rx="20" ry="9" fill="#b9794a"/><ellipse cx="164" cy="106" rx="20" ry="9" fill="#b9794a"/>
      <path d="M-60 -20Q-60 -60 -10 -58H170Q226 -56 226 0Q226 56 176 58H0Q-60 60 -60 -20Z" fill="url(#zg56)"/>
      <path d="M-44 30Q40 66 180 50" fill="none" stroke="#b9794a" stroke-width="10" stroke-linecap="round" opacity=".6"/>
      <path d="M-56 10Q-90 -60 -84 -110Q-60 -160 -14 -140Q14 -120 10 -60L0 10Z" fill="url(#zg56)"/>
      <ellipse cx="-52" cy="-130" rx="52" ry="46" fill="url(#zg56)"/>
      <path d="M-84 -146Q-140 -138 -146 -112Q-140 -94 -80 -100Z" fill="#7a4628"/>
      <ellipse cx="-142" cy="-120" rx="12" ry="10" fill="#1f1512"/>
      <ellipse cx="-72" cy="-142" rx="7.65" ry="9" fill="#2a2326"/><circle cx="-69.3" cy="-145.6" r="2.9" fill="#fff"/>
      <path d="M-136 -102Q-112 -92 -92 -100" fill="none" stroke="#2f1a10" stroke-width="5" stroke-linecap="round"/>
      <path d="M-36 -160Q-2 -160 4 -110Q6 -56 -20 -54Q-46 -60 -46 -110Q-50 -150 -36 -160Z" fill="#4f2b18"/>
      <path d="M-62 -36Q-20 -14 18 -44" fill="none" stroke="#5aa7c8" stroke-width="12" stroke-linecap="round"/>
    </g>
  </g>
  <g id="art-d1b"><use href="#art-d1"/><rect x="520" y="410" width="190" height="80" rx="20" fill="none" stroke="#ef8a24" stroke-width="9"/></g>
  <g id="art-d1l"><use href="#art-d1"/><rect x="526" y="474" width="180" height="56" rx="20" fill="none" stroke="#ef8a24" stroke-width="9"/></g>
  <g id="art-d1ok"><use href="#art-d1"/><ellipse cx="960" cy="190" rx="44" ry="44" fill="#1f9a4a"/><path d="M938 192L954 208L984 174" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g id="art-d2">
    <rect x="0" y="0" width="1040" height="560" fill="url(#zg57)"/>
    <ellipse cx="0" cy="250" rx="64" ry="46" fill="#8fbf5a"/><ellipse cx="62" cy="258" rx="64" ry="46" fill="#6fa544"/><ellipse cx="124" cy="266" rx="64" ry="46" fill="#8fbf5a"/><ellipse cx="186" cy="250" rx="64" ry="46" fill="#6fa544"/><ellipse cx="248" cy="258" rx="64" ry="46" fill="#8fbf5a"/><ellipse cx="310" cy="266" rx="64" ry="46" fill="#6fa544"/><ellipse cx="372" cy="250" rx="64" ry="46" fill="#8fbf5a"/><ellipse cx="434" cy="258" rx="64" ry="46" fill="#6fa544"/><ellipse cx="496" cy="266" rx="64" ry="46" fill="#8fbf5a"/><ellipse cx="558" cy="250" rx="64" ry="46" fill="#6fa544"/><ellipse cx="620" cy="258" rx="64" ry="46" fill="#8fbf5a"/><ellipse cx="682" cy="266" rx="64" ry="46" fill="#6fa544"/><ellipse cx="744" cy="250" rx="64" ry="46" fill="#8fbf5a"/><ellipse cx="806" cy="258" rx="64" ry="46" fill="#6fa544"/><ellipse cx="868" cy="266" rx="64" ry="46" fill="#8fbf5a"/><ellipse cx="930" cy="250" rx="64" ry="46" fill="#6fa544"/><ellipse cx="992" cy="258" rx="64" ry="46" fill="#8fbf5a"/><ellipse cx="1054" cy="266" rx="64" ry="46" fill="#6fa544"/>
    <ellipse cx="0" cy="300" rx="64" ry="46" fill="#a7cf6a"/><ellipse cx="62" cy="308" rx="64" ry="46" fill="#83b550"/><ellipse cx="124" cy="316" rx="64" ry="46" fill="#a7cf6a"/><ellipse cx="186" cy="300" rx="64" ry="46" fill="#83b550"/><ellipse cx="248" cy="308" rx="64" ry="46" fill="#a7cf6a"/><ellipse cx="310" cy="316" rx="64" ry="46" fill="#83b550"/><ellipse cx="372" cy="300" rx="64" ry="46" fill="#a7cf6a"/><ellipse cx="434" cy="308" rx="64" ry="46" fill="#83b550"/><ellipse cx="496" cy="316" rx="64" ry="46" fill="#a7cf6a"/><ellipse cx="558" cy="300" rx="64" ry="46" fill="#83b550"/><ellipse cx="620" cy="308" rx="64" ry="46" fill="#a7cf6a"/><ellipse cx="682" cy="316" rx="64" ry="46" fill="#83b550"/><ellipse cx="744" cy="300" rx="64" ry="46" fill="#a7cf6a"/><ellipse cx="806" cy="308" rx="64" ry="46" fill="#83b550"/><ellipse cx="868" cy="316" rx="64" ry="46" fill="#a7cf6a"/><ellipse cx="930" cy="300" rx="64" ry="46" fill="#83b550"/><ellipse cx="992" cy="308" rx="64" ry="46" fill="#a7cf6a"/><ellipse cx="1054" cy="316" rx="64" ry="46" fill="#83b550"/>
    <rect x="0" y="430" width="1040" height="130" fill="url(#zg58)"/>
    <g>
      <ellipse cx="800" cy="130" rx="150" ry="96" fill="#fff"/><ellipse cx="700" cy="170" rx="90" ry="70" fill="#fff"/>
      <ellipse cx="910" cy="180" rx="110" ry="84" fill="#fff"/><ellipse cx="800" cy="240" rx="170" ry="90" fill="#fff"/>
      <ellipse cx="690" cy="240" rx="70" ry="56" fill="#fff"/><ellipse cx="610" cy="120" rx="20" ry="14" fill="#fff"/><ellipse cx="576" cy="142" rx="12" ry="9" fill="#fff"/>
      <g transform="translate(840 190) scale(0.86)">
        <path d="M150 -30Q196 -60 176 -120Q166 -140 154 -126" fill="none" stroke="#4b3a2c" stroke-width="18" stroke-linecap="round"/>
        <path d="M-46 20V120H-68" fill="none" stroke="#c79a62" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M-14 20V120H-36" fill="none" stroke="#a87c4a" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M108 20V120H86" fill="none" stroke="#c79a62" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M138 20V120H116" fill="none" stroke="#a87c4a" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M-70 -30Q-40 -60 60 -52Q150 -54 156 -10Q150 36 100 38H-40Q-76 24 -70 -30Z" fill="url(#zg59)"/>
        <path d="M-60 -20L-120 -40L-104 -80L-30 -48Z" fill="url(#zg59)"/>
        <path d="M-44 -52H100V34H-30Q-52 0 -44 -52Z" fill="#33302f"/>
        <path d="M-40 -48L60 -52" fill="none" stroke="#d8c23c" stroke-width="6" stroke-linecap="round"/>
        <path d="M-86 -90L-90 -138L-56 -106ZM-120 -84L-136 -126L-96 -106Z" fill="#6b5236"/>
        <path d="M-76 -100Q-60 -60 -100 -44L-150 -14Q-170 -8 -172 -22L-140 -72Q-120 -110 -76 -100Z" fill="url(#zg59)"/>
        <path d="M-150 -14Q-172 -8 -172 -24L-150 -54Q-132 -40 -120 -34Z" fill="#4b3a2c"/>
        <ellipse cx="-118" cy="-76" rx="5.95" ry="7" fill="#2a2326"/><circle cx="-115.9" cy="-78.8" r="2.2" fill="#fff"/>
        <ellipse cx="-170" cy="-22" rx="8" ry="7" fill="#1d1716"/>
        <text x="-4" y="6" font-size="36" font-weight="700" fill="#fff">警犬</text>
      </g>
      <g transform="translate(676 250) scale(0.86)">
        <rect x="-56" y="-44" width="112" height="88" fill="url(#zg60)"/>
        <rect x="-10" y="-44" width="20" height="88" fill="#e2bd8a"/>
        <path d="M-56 -44H56" fill="none" stroke="#8a5f34" stroke-width="5" stroke-linecap="round"/>
      </g>
    </g>
    <g transform="translate(170 300) scale(0.86)">
      <path d="M-25 66V122Q2 138 29 122V66Z" fill="#f0bd9b"/>
      <path d="M-44 104Q-120 116 -134 200L-146 330H146L134 200Q120 116 48 104Q0 140 -44 104Z" fill="#8d72b8"/>
      <g transform="translate(4 214) scale(0.9)">
        <path d="M-30 -30L-24 -56L-8 -40H8L24 -56L30 -30Q34 10 0 16Q-34 10 -30 -30Z" fill="#5a3f86"/>
        <ellipse cx="-11" cy="-20" rx="4" ry="6" fill="#fff"/><ellipse cx="11" cy="-20" rx="4" ry="6" fill="#fff"/>
        <ellipse cx="0" cy="-4" rx="12" ry="8" fill="#e9dff6"/>
      </g>
      <path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"/>
      <ellipse cx="-70" cy="6" rx="15" ry="22" fill="#f6c9a8"/>
      <path d="M-74 -4Q-64 4 -68 16" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round"/>
      <path d="M-90 10Q-118 -10 -100 -44Q-116 -84 -76 -96Q-60 -134 -20 -120Q10 -146 44 -122Q84 -126 88 -86Q108 -64 92 -34Q84 -20 72 -34Q60 -50 40 -40Q24 -56 4 -42Q-16 -54 -34 -36Q-52 -30 -54 -4Q-60 26 -76 26Z" fill="url(#zg61)"/>
      <path d="M-70 -70Q-50 -100 -24 -88M4 -104Q30 -112 40 -90M-84 -20Q-84 -40 -66 -44" fill="none" stroke="#b98458" stroke-width="6" stroke-linecap="round" opacity=".7"/>
      <path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#4a2f1e" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="12" cy="-4" rx="11" ry="13" fill="#4a3524"/><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"/>
      <ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#4a3524"/><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"/>
      <path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"/>
      <path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"/>
    </g>
    <g transform="translate(470 290) scale(-0.92 0.92)">
      <path d="M-25 66V122Q2 138 29 122V66Z" fill="#f0bd9b"/>
      <path d="M-44 104Q-120 116 -134 200L-146 330H146L134 200Q120 116 48 104Q0 140 -44 104Z" fill="#79bf52"/>
      <path d="M-46 100L-58 138L-12 134L2 150L18 134L62 138L50 102Q2 136 -46 100Z" fill="#3f8a3c"/>
      <path d="M2 150V196" fill="none" stroke="#3f8a3c" stroke-width="9" stroke-linecap="round"/>
      <path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"/>
      <ellipse cx="-70" cy="6" rx="15" ry="22" fill="#f6c9a8"/>
      <path d="M-74 -4Q-64 4 -68 16" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round"/>
      <path d="M-86 16Q-104 -112 4 -118Q104 -112 88 -8L70 -30L48 -20L26 -34L4 -20L-20 -34L-40 -22L-50 -2L-62 -14Q-78 -12 -74 24Z" fill="url(#zg4)"/>
      <path d="M-56 -78Q-10 -104 44 -88" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity="0.28"/>
      <path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#2b2629" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="12" cy="-4" rx="11" ry="13" fill="#2a2326"/><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"/>
      <ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2a2326"/><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"/>
      <path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"/>
      <path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"/>
    </g>
    <path d="M206 560Q196 450 250 410Q300 400 330 450L350 560Z" fill="url(#zg62)"/>
    <ellipse cx="296" cy="384" rx="56" ry="50" fill="url(#zg62)"/>
    <path d="M330 362Q392 372 396 398Q388 416 326 414Z" fill="#8a5232"/>
    <ellipse cx="394" cy="392" rx="11" ry="9" fill="#1f1512"/>
    <ellipse cx="322" cy="376" rx="7.65" ry="9" fill="#2a2326"/><circle cx="324.7" cy="372.4" r="2.9" fill="#fff"/>
    <path d="M268 356Q232 370 236 430Q252 460 276 436Q290 400 268 356Z" fill="#3f2113"/>
    <path d="M262 448Q300 470 338 446" fill="none" stroke="#8fc3d8" stroke-width="12" stroke-linecap="round"/>
    <path d="M80 480Q140 550 300 520" fill="none" stroke="#fad2b8" stroke-width="36" stroke-linecap="round"/>
    <path d="M560 480Q520 540 400 470" fill="none" stroke="#fad2b8" stroke-width="34" stroke-linecap="round"/>
  </g>
  <g id="art-pf">
    <rect x="0" y="0" width="300" height="380" fill="#e9e8e2"/>
    <ellipse cx="146" cy="322" rx="130" ry="12" fill="#cfcdc4"/>
    <g transform="translate(142 192) scale(0.9)">
      <path d="M-110 20Q-170 60 -160 140Q-150 156 -138 142Q-140 90 -96 60Z" fill="#26262a"/>
      <path d="M-84 70V132Q-62 140 -54 126V70Z" fill="#f3f1ec" stroke="#c9c5bc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-52 70V132Q-30 140 -22 126V70Z" fill="#f3f1ec" stroke="#c9c5bc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M44 70V132Q66 140 74 126V70Z" fill="#f3f1ec" stroke="#c9c5bc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M72 70V132Q94 140 102 126V70Z" fill="#f3f1ec" stroke="#c9c5bc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="0" cy="20" rx="128" ry="88" fill="url(#A-zg46)" stroke="#c9c5bc" stroke-width="4"/>
      <path d="M-124 0Q-110 -66 -40 -64Q-60 -20 -120 30Z" fill="#26262a"/>
      <path d="M58 -108L52 -160L86 -134ZM120 -134L152 -160L148 -104Z" fill="#26262a"/>
      <ellipse cx="102" cy="-84" rx="54" ry="48" fill="#f8f6f1" stroke="#c9c5bc" stroke-width="4"/>
      <path d="M52 -96Q58 -134 96 -132L100 -90Q70 -96 52 -96ZM106 -132Q146 -132 152 -94Q130 -98 110 -90Z" fill="#26262a"/>
      <ellipse cx="84" cy="-86" rx="7.65" ry="9" fill="#2a2326"/><circle cx="86.7" cy="-89.6" r="2.9" fill="#fff"/>
      <ellipse cx="122" cy="-86" rx="7.65" ry="9" fill="#2a2326"/><circle cx="124.7" cy="-89.6" r="2.9" fill="#fff"/>
      <ellipse cx="103" cy="-70" rx="6" ry="5" fill="#d98a8a"/>
      <path d="M103 -64Q96 -54 86 -58M103 -64Q110 -54 120 -58" fill="none" stroke="#6b5a50" stroke-width="4" stroke-linecap="round"/>
      <path d="M70 -36Q100 -24 134 -38" fill="none" stroke="#c84a3a" stroke-width="9" stroke-linecap="round"/>
    </g>
  </g>
  <g id="art-pt">
    <rect x="0" y="0" width="300" height="380" fill="#e9e8e2"/>
    <ellipse cx="150" cy="322" rx="120" ry="10" fill="#cfcdc4"/>
    <g transform="translate(160 212) scale(0.8)">
      <path d="M118 -10Q160 -40 158 -88" fill="none" stroke="#c98648" stroke-width="9" stroke-linecap="round"/>
      <path d="M-60 20L-34 74L-80 120" fill="none" stroke="#a9682f" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M96 16L62 70L96 124" fill="none" stroke="#a9682f" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-96 -30Q-60 -56 0 -40Q60 -30 118 -34Q134 -10 112 20Q80 26 60 0Q20 6 -30 40Q-76 40 -96 -30Z" fill="url(#A-zg47)"/>
      <path d="M-70 24L-100 70L-136 92" fill="none" stroke="#d0904f" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M110 6L134 66L156 118" fill="none" stroke="#d0904f" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-84 -18L-114 -72" fill="none" stroke="#d0904f" stroke-width="28" stroke-linecap="round"/>
      <path d="M-100 -96Q-130 -104 -150 -80L-186 -66Q-190 -54 -176 -52L-128 -56Q-100 -60 -100 -96Z" fill="url(#A-zg47)"/>
      <path d="M-112 -98Q-86 -100 -84 -62Q-98 -56 -108 -74Z" fill="#9a5a26"/>
      <ellipse cx="-140" cy="-78" rx="5.1" ry="6" fill="#2a2326"/><circle cx="-138.2" cy="-80.4" r="1.9" fill="#fff"/>
      <ellipse cx="-184" cy="-61" rx="6" ry="5" fill="#2a1a12"/>
    </g>
  </g>
  <g id="art-pu">
    <rect x="0" y="0" width="300" height="380" fill="#dfe6e2"/>
    <rect x="0" y="262" width="300" height="30" fill="url(#A-zg48)"/>
    <rect x="0" y="292" width="300" height="88" fill="#c9cfca"/>
    <g transform="translate(160 204) scale(0.86)">
      <path d="M100 40L164 56L104 62Z" fill="#6f7a3a"/>
      <path d="M-70 34Q-76 84 -100 88H-44Q-36 60 -40 34Z" fill="#6f7a3a"/>
      <path d="M56 34Q50 84 26 88H82Q90 60 86 34Z" fill="#6f7a3a"/>
      <path d="M-90 30Q-120 -10 -124 -70L-96 -78Q-84 -20 -50 10Z" fill="#6f7a3a"/>
      <ellipse cx="-120" cy="-86" rx="38" ry="28" fill="#7d8a44"/>
      <ellipse cx="-134" cy="-92" rx="5.95" ry="7" fill="#2a2326"/><circle cx="-131.9" cy="-94.8" r="2.2" fill="#fff"/>
      <path d="M-154 -78Q-136 -70 -120 -76" fill="none" stroke="#3f4a1e" stroke-width="4" stroke-linecap="round"/>
      <path d="M-96 40Q-90 -70 10 -76Q110 -70 122 40Q20 62 -96 40Z" fill="url(#A-zg49)"/>
      <path d="M-60 34Q-50 -30 -20 -70M10 -76V44M44 -70Q80 -30 86 38M-82 -4Q10 -36 108 -2" fill="none" stroke="#e0b070" stroke-width="5" stroke-linecap="round"/>
      <path d="M-98 40Q10 66 124 40" fill="none" stroke="#d0a060" stroke-width="12" stroke-linecap="round"/>
    </g>
  </g>
  <g id="art-girlH">
    <rect x="0" y="0" width="1040" height="560" fill="url(#A-zg33)"/>
    <ellipse cx="520" cy="300" rx="300" ry="260" fill="#fbe0ea"/>
    <path transform="translate(800 130) scale(1.4)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"/>
    <path transform="translate(230 170) scale(0.9)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#e8476a"/>
    <g transform="translate(470 230) scale(1.05)">
      <path d="M-21 70V126Q4 142 29 126V70Z" fill="#f0bd9b"/>
      <path d="M-46 106Q-124 116 -140 200L-150 330H150L140 200Q124 116 48 106Q0 140 -46 106Z" fill="url(#A-zg34)"/>
      <path d="M-46 100L-30 142L2 122L32 142L52 100Q2 134 -46 100Z" fill="#fff"/>
      <path d="M-92 -20Q-96 -118 4 -120Q92 -116 94 -30Q96 20 104 56Q108 98 72 104Q44 104 46 78L-30 84Q-40 118 -84 106Q-124 92 -108 48Q-92 20 -92 -20Z" fill="url(#zg1)"/>
      <path d="M-72 -44Q-76 34 -40 70Q0 106 38 86Q74 58 78 -10L72 -70L40 -104L-46 -100L-70 -60Z" fill="#fbd8bb"/>
      <path d="M-86 -4Q-92 -108 4 -112Q88 -108 88 -10L72 -24L54 -14L36 -26L16 -14L-4 -26L-24 -14L-42 -22Q-60 0 -56 44Q-82 34 -86 -4Z" fill="url(#zg1)"/>
      <path d="M-60 -50Q-30 -92 20 -92M-80 40Q-90 70 -70 88M80 10Q90 50 78 82" fill="none" stroke="#d3764c" stroke-width="6" stroke-linecap="round" opacity=".75"/>
      <path d="M-8 -32Q8 -44 26 -34M46 -34Q58 -42 70 -34" fill="none" stroke="#8c3f22" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="12" cy="-4" rx="11" ry="13" fill="#2f5b45"/><circle cx="15.9" cy="-9.2" r="4.2" fill="#fff"/>
      <ellipse cx="57" cy="-5" rx="10.2" ry="12" fill="#2f5b45"/><circle cx="60.6" cy="-9.8" r="3.8" fill="#fff"/>
      <path d="M44 12Q52 24 42 28" fill="none" stroke="#dc9f7c" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="-18" cy="34" rx="17" ry="11" fill="#f5a98c" opacity=".5"/>
      <path d="M12 44Q34 52 54 42Q48 68 32 66Q18 62 12 44Z" fill="#b63a35"/>
    </g>
    <g transform="translate(600 470) scale(-0.86 0.86)">
      <ellipse cx="-112" cy="66" rx="26" ry="24" fill="#fff" stroke="#cfcbd8" stroke-width="4"/>
      <path d="M-100 80Q-120 -20 -20 -30Q60 -40 80 30L84 100Q-20 124 -90 104Z" fill="url(#A-zg35)" stroke="#cfcbd8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="60" cy="96" rx="34" ry="14" fill="#fff" stroke="#cfcbd8" stroke-width="4"/>
      <ellipse cx="-46" cy="98" rx="40" ry="16" fill="#fff" stroke="#cfcbd8" stroke-width="4"/>
      <path d="M40 -96Q-6 -200 6 -230Q36 -230 66 -110ZM66 -108Q50 -220 76 -240Q104 -230 92 -108Z" fill="url(#A-zg35)" stroke="#cfcbd8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M44 -120Q18 -186 20 -208Q38 -190 56 -120ZM74 -122Q66 -200 78 -220Q90 -200 86 -122Z" fill="#f3b9c4"/>
      <ellipse cx="72" cy="-60" rx="56" ry="50" fill="url(#A-zg35)" stroke="#cfcbd8" stroke-width="4"/>
      <ellipse cx="88" cy="-68" rx="7.65" ry="9" fill="#8a2f3a"/><circle cx="90.7" cy="-71.6" r="2.9" fill="#fff"/>
      <ellipse cx="126" cy="-52" rx="7" ry="6" fill="#e88f9c"/>
      <path d="M124 -44Q116 -34 104 -38" fill="none" stroke="#b58a94" stroke-width="4" stroke-linecap="round"/>
    </g>
    <path d="M352 480Q440 556 600 540" fill="none" stroke="#fad2b8" stroke-width="38" stroke-linecap="round"/>
  </g>
  <g id="art-pr">
    <rect x="0" y="0" width="300" height="380" fill="url(#A-zg44)"/>
    <g transform="translate(140 250)">
      <ellipse cx="-112" cy="66" rx="26" ry="24" fill="#fff" stroke="#cfcbd8" stroke-width="4"/>
      <path d="M-100 80Q-120 -20 -20 -30Q60 -40 80 30L84 100Q-20 124 -90 104Z" fill="url(#A-zg45)" stroke="#cfcbd8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="60" cy="96" rx="34" ry="14" fill="#fff" stroke="#cfcbd8" stroke-width="4"/>
      <ellipse cx="-46" cy="98" rx="40" ry="16" fill="#fff" stroke="#cfcbd8" stroke-width="4"/>
      <path d="M40 -96Q-6 -200 6 -230Q36 -230 66 -110ZM66 -108Q50 -220 76 -240Q104 -230 92 -108Z" fill="url(#A-zg45)" stroke="#cfcbd8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M44 -120Q18 -186 20 -208Q38 -190 56 -120ZM74 -122Q66 -200 78 -220Q90 -200 86 -122Z" fill="#f3b9c4"/>
      <ellipse cx="72" cy="-60" rx="56" ry="50" fill="url(#A-zg45)" stroke="#cfcbd8" stroke-width="4"/>
      <ellipse cx="88" cy="-68" rx="7.65" ry="9" fill="#8a2f3a"/><circle cx="90.7" cy="-71.6" r="2.9" fill="#fff"/>
      <ellipse cx="126" cy="-52" rx="7" ry="6" fill="#e88f9c"/>
      <path d="M124 -44Q116 -34 104 -38" fill="none" stroke="#b58a94" stroke-width="4" stroke-linecap="round"/>
    </g>
    <path d="M6 384Q10 340 -8 322M19 384Q23 340 19 322M32 384Q36 340 46 322M45 384Q49 340 31 322M58 384Q62 340 58 322M71 384Q75 340 85 322M84 384Q88 340 70 322M97 384Q101 340 97 322M110 384Q114 340 124 322M123 384Q127 340 109 322M136 384Q140 340 136 322M149 384Q153 340 163 322M162 384Q166 340 148 322M175 384Q179 340 175 322M188 384Q192 340 202 322M201 384Q205 340 187 322M214 384Q218 340 214 322M227 384Q231 340 241 322M240 384Q244 340 226 322M253 384Q257 340 253 322M266 384Q270 340 280 322M279 384Q283 340 265 322M292 384Q296 340 292 322" fill="none" stroke="#3f8a3a" stroke-width="6" stroke-linecap="round"/>
  </g>`;
  document.body.prepend(svg);
}

function wordPicSVG(w) {
  return `<svg class="pic-svg" viewBox="0 0 520 290" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><filter id="wblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="16"/></filter></defs>${w.vb === '0 0 300 380' ? WPIC[w.w].replace('0 0 300 380', '299 0 .8 380').replace('xMidYMid meet', 'none') : '<g filter="url(#wblur)">' + WPIC[w.w].replace('xMidYMid meet', 'xMidYMid slice') + '</g>'}${WPIC[w.w]}</svg>`;
}

function scenePicSVG(artId, ring) {
  return `<svg class="scene-svg" viewBox="0 0 1040 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="#${artId}"/></svg>`;
}
