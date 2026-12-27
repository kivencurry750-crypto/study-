// 三下预习课：页面逻辑
{
const UNITS = window.UNITS || [];
const F = window.FIGS;
const app = document.getElementById('app');
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const txt = ln => typeof ln === 'string' ? ln : ln.t;
const pad = n => String(n).padStart(2, '0');
const dayOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => dayOf(new Date());
const md = ts => { const d = new Date(ts); return `${d.getMonth() + 1}月${d.getDate()}日`; };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const cl = window.claude;
const I = {
  play: '<svg class="ico" viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>',
  pause: '<svg class="ico" viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/></svg>',
  spk: '<svg class="ico" viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 010 7M18 6a8.5 8.5 0 010 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  ok: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  back: '<svg class="ico" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  mic: '<svg class="ico" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0014 0M12 18v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
};
['brandArt', 'fabArt', 'aiArt'].forEach(id => { const e = document.getElementById(id); if (e) e.innerHTML = F.ty(id); });

// ---------- 记录：本机 + Claude 账号 ----------
const KEY = 'yx3b.v1';
let D = {};
try { D = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { D = {}; }
let coll = null; const dirty = new Set(); let flushing = false;
const saveLocal = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) {} };
function put(id, v) { D[id] = { ...v, _id: id, at: Date.now() }; saveLocal(); if (coll) { dirty.add(id); flush(); } badge(); }
async function flush() {
  if (flushing || !coll) return; flushing = true;
  try { while (dirty.size) { const id = dirty.values().next().value; dirty.delete(id); try { await coll.doc(id).set(D[id]); } catch (e) {} } } finally { flushing = false; }
}
(async () => {
  if (!cl?.use) return;
  try {
    const [user, db] = await Promise.all([cl.use('user'), cl.use('db')]);
    if (!user || !db) return;
    const uid = await user.id(); if (!uid) return;
    const c = db.collection('data/users/' + uid);
    const snap = await c.get();
    const remote = {};
    snap.docs.forEach(s => { const v = s.data(); const id = v._id || s.id; if (!id) return; remote[id] = v; if (!D[id] || (v.at || 0) > (D[id].at || 0)) D[id] = { ...v }; });
    coll = c; saveLocal();
    if (!snap.metadata?.fromCache) { for (const id in D) if (!remote[id] || (D[id].at || 0) > (remote[id].at || 0)) dirty.add(id); flush(); }
    if (!cur) route();
  } catch (e) {}
})();

// ---------- 朗读 ----------
let tts = null;
cl?.use?.('tts').then(t => { tts = t; }).catch(() => {});
let sayTok = 0;
const voicePref = () => D.c_voice?.v || 'auto';
function zhVoice() { try { const vs = speechSynthesis.getVoices(); return vs.find(v => /zh[-_]CN/i.test(v.lang)) || vs.find(v => /^zh/i.test(v.lang)); } catch (e) { return null; } }
function stopSay() { sayTok++; try { tts?.stop(); } catch (e) {} try { speechSynthesis.cancel(); } catch (e) {} }
function sysSay(text, o = {}) {
  return new Promise(res => {
    if (!window.speechSynthesis) return res(false);
    const u = new SpeechSynthesisUtterance(text); u.lang = 'zh-CN'; u.rate = .85 * (o.rate || 1); u.pitch = o.pitch || 1;
    const v = zhVoice(); if (v) u.voice = v;
    let done = false; const fin = r => { if (!done) { done = true; clearTimeout(tm); res(r); } };
    const tm = setTimeout(() => fin(true), 4000 + text.length * 450);
    u.onend = () => fin(true); u.onerror = () => fin(false);
    speechSynthesis.speak(u);
  });
}
async function say(text, o = {}) {
  stopSay(); const tok = sayTok; let ok = false; const t0 = Date.now();
  if (tts && voicePref() !== 'device') {
    const opt = { language: 'zh-CN' }; if (o.voice) opt.voice = o.voice; if (o.rate) opt.rate = Math.max(.7, Math.min(1.5, o.rate));
    try { await tts.speak(text, opt); ok = true; } catch (e) { if (tok !== sayTok) return false; if (e?.code === 'not_granted') tts = null; }
  }
  if (!ok && tok === sayTok) ok = await sysSay(text, o);
  if (tok !== sayTok) return false;
  // 没有声音、或者声音一下子就结束了：按正常语速补足时间，免得画面一闪而过
  const want = Math.min(12000, text.length * 220 / (o.rate || 1)), el = Date.now() - t0;
  if (!ok || el < want * .4) await sleep(Math.max(0, want - el));
  return tok === sayTok;
}
// 汤圆老师的声音：长句拆开读，避免浏览器读到一半断掉
async function tySay(text, rate = 1) {
  for (const part of text.split(/(?<=[。！？；])/).map(x => x.trim()).filter(Boolean)) {
    if (!(await say(part, { voice: 'rounded', pitch: 1.3, rate }))) return false;
  }
  return true;
}

// ---------- 索引 ----------
const STEPS = new Map(), QIDX = new Map();
const TONES = { a: 'āáǎà', o: 'ōóǒò', e: 'ēéěè', i: 'īíǐì', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
function toneBase(py) {
  let idx = -1, out = '';
  [...py].forEach((ch, i) => { for (const [v, t] of Object.entries(TONES)) if (t.includes(ch)) { idx = i; ch = v; } out += ch; });
  if (idx < 0) { idx = out.search(/[ae]/); if (idx < 0) idx = out.includes('ou') ? out.indexOf('o') : Math.max(...[...'iouü'].map(v => out.lastIndexOf(v))); }
  return { out, idx };
}
function withTone(b, t) { if (b.idx < 0) return b.out; const ch = b.out[b.idx]; return b.out.slice(0, b.idx) + (t ? TONES[ch][t - 1] : ch) + b.out.slice(b.idx + 1); }
function cardQ(it) {
  const [c, py, w, alt] = it, b = toneBase(py), set = new Set([py]), ds = [];
  if (alt) { const a = alt.split(' ')[0]; set.add(a); ds.push(a); }
  for (const t of shuffle([1, 2, 3, 4, 0])) { const v = withTone(b, t); if (!set.has(v)) { set.add(v); ds.push(v); } if (ds.length >= 2) break; }
  const o = shuffle([py, ...ds]);
  return { k: 'choice', big: c, q: `“${w}”里的“${c}”读什么？`, o, a: o.indexOf(py), ex: alt ? `“${c}”是多音字：在“${w}”里读 ${py}，另外还读 ${alt}。` : `“${c}”读 ${py}。`, py: true };
}
UNITS.forEach(u => u.lessons.forEach(l => l.steps.forEach(st => {
  const key = `${u.id}-${l.id}-${st.id}`; STEPS.set(key, { u, l, st });
  const add = (id, make) => QIDX.set(id, { u, l, st, make });
  if (st.type === 'quiz') st.qs.forEach((q, i) => add(`${key}-${i}`, () => ({ ...q })));
  if (st.type === 'cards') st.items.forEach(it => add(`${key}-c-${it[0]}`, () => cardQ(it)));
  if (st.type === 'dict') st.words.forEach((w, i) => add(`${key}-w-${i}`, () => ({ k: 'self', q: '看拼音，在本子上写词语', py: w[1], ans: w[0] })));
  if (st.type === 'recite') st.poems.forEach(pid => { const ps = l.steps.find(s => s.id === pid); if (ps) add(`${key}-p-${pid}`, () => ({ k: 'self', q: `在本子上默写《${ps.poem.t}》`, ans: ps.poem.lines.join('') })); });
})));
const makeQ = qid => { const e = QIDX.get(qid); return e ? { ...e.make(), qid } : null; };

// ---------- 进度 ----------
const sk = (u, l, st) => `${u.id}-${l.id}-${st.id}`;
const isDone = (u, l, st) => !!D['s_' + sk(u, l, st)]?.done;
const lesProg = (u, l) => ({ done: l.steps.filter(st => isDone(u, l, st)).length, total: l.steps.length });
function unitProg(u) { let done = 0, total = 0; u.lessons.forEach(l => { const p = lesProg(u, l); done += p.done; total += p.total; }); return { done, total, pct: total ? Math.round(done / total * 100) : 0 }; }
function nextStep(u) { for (const l of u.lessons) for (const st of l.steps) if (!isDone(u, l, st)) return { l, st }; return null; }
function quizScore(u, l) { const s = l.steps.filter(st => st.type === 'quiz').map(st => D['s_' + sk(u, l, st)]).filter(r => r?.tot); return s.length ? s.map(r => `${r.sc}/${r.tot}`).join('，') : ''; }
function record(qid, ok) {
  const id = 'm_' + qid, m = D[id];
  if (!ok) put(id, { n: (m?.n || 0) + 1, ok: 0, done: false });
  else if (m && !m.done) { const k = (m.ok || 0) + 1; put(id, { n: m.n, ok: k, done: k >= 2 }); }
}
function openMistakes() { return Object.keys(D).filter(k => k.startsWith('m_') && !D[k].done && QIDX.has(k.slice(2))).map(k => ({ qid: k.slice(2), ...D[k] })); }
function badge() { const b = document.getElementById('mcount'); if (!b) return; const n = openMistakes().length; b.hidden = !n; b.textContent = n; }

// ---------- 学习时长 ----------
let tKey = null, tAcc = 0, lastAct = Date.now();
['pointerdown', 'keydown'].forEach(e => addEventListener(e, () => { lastAct = Date.now(); }, true));
function commitTime(keep) {
  if (tKey && tAcc) { const a = tAcc; tAcc = 0; const t = 't_' + tKey, d = 'd_' + today(); put(t, { sec: (D[t]?.sec || 0) + a }); put(d, { sec: (D[d]?.sec || 0) + a }); }
  if (!keep) tKey = null;
}
setInterval(() => { if (tKey && document.visibilityState === 'visible' && Date.now() - lastAct < 180000) { tAcc += 15; if (tAcc >= 60) commitTime(true); } }, 15000);
addEventListener('pagehide', () => commitTime(true));

// ---------- 路由 ----------
let cur = null, lastStep = {}, lastShot = {};
const hot = cl?.hot;
hot?.snapshot?.(() => ({ ls: { ...lastStep } }));
function go(h) { if (location.hash.slice(1) === h) route(); else location.hash = h; }
document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); go(g.dataset.go); } });
addEventListener('hashchange', route);
function route() {
  stopSay(); commitTime(); cur?.cleanup?.(); cur = null;
  document.body.classList.remove('in-lesson'); $('#ai').hidden = true;
  window.scrollTo(0, 0); badge();
  const h = location.hash.slice(1) || 'home';
  if (h === 'mistakes') return mistakesView();
  if (h === 'parent') return parentView();
  const m = h.match(/^([a-z]+\d+)(?:-(l\d+|test))?$/), u = m && UNITS.find(x => x.id === m[1]);
  if (!u) return homeView();
  if (!m[2]) return unitView(u);
  if (m[2] === 'test') return testView(u);
  const l = u.lessons.find(x => x.id === m[2]);
  return l ? lessonView(u, l) : unitView(u);
}

