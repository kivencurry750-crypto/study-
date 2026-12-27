  // ================= 三个实验。照 第9课_讲稿.md 的“动手实验”写 =================
  const H_mix = (a, b, k) => a + (b - a) * clamp(k), R6 = (t, a, b) => clamp((t - a) / (b - a));
  let au7 = null; const play7 = n => { try { au7?.pause(); au7 = new Audio(UP + VO9 + n + '.m4a'); au7.play().catch(() => {}); } catch {} };
  const box6 = (H, x, y, art, w, h = 190) => `<rect x="${x - 100}" y="${y - h / 2}" width="200" height="${h}" rx="22" fill="#fffefb" stroke="#d6b98a" stroke-width="5" stroke-dasharray="14 10"/>` + art + H.txt(x, y + h / 2 - 28, w, 28, '#0369a1');
  const steps3 = (S, A, D0, onEnd) => dt => { if (S.end) { if (!A.busy) S.q = true; return; } if (!S.run) return; S.t = Math.min(1, S.t + dt / D0[S.n]); if (S.t < 1) return; S.run = false; S.n++; S.t = 0; onEnd(S.n); if (S.n === D0.length) { S.end = true; A.star(); } };
  const tap3 = (S, A, HIT, onStart) => p => { if (S.run || S.end) return; if (near(p, HIT[S.n][0], HIT[S.n][1], 130, 140)) { S.run = true; S.t = 0; onStart?.(S.n); } else { sfx('no'); A.say('p_no'); } };
  const three = (S, HIT, TXT, up = 125) => ({ move() {}, up() {}, act() {}, panel: () => '', cue: () => S.run || S.end ? null : [HIT[S.n][0], HIT[S.n][1] - (Array.isArray(up) ? up[S.n] : up), TXT[S.n], true, ...HIT[S.n]], tasks: () => HIT.map((_, i) => S.n > i) });
  const bg6 = (H, y = 500) => `<g transform="translate(-40,60)">${H.plainRoom(y)}</g>`;
  const meter = (H, x, y, k, w, c = '#f97316', n0 = 8) => H.tag(x - 40, y, w, '#0369a1', '#f0f9ff', 30) + Array.from({ length: n0 }, (_, i) => `<rect x="${x + 90 + i * 40}" y="${y - 24}" width="30" height="48" rx="8" fill="${i < Math.round(k) ? c : '#efe5d0'}" stroke="${H.INK}" stroke-width="4"/>`).join('');
  const towel8 = (H, x, y, s) => H.at(x, y, `<path d="M-86 -56H86V54q-14 12 -28 0t-29 0t-29 0t-29 0t-29 0t-28 0Z" fill="#f9a8d4" stroke="${H.INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-86 -28H86M-86 24H86" stroke="#fff" stroke-width="8"/>${[-60, -30, 0, 30, 60].map(a => `<circle cx="${a}" cy="-2" r="5" fill="#be185d"/>`).join('')}`, s);
  const phone9 = (H, x, y, s) => H.at(x, y, `<rect x="-46" y="-86" width="92" height="172" rx="14" fill="#1e293b" stroke="${H.INK}" stroke-width="7"/><rect x="-34" y="-68" width="68" height="124" rx="6" fill="#bae6fd"/>`, s) + H.mnote(x + 2, y - 6, .8 * s);
  const boxArt = (H, x, y, s) => H.at(x, y, `<path d="M-130 -110H130V110H-130Z" fill="#d9a066" stroke="${H.INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-130 -60H130M0 -110V-60" stroke="${H.INK}" stroke-width="6"/><path d="M-22 -110H22V-40H-22Z" fill="#fde68a" stroke="${H.INK}" stroke-width="5"/>`, s);
  const wrap9 = (H, x, y, k) => H.op(k, H.at(x, y - (1 - k) * 90, `<path d="M-164 -146Q0 -166 164 -146L172 112H-172Z" fill="#f9a8d4" stroke="${H.INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-160 -90Q0 -110 160 -90M-168 60Q0 44 168 60" fill="none" stroke="#fff" stroke-width="12"/>${[-110, -55, 0, 55, 110].map(a => `<circle cx="${a}" cy="-20" r="7" fill="#be185d"/>`).join('')}`));
  const cloth9 = (H, x, y, s) => H.at(x, y, [-38, 38].map(a => `<path d="M${a - 26} -30H${a + 26}Q${a + 34} 26 ${a} 26T${a - 26} -30Z" fill="#f472b6" stroke="${H.INK}" stroke-width="6"/>`).join(''), s);
  const LABS = {
    box: { name: '谁最能拦住声音', sub: '盖上纸盒，再包上厚毛巾，声音会怎样？', vb: [0, 0, 1200, 800], tasks: ['盖上纸盒', '包上厚毛巾'], hello: ['e_hello', 'e_b0'],
      cover: H => H.plainRoom(560) + phone9(H, 440, 370, 1.5) + boxArt(H, 800, 380, 1.1),
      make(A) {
        const HIT = [[1060, 620], [1060, 620]], S = { n: 0, t: 0, run: false, end: false, drag: '' };
        let on = false; const st = steps3(S, A, [3, 3], k => { on = false; A.say(...(k === 1 ? ['e_box', 'e_b1'] : ['e_tow'])); });
        return { S, step(dt) { st(dt); if (S.run && S.t > .3 && !on) { on = true; play7(S.n ? 'x_m3' : 'x_m2'); } }, down: tap3(S, A, HIT, () => sfx('ok')), ...three(S, HIT, ['点我盖住手机', '点我包毛巾']), ask: () => S.q ? LABQ.box : null,
          draw(H) {
            const r = S.run, b = S.n > 0 ? 1 : r ? R6(S.t, 0, .25) : 0, w = S.n > 1 ? 1 : S.n === 1 && r ? R6(S.t, 0, .25) : 0, q = (H.t % 1400) / 1400, lv = w > .9 ? 2 : b > .9 ? 1 : 0;
            const o = [{ h: 84, n: 4, w: 15, gap: 40 }, { h: 62, n: 3, w: 10, gap: 44 }, { h: 32, n: 2, w: 5, gap: 50 }][lv];
            return bg6(H, 640) + phone9(H, 470, 580, 1.05) + H.op(b, `<g opacity="${b > .95 ? .93 : 1}">` + boxArt(H, 470, 560 - (1 - b) * 170, 1.1) + '</g>') + wrap9(H, 470, 568, w) + H.wf(lv > 1 ? 660 : lv ? 630 : 540, 560, 900, 560, q, o) + H.wf(lv > 1 ? 280 : lv ? 310 : 400, 560, 70, 560, q, o) +
              meter(H, 250, 60, 8, '没有盖') + (S.n > 0 || b > .9 ? meter(H, 250, 140, 6, '盖纸盒') : '') + (S.n > 1 || w > .9 ? meter(H, 250, 220, 3, '再包毛巾') : '') +
              (r || S.end ? '' : S.n === 0 ? box6(H, 1060, 620, boxArt(H, 1060, 594, .5), '纸盒') : box6(H, 1060, 620, towel8(H, 1060, 592, .8), '厚毛巾'));
          } };
      } },
    chair: { name: '椅子的软鞋子', sub: '给椅子脚包上软布，拖起来还响吗？', vb: [0, 0, 1200, 800], tasks: ['推一推椅子', '穿上软鞋子', '再推一推'], hello: ['w_hello', 'w_b0'],
      cover: H => H.plainRoom(560) + H.chair9(500, 440, 1.2) + H.chair9(800, 440, 1.2, 1),
      make(A) {
        const HIT = [[300, 560], [1060, 330], [300, 560]], S = { n: 0, t: 0, run: false, end: false, drag: '' };
        let on = false; const st = steps3(S, A, [3, 1.5, 3], k => { on = false; A.say(...[['w_hard'], ['w_shoe', 'w_b2'], ['w_soft']][k - 1]); });
        return { S, step(dt) { st(dt); if (S.run && S.n !== 1 && S.t > .08 && !on) { on = true; play7(S.n ? 'x_c2' : 'x_c1'); } }, down: tap3(S, A, HIT, () => sfx('ok')), ...three(S, HIT, ['点我推椅子', '点我穿软鞋子', '点我再推一次'], [230, 125, 230]), ask: () => S.q ? LABQ.chair : null,
          draw(H) {
            const r = S.run, mv = r && S.n !== 1 ? R6(S.t, .08, .92) : 0, x = 300 + (r && S.n !== 1 ? mv * 480 : S.end ? 480 : 0), soft = S.n > 1 ? 1 : S.n === 1 && r ? S.t : 0, go = r && S.n !== 1 && S.t > .08 && S.t < .92, q = (H.t % 700) / 700;
            return bg6(H, 640) + `<path d="M240 712H870" stroke="#8b5a2b" stroke-width="6" stroke-dasharray="16 14"/>` + H.chair9(x + (go && !soft ? Math.sin(H.t / 26) * 4 : 0), 590, 1.25, soft) + (go ? (soft ? H.wf(x + 90, 680, x + 190, 660, q, { h: 20, n: 1, w: 5 }) : H.wf(x + 90, 680, x + 260, 620, q, { h: 60, n: 4, w: 13, gap: 34 }) + H.txt(x - 10, 330, '吱吱', 70, H.SND)) : '') +
              meter(H, 250, 66, S.n > 0 || go && S.n === 0 ? 7 : 0, '硬椅脚') + (S.n > 1 ? meter(H, 250, 146, S.n > 2 || go ? 2 : 0, '软鞋子') : '') + (!r && !S.end && S.n === 1 ? box6(H, 1060, 330, cloth9(H, 1060, 306, .9), '软布') : '');
          } };
      } },
    baby: { name: '让宝宝睡着', sub: '一步一步来，让屋里安静到 50 分贝以下。', vb: [0, 0, 1200, 800], tasks: ['请叔叔晚点再钻', '关上窗户', '拉上厚窗帘'], hello: ['c_hello', 'c_b0'],
      cover: H => H.home9({}),
      make(A) {
        const HIT = [[290, 520], [270, 440], [90, 440]], S = { n: 0, t: 0, run: false, end: false, drag: '' };
        return { S, step: steps3(S, A, [2.2, 1.8, 2.4], k => A.say(['c_drill', 'c_win', 'c_cur'][k - 1])), down: tap3(S, A, HIT, n => play7(['x_stop', 'x_shut', 'x_pull'][n])), ...three(S, HIT, ['点电钻，请他晚点钻', '点窗户，关上', '点窗帘，拉上'], [292, 212, 212]), ask: () => S.q ? LABQ.baby : null,
          draw(H) {
            const r = S.run, f = i => S.n > i ? 1 : S.n === i && r ? S.t : 0, a = f(0), b = f(1), c = f(2), v = 75 - 15 * a - 15 * b - 5 * c, q = (H.t % 1500) / 1500;
            const o = a < .5 ? { h: 56, n: 4, w: 12, gap: 36 } : b < .5 ? { h: 40, n: 3, w: 9, gap: 36 } : c < .5 ? { h: 24, n: 2, w: 5, gap: 40 } : { h: 14, n: 1, w: 4 };
            return `<g transform="translate(-200,100)">${H.home9({ d: a < .2 ? 2 : a < 1 ? 1 : 0, car: a < 1 ? -1 : (H.t % 3000) / 3000, open: 1 - b, cur: c, baby: { up: 1 - R6(c, .6, 1), mad: a < .5 } })}${H.wf(590, 300, 790, 335, q, o)}</g><g transform="translate(556,176)">${H.db9(480, v, { tip: 1, num: 0 })}</g><g transform="translate(-130,-16)">${H.dbTag(v)}</g>`;
          } };
      } }
  };
