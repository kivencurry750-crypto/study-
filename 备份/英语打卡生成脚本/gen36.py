import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
S=HERE+''
R=[]
def r(a,b): R.append((a,b))
art=open(S+'art.js',encoding='utf8').read(); css=open(S+'scn.css',encoding='utf8').read()
r("function openPlain(title, n, onClose, { go } = {}) {",art+"function openPlain(title, n, onClose, { go } = {}) {")
r("  document.body.append(el); document.body.classList.add('walking');\n  const paper = $('.wpap', el), back = document.activeElement","  const mor = document.createElement('button'); mor.type = 'button'; mor.className = 'mor'; mor.setAttribute('aria-label', '设置'); mor.setAttribute('aria-expanded', 'false'); mor.innerHTML = '<svg viewBox=\"0 0 24 24\"><circle cx=\"5\" cy=\"12\" r=\"2.4\"/><circle cx=\"12\" cy=\"12\" r=\"2.4\"/><circle cx=\"19\" cy=\"12\" r=\"2.4\"/></svg>'; mor.onclick = () => { sfx('tap'); mor.setAttribute('aria-expanded', el.classList.toggle('mo')); }; $('header', el).append(mor);\n  document.body.append(el); document.body.classList.add('walking');\n  const paper = $('.wpap', el), back = document.activeElement")
r("tk = { m, i }; w.hidden = false; el.classList.add('trk', 'whl'); w.style.setProperty('--d', 360 / m + 'deg'); w.innerHTML = WHEEL(m); }","tk = { m, i }; w.hidden = false; el.classList.add('trk', 'scn', 'dusk', 'whl'); w.innerHTML = SCN.wheel(m); }")
r("  const api = {\n    el, paper, n, plain: true,","""  // 木桩场景：角色站着不动，木桩和水面往后退；下蹲、腾空、落地、溅水都在 CSS 里
  const jump = (i, m) => {
    const w = $('.ckw', el); if (api.skin === 'ty') { el.classList.add('scn', 'tyy'); w.hidden = false; tk = { m, i }; return; } if (tk.m !== m) { tk = { m, i }; w.hidden = false; el.classList.add('trk', 'scn', 'bun'); w.style.setProperty('--i', i); w.innerHTML = SCN.jump(m, jiaoHTML()); }
    const up = i > tk.i; tk.i = i; w.style.setProperty('--i', i);
    if (up) { w.classList.remove('go2'); void w.offsetWidth; w.classList.add('go2'); sfx('hop'); } if (i === m && up) w.insertAdjacentHTML('beforeend', CONF());
  };
  // 其他跟读的场景：读到第几句，第几个小动物就动起来
  const plain = (i, m, [cls, art]) => {
    const w = $('.ckw', el); if (tk.m > 0 && tk.m !== m && i) return; if (tk.m !== m) { tk = { m, i }; w.hidden = false; el.classList.add('trk', 'scn', ...cls.split(' ')); w.innerHTML = art(m); }
    const up = i > tk.i; tk.i = i; w.querySelectorAll('.pt').forEach((p, j) => { p.classList.toggle('past', j < i); p.classList.toggle('on', j === i); }); if (up) sfx('hop'); if (i === m && up) w.insertAdjacentHTML('beforeend', CONF());
  };
  const api = {
    skin: cur?.st?.mix ? 'ty' : '', bg(m) { const w = $('.ckw', el); if (w.dataset.bg !== m) { w.dataset.bg = m; w.innerHTML = SCN.bg[m]; } }, el, paper, n, plain: true,""")
r("      if (api.skin === 'wheel') return wheel(i, m);\n","      if (api.skin === 'wheel') return wheel(i, m); const mo = !api.skin && SCN.more[cur?.st?.id]; if (mo) return plain(i, m, mo); if (api.skin) return jump(i, m);\n")
# 选词换成场景：草地彩蛋、热气球、小火车
r("  P.innerHTML = `<div class=\"wcs\">${abc ?","""  // 场景选词：三个大东西任选一个，颜色和小动物每次随机，不提示答案
  const SC = only && W.skin === 'ty' && SCN.bg[m]; if (SC) {
    W.bg(m); const o3 = shuffle([w, ...shuffle(ws.filter(x => x !== w)).slice(0, 2)]), pl = SCN.pals(), mine = eggPet(), an0 = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== mine)), an = o3.map((x, i) => x === w ? mine : an0[i]);
    P.innerHTML = `<div class=\"wcs\"><div class=\"pks w sc-${m}\">${m === 'img' ? `${SCN.easel}<div class=\"esb\">${pic}</div>` : m === 'pic' ? `<div class=\"sgn\">${esc(enTh(w))}</div>${SCN.loco}` : top}<div class=\"row3\">${o3.map((x, i) => `<button type=\"button\" class=\"ob\" data-w=\"${esc(enTh(x))}\"${EYE() && x === w ? ' data-ok' : ''}${m === 'pic' ? ` aria-label=\"图 ${i + 1}\"` : ''}>${SCN.obj[m](pl[i], an[i])}${m === 'pic' ? `<div class=\"ph1\">${wordPic(x, true)}</div>` : `<span>${esc(enTh(x))}</span>`}</button>`).join('')}</div></div><div class=\"wact\"></div></div>`;
  } else P.innerHTML = `<div class=\"wcs\">${abc ?""")