// ---------- 首页 ----------
const ROAD = {
  yw: ['可爱的生灵', '寓言故事', '观察与发现', '中华传统文化', '大胆想象', '童年生活', '奇妙的世界', '有趣的故事'],
  sx: ['生活中的运动现象', '除数是一位数的除法', '长方形和正方形', '图形的面积', '数据的收集与整理', '年、月、日的秘密', '小数的初步认识', '复习与关联']
};
const SXN = ['一', '二', '三', '四', '五', '综合与实践', '六', '七'];
function homeView() {
  const subs = ['yw', 'sx'].map(s => UNITS.find(u => u.subj === s)).filter(Boolean);
  app.innerHTML = `<section class="hero">${subs.map(u => {
    const p = unitProg(u), nx = nextStep(u);
    return `<div class="sub ${u.subj}"><div><h2>${u.name}</h2><div class="unit">${u.title}　${esc(u.theme)}</div><div class="bar"><i style="width:${p.pct}%"></i></div><div class="small">已完成 ${p.done}/${p.total} 步</div><p class="next">${nx ? `下一步：${esc(nx.l.title)} · ${esc(nx.st.title)}` : '这个单元学完了，去做单元小测吧'}</p><div class="row"><button type="button" class="btn wh" data-go="${nx ? u.id + '-' + nx.l.id : u.id + '-test'}">${p.done ? '继续学习' : '开始学习'}</button><button type="button" class="btn" style="border-color:#fff;color:#fff;background:transparent" data-go="${u.id}">单元目录</button></div></div><div class="art">${F.ART[u.fig]}</div></div>`;
  }).join('')}</section>
  <section class="band"><h3>每天 15～20 分钟，这样预习</h3><div class="tips">
    <div class="tip"><b>听</b>先看汤圆老师的视频课，中途会考你一两道题。没听懂就点“上一句”再看一遍。</div>
    <div class="tip"><b>练</b>认字、跟着笔顺写字、听写词语、背古诗。数学看课本例题。</div>
    <div class="tip"><b>测</b>每课做小测。错的题自动进错题本，连对两次才算真会了。</div>
    <div class="tip"><b>问</b>写下不懂的问题，上课带着问题听。家长在“家长”页能看到。</div>
  </div></section>
  <section class="band"><h3>全册路线图</h3><div class="road">${['yw', 'sx'].map(s => `<ol class="${s}">${ROAD[s].map((t, i) => `<li class="${i === 0 ? 'on' : ''}">${s === 'yw' ? `第${'一二三四五六七八'[i]}单元` : (i === 5 ? SXN[i] : `第${SXN[i]}单元`)}　${t}<span>${i === 0 ? '已开放' : '待开放'}</span></li>`).join('')}</ol>`).join('')}</div>
  <p class="mute small">后面的单元，要先拿课本截图核对，核对完一个开放一个。</p></section>`;
}

// ---------- 单元目录 ----------
function unitView(u) {
  const t = D[`s_${u.id}-test`];
  app.innerHTML = `<section class="uhead ${u.subj}"><div><p class="small" style="margin:0 0 6px">${u.name} · 三年级下册</p><h1>${u.title}　${esc(u.theme)}</h1><ul>${u.intro.map(x => `<li>${esc(x)}</li>`).join('')}</ul><button type="button" class="btn wh" id="sayi">${I.spk}听老师说</button></div><div class="art">${F.ART[u.fig]}</div></section>
  <div class="lessons ${u.subj}">${u.lessons.map(l => { const p = lesProg(u, l), q = quizScore(u, l); return `<div class="les"><div class="ic">${F.ART[l.fig] || ''}</div><div><h3>${esc(l.title)}<span class="tag">${esc(l.kind)}</span></h3><div class="dots">${l.steps.map(st => `<i class="${isDone(u, l, st) ? 'd' : ''}" title="${esc(st.title)}"></i>`).join('')}</div><div class="small mute">${p.done}/${p.total} 步${q ? ' · 小测 ' + q : ''}</div></div><button type="button" class="btn ${p.done === p.total ? '' : 'pri'} go" data-go="${u.id}-${l.id}">${p.done === 0 ? '开始' : p.done === p.total ? '复习' : '继续'}</button></div>`; }).join('')}
  <div class="les"><div class="ic">${F.ART.star}</div><div><h3>${esc(u.test.title)}<span class="tag">100 分</span></h3><div class="small mute">${t?.h?.length ? '最近成绩：' + t.h.slice(-3).map(x => x.sc + ' 分').join('，') : '学完再测，像真正的单元卷一样'}</div></div><button type="button" class="btn go" data-go="${u.id}-test">去测试</button></div></div>`;
  $('#sayi').onclick = () => say(u.intro.join(''));
}

// ---------- 课 ----------
function lessonView(u, l) {
  document.body.classList.add('in-lesson');
  const key = `${u.id}-${l.id}`;
  let si = lastStep[key] ?? l.steps.findIndex(st => !isDone(u, l, st)); if (si < 0) si = 0;
  cur = { u, l, key, si }; tKey = key; aiSet(u, l);
  app.innerHTML = `<div class="${u.subj}"><div class="lhead"><button type="button" class="btn ghost" data-go="${u.id}">${I.back}目录</button><h1>${esc(l.title)}</h1></div><nav class="pills" id="pills" aria-label="学习步骤"></nav><section class="stage" id="stage"></section><div class="foot"><button type="button" class="btn ghost" id="prev">上一步</button><button type="button" class="btn pri" id="next">下一步</button></div></div>`;
  $('#prev').onclick = () => showStep(cur.si - 1);
  $('#next').onclick = () => showStep(cur.si + 1);
  $('#pills').onclick = e => { const b = e.target.closest('[data-step]'); if (b) showStep(+b.dataset.step); };
  showStep(si);
}
function pills() {
  const { u, l, si } = cur;
  $('#pills').innerHTML = l.steps.map((st, i) => `<button type="button" class="pill ${i === si ? 'on' : ''} ${isDone(u, l, st) ? 'd' : ''}" data-step="${i}">${isDone(u, l, st) ? I.ok : ''}${esc(st.title)}</button>`).join('');
  const on = $('#pills .on'); if (on) $('#pills').scrollLeft = on.offsetLeft - 40;
}
function showStep(i) {
  if (!cur) return;
  const { u, l } = cur;
  if (i < 0) return;
  if (i >= l.steps.length) { go(u.id); return; }
  stopSay(); cur.cleanup?.(); cur.cleanup = null;
  cur.si = i; lastStep[cur.key] = i;
  const st = l.steps[i]; cur.st = st; cur.sk = `${cur.key}-${st.id}`;
  pills();
  $('#prev').disabled = i === 0;
  $('#next').textContent = i === l.steps.length - 1 ? '完成本课' : '下一步';
  const box = $('#stage'); box.innerHTML = '';
  (VIEWS[st.type] || (() => {}))(box, st, u, l);
  const y = $('#pills').getBoundingClientRect().top + scrollY - 70; if (scrollY > y) window.scrollTo(0, y);
}
function markDone(extra = {}) { if (!cur?.sk) return; const id = 's_' + cur.sk; put(id, { ...(D[id] || {}), ...extra, done: true }); pills(); }
function saveStep(extra) { if (!cur?.sk) return; const id = 's_' + cur.sk; put(id, { ...(D[id] || {}), ...extra }); }

const ruby = (s, rb = {}) => [...s].map(ch => rb[ch] ? `<ruby>${ch}<rt>${rb[ch]}</rt></ruby>` : esc(ch)).join('');
const PUN = /[，。？！、；：]/;
const tzg = '<svg class="grid" viewBox="0 0 100 100" aria-hidden="true"><rect x="1" y="1" width="98" height="98" fill="none" stroke="#e0452b" stroke-width="1.5"/><path d="M50 1V99M1 50H99" stroke="#e0452b" stroke-width=".7" stroke-dasharray="3 3"/></svg>';
const boxes = (s, show) => `<div class="boxes">${[...s].map(ch => PUN.test(ch) ? `<span class="p">${ch}</span>` : `<span>${show ? esc(ch) : ''}</span>`).join('')}</div>`;

