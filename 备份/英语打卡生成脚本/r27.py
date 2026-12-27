R=[
# ---- 回看 ----
("  let box = null, end = null, key = '', W = null, n = 0;\n","  let box = null, end = null, key = '', W = null, n = 0, held = null;\n"),
("    tap(e, w) {\n","    // 回看做过的题时，正在做的这题停住；回来以后接着念、接着读\n    hold(w, off) { api.shut(); held = off; W = w; api.cut = sayTok; api.p = new Promise(r => { end = r; }); w.turnNow?.look(true); stopSay(); MYREC.kill(); CLIP.stop(); w.paper.querySelectorAll('.cdn').forEach(x => x.classList.remove('cdn')); },\n    free(go) { if (!held) return; const h = held, f = end, w = W; held = end = W = null; h(); stopSay(); api.p = null; f(go ? sayTok : -1); if (go) w.turnNow?.look(false); },\n    tap(e, w) {\n      if (held) return;\n"),
("    shut(go) { if (!box) return;","    shut(go) { if (held) return api.free(go); if (!box) return;"),
("function eyeTurn(W, o) {","""// 回看：做过的题一题一题往回翻，只能看和听，不改答案、不加分、不动进度
function pastView(W) {
  const H = cur?.hist || []; if (!H.length || $('.rvw', W.el)) return;
  const el = document.createElement('div'); el.className = 'rvw'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', '看看做过的题'); let i = H.length - 1;
  el.innerHTML = `<header><p class="ckt">看看做过的题</p><b class="ckn"></b><button type="button" class="cbtn" id="vx">回到现在这题</button></header><div class="wbrd"></div><div class="row rvb"><button type="button" class="cbtn wh" id="vp">‹ 上一题</button><button type="button" class="cbtn wh" id="vl">${I.spk}听原音</button><button type="button" class="cbtn wh" id="vn">下一题 ›</button></div>`;
  const q = s => $(s, el), draw = () => { stopSay(); q('.ckn').textContent = `${i + 1} / ${H.length}`; q('.wbrd').replaceChildren(H[i].el); q('#vp').disabled = !i; q('#vn').disabled = i === H.length - 1; q('#vl').hidden = !H[i].play; };
  LOOK.hold(W, () => el.remove()); W.el.append(el); q('#vx').onclick = () => LOOK.free(true); q('#vp').onclick = () => { i--; draw(); }; q('#vn').onclick = () => { i++; draw(); }; q('#vl').onclick = () => H[i].play(); draw(); q('#vx').focus({ preventScroll: true });
}
function eyeTurn(W, o) {
  W.model = o.model;"""),
("function ckTurn(W, target, o) {\n  if (EYE()) return eyeTurn(W, o);\n","function ckTurn(W, target, o) {\n  if (EYE()) return eyeTurn(W, o);\n  W.model = o.model || (() => enSay(target));\n"),
("</div><b class=\"ckn\"></b><b class=\"ckg\"","</div><button type=\"button\" class=\"ckv\" aria-label=\"看上一题\" hidden>‹ <span>上一题</span></button><b class=\"ckn\"></b><b class=\"ckg\""),
("key = e => { if (e.key === 'Escape') { e.preventDefault(); onClose(); } };\n  addEventListener('keydown', key); $('.wx', el).onclick = onClose;\n  let tk = {};","key = e => { if (e.key === 'Escape') { e.preventDefault(); $('.rvw', el) ? LOOK.free(true) : onClose(); } };\n  addEventListener('keydown', key); $('.wx', el).onclick = onClose;\n  let tk = {}, kept = false, gone = false; const back1 = $('.ckv', el); back1.hidden = !cur?.hist?.length; back1.onclick = () => { sfx('tap'); pastView(api); };\n  const push = play => {\n    const c = paper.cloneNode(true); c.removeAttribute('tabindex'); c.querySelectorAll('.wact,.tkb,.tkh,.ear').forEach(x => x.classList.contains('wact') ? x.replaceChildren() : x.remove()); c.querySelectorAll('[id]').forEach(x => x.removeAttribute('id')); c.querySelectorAll('.lkw').forEach(x => x.classList.remove('lkw')); if (EYE()) c.querySelectorAll('[data-ok]').forEach(x => x.classList.add('yes')); c.querySelectorAll('button').forEach(x => { x.tabIndex = -1; });\n    (cur.hist ||= []).push({ el: c, play }); back1.hidden = false;\n  };"),
("    label(t) { $('.ckt', el).textContent = t; },\n    prog(f, t)","    label(t) { $('.ckt', el).textContent = t; },\n    // 换题之前，把做完的这一题留一份，给“上一题”看\n    snap() {\n      const m = api.model; api.model = null; if (gone || !cur) return; if (kept) { kept = false; const h = cur.hist?.at(-1); if (h) h.play = m; return; }\n      const s = x => $(x, paper), k = s('.tkl'); if (!paper.children.length || k && !k.children.length || s('.rsv,.wend,.dcl,.dbk,.film,.cal,.phn.talk') || s('.tkn') && !s('.tkn.on')) return; push(m);\n    },\n    keep(b) { b?.classList.add('yes'); push(); kept = true; },\n    prog(f, t)"),
("    at(i, hop, txt) { api.prog(Math.min(1, i / n), txt","    at(i, hop, txt) { api.snap(); api.prog(Math.min(1, i / n), txt"),
("    goal() { if (tk.m)","    goal() { api.snap(); gone = true; if (tk.m)"),
("lastAct = Date.now(); el.remove(); document.body","lastAct = Date.now(); el.remove(); document.body") if False else ("AUTO.end(); capSave(); removeEventListener('keydown', key); el.remove();","AUTO.end(); capSave(); if (cur) cur.hist = []; removeEventListener('keydown', key); el.remove();"),
("  const step1 = (i, n = L.length) => { W.prog(","  const step1 = (i, n = L.length) => { W.snap(); W.prog("),
("focus(i); step1(k, Q.length);","step1(k, Q.length); focus(i);"),
("play = () => duoSay(spk(who) + en); scene(i, role); step1(i);","play = () => duoSay(spk(who) + en); step1(i); scene(i, role); W.model = play;"),
("    quiet(); const t = tok, have = clips.some(Boolean);","    quiet(); W.snap(); const t = tok, have = clips.some(Boolean);"),
("if (x.end) { quiet(); t = tok;","if (x.end) { W.snap(); quiet(); t = tok;"),
("if (b.textContent === en) { sfx('ok'); return res(); }","if (b.textContent === en) { sfx('ok'); W.keep(b); return res(); }"),
("if (b.textContent === x.a) { sfx('ok'); return res(); }","if (b.textContent === x.a) { sfx('ok'); W.keep(b); return res(); }"),
("if (b.textContent === enTh(w)) return ok();","if (b.textContent === enTh(w)) { W.keep?.(b); return ok(); }"),
("shuffle(ws).map(x => `<button type=\"button\">${esc(enTh(x))}</button>`)","shuffle(ws).map(x => `<button type=\"button\"${EYE() && x === w ? ' data-ok' : ''}>${esc(enTh(x))}</button>`)"),
("setTimeout(() => { if (P.contains(b)) ok(); }, 500);","setTimeout(async () => { await LOOK.p; if (P.contains(b)) { W.keep?.(); ok(); } }, 500);"),
("setTimeout(() => { if (g.isConnected) { removeEventListener('resize', draw); done(bad < 2); } }, 1100);","setTimeout(async () => { await LOOK.p; if (g.isConnected) { removeEventListener('resize', draw); done(bad < 2); } }, 1100);"),
("    if (on || !box.isConnected) return; on = true; one.classList","    if (LOOK.p) return LOOK.p.then(hide); if (on || !box.isConnected) return; on = true; one.classList"),
("  if (q.say || q.dia && !q.after) { sayQ();","  if (W.plain && (q.say || q.dia || q.big)) W.model = async () => { if (!q.dia) return duoSay(q.say || q.big); for (const x of q.dia) { if (!await duoSay(x)) break; await sleep(250); } };\n  if (q.say || q.dia && !q.after) { sayQ();"),
("W.label('默写单词'); W.prog(","W.label('默写单词'); if (EYE()) W.snap(); W.prog("),
("  if (m === 'ear') { $('.ear', P).onclick = play; play(); }","  W.model = play; if (m === 'ear') { $('.ear', P).onclick = play; play(); }"),
# ---- How old are you? ----
("  function start(i) { quiet(); ri = i;","  // 课本第 4 页小调查里的问年龄，跟读的时候接在课文后面\n  const ASK9 = [[A, 'How old are you?', '你几岁了？'], [B, 'I\\'m nine.', '我九岁。']], linesOf = r => r.id === 'f' ? [...L, ...ASK9] : L;\n  function start(i) { quiet(); ri = i;"),
("  const paint = r => { box().innerHTML = L.map(","  const paint = r => { box().innerHTML = linesOf(r).map("),
("  function speak(r) {\n    const all","  function speak(r) {\n    const L = linesOf(r), all"),
("['你几岁了？', 'How old are you?', A], ['嗨！我是张鹏。', 'Hi! I\\'m Zhang Peng.', A]];","['你几岁了？', 'How old are you?', A], ['嗨！我是张鹏。', 'Hi! I\\'m Zhang Peng.', A], ['我九岁。', 'I\\'m nine.', B]];"),
("rotate(r.id, SENT, ear ? 3 : 4)","rotate(r.id, SENT, 3)"),
("['What\\'s your name?', 'My name\\'s Amy Green.', A], ['Where are you from?', 'I\\'m from the UK.', A], ['I\\'m new here.', 'Me too!', B]], [[","['What\\'s your name?', 'My name\\'s Amy Green.', A], ['Where are you from?', 'I\\'m from the UK.', A], ['I\\'m new here.', 'Me too!', B], ['How old are you?', 'I\\'m nine.', A]], [["),
("['Where are you from?', 'I\\'m from Shandong, China.', B], ['I\\'m new here.', 'Me too!', B]]];","['Where are you from?', 'I\\'m from Shandong, China.', B], ['I\\'m new here.', 'Me too!', B], ['How old are you?', 'I\\'m nine.', A]]];"),
("'中国是 China，UK 是英国。', A]\n","'中国是 China，UK 是英国。', A],\n    ['你几岁了？', 'How _ are you?', 'old', ['from', 'name'], 'old 说的是年纪，How old 就是问“几岁”。', A]\n"),
("  ].map(([z, up, a, no, ex, who]) => ({ z, up, a, no, ex, who }));","    , ['他问你几岁了', 'How old are you?', 'I\\'m nine.', ['I\\'m new here.', 'I\\'m from the UK.'], 'How old 问的是几岁，回答要说 I\\'m 加数字。', A]\n  ].map(([z, up, a, no, ex, who]) => ({ z, up, a, no, ex, who }));"),
("picks(r, rotate('nx', NX, 3),","picks(r, [...rotate('nx', NX.slice(0, -1), 2), NX.at(-1)],"),
("rotate('lzh', SENT, 4).map(([z, en, w]) => [en, z, w]), P = shuffle(Q).slice(0, 2),","[...rotate('lzh', SENT.filter(x => !/old|nine/.test(x[1])), 3), SENT.find(x => /old/.test(x[1]))].map(([z, en, w]) => [en, z, w]), P = [shuffle(Q.filter(x => !/old/.test(x[0])))[0], Q.find(x => /old/.test(x[0]))],"),
("x: 'What about you?', end: 'I\\'m from Shandong, China.' }] },","x: 'What about you?', end: 'I\\'m from Shandong, China.' }, { h: 'How old are you?', t: '告诉他你几岁', x: 'I\\'m', tip: 'I\\'m ...' }] },"),
("t: '告诉她你来自哪里', x: 'I\\'m from', tip: 'I\\'m from ..., China.' }] }\n","t: '告诉她你来自哪里', x: 'I\\'m from', tip: 'I\\'m from ..., China.' }, { t: '最后问她几岁了', x: 'How old are you?', end: 'I\\'m nine.' }] }\n"),
("old: ['年纪……的；老的', 'əʊld'],","old: ['年纪……的；老的', 'əʊld'], nine: ['九；九岁', 'naɪn'],"),
]
CSS='''/* 20. 上一题：回看做过的题 */
.ckv{flex:none;min-height:44px;padding:0 16px;border:1.5px solid var(--ck-line);border-radius:22px;background:#fff;color:var(--ck);font:600 20px/1 var(--ui,system-ui);white-space:nowrap}.ckv[hidden]{display:none}
.rvw{position:absolute;inset:0;z-index:20;display:flex;flex-direction:column;background:var(--ck-bg)}.rvw header .ckt{flex:1;margin:0}.rvw>.wbrd{flex:1;min-height:0;margin:0 auto;pointer-events:none}.rvw .wpap .yes{border-color:#2f8a4c!important;background:#e8f5ea!important;opacity:1}
.rvw .rvb{flex:none;display:flex;justify-content:center;gap:14px;padding:12px 20px 24px}.rvw .rvb button:disabled{opacity:.4}.rvw #vl svg{width:22px;height:22px;margin-right:6px;fill:currentColor}.rvw #vl[hidden]{display:none}
@media(max-height:760px){.ckin .pg .mtg button{min-height:74px}.ckin .phn{padding-block:7px}}
@media(max-width:600px){.ckv{padding:0 14px;font-size:22px}.ckv span{display:none}.rvw .rvb{gap:8px;padding:10px}.rvw .cbtn{padding:0 12px;font-size:17px}}
'''