r("else { sfx('ok'); PTS.add(W, miss ? 1 : 2); } $('.wcs', P).innerHTML =","else { SC ? sfx('ding', 1) : sfx('ok'); PTS.add(W, miss ? 1 : 2); } if (SC) { [...P.querySelectorAll('.ob')].find(x => x.dataset.w === enTh(w)).classList.add('won'); $('.ear', P)?.remove(); $('.wact', P).innerHTML = `<p class=\"wnw\"><i class=\"yn\">答对了！</i><b>${esc(enTh(w))}</b>${esc(w.zh)}</p>`; const h0 = cur?.hist?.at(-1)?.el.querySelector?.('.wact'); if (h0) h0.innerHTML = $('.wact', P).innerHTML; const e = $('.wcs', P); [...P.querySelectorAll('.ob')].forEach(x => { x.disabled = true; }); (async () => { await sleep(560); if (!e.isConnected) return; await ynSay('答对了！\u200c'); if (!e.isConnected) return; await Promise.all([play(), sleep(800)]); await sleep(400); await LOOK.p; if (e.isConnected) done(!miss); })(); return; } $('.wcs', P).innerHTML =")
# 选词只留听音选词
r("title: 'New words：选单词', sec: 'b', brd: 'New words', how: '听音选词、看图选词、看词选图', cnt: 10, info: '三种题混着出，选对后听一遍原音'","title: 'New words：听音选词', sec: 'b', brd: 'New words', how: '听音选词', cnt: 10, info: '听一听，选出是哪个单词'")
r("play: [['ear', 'where from about UK'], ['img', 'China Canada teacher'], ['pic', 'USA today student']], qs: [] },","play: [['ear', 'where from about UK China Canada USA today teacher student']], qs: [] },")
# Let's learn 补 6 个单词
r("    { id: 'a1n', type: 'talk',","    { id: 'a1l', type: 'quiz', title: 'Let\\'s learn：单词跟读', sec: 'b', brd: 'Let\\'s learn', how: '单词跟读', cnt: 6, info: '课本第 5 页的 6 个单词，听一个，读一个', part: 'post', lay: 1, day: 1, min: 1.5, pg: 5, play: [['fol', 'China UK Canada USA teacher student']], qs: [] },\n    { id: 'a1n', type: 'talk',")
# 这四个词先用第 2 课的录音，打卡专用的录好了会自动换
r("+ CKZ : b + CKZ; return k && REC.has(k) ? k : ''; };","+ CKZ : b + CKZ; if (k && REC.has(k)) return k; const o = { teacher: 'Teacher.', student: 'Student.', canada: 'Canada.' }[w.toLowerCase()]; return o && REC.has(o) ? o : ''; };")
ENDC='''// 打卡读完一项直接进下一项，整天做完才出现一次完成页
function endCard(W, { title, stars, big, extra = '', left, head }) {
  if (cur.st?.sec && !cur.cut) {
    const c = cur, eye = EYE(), more = /^下一[项关]$/.test(c.goText?.() || ''); let hop = more ? () => c.adv() : null;
    if (!hop && !eye && PV) hop = () => c.adv();
    if (!hop && !eye) {
      const S = laySt(c.l, c.st.lay).filter(s => s.sec && s.day === c.st.day), i = S.indexOf(c.st), open = s => s !== c.st && !isDone(c.u, c.l, s), nx = S.slice(i + 1).find(open) || S.find(s => open(s) && (D['s_' + sk(c.u, c.l, s)] || {}).tried !== today());
      if (nx) hop = () => { leave(c.u, false, true); startNode(c.u, `${c.l.id}:${nx.id}`, true); };
    }
    if (hop) { W.paper.innerHTML = '<button type="button" id="rb" hidden></button>'; setTimeout(() => { if (cur === c) hop(); }, 0); return; }
    // 整天做完：响一小段，直接回打卡首页，不再有最后一页
    W.paper.innerHTML = '<button type="button" id="rb" hidden></button>'; c.ptE = 1; sfx('bye', 1); setTimeout(() => { if (cur === c) c.adv(); }, 0); return;
  }
'''
# 读完一遍直接换下一遍，读完一项直接进下一项，全部做完才出现完成页
r("const s = sumStars(got / mine / 3), last = R.at(-1) === r; W.goal(); box().className","const s = sumStars(got / mine / 3), last = R.at(-1) === r; W.goal(); if (st.sec) { saveStep({ rs: { ...starR(), [r.id]: Math.max(starR()[r.id] || 0, s) } }); const t = tok; act().innerHTML = ''; return EYE() ? next(r, s) : void setTimeout(() => { if (alive(t)) next(r, s); }, 900); } box().className")
r("function endCard(W, { title, stars, big, extra = '', left, head }) {\n",ENDC)
r("  if (W.skip && !nx) return W.skip();\n".strip(),"const egg = q('.ob[data-ok]'); if (egg && !q('.ob.won')) return egg.click(); if (W.skip && !nx) return W.skip();")
r("<p class=\"tx\">${lineHTML(en)}</p><p class=\"tq\">${r.cue","<p class=\"tx\">${st.sec && en.length > 22 ? en.split(/(?<=[.?]) (?=[A-Z])/).map(lineHTML).join(' <br>') : lineHTML(en)}</p><p class=\"tq\">${r.cue")
r("row: [['跟读：小兔子跳木桩', 6]","row: [['跟读：饺子跳木桩', 6]")
r("同样 6 句跟读两遍：小兔子跳木桩","同样 6 句跟读两遍：饺子跳木桩")
r("n: '跟读：小兔子跳木桩'","n: '跟读：饺子跳木桩'")
r("换两种样子跟读：小兔子跳木桩","换两种样子跟读：饺子跳木桩")
r('  e_today: sv(\'今天\', `<rect x="50" y="22" width="100" height="104" rx="10" fill="#fff" stroke="${K}" stroke-width="2.5"/><path d="M50 50V32Q50 22 60 22H140Q150 22 150 32V50Z" fill="#e0452b"/><path d="M76 12V32M124 12V32" stroke="${K}" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="87" r="25" fill="#ffc83d"/><path d="M88 87L97 96L113 78" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`),','  e_today: `<svg viewBox="40 2 120 132" role="img" aria-label="日历上圈出的今天"><rect x="48" y="14" width="104" height="116" rx="12" fill="#fff" stroke="#c9d3db" stroke-width="3"/><path d="M48 46V26Q48 14 60 14H140Q152 14 152 26V46Z" fill="#ff7a59"/><path d="M76 6V24M124 6V24" stroke="#7d93a8" stroke-width="6" stroke-linecap="round"/><rect x="57" y="58" width="13" height="13" rx="3" fill="#dfe6ec"/><rect x="75" y="58" width="13" height="13" rx="3" fill="#dfe6ec"/><rect x="93" y="58" width="13" height="13" rx="3" fill="#dfe6ec"/><rect x="111" y="58" width="13" height="13" rx="3" fill="#dfe6ec"/><rect x="129" y="58" width="13" height="13" rx="3" fill="#dfe6ec"/><rect x="57" y="79" width="13" height="13" rx="3" fill="#dfe6ec"/><rect x="75" y="79" width="13" height="13" rx="3" fill="#dfe6ec"/><rect x="111" y="79" width="13" height="13" rx="3" fill="#dfe6ec"/><rect x="129" y="79" width="13" height="13" rx="3" fill="#dfe6ec"/><rect x="57" y="100" width="13" height="13" rx="3" fill="#dfe6ec"/><rect x="75" y="100" width="13" height="13" rx="3" fill="#dfe6ec"/><rect x="93" y="100" width="13" height="13" rx="3" fill="#dfe6ec"/><rect x="111" y="100" width="13" height="13" rx="3" fill="#dfe6ec"/><rect x="129" y="100" width="13" height="13" rx="3" fill="#dfe6ec"/><circle cx="99.500" cy="85.500" r="19" fill="#ffc83d" stroke="#e0452b" stroke-width="4"/><path d="M99.500 74L103 82L111.500 82.700L105 88.300L107 96.600L99.500 92.200L92 96.600L94 88.300L87.500 82.700L96 82Z" fill="#fff"/></svg>`,')
r("c.querySelectorAll('[id]').forEach(x => x.removeAttribute('id'));","ownIds(c); c.querySelectorAll('[id]:not(svg *)').forEach(x => x.removeAttribute('id'));")
# 看看做过的题：背景、配图和原来一模一样，画面跟着那一题走
r("(cur.hist ||= []).push({ el: c, play }); back1.hidden = false;","c.querySelectorAll('.ob.yes').forEach(x => x.classList.add('won')); const bg = $('.ckw', el).cloneNode(true); bg.classList.remove('go2'); bg.querySelectorAll('.conf').forEach(x => x.remove()); ownIds(bg); (cur.hist ||= []).push({ el: c, play, bg, cls: SKINS.filter(x => el.classList.contains(x)) }); back1.hidden = false;")
r("function pastView(W) {\n","""// 场景的样子都写在这几个类名上，回看的时候换成那一题的
const SKINS = ['scn', 'trk', 'bun', 'whl', 'dusk', 'svy', 'rw2', 'rw6', 'wrd', 'tyy'], skinTo = (el, a) => SKINS.forEach(x => el.classList.toggle(x, a.includes(x)));
// 留下来的画面要有自己的渐变编号，不然会去找已经藏起来的那一份，颜色就没了
let idN = 0; const ownIds = el => { const s = '_h' + (++idN), ids = new Set([...el.querySelectorAll('[id]')].map(x => x.id)); if (!ids.size) return; el.querySelectorAll('*').forEach(x => { if (ids.has(x.id)) x.id += s; for (const a of ['fill', 'stroke', 'clip-path', 'mask', 'href']) { const v = x.getAttribute(a); if (v && v.includes('#')) x.setAttribute(a, v.replace(/#([\\w-]+)/, (q, d) => ids.has(d) ? '#' + d + s : q)); } }); };
// 每题从蛋里出来的小动物都不一样，十个轮完再从头来
let petDeck = []; const eggPet = () => { if (!petDeck.length) petDeck = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); return petDeck.pop(); };
function pastView(W) {
""")
r("q('.wbrd').replaceChildren(H[i].el);","q('.wbrd').replaceChildren(H[i].el); if (H[i].cls?.includes('scn')) { q('.rbg').replaceChildren(H[i].bg); skinTo(W.el, H[i].cls); }")
r("LOOK.hold(W, () => el.remove()); W.el.append(el);","const was = SKINS.filter(x => W.el.classList.contains(x)); LOOK.hold(W, () => { el.remove(); skinTo(W.el, was); }); el.insertAdjacentHTML('afterbegin', '<div class=\"rbg\"></div>'); if (was.includes('scn')) el.querySelector('header').insertBefore(el.querySelector('#vl'), el.querySelector('#vx')); W.el.append(el);")
# 音效：选对“叮咚”，选错轻轻一声，最后一页一小段；比单词录音小声
r("function sfx(kind) {\n  if (hush) return;","function sfx(kind, must) {\n  if (hush && !must) return;")
r("win: [[523, 0, .12], [659, .12, .12], [784, .24, .12], [1047, .36, .32]] }[kind] || [];","win: [[523, 0, .12], [659, .12, .12], [784, .24, .12], [1047, .36, .32]] }[kind] || [], B = { ding: [[1319, 0, .3, .085], [1047, .17, .36, .085]], bye: [[523, 0, .2, .07], [659, .13, .2, .07], [784, .26, .2, .07], [1047, .39, .3, .08], [784, .62, .2, .07], [1047, .75, .6, .085]] }[kind] || [];\n    // 铃铛声：一个主音加两个很轻的高音，响一下慢慢变弱\n    B.forEach(([f, t, d, v, to]) => [[1, 1], [2, .22], [3, .1]].forEach(([m, k]) => { if (!k) return; const o = AC.createOscillator(), g = AC.createGain(), s = AC.currentTime + t; o.frequency.setValueAtTime(f * m, s); if (to) { o.type = 'triangle'; o.frequency.exponentialRampToValueAtTime(to, s + d); } g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v * k, s + .008); g.gain.exponentialRampToValueAtTime(.0005, s + d / Math.sqrt(m)); o.connect(g).connect(AC.destination); o.start(s); o.stop(s + d + .05); }));")
# 选错：不公布答案，这个蛋晃一晃变淡，放一遍题目读音，接着选到对为止
r("const y = b.dataset.w === enTh(w), g = [...b.parentNode.children].find(x => x.dataset.w === enTh(w)); [...b.parentNode.children].forEach(x => { x.disabled = true; }); LOG.pick(enTh(w), y);","const y = b.dataset.w === enTh(w), g = [...b.parentNode.children].find(x => x.dataset.w === enTh(w)); if (SC) { const my = ++pk; if (!miss) LOG.pick(enTh(w), y); if (y) { W.keep?.(b); return ok(); } miss++; stopSay(); b.disabled = true; b.classList.add('no'); $('.wact', P).innerHTML = '<p class=\"tryp\"><i class=\"yn no\">答错了，再试一次</i></p>'; const on = () => my === pk && b.isConnected; (async () => { const OU = '哦欧，答错了，再试一次。\\u200c'; await REC.ready; await sleep(REC.has(OU) ? 250 : 1100); if (!on()) return; await ynSay(OU); await LOOK.p; if (on() && !lk) play(); })(); return; } [...b.parentNode.children].forEach(x => { x.disabled = true; }); LOG.pick(enTh(w), y);")
r("play = () => sayW(w), L = w.en.split(''); let miss = 0,","play = () => sayW(w), L = w.en.split(''); let pk = 0, miss = 0,")
# 汤圆说对错：只用真人录音，没录好就不出声；录好后把 d167 加进清单就会自动用
r("function chooseWord(W, w, m, ws, setTurn, done, rt = 0, only) {","const ynSay = async k => { if (hush) return; await REC.ready; if (REC.has(k)) await REC.play(k, 1, () => {}).catch(() => {}); };\nfunction chooseWord(W, w, m, ws, setTurn, done, rt = 0, only) {")
# 做完一整天回首页：不撒纸屑，声音前面已经响过
r("if (hopFrom != null) { el.insertAdjacentHTML('beforeend', CONF()); sfx('win'); } }","if (hopFrom != null) el.classList.add('fresh'); }")
# 老师的配图：盖掉旁边的单词卡和对话框，只留老师
r("const wordPic = (w, bare) => w.cr ?","const TEA = '<svg viewBox=\"0 0 192 294\" preserveAspectRatio=\"none\" aria-hidden=\"true\" style=\"position:absolute;inset:0;width:100%;height:100%\"><clipPath id=\"teab\"><path d=\"M119 127.700L152 125V103Q153 79 181 79H194V207H181Q152 204 152 180V153Z\"/></clipPath><path d=\"M125-2H194V73H125Z\" fill=\"#4e6659\"/><g clip-path=\"url(#teab)\"><path d=\"M110 70H194V129H110Z\" fill=\"#50625a\"/><path d=\"M110 129H194V139H110Z\" fill=\"#8f574b\"/><path d=\"M110 139H194V151.500H110Z\" fill=\"#e0955c\"/><path d=\"M110 151.500H194V210H110Z\" fill=\"#dfeadd\"/></g></svg>'.replaceAll('.700', '.7').replaceAll('.500', '.5');\nconst wordPic = (w, bare) => w.en === 'teacher' && w.cr ? crop([5, .09, .295, .185, .2], 'ph').replace('</span>', TEA + '</span>') : w.cr ?")
# 小调查：饺子（Leda）来问，汤圆用图画回答；d168 没录好前写明缺哪句
r("me: 'all', set: SV.slice(0, 3) }","me: 'all', set: SV.slice(0, 3).map(([, en, z]) => ['', en, z, JZ]) }")
r("say1 = () => duoSay(r.ch ?","say1 = async () => { const z = st.id === 'a1v' && $('.ckw .jzv', W.el); if (z && !ckKey(s + en)) return duoSay(s + en); z && z.classList.add('tlk'); try { return await say2(); } finally { z && z.classList.remove('tlk'); } }, say2 = () => duoSay(r.ch ?")
r("const LACK = {","const LACK = {\"how old are you\": \"d168\", ")
# 看看做过的题：左上角加返回
r("el.innerHTML = `<header><p class=\"ckt\">看看做过的题</p>","el.innerHTML = `<header><button type=\"button\" class=\"wx\" id=\"vb\" aria-label=\"返回现在这题\"><svg viewBox=\"0 0 24 24\"><path d=\"M15 5l-7 7 7 7\" fill=\"none\"/></svg></button><p class=\"ckt\">看看做过的题</p>")
r("q('#vx').onclick = () => LOOK.free(true);","q('#vx').onclick = q('#vb').onclick = () => LOOK.free(true);")
# 打卡首页：新画面、白色的锁、名字和练法分两行，八个圆球一屏放下
r("mapEl = el;\n  el.innerHTML = `${SCENE}<header>","mapEl = el;\n  const LKW = '<svg class=\"mi lkw\" viewBox=\"0 0 40 40\" aria-hidden=\"true\"><path d=\"M12 19V13a8 8 0 0 1 16 0V19\" fill=\"none\" stroke=\"#d08a1c\" stroke-width=\"4.500\"/><rect x=\"7\" y=\"18\" width=\"26\" height=\"19\" rx=\"5.500\" fill=\"#e9a52a\" stroke=\"#b87514\" stroke-width=\"1.500\"/><circle cx=\"20\" cy=\"26\" r=\"2.600\" fill=\"#fff\"/><path d=\"M20 27V31\" stroke=\"#fff\" stroke-width=\"2.400\" stroke-linecap=\"round\"/></svg>';\n  el.innerHTML = `${SCN.home}<header>")
r("${ico(done[i] || i === at ? x.icon : 'lock')}<em>","${done[i] || i === at ? ico(x.icon) : LKW}<em>")
r("<b>${esc(x.title)}</b><small>${esc(subOf(x, u, done[i]))}</small></button>`","<span class=\"lb\"><b>${esc(x.title.split('：')[0])}</b><small>${esc(x.title.includes('：') && x.st?.sec ? `${x.title.split('：')[1]}　${x.st.cnt} 道` : subOf(x, u, done[i]))}</small></span></button>`")
r('<span class="nb">${F.ART.star || STAR}</span>','<span class="nb"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30 5L38 21L56 23.500L43 36.500L46 55L30 46L14 55L17 36.500L4 23.500L22 21Z" fill="#fff" stroke="#c67608" stroke-width="3" stroke-linejoin="round"/></svg></span>')
r("gap = Math.max(innerHeight > 640 ? 196 : 158, Math.min(250, (W - 220) / (k - 1))), top = H * .38, amp = Math.min(46, H * .13); N.forEach((_, i) => P.push([110 + i * gap, top + (i % 2 ? amp : -amp * .1)])); way.style.cssText = `width:${Math.max(W, 220 + gap * (k - 1))}px;","gap = Math.max(innerHeight > 640 ? 150 : 132, Math.min(250, (W - 196) / (k - 1))), top = H * .38, amp = Math.min(62, H * .13); N.forEach((_, i) => P.push([98 + i * gap, top + (i % 2 ? amp : -amp * .1)])); way.style.cssText = `width:${Math.max(W, 196 + gap * (k - 1))}px;")
r("'Miss White': [5, .163, .338, .14]","'Miss White': [5, .159, .343, .1]")