const VIEWS = {
  talk(box, st) {
    box.innerHTML = `<div class="talk"><div class="pic">${st.anim ? '<div id="anim" style="width:100%"></div>' : (F.ART[st.fig] || '')}</div><div><div class="who">${F.ty('talk')}汤圆老师讲</div><ol class="lines">${st.lines.map((ln, i) => `<li data-i="${i}">${esc(txt(ln))}</li>`).join('')}</ol><div class="row"><button type="button" class="btn pri" id="play"></button><button type="button" class="btn ghost" id="pv">上一句</button><button type="button" class="btn ghost" id="nx">下一句</button></div><p class="small mute">点任何一句，可以单独再听一遍。${st.anim ? '动画下面的按钮也可以自己点着玩。' : ''}</p></div></div>`;
    const an = st.anim ? F.ANIM[st.anim]($('#anim', box)) : null;
    const lis = [...box.querySelectorAll('.lines li')], n = st.lines.length;
    let i = 0, playing = false;
    const setBtn = () => { $('#play', box).innerHTML = playing ? I.pause + '暂停' : I.play + (i >= n - 1 && isDone(cur.u, cur.l, st) ? '从头再听' : '播放讲解'); };
    async function line(k, speak) {
      if (k < 0 || k >= n || cur?.st !== st) return;
      i = k; lis.forEach((li, j) => { li.classList.toggle('on', j === k); li.classList.toggle('past', j < k); });
      lis[k].scrollIntoView({ block: 'nearest' });
      const ln = st.lines[k]; if (an && ln.act) an.run(ln.act);
      if (k === n - 1) markDone();
      if (!speak) return;
      const ok = await say(txt(ln));
      if (!ok || !playing || cur?.st !== st) return;
      if (k < n - 1) { await sleep(500); if (playing && cur?.st === st) line(k + 1, true); } else { playing = false; setBtn(); }
    }
    $('#play', box).onclick = () => { if (playing) { playing = false; stopSay(); setBtn(); return; } playing = true; const s = (i >= n - 1) ? 0 : i; setBtn(); line(s, true); };
    $('#nx', box).onclick = () => { playing = false; setBtn(); line(Math.min(i + 1, n - 1), true); };
    $('#pv', box).onclick = () => { playing = false; setBtn(); line(Math.max(i - 1, 0), true); };
    lis.forEach((li, j) => { li.onclick = () => { playing = false; setBtn(); line(j, true); }; });
    lis[0].classList.add('on'); setBtn();
    cur.cleanup = () => { playing = false; };
  },

  video(box, st, u, l) {
    const shots = (window.VIDEOS || {})[st.src] || [];
    const n = shots.length; if (!n) { box.innerHTML = '<p class="mute">这节视频课还没做好。</p>'; return; }
    const chs = []; let vi = -1;
    const vis = shots.map((s, k) => { if (s.c && (!chs.length || chs[chs.length - 1].c !== s.c)) chs.push({ c: s.c, i: k }); if (s.v) vi = k; return s.q ? -1 : vi; });
    const chOf = k => { let c = chs[0]; chs.forEach(x => { if (x.i <= k) c = x; }); return c; };
    const mins = Math.max(1, Math.round(shots.reduce((a, s) => a + (s.s || s.q || '').length + (s.r || '').length, 0) / 4 / 60));
    box.innerHTML = `<div class="vwrap"><div class="vstage ${u.subj}" id="vs"><div class="vboard"><div id="vb"></div></div><div class="vty">${F.ty('v' + Date.now())}</div><div class="vsub" id="vsub"></div>
      <div class="vcover" id="vc"><div class="vct"><div class="vcty">${F.ty('c' + Date.now(), 'happy')}</div><span>汤圆老师讲</span><b>${esc(l.title)}</b><span>约 ${mins} 分钟 · ${chs.map(c => esc(c.c)).join(' · ')}</span></div><button type="button" class="vbig" id="v0" aria-label="播放">${I.play}</button></div></div>
      <div class="vbar"><button type="button" class="iconbtn" id="vpp" aria-label="播放或暂停"></button><button type="button" class="iconbtn" id="vpv" aria-label="上一句">${I.back}</button><button type="button" class="iconbtn" id="vnx" aria-label="下一句"><span style="transform:scaleX(-1);display:inline-grid">${I.back}</span></button><div class="vprog" id="vpg">${shots.map((s, k) => `<i data-k="${k}" class="${k && chs.some(c => c.i === k) ? 'cut' : ''}"></i>`).join('')}</div><button type="button" class="iconbtn vtx" id="vsp">1 倍</button><button type="button" class="iconbtn vtx" id="vcc">字幕</button><button type="button" class="iconbtn vtx" id="vfs" hidden>全屏</button></div>
      <div class="pills" id="vch">${chs.map(c => `<button type="button" class="pill" data-k="${c.i}">${esc(c.c)}</button>`).join('')}</div>
      <p class="small mute">看不清、没听懂，就点“上一句”再听一遍；点下面的段落可以直接跳过去。</p></div>`;
    const stage = $('#vs', box), board = $('#vb', box), sub = $('#vsub', box), tyEl = stage.querySelector('.ty');
    let k = 0, playing = false, gen = 0, shown = null, anim = null, animMode = '', rate = 1;
    const face = f => { tyEl.setAttribute('class', 'ty f-' + (f || 'smile')); };
    const talk = on => stage.classList.toggle('talking', on);
    const poemStep = id => l.steps.find(x => x.id === id);
    const mark = (s, hl = []) => { let h = esc(s); hl.forEach(w => { h = h.split(esc(w)).join(`<mark>${esc(w)}</mark>`); }); return h; };
    const VH = {
      title: v => `<div class="v-title"><h3>${esc(v.a)}</h3>${v.b ? `<p>${esc(v.b)}</p>` : ''}</div>`,
      art: v => `<div class="v-art">${F.ART[v.a] || ''}</div>`,
      poem: v => { const P = poemStep(v.p).poem; return `<div class="v-poem"><h4>${esc(P.t)}</h4><div class="au">${esc(P.a)}</div>${P.lines.map(x => `<p>${mark(x, v.hl)}</p>`).join('')}</div>`; },
      big: v => `<div class="v-big"><div class="zi ${[...v.a].length > 4 ? 's' : [...v.a].length > 2 ? 'm' : ''}">${esc(v.a)}</div>${v.b ? `<div class="py">${esc(v.b)}</div>` : ''}${v.c ? `<div class="nt">${esc(v.c)}</div>` : ''}</div>`,
      cards: v => `<div class="v-cards">${v.items.map(([a, b, c]) => `<div class="cd"><div class="a ${[...a].length > 2 ? 's' : ''}">${esc(a)}</div><div class="b">${esc(b)}</div>${c ? `<div class="c">${esc(c)}</div>` : ''}</div>`).join('')}</div>`,
      list: v => `<div class="v-list">${v.a ? `<h4>${esc(v.a)}</h4>` : ''}<ul>${v.items.map((x, j) => `<li style="animation-delay:${j * .35}s">${esc(x)}</li>`).join('')}</ul></div>`,
      flow: v => `<div class="v-flow">${v.items.map((x, j) => `${j ? '<b>→</b>' : ''}<span style="animation-delay:${j * .5}s">${esc(x)}</span>`).join('')}</div>`,
      vs: v => `<div class="v-vs"><div class="ok"><i>√ 对</i><b>${esc(v.ok[0])}</b><span>${esc(v.ok[1])}</span></div><div class="no"><i>× 错</i><b>${esc(v.no[0])}</b><span>${esc(v.no[1])}</span></div></div>`,
      shapes: v => `<div class="v-shapes">${v.items.map(([s, t]) => `<div>${F.shape(s)}<span>${esc(t)}</span></div>`).join('')}</div>`,
      anim: () => '<div class="v-anim"></div>',
      sum: v => `<div class="v-sum"><h4>知识小结</h4><ul>${v.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`
    };
    function showV(j) {
      if (j < 0) return;
      const v = shots[j].v, pv = shown != null && shown >= 0 ? shots[shown].v : null;
      if (shown === j) return;
      if (v.t === 'anim' && pv?.t === 'anim' && pv.a === v.a && anim) { if (v.m && v.m !== animMode) { animMode = v.m; anim.run(v.m); } shown = j; return; }
      if (v.t === 'poem' && pv?.t === 'poem' && pv.p === v.p) { board.querySelector('.v-poem').outerHTML = VH.poem(v); shown = j; return; }
      board.innerHTML = `<div class="vin">${VH[v.t](v)}</div>`; shown = j; anim = null; animMode = '';
      if (v.t === 'anim') { anim = F.ANIM[v.a](board.querySelector('.v-anim')); if (v.m) { animMode = v.m; anim.run(v.m); } }
    }
    function ui() {
      box.querySelectorAll('#vpg i').forEach((x, j) => x.classList.toggle('on', j <= k));
      const c = chOf(k); box.querySelectorAll('#vch .pill').forEach(b => b.classList.toggle('on', +b.dataset.k === c.i));
      $('#vpp', box).innerHTML = playing ? I.pause : I.play;
    }
    async function ask(s, g) {
      shown = -1; anim = null;
      board.innerHTML = `<div class="vin"><div class="v-q"><div class="t">考考你</div><p>${esc(s.q)}</p><div class="o">${s.o.map((o, j) => `<button type="button" data-j="${j}">${esc(o)}</button>`).join('')}</div></div></div>`;
      sub.textContent = s.q; face('think');
      const pick = new Promise(res => { board.querySelector('.o').onclick = e => { const b = e.target.closest('[data-j]'); if (b) res(+b.dataset.j); }; });
      talk(true); tySay(s.q, rate).then(() => talk(false));
      const j = await pick; if (g !== gen) return false;
      const ok = j === s.a;
      board.querySelectorAll('.o button').forEach((b, x) => { b.disabled = true; if (x === s.a) b.classList.add('right'); else if (x === j) b.classList.add('wrong'); });
      face(ok ? 'happy' : 'wow');
      const reply = ok ? (s.r || '答对了！') : `正确答案是“${s.o[s.a]}”。${s.w || ''}`;
      sub.textContent = reply; talk(true); const r = await tySay(s.rs && ok ? s.rs : reply, rate); talk(false);
      return r && g === gen;
    }
    async function play(j) {
      const g = ++gen; stopSay(); talk(false);
      if (j >= n) { end(); return; }
      k = j; lastShot[st.src] = k; ui();
      const s = shots[j];
      let ok;
      if (s.q) ok = await ask(s, g);
      else {
        showV(vis[j]); face(s.f); sub.textContent = s.s;
        talk(true); ok = await tySay(s.sp || s.s, rate); if (g === gen) talk(false);
      }
      if (g !== gen) return;
      if (!ok) { playing = false; ui(); return; }
      if (!playing) return;
      await sleep(550 / rate); if (g !== gen || !playing) return;
      play(j + 1);
    }
    function end() {
      playing = false; ui(); markDone(); face('happy'); talk(false);
      box.querySelectorAll('#vpg i').forEach(x => x.classList.add('on'));
      const cv = $('#vc', box); cv.hidden = false;
      cv.innerHTML = `<div class="vct"><b>看完啦！</b><span>不懂的地方，点下面的段落再看一遍。</span></div><div class="row" style="justify-content:center"><button type="button" class="btn" id="vre">从头再看</button><button type="button" class="btn pri" id="vgo">下一步</button></div>`;
      $('#vre', box).onclick = () => { cv.hidden = true; playing = true; play(0); };
      $('#vgo', box).onclick = () => showStep(cur.si + 1);
      say('看完啦！', { voice: 'rounded', pitch: 1.3 });
    }
    const start = j => { $('#vc', box).hidden = true; playing = true; play(j); };
    $('#v0', box).onclick = () => start(lastShot[st.src] || 0);
    $('#vpp', box).onclick = () => { if (!$('#vc', box).hidden) return start(lastShot[st.src] || 0); if (playing) { playing = false; gen++; stopSay(); talk(false); ui(); } else { playing = true; play(k); } };
    $('#vpv', box).onclick = () => { $('#vc', box).hidden = true; playing = true; play(Math.max(0, k - 1)); };
    $('#vnx', box).onclick = () => { $('#vc', box).hidden = true; playing = true; play(Math.min(n - 1, k + 1)); };
    $('#vpg', box).onclick = e => { const x = e.target.closest('[data-k]'); if (x) { $('#vc', box).hidden = true; playing = true; play(+x.dataset.k); } };
    $('#vch', box).onclick = e => { const x = e.target.closest('[data-k]'); if (x) { $('#vc', box).hidden = true; playing = true; play(+x.dataset.k); } };
    $('#vsp', box).onclick = e => { rate = rate === 1 ? 1.25 : rate === 1.25 ? .8 : 1; e.currentTarget.textContent = (rate === 1 ? '1' : rate) + ' 倍'; };
    $('#vcc', box).onclick = e => { e.currentTarget.classList.toggle('off', stage.classList.toggle('nocc')); };
    const fs = stage.requestFullscreen || stage.webkitRequestFullscreen;
    if (fs) { $('#vfs', box).hidden = false; $('#vfs', box).onclick = () => { if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document); else try { const r = fs.call(stage); r?.catch?.(() => {}); } catch (e) {} }; }
    stage.addEventListener('click', e => { if (e.target.closest('button,.v-anim,.v-q')) return; if (!$('#vc', box).hidden) return; $('#vpp', box).click(); });
    k = lastShot[st.src] || 0;
    const first = vis.find(x => x >= 0); showV(vis[k] >= 0 ? vis[k] : first); sub.textContent = shots[k].s || shots[k].q || ''; ui();
    cur.cleanup = () => { gen++; playing = false; talk(false); };
  },

  poem(box, st) {
    let lv = 0;
    const P = st.poem;
    const lineHTML = s => { let j = -1; return [...s].map(ch => { if (PUN.test(ch)) return esc(ch); j++; const h = lv === 1 ? j % 2 === 1 : lv === 2 ? j > 0 : lv === 3; const c = P.rb[ch] ? `<ruby>${ch}<rt>${P.rb[ch]}</rt></ruby>` : esc(ch); return h ? `<span class="hid">${c}</span>` : c; }).join(''); };
    const draw = () => {
      box.innerHTML = `<div class="poem"><div><div class="pcard"><h3>${ruby(P.t, P.rb)}</h3><div class="au">${ruby(P.a, P.rb)}</div>${P.lines.map(s => `<p>${lineHTML(s)}</p>`).join('')}</div><div class="row" style="margin-top:12px;justify-content:center"><button type="button" class="btn pri" id="rd">${I.spk}朗读</button><button type="button" class="btn" id="hd">${['背一背：遮住一半', '再难一点：只留开头', '挑战：全部遮住', '全部显示'][lv]}</button></div>${lv ? '<p class="small mute" style="text-align:center">先背，背不出来就点一下灰色的格子看看。</p>' : ''}</div>
      <div><div class="box"><h4>注释</h4><dl class="notes">${st.notes.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl></div><div class="box"><h4>诗意</h4>${st.mean.map(x => `<p style="margin:4px 0">${esc(x)}</p>`).join('')}</div><div class="box"><h4>想象画面</h4><p style="margin:0">${esc(st.scene)}</p></div>
      <div class="row">${isDone(cur.u, cur.l, st) ? `<span class="done-note">${I.ok}已经读熟了</span>` : '<button type="button" class="btn pri" id="ok">我读熟了</button>'}</div></div></div>`;
      $('#rd', box).onclick = () => say(`${P.t}。${P.lines.join('')}`);
      $('#hd', box).onclick = () => { lv = (lv + 1) % 4; draw(); };
      $('#ok', box)?.addEventListener('click', () => { markDone(); draw(); });
      box.querySelectorAll('.hid').forEach(h => { h.onclick = () => h.classList.remove('hid'); });
    };
    draw();
  },

  cards(box, st) {
    box.innerHTML = `<h2>会认字</h2><p class="mute">点字卡听读音。认熟了就把拼音藏起来自己读，再做认读检测。蓝色标签是多音字。</p><div class="row" style="margin-bottom:12px"><button type="button" class="btn" id="tg">藏起拼音</button><button type="button" class="btn pri" id="ck">认读检测</button></div><div class="cards" id="cs">${st.items.map(([c, py, w, alt], i) => `<button type="button" class="cz" data-i="${i}"><div class="py">${py}</div><div class="zi">${c}</div><div class="w">${esc(w)}</div>${alt ? `<span class="poly">多音字 · ${esc(alt)}</span>` : ''}</button>`).join('')}</div>`;
    $('#tg', box).onclick = e => { const on = $('#cs', box).classList.toggle('nopy'); e.currentTarget.textContent = on ? '显示拼音' : '藏起拼音'; };
    $('#cs', box).onclick = e => { const b = e.target.closest('.cz'); if (!b) return; const [c, , w] = st.items[+b.dataset.i]; say(`${w}的${c}`); };
    $('#ck', box).onclick = () => runQuiz(box, shuffle(st.items).map(it => ({ ...cardQ(it), qid: `${cur.sk}-c-${it[0]}` })), { title: '认读检测', onDone: r => markDone({ sc: r.right, tot: r.total }), onFin: () => VIEWS.cards(box, st) });
  },

  write(box, st) {
    let k = 0, writer = null;
    const got = () => new Set(D['s_' + cur.sk]?.w || []);
    const draw = () => {
      const [ch, py, w, tip] = st.items[k], g = got();
      box.innerHTML = `<h2>会写字</h2><div class="zl">${st.items.map((it, i) => `<button type="button" data-k="${i}" class="${i === k ? 'on' : ''} ${g.has(it[0]) ? 'd' : ''}" aria-label="${it[0]}">${it[0]}</button>`).join('')}</div>
      <div class="wr"><div class="tzg" id="tz"></div><div><div class="wr-hd"><span class="wr-py">${py}</span><div class="wr-wd"><span class="wr-lb">组词</span>${w.split('、').map(x => `<span class="wr-tag">${esc(x.trim())}</span>`).join('')}</div></div><div class="box">${esc(tip)}</div><div class="row"><button type="button" class="btn" id="an">${I.play}看笔顺</button><button type="button" class="btn pri" id="qz">跟我写</button><button type="button" class="btn ghost" id="nc">下一个字</button></div><p id="wm" class="big" aria-live="polite"></p><p class="small mute">先看笔顺，再用手指在格子里一笔一笔写。写错了会提示。最后在本子上再写 3 遍。</p></div></div>
      <p class="mute small">已经跟写 ${g.size}/${st.items.length} 个字。${isDone(cur.u, cur.l, st) ? '' : '<button type="button" class="btn ghost" id="pd">我在本子上都写好了</button>'}</p>`;
      const tz = $('#tz', box), size = Math.max(200, Math.min(300, box.clientWidth - 40));
      tz.style.width = tz.style.height = size + 'px';
      tz.innerHTML = tzg + `<div id="hw" style="width:${size}px;height:${size}px"></div>`;
      writer = null;
      mountWriter($('#hw', box), ch, size).then(wr => { if (cur?.st !== st) return; writer = wr; if (wr) wr.animateCharacter(); else $('#wm', box).textContent = '笔顺动画没加载出来，先照着课本写。'; });
      say(`${w}的${ch}`);
      box.querySelector('.zl').onclick = e => { const b = e.target.closest('[data-k]'); if (b) { k = +b.dataset.k; draw(); } };
      $('#an', box).onclick = () => writer?.animateCharacter();
      $('#nc', box).onclick = () => { k = (k + 1) % st.items.length; draw(); };
      $('#pd', box)?.addEventListener('click', () => { markDone({ paper: true }); draw(); });
      $('#qz', box).onclick = () => {
        if (!writer) return;
        $('#wm', box).textContent = '照着格子里的字，一笔一笔写。';
        writer.quiz({ onComplete: ({ totalMistakes }) => {
          const g2 = got(); g2.add(ch); saveStep({ w: [...g2] });
          if (g2.size >= st.items.length) markDone({ w: [...g2] });
          $('#wm', box).textContent = totalMistakes ? `写完了！有 ${totalMistakes} 笔没写对，再写一次吧。` : '一笔都没错，真棒！';
          box.querySelector(`.zl [data-k="${k}"]`)?.classList.add('d');
        } });
      };
    };
    draw();
  },

  dict(box, st) {
    const W = st.words, n = W.length; let mode = 'listen', k = 0, wrong = new Set();
    const write = () => {
      const [w, py] = W[k];
      box.innerHTML = `<h2>听写词语</h2><div class="row"><button type="button" class="pill ${mode === 'listen' ? 'on' : ''}" data-m="listen">听写</button><button type="button" class="pill ${mode === 'py' ? 'on' : ''}" data-m="py">看拼音写词语</button></div>
      <div class="dbig"><p class="mute" style="margin:0">第 ${k + 1} / ${n} 个</p>${mode === 'listen' ? `<button type="button" class="btn pri" id="rp">${I.spk}再听一遍</button>` : `<div class="py">${py}</div>`}${boxes(w, false)}</div>
      <div class="row" style="justify-content:center"><button type="button" class="btn ghost" id="wp" ${k ? '' : 'disabled'}>上一个</button><button type="button" class="btn pri" id="wn">${k < n - 1 ? '下一个' : '写完了，对答案'}</button></div><p class="small mute" style="text-align:center">准备好本子和笔，一个词写一个。</p>`;
      box.querySelectorAll('[data-m]').forEach(b => { b.onclick = () => { mode = b.dataset.m; write(); }; });
      $('#rp', box)?.addEventListener('click', () => say(`${w}。${w}`));
      $('#wp', box).onclick = () => { k--; write(); };
      $('#wn', box).onclick = () => { if (k < n - 1) { k++; write(); } else check(); };
      if (mode === 'listen') say(`${w}。${w}`);
    };
    const check = () => {
      box.innerHTML = `<h2>对答案</h2><p>对照本子，写错的词点一下，变成红色。</p><div class="wlist">${W.map(([w, py], i) => `<button type="button" data-w="${i}" class="${wrong.has(i) ? 'x' : ''}">${esc(w)}<small>${py}</small></button>`).join('')}</div><div class="row" style="margin-top:14px"><button type="button" class="btn pri" id="sb">对好了</button></div>`;
      box.querySelector('.wlist').onclick = e => { const b = e.target.closest('[data-w]'); if (!b) return; const i = +b.dataset.w; wrong.has(i) ? wrong.delete(i) : wrong.add(i); b.classList.toggle('x'); };
      $('#sb', box).onclick = () => {
        W.forEach((_, i) => record(`${cur.sk}-w-${i}`, !wrong.has(i)));
        markDone({ sc: n - wrong.size, tot: n });
        box.innerHTML = `<div class="score"><div class="n">${n - wrong.size}/${n}</div><p>${wrong.size ? `写错的 ${wrong.size} 个词已放进错题本：${[...wrong].map(i => esc(W[i][0])).join('、')}。每个在本子上再写 3 遍。` : '全对了，太棒了！'}</p></div><div class="row" style="justify-content:center"><button type="button" class="btn" id="ag">再听写一遍</button><button type="button" class="btn pri" id="nx2">下一步</button></div>`;
        $('#ag', box).onclick = () => { k = 0; wrong = new Set(); write(); };
        $('#nx2', box).onclick = () => showStep(cur.si + 1);
      };
    };
    write();
  },

  recite(box, st, u, l) {
    const ps = st.poems.map(id => l.steps.find(s => s.id === id)).filter(Boolean);
    const draw = (reveal) => {
      const r = D['s_' + cur.sk] || {}, b = new Set(r.b || []);
      box.innerHTML = `<h2>${esc(st.title)}</h2><p class="mute">背给爸爸妈妈听，背对了就打勾。${st.must ? '标着“要默写”的，在本子上默写，再对答案。' : ''}</p>${ps.map(p => `<div class="box"><h4>《${esc(p.poem.t)}》${esc(p.poem.a)}${p.id === st.must ? '<span class="tag">要默写</span>' : ''}</h4>
        <div class="checks"><label><input type="checkbox" data-b="${p.id}" ${b.has(p.id) ? 'checked' : ''}>我背给家长听了，一个字都没错</label></div>
        ${p.id === st.must ? `<div style="display:grid;gap:6px;margin:8px 0">${p.poem.lines.map(s => boxes(s, reveal)).join('')}</div>${reveal ? `<div class="row"><button type="button" class="btn pri" data-mx="1">全写对了</button><button type="button" class="btn" data-mx="0">有写错的</button>${r.mx ? `<span class="mute">上次：${r.mx === 'ok' ? '全对' : '有错'}</span>` : ''}</div>` : '<button type="button" class="btn pri" id="rv">写好了，对答案</button>'}` : ''}</div>`).join('')}`;
      box.querySelectorAll('[data-b]').forEach(c => { c.onchange = () => { const s = new Set((D['s_' + cur.sk] || {}).b || []); c.checked ? s.add(c.dataset.b) : s.delete(c.dataset.b); saveStep({ b: [...s] }); fin(); }; });
      $('#rv', box)?.addEventListener('click', () => draw(true));
      box.querySelectorAll('[data-mx]').forEach(x => { x.onclick = () => { const ok = x.dataset.mx === '1'; record(`${cur.sk}-p-${st.must}`, ok); saveStep({ mx: ok ? 'ok' : 'no' }); fin(); draw(false); }; });
    };
    const fin = () => { const r = D['s_' + cur.sk] || {}; if (ps.every(p => (r.b || []).includes(p.id)) && (!st.must || r.mx)) markDone(); };
    draw(false);
  },

  quiz(box, st) {
    const r = D['s_' + cur.sk];
    box.innerHTML = `<h2>${esc(st.title)}</h2><p class="big">${st.qs.length} 道题，每做一道马上知道对错，还有讲解。</p><p class="mute">做错的题会自动放进错题本。</p>${r?.tot ? `<p>上次成绩：<b>${r.sc}/${r.tot}</b></p>` : ''}<button type="button" class="btn pri" id="go">开始做题</button>`;
    $('#go', box).onclick = () => runQuiz(box, st.qs.map((q, i) => ({ ...q, qid: `${cur.sk}-${i}` })), { title: st.title, onDone: res => markDone({ sc: res.right, tot: res.total }) });
  },

  open(box, st) {
    const nid = 'n_' + cur.sk, n = D[nid] || {};
    box.innerHTML = `<h2>${esc(st.title)}</h2><p class="qq" style="font-size:19px">${esc(st.prompt)}</p><textarea id="ot" placeholder="写在这里，也可以先写在本子上再抄过来">${esc(n.v || '')}</textarea>
    <div class="row" style="margin-top:10px"><button type="button" class="btn pri ai-only" id="ar">请老师点评</button><button type="button" class="btn" id="sv">写好了</button><button type="button" class="btn ghost" id="sx">看看范例</button></div><div id="fbx">${n.fb ? `<div class="fb ok">${esc(n.fb)}</div>` : ''}</div><div class="box" id="exb" hidden><h4>范例</h4><p style="margin:0">${esc(st.sample)}</p></div><div class="box"><h4>写完自己检查</h4><ul style="margin:0;padding-left:20px">${st.rubric.split('；').map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`;
    const ta = $('#ot', box); let t0;
    ta.oninput = () => { clearTimeout(t0); t0 = setTimeout(() => put(nid, { ...(D[nid] || {}), v: ta.value }), 600); };
    $('#sx', box).onclick = () => { $('#exb', box).hidden = false; };
    $('#sv', box).onclick = () => { if (ta.value.trim().length < 5) { $('#fbx', box).innerHTML = '<div class="fb no">再多写几句吧。</div>'; return; } put(nid, { ...(D[nid] || {}), v: ta.value }); markDone(); $('#fbx', box).innerHTML = '<div class="fb ok">保存好了！对照下面的要点再读一遍，改一改。</div>'; };
    $('#ar', box).onclick = async () => {
      const v = ta.value.trim(); if (v.length < 5) { $('#fbx', box).innerHTML = '<div class="fb no">先写几句，老师再看。</div>'; return; }
      put(nid, { ...(D[nid] || {}), v });
      const out = $('#fbx', box); out.innerHTML = '<div class="fb">老师正在看……</div>';
      const prompt = `你是一位温和、专业的小学三年级语文老师，在批改学生的小练笔。\n题目要求：${st.prompt}\n评价要点：${st.rubric}\n学生写的：${v}\n\n请用三年级学生能看懂的话回复，不超过150字，分三行：\n优点：（具体指出一处写得好的地方）\n建议：（只提一条最重要、最具体的修改建议；有错别字或标点错误要指出来）\n示范：（把学生的一句话改得更好）\n不要用表情符号，不要用 Markdown 格式。`;
      const fb = await aiOnce(prompt, t => { out.firstChild.textContent = t; });
      if (fb) { put(nid, { ...(D[nid] || {}), v, fb }); markDone(); out.innerHTML = `<div class="fb ok"></div>`; out.firstChild.textContent = fb; }
      else out.innerHTML = '<div class="fb no">老师现在连不上，先对照下面的要点自己检查。</div>';
    };
  },

  ask(box, st) {
    const nid = 'n_' + cur.sk, n = D[nid] || {};
    box.innerHTML = `<h2>我的问题</h2><p class="big">读完了，你还有什么不懂的地方？写下来。上课的时候带着问题听${'<span class="ai-only-t">，也可以现在问问老师</span>'}。</p><textarea id="qt" placeholder="比如：为什么说“冒”字用得好？">${esc(n.v || '')}</textarea><div class="row" style="margin-top:10px"><button type="button" class="btn pri" id="sv">记下来</button><button type="button" class="btn ai-only" id="aq">现在问老师</button><button type="button" class="btn ghost" id="no">都懂了</button></div><p id="am" class="mute"></p>`;
    const ta = $('#qt', box);
    $('#sv', box).onclick = () => { if (!ta.value.trim()) return; put(nid, { v: ta.value.trim() }); markDone(); $('#am', box).textContent = '记好了，家长在“家长”页也能看到。'; };
    $('#no', box).onclick = () => { markDone({ none: true }); $('#am', box).textContent = '好的！'; };
    $('#aq', box).onclick = () => { const v = ta.value.trim(); if (v) { put(nid, { v }); markDone(); } openAI(v); };
  },

  record(box, st) {
    const nid = 'n_' + cur.sk, f = D[nid]?.f || {};
    box.innerHTML = `<h2>植物记录卡</h2><p class="mute">先去看一看、摸一摸、闻一闻你的植物朋友，再填。</p><div class="fields">${st.fields.map((k, i) => `<label>${k}<input class="fill" id="rf${i}" value="${esc(f[k] || '')}"></label>`).join('')}</div><div class="row" style="margin-top:12px"><button type="button" class="btn pri" id="sv">保存记录卡</button><button type="button" class="btn ai-only" id="ar">请老师看看</button></div><div id="fbx">${D[nid]?.fb ? `<div class="fb ok">${esc(D[nid].fb)}</div>` : ''}</div>`;
    const read = () => Object.fromEntries(st.fields.map((k, i) => [k, $('#rf' + i, box).value.trim()]));
    $('#sv', box).onclick = () => { const v = read(); put(nid, { ...(D[nid] || {}), f: v }); const nOk = Object.values(v).filter(Boolean).length; if (nOk >= 3) { markDone(); $('#fbx', box).innerHTML = '<div class="fb ok">记录卡保存好了，下一步用它写一段话。</div>'; } else $('#fbx', box).innerHTML = '<div class="fb no">至少填好 3 栏。</div>'; };
    $('#ar', box).onclick = async () => {
      const v = read(); put(nid, { ...(D[nid] || {}), f: v });
      const out = $('#fbx', box); out.innerHTML = '<div class="fb">老师正在看……</div>';
      const fb = await aiOnce(`你是一位温和的小学三年级语文老师。学生为习作《我的植物朋友》做了观察记录卡：\n${st.fields.map(k => `${k}：${v[k] || '（没填）'}`).join('\n')}\n请用三年级学生能看懂的话，不超过100字：先夸一处观察得仔细的地方，再提一个可以继续观察的问题（比如摸上去什么感觉、叶子的形状像什么）。不要用表情符号，不要用 Markdown。`, t => { out.firstChild.textContent = t; });
      if (fb) { put(nid, { ...(D[nid] || {}), f: v, fb }); out.innerHTML = '<div class="fb ok"></div>'; out.firstChild.textContent = fb; } else out.innerHTML = '<div class="fb no">老师现在连不上，先自己再观察一次。</div>';
    };
  },

  read(box, st, u) {
    const yw = u.subj === 'yw';
    const checks = st.checks || (yw ? ['读了第 1 遍', '读了第 2 遍', '读了第 3 遍', '在课本上标好了自然段序号'] : ['看完了例题', '用自己的话说了一遍', '试着做了“做一做”，不会的做了记号']);
    const ev = yw && st.id === 'read' ? ['读正确了，没有读错字', '读流利了，不结巴', '读出了感情'] : [];
    const r = D['s_' + cur.sk] || {}, c = r.c || [], e = r.e || [];
    box.innerHTML = `<h2>${esc(st.title)}</h2><p class="big">${esc(st.task)}</p><div class="checks">${checks.map((t, i) => `<label><input type="checkbox" data-c="${i}" ${c[i] ? 'checked' : ''}>${esc(t)}</label>`).join('')}</div>${ev.length ? `<h3 style="font-size:19px;margin-top:16px">自己评一评</h3><div class="checks">${ev.map((t, i) => `<label><input type="checkbox" data-e="${i}" ${e[i] ? 'checked' : ''}>${esc(t)}</label>`).join('')}</div>` : ''}<p id="rm" class="done-note">${r.done ? I.ok + '完成了' : ''}</p>`;
    box.onchange = () => {
      const cc = checks.map((_, i) => !!$(`[data-c="${i}"]`, box)?.checked), ee = ev.map((_, i) => !!$(`[data-e="${i}"]`, box)?.checked);
      if (cc.every(Boolean)) { markDone({ c: cc, e: ee }); $('#rm', box).innerHTML = I.ok + '完成了'; } else saveStep({ c: cc, e: ee });
    };
  }
};

