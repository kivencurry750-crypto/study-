  // ================= 三个实验。照 第8课_讲稿.md 的“动手实验”写 =================
  const H_mix = (a, b, k) => a + (b - a) * clamp(k), R6 = (t, a, b) => clamp((t - a) / (b - a));
  let au7 = null; const play7 = n => { try { au7?.pause(); au7 = new Audio(UP + VO8 + n + '.m4a'); au7.play().catch(() => {}); } catch {} };
  const box6 = (H, x, y, art, w, h = 190) => `<rect x="${x - 100}" y="${y - h / 2}" width="200" height="${h}" rx="22" fill="#fffefb" stroke="#d6b98a" stroke-width="5" stroke-dasharray="14 10"/>` + art + H.txt(x, y + h / 2 - 28, w, 28, '#0369a1');
  const steps3 = (S, A, D0, onEnd) => dt => { if (S.end) { if (!A.busy) S.q = true; return; } if (!S.run) return; S.t = Math.min(1, S.t + dt / D0[S.n]); if (S.t < 1) return; S.run = false; S.n++; S.t = 0; onEnd(S.n); if (S.n === D0.length) { S.end = true; A.star(); } };
  const tap3 = (S, A, HIT, onStart) => p => { if (S.run || S.end) return; if (near(p, HIT[S.n][0], HIT[S.n][1], 130, 140)) { S.run = true; S.t = 0; onStart?.(S.n); } else { sfx('no'); A.say('p_no'); } };
  const three = (S, HIT, TXT, up = 125) => ({ move() {}, up() {}, act() {}, panel: () => '', cue: () => S.run || S.end ? null : [HIT[S.n][0], HIT[S.n][1] - (Array.isArray(up) ? up[S.n] : up), TXT[S.n], true, ...HIT[S.n]], tasks: () => HIT.map((_, i) => S.n > i) });
  const bg6 = (H, y = 500) => `<g transform="translate(-40,60)">${H.plainRoom(y)}</g>`;
  const meter = (H, x, y, k, w, c = '#f97316', n0 = 8) => H.tag(x - 40, y, w, '#0369a1', '#f0f9ff', 30) + Array.from({ length: n0 }, (_, i) => `<rect x="${x + 90 + i * 40}" y="${y - 24}" width="30" height="48" rx="8" fill="${i < Math.round(k) ? c : '#efe5d0'}" stroke="${H.INK}" stroke-width="4"/>`).join('');
  const book8 = (H, x, y, s) => H.at(x, y, `<rect x="-78" y="-50" width="156" height="100" rx="8" fill="#15803d" stroke="${H.INK}" stroke-width="7"/><path d="M-58 -50V50" stroke="#fde047" stroke-width="8"/><rect x="-26" y="-26" width="76" height="30" rx="5" fill="#fef9c3" stroke="${H.INK}" stroke-width="4"/>`, s);
  const towel8 = (H, x, y, s) => H.at(x, y, `<path d="M-86 -56H86V54q-14 12 -28 0t-29 0t-29 0t-29 0t-29 0t-28 0Z" fill="#f9a8d4" stroke="${H.INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-86 -28H86M-86 24H86" stroke="#fff" stroke-width="8"/>${[-60, -30, 0, 30, 60].map(a => `<circle cx="${a}" cy="-2" r="5" fill="#be185d"/>`).join('')}`, s);
  const clock8 = (H, x, y, s, on) => H.at(x, y, `<circle r="50" fill="#fffefb" stroke="${H.INK}" stroke-width="9"/><path d="M0 0V-32M0 0L20 14" stroke="${H.INK}" stroke-width="8" stroke-linecap="round"/><circle r="6" fill="${H.INK}"/>`, s, on ? Math.sin(H.t / 90) * 3 : 0);
  const tube8 = (H, x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${H.INK}" stroke-width="78"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="#d9a066" stroke-width="64"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="#fff" stroke-width="7" opacity=".35"/>`;
  const LABS = {
    echo: { name: '回声什么时候回来', sub: '山崖近一点、远一点，回声有什么不同？', vb: [0, 0, 1200, 800], tasks: ['对着近的山崖喊', '让山崖退远', '再喊一声'], hello: ['e_hello', 'e_b0'],
      cover: H => H.valley(880) + H.kid8(H.KX, 400, 1.6, { say: 'shout' }) + H.yell(H.MX + 6, H.MY),
      make(A) {
        const HIT = [[330, 520], [830, 520], [330, 520]], S = { n: 0, t: 0, run: false, end: false, drag: '' }, D0 = [2.4, 1.6, 4.4];
        return { S, step: steps3(S, A, D0, k => A.say(['e_near', 'e_go', 'e_far'][k - 1])), down: tap3(S, A, HIT, n => n === 1 ? sfx('ok') : play7(n ? 'x_wei3' : 'x_wei1')), ...three(S, HIT, ['点我喊一声', '点我退远', '点我再喊一声'], [230, 200, 230]), ask: () => S.q ? LABQ.echo : null,
          draw(H) {
            const r = S.run, cx = S.n > 1 ? 1040 : S.n === 1 && r ? H_mix(660, 1040, S.t) : 660, sh = r && S.n !== 1, sec = sh ? S.t * D0[S.n] : 0, M = S.n > 1 ? 3 : 1, v = S.n > 2 ? 3 : S.n === 1 ? 1 : sh ? Math.min(M, Math.max(0, sec - .12)) : 0;
            const rec = (y, w, s, k) => k ? H.box7(330, y, 560, 84) + H.txt(200, y, w, 34, H.INK) + H.txt(470, y, s, 40, '#c2410c') : '';
            return `<g transform="translate(0,120)">${H.valley(cx)}${H.kid8(H.KX, 400, 1.6, { say: sh ? (sec < .8 ? 'shout' : 'hear') : '' })}${sh ? H.trip(H.MX, H.MY, cx - 18, H.MY + 20, v / M, { h: 56 }) + (sec < .8 ? H.txt(490, 230, '喂——', 60, H.SND) : '') + (sec > M + .1 && sec < M + .9 ? H.txt(490, 230, '喂——', 44, H.BLU) : '') : ''}</g>` + H.sw8(566, 700, .72, v) + H.txt(566, 592, sh || S.n ? (Math.round(v * 10) / 10) + ' 秒' : '0 秒', 40, H.INK) +
              rec(60, '山崖近', '1 秒', S.n > 0) + rec(154, '山崖远', '3 秒', S.n > 2);
          } };
      } },
    wall: { name: '谁能把声音弹回来', sub: '硬皮书和毛巾，哪个弹回来的声音多？', vb: [0, 0, 1200, 800], tasks: ['对着硬皮书听', '盖上毛巾', '对着毛巾再听'], hello: ['w_hello', 'w_b0'],
      cover: H => H.plainRoom(560) + book8(H, 480, 340, 1.6) + towel8(H, 820, 340, 1.5),
      make(A) {
        const HIT = [[1060, 640], [1060, 640], [1060, 640]], S = { n: 0, t: 0, run: false, end: false, drag: '' };
        let on = false; const st = steps3(S, A, [3, 1.4, 3], k => { on = false; A.say(['w_book', 'w_tow', 'w_low'][k - 1]); });
        return { S, step(dt) { st(dt); if (S.run && S.n !== 1 && S.t > .25 && !on) { on = true; play7(S.n ? 'x_tick2' : 'x_tick1'); } }, down: tap3(S, A, HIT, () => sfx('ok')), ...three(S, HIT, ['点我立好书', '点我盖毛巾', '点我再听']), ask: () => S.q ? LABQ.wall : null,
          draw(H) {
            const r = S.run, b = S.n > 0 ? 1 : r ? R6(S.t, 0, .22) : 0, w = S.n > 1 ? 1 : S.n === 1 && r ? S.t : 0, hear = r && S.n !== 1 && S.t > .25, q = (H.t % 1100) / 1100;
            const m = [S.n > 0 ? 6 : hear ? 6 : 0, S.n > 2 ? 2 : S.n === 2 && hear ? 2 : 0];
            return bg6(H, 700) + tube8(H, 440, 390, 270, 620) + tube8(H, 640, 390, 810, 620) + `<rect x="522" y="430" width="36" height="250" rx="6" fill="#0369a1" stroke="${H.INK}" stroke-width="7"/>` + H.txt(540, 716, '挡板', 26, '#0369a1') + clock8(H, 220, 676, 1, 1) + H.ear(870, 680, .72, -1) +
              (b ? H.op(b, H.at(540, 305 - (1 - b) * 60, `<rect x="-200" y="-34" width="400" height="68" rx="8" fill="#15803d" stroke="${H.INK}" stroke-width="7"/><path d="M-190 12H190" stroke="#fef9c3" stroke-width="12"/>`)) : '') + (w ? H.op(w, H.at(540, 330 - (1 - w) * 70, `<path d="M-214 -60H214V18q-18 14 -36 0t-36 0t-36 0t-36 0t-36 0t-36 0t-36 0t-36 0t-36 0t-36 0t-34 0Z" fill="#f9a8d4" stroke="${H.INK}" stroke-width="6" stroke-linejoin="round"/>${Array.from({ length: 11 }, (_, i) => `<circle cx="${i * 36 - 180}" cy="-20" r="6" fill="#be185d"/>`).join('')}`)) : '') +
              (hear ? H.wf(270, 620, 455, 372, Math.min(1, q * 2), { h: 24, n: 3, gap: 24 }) + H.op(S.n ? .4 : 1, H.wf(625, 372, 810, 620, clamp(q * 2 - 1), { h: S.n ? 14 : 24, n: S.n ? 1 : 3, gap: 24, c: H.BLU })) : '') +
              meter(H, 250, 66, m[0], '硬皮书') + (S.n > 0 ? meter(H, 250, 146, m[1], '毛巾') : '') +
              (r || S.end ? '' : S.n === 0 ? box6(H, 1060, 640, book8(H, 1060, 610, .8), '硬皮书') : S.n === 1 ? box6(H, 1060, 640, towel8(H, 1060, 610, .8), '毛巾') : box6(H, 1060, 640, H.ear(1060, 606, .5), '耳朵'));
          } };
      } },
    cave: { name: '帮小蝙蝠飞出山洞', sub: '黑黑的山洞里，怎样才能不撞上石头？', vb: [0, 0, 1200, 800], tasks: ['喊一声，听回声', '往没石头的地方飞', '再听一次，飞出去'], hello: ['c_hello', 'c_b0'],
      cover: H => H.cave([0, 0, 1]) + H.bat(430, 400, 1.1, { m: 1 }),
      make(A) {
        // ph：ring 等着点蝙蝠，pick 选上边还是下边，fly 正在飞，no 选错了
        const S = { n: 0, t: 0, run: false, end: false, drag: '', ph: 'ring', x: 170, y: 400, wait: 0 }, SX = [490, 900], UPR = [1, 0], P = [215, 590];
        const right = () => UPR[S.n > 1 ? 1 : 0] ? 1 : 0;   // 石头在上边就从下边飞（1 是下边）
        const k0 = () => S.n > 1 ? 1 : 0;
        return { S, move() {}, up() {}, act() {}, panel: () => '',
          step(dt) {
            if (S.end) { if (!A.busy) S.q = true; return; }
            if (S.wait > 0) { S.wait -= dt; return; }
            if (!S.run) return; S.t = Math.min(1, S.t + dt / (S.ph === 'fly' ? 2.2 : 1.8)); if (S.t < 1) return; S.run = false; S.t = 0;
            if (S.ph === 'ring') { S.ph = 'pick'; if (S.n === 0) { S.n = 1; A.say('c_up'); } else A.say('c_dn'); }
            else if (S.n === 1) { S.n = 2; S.ph = 'ring'; S.x = 690; A.say('c_ok'); }
            else { S.n = 3; S.x = 1100; S.end = true; A.say('c_out'); A.star(); }
          },
          down(p) {
            if (S.run || S.end || S.wait > 0) return;
            if (S.ph === 'ring') { if (near(p, S.x, S.y, 150, 150)) { S.run = true; S.t = 0; sfx('ok'); } else { sfx('no'); A.say('p_no'); } return; }
            const i = [0, 1].find(j => near(p, SX[k0()], P[j], 130, 110)); if (i === undefined) return;
            if (i === right()) { S.ph = 'fly'; S.run = true; S.t = 0; sfx('ok'); } else { S.wait = .8; sfx('no'); A.say('c_no'); }
          },
          cue: () => S.run || S.end || S.wait > 0 ? null : S.ph === 'ring' ? [S.x + 20, S.y - 130, '点我喊一声', true, S.x, S.y] : [SX[k0()], 402, '点空的地方', false, null, null, SX[k0()], P[right()]],
          tasks: () => [S.n > 0, S.n > 1, S.n > 2], ask: () => S.q ? LABQ.cave : null,
          draw(H) {
            const st = [S.n > 0 ? 1 : S.run ? R6(S.t, .5, .7) : 0, S.n > 1 ? (S.ph !== 'ring' || S.end ? 1 : S.run ? R6(S.t, .5, .7) : 0) : 0], rk = (x, up, k) => { const d = up ? `M${x - 120} 110Q${x - 60} 300 ${x} 380Q${x + 60} 290 ${x + 120} 110Z` : `M${x - 120} 700Q${x - 60} 500 ${x} 420Q${x + 60} 510 ${x + 120} 700Z`; return `<path d="${d}" fill="#3a3256" stroke="#1c1830" stroke-width="5"/>` + H.op(k, `<path d="${d}" fill="#57497f" stroke="#fde68a" stroke-width="8" stroke-dasharray="18 12" stroke-linejoin="round"/>`); };
            const f = S.ph === 'fly' && S.run ? S.t : 0, i = k0(), x1 = S.n === 1 ? 690 : 1100, X = f ? H_mix(S.x, x1, f) : S.x, Y = 400 + (f ? Math.sin(f * 3.14) * (right() ? 190 : -190) : 0), hx = SX[i], hy = UPR[i] ? 330 : 470;
            return `<rect x="-300" y="-300" width="1800" height="1500" fill="#1c1830"/><rect x="-300" y="60" width="1800" height="660" fill="#2b2540"/><ellipse cx="1190" cy="400" rx="80" ry="230" fill="#fef3c7" opacity="${S.n > 1 ? .95 : .25}"/><path d="M-300 0H1500V112Q900 86 600 110T-300 106Z" fill="#1c1830"/><path d="M-300 696Q300 680 600 700T1500 692V800H-300Z" fill="#1c1830"/>` + rk(SX[0], 1, st[0]) + rk(SX[1], 0, st[1]) +
              (S.ph === 'pick' && !S.run ? [0, 1].map(j => `<circle cx="${hx}" cy="${P[j]}" r="50" fill="#fffefb" fill-opacity=".9" stroke="#f97316" stroke-width="7"/>` + (j ? H.dnA(hx, P[j], .7, '#c2410c') : H.upA(hx, P[j], .7, '#c2410c'))).join('') : '') +
              (S.ph === 'ring' && S.run ? H.trip(S.x + 80, 385, hx - 30, hy, S.t, H.dark) : '') + H.bat(X, Y, .72, { m: S.ph === 'ring' && S.run }) + (S.wait > 0 ? H.tag(X, Y - 160, '那里有石头', '#dc2626', '#fef2f2', 36) : '');
          } };
      } }
  };