# ---- 前进、后退：每一页两边都有；后退能一直退到前面的关，前进可以先跳过 ----
r("back1 = $('.ckv', el); back1.hidden = !cur?.hist?.length; back1.onclick = () => { sfx('tap'); pastView(api); };","back1 = $('.ckv', el); back1.hidden = false; back1.onclick = () => { sfx('tap'); pastView(api); };")
r("nx1.hidden = EYE() ? !!$('.wbtn', paper) || !paper.children.length : !b;","nx1.hidden = EYE() ? !!$('.wbtn', paper) : !b && !api.skq && !!paper.children.length;")
r("EYE() ? eyeSkip(api) : done1()?.click(); };","const b = done1(); EYE() ? eyeSkip(api) : b ? b.click() : api.won ? api.won() : api.skq?.(); };")
r("(cur.hist ||= []).push({ el: c, play, bg, cls: SKINS.filter(x => el.classList.contains(x)) }); back1.hidden = false;","const H = cur.hist ||= [], q0 = api.q || 0, at = H.findIndex(h => h.q === q0), e1 = { q: q0, skip: !!api.skf, el: c, play, bg, cls: SKINS.filter(x => el.classList.contains(x)) }; api.skf = false; at < 0 ? H.push(e1) : H.splice(at, 1, e1); H.sort((a, b) => a.q - b.q);")
r("if (kept) { kept = false; const h = cur.hist?.at(-1); if (h) h.play = m; return; }","if (kept) { kept = false; const h = cur.hist?.find(h => h.q === api.q); if (h) h.play = m; return; }")
r("const h0 = cur?.hist?.at(-1)?.el.querySelector?.('.wact');","const h0 = cur?.hist?.find(h => h.q === W.q)?.el.querySelector?.('.wact'); if (!EYE()) W.won = () => done(!miss);")
r("  const H = cur?.hist || []; if (!H.length || $('.rvw', W.el)) return;\n","""  if ($('.rvw', W.el) || !cur) return; const H = pastList(W); if (!H.length) return cur.exit();
""")
r("q('.ckn').textContent = `${i + 1} / ${H.length}`;","q('.ckn').textContent = `${H[i].nm ? H[i].nm + '　' : ''}${H[i].no} / ${H[i].of}`; q('.ckt').textContent = H[i].skip ? '这题还没做' : '看看做过的题'; q('#vg').hidden = !H[i].skip || EYE(); H[i].make?.(); document.querySelectorAll('.walk.ckin .lack').forEach(e => e.remove());")
r("skinTo(W.el, H[i].cls); } q('#vp').disabled = !i; ","skinTo(W.el, H[i].cls); } ")
r("<button type=\"button\" class=\"cbtn\" id=\"vx\">回到现在这题</button>","<button type=\"button\" class=\"cbtn wh\" id=\"vg\" hidden>做这一题</button><button type=\"button\" class=\"cbtn\" id=\"vx\">回到现在这题</button>")
r("q('#vp').onclick = () => { i--; draw(); };","q('#vp').onclick = () => { if (!i) { LOOK.free(true); return cur?.exit(); } i--; draw(); }; q('#vg').onclick = () => { const h = H[i], c = cur; sfx('tap'); LOOK.free(false); if (h.sid === c.st.id) return W.jump?.(h.q); const id = `${c.l.id}:${h.sid}`, pv = PV && { re: PV.re }; c.skp = true; leave(c.u, false, true); if (pv) previewOn(pv.re); AT0 = h.q; startNode(c.u, id, c.single); };")
r("// 场景的样子都写在这几个类名上，回看的时候换成那一题的\n","""// 每一关看过、做过的题先留着，退回上一关还能看到；没留下来的照原样再画一张。只在这次打开的页面里，不存
const PASTH = {}, PASTS = {}; let AT0 = null;
const dayOfStep = () => cur?.st?.sec ? laySteps(cur.l).filter(s => s.sec && s.day === cur.st.day) : [];
function pastList(W) {
  const back = (h, g) => h ? { ...h, play: h.play || g?.play } : g, mine = dayOfStep().includes(cur.st) ? ghosts(cur.u, cur.l, cur.st, true) : [];
  const now = (cur.hist || []).filter(h => h.q < (W.q || 0)).map(h => back(h, mine.find(g => g.q === h.q))), nm = s => s.brd || '', tot = Math.max(cur.st?.cnt || 0, (W.q || 0) % 100 + 1), num = (a, s, of) => a.map((h, i) => ({ ...h, sid: s.id, nm: nm(s), no: i + 1, of }));
  const S = dayOfStep(), k = S.indexOf(cur.st), out = [];
  for (const s of S.slice(0, Math.max(0, k))) {
    const key = `${cur.key}-${s.id}`, old = PASTH[key], ok = isDone(cur.u, cur.l, s) || EYE(); let a = ghosts(cur.u, cur.l, s, ok);
    if (old) a = a.map(g => back(old.find(h => h.q === g.q), g)); out.push(...num(a, s, a.length));
  }
  return [...out, ...num(now, cur.st || {}, tot)];
}
// 照原样画出前面某一关的每一题
function ghosts(u, l, st, ok) {
  const page = (html, bg, cls) => { const el = document.createElement('div'), b = document.createElement('div'); el.className = 'wpap'; el.innerHTML = html; b.className = 'ckw'; b.innerHTML = bg; el.querySelectorAll('button').forEach(x => { x.tabIndex = -1; }); ownIds(el); ownIds(b); return { el, bg: b, cls }; };
  // 翻到这一页才画，不一次画完
  const lazy = (q, play, f) => { const h = { q, skip: !ok, play, cls: null, make() { if (!this.el) Object.assign(this, f()); } }; return h; };
  if (st.type === 'talk') return playTalk(u, l, st, { lazy, page }) || [];
  if (!st.play || !st.sec) return [];
  return partPlay0(u, st).map((p, q) => p.fw ? lazy(q, () => sayW(p.fw), () => page(wordHTML(p.fw), SCN.more.a1w[1](1), ['trk', 'scn', 'wrd'])) : p.wc && p.only && SCN.bg[p.how] ? lazy(q, () => sayW(p.wc), () => page(eggHTML(p, ok), SCN.bg[p.how], ['scn', 'tyy'])) : null).filter(Boolean);
}
const wordHTML = w => `<div class="kl two wd sw"><div class="kpic">${wordPic(w)}</div><div class="kr"><div class="wtxt"><p class="we">${lineHTML(enTh(w))}</p><p class="wq">${esc(w.zh)}</p></div><div class="wact"></div></div></div>`;
const eggHTML = ({ wc: w, how: m, ws }, ok) => { const o3 = shuffle([w, ...shuffle(ws.filter(x => x !== w)).slice(0, 2)]), pl = SCN.pals(), an = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); return `<div class="wcs"><div class="pks w sc-${m}"><div class="row3">${o3.map((x, i) => `<button type="button" class="ob${ok && x === w ? ' won' : ''}">${SCN.obj[m](pl[i], an[i])}<span>${esc(enTh(x))}</span></button>`).join('')}</div></div><div class="wact">${ok ? `<p class="wnw"><i class="yn">答对了！</i><b>${esc(enTh(w))}</b>${esc(w.zh)}</p>` : ''}</div></div>`; };
// 有没做的题就不算完成：不给星，不打勾，接着去下一关
function skipOn() {
  const c = cur; if (!c) return; c.skp = true; if (!c.single) { const L = planOf(c.u).list, id = `${c.l.id}:${c.st.id}`, p = planOf(c.u), nx = L.slice(L.indexOf(id) + 1).find(x => !nodeDone(c.u, x, p)); if (!nx) return leave(c.u, false); leave(c.u, false, true); return startNode(c.u, nx); }
  if (tdy) return c.adv(); const S = dayOfStep(), nx = S[S.indexOf(c.st) + 1], pv = PV && { re: PV.re }; if (!nx) return leave(c.u, false); leave(c.u, false, true); if (pv) previewOn(pv.re); startNode(c.u, `${c.l.id}:${nx.id}`, true);
}
// 场景的样子都写在这几个类名上，回看的时候换成那一题的
""")
# 离开一关时留下画面；有跳过的题，连做到哪里也留着
r("const c = cur; cur = null; c?.cleanup?.(); previewOff(); if (!quiet)","const c = cur; if (c?.sk) { if (c.hist?.length && !EYE()) PASTH[c.sk] = c.hist; if (c.skp && !EYE()) PASTS[c.sk] = { rl: c.rl, tks: c.tks, hist: c.hist, pts: c.pts }; else delete PASTS[c.sk]; } cur = null; c?.cleanup?.(); previewOff(); if (!quiet)")
r("  tKey = PV ? null : key;\n  cur.exit =","  tKey = PV ? null : key; const sv = !EYE() && PASTS[cur.sk]; if (sv) Object.assign(cur, sv, { hist: [...(sv.hist || [])] });\n  cur.exit =")
# 一串题
r("let W = null, i = 0, right = 0, turn = null; const Q = [...P], n = P.length, wrong = [];\n  const quiet = () => { turn?.off(); turn = null; stopRead(); stopSay(); };\n  cur.cleanup","const rl = cur.st?.sec ? cur.rl ||= { Q: [...P], dn: [], right: 0, wrong: [] } : { Q: [...P], dn: [], right: 0, wrong: [] }, dn = rl.dn, Q = rl.Q, n = P.length, wrong = rl.wrong, un = a => { while (a < Q.length && dn[a]) a++; return a; }; let W = null, i = un(0), right = rl.right, turn = null; if (AT0 != null) { i = Math.min(AT0, Q.length - 1); AT0 = null; }\n  const quiet = () => { turn?.off(); turn = null; stopRead(); stopSay(); };\n  cur.cleanup")
r("W.label(title); W.at(0);\n  function done(ok) {\n    if (!W) return;","W.label(title); W.at(0); W.q = i; W.jump = q => { i = q; show(false); };\n  const skq = () => { if (!W) return; if (!Q[i]?.again) { W.skf = true; cur.skp = true; } else dn[i] = 1; i = un(i + 1); show(true); };\n  function done(ok) {\n    if (!W) return; dn[i] = 1;")
r("{ if (ok) right++; else {","{ if (ok) rl.right = ++right; else {")
r("    i++; show(true);\n  }\n  function show(hop) {\n    if (!W) return; quiet(); if (i >= Q.length) { W.skip = null; W.goal?.();","    i = un(i + 1); show(true);\n  }\n  function show(hop) {\n    if (!W) return; quiet(); W.won = null; if (i >= Q.length) { W.skip = W.skq = null; W.goal?.(); if (!EYE() && cur.st?.sec && Q.some((_, j) => !dn[j])) { LOG.shut(); const c = cur; W.paper.replaceChildren(); return void setTimeout(() => { if (cur === c) skipOn(); }, 0); } cur.skp = false; cur.rl = null;")
r("p.again ? '错题再来' : ''); W.label(p.name);","p.again ? '错题再来' : ''); W.q = i; if (!EYE() && cur.st?.sec) W.skq = skq; W.label(p.name);")
# 对话、小调查、歌谣
r("function playTalk(u, l, st) {","function playTalk(u, l, st, GH) {")
r("L = T.lines, key = cur.sk, A = 'Zhang Peng'","L = T.lines, key = GH ? '' : cur.sk, A = 'Zhang Peng'")
r("CLIP.stop(); };\n  cur.cleanup = () => { quiet(); W?.close(); W = null; };\n  const doneR","CLIP.stop(); };\n  if (!GH) cur.cleanup = () => { quiet(); W?.close(); W = null; };\n  const doneR")
r("  const paint = r => { box().innerHTML = linesOf(r).map(","  const tkHTML = r => linesOf(r).map(")
r("<p class=\"tc\">${esc(z)}</p></div></div>`).join(''); };","""<p class="tc">${esc(z)}</p></div></div>`).join(''), paint = r => { box().innerHTML = tkHTML(r); };
  // 只要画面，不做题：前面几关的回看用
  if (GH) return R.flatMap((r, a) => r.run || r.hear ? [] : linesOf(r).map(([who, en, , v], i, LL) => GH.lazy(a * 100 + i, () => duoSay(r.ch ? en + '\\u200b'.repeat(LL.slice(0, i + 1).filter(x => x[1] === en).length) : (v ?? spk(who)) + en), () => {
    const m = LL.length, mo = !r.skin && SCN.more[st.id], h = GH.page(`<div class="tk"><div class="tkl one${r.zh ? ' zh' : ''}">${tkHTML(r)}</div><div class="tkr"><div class="wact"></div></div></div>`, r.skin === 'wheel' ? SCN.wheel(m) : r.skin === 'bun' ? SCN.jump(m, jiaoHTML()) : mo ? mo[1](m) : '', r.skin === 'wheel' ? ['trk', 'scn', 'dusk', 'whl'] : r.skin === 'bun' ? ['trk', 'scn', 'bun'] : mo ? ['trk', 'scn', ...mo[0].split(' ')] : []);
    h.el.querySelectorAll('.tkn').forEach((e, j) => { e.classList.toggle('on', j === i); e.classList.toggle('past', j < i); $('.tx', e).classList.toggle('we', j === i); }); h.bg.style.setProperty('--i', i); h.bg.querySelectorAll('.cab,.pt').forEach((c, j) => { c.classList.toggle('past', j < i); c.classList.toggle('on', j === i); }); return h;
  })));""")
