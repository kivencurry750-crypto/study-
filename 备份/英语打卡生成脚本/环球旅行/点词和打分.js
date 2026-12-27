// 点词的中文音标、英文打分，取自 yangban.html 和 shikan.html
const GLOSS = { 'what\'s': ['是什么', 'wɒts'], what: ['什么', 'wɒt'], your: ['你的；你们的', 'jɔː'], my: ['我的', 'maɪ'], name: ['名字', 'neɪm'], 'name\'s': ['名字是', 'neɪmz'], where: ['哪里', 'weə'], are: ['是', 'ɑː'], you: ['你；你们', 'juː'], from: ['来自，从……来', 'frɒm'], 'i\'m': ['我是', 'aɪm'], i: ['我', 'aɪ'], new: ['新的；新来的', 'njuː'], here: ['这里', 'hɪə'], the: ['这个，那个（说 UK 时前面要带上它）', 'ðə'], uk: ['英国', 'ˌjuː ˈkeɪ'], me: ['我', 'miː'], too: ['也', 'tuː'], about: ['关于。What about you? 是“你呢？”', 'əˈbaʊt'], shandong: ['山东', ''], china: ['中国', 'ˈtʃaɪnə'], amy: ['埃米，女孩的名字', 'ˈeɪmi'], green: ['格林，埃米的姓', 'ɡriːn'], how: ['多么；怎样', 'haʊ'], old: ['年纪……的；老的', 'əʊld'], nine: ['九；九岁', 'naɪn'], hi: ['嗨，你好', 'haɪ'], hello: ['你好', 'həˈləʊ'], zhang: ['张，张鹏的姓', ''], peng: ['鹏，张鹏的名', ''], is: ['是', 'ɪz'], a: ['一个', 'ə'], nice: ['好的，令人高兴的', 'naɪs'], to: ['向，到', 'tuː'], meet: ['遇见，认识', 'miːt'], friend: ['朋友', 'frend'], friends: ['朋友们', 'frendz'], and: ['和', 'ænd'], we: ['我们', 'wiː'], have: ['有', 'hæv'], two: ['二；两个', 'tuː'], like: ['喜欢', 'laɪk'], play: ['玩', 'pleɪ'], boy: ['男孩', 'bɔɪ'], girl: ['女孩', 'ɡɜːl'], students: ['学生们', 'ˈstjuːdnts'], usa: ['美国', 'ˌjuː es ˈeɪ'], can: ['能，会', 'kæn'], 'let\'s': ['让我们，我们……吧', 'lets'], she: ['她', 'ʃiː'], he: ['他', 'hiː'], cat: ['猫', 'kæt'], hat: ['帽子', 'hæt'], dad: ['爸爸', 'dæd'], date: ['日期', 'deɪt'], hate: ['讨厌', 'heɪt'], let: ['让', 'let'], help: ['帮忙', 'help'], thank: ['谢谢', 'θæŋk'], 'you\'re': ['你是', 'jɔː'], welcome: ['欢迎；You\'re welcome 是不客气', 'ˈwelkəm'], 'who\'s': ['是谁', 'huːz'], that: ['那个', 'ðæt'], 'that\'s': ['那是', 'ðæts'], our: ['我们的', 'ˈaʊə'], lin: ['林，林先生的姓', ''], see: ['看见', 'siː'], go: ['去', 'ɡəʊ'], out: ['出去，在外面', 'aʊt'], mike: ['迈克，男孩的名字', 'maɪk'], miss: ['小姐；女老师', 'mɪs'], white: ['怀特，老师的姓', 'waɪt'], mum: ['妈妈', 'mʌm'], school: ['学校', 'skuːl'], look: ['看', 'lʊk'], 'this': ['这个', 'ðɪs'], book: ['书', 'bʊk'], so: ['这么；太', 'səʊ'], cool: ['酷的', 'kuːl'], wow: ['哇', 'waʊ'], russia: ['俄罗斯', 'ˈrʌʃə'], 'we\'re': ['我们是', 'wɪə'], zip: ['齐普，松鼠的名字', 'zɪp'], zoom: ['祖姆，小熊的名字', 'zuːm'], ra: ['拉，骆驼的名字', 'rɑː'], bear: ['熊', 'beə'], beaver: ['河狸', 'ˈbiːvə'], pandas: ['大熊猫', 'ˈpændəz'], back: ['回来', 'bæk'], 'in': ['在……里', 'ɪn'], east: ['东', 'iːst'], or: ['或者', 'ɔː'], west: ['西', 'west'], home: ['家', 'həʊm'], best: ['最好的', 'best'], trip: ['旅行', 'trɪp'], fun: ['乐趣', 'fʌn'] };
Object.entries({ canada: ['加拿大', 'ˈkænədə'], today: ['今天', 'təˈdeɪ'], teacher: ['老师', 'ˈtiːtʃə'], student: ['学生', 'ˈstjuːdnt'], jake: ['杰克，公鸡的名字', 'dʒeɪk'], dave: ['戴夫，狐狸的名字', 'deɪv'], cake: ['蛋糕', 'keɪk'], make: ['做；制作', 'meɪk'], game: ['游戏', 'ɡeɪm'], say: ['说', 'seɪ'], be: ['是；成为', 'biː'], give: ['给', 'ɡɪv'], it: ['它', 'ɪt'], try: ['尝试', 'traɪ'], wave: ['挥动', 'weɪv'], hand: ['手', 'hænd'], "don't": ['不要', 'dəʊnt'], shy: ['害羞的', 'ʃaɪ'] }).forEach(([k, v]) => { GLOSS[k] ||= v; });
Object.entries({red:['红色的','red'],bag:['包','bæɡ'],yes:['是的','jes'],school:['学校','skuːl']}).forEach(([k,v])=>{GLOSS[k]=v;});
const expand = s => ` ${String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z' ]/g, ' ')} `.replace(/\blet's\b/g, 'let us').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'s\b/g, ' is').replace(/'/g, '').split(/\s+/).filter(Boolean);
const NUMW = { 0: 'zero', 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten' };
const SOUND = { to: 'two', too: 'two', for: 'four', hi: 'high', wear: 'where', ware: 'where', here: 'hear', knew: 'new', no: 'know', meat: 'meet', c: 'see', sea: 'see', i: 'eye', our: 'are', hour: 'are', r: 'are', u: 'you', mister: 'mr', buy: 'by', bye: 'by', whose: 'who', mail: 'male', dye: 'die', ate: 'eight', won: 'one', sun: 'son', their: 'there', neighbor: 'neighbour', neighbors: 'neighbour', cheque: 'check', b: 'be', bee: 'be', hay: 'hey' };
// 人名和中国地名，识别器常常听错，不算进星星里
const NAMES_EN = new Set('zhang peng linlin lin jake dave zip zoom ra sawat di kha shandong henan amy malee'.split(' '));
const cleanEn = s => String(s).replace(/\b(?:u|you)\.?\s?k\b\.?/gi, 'uk').replace(/\blets\b/gi, "let's").replace(/\bu\.?\s?s\.?\s?a\b\.?/gi, 'usa').replace(/\d+/g, n => ` ${NUMW[n] || ''} `);
const toks = s => expand(cleanEn(s));
function near(a, b) {
  if (a === b) return 1; if ((SOUND[a] || a) === (SOUND[b] || b)) return 1;
  const k = x => x.replace(/ph/g, 'f').replace(/ck/g, 'k').replace(/^kn/, 'n').replace(/^wh/, 'w').replace(/([a-z])\1/g, '$1').replace(/(?<=.)e$/, ''); a = k(a); b = k(b);
  if (!a || !b) return 0; if (a === b) return 1;
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; }
  const s = 1 - p[b.length] / Math.max(a.length, b.length); return s >= .75 ? .8 : s >= .5 ? .4 : 0;
}
function scoreOne(target, heard) {
  const ws = target.split(/\s+/), need = [], own = []; ws.forEach((w, i) => toks(w).forEach(t => { need.push(t); own.push(i); }));
  let got = toks(heard); if (need.length === 1 && got.length > 1) got = [...got, got.join('')];
  if (need.includes('usa')) got = got.map(x => x === 'us' || x === 'america' ? 'usa' : x);
  const n = need.length, m = got.length, T = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) T[i][j] = Math.max(T[i - 1][j], T[i][j - 1], T[i - 1][j - 1] + near(need[i - 1], got[j - 1]));
  const hit = new Array(n).fill(0); for (let i = n, j = m; i && j;) { const s = near(need[i - 1], got[j - 1]); if (s && Math.abs(T[i][j] - T[i - 1][j - 1] - s) < 1e-9) { hit[--i] = s; j--; } else if (T[i][j] === T[i - 1][j]) i--; else j--; }
  const all = need.every(t => NAMES_EN.has(t)); let sum = 0, tot = 0;
  need.forEach((t, i) => { if (!all && NAMES_EN.has(t)) return; tot++; sum += hit[i]; });
  const words = ws.map((_, w) => { const h = hit.filter((_, i) => own[i] === w), nm = !all && need.some((t, i) => own[i] === w && NAMES_EN.has(t)); const v = h.length ? h.reduce((a, b) => a + b, 0) / h.length : 1; return v >= .7 ? 2 : nm ? 0 : v >= .35 ? 1 : -1; });
  const p = m && tot ? sum / tot : 0;
  return { p, words, star: p >= .85 ? 3 : p >= .6 ? 2 : p >= .25 ? 1 : 0 };
}
const scoreEn = (target, alts) => [].concat(alts).map(h => scoreOne(target, h)).reduce((a, b) => b.p > a.p ? b : a);

