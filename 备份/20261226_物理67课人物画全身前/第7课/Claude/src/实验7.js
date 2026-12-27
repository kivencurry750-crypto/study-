  // ================= 三个实验。照 第7课_讲稿.md 的“动手实验”写，做的时候都放出声音 =================
  const H_mix = (a, b, k) => a + (b - a) * clamp(k), R6 = (t, a, b) => clamp((t - a) / (b - a));
  let au7 = null; const play7 = n => { try { au7?.pause(); au7 = new Audio(UP + VO7 + n + '.m4a'); au7.play().catch(() => {}); } catch {} };
  const box6 = (H, x, y, art, w, h = 190) => `<rect x="${x - 100}" y="${y - h / 2}" width="200" height="${h}" rx="22" fill="#fffefb" stroke="#d6b98a" stroke-width="5" stroke-dasharray="14 10"/>` + art + H.txt(x, y + h / 2 - 28, w, 28, '#0369a1');
  const steps3 = (S, A, D0, onEnd) => dt => { if (S.end) { if (!A.busy) S.q = true; return; } if (!S.run) return; S.t = Math.min(1, S.t + dt / D0[S.n]); if (S.t < 1) return; S.run = false; S.n++; S.t = 0; onEnd(S.n); if (S.n === D0.length) { S.end = true; A.star(); } };
  const tap3 = (S, A, HIT, onStart) => p => { if (S.run || S.end) return; if (near(p, HIT[S.n][0], HIT[S.n][1], 120, 130)) { S.run = true; S.t = 0; onStart?.(S.n); } else { sfx('no'); A.say('p_no'); } };
  const three = (S, HIT, TXT, up = 125) => ({ move() {}, up() {}, act() {}, panel: () => '', cue: () => S.run || S.end ? null : [HIT[S.n][0], HIT[S.n][1] - (Array.isArray(up) ? up[S.n] : up), TXT[S.n], true, ...HIT[S.n]], tasks: () => HIT.map((_, i) => S.n > i) });
  const bg6 = (H, y = 500) => `<g transform="translate(-40,60)">${H.plainRoom(y)}</g>`;
  const meter = (H, x, y, k, w, c = '#f97316', n0 = 8) => H.tag(x - 40, y, w, '#0369a1', '#f0f9ff', 30) + Array.from({ length: n0 }, (_, i) => `<rect x="${x + 90 + i * 40}" y="${y - 24}" width="30" height="48" rx="8" fill="${i < Math.round(k) ? c : '#efe5d0'}" stroke="${H.INK}" stroke-width="4"/>`).join('');
  const handIn = (H, x, y, w, id) => box6(H, x, y, `<clipPath id="${id}"><rect x="${x - 94}" y="${y - 90}" width="188" height="125"/></clipPath><g clip-path="url(#${id})">${H.upHand(x, y - 80, .8)}</g>`, w);
  const rec7 = (H, y, w, n, k, words, c) => H.box7(600, y, 1060, 100) + H.txt(160, y, w, 32, c) + H.wav(560, y + 4, 520, n, 24, { c, k }) + (k > .95 ? H.txt(985, y, words, 32, c) : '');
  const LABS = {
    ruler: { name: '尺子怎样唱得高', sub: '伸出去长短不一样，声音会变吗？', vb: [0, 0, 1200, 800], tasks: ['伸出去长，拨一下', '把尺子往里收', '伸出去短，再拨一下'], hello: ['r_hello', 'r_b0'],
      cover: H => H.desk7() + H.ruler7(300, 1, 0),
      make(A) {
        const HIT = [[1050, 640], [1050, 640], [1050, 640]], S = { n: 0, t: 0, run: false, end: false, drag: '' };
        return { S, step: steps3(S, A, [2.6, 1.6, 2.2], k => A.say(['r_long', 'r_in', 'r_short'][k - 1])), down: tap3(S, A, HIT, n => n === 1 ? sfx('ok') : play7(n ? 'm16' : 'm13')), ...three(S, HIT, ['点我拨一下', '点我往里收', '点我再拨一下']), ask: () => S.q ? LABQ.ruler : null,
          draw(H) {
            const r = S.run, L = S.n > 1 ? 130 : S.n === 1 && r ? H_mix(300, 130, S.t) : 300, pl = r && S.n !== 1, v = pl && S.t > .05 ? 1 - .75 * S.t : 0;
            return `<g transform="translate(-60,150)">${H.desk7() + H.ruler7(L, v, S.n > 1) + H.upHand(500, 398, 1.02) + (pl && S.t < .2 ? H.op(1 - S.t * 5, H.flick7(L, .5 + S.t * 2.5)) : '')}</g>` + (S.n > 0 || r ? rec7(H, 90, '伸出去长', 4, S.n > 0 ? 1 : S.t, '晃得慢', H.LO) : '') + (S.n > 1 && (r || S.end) ? rec7(H, 205, '伸出去短', 12, S.n > 2 ? 1 : S.t, '晃得快', H.HI) : '') +
              (r || S.end ? '' : S.n === 1 ? box6(H, 1050, 640, H.at(1050, 612, `<rect x="-70" y="-20" width="140" height="40" rx="6" fill="#fde68a" stroke="${H.INK}" stroke-width="6"/><path d="M-50 -20v14M-25 -20v14M0 -20v14M25 -20v14M50 -20v14" stroke="${H.INK}" stroke-width="4"/>`), '尺子') : handIn(H, 1050, 640, '手指', 'r7h'));
          } };
      } },
    drum: { name: '小鼓怎样变得响', sub: '敲轻敲重，离近离远，有什么不同？', vb: [0, 0, 1200, 800], tasks: ['轻轻敲一下', '用力敲一下', '走远了再听'], hello: ['d_hello', 'd_b0'],
      cover: H => H.plainRoom(430) + H.drum(640, 360, 1.35, 1, 90),
      make(A) {
        const HIT = [[1050, 640], [1050, 640], [1050, 640]], S = { n: 0, t: 0, run: false, end: false, drag: '' };
        let far = false; const st = steps3(S, A, [2, 2, 4], k => A.say(['d_soft', 'd_hard', 'd_far'][k - 1]));
        return { S, step(dt) { st(dt); if (S.n === 2 && S.run && S.t > .55 && !far) { far = true; play7('x_far'); } }, down: tap3(S, A, HIT, n => n === 2 ? sfx('ok') : play7(n ? 'm23' : 'm21')), ...three(S, HIT, ['点我轻轻敲', '点我用力敲', '点我走远几步']), ask: () => S.q ? LABQ.drum : null,
          draw(H) {
            const r = S.run, h3 = S.n === 2 && r ? (S.t - .55) / .45 : -1, p = S.n < 2 ? (r ? S.t : -1) : h3, big = S.n > 0, H0 = big ? 150 : 50, v = p > .06 ? 1 - .7 * p : 0, go = S.n > 2 ? 1 : S.n === 2 && r ? R6(S.t, .02, .45) : 0, ex = H_mix(690, 1090, go), es = H_mix(1, .62, go);
            const m = [S.n > 0 ? 2 : r ? 2 * R6(S.t, .1, .4) : 0, S.n > 1 ? 7 : S.n === 1 && r ? 7 * R6(S.t, .1, .4) : 0, S.n > 2 ? 3 : h3 > 0 ? 3 * R6(h3, .1, .5) : 0], rh = (y, k) => H.drum(700, y + 8, .2, 0) + `<path d="M760 ${y + 14}V${y - k}" stroke="#dc2626" stroke-width="7" stroke-linecap="round"/><circle cx="760" cy="${y - k}" r="7" fill="#fff" stroke="${H.INK}" stroke-width="4"/>` + H.txt(860, y, k > 20 ? '米粒跳得高' : '米粒跳得低', 26, '#0369a1');
            return bg6(H, 400) + H.drum(340, 520, 1.1, v * (big ? 1.1 : .4), (big ? 110 : 20) * v) + H.mal(340, 520, p >= 0 ? H.hitU(p, H0) : H0, 1.05) + (v > 0 && S.n < 2 ? H.dong(big ? 190 : 260, 345, big ? 84 : 40, 1, 2) : '') + (h3 > .06 ? H.op(1 - h3 * .6, H.rings(340, 520, 200, 820, h3 * 1600, { gap: 90, thin: 1, a: .7, w: 13 })) : '') + H.ear(ex, 470, es) +
              meter(H, 200, 70, m[0], '轻轻敲') + meter(H, 200, 145, m[1], '用力敲') + (S.n > 1 ? meter(H, 200, 220, m[2], '走远了听') : '') + (S.n > 0 ? rh(70, 8) : '') + (S.n > 1 ? rh(145, 38) : '') +
              (r || S.end ? '' : S.n < 2 ? box6(H, 1050, 640, H.at(1050, 612, `<path d="M56 34L-36 -24" stroke="${H.INK}" stroke-width="22" stroke-linecap="round"/><path d="M56 34L-36 -24" stroke="#d9a066" stroke-width="12" stroke-linecap="round"/><circle cx="-40" cy="-26" r="22" fill="#fde68a" stroke="${H.INK}" stroke-width="6"/>`), '鼓槌') : box6(H, 1050, 640, H.ear(1050, 606, .5), '耳朵'));
          } };
      } },
    guess: { name: '听一听，是谁在唱', sub: '拉上帘子，只听声音，认得出来吗？', vb: [0, 0, 1200, 800], tasks: ['听一听三样乐器', '猜第一个声音', '猜第二个声音'], hello: ['v_hello', 'v_b0'],
      cover: H => H.plainRoom(560) + H.piano7(420, 380, .9) + H.drum(880, 380, .8, 0),
      make(A) {
        const X = [220, 600, 980], Y = 560, F = ['x_piano', 'x_flute', 'x_drum'], W = ['钢琴', '笛子', '小鼓'], ANS = [1, 0], BT = [600, 560];
        const S = { n: 0, t: 0, run: false, end: false, drag: '', heard: 0, cur: -1, ph: 'ring', c: 0, wait: 0, bad: -1, ok: -1 };
        const ring = i => { S.run = true; S.t = 0; S.cur = i; play7(F[i]); };
        return { S, move() {}, up() {}, act() {}, panel: () => '',
          step(dt) {
            if (S.end) { if (!A.busy) S.q = true; return; }
            if (S.wait > 0) { S.wait -= dt; if (S.wait <= 0) { S.ok = -1; S.bad = -1; if (S.next) { S.next = 0; S.n++; S.ph = 'ring'; if (S.n > 2) { S.end = true; A.star(); } } } return; }
            if (S.n > 0) S.c = Math.min(1, S.c + dt / .8);
            if (!S.run) return; S.t += dt / 1.7; if (S.t < 1) return; S.run = false; S.t = 0;
            if (S.n === 0) { S.heard++; if (S.heard === 3) { S.n = 1; S.ph = 'ring'; A.say('v_shut'); } } else S.ph = 'pick';
          },
          down(p) {
            if (S.run || S.end || S.wait > 0) return;
            if (S.n === 0) { if (near(p, X[S.heard], Y, 160, 150)) ring(S.heard); else { sfx('no'); A.say('p_no'); } return; }
            if (S.ph === 'ring') { if (near(p, 600, 270, 170, 110)) ring(ANS[S.n - 1]); else { sfx('no'); A.say('p_no'); } return; }
            const i = X.findIndex(x => near(p, x, Y, 160, 150)); if (i < 0) return;
            if (i === ANS[S.n - 1]) { S.ok = i; S.next = 1; S.wait = 1.6; sfx('ok'); A.say('v_yes'); } else { S.bad = i; S.wait = 1.2; S.ph = 'ring'; sfx('no'); A.say('v_no'); }
          },
          cue: () => S.run || S.end || S.wait > 0 ? null : S.n === 0 ? [X[S.heard], Y - 190, '点我听一听', true, X[S.heard], Y] : S.ph === 'ring' ? [600, 90, '点帘子，听声音', true, 600, 270] : [600, 90, '是谁？点一点', true, X[ANS[S.n - 1]], Y],
          tasks: () => [S.n > 0, S.n > 1, S.n > 2], ask: () => S.q ? LABQ.guess : null,
          draw(H) {
            const pics = [() => H.piano7(X[0], Y - 20, .62), () => H.flute(X[1], Y - 10, .42), () => H.drum(X[2], Y - 50, .66, S.run && S.cur === 2 && S.n === 0 ? 1 - S.t : 0)];
            return bg6(H, 640) + X.map((x, i) => { const on = S.n === 0 && S.run && S.cur === i, g = S.ok === i, b = S.bad === i; return H.box7(x, Y, 320, 270, on ? '#fef3c7' : g ? '#dcfce7' : b ? '#fee2e2' : '#fffefb', on ? '#f97316' : g ? '#16a34a' : b ? '#dc2626' : '#d6b98a') + pics[i]() + H.txt(x, Y + 106, W[i], 36, '#0369a1') + (on ? H.notesUp(x, Y - 160) : '') + (g ? H.tick(x + 128, Y - 104, 1.1) : ''); }).join('') +
              (S.n > 0 ? (() => { const c = H_mix(0, 178, S.c), f = d => `<path d="M${600 + d * 180} 130${[0, 1, 2, 3].map(i => `q${-d * c / 8} 130 ${-d * c / 4} 0`).slice(0, 0).join('')}H${H_f(600 + d * (180 - c))}Q${H_f(600 + d * (180 - c * .9))} 270 ${H_f(600 + d * (180 - c))} 410H${600 + d * 180}Z" fill="#c084fc" stroke="${H.INK}" stroke-width="6" stroke-linejoin="round"/>` + [.3, .6].map(q => `<path d="M${H_f(600 + d * (180 - c * q))} 136V404" stroke="#9333ea" stroke-width="5"/>`).join(''); return `<rect x="410" y="112" width="380" height="22" rx="10" fill="#92400e" stroke="${H.INK}" stroke-width="5"/><rect x="420" y="134" width="360" height="276" fill="#f5f3ff" stroke="${H.INK}" stroke-width="5"/>` + f(-1) + f(1) + (S.run ? H.notesUp(600, 240) + H.arcs(600, 270, 190, 300, -30, 30, { gap: 40 }) : H.txt(626, 270, '？', 110, '#fff')); })() : '');
          } };
      } }
  };
  const H_f = v => Math.round(v * 10) / 10;