r("% ${n}`); W.track(i, n); };".replace('% ','/ '),"/ ${n}`); W.track(i, n); W.q = ri * 100 + i; W.jump = q => { const a = Math.floor(q / 100); AT0 = q % 100; if (a === ri) return W.go0(); start(a); }; };")
r("Q = L.map((_, i) => i), top = [];","Q = L.map((_, i) => i), S8 = (cur.tks ||= {})[r.id] ||= { top: [], dn: [] }, top = S8.top, dn = S8.dn;")
r("    const step = async k => {\n      quiet(); if (k >=","    const step = async k => {\n      quiet(); while (k < L.length && dn[k]) k++; if (k >=")
r("step1(k, Q.length); focus(i);","step1(k, Q.length); W.q = ri * 100 + i; focus(i); W.skq = EYE() || !st.sec ? null : () => { if (!alive(t)) return; if (!again && !dn[i]) { W.skf = true; cur.skp = true; } step(k + 1); };")
r("go = true; all ? me() : step(k + 1); };","go = true; if (!all) dn[i] = 1; all ? me() : step(k + 1); };")
r("next: () => { row.classList.add('show'); step(k + 1); }","next: () => { dn[i] = 1; row.classList.add('show'); step(k + 1); }")
r("const s = sumStars(got / mine / 3), last = R.at(-1) === r; W.goal(); if (st.sec) {","""W.skq = null; const lost = L.some((_, i) => !dn[i]); if (st.sec && !EYE() && lost) { W.goal(); act().innerHTML = ''; const t = tok; return void setTimeout(() => { if (!alive(t)) return; const i = R.indexOf(r); i < R.length - 1 ? start(i + 1) : skipOn(); }, 0); }
      if (st.sec && !EYE()) { got = top.reduce((a, b) => a + (b || 0), 0); mine = L.length; } const s = sumStars(got / mine / 3), last = R.at(-1) === r; W.goal(); if (st.sec) {""")
