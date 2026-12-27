R=[
# 状态
("function endCard(W, { title, stars, big, extra = '', left, head }) {\n","function endCard(W, { title, stars, big, extra = '', left, head }) {\n  if (EYE()) { head = title + '，看完了'; big = ''; extra = ''; stars = 3; }\n"),
("function sfx(kind) {","// 家长预览：不开话筒、不用说话、不记任何东西\nconst EYE = () => !!PV?.eye; let hush = false;\nfunction sfx(kind) {\n  if (hush) return;"),
("    get on() { return on && !fail; }, get hold()","    get on() { return on && !fail && !EYE(); }, get hold()"),
("      if (!api.on || hold || earOf() !== 'dict') return;","      if (EYE() || !api.on || hold || earOf() !== 'dict') return;"),
("const turnNo = id => { let m = {};","const turnNo = id => { if (EYE()) { const k = PV.no ||= {}; k[id] = (k[id] ?? -1) + 1; return k[id]; } let m = {};"),
("    if (!n || !W?.el?.isConnected) return;","    if (EYE() || !n || !W?.el?.isConnected) return;"),
("  line: (n, a) => `<p","  line: (n, a) => EYE() ? '' : `<p"),
("  if (PV) return `<p class=\"mute\">${PV.re","  if (EYE()) return '<p class=\"mute\">这是家长预览，没有录音，也不记分、不记打卡</p>'; if (PV) return `<p class=\"mute\">${PV.re"),
# 顶栏
("api.mode = draw; draw(); el.addEventListener('click', e => LOOK.tap(e, api), true);","api.mode = draw; draw(); el.addEventListener('click', e => LOOK.tap(e, api), true);\n  if (EYE()) { el.classList.add('eye'); sw.insertAdjacentHTML('beforebegin', '<b class=\"eyb\">家长预览</b><button type=\"button\" class=\"eys\">跳过</button>'); $('.eys', el).onclick = () => eyeSkip(api); }"),
# 朗读的地方
("function ckTurn(W, target, o) {\n","""function eyeTurn(W, o) {
  let tok = 0, off = false; const act = () => $('.wact', W.paper), model = o.model || (() => {}), next = () => { if (off) return; off = true; stopSay(); o.keep(3); o.shown?.(3); o.next(); };
  const show = () => { const a = act(); if (off || !a) return; a.innerHTML = `<p class="eyt">孩子在这里开口读，读完自动打分</p><div class="row"><button type="button" class="cbtn wh" id="eya">${I.spk}听原音</button><button type="button" class="cbtn" id="eyn">下一题</button></div>`; $('#eya', a).onclick = () => model(); $('#eyn', a).onclick = next; };
  const api = { reset() { tok++; show(); }, async again(play) { const t = ++tok; show(); await play(); if (t === tok) show(); }, wait() { show(); }, look() {}, mode() {}, next, off() { tok++; off = true; if (W.turnNow === api) W.turnNow = null; } };
  return W.turnNow = api;
}
// “跳过”：朗读的直接过，选择的替他选对，拼的替他拼好
function eyeSkip(W) {
  const P = W.paper, q = s => $(s, P), all = s => [...P.querySelectorAll(s)]; LOOK.shut(true); if (W.turnNow?.next) return W.turnNow.next();
  const nx = q('#rn') || q('#tn') || q('#gn') || q('#ds') || q('.sp ~ .qf .qn'), B = all('.bks span:not(.in)'), M = all('.mch [data-a]:not(.good)'); if (W.skip && !nx) return W.skip();
  hush = true; try {
    if (q('.cdf input')) { const n = q('.cdf input'); if (!n.value.trim()) n.value = n.placeholder; q('#tn').click(); }
    else if (nx) nx.click();
    else if (q('.dbk button')) { if (!q('.dbk button').disabled) q('.dbk button').click(); }
    else if (M.length) M.forEach(a => { a.click(); q(`.mch [data-b="${a.dataset.a}"]`).click(); });
    else if (B.length && q('.bkq')) B.forEach(s => all('.bkq button').find(b => !b.disabled && b.textContent === s.textContent)?.click());
    else if (q('.pks > div:last-child button')) q('[data-ok]')?.click();
    else stopSay();
  } finally { hush = false; }
}
function ckTurn(W, target, o) {
  if (EYE()) return eyeTurn(W, o);
"""),
# runLevel 跳过
("    const p = Q[i]; W.at(Math.min(i, n - 1), hop && i < n, p.again ? '错题再来' : ''); W.label(p.name);","    const p = Q[i]; W.at(Math.min(i, n - 1), hop && i < n, p.again ? '错题再来' : ''); W.label(p.name); if (EYE()) W.skip = () => done(true);"),
("    if (!W) return; const p = Q[i];\n","    if (!W) return; if (EYE()) ok = true; const p = Q[i];\n"),
("    if (!W) return; quiet(); if (i >= Q.length) { W.goal?.();","    if (!W) return; quiet(); if (i >= Q.length) { W.skip = null; W.goal?.();"),
# 选句子：标出对的，供跳过用
("<div>${shuffle([en, ...no]).map(x => `<button type=\"button\">${esc(x)}</button>`).join('')}</div>","<div>${shuffle([en, ...no]).map(x => `<button type=\"button\"${EYE() && x === en ? ' data-ok' : ''}>${esc(x)}</button>`).join('')}</div>"),
("if ((miss || s < 2) && low.length < 2) low.push(Q[k]);","if ((miss || s < 2) && low.length < 2 && !EYE()) low.push(Q[k]);"),
("if (MYREC.can && !MYREC.on) {","if (!EYE() && MYREC.can && !MYREC.on) {"),
("正在放映……' : '这里录不了音","正在放映……' : EYE() ? '孩子的录音会放在这里，预览先放课文原声' : '这里录不了音"),
("      const clip = await CLIP.make(MYREC.blob); if","      const clip = EYE() ? null : await CLIP.make(MYREC.blob); if"),
("      clips[i] = await CLIP.make(MYREC.blob); if","      clips[i] = EYE() ? null : await CLIP.make(MYREC.blob); if"),
("if (!ok) continue; try { localStorage.setItem('yuxi-card'","if (!ok) continue; if (!EYE()) try { localStorage.setItem('yuxi-card'"),
# 名片：预览不带出孩子写过的
("old = readCard(), now = {}","old = EYE() ? { name: 'Li Ming', home: 'Beijing', age: '9' } : readCard(), now = {}"),
# 入口
("  $('#mall', el).onclick = () => allPanel(u);","  $('#mall', el).onclick = () => allPanel(u);\n  if (u.id === 'en1') { const b = document.createElement('button'); b.type = 'button'; b.className = 'mbtn'; b.id = 'meye'; b.textContent = '家长预览'; $('#mall', el).before(b); b.onclick = () => eyePanel(u); }"),
("// 所有的课：做过的可以再练；","""// 家长预览：第 1 课四天的打卡随便看
function eyePanel(u) {
  const l = u.lessons[0], S = laySteps(l).filter(s => s.type !== 'sheet'), el = document.createElement('div'); el.className = 'mpanel eyp'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', '家长预览');
  el.innerHTML = `<div class="mp1"><header><h2>家长预览</h2><button type="button" class="wx" aria-label="关闭"><svg viewBox="0 0 24 24"><path d="M5.5 5.5l13 13M18.5 5.5l-13 13"/></svg></button></header><p>看看孩子每天练什么、听听声音。<b>不用说话，不开麦克风，</b>不记分，也不影响孩子的打卡记录。</p><div class="eyg">${[...new Set(S.map(s => s.day))].map(d => `<button type="button" data-d="${d}"><b>第 ${d} 天</b>${S.filter(s => s.day === d).map(s => `<span>${esc(s.title)}</span>`).join('')}</button>`).join('')}</div></div>`;
  mapEl.append(el); const shut = () => el.remove(); $('.wx', el).onclick = shut;
  el.onclick = e => { if (e.target === el) return shut(); const b = e.target.closest('[data-d]'); if (!b) return; shut(); eyeRun(u, S.filter(s => s.day === +b.dataset.d).map(s => `${l.id}:${s.id}`)); };
}
function eyeRun(u, ids) {
  const [id, ...rest] = ids, n = nodeOf(u, id); previewOff(); previewOn(); PV.eye = 1; put('s_' + sk(u, n.l, n.st), {}); startNode(u, id, true);
  cur.adv = () => { leave(u, false, rest.length > 0); if (rest.length) eyeRun(u, rest); }; cur.goText = () => rest.length ? '下一项' : '看完了';
}
// 所有的课：做过的可以再练；"""),
]
CSS='''/* 19. 家长预览 */
.eyb{flex:none;padding:8px 16px;border-radius:20px;background:#ffeaa8;color:#6b4300;font:700 20px/1.2 var(--ui,system-ui)}
.eys{flex:none;min-height:44px;padding:0 20px;border:1.5px solid var(--ck-line);border-radius:22px;background:#fff;color:#1f2230;font:600 20px/1 var(--ui,system-ui)}
.ckin.eye :is(.cka,.ckg){display:none!important}.ckin .wact .eyt{color:#6b4300;font-size:24px}.ckin #eya svg{width:22px;height:22px;margin-right:6px;fill:currentColor}
.eyg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:18px}.eyg button{display:grid;gap:6px;padding:20px 22px;border:2px solid #e6d9b8;border-radius:20px;background:#fff;color:#1f2230;text-align:left;font:500 20px/1.35 var(--ui,system-ui)}.eyg button b{font-size:26px}.eyg button:hover{border-color:#6b43b8}
@media(max-width:600px){.eyg{grid-template-columns:1fr}.eyb{font-size:16px;padding:6px 10px}.eys{padding:0 12px;font-size:17px}}
'''
