  // ================= 课后：生活小测（看图、听题）和知识卡 =================
  const VIO = '#7c3aed';
  const bigTh = (H, v, cx = 520) => { const px = 11, Y = c => 360 - (c - 25) * px, y = Y(v);
    return `<rect x="${cx - 44}" y="120" width="88" height="500" rx="30" fill="#fffefb" stroke="${H.INK}" stroke-width="6"/><rect x="${cx - 24}" y="${n(y)}" width="48" height="${n(600 - y)}" fill="#ef4444"/><path d="M${cx - 24} ${n(y)}h48" stroke="#7f1d1d" stroke-width="6"/><rect x="${cx + 62}" y="140" width="34" height="440" rx="8" fill="#fef9c3" stroke="${H.INK}" stroke-width="4"/>` +
      Array.from({ length: 19 }, (_, i) => 8 + i * 2).map(c => `<path d="M${cx + 64} ${n(Y(c))}h${c % 10 ? 15 : 30}" stroke="${H.INK}" stroke-width="${c % 10 ? 3 : 5}"/>`).join('') + [10, 20, 30, 40].map(c => H.txt(cx + 130, Y(c), c, 34)).join(''); };
  const QP = {
    hot: H => H.room() + H.glass(640, 580, 270, 240, 0.72, '#fdba74') + H.steam(740, 320) + H.thermo(500, 330, 20, 230, { noNum: 1 }) + `<path d="M545 330Q600 300 625 390" fill="none" stroke="${VIO}" stroke-width="7" stroke-linecap="round" stroke-dasharray="14 12"/>` + H.arrow(622, 380, 632, 430, VIO, 7) + H.tag(640, 622, '热水', '#c2410c', '#fff7ed', 32) + H.txt(860, 250, '？', 110, VIO),
    eyes: H => H.scaleView('none') + [[106, -27], [338, 0], [570, 27]].map(([y, a], i) => `<path d="M806 ${n(338 + (y - 338) * 0.904)}L390 338" stroke="${VIO}" stroke-width="5" stroke-dasharray="14 11" stroke-linecap="round"/>` + H.eye(850, y, VIO, a) + H.tag(958, y, `${i + 1} 号`, VIO, '#f5f3ff', 34)).join(''),
    ice0: H => H.room() + H.at(640, 620, `<g transform="translate(-640,-620)">${H.beaker(640, 620, 0.4)}</g>`, 1.15) + H.thermo(720, 460, 0, 250, { noNum: 1 }) + `<rect x="690" y="196" width="112" height="224" rx="20" fill="#fffaf0" stroke="${VIO}" stroke-width="6"/>` + H.txt(746, 308, '？℃', 46, VIO),
    snow: H => H.outdoor(false) + H.sun + H.man(560, 560, 0.35, 1.25) + H.txt(860, 330, '好冷！', 54, '#0369a1') + H.txt(860, 410, '为什么？', 44, VIO),
    read: H => H.room(640) + bigTh(H, 26) + H.tag(860, 250, '几度？', VIO, '#f5f3ff', 44) + H.arrow(780, 349, 700, 349, VIO, 8),
    ice: H => H.freezer() + H.iceCup(430, 380, 1.35, 0) + H.arrow(565, 390, 715, 390, '#0284c7', 14) + H.iceCup(850, 380, 1.35, 1) + H.txt(640, 330, '热往哪跑？', 40, VIO)
  };
  const CP = {
    zhang: H => { const k = 0.5 - 0.5 * Math.cos(H.t / 1300); return H.room() + H.glass(420, 590, 240, 220, 0.72, '#7dd3fc', H.iceBlock(360, 440, 50, 44, 6, -8)) + H.thermo(450, 530, 8 - 8 * k, 270, { noNum: 1 }) + H.glass(860, 590, 240, 220, 0.72, '#fdba74') + H.steam(930, 330) + H.thermo(840, 530, 20 + 24 * k, 270, { noNum: 1 }) + H.arrow(320, 270, 320, 350, '#0284c7', 13) + H.arrow(740, 350, 740, 270, '#dc2626', 13); },
    ping: H => H.scaleView('flat'),
    rong: H => H.room() + H.puddle(640, 548, 200, '#7dd3fc') + H.iceBlock(630, 440, 190, 176, 9) + H.heatRun([[330, 240, 520, 380], [330, 500, 500, 460], [950, 240, 770, 380], [950, 500, 780, 460]], 1900, 1.15),
    ning: H => H.freezer() + H.iceCup(640, 375, 1.6, 0.5 - 0.5 * Math.cos(H.t / 1900), 0, ['#7dd3fc', '#e0f2fe', '#7dd3fc']) + H.heatRun([[530, 380, 330, 220], [530, 450, 300, 430], [750, 380, 950, 220], [750, 450, 980, 430]], 1900, 1.15),
    zero: H => H.room() + H.at(480, 620, `<g transform="translate(-480,-620)">${H.beaker(480, 620, 0.35 + 0.25 * Math.sin(H.t / 1500))}</g>`, 1.1) + H.thermo(860, 540, 0, 350, { s: 1.05 }) + `<circle cx="860" cy="${n(540 + 1.05 * (-34 - 10 / 60 * 300))}" r="${n(34 + 3 * Math.sin(H.t / 180))}" fill="none" stroke="#0284c7" stroke-width="7"/>`,
    xue: H => H.outdoor(false) + H.sun + H.man(640, 580, 0.3 + 0.2 * Math.sin(H.t / 1500), 1.3) + H.heatRun([[270, 230, 510, 400], [270, 500, 480, 490], [1010, 260, 770, 400], [1010, 500, 800, 490]], 2000, 1.15)
  };
  const draw = (g, fn) => { const last = g._t || 0, t = performance.now(); if (t - last < 40) return; g._t = t; g.innerHTML = labFx(t, H => fn(Object.assign(H, { t }))); };
  const live = (svg, fn) => { const g = svg.querySelector('g'); (function f() { if (!svg.isConnected) return; draw(g, fn); requestAnimationFrame(f); })(); };
  const picSvg = k => `<svg class="qz-pic" data-ph="${k}" viewBox="160 56 960 608" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g></g></svg>`;
  const qpic = k => { setTimeout(() => document.querySelectorAll(`svg[data-ph="${k}"]`).forEach(s => { if (!s._on) { s._on = 1; live(s, QP[k]); } })); return `<div class="qz-old">${picSvg(k)}</div>`; };
  // 读题：有录音才念；没录好的句子不用别的声音顶替
  let rdTok = 0; const rdOn = () => { try { return localStorage.getItem('yuxi-kxread') !== '0'; } catch (e) { return true; } };
  const quiet = () => { rdTok++; REC.stop(); };
  const speak = async (...ts) => { quiet(); const my = rdTok, h = location.hash; for (const t of ts) { if (!REC.has(t)) continue; if (my !== rdTok || location.hash !== h) return; try { await REC.play(t, 1, () => { if (location.hash !== h) quiet(); }); } catch (e) { return; } } };
  const hear = t => { if (REC.has(t)) return speak(t); if ($('.qz-no-rec')) return; const d = document.createElement('div'); d.className = 'qz-no-rec'; d.textContent = '这句的声音还没录好'; document.body.append(d); setTimeout(() => d.remove(), 1800); };
  addEventListener('hashchange', () => { if (/^#kx1-l2/.test(location.hash) || rdTok) quiet(); });
  const rich = s => s.replace(/【(.+?)】/g, '<mark>$1</mark>');
  const quiz2 = (box, st) => {
    const all = st.qs.map((q, i) => ({ ...q, qid: `${cur.sk}-${i}` }));
    const run = (qs, again) => { let i = 0, right = 0; const wrong = [];
      const show = () => { quiet(); if (i >= qs.length) return end();
        const q = qs[i], bad = new Set(); let over = false;
        box.innerHTML = `<div class="qz-hd"><b class="qz-no">第 ${i + 1} 题</b><span>共 ${qs.length} 题</span><i class="qz-dots" aria-hidden="true">${qs.map((_, j) => `<u class="${j < i ? 'ok' : j === i ? 'on' : ''}"></u>`).join('')}</i><button type="button" class="qz-sw" id="rs" role="switch" aria-checked="${rdOn()}">读题<em></em></button></div>
          <div class="qz"><div class="qz-l">${picSvg(q.ph)}</div><div class="qz-r"><div class="qz-q"><p><b>${i + 1}.</b> ${esc(q.q)}</p><button type="button" class="qz-sp" id="sp" aria-label="再听一遍">${I.spk}</button></div><div class="qz-o">${q.o.map((x, j) => `<button type="button" data-j="${j}"><span>${'ABC'[j]}</span>${esc(x)}</button>`).join('')}</div><div class="qz-f" aria-live="polite"></div></div></div>`;
        live($('.qz-pic', box), QP[q.ph]); if (rdOn()) speak(q.rd);
        $('#rs', box).onclick = e => { const on = !rdOn(); try { localStorage.setItem('yuxi-kxread', on ? '1' : '0'); } catch (x) {} e.currentTarget.setAttribute('aria-checked', on); on ? speak(q.rd) : quiet(); };
        $('#sp', box).onclick = () => hear(q.rd);
        const B = [...box.querySelectorAll('.qz-o button')], F = $('.qz-f', box);
        B.forEach(b => b.onclick = () => { if (over) return; const j = +b.dataset.j;
          const fin = ok => { over = true; B.forEach((x, k) => { x.disabled = true; if (k === q.a) x.className = 'right'; }); F.innerHTML = `<div class="qz-ex ok"><b>${ok ? '答对啦！' : '正确答案是 ' + 'ABC'[q.a]}</b>${esc(q.ex)}</div><button type="button" class="lb-go" id="qn">${i < qs.length - 1 ? '下一题' : '看成绩'}</button>`; $('#qn', box).onclick = () => { i++; show(); }; $('#qn', box).focus({ preventScroll: true }); if (rdOn()) ok ? speak('答对啦！', q.ex) : speak(q.ex); else quiet(); };
          if (j === q.a) { if (!bad.size) { right++; record(q.qid, true); } sfx('star'); return fin(true); }
          b.className = 'gone'; b.disabled = true; bad.add(j);
          if (bad.size === 1) { wrong.push(q); record(q.qid, false); F.innerHTML = `<div class="qz-ex"><b>再想一想</b>${esc(q.h)}</div>`; if (rdOn()) speak(q.h); else quiet(); } else fin(false); }); };
      const end = () => { if (!again) markDone({ sc: right, tot: qs.length }); box.innerHTML = `<div class="score"><div class="n">${right}/${qs.length}</div><p class="big">${right === qs.length ? '全都一次答对，太棒了！' : '一次就答对 ' + right + ' 题。答错的题放进错题本了，再做一遍就记住了。'}</p></div><div class="row" style="justify-content:center">${wrong.length ? '<button type="button" class="btn" id="ag">错题再做一遍</button>' : ''}<button type="button" class="btn pri" id="fn">去看知识卡</button></div>`; $('#ag', box)?.addEventListener('click', () => run(wrong, true)); $('#fn', box).onclick = () => go(`${cur.u.id}-${cur.l.id}-sum`); };
      show(); };
    const r = D['s_' + cur.sk];
    box.innerHTML = `<h2>生活小测</h2><div class="qz-in">${picSvg('eyes')}<div><p class="big">${all.length} 道看图题</p><p class="mute">答错了先给提示，可以再选一次。</p>${r?.tot ? `<p>上次成绩：<b>${r.sc}/${r.tot}</b></p>` : ''}<button type="button" class="qz-sw" id="rs" role="switch" aria-checked="${rdOn()}">老师读题<em></em></button><button type="button" class="lb-go" id="go">开始做题</button></div></div>`;
    live($('.qz-pic', box), QP.eyes); $('#rs', box).onclick = e => { const on = !rdOn(); try { localStorage.setItem('yuxi-kxread', on ? '1' : '0'); } catch (x) {} e.currentTarget.setAttribute('aria-checked', on); };
    $('#go', box).onclick = () => { REC.unlock(); run(all); };
  };
  const CARDS = @@CARDS@@;
  const cards2 = box => { let i = 0; const seen = new Set(D['s_' + cur.sk]?.seen || []);
    const show = () => { quiet(); const c = CARDS[i], open = seen.has(i);
      box.innerHTML = `<h2>知识卡</h2><div class="kc"><div class="kc-c" style="--k:${c.col}">${picSvg('c' + i)}<div class="kc-t"><p class="kc-q">${c.q}</p>${open ? `<b>${c.k}</b><p>${rich(c.s)}</p>` : `<button type="button" id="op">想好了，看答案</button>`}</div>${open ? `<button type="button" class="qz-sp" id="sp" aria-label="听一听">${I.spk}</button>` : ''}</div>
        <div class="kc-n"><button type="button" class="btn" id="pv" ${i ? '' : 'disabled'}>上一张</button><i class="qz-dots" aria-hidden="true">${CARDS.map((_, j) => `<u class="${j === i ? 'on' : seen.has(j) ? 'ok' : ''}"></u>`).join('')}</i>${i < CARDS.length - 1 ? `<button type="button" class="btn pri" id="nx">下一张</button>` : `<button type="button" class="btn pri" id="ok" ${seen.size < CARDS.length ? 'disabled' : ''}>都记住啦</button>`}</div>`;
      live($('.qz-pic', box), CP[c.p]);
      $('#op', box)?.addEventListener('click', () => { seen.add(i); saveStep({ seen: [...seen] }); REC.unlock(); show(); if (rdOn()) speak(c.rd); }); $('#sp', box)?.addEventListener('click', () => hear(c.rd));
      $('#pv', box).onclick = () => { i--; show(); }; $('#nx', box)?.addEventListener('click', () => { i++; show(); });
      $('#ok', box)?.addEventListener('click', e => { markDone({ seen: [...seen] }); sfx('star'); e.currentTarget.textContent = '完成了 ✓'; }); };
    show(); };
  const qzCss = document.createElement('style'); qzCss.textContent = `
.qz-pic{width:100%;display:block;border-radius:18px;border:3px solid #e2cfa9;background:#fff8e8;aspect-ratio:960/608;font-family:-apple-system,system-ui,"PingFang SC","Microsoft YaHei",sans-serif}
.qz-no-rec{position:fixed;left:50%;bottom:60px;transform:translateX(-50%);background:#3b2f26;color:#fff;border-radius:99px;padding:10px 22px;font-size:17px;z-index:99}.qz-old{max-width:440px;margin:0 0 12px}
.qz-hd{display:flex;align-items:center;gap:12px;margin-bottom:14px}.qz-no{background:var(--c);color:#fff;border-radius:99px;padding:5px 18px;font-size:20px}.qz-dots{display:flex;gap:7px;flex:1;justify-content:center}.qz-dots u{width:12px;height:12px;border-radius:50%;background:var(--line)}.qz-dots .on{background:#f59e0b;transform:scale(1.25)}.qz-dots .ok{background:#16a34a}
.qz-sw{border:0;background:none;display:inline-flex;align-items:center;gap:8px;min-height:44px;font-weight:700;font-size:17px;padding:0}.qz-sw em{width:50px;height:28px;border-radius:99px;background:#b9b2a6;position:relative;transition:.15s}.qz-sw em::after{content:'';position:absolute;left:3px;top:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:.15s}.qz-sw[aria-checked=true] em{background:#16a34a}.qz-sw[aria-checked=true] em::after{left:25px}
.qz{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:20px;align-items:start}.qz-q{display:flex;gap:10px;align-items:flex-start;margin-bottom:12px}.qz-q p{margin:0;flex:1;font-size:22px;font-weight:700;line-height:1.4}.qz-sp{flex:none;width:48px;height:48px;border-radius:50%;border:0;background:var(--cs,#e3f1ee);color:var(--c);display:grid;place-items:center}
.qz-o{display:grid;gap:10px}.qz-o button{min-height:56px;border:2.5px solid var(--line);border-radius:16px;background:var(--card);font-size:19px;text-align:left;padding:8px 14px;display:flex;gap:10px;align-items:center}.qz-o span{flex:none;width:30px;height:30px;border-radius:50%;background:var(--soft);display:grid;place-items:center;font:700 16px system-ui}.qz-o .right{background:#dcfce7;border-color:#16a34a}.qz-o .right span{background:#16a34a;color:#fff}.qz-o .gone{background:#ececec;border-color:#cfcfcf;color:#8f8f8f}
.qz-ex{margin:12px 0;padding:12px 14px;border-radius:14px;background:#fff7e6;border-left:6px solid #f59e0b;font-size:18px}.qz-ex b{display:block}.qz-ex.ok{background:#ecfdf3;border-color:#16a34a}
.qz-in{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:22px;align-items:center;margin-top:14px}.qz-in .lb-go{margin-top:12px}
.kc{max-width:640px;margin:12px auto 0}.kc-c{position:relative;border:4px solid var(--k);border-radius:24px;overflow:hidden;background:var(--card)}.kc-c .qz-pic{border:0;border-radius:0;aspect-ratio:16/8.6}.kc-t{text-align:center;padding:12px 70px 16px;min-height:148px;display:grid;align-content:center;gap:4px}.kc-t p{margin:0;font-size:19px}.kc-t .kc-q{font-size:20px;font-weight:700}.kc-t b{font-size:36px;line-height:1.2;color:var(--k)}.kc-t mark{background:linear-gradient(transparent 55%,#fde68a 55%);color:inherit;font-weight:700}.kc-t button{justify-self:center;min-height:48px;border:0;border-radius:14px;background:var(--k);color:#fff;font-weight:700;font-size:18px;padding:0 26px;margin-top:6px}.kc-c .qz-sp{position:absolute;right:14px;bottom:16px}.kc-n{display:flex;align-items:center;gap:12px;margin-top:14px}
@media(max-width:760px){.qz,.qz-in{grid-template-columns:minmax(0,1fr)}}`; document.head.append(qzCss);
  Object.assign(window.PH2, { quiz2, cards2, qpic });
