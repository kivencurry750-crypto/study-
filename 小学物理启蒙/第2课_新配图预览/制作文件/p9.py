def load(p):
    global s; s=open(p,encoding='utf-8').read()
def r(a,b,c=1):
    global s
    assert s.count(a)==c,(s.count(a),a[:90]); s=s.replace(a,b)
def save(p): open(p,'w',encoding='utf-8').write(s)
load('src/scenes2_v44.js')
r("txt(sx + 46, Y(v) + (v === 20 && st === 'flat' ? 28 : 0), v,","txt(st === 'none' || nl ? sx - 49 : sx + 46, Y(v) + (v === 20 && st === 'flat' && !nl ? 28 : 0), v,")
r("scaleView = (st, cnt = 0) =>","scaleView = (st, cnt = 0, nl = 0) =>")
r("L${x0} ${y20}\" stroke=\"${col}\"","${nl ? `H${sx - 20}M${sx - 76} ${y20}` : ''}L${x0} ${y20}\" stroke=\"${col}\"")
save('src/scenes2.js')
load('src/lab.js')
r("  const labPage = box => {","""  // 返回一层一层退：做题、看卡、做实验算“里面一层”，返回先回到开始页，再返回才出去。浏览器后退键走同一条路
  let inn = null, atHash = location.hash; const reopen = {};
  const enter = (kind, k, back) => { try { history[inn ? 'replaceState' : 'pushState']({ kx: kind, k }, ''); } catch (e) {} inn = { back, hash: location.hash }; fsFit(); };
  const leaveTo = h => { inn = null; try { history.replaceState(null, '', '#' + h); } catch (e) { location.hash = h; return; } dispatchEvent(new HashChangeEvent('hashchange')); };
  if (history.state?.kx) try { history.replaceState(null, ''); } catch (e) {}
  addEventListener('popstate', e => { if (location.hash !== atHash) { inn = null; return; } if (inn) { const l = inn; inn = null; l.back(); fsFit(); return; } const f = e.state?.kx && reopen[e.state.kx]; if (f) { inn = { hash: location.hash }; f(e.state.k); } });
  addEventListener('hashchange', () => { atHash = location.hash; if (inn && inn.hash !== atHash) inn = null; });
  document.addEventListener('click', e => { const g = inn && e.target.closest?.('[data-go]'); if (!g) return; e.preventDefault(); e.stopPropagation(); if (g.classList.contains('bk') || '#' + g.dataset.go === location.hash) history.back(); else leaveTo(g.dataset.go); }, true);
  const labPage = box => {""")
r("if (b) openLab(b.dataset.lab, paint); };","if (b) openLab(b.dataset.lab, paint); }; reopen.lab = k => LABS[k] && openLab(k, paint);")
r("if (e.key === 'Escape' && !isFull()) close(); }; addEventListener('keydown', esc1);","if (e.key === 'Escape' && !isFull()) history.back(); }; addEventListener('keydown', esc1); enter('lab', key, close);")
r("if (a === 'close') return close();","if (a === 'close') return history.back();")
r("go(`${cur.u.id}-${cur.l.id}-quiz`)","leaveTo(`${cur.u.id}-${cur.l.id}-quiz`)")
r("on = !!m && isFull()","on = !!m && !!inn && isFull()")
r('say(k, ...more) { const s','say(k, ...mo) { const more = mo.filter(Boolean), s')
r("d.classList.toggle('kxfs', on);","d.classList.toggle('kxfs', on); const st0 = !!m && !inn && isFull() && innerWidth >= 1000; d.classList.toggle('kxst', st0); if (st0) d.style.setProperty('--sz', k(innerWidth / 1245, (innerHeight - 90) / 560, 1.6));")
r("body.kxfs .al{display:none!important}","body.kxst main{max-width:none!important}body.kxst .act.rl{width:1208px;max-width:none!important;margin:0 auto!important;zoom:var(--sz)}body.kxfs .al{display:none!important}")
save('src/lab.js')
load('src/quiz.js')
r("o ? H.scaleView('flat')","o ? H.scaleView('flat', 0, 1)")
r("${n(338 + (y - 338) * 0.904)}L390 338\"","${n(338 + (y - 338) * 0.904)}${i === 1 ? 'H500M444 338' : ''}L390 338\"")
r("const run = (qs, again) => { let i = 0, right = 0; const wrong = [];","""const run = (qs, again, old) => { let i = old?.i || 0, right = old?.right || 0, had = old?.bad || []; const wrong = (old?.wrong || []).map(j => qs[j]).filter(Boolean);
      // 做到哪里记下来，返回以后能接着做
      const keep = (at, bad = []) => { if (!again) saveStep({ go: { i: at, right, wrong: wrong.map(q => qs.indexOf(q)), bad } }); };
      enter('quiz', 0, () => { quiet(); box.classList.remove('qz-on'); quiz2(box, st); });""")
