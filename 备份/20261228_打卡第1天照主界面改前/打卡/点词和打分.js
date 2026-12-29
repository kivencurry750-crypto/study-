// 点词的中文音标、英文跟读匹配（改自 备份/英语打卡生成脚本/环球旅行/点词和打分.js 与 做页面/单词打卡.js）
// 星星表示听出了多少个词，不叫“发音打分”
const GLOSS = {
  // Part A 11 词
  has: ['（have 的第三人称单数形式）具有', 'hæz', '录音_连读定稿/剪开/has.wav'],
  long: ['（长度或距离）长的', 'lɒŋ', '录音_连读定稿/剪开/long.wav'],
  body: ['身体', 'ˈbɒdi', '录音_连读定稿/剪开/body.wav'],
  short: ['短的；个子矮的', 'ʃɔːt', '录音_连读定稿/剪开/short.wav'],
  leg: ['腿', 'leɡ', '录音_连读定稿/剪开/leg.wav'],
  legs: ['腿（leg 的复数）', 'leɡz', '录音_连读定稿/剪开/leg.wav'],
  right: ['准确，确切，恰当', 'raɪt', '录音_连读定稿/剪开/right.wav'],
  fat: ['肥的；肥胖的', 'fæt', '录音_连读定稿/剪开/fat.wav'],
  thin: ['瘦的', 'θɪn', '录音_连读定稿/剪开/thin.wav'],
  slow: ['缓慢的；慢的', 'sləʊ', '录音_连读定稿/剪开/slow.wav'],
  love: ['喜爱；爱', 'lʌv', '录音_连读定稿/剪开/love.wav'],
  tail: ['尾；尾巴', 'teɪl', '录音_连读定稿/剪开/tail.wav'],
  // Let's talk & 歌谣 & 说一说
  your: ['你的；你们的', 'jɔː(r)'],
  dog: ['狗', 'dɒɡ'],
  dogs: ['狗（复数）', 'dɒɡz'],
  is: ['是', 'ɪz'],
  cute: ['可爱的', 'kjuːt'],
  it: ['它', 'ɪt'],
  a: ['一个；一条', 'ə'],
  and: ['和', 'ænd'],
  yes: ['是的；对', 'jes'],
  "that's": ['那是（that is）', 'ðæts'],
  that: ['那个', 'ðæt'],
  do: ['（用来提问或回答）', 'duː'],
  you: ['你；你们', 'juː'],
  like: ['喜欢', 'laɪk'],
  i: ['我', 'aɪ'],
  are: ['是', 'ɑː(r)'],
  friendly: ['友好的', 'ˈfrendli'],
  they: ['它们', 'ðeɪ'],
  can: ['能；可以', 'kæn'],
  help: ['帮助', 'help'],
  us: ['我们', 'ʌs'],
  too: ['也', 'tuː'],
  happy: ['快乐的；高兴的', 'ˈhæpi'],
  jump: ['跳', 'dʒʌmp'],
  dance: ['跳舞', 'dɑːns'],
  smile: ['微笑', 'smaɪl'],
  sing: ['唱歌', 'sɪŋ'],
  makes: ['使；让', 'meɪks'],
  everything: ['一切；所有事物', 'ˈevriθɪŋ'],
  no: ['不', 'nəʊ'],
  "don't": ['不（do not）', 'dəʊnt']
};

