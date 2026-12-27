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
r("+ CKZ : b + CKZ; return k && REC.has(k) ? k : ''; };","+ CKZ : b + CKZ; if (k && REC.has(k)) return k; const o = { teacher: 'Teacher.', student: 'Student.', canada: 'Canada.', 'the usa': 'The USA.' }[w.toLowerCase()]; return o && REC.has(o) ? o : ''; };")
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
r("    N.forEach(([f, t, d]) => {","    // 选错：一个长音慢慢往下滑，像“呜——嗯”，带一点颤音，尾巴收得很轻\n    if (kind === 'oops') { const o = AC.createOscillator(), v = AC.createOscillator(), vg = AC.createGain(), g = AC.createGain(), q = AC.createBiquadFilter(), s = AC.currentTime + .01, F = o.frequency, G = g.gain; o.type = 'triangle'; q.type = 'lowpass'; q.frequency.value = 900; F.setValueAtTime(392, s); F.linearRampToValueAtTime(370, s + .26); F.linearRampToValueAtTime(311, s + .4); F.linearRampToValueAtTime(294, s + .62); F.linearRampToValueAtTime(233, s + .78); F.linearRampToValueAtTime(185, s + 1.28); v.frequency.value = 5; vg.gain.setValueAtTime(0, s); vg.gain.linearRampToValueAtTime(5, s + .9); G.setValueAtTime(0, s); G.linearRampToValueAtTime(.16, s + .06); G.linearRampToValueAtTime(.1, s + .34); G.linearRampToValueAtTime(.15, s + .48); G.linearRampToValueAtTime(.1, s + .7); G.linearRampToValueAtTime(.14, s + .84); G.exponentialRampToValueAtTime(.001, s + 1.3); v.connect(vg).connect(F); o.connect(q).connect(g).connect(AC.destination); o.start(s); v.start(s); o.stop(s + 1.32); v.stop(s + 1.32); }\n    N.forEach(([f, t, d]) => {")
r("function sfx(kind) {\n  if (hush) return;","function sfx(kind, must) {\n  if (hush && !must) return;")
r("win: [[523, 0, .12], [659, .12, .12], [784, .24, .12], [1047, .36, .32]] }[kind] || [];","win: [[523, 0, .12], [659, .12, .12], [784, .24, .12], [1047, .36, .32]] }[kind] || [], B = { ding: [[1319, 0, .3, .085], [1047, .17, .36, .085]], bye: [[523, 0, .2, .07], [659, .13, .2, .07], [784, .26, .2, .07], [1047, .39, .3, .08], [784, .62, .2, .07], [1047, .75, .6, .085]] }[kind] || [];\n    // 铃铛声：一个主音加两个很轻的高音，响一下慢慢变弱\n    B.forEach(([f, t, d, v, to]) => [[1, 1], [2, .22], [3, .1]].forEach(([m, k]) => { if (!k) return; const o = AC.createOscillator(), g = AC.createGain(), s = AC.currentTime + t; o.frequency.setValueAtTime(f * m, s); if (to) { o.type = 'triangle'; o.frequency.exponentialRampToValueAtTime(to, s + d); } g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v * k, s + .008); g.gain.exponentialRampToValueAtTime(.0005, s + d / Math.sqrt(m)); o.connect(g).connect(AC.destination); o.start(s); o.stop(s + d + .05); }));")
# 选错：不公布答案，这个蛋晃一晃变淡，放一遍题目读音，接着选到对为止
r("const y = b.dataset.w === enTh(w), g = [...b.parentNode.children].find(x => x.dataset.w === enTh(w)); [...b.parentNode.children].forEach(x => { x.disabled = true; }); LOG.pick(enTh(w), y);","const y = b.dataset.w === enTh(w), g = [...b.parentNode.children].find(x => x.dataset.w === enTh(w)); if (SC) { const my = ++pk; if (!miss) LOG.pick(enTh(w), y); if (y) { W.keep?.(b); return ok(); } miss++; stopSay(); sfx('oops', 1); b.disabled = true; b.classList.add('no'); $('.wact', P).innerHTML = '<p class=\"tryp\"><i class=\"yn no\">答错了，再试一次</i></p>'; const on = () => my === pk && b.isConnected; (async () => { await sleep(1350); if (!on()) return; await ynSay('哎呀，答错了，再试一次。\\u200c'); await LOOK.p; if (on() && !lk) play(); })(); return; } [...b.parentNode.children].forEach(x => { x.disabled = true; }); LOG.pick(enTh(w), y);")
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
r("next: () => { row.classList.add('show'); step(k + 1); }","next: () => { row.classList.add('show'); const y1 = st.id === 'a1v' && !again && $(`.ckw .svp[data-j=\"${i}\"]`, W.el); if (!y1) return step(k + 1); const t1 = tok; turn?.off(); act().innerHTML = ''; y1.classList.add('ans'); $('.ty', y1).setAttribute('class', 'ty f-happy'); sfx('ding', 1); const go1 = () => { if (!go1.x && alive(t1)) { go1.x = 1; W.skip = null; step(k + 1); } }; W.skip = go1; sleep(1900).then(go1); }")
r("const LACK = {","const LACK = {\"how old are you\": \"d168\", ")
# 看看做过的题：左上角加返回
r("el.innerHTML = `<header><p class=\"ckt\">看看做过的题</p>","el.innerHTML = `<header><button type=\"button\" class=\"wx\" id=\"vb\" aria-label=\"返回现在这题\"><svg viewBox=\"0 0 24 24\"><path d=\"M15 5l-7 7 7 7\" fill=\"none\"/></svg></button><p class=\"ckt\">看看做过的题</p>")
r("q('#vx').onclick = () => LOOK.free(true);","q('#vx').onclick = q('#vb').onclick = () => LOOK.free(true);")
CSS=css
open(S+'r36.py','w',encoding='utf8').write('R='+ascii(R)+'\nCSS='+ascii(CSS)+'\n')