r("const fin = ok => { over = true;","const fin = ok => { over = true; keep(i + 1);")
r("F.innerHTML = `<div class=\"qz-ex\"><b>再想一想</b>","keep(i, [j]); F.innerHTML = `<div class=\"qz-ex\"><b>再想一想</b>")
r("else quiet(); } else fin(false); }); };","else quiet(); } else fin(false); });\n        had.forEach(j => { bad.add(j); B[j].className = 'gone'; B[j].disabled = true; F.innerHTML = `<div class=\"qz-ex\"><b>再想一想</b>${esc(q.h)}</div>`; }); had = []; };")
r("if (!again) markDone({ sc: right, tot: qs.length });","if (!again) { markDone({ sc: right, tot: qs.length }); saveStep({ go: null }); }")
r("go(`${cur.u.id}-${cur.l.id}-sum`)","leaveTo(`${cur.u.id}-${cur.l.id}-sum`)")
r("    const r = D['s_' + cur.sk];\n","    const r = D['s_' + cur.sk], old = r?.go && (r.go.i || r.go.bad?.length) ? r.go : null;\n")
r("<button type=\"button\" class=\"lb-go\" id=\"go\">开始做题</button>","<button type=\"button\" class=\"lb-go\" id=\"go\">${old ? old.i < all.length ? `接着做第 ${old.i + 1} 题` : '看成绩' : '开始做题'}</button>${old ? '<button type=\"button\" class=\"lb-go lb-g2\" id=\"re\">重新做</button>' : ''}")
r("$('#go', box).onclick = () => { REC.unlock(); run(all); };","$('#go', box).onclick = () => { REC.unlock(); run(all, false, old); }; $('#re', box)?.addEventListener('click', () => { REC.unlock(); saveStep({ go: null }); run(all); }); reopen.quiz = () => $('#go', box)?.click();")
r("  const cards2 = box => { let i = 0; const seen","""  const cards2 = box => { const R0 = D['s_' + cur.sk], at = R0?.pg || 0, begin = i => { REC.unlock(); enter('sum', 0, () => { quiet(); cards2(box); }); cards3(box, i); };
    box.innerHTML = `<h2>知识卡</h2><div class="qz-in">${picSvg('c0')}<div><p class="big">${CARDS.length} 张看图卡</p><p class="mute">先自己想一想，再看答案。最后一张是总结。</p><button type="button" class="lb-go" id="go">${at ? `接着看第 ${at + 1} 张` : R0?.done ? '再看一遍' : '开始看'}</button>${at ? '<button type="button" class="lb-go lb-g2" id="re">从头看</button>' : ''}</div></div>`;
    live($('.qz-pic', box), CP.zhang); $('#go', box).onclick = () => begin(at); $('#re', box)?.addEventListener('click', () => begin(0)); reopen.sum = () => $('#go', box)?.click(); };
  const cards3 = (box, i) => { const seen""")
r("const show = () => { quiet(); const c = CARDS[i];","const show = () => { quiet(); const c = CARDS[i]; saveStep({ pg: i });")
r("markDone({ seen: [...seen] }); sfx","markDone({ seen: [...seen] }); saveStep({ pg: 0 }); setTimeout(() => inn && box.isConnected && $('#ok', box) && history.back(), 1100); sfx")
r(".qz-in .lb-go{margin-top:12px}",".qz-in .lb-go{margin-top:12px}.lb-g2{background:none!important;color:var(--c)!important;border:2.5px solid var(--c)!important}")
save('src/quiz.js')