const expand = s => ` ${String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z' ]/g, ' ')} `
  .replace(/\blet's\b/g, 'let us')
  .replace(/\bdon't\b/g, 'do not')
  .replace(/'m\b/g, ' am')
  .replace(/'re\b/g, ' are')
  .replace(/'s\b/g, ' is')
  .replace(/'/g, '')
  .split(/\s+/).filter(Boolean);

const NUMW = { 0: 'zero', 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten' };
const SOUND = {
  to: 'two', too: 'two', for: 'four', hi: 'high', wear: 'where', ware: 'where',
  here: 'hear', knew: 'new', no: 'know', meat: 'meet', c: 'see', sea: 'see',
  i: 'eye', our: 'are', hour: 'are', r: 'are', u: 'you', buy: 'by', bye: 'by',
  tail: 'tale', right: 'write', rite: 'write', won: 'one', sun: 'son',
  their: 'there', b: 'be', bee: 'be', hay: 'hey', youre: 'your'
};

// 短词同音 / 浏览器常见近音（取自 做页面/单词打卡.js）
const SAME_WORD = {
  tail: /^(tale|tail)$/,
  right: /^(write|rite|right)$/
};
const NEAR_WORD = Object.fromEntries(Object.entries({
  leg: 'lag lake like led let lead legs lay egg lec lego lac log leak',
  has: 'have his as hash hers haz ha',
  long: 'lung lone along loan lawn wrong lang',
  body: 'buddy bodies party bob bodi bonnie',
  short: 'shot shorts shirt sure shut chart shore shorter',
  right: 'light ride rights bright',
  fat: 'fed fact fast that vat hat fad fats bat',
  thin: 'tn th thn fin finn sin think thing tin then seen',
  slow: 'slowly snow slo flow low sloe',
  love: 'loves luv laugh live lav lough',
  tail: 'tell tails till tales hail'
}).map(([k, v]) => [k, new Set(v.split(' '))]));

const cleanEn = s => String(s)
  .replace(/\b(?:u|you)\.?\s?k\b\.?/gi, 'uk')
  .replace(/\blets\b/gi, "let's")
  .replace(/\bdont\b/gi, "don't")
  .replace(/\bthats\b/gi, "that's")
  .replace(/\d+/g, n => ` ${NUMW[n] || ''} `);

const toks = s => expand(cleanEn(s));

function nearTok(a, b) {
  if (a === b) return 1;
  if ((SOUND[a] || a) === (SOUND[b] || b)) return 1;
  const k = x => x.replace(/ph/g, 'f').replace(/ck/g, 'k').replace(/^kn/, 'n').replace(/^wh/, 'w').replace(/([a-z])\1/g, '$1').replace(/(?<=.)e$/, '');
  a = k(a); b = k(b);
  if (!a || !b) return 0;
  if (a === b) return 1;
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const q = [i];
    for (let j = 1; j <= b.length; j++) {
      q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    p = q;
  }
  const s = 1 - p[b.length] / Math.max(a.length, b.length);
  return s >= 0.75 ? 0.8 : s >= 0.5 ? 0.4 : 0;
}

function scoreOne(target, heard) {
  const ws = target.trim().split(/\s+/);
  const need = [], own = [];
  ws.forEach((w, i) => toks(w).forEach(t => { need.push(t); own.push(i); }));
  let got = toks(heard);
  if (need.length === 1 && got.length > 1) got = [...got, got.join('')];
  const n = need.length, m = got.length;
  const T = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      T[i][j] = Math.max(T[i - 1][j], T[i][j - 1], T[i - 1][j - 1] + nearTok(need[i - 1], got[j - 1]));
    }
  }
  const hit = new Array(n).fill(0);
  for (let i = n, j = m; i && j;) {
    const s = nearTok(need[i - 1], got[j - 1]);
    if (s && Math.abs(T[i][j] - T[i - 1][j - 1] - s) < 1e-9) {
      hit[--i] = s; j--;
    } else if (T[i][j] === T[i - 1][j]) {
      i--;
    } else {
      j--;
    }
  }
  let sum = 0;
  for (let i = 0; i < n; i++) sum += hit[i];
  const words = ws.map((_, w) => {
    const h = hit.filter((_, i) => own[i] === w);
    const v = h.length ? h.reduce((a, b) => a + b, 0) / h.length : 1;
    return v >= 0.7 ? 2 : v >= 0.35 ? 1 : -1;
  });
  const heardCount = words.filter(v => v >= 1).length;
  const p = m && n ? sum / n : 0;
  return {
    p,
    words,
    heardCount,
    totalCount: ws.length,
    star: p >= 0.85 ? 3 : p >= 0.55 ? 2 : p >= 0.2 ? 1 : 0
  };
}

function scoreEn(target, alts) {
  const list = [].concat(alts || []).filter(Boolean);
  if (!list.length) {
    const n = target.trim().split(/\s+/).length;
    return { p: 0, words: new Array(n).fill(-1), heardCount: 0, totalCount: n, star: 0 };
  }
  return list.map(h => scoreOne(target, h)).reduce((a, b) => b.p > a.p ? b : a);
}

// 单词匹配：照顾短词浏览器听写容易听偏的情况（取自 做页面/单词打卡.js）
function scoreSingleWord(word, alts, allWords) {
  const list = [].concat(alts || []).filter(Boolean);
  if (!list.length) return { p: 0, words: [-1], heardCount: 0, totalCount: 1, star: 0 };
  let best = scoreEn(word, list);
  const others = new Set((allWords || []).filter(x => x !== word));
  for (const a of list) {
    const T = String(a).trim().toLowerCase().replace(/[^a-z ]/g, '').split(/\s+/).filter(Boolean);
    if (SAME_WORD[word] && T.some(x => SAME_WORD[word].test(x))) {
      return { p: 1, words: [2], heardCount: 1, totalCount: 1, star: 3 };
    }
    if (T.some(x => NEAR_WORD[word]?.has(x) && !others.has(x)) && best.star < 2) {
      best = { p: 0.75, words: [2], heardCount: 1, totalCount: 1, star: 2 };
    }
  }
  // 浏览器听到了英文内容但短词听偏：至少给 1 颗星作鼓励，不卡住孩子
  if (best.star === 0 && list.some(a => /[a-z]/i.test(String(a)))) {
    best = { p: 0.35, words: [1], heardCount: 1, totalCount: 1, star: 1 };
  }
  return best;
}