r("    step(0);\n  }\n  // 说一句：","    W.go0 = () => { const a = AT0 || 0; AT0 = null; dn[a] = 0; step(a); }; AT0 != null ? W.go0() : step(0);\n  }\n  // 说一句：")
r("if (k >= 0) start(k); else if (st.tail && !capOver()) tail();","if (k >= 0) st.sec && !EYE() && cur.skp ? skipOn() : start(k); else if (st.tail && !capOver()) tail();")
r("  function finish(rs, extra) {\n    quiet();","  function finish(rs, extra) {\n    quiet(); cur.skp = false; cur.tks = null;")
r("  start(Math.max(0, R.findIndex(x => !doneR().includes(x.id))));\n}","  if (AT0 != null) { const a = Math.floor(AT0 / 100); AT0 %= 100; return start(a); }\n  start(Math.max(0, R.findIndex(x => !doneR().includes(x.id))));\n}")
r("setTimeout(() => e.remove(), 2600); }\n// 只知道","setTimeout(() => e.remove(), 4000); }\n// 只知道")
# 首页：小一点的窗口也一屏放下
r("gap = Math.max(innerHeight > 640 ? 150 : 132, Math.min(250, (W - 196) / (k - 1)))","x0 = W < 1290 ? 88 : 98, gap = Math.max(118, Math.min(250, (W - x0 * 2) / (k - 1)))")
r("P.push([98 + i * gap,","P.push([x0 + i * gap,")
r("Math.max(W, 196 + gap * (k - 1))}px;","Math.max(W, x0 * 2 + gap * (k - 1))}px;")
# the USA 要连 the 一起念：打卡录音的键和别处不同，也要认
r("return duoSay(REC.has(t) || lackOf(t) ? t : w.en); };","return duoSay(REC.has(t) || ckKey(t) || lackOf(t) ? t : w.en); };")
r("play = () => duoSay(REC.has(t0) || lackOf(t0) ? t0 : w.en);","play = () => sayW(w);")
CSS=css
open(S+'r36.py','w',encoding='utf8').write('R='+ascii(R)+'\nCSS='+ascii(CSS)+'\n')
