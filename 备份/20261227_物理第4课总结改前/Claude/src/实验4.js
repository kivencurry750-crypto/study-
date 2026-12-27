  // ================= 三个实验。照 第4课_定稿.md 的“动手实验”写 =================
  // 总图：吸热的三个和放热的三个分开亮，小火苗的方向才看得清。六个都放好以后，两组轮流亮
  const six = (H, d, now) => { const HOT = ['熔化', '汽化', '升华'], K = Object.keys(d), hot = Object.fromEntries(K.filter(k => HOT.includes(k)).map(k => [k, 1])), cold = Object.fromEntries(K.filter(k => !HOT.includes(k)).map(k => [k, 1])), n6 = K.length === 6, turn = K.length > 3 || K.length === 3 && now, c = turn && !(n6 && Math.floor(H.t / 3500) % 2);
    if (!turn) return H.tri(hot, hot, { heat: 1 }); const [a, b] = c ? [hot, cold] : [cold, hot]; return H.op(.22, H.tri(a, a)) + H.tri(b, b, { heat: 1 }); };
  const LABS = {
    dew: { name: '找水珠', sub: '瓶子外面的水从哪里来？', vb: [0, 0, 1200, 800], tasks: ['套皮筋，记住水面', '把两个瓶子擦干', '等十分钟', '用白纸巾擦一擦'], hello: ['g_hello', 'g_band0'],
      cover: H => H.plainRoom(420) + H.soda(420, 600, 1.2, { dew: 1, id: 'c' }) + H.soda(820, 600, 1.2, { id: 'c' }),
      make(A) {
        const L = 380, R = 780, B = 620, S = { n: 0, t: 0, run: false, dew: .35, end: false, drag: '' }, HIT = [[1040, 470], [1040, 470], [1040, 190], [1040, 470]], TXT = ['点我套皮筋', '点我擦干', '点我等十分钟', '点我擦冰瓶子'], D0 = [1, 1.8, 3.6, 2];
        return { S,
          step(dt) {
            if (S.end) { if (!A.busy) S.q = true; return; }
            if (!S.run) return; S.t = Math.min(1, S.t + dt / D0[S.n]);
            if (S.n === 1) S.dew = Math.min(S.dew, .35 * (1 - S.t)); if (S.n === 2) S.dew = S.t;
            if (S.t < 1) return; S.run = false; S.n++; S.t = 0;
            A.say(...[['g_band'], ['g_wipe'], ['g_dew'], ['g_nap', 'g_home']][S.n - 1]); if (S.n === 4) { S.end = true; A.star(); }
          },
          down(p) { if (S.run || S.end) return; const c = HIT[S.n]; if (near(p, c[0], c[1], 120, 120)) { S.run = true; S.t = 0; sfx('ok'); return; } sfx('no'); A.say('g_no'); },
          move() {}, up() {}, act() {},
          cue: () => S.run || S.end ? null : [HIT[S.n][0], HIT[S.n][1] - 125, TXT[S.n], true, ...HIT[S.n]],
          tasks: () => [S.n > 0, S.n > 1, S.n > 2, S.n > 3], panel: () => '', ask: () => S.q ? LABQ.dew : null,
          draw(H) {
            const line = S.n > 0 ? 1 : S.run ? S.t : 0, w = S.run ? Math.sin(S.t * Math.PI) : 0, y = 500 + Math.sin(S.t * 22) * 45;
            const wipe = S.run && S.n === 1 ? [L, R].map(x => H.op(clamp(w * 4), H.upHand(x, y + 60, .95) + H.napkin(x, y - 45, .5))).join('') : S.run && S.n === 3 ? H.op(clamp(w * 4), H.upHand(L, y + 60, .95) + H.napkin(L, y - 45, S.t)) : '';
            const tool = S.end ? H.at(1040, 470, `<rect x="-105" y="-95" width="210" height="190" rx="22" fill="#fffefb" stroke="#d6b98a" stroke-width="5"/>`) + H.at(1040, 455, H.napkin(0, 0, 1), 1.2) + H.txt(1040, 540, '湿的，不是橙色', 25, '#0369a1')
              : S.n === 2 ? '' : H.at(1040, 470, `<rect x="-95" y="-85" width="190" height="180" rx="22" fill="#fffefb" stroke="#d6b98a" stroke-width="5" stroke-dasharray="14 10"/>`) + (S.n === 0 ? `<ellipse cx="1040" cy="460" rx="54" ry="30" fill="none" stroke="#7c3aed" stroke-width="12"/>` + H.txt(1040, 535, '皮筋', 28, '#6d28d9') : H.napkin(1040, 455, 0) + H.txt(1040, 535, '白纸巾', 28, '#0369a1'));
            return `<g transform="translate(-40,60)">${H.plainRoom(420)}</g>` + H.soda(L, B, 1.2, { dew: S.dew, line, big: 1.25, id: 'a' }) + H.soda(R, B, 1.2, { line, id: 'a' }) + H.tag(L, 690, '冰的', '#0369a1', '#f0f9ff', 34) + H.tag(R, 690, '不冰的', '#c2410c', '#fff7ed', 34) + tool +
              H.wallClock(1040, 190, 3, S.n > 2 ? 10 : S.n === 2 && S.run ? S.t * 10 : 0, 1.35) + wipe;
          } };
      } },
    frost: { name: '长白霜', sub: '霜是怎么长出来的？', vb: [0, 0, 1200, 800], tasks: ['加盐，搅一搅', '把杯子外面擦干', '插温度计，看红线', '点放大镜，看清楚'], hello: ['s_hello', 's_salt0'],
      cover: H => H.plainRoom(500) + H.tin(620, 600, 1.15, { ice: 1, frost: 1 }),
      make(A) {
        const X = 400, B = 670, S = { n: 0, t: 0, run: false, T: 10, fr: 0, end: false, drag: '', told: 0 }, HIT = [[930, 520], [930, 520], [930, 420], [860, 420]], TXT = ['点我加盐', '点我擦干', '点我插温度计', '点我看清楚'], D0 = [3, 1.8, 3.4, 1.2];
        return { S,
          step(dt) {
            if (S.end) { if (!A.busy) S.q = true; return; }
            if (S.n === 3 && !S.run && S.fr < 1) { S.fr = Math.min(1, S.fr + dt / 4); if (S.fr >= 1 && !S.told) { S.told = 1; A.say('s_wait'); } return; }
            if (!S.run) return; S.t = Math.min(1, S.t + dt / D0[S.n]); if (S.n === 2) S.T = 10 - 20 * clamp(S.t * 1.4 - .4);
            if (S.t < 1) return; S.run = false; S.n++; S.t = 0; A.say(['s_salt', 's_dry', 's_th', 's_frost'][S.n - 1]); if (S.n === 4) { S.end = true; A.star(); }
          },
          down(p) { if (S.run || S.end || S.n === 3 && S.fr < 1) return; if (near(p, HIT[S.n][0], HIT[S.n][1], 130, 160)) { S.run = true; S.t = 0; sfx('ok'); } else { sfx('no'); A.say('g_no'); } },
          move() {}, up() {}, act() {},
          cue: () => S.run || S.end || S.n === 3 && S.fr < 1 ? null : [HIT[S.n][0], HIT[S.n][1] - [120, 120, 215, 120][S.n], TXT[S.n], true, ...HIT[S.n]],
          tasks: () => [S.n > 0, S.n > 1, S.n > 2, S.n > 3], panel: () => '', ask: () => S.q ? LABQ.frost : null,
          draw(H) {
            const k = S.t, r0 = S.run && S.n === 0, salt = r0 && k < .45 ? H.at(X + 118, 285, H.saltJar(), 1, -125) + Array.from({ length: 9 }, (_, i) => { const q = (H.t / 500 + i / 9) % 1; return `<circle cx="${n(X + 60 + (i * 7) % 30 - 10)}" cy="${n(320 + q * 90)}" r="5" fill="#fff" stroke="#94a3b8" stroke-width="2"/>`; }).join('') + H.adultHandUp(X + 172, 372, .8) : '';
            const spoon = r0 && k >= .45 ? `<path d="M${n(X + Math.sin(H.t / 150) * 34)} 430L${n(X + 176 + Math.sin(H.t / 150) * 16)} 318" stroke="#64748b" stroke-width="15" stroke-linecap="round"/>` : '', spoonHand = spoon ? H.adultHandUp(X + 172 + Math.sin(H.t / 150) * 16, 372, .8) : '';
            const inn = S.n > 2 || S.n === 2 && S.run, th = inn ? board(H, X - 40, H_mix(-60, 70, S.n > 2 ? 1 : clamp(k * 3)), 300, -20, 14, S.T, true) : '';
            const box = (art, w) => `<rect x="${930 - 110}" y="410" width="220" height="220" rx="22" fill="#fffefb" stroke="#d6b98a" stroke-width="5" stroke-dasharray="14 10"/>` + art + H.txt(930, 598, w, 28, '#0369a1');
            const y = 560 + Math.sin(k * 22) * 45;
            return `<g transform="translate(-40,60)">${H.plainRoom(500)}</g>` + th + spoon + H.tin(X, B, 1.15, { ice: 1, salt: S.n > 0 || r0 ? 1 : 0, frost: S.fr, wet: S.n === 0 ? .35 + (S.run ? .65 * k : 0) : S.n === 1 ? (S.run ? 1 - k : 1) : 0 }) + salt + spoonHand +
              (S.n === 0 && !S.run ? box(H.at(930, 500, H.saltJar()), '盐') : S.n === 2 && !S.run ? `<rect x="820" y="225" width="220" height="405" rx="22" fill="#fffefb" stroke="#d6b98a" stroke-width="5" stroke-dasharray="14 10"/>` + H.at(930, 400, `<rect x="-14" y="-135" width="28" height="230" rx="14" fill="#fff" stroke="${H.INK}" stroke-width="5"/><rect x="-7" y="-20" width="14" height="110" fill="#ef4444"/><circle cy="108" r="25" fill="#ef4444" stroke="${H.INK}" stroke-width="5"/>`) + H.txt(930, 598, '温度计', 28, '#0369a1') : S.n === 1 && !S.run ? box(H.napkin(930, 500, 0), '纸巾') : '') +
              (S.n === 1 && S.run ? H.upHand(X, y + 60, .95) + H.napkin(X, y - 45, k) : '') +
              (inn ? H.tag(720, 130, `${S.T < -.5 ? '零下 ' + Math.round(-S.T) : Math.round(Math.abs(S.T))}℃`, '#0369a1', '#f0f9ff', 40) : '') +
              (S.n === 3 && S.fr >= 1 && !S.run ? H.lensC(860, 420, 80, '', 'lb1', { grip: 1 }) : '') + (S.n === 4 || S.n === 3 && S.run ? H.link(500, 560, 36, 860, 420, 170) + H.lensC(860, 420, 170, H.op(S.n === 4 ? 1 : k, [[0, 0, 1.5], [-95, -62, .9], [92, -70, .9], [-86, 84, .9], [90, 78, 1]].map(([a, b, s], i) => H.snowCrystal(a, b, s, i * 17)).join('')), 'lb2') + (S.n === 4 && !S.q ? H.tag(860, 650, '小冰晶', '#0369a1', '#f0f9ff', 38) : '') : '');
          } };
      } },
    six: { name: '六个变化找位置', sub: '六个箭头，各叫什么名字？', vb: [0, 0, 1200, 800], tasks: ['熔化', '汽化', '升华', '液化', '凝固', '凝华'].map((_, i) => `给第 ${i + 1} 个箭头选名字`), hello: 'm_hello',
      cover: H => H.plainRoom(610) + H.tri({ 熔化: 1, 汽化: 1, 液化: 1, 凝固: 1, 升华: 1, 凝华: 1 }),
      make(A) {
        const O = [['熔化', '凝固', 0], ['汽化', '液化', 1], ['升华', '汽化', 0], ['液化', '汽化', 1], ['凝固', '熔化', 0], ['凝华', '凝固', 1]], S = { n: 0, ok: 0, bad: 0, end: false, drag: '', p: 0 };
        const opts = () => { const [a, b, f] = O[S.n]; return f ? [b, a] : [a, b]; };
        return { S,
          step(dt) { if (S.end) { if (!A.busy) S.q = true; return; } S.p = Math.min(1, S.p + dt / .7); if (!S.ok) return; S.w += dt; if (S.w < 1.4 || A.busy) return; S.ok = 0; S.bad = 0; S.p = 0; S.n++; if (S.n === 6) { S.end = true; A.say('m_end'); A.star(); } },
          down(p) { if (S.end || S.ok) return; const j = near(p, 440, 705, 140, 55) ? 0 : near(p, 760, 705, 140, 55) ? 1 : -1; if (j < 0) return; if (opts()[j] === O[S.n][0]) { S.ok = 1; S.w = 0; sfx('star'); A.say('m_' + (S.n + 1)); } else { S.bad = j + 1; sfx('no'); A.say('m_no'); } },
          move() {}, up() {}, act() {}, cue: () => null, tasks: () => O.map((_, i) => S.n > i), panel: () => '', ask: () => S.q ? LABQ.six : null,
          draw(H) {
            const d = {}; O.slice(0, S.n + (S.ok ? 1 : 0)).forEach(o => d[o[0]] = 1); const now = S.n < 6 && !S.ok ? O[S.n][0] : '';
            return `<g transform="translate(-40,40)">${H.plainRoom(620)}${now ? H.op(.55 + .45 * Math.sin(H.t / 170), H.tri({ [now]: Math.max(.05, S.p) })) : ''}${six(H, d, now)}</g>` +
              (S.end ? '' : opts().map((w, j) => H.tag(440 + j * 320, 705, w, '#fff', S.ok ? (w === O[S.n][0] ? '#16a34a' : '#cbd5e1') : S.bad === j + 1 ? '#94a3b8' : '#c2410c', 42)).join(''));
          } };
      } }
  };
  const H_mix = (a, b, k) => a + (b - a) * clamp(k);
