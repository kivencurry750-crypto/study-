R=[
# 顶栏：开关一直在，加积分
('''</div><b class="ckn"></b><div class="cka" role="group" aria-label="话筒怎么打开" hidden>''','''</div><b class="ckn"></b><b class="ckg" aria-label="这次的积分">${STAR}<i>${cur?.pts || 0}</i></b><div class="cka" role="group" aria-label="话筒怎么打开">'''),
('''api.mode = show => { sw.hidden = !show; draw(); };''','''api.mode = draw; draw(); el.addEventListener('click', e => LOOK.tap(e, api), true);'''),
('''    swap() { removeEventListener('keydown', key); el.remove(); },
    close() { AUTO.end();''','''    swap() { LOOK.shut(); removeEventListener('keydown', key); el.remove(); },
    close() { LOOK.shut(); AUTO.end();'''),
# 工具
('''// 把录音剪掉前后的空白、调到差不多响''','''// 积分：读一句得几颗星就是几分，选对、拼对 2 分，错过再对 1 分。总分从以前得的星星接着算；再练只闪分，不进总分
const PTS = {
  get all() { try { const v = JSON.parse(localStorage.getItem('yuxi-pts')); if (v && v.t >= 0) return v.t; } catch (e) {} const n = a => (a || []).reduce((x, y) => x + (+y || 0), 0); return Object.keys(D).filter(k => /^s_en1-/.test(k)).reduce((s, k) => { const r = D[k] || {}; return s + (n(r.st) || n(Object.values(r.rs || {})) || +r.sr || 0); }, 0); },
  add(W, n) {
    if (!n || !W?.el?.isConnected) return; cur.pts = (cur.pts || 0) + n; cur.ptR = (cur.ptR || 0) + n;
    if (!PV) { const t = PTS.all + n; try { localStorage.setItem('yuxi-pts', JSON.stringify({ t })); } catch (e) {} }
    const c = $('.ckg', W.el), f = document.createElement('div'); f.className = 'pfx'; f.setAttribute('aria-hidden', 'true'); f.innerHTML = `${STAR}<b>+${n}</b>`; W.el.append(f);
    const a = f.getBoundingClientRect(), b = c.getBoundingClientRect(); f.style.setProperty('--dx', `${b.left + b.width / 2 - a.left - a.width / 2}px`); f.style.setProperty('--dy', `${b.top + b.height / 2 - a.top - a.height / 2}px`); f.classList.add('go');
    setTimeout(() => { f.remove(); $('i', c).textContent = cur?.pts || 0; c.classList.remove('up'); void c.offsetWidth; c.classList.add('up'); }, 1150);
  },
  line: (n, a) => `<p class="ptg">${a}得 <b>${n || 0}</b> 分${PV ? '，再练不计入总分' : `，总积分 <b>${PTS.all}</b> 分`}</p>`
};
// 自动的时候，按钮过几秒自己点。碰了别的按钮或者输入框就不自动走
function autoGo(b, ms = 4000) {
  if (!b || !AUTO.on) return; b.style.setProperty('--cdt', ms + 'ms'); b.classList.add('cdn'); const stop = e => { if (e.target.closest('button') !== b) b.classList.remove('cdn'); }, p = b.closest('.wact') || b.parentNode;
  p.addEventListener('pointerdown', stop); p.addEventListener('input', stop); setTimeout(() => { if (b.isConnected && b.classList.contains('cdn') && AUTO.on) b.click(); }, ms);
}
// 点句子里的单词：停下来，看意思、听读音，关掉以后接着刚才的地方
const LOOK = (() => {
  const G = { 'what\\'s': ['是什么', 'wɒts'], what: ['什么', 'wɒt'], your: ['你的；你们的', 'jɔː'], my: ['我的', 'maɪ'], name: ['名字', 'neɪm'], 'name\\'s': ['名字是', 'neɪmz'], where: ['哪里', 'weə'], are: ['是', 'ɑː'], you: ['你；你们', 'juː'], from: ['来自，从……来', 'frɒm'], 'i\\'m': ['我是', 'aɪm'], i: ['我', 'aɪ'], new: ['新的；新来的', 'njuː'], here: ['这里', 'hɪə'], the: ['这个，那个（说 UK 时前面要带上它）', 'ðə'], uk: ['英国', 'ˌjuː ˈkeɪ'], me: ['我', 'miː'], too: ['也', 'tuː'], about: ['关于。What about you? 是“你呢？”', 'əˈbaʊt'], shandong: ['山东', ''], china: ['中国', 'ˈtʃaɪnə'], amy: ['埃米，女孩的名字', 'ˈeɪmi'], green: ['格林，埃米的姓', 'ɡriːn'], how: ['多么；怎样', 'haʊ'], old: ['年纪……的；老的', 'əʊld'], hi: ['嗨，你好', 'haɪ'], hello: ['你好', 'həˈləʊ'], zhang: ['张，张鹏的姓', ''], peng: ['鹏，张鹏的名', ''], is: ['是', 'ɪz'], a: ['一个', 'ə'], nice: ['好的，令人高兴的', 'naɪs'], to: ['向，到', 'tuː'], meet: ['遇见，认识', 'miːt'], friend: ['朋友', 'frend'], friends: ['朋友们', 'frendz'], and: ['和', 'ænd'] };
  let box = null, end = null, key = '', W = null, n = 0;
  const find = k => { if (G[k]) return G[k]; for (const u of UNITS) if (u.subj === 'en') for (const l of u.lessons) for (const d of l.data || []) if (d.type === 'words') { const x = d.items.find(x => x.en.toLowerCase() === k); if (x) return [x.zh, '']; } return null; };
  async function say(t) { const m = ++n, x = t === 'UK' ? 'the UK' : t; box.classList.add('on'); await duoSay0(REC.has(x + '.') ? x + '.' : x); if (m !== n || !box) return; box.classList.remove('on'); setTimeout(() => { if (m === n) api.shut(true); }, 2600); }
  const api = {
    p: null, cut: -1, has: k => !!find(k),
    tap(e, w) {
      if (box?.contains(e.target)) return; const s = e.target.closest('.we span,.tkn .tx span,.en span,.ph1.e span,.ph3 span,.q1 span,.q2 span,.lkt span,.bkw.good .bks span'), t = s && !s.closest('button,.cvr:not(.show)') && s.textContent.replace(/’/g, '\\'').match(/[A-Za-z][A-Za-z']*/)?.[0], g = t && find(t.toLowerCase());
      if (!g) return api.shut(true); e.stopPropagation(); e.preventDefault(); if (box && key === s) return api.shut(true);
      if (!box) { W = w; api.cut = sayTok; api.p = new Promise(r => { end = r; }); W.turnNow?.look(true); } else { box.remove(); W.paper.querySelectorAll('.lkw').forEach(x => x.classList.remove('lkw')); }
      lastAct = Date.now(); key = s; s.classList.add('lkw'); box = document.createElement('div'); box.className = 'lkp'; box.setAttribute('role', 'status');
      box.innerHTML = `<p><b>${esc(t)}</b>${g[1] ? `<i>/${g[1]}/</i>` : ''}<button type="button" aria-label="再听一遍">${I.spk}</button></p><span>${esc(g[0])}</span>`; W.el.append(box); $('button', box).onclick = () => say(t);
      const r = s.getBoundingClientRect(), o = W.el.getBoundingClientRect(), b = box.getBoundingClientRect(), up = r.top - o.top - b.height - 12;
      box.style.left = `${Math.max(12, Math.min(o.width - b.width - 12, r.left - o.left + r.width / 2 - b.width / 2))}px`; box.style.top = `${up > 8 ? up : r.bottom - o.top + 12}px`; say(t);
    },
    shut(go) { if (!box) return; n++; box.remove(); box = null; key = ''; W.paper.querySelectorAll('.lkw').forEach(x => x.classList.remove('lkw')); stopSay(); const f = end, w = W; end = W = null; api.p = null; f(go ? sayTok : -1); if (go) w.turnNow?.look(false); }
  };
  return api;
})();
// 把录音剪掉前后的空白、调到差不多响'''),
('''async function duoSay(t, rate = 1) {''','''// 念到一半被点单词打断的，看完单词从这一句重新念
async function duoSay(t, rate = 1) { const p = duoSay0(t, rate), k = sayTok, ok = await p; if (ok || !LOOK.p || LOOK.cut !== k) return ok; const e = await LOOK.p; return e === sayTok ? duoSay(t, rate) : ok; }
async function duoSay0(t, rate = 1) {'''),
# ckTurn
('''  let tok = 0, tries = 0, miss = 0, weak = false, tip0 = '', st = '';''','''  let tok = 0, tries = 0, miss = 0, weak = !!o.strict, tip0 = '', st = '', pt = 0, held = false, rerun = null;'''),
('''if (r.star === 1 && !weak && !o.once) {''','''if (r.star === 1 && !weak) {'''),
('''    if (o.once) return result(2);
''',''''''),
('''    if (o.once) { lastAct = Date.now(); quietly(); st = 'done'; return o.once(s); }
    tries++;''','''    PTS.add(W, s - pt); pt = Math.max(pt, s); o.shown?.(s); tries++;'''),
('''    if (run) setTimeout(() => { if (live(t) && $('#rn.cdn', act())) nx(); }, 2200);
  }
  W.mode?.(true);''','''    let c = 0; rerun = () => { const b = live(t) && $('#rn', act()); if (!run || !b) return; const k = ++c; b.classList.add('cdn'); setTimeout(() => { if (k === c && live(t) && $('#rn.cdn', act())) nx(); }, 2200); }; if (run) rerun();
  }
  W.mode?.(true);'''),
('''W.turnNow === api) W.turnNow = null; },''','''W.turnNow === api) W.turnNow = null; },
    // 点单词的时候停一下，看完接着读
    look(on) { if (on) { if (st === 'mine' || st === 'rec') { held = true; quietly(); button('wait', '看完单词接着读', '等一下'); } else if (st === 'done') stay(); return; } if (held) { held = false; reset(tip0); } else if (st === 'done') rerun?.(); },'''),
# 答题
('''  if (right) setTimeout(() => { if (foot.isConnected) next(); }, 950); else { $('.cbtn', foot).onclick = next; }''','''  if (right && W.plain) PTS.add(W, 2); if (!right && W.plain) { const s = $('p span', foot); s.className = 'lkt'; s.innerHTML = lineHTML(answer); }
  if (right) setTimeout(() => { if (foot.isConnected) next(); }, W.plain ? 1300 : 950); else { $('.cbtn', foot).onclick = next; if (W.plain) autoGo($('.cbtn', foot), 6000); }'''),
('''if (++ok === n) setTimeout(''','''if (++ok === n && W.plain) PTS.add(W, bad < 2 ? 2 : 1); if (ok === n) setTimeout('''),
('''    stopSay(); sfx('ok'); $('.wcs', P).innerHTML =''','''    stopSay(); sfx('ok'); PTS.add(W, miss ? 1 : 2); $('.wcs', P).innerHTML ='''),
('''<p class="big">${big}</p>${W.plain ? ckEnd() : ''}''','''<p class="big">${big}</p>${W.plain ? PTS.line(cur.pts, '这次') + ckEnd() : ''}'''),
('''  W.el.insertAdjacentHTML('beforeend', CONF()); sfx('win'); $('#rn', W.paper).onclick = () => cur.adv();''','''  if (W.plain) cur.pts = 0; W.el.insertAdjacentHTML('beforeend', CONF()); sfx('win'); $('#rn', W.paper).onclick = () => cur.adv();'''),
# playTalk
('''  const st0 = st.from || st; let W = null,''','''  const sleep = async ms => { await new Promise(r => setTimeout(r, ms)); while (LOOK.p) await LOOK.p; };
  const st0 = st.from || st; let W = null,'''),
('''W = openWalk(tag(st.title), R.length, cur.exit); keep?.swap(); W.mode(true);''','''cur.ptR = 0; W = openWalk(tag(st.title), R.length, cur.exit); keep?.swap(); W.mode(true);'''),
('''    if (AUTO.ready) { const t2 = tok;''','''    if (AUTO.on) { const t2 = tok;'''),
('''if (alive(t2) && AUTO.ready &&''','''if (alive(t2) && AUTO.on &&'''),
('''      if (AUTO.ready) { const t = tok; $('#tn', W.paper).classList.add('cdn'); setTimeout(() => { if (alive(t) && AUTO.ready && $('#tn.cdn', W.paper)) next(r, s); }, 3000); }''','''      act().insertAdjacentHTML('afterbegin', PTS.line(cur.ptR, '这一关')); autoGo($('#tn', W.paper));'''),
('''  // 说一句就往下走，不停在星星页。回来的是几颗星，和听到的字
''','''  // 说一句：打分、对比录音、再录一次都有，自动的时候过一会儿往下走。回来的是几颗星，和听到的字
'''),
]
import re
src=open('/Users/yulan/测试/三下预习/新界面预览/index.html',encoding='utf8').read()
i=src.index("  const once = (target, tip, model) =>"); old=src[i:src.index('\n',i)]
R.append((old,'''  const once = (target, tip, model, more) => new Promise(res => { let s = 0; const o = { keep: x => { s = Math.max(s, x); }, next: () => { W?.paper.querySelector('.tkh')?.remove(); res({ s, said: (o.said || [])[0] || '' }); }, label: '下一句', model, ...more }; turn = readTurn(W, target, o); turn.reset(tip); });'''))
R+=[
('''    act().innerHTML = `<div class="row">${btns}<button type="button" class="cbtn" id="tn">${R.at(-1) === r && !st.tail ? '看成绩' : '下一步'}</button></div>`; $('#tn', W.paper).onclick = () => next(r, s);''','''    act().innerHTML = `${PTS.line(cur.ptR, '这一关')}<div class="row">${btns}<button type="button" class="cbtn" id="tn">${R.at(-1) === r && !st.tail ? '看成绩' : '下一步'}</button></div>`; $('#tn', W.paper).onclick = () => next(r, s); autoGo($('#tn', W.paper), btns ? 6000 : 4000);'''),
(''' sfx('ok'); act().innerHTML = '<p class="bigok">这条过了！</p>'; await sleep(700); if (!alive(t)) return;''',''''''),
('''      sfx(s > 1 ? 'star' : 'ok'); act().innerHTML = `<p class="bigok">${s > 1 ? '读对了！' : '记住它，等会儿再来'}</p>`; await sleep(900); if (!alive(t)) return;
''',''''''),
(''' sfx(s > 1 ? 'star' : 'ok'); act().innerHTML = `<p class="bigok">${s > 1 ? '说对了！' : '记住它，等会儿再来'}</p>`; await sleep(1100); if (!alive(t)) return;''',''''''),
(''' got += miss ? Math.min(s, 2) : s; sfx('ok');
    }''',''' got += miss ? Math.min(s, 2) : s;
    }'''),
('''if (!alive(t)) return; stopSay();
      box().innerHTML = `<div class="pks ok"><p>${z}</p>''','''if (!alive(t)) return; stopSay(); PTS.add(W, miss ? 1 : 2);
      box().innerHTML = `<div class="pks ok"><p>${z}</p>'''),
('''if (!alive(t1)) return; stopSay();
      }''','''if (!alive(t1)) return; stopSay(); PTS.add(W, miss ? 1 : 2);
      }'''),
('''say: Q.map(([a, , w]) => spk(w) + a) }, res)); if (!alive(t)) return;''','''say: Q.map(([a, , w]) => spk(w) + a) }, res)); if (!alive(t)) return; PTS.add(W, 2);'''),
('''<div class="pks"><p class="en">${esc(a)}</p>''','''<div class="pks"><p class="en">${lineHTML(a)}</p>'''),
('''<div class="pks ok"><p class="en">${esc(a)}</p>''','''<div class="pks ok"><p class="en">${lineHTML(a)}</p>'''),
('''      act().innerHTML = '<p>拼好了，听一遍</p>';''','''      PTS.add(W, 2); act().innerHTML = '<p>拼好了，听一遍</p>';'''),
('''once(en, '积木翻过去了，说出整句', play);''','''once(en, '积木翻过去了，说出整句', play, { shown: () => { $('.bkw', box()).classList.remove('flip'); $('.bkw', box()).classList.add('good'); } });'''),
('''<p class="ph1">${esc(x)}</p>`; await sleep(ok''','''<p class="ph1 e">${lineHTML(x)}</p>`; await sleep(ok'''),
('''`<p class="ph3">${esc(line)}</p>`''','''`<p class="ph3">${lineHTML(line)}</p>`'''),
('''.at(-1)) : async () => {});''','''.at(-1)) : async () => {}, { strict: 1 });'''),
('''sfx('star');
    await new Promise(res => { $('#tn', act()).onclick = () => { sfx('tap'); AUTO.arm(); res(); }; });''','''sfx('star');
    await new Promise(res => { $('#tn', act()).onclick = () => { sfx('tap'); AUTO.arm(); res(); }; autoGo($('#tn', act()), 5000); });'''),
('''<p class="q1">${esc(q)}</p><p class="q2">${esc(tip)}</p>''','''<p class="q1">${lineHTML(q)}</p><p class="q2">${lineHTML(tip)}</p>'''),
('''const p = once(target, '用整句回答', play);''','''const p = once(target, '用整句回答', play, { strict: 1 });'''),
('''if (e.key === 'Enter') $('#tn', act()).click(); }; });''','''if (e.key === 'Enter') $('#tn', act()).click(); }; if (n.value.trim()) autoGo($('#tn', act()), 7000); });'''),
]
CSS='''/* 17. 打卡：积分闪一下、点单词看意思 */
.ckg{flex:none;display:flex;align-items:center;gap:5px;font:700 22px/1 var(--ui,system-ui);color:#9a5b00;font-variant-numeric:tabular-nums}.ckg i{font-style:normal;min-width:1.2em}.ckg svg,.pfx svg{width:26px;height:26px;fill:#ffc21a;stroke:#e08f00;stroke-width:1.4}
.ckg.up{animation:ptu .5s}@keyframes ptu{40%{transform:scale(1.35)}}
.pfx{position:absolute;left:50%;top:38%;z-index:30;display:flex;align-items:center;gap:10px;margin-left:-80px;pointer-events:none;opacity:0;font:800 76px/1 var(--ui,system-ui);color:#d98200}.pfx svg{width:78px;height:78px}
.pfx.go{animation:ptf 1.15s cubic-bezier(.4,0,.3,1) forwards}@keyframes ptf{0%{opacity:0;transform:scale(.3)}18%{opacity:1;transform:scale(1.15)}28%,60%{opacity:1;transform:scale(1)}100%{opacity:.2;transform:translate(var(--dx),var(--dy)) scale(.25)}}
.ptg{margin:0;font-size:22px!important;color:var(--mute)}.ptg b{color:#9a5b00;font-size:28px}
.ckin :is(.we,.tkn .tx,.en,.ph1.e,.ph3,.q1,.q2,.lkt,.bkw.good .bks) span{cursor:pointer}
.ckin :is(.we,.tkn.on .tx,.en,.ph1.e,.ph3,.q1,.q2,.lkt) span{text-decoration:underline dotted 2px #c9c1b1;text-underline-offset:.22em}
.ckin .lkw{background:#ffeaa8!important;border-radius:8px}
.lkp{position:absolute;z-index:29;box-sizing:border-box;min-width:200px;max-width:min(420px,calc(100% - 24px));padding:14px 20px;border:2px solid #e6d9b8;border-radius:20px;background:#fffdf6;color:#1f2230;font-family:var(--ui,system-ui)}
.lkp p{display:flex;align-items:center;gap:12px;margin:0}.lkp b{font:600 36px/1.2 var(--ck-en)}.lkp i{font:400 22px/1 "Lucida Grande","Segoe UI",system-ui;color:var(--mute)}.lkp>span{display:block;margin-top:4px;font-size:26px;line-height:1.35}
.lkp button{margin-left:auto;width:48px;height:48px;padding:11px;border:0;border-radius:50%;background:var(--ck-soft,#eee);color:var(--ck)}.lkp button svg{width:100%;height:100%;fill:currentColor}.lkp.on button{background:var(--ck);color:#fff}
@media(max-width:600px){.ckg{font-size:18px}.ckg svg{width:20px;height:20px}.pfx{font-size:56px}.pfx svg{width:56px;height:56px}}
'''