// ---------- 写字 ----------
let HWP = null, SP = null;
const loadHW = () => HWP ||= new Promise((res, rej) => { if (window.HanziWriter) return res(window.HanziWriter); const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/hanzi-writer@3.7.2/dist/hanzi-writer.min.js'; s.onload = () => res(window.HanziWriter); s.onerror = () => { HWP = null; rej(new Error('load')); }; document.head.append(s); });
const strokes = () => SP ||= fetch('content/strokes.json').then(r => r.json()).catch(() => { SP = null; return {}; });
function probe(css) { const d = document.createElement('div'); d.style.color = css; document.body.append(d); const c = getComputedStyle(d).color; d.remove(); return c; }
async function mountWriter(el, ch, size) {
  try {
    const [HW, data] = await Promise.all([loadHW(), strokes()]);
    if (!data[ch] || !el.isConnected) throw new Error('no data');
    return HW.create(el, ch, { width: size, height: size, padding: 14, showOutline: true, strokeColor: probe('var(--ink)'), outlineColor: probe('var(--line)'), radicalColor: '#e0452b', drawingColor: '#1d6fe0', highlightColor: '#ffc83d', strokeAnimationSpeed: 1, delayBetweenStrokes: 300, showHintAfterMisses: 2, charDataLoader: (c, ok) => ok(data[c]) });
  } catch (e) {
    if (el.isConnected) el.innerHTML = `<div style="font-size:${Math.round(size * .7)}px;line-height:${size}px;text-align:center">${esc(ch)}</div>`;
    return null;
  }
}

// ---------- 做题 ----------
const optText = o => typeof o === 'string' ? o : (o.l || '');
const optHTML = o => typeof o === 'string' ? `<span>${esc(o)}</span>` : F.shape(o.s) + (o.l ? `<span>${esc(o.l)}</span>` : '');
const norm = s => String(s).replace(/[\s，。、！？,.!?；;：:“”"'‘’（）()＿_]/g, '');
function ansText(q) {
  if (q.k === 'choice') return optText(q.o[q.a]) || '绿色框的那个';
  if (q.k === 'judge') return q.a ? '对' : '错';
  if (q.k === 'multi') return q.a.map(i => optText(q.o[i])).filter(Boolean).join('、') || '绿色框的那几个';
  if (q.k === 'fill') return q.a[0];
  if (q.k === 'sort') return q.items.map(([t, c]) => `${t}：${q.cats[c]}`).join('；');
  return q.ans || '';
}
function runQuiz(box, qs, o = {}) {
  let i = 0, right = 0; const wrong = [];
  const show = () => {
    if (i >= qs.length) { const r = { right, total: qs.length, wrong }; o.onDone?.(r); return o.custom ? o.custom(r) : finish(r); }
    const q = qs[i], grid = (q.o || []).some(x => typeof x !== 'string');
    const sel = new Set(), sorted = {};
    let body = '';
    if (q.k === 'choice' || q.k === 'multi') body = `<div class="opts ${grid ? 'g' : ''}">${q.o.map((x, j) => `<button type="button" class="opt" data-o="${j}">${grid ? '' : `<span class="k">${'ABCDEF'[j]}</span>`}${optHTML(x)}</button>`).join('')}</div>${q.k === 'multi' ? '<div class="row" style="margin-top:12px"><button type="button" class="btn pri" id="sb">选好了</button></div>' : ''}`;
    if (q.k === 'judge') body = `<div class="opts g"><button type="button" class="opt" data-o="1"><span style="font-size:28px">对 √</span></button><button type="button" class="opt" data-o="0"><span style="font-size:28px">错 ×</span></button></div>`;
    if (q.k === 'fill') body = `<input class="fill" id="fi" autocomplete="off" placeholder="在这里输入" aria-label="答案"><div class="row" style="margin-top:12px"><button type="button" class="btn pri" id="sb">提交</button></div>`;
    if (q.k === 'sort') body = `<div class="sort">${q.items.map(([t], j) => `<div data-r="${j}"><span>${esc(t)}</span>${q.cats.map((c, ci) => `<button type="button" data-s="${j}:${ci}">${esc(c)}</button>`).join('')}</div>`).join('')}</div><div class="row" style="margin-top:12px"><button type="button" class="btn pri" id="sb">选好了</button></div>`;
    if (q.k === 'self') body = `<div class="dbig">${q.py ? `<div class="py">${esc(q.py)}</div>` : ''}<div id="sa"></div><button type="button" class="btn pri" id="rv">写好了，看答案</button></div>`;
    box.innerHTML = `<div class="qh"><span>${esc(o.title || '小测')}</span><span>第 ${i + 1} / ${qs.length} 题</span></div><div class="bar dk"><i style="width:${i / qs.length * 100}%"></i></div>${q.big ? `<div style="font-size:80px;text-align:center;line-height:1.2">${esc(q.big)}</div>` : ''}${q.stem ? `<div class="stem">${q.stem.map(F.shape).join('')}</div>` : ''}<p class="qq">${esc(q.q)}</p>${body}<div id="fbk" aria-live="polite"></div>`;
    let done = false;
    const grade = ok => {
      if (done) return; done = true;
      if (ok) right++; else wrong.push(q);
      record(q.qid, ok);
      const opts = [...box.querySelectorAll('.opt')];
      if (q.k === 'choice') opts.forEach((b, j) => { if (j === q.a) b.classList.add('right'); else if (b.classList.contains('sel')) b.classList.add('wrong'); });
      if (q.k === 'judge') opts.forEach(b => { if ((b.dataset.o === '1') === q.a) b.classList.add('right'); else if (b.classList.contains('sel')) b.classList.add('wrong'); });
      if (q.k === 'multi') opts.forEach((b, j) => { if (q.a.includes(j)) b.classList.add('right'); else if (b.classList.contains('sel')) b.classList.add('wrong'); });
      if (q.k === 'sort') q.items.forEach(([, c], j) => $(`[data-r="${j}"]`, box).classList.add(sorted[j] === c ? 'right' : 'wrong'));
      box.querySelectorAll('.opt,#sb,[data-s],#fi').forEach(b => { b.disabled = true; });
      $('#fbk', box).innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b>${ok ? '答对了！' : '不对哦'}</b>${!ok && q.k !== 'self' ? `<div>正确答案：${esc(ansText(q))}</div>` : ''}${q.ex ? `<div>${esc(q.ex)}</div>` : ''}${!ok ? '<div class="small mute">这道题已放进错题本。</div>' : ''}</div><div class="row" style="margin-top:12px"><button type="button" class="btn pri" id="qn">${i < qs.length - 1 ? '下一题' : '看成绩'}</button></div>`;
      $('#qn', box).onclick = () => { i++; show(); };
      $('#qn', box).focus({ preventScroll: true });
    };
    box.onclick = e => {
      const b = e.target.closest('.opt');
      if (b && !done) {
        const j = +b.dataset.o;
        if (q.k === 'choice') { b.classList.add('sel'); grade(j === q.a); }
        else if (q.k === 'judge') { b.classList.add('sel'); grade((j === 1) === q.a); }
        else if (q.k === 'multi') { sel.has(j) ? sel.delete(j) : sel.add(j); b.classList.toggle('sel'); }
        return;
      }
      const s = e.target.closest('[data-s]');
      if (s && !done) { const [j, c] = s.dataset.s.split(':').map(Number); sorted[j] = c; $(`[data-r="${j}"]`, box).querySelectorAll('[data-s]').forEach(x => x.classList.toggle('sel', x === s)); return; }
      if (e.target.closest('#sb') && !done) {
        if (q.k === 'multi') { if (!sel.size) return; grade(sel.size === q.a.length && q.a.every(x => sel.has(x))); }
        if (q.k === 'fill') { const v = norm($('#fi', box).value); if (!v) return; grade(q.a.some(a => norm(a) === v)); }
        if (q.k === 'sort') { if (Object.keys(sorted).length < q.items.length) { $('#fbk', box).innerHTML = '<div class="fb no">每一行都要选。</div>'; return; } grade(q.items.every(([, c], j) => sorted[j] === c)); }
        return;
      }
      if (e.target.closest('#rv')) {
        $('#sa', box).innerHTML = `<div class="fb" style="font-size:24px">${esc(q.ans)}</div><div class="row" style="justify-content:center;margin-top:10px"><button type="button" class="btn pri" id="sy">我写对了</button><button type="button" class="btn" id="sn">写错了</button></div>`;
        e.target.closest('#rv').remove(); return;
      }
      if (e.target.closest('#sy')) grade(true);
      if (e.target.closest('#sn')) grade(false);
    };
    $('#fi', box)?.addEventListener('keydown', e => { if (e.key === 'Enter') $('#sb', box).click(); });
  };
  const finish = r => {
    const p = r.right / r.total;
    box.innerHTML = `<div class="score"><div class="n">${r.right}/${r.total}</div><p class="big">${p >= .9 ? '太棒了！' : p >= .7 ? '不错！错的题再看看讲解。' : '别着急，回去再听一遍老师讲，再做一次。'}</p></div><div class="row" style="justify-content:center">${r.wrong.length ? '<button type="button" class="btn" id="ag">错题马上再做一遍</button>' : ''}<button type="button" class="btn pri" id="fn">${o.onFin ? '完成' : '下一步'}</button></div>`;
    $('#ag', box)?.addEventListener('click', () => runQuiz(box, r.wrong.map(q => q.qid && QIDX.has(q.qid) ? makeQ(q.qid) : q), { title: '错题再做一遍', onFin: o.onFin || (() => showStep(cur.si + 1)) }));
    $('#fn', box).onclick = () => o.onFin ? o.onFin() : showStep(cur.si + 1);
  };
  show();
}

// ---------- 单元小测 ----------
function testView(u) {
  const rec = D[`s_${u.id}-test`] || {};
  const words = [], pool = [];
  u.lessons.forEach(l => l.steps.forEach(st => {
    const key = sk(u, l, st);
    if (st.type === 'dict') st.words.forEach((w, i) => words.push({ w, qid: `${key}-w-${i}` }));
    if (st.type === 'quiz') st.qs.forEach((q, i) => pool.push(`${key}-${i}`));
  }));
  const nW = Math.min(u.test.words, words.length), nQ = Math.min(u.test.qs, pool.length), ptQ = nW ? 80 : 100;
  app.innerHTML = `<div class="${u.subj}"><div class="lhead"><button type="button" class="btn ghost" data-go="${u.id}">${I.back}目录</button><h1>${esc(u.name + u.test.title)}</h1></div><section class="stage" id="stage"></section></div>`;
  const box = $('#stage');
  box.innerHTML = `<h2>像真正的单元卷一样</h2><p class="big">${nW ? `第一部分：看拼音写词语，${nW} 个，每个 2 分，写在本子上，自己对答案。<br>第二部分：选择、判断、填空，${nQ} 道，一共 80 分。` : `${nQ} 道题，一共 100 分。`}</p><p class="mute">题目每次随机抽，可以多测几次。不能问老师哦。</p>${rec.h?.length ? `<p>以前的成绩：${rec.h.map(x => `${md(x.at)} <b>${x.sc} 分</b>`).join('，')}</p>` : ''}<button type="button" class="btn pri" id="go">开始</button>`;
  const partB = (wA, wrongA) => runQuiz(box, shuffle(pool).slice(0, nQ).map(makeQ), { title: u.test.title, custom: r => {
    const sB = Math.round(r.right * ptQ / r.total), sA = nW ? (nW - wrongA) * 2 : 0, sc = sA + sB;
    put(`s_${u.id}-test`, { done: true, sc, h: [...(rec.h || []), { sc, at: Date.now() }].slice(-10) });
    box.innerHTML = `<div class="score"><div class="n">${sc} 分</div><p class="big">${nW ? `看拼音写词语 ${sA}/${nW * 2} 分　选择填空 ${sB}/${ptQ} 分` : ''}</p><p>${sc >= 90 ? '优秀！' : sc >= 80 ? '良好，把错题再看看。' : '错的题已经进了错题本，复习后再测一次。'}</p></div><div class="row" style="justify-content:center"><button type="button" class="btn" data-go="mistakes">去错题本</button><button type="button" class="btn pri" data-go="${u.id}">回到目录</button></div>`;
  } });
  $('#go').onclick = () => {
    if (!nW) return partB(0, 0);
    const ws = shuffle(words).slice(0, nW), wrong = new Set();
    box.innerHTML = `<h2>一、看拼音写词语</h2><p class="mute">写在本子上，写完再对答案。</p><div class="wlist">${ws.map(x => `<div class="box" style="text-align:center;margin:0"><div style="font-family:system-ui;color:var(--c)">${x.w[1]}</div>${boxes(x.w[0], false)}</div>`).join('')}</div><div class="row" style="margin-top:14px"><button type="button" class="btn pri" id="ck">写好了，对答案</button></div>`;
    $('#ck').onclick = () => {
      box.innerHTML = `<h2>对答案</h2><p>写错的点一下变红。</p><div class="wlist">${ws.map((x, i) => `<button type="button" data-w="${i}">${esc(x.w[0])}<small>${x.w[1]}</small></button>`).join('')}</div><div class="row" style="margin-top:14px"><button type="button" class="btn pri" id="nb">对好了，做第二部分</button></div>`;
      box.querySelector('.wlist').onclick = e => { const b = e.target.closest('[data-w]'); if (!b) return; const i = +b.dataset.w; wrong.has(i) ? wrong.delete(i) : wrong.add(i); b.classList.toggle('x'); };
      $('#nb').onclick = () => { ws.forEach((x, i) => record(x.qid, !wrong.has(i))); partB(nW, wrong.size); };
    };
  };
}

// ---------- 错题本 ----------
function mistakesView() {
  const open = openMistakes(), mastered = Object.keys(D).filter(k => k.startsWith('m_') && D[k].done).length;
  const label = m => { const e = QIDX.get(m.qid), q = e.make(); return `${esc(e.l.title)} · ${esc(q.q)}${q.big ? '　' + esc(q.big) : ''}${q.py && typeof q.py === 'string' ? '　' + esc(q.py) : ''}`; };
  app.innerHTML = `<div class="lhead"><h1>错题本</h1></div><p class="big">做错的题会自动放进来。复习时连续答对 2 次，就算真的会了，会自动移出。已经掌握 <b>${mastered}</b> 道。</p>
  ${['yw', 'sx'].map(s => { const list = open.filter(m => m.qid.startsWith(s)); const u = UNITS.find(x => x.subj === s); return `<section class="band ${s}"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${u?.name || ''}（${list.length} 道）</h3>${list.length ? `<button type="button" class="btn pri" data-rv="${s}">开始复习</button>` : ''}</div>${list.length ? `<div class="scroll"><table><thead><tr><th>题目</th><th>错过</th></tr></thead><tbody>${list.sort((a, b) => b.n - a.n).map(m => `<tr><td>${label(m)}</td><td>${m.n} 次</td></tr>`).join('')}</tbody></table></div>` : '<p class="mute">没有错题。</p>'}</section>`; }).join('')}`;
  app.querySelectorAll('[data-rv]').forEach(b => { b.onclick = () => {
    const qs = shuffle(open.filter(m => m.qid.startsWith(b.dataset.rv))).slice(0, 15).map(m => makeQ(m.qid));
    app.innerHTML = `<div class="${b.dataset.rv}"><div class="lhead"><button type="button" class="btn ghost" data-go="mistakes">${I.back}错题本</button><h1>错题复习</h1></div><section class="stage" id="stage"></section></div>`;
    runQuiz($('#stage'), qs, { title: '错题复习', onFin: () => mistakesView() });
  }; });
}

// ---------- 家长 ----------
function parentView() {
  const days = Object.keys(D).filter(k => k.startsWith('d_'));
  const secAll = days.reduce((a, k) => a + (D[k].sec || 0), 0);
  const week = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - i); return D['d_' + dayOf(d)]?.sec || 0; }).reduce((a, b) => a + b, 0);
  let done = 0, total = 0, sc = 0, tot = 0;
  UNITS.forEach(u => { const p = unitProg(u); done += p.done; total += p.total; u.lessons.forEach(l => l.steps.forEach(st => { const r = D['s_' + sk(u, l, st)]; if (st.type === 'quiz' && r?.tot) { sc += r.sc; tot += r.tot; } })); });
  const mins = s => s >= 3600 ? `${Math.floor(s / 3600)} 小时 ${Math.round(s % 3600 / 60)} 分` : `${Math.round(s / 60)} 分钟`;
  const notes = Object.keys(D).filter(k => k.startsWith('n_') && STEPS.has(k.slice(2))).map(k => ({ k, ...D[k], ...STEPS.get(k.slice(2)) })).sort((a, b) => b.at - a.at);
  const v = D.c_voice?.v || 'auto';
  app.innerHTML = `<div class="lhead"><h1>家长看板</h1></div>
  <div class="kpis"><div class="kpi"><b>${days.length}</b>学习天数</div><div class="kpi"><b>${mins(week)}</b>最近 7 天</div><div class="kpi"><b>${mins(secAll)}</b>累计时长</div><div class="kpi"><b>${done}/${total}</b>完成步骤</div><div class="kpi"><b>${tot ? Math.round(sc / tot * 100) + '%' : '—'}</b>小测正确率</div><div class="kpi"><b>${openMistakes().length}</b>待巩固错题</div></div>
  ${UNITS.map(u => `<section class="band ${u.subj}"><h3>${u.name} · ${u.title} ${esc(u.theme)}</h3><div class="scroll"><table><thead><tr><th>课</th><th>完成</th><th>小测</th><th>用时</th><th>最近学习</th></tr></thead><tbody>${u.lessons.map(l => { const p = lesProg(u, l), t = D[`t_${u.id}-${l.id}`], last = Math.max(0, ...l.steps.map(st => D['s_' + sk(u, l, st)]?.at || 0)); return `<tr><td>${esc(l.title)}</td><td>${p.done}/${p.total}</td><td>${quizScore(u, l) || '—'}</td><td>${t ? mins(t.sec) : '—'}</td><td>${last ? md(last) : '—'}</td></tr>`; }).join('')}<tr><td>${esc(u.test.title)}</td><td colspan="4">${D[`s_${u.id}-test`]?.h?.map(x => `${md(x.at)} ${x.sc} 分`).join('，') || '还没测'}</td></tr></tbody></table></div></section>`).join('')}
  <section class="band"><h3>孩子写的问题和练笔</h3>${notes.length ? notes.map(n => `<div class="note"><div class="small mute">${esc(n.l.title)} · ${esc(n.st.title)} · ${md(n.at)}</div>${n.v ? esc(n.v) : ''}${n.f ? Object.entries(n.f).map(([a, b]) => `${esc(a)}：${esc(b)}`).join('\n') : ''}${n.fb ? `\n\n老师点评：${esc(n.fb)}` : ''}</div>`).join('') : '<p class="mute">还没有。每课最后一步“我的问题”写的内容会出现在这里。</p>'}</section>
  <section class="band"><h3>朗读声音</h3><div class="checks">${[['auto', '自动（有 Claude 声音就用）'], ['claude', 'Claude 声音'], ['device', '设备自带的声音']].map(([k, t]) => `<label><input type="radio" name="voice" value="${k}" ${v === k ? 'checked' : ''}>${t}</label>`).join('')}</div><button type="button" class="btn" id="tv">${I.spk}试听</button></section>
  <p class="mute small">${coll ? '学习记录保存在你的 Claude 账号里，换一台设备打开也在。' : '学习记录保存在这台设备的浏览器里。'}内容说明：生字、词语、注释和课后要求按课本核对；讲解和练习题是老师编写的，以学校老师讲的为准。</p>`;
  app.querySelectorAll('[name=voice]').forEach(r => { r.onchange = () => put('c_voice', { v: r.value }); });
  $('#tv').onclick = () => say('同学们好，今天我们来预习《燕子》。');
}

// ---------- 问老师 ----------
let samp = null, dict = null, aiHist = [], aiKey = '';
cl?.use?.('sample').then(s => { samp = s; document.body.classList.toggle('has-ai', !!s); }).catch(() => {});
cl?.use?.('dictation').then(d => { dict = d; if (d) mic(); }).catch(() => {});
const aiBox = $('#ai'), aiMsgs = $('#aiMsgs');
function bubble(who, t) { const d = document.createElement('div'); d.className = 'm ' + who; d.textContent = t; aiMsgs.append(d); aiMsgs.scrollTop = aiMsgs.scrollHeight; return d; }
function aiSet(u, l) {
  const k = u.id + l.id;
  if (aiKey !== k) { aiKey = k; aiHist = []; aiMsgs.innerHTML = ''; bubble('a', `我们在学《${l.title.replace(/^\d+\s*/, '')}》。有不懂的地方就问我吧。`); }
  $('#aiCtx').textContent = '· ' + l.title;
}
function openAI(q) { aiBox.hidden = false; const ta = $('#aiq'); if (q) { ta.value = q; ask(); } else ta.focus(); }
$('#fab').onclick = () => openAI();
$('#aiClose').onclick = () => { aiBox.hidden = true; };
$('#aiForm').onsubmit = e => { e.preventDefault(); ask(); };
$('#aiq').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); ask(); } });
async function aiOnce(prompt, onText) {
  if (!samp) return null;
  try { const r = await samp(prompt, { modelTier: 'default', onText: ({ text }) => onText?.(text) }); return r.text; }
  catch (e) { if (e?.code === 'not_granted') { samp = null; document.body.classList.remove('has-ai'); } return null; }
}
async function ask() {
  const ta = $('#aiq'), q = ta.value.trim(); if (!q || !samp || !cur) return;
  ta.value = ''; bubble('u', q);
  const { u, l } = cur;
  const ctx = `你是一位耐心、专业的小学三年级${u.name}老师，正在帮一个三年级学生预习。现在学的是${u.subj === 'yw' ? '统编版' : '人教版'}三年级下册${u.title}“${u.theme}”的《${l.title}》。本课要点（以课本为准）：${l.brief}\n回答要求：用三年级学生听得懂的话，一般不超过 120 字；先直接回答，再举一个生活里的例子或打个比方；学生问练习题答案时，先给提示引导他自己想，不直接说答案；问题和学习无关时，温和地把话题引回本课；拿不准的内容要说“这个以课本和学校老师讲的为准”，不要编造；不要用表情符号，不要用 Markdown 格式。\n\n学生的问题：`;
  const input = aiHist.length ? [...aiHist, { role: 'user', content: q }] : [{ role: 'user', content: ctx + q }];
  const b = bubble('a', '老师在想……');
  try {
    const r = await samp(input, { modelTier: 'default', cache: false, onText: ({ text }) => { b.textContent = text; aiMsgs.scrollTop = aiMsgs.scrollHeight; } });
    b.textContent = r.text;
    aiHist = [...input, { role: 'assistant', content: r.text }];
    if (aiHist.length > 12) aiHist = [aiHist[0], aiHist[1], ...aiHist.slice(-8)];
  } catch (e) {
    b.textContent = e?.code === 'rate_limited' ? '老师有点忙，过一会儿再问吧。' : '没连上老师，过一会儿再试试。';
    if (e?.code === 'not_granted') { samp = null; document.body.classList.remove('has-ai'); aiBox.hidden = true; }
  }
}
function mic() {
  const b = $('#aiMic'); b.hidden = false; b.innerHTML = I.mic; let on = false;
  b.onclick = () => { if (on) { dict.stop().catch(() => {}); return; } dict.start().catch(e => { if (e?.code === 'not_granted') b.hidden = true; }); };
  dict.onState(({ state }) => { on = state === 'listening'; b.style.background = on ? 'var(--sun)' : ''; });
  dict.onFinal(({ text }) => { $('#aiq').value += text; });
}

// ---------- 启动 ----------
const start = d => { if (d?.ls) lastStep = d.ls; route(); };
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
}
