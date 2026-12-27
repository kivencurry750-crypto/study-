  // ================= 三个实验。照 课后草稿.md 的“动手实验”写 =================
  const H_mix = (a, b, k) => a + (b - a) * clamp(k), R5 = (t, a, b) => clamp((t - a) / (b - a));
  const box5 = (H, x, y, art, w, h = 190) => `<rect x="${x - 100}" y="${y - h / 2}" width="200" height="${h}" rx="22" fill="#fffefb" stroke="#d6b98a" stroke-width="5" stroke-dasharray="14 10"/>` + art + H.txt(x, y + h / 2 - 28, w, 28, '#0369a1');
  // 大人倒热水：壶嘴朝左，k 倾斜多少。壶嘴口在 (x, y)
  const pour = (H, x, y, k, to, c = '#7dd3fc') => { const a = 32 * k * Math.PI / 180, px = 151 * Math.cos(a) + 144 * Math.sin(a), py = 151 * Math.sin(a) - 144 * Math.cos(a); return (k > .9 ? `<path d="M${n(x)} ${n(y)}Q${n(x - 14)} ${n(y + 20)} ${n(x - 14)} ${n(to)}" stroke="#38a3d1" stroke-width="20" stroke-linecap="round" fill="none"/><path d="M${n(x)} ${n(y)}Q${n(x - 14)} ${n(y + 20)} ${n(x - 14)} ${n(to)}" stroke="${c}" stroke-width="12" stroke-linecap="round" fill="none"/>` : '') + `<g transform="translate(${n(x + px)},${n(y - py)}) scale(-1,1) rotate(${n(32 * k)})">${H.kettle(0, 0, .7, .55, { stove: false })}</g>` + H.adultHandUp(x + px + 140 * Math.cos(a) - 70 * Math.sin(a) + 8, y - py - 140 * Math.sin(a) - 70 * Math.cos(a) + 42, 1.05); };
  const slim = (H, x, y, h, k) => `<rect x="${x - 13}" y="${y - h}" width="26" height="${h}" rx="13" fill="#fff" stroke="${H.INK}" stroke-width="4.5"/><rect x="${x - 6}" y="${n(y - 20 - (h - 50) * k)}" width="12" height="${n(20 + (h - 50) * k)}" fill="#ef4444"/><circle cx="${x}" cy="${y}" r="21" fill="#ef4444" stroke="${H.INK}" stroke-width="4.5"/>`;
  const steps3 = (S, A, D0, onEnd) => dt => { if (S.end) { if (!A.busy) S.q = true; return; } if (!S.run) return; S.t = Math.min(1, S.t + dt / D0[S.n]); if (S.t < 1) return; S.run = false; S.n++; S.t = 0; onEnd(S.n); if (S.n === D0.length) { S.end = true; A.star(); } };
  const tap3 = (S, A, HIT, onStart) => p => { if (S.run || S.end) return; if (near(p, HIT[S.n][0], HIT[S.n][1], 120, 130)) { S.run = true; S.t = 0; sfx('ok'); onStart?.(S.n); } else { sfx('no'); A.say('p_no'); } };
  const three = (S, HIT, TXT, up = 125) => ({ move() {}, up() {}, act() {}, panel: () => '', cue: () => S.run || S.end ? null : [HIT[S.n][0], HIT[S.n][1] - up, TXT[S.n], true, ...HIT[S.n]], tasks: () => HIT.map((_, i) => S.n > i) });
  const lampD = (H, x, on) => `<path d="M${x} -300V70" stroke="${H.INK}" stroke-width="9"/>` + (on ? [-70, 0, 70].map(d => H.ray(x + d * .6, 165, x + d, 300, 1)).join('') : '') + `<circle cx="${x}" cy="138" r="30" fill="${on ? '#fde047' : '#e5e7eb'}" stroke="${H.INK}" stroke-width="5"/><path d="M${x - 34} 62H${x + 34}L${x + 86} 138H${x - 86}Z" fill="#f97316" stroke="${H.INK}" stroke-width="6" stroke-linejoin="round"/>`;
  const LABS = {
    spoon: { name: '哪把勺子传热快', sub: '哪颗珠子先掉下来？', vb: [0, 0, 1200, 800], tasks: ['用黄油粘珠子', '请大人倒热水', '等几分钟，盯住珠子'], hello: ['p_hello', 'p_b0'],
      cover: H => H.plainRoom(500) + H.glass(620, 600, 300, 270, .6, '#fecaca', '', H.stick(580, 580, 400, -17, 'iron', .8) + H.stick(620, 580, 400, 0, 'wood') + H.stick(660, 580, 400, 17, 'plastic')),
      make(A) {
        const X = 430, B = 700, HIT = [[1040, 520], [1010, 520], [1040, 200]], S = { n: 0, t: 0, run: false, end: false, drag: '' };
        const KD = [['iron', X - 46, -17, '铁'], ['wood', X, 0, '木'], ['plastic', X + 46, 17, '塑料']];
        return { S, step: steps3(S, A, [1.2, 3, 4.5], k => A.say(['p_bead', 'p_pour', 'p_drop'][k - 1])), down: tap3(S, A, HIT), ...three(S, HIT, ['点我粘珠子', '点我倒热水', '点我等几分钟']), ask: () => S.q ? LABQ.spoon : null,
          draw(H) {
            const bead = S.n > 0 ? 1 : S.run ? S.t : 0, lv = S.n > 1 ? .62 : S.n === 1 && S.run ? .62 * R5(S.t, .3, .95) : 0, wt = S.n > 2 ? 1 : S.n === 2 ? S.t : 0, f = R5(wt, .72, .92);
            const sp = KD.map(([k, x, a]) => H.stick(x, B - 24, 500, a, k, k === 'iron' ? wt : 0)).join('');
            const beads = KD.map(([k, x, a], i) => { const r = a * Math.PI / 180, bx = x + Math.sin(r) * 425, by = B - 24 - Math.cos(r) * 425, fall = i ? 0 : f; return bead < .02 ? '' : H.op(bead, `<ellipse cx="${n(bx)}" cy="${n(by)}" rx="${n(19 + 8 * (i ? 0 : wt))}" ry="${n(15 - 7 * (i ? 0 : wt))}" fill="#fde047" stroke="#d97706" stroke-width="4"/>` + H.ball(H_mix(bx, bx - 62, fall), H_mix(by - 4, B - 8, fall * fall), 17)); }).join('');
            return `<g transform="translate(-40,60)">${H.plainRoom(500)}</g>` + H.glass(X, B, 330, 300, lv, '#fca5a5', '', sp) + beads + (lv > .5 ? H.steam(X, B - 320) : '') + [[X - 265, 250, '铁勺子', '#475569'], [X, 175, '木勺子', '#92400e'], [X + 265, 250, '塑料勺子', '#1d4ed8']].slice(0, S.n === 1 && S.run ? 2 : 3).map(([x, y, w, c]) => H.tag(x, y, w, c, '#fff', 30)).join('') +
              (S.n === 0 && !S.run ? box5(H, 1040, 520, H.at(1040, 500, `<path d="M-64 6L-30 -24H64L30 6Z" fill="#fef08a" stroke="${H.INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-64 6H30V38H-64ZM30 6L64 -24V8L30 38Z" fill="#fde047" stroke="${H.INK}" stroke-width="5" stroke-linejoin="round"/>` + H.ball(-20, -40, 14) + H.ball(14, -42, 14) + H.ball(46, -40, 14)), '黄油和珠子') : '') +
              (S.n === 1 ? pour(H, S.run ? H_mix(900, X + 105, R5(S.t, 0, .25)) : 880, S.run ? H_mix(470, 330, R5(S.t, 0, .25)) : 470, S.run ? R5(S.t, .22, .32) : 0, B - 30, '#fca5a5') : '') + H.wallClock(1040, 200, 3, S.n > 2 ? 5 : S.n === 2 ? S.t * 5 : 0, 1.35);
          } };
      } },
    ink: { name: '墨水赛跑', sub: '墨水在哪杯水里散得快？', vb: [0, 0, 1200, 800], tasks: ['请大人倒冷水和热水', '各滴一滴墨水', '等两分钟，不要搅'], hello: ['i_hello', 'i_b0'],
      cover: H => H.plainRoom(470) + H.inkCup(420, 590, 1.25, .12) + H.inkCup(820, 590, 1.25, .9),
      make(A) {
        const L = 270, R = 670, B = 680, HIT = [[1040, 520], [1040, 520], [1040, 200]], S = { n: 0, t: 0, run: false, end: false, drag: '' };
        return { S, step: steps3(S, A, [4.4, 2, 5], k => A.say(['i_pour', 'i_drop', 'i_end'][k - 1])), down: tap3(S, A, HIT), ...three(S, HIT, ['点我倒水', '点我滴墨水', '点我等两分钟']), ask: () => S.q ? LABQ.ink : null,
          draw(H) {
            const pr = S.n === 0 && S.run, fl = S.n > 0 ? 1 : pr ? R5(S.t, .1, .45) : 0, fr = S.n > 0 ? 1 : pr ? R5(S.t, .6, .95) : 0, d = S.n > 1 ? 1 : S.n === 1 && S.run ? R5(S.t, .2, .7) : 0, w = S.n > 2 ? 1 : S.n === 2 ? S.t : 0, k0 = S.n > 1 ? .05 : S.n === 1 && S.run ? R5(S.t, .7, 1) * .05 : 0;
            const cup = (x, k, T, hot, f = hot ? fr : fl) => (f < 1 ? H.glass(x, B, 299, 338, .78 * f, '#bae6fd') : H.inkCup(x, B, 1.3, k, d > 0 && d < 1 ? d : 1)) + (S.n > 0 ? slim(H, x - 98, B - 50, 330, T / 70) + H.tag(x - 40, B - 415, T + '℃', hot ? '#dc2626' : '#0369a1', hot ? '#fef2f2' : '#f0f9ff', 38) : '') + (hot && f > .5 ? H.steam(x + 40, B - 350) : '') + H.tag(x, B + 58, hot ? '热水' : '冷水', hot ? '#dc2626' : '#0369a1', hot ? '#fef2f2' : '#f0f9ff', 34);
            const dp = x => { const o = S.n === 1 && S.run ? Math.sin(clamp(S.t * 1.05) * Math.PI) : 0; return H.op(clamp(o * 4), `<path d="M${x + 6} ${B - 428}L${x + 104} ${B - 500}" stroke="${H.INK}" stroke-width="22" stroke-linecap="round"/><path d="M${x + 6} ${B - 428}L${x + 104} ${B - 500}" stroke="#c7d2fe" stroke-width="13" stroke-linecap="round"/><path d="M${x + 104} ${B - 500}L${x + 138} ${B - 525}" stroke="${H.INK}" stroke-width="42" stroke-linecap="round"/><path d="M${x + 104} ${B - 500}L${x + 138} ${B - 525}" stroke="#ef4444" stroke-width="32" stroke-linecap="round"/>` + H.upHand(x + 150, B - 455, 1)); };
            return `<g transform="translate(-40,60)">${H.plainRoom(470)}</g>` + cup(L, k0 + .1 * w, 10, 0) + cup(R, k0 + .95 * w, 60, 1) + dp(L) + dp(R) +
              (S.n === 0 && !S.run ? box5(H, 1040, 520, H.kettle(1040, 562, .52, .6, { stove: false }), '冷水、热水', 230) : S.n === 1 && !S.run ? box5(H, 1040, 520, H.at(1040, 495, `<path d="M-40 40L20 -24" stroke="${H.INK}" stroke-width="22" stroke-linecap="round"/><path d="M-40 40L20 -24" stroke="#4338ca" stroke-width="13" stroke-linecap="round"/><path d="M20 -24L46 -52" stroke="${H.INK}" stroke-width="42" stroke-linecap="round"/><path d="M20 -24L46 -52" stroke="#ef4444" stroke-width="32" stroke-linecap="round"/>`), '滴管') : '') + (pr ? pour(H, S.t < .5 ? L + 60 : R + 60, 305, S.t < .5 ? R5(S.t, 0, .1) - R5(S.t, .45, .5) : R5(S.t, .5, .6) - R5(S.t, .95, 1), B - 30, S.t < .5 ? '#7dd3fc' : '#fca5a5') : H.wallClock(1040, 200, 3, S.n > 2 ? 2 : S.n === 2 ? S.t * 2 : 0, 1.35));
          } };
      } },
    lamp: { name: '沙子和水比一比', sub: '谁热得快，谁凉得慢？', vb: [0, 0, 1200, 800], tasks: ['称一称，一样重', '开灯，一起照十分钟', '都到四十度，再放凉十分钟'], hello: ['w_hello', 'w_b0'],
      cover: H => H.plainRoom(500) + H.cupT(430, 600, 1.4, 'sand') + H.cupT(850, 600, 1.4, 'water') + H.sunB(640, 230, 60),
      make(A) {
        const L = 270, R = 690, B = 690, HIT = [[1040, 520], [1040, 520], [1040, 520]], S = { n: 0, t: 0, run: false, end: false, drag: '' };
        return { S, step: steps3(S, A, [2, 5.5, 7.5], k => A.say(['w_same', 'w_hot', 'w_cool'][k - 1])), down: tap3(S, A, HIT, k => k === 1 && A.say('w_lamp')), ...three(S, HIT, ['点我称一称', '点我开灯', '点我多照水一会儿']), ask: () => S.q ? LABQ.lamp : null,
          draw(H) {
            const bg = `<g transform="translate(-40,60)">${H.plainRoom(500)}</g>`, r = S.run, clk = S.n === 1 && r ? S.t * 10 : S.n === 2 && !r ? 10 : S.n === 2 ? 10 + 10 * R5(S.t, .4, 1) : S.n > 2 ? 20 : 0;
            const pan2 = (k, w) => H.at(0, -20, H.cupT(0, 0, .8, k)) + H.txt(0, 34, w, 28, '#4a3222'), ck = H.wallClock(1040, 200, 3, clk, 1.35);
            if (S.n === 0) { const a = r ? Math.sin(S.t * 12) * 7 * (1 - S.t) : 7; return bg + H.scaleB(470, 670, 1.35, a, r || a ? pan2('sand', '沙子') : '', pan2('water', '水')) + (r ? '' : box5(H, 1040, 520, H.scaleB(1040, 560, .32), '天平')) + ck; }
            const c = S.n === 2 && r ? R5(S.t, .4, 1) : S.n > 2 ? 1 : 0, up = S.n === 2 && r ? R5(S.t, 0, .32) : S.n > 2 ? 1 : 0, h = S.n === 1 ? (r ? S.t : 0) : 1;
            const Ts = c > 0 ? 40 - 12 * c : 20 + 20 * h, Tw = c > 0 ? 40 - 4 * c : up > 0 ? 24 + 16 * up : 20 + 4 * h, on1 = S.n === 1 && r, onW = on1 || S.n === 2 && r && S.t < .36;
            const one = (x, k, T, w, on) => lampD(H, x, on) + H.cupT(x, B, 1.75, k) + H.thermo(x - 55, B - 55, T, 300, { s: 1.05 }) + H.tag(x + 122, 322, Math.round(T) + '℃', '#dc2626', '#fef2f2', 42) + H.tag(x, B + 54, w, '#4a3222', '#fffefb', 34);
            return bg + one(L, 'sand', Ts, '沙子', on1) + one(R, 'water', Tw, '水', onW) + (c > 0 && c < 1 ? H.tag(480, 235, '关灯，一起放凉', '#0369a1', '#f0f9ff', 34) : up > 0 && r && c === 0 ? H.tag(480, 235, '把水也照到 40℃，再一起放凉', '#c2410c', '#fff7ed', 34) : '') +
              (!r && !S.end ? box5(H, 1040, 520, H.at(1040, 500, `<rect x="-42" y="-50" width="84" height="96" rx="14" fill="#fff" stroke="${H.INK}" stroke-width="6"/><rect x="-20" y="-30" width="40" height="56" rx="8" fill="#fde047" stroke="${H.INK}" stroke-width="5"/>`), '灯的开关') : '') + ck;
          } };
      } }
  };
