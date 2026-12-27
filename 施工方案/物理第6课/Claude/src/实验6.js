  // ================= 三个实验。照 第6课_讲稿.md 的“动手实验”写 =================
  const H_mix = (a, b, k) => a + (b - a) * clamp(k), R6 = (t, a, b) => clamp((t - a) / (b - a));
  const box6 = (H, x, y, art, w, h = 190) => `<rect x="${x - 100}" y="${y - h / 2}" width="200" height="${h}" rx="22" fill="#fffefb" stroke="#d6b98a" stroke-width="5" stroke-dasharray="14 10"/>` + art + H.txt(x, y + h / 2 - 28, w, 28, '#0369a1');
  const steps3 = (S, A, D0, onEnd) => dt => { if (S.end) { if (!A.busy) S.q = true; return; } if (!S.run) return; S.t = Math.min(1, S.t + dt / D0[S.n]); if (S.t < 1) return; S.run = false; S.n++; S.t = 0; onEnd(S.n); if (S.n === D0.length) { S.end = true; A.star(); } };
  const tap3 = (S, A, HIT, onStart) => p => { if (S.run || S.end) return; if (near(p, HIT[S.n][0], HIT[S.n][1], 120, 130)) { S.run = true; S.t = 0; sfx('ok'); onStart?.(S.n); } else { sfx('no'); A.say('p_no'); } };
  const three = (S, HIT, TXT, up = 125) => ({ move() {}, up() {}, act() {}, panel: () => '', cue: () => S.run || S.end ? null : [HIT[S.n][0], HIT[S.n][1] - (Array.isArray(up) ? up[S.n] : up), TXT[S.n], true, ...HIT[S.n]], tasks: () => HIT.map((_, i) => S.n > i) });
  const bg6 = (H, y = 500) => `<g transform="translate(-40,60)">${H.plainRoom(y)}</g>`;
  // 声音条：亮几格
  const meter = (H, x, y, k, w, c = '#f97316', n0 = 8) => H.tag(x - 40, y, w, '#0369a1', '#f0f9ff', 30) + Array.from({ length: n0 }, (_, i) => `<rect x="${x + 90 + i * 40}" y="${y - 24}" width="30" height="48" rx="8" fill="${i < Math.round(k) ? c : '#efe5d0'}" stroke="${H.INK}" stroke-width="4"/>`).join('');
  const bowl6 = (H, x, y, film, rice, v) => H.at(x, y, `<path d="M-200 -190Q-190 0 -70 0H70Q190 0 200 -190Z" fill="#60a5fa" stroke="${H.INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-150 -120Q-130 -50 -90 -30" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" opacity=".7"/><ellipse cy="-190" rx="200" ry="50" fill="#1e40af" stroke="${H.INK}" stroke-width="7"/>` + (film > .02 ? H.op(film, `<ellipse cy="${n(-190 + H_mix(-120, 0, film) + Math.sin(H.t / 40) * 5 * v)}" rx="204" ry="52" fill="#f0f9ff" fill-opacity=".9" stroke="${H.INK}" stroke-width="7"/><path d="M-120 -204Q-60 -222 0 -222" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>`) : '') + (rice > .02 ? H.op(rice, H.at(0, -190 + H_mix(-160, 0, rice), H.rices(v * 74, 1.15))) : ''));
  const lid = (H, x, y, v) => H.at(x, y, (v > .05 ? H.op(.45, [-1, 1].map(d => `<path d="M${d * 14} -130V130" stroke="#f97316" stroke-width="7" stroke-linecap="round"/>`).join('')) : '') + `<ellipse cx="${n(Math.sin(H.t / 34) * 6 * v)}" rx="30" ry="136" fill="#cbd5e1" stroke="${H.INK}" stroke-width="7"/><ellipse cx="${n(-8 + Math.sin(H.t / 34) * 6 * v)}" rx="14" ry="104" fill="#e2e8f0"/><rect x="26" y="-16" width="34" height="32" rx="10" fill="#475569" stroke="${H.INK}" stroke-width="6"/>`);
  const LABS = {
    rice: { name: '谁让米粒跳起来', sub: '锅盖没碰到碗，米粒会动吗？', vb: [0, 0, 1200, 800], tasks: ['蒙上保鲜膜，撒米粒', '在旁边敲锅盖', '按住锅盖'], hello: ['r_hello', 'r_b0'],
      cover: H => H.plainRoom(500) + bowl6(H, 560, 600, 1, 1, 1) + lid(H, 930, 360, 1),
      make(A) {
        const X = 340, B = 700, LX = 760, LY = 470, HIT = [[1040, 520], [1040, 520], [1040, 520]], S = { n: 0, t: 0, run: false, end: false, drag: '' };
        return { S, step: steps3(S, A, [2.6, 4.2, 3], k => A.say(['r_film', 'r_hit', 'r_stop'][k - 1])), down: tap3(S, A, HIT), ...three(S, HIT, ['点我蒙上保鲜膜', '点我敲锅盖', '点我按住锅盖']), ask: () => S.q ? LABQ.rice : null,
          draw(H) {
            const r = S.run, f = S.n > 0 ? 1 : r ? R6(S.t, 0, .45) : 0, g = S.n > 0 ? 1 : r ? R6(S.t, .5, .9) : 0, st = S.n === 1 && r ? R6(S.t, .12, .2) : 0, v = S.n === 1 ? (r && S.t > .2 ? 1 : 0) : S.n === 2 ? (r ? 1 - R6(S.t, .3, .42) : 1) : 0, pr = S.n === 2 && r ? R6(S.t, 0, .3) : S.n > 2 ? 1 : 0;
            const beat = S.n === 1 && r ? Math.abs(Math.cos(S.t * 14)) : 1;
            return bg6(H) + bowl6(H, X, B, f, g, v) + (v > .3 ? H.airRow(556, 716, 370, 560, { src: 738, dir: -1, gx: 27, gy: 34, r: 6 }) + H.bands(738, 548, 465, 190, 9999, { dir: -1, a: .7 }) : '') + (S.n > 0 || r ? lid(H, LX, LY, v) + (pr ? '' : H.adultHandUp(LX + 74, LY + 40, .9)) : lid(H, LX, LY, 0) + H.adultHandUp(LX + 74, LY + 40, .9)) +
              (S.n === 1 && r ? `<path d="M${n(LX + 40 + 34 * beat)} ${LY - 84}L${n(LX + 168 + 34 * beat)} ${LY + 6}" stroke="${H.INK}" stroke-width="24" stroke-linecap="round"/><path d="M${n(LX + 40 + 34 * beat)} ${LY - 84}L${n(LX + 168 + 34 * beat)} ${LY + 6}" stroke="#d9a066" stroke-width="13" stroke-linecap="round"/>` + H.upHand(LX + 172 + 34 * beat, LY - 10, .95) : '') + (pr ? H.upHand(H_mix(LX + 90, LX + 8, pr), H_mix(760, LY + 62, pr), 1.05) : '') +
              (v > .5 ? H.txt(LX - 10, 250, '当！', 74, '#f97316') : S.n > 2 ? H.tag(LX, 250, '没声音了', '#0369a1', '#f0f9ff', 40) : '') +
              (r || S.end ? '' : S.n === 0 ? box6(H, 1040, 520, H.at(1040, 490, `<rect x="-62" y="-30" width="124" height="52" rx="24" fill="#bae6fd" stroke="${H.INK}" stroke-width="6"/><ellipse cx="62" cy="-4" rx="13" ry="26" fill="#fff" stroke="${H.INK}" stroke-width="5"/><path d="M-54 20Q-60 52 -84 54" stroke="#7dd3fc" stroke-width="8" fill="none"/>`), '保鲜膜和米') : S.n === 1 ? box6(H, 1040, 520, H.at(1040, 490, `<path d="M-52 34L40 -34" stroke="${H.INK}" stroke-width="24" stroke-linecap="round"/><path d="M-52 34L40 -34" stroke="#d9a066" stroke-width="13" stroke-linecap="round"/>`), '小木棒') : box6(H, 1040, 520, H.at(1040, 440, H.upHand(0, 0, .8), 1).replace(/^/, '<clipPath id="r6h"><rect x="945" y="430" width="190" height="125"/></clipPath><g clip-path="url(#r6h)">') + '</g>', '手'));
          } };
      } },
    desk: { name: '贴着桌子听一听', sub: '贴着桌子听，声音会变吗？', vb: [0, 0, 1200, 800], tasks: ['耳朵离开桌子，听一次', '把耳朵贴在桌面上', '一样轻地再敲一次'], hello: ['d_hello', 'd_b0'],
      cover: H => H.longDesk() + H.headD(1) + H.dong(620, 290, 76),
      make(A) {
        const HIT = [[925, 500], [300, 350], [925, 500]], S = { n: 0, t: 0, run: false, end: false, drag: '' };
        return { S, step: steps3(S, A, [3, 1.8, 3.4], k => A.say(['d_far', 'd_ear', 'd_near'][k - 1])), down: tap3(S, A, HIT), ...three(S, HIT, ['点我敲一下', '点我贴上去', '点我再敲一下'], [120, 170, 120]), ask: () => S.q ? LABQ.desk : null,
          draw(H) {
            const lie = S.n > 1 ? 1 : S.n === 1 && S.run ? R6(S.t, .1, .8) : 0, hit = S.run && S.n !== 1, p = hit ? S.t : 0, up = hit && p < .3 ? 1 - Math.abs(p - .15) / .15 * .0 : 1, u = hit ? (p < .12 ? 1 - p / .12 : p < .26 ? (p - .12) / .14 : 1) : 1, w = hit ? R6(p, .12, .9) : 0;
            const m1 = S.n > 0 ? 2 : hit ? 2 * R6(p, .5, .8) : 0, m2 = S.n > 2 ? 7 : S.n === 2 && hit ? 7 * R6(p, .35, .7) : 0;
            return `<g transform="translate(-40,110)">${H.longDesk() + H.headD(lie, { wow: S.n > 2 || S.n === 2 && p > .5 })}${S.n === 2 && hit && p > .12 ? H.deskWave(w * 1500) : ''}${H.upHand(905, 394 - 36 * u, .85)}${hit && p > .12 && p < .4 ? [[-34, -30], [0, -44], [34, -30]].map(([a, b]) => `<path d="M${905 + a * .6} ${360 + b * .5}L${905 + a} ${356 + b}" stroke="#f97316" stroke-width="8" stroke-linecap="round"/>`).join('') : ''}${S.n === 0 && hit && p > .12 ? H.op(1 - R6(p, .7, 1), H.arcs(905, 380, 20, 560, 185, 265, { gap: 74, a: .5 })) : ''}${S.n === 2 && p > .4 || S.n > 2 ? H.dong(620, 280, 66) : S.n === 0 && p > .55 || S.n === 1 && !S.run ? H.dong(430, 220, 24) : ''}</g>` + meter(H, 480, 130, m1, '离开桌子') + meter(H, 480, 205, m2, '贴着桌子');
          } };
      } },
    jar: { name: '抽走空气会怎样', sub: '没有空气，还听得见闹钟吗？', vb: [0, 0, 1200, 800], tasks: ['让闹钟响起来', '把空气抽走', '放空气回来'], hello: ['v_hello', 'v_b0'],
      cover: H => H.plainRoom(520) + H.jar(600, 600, 1.2, .5, 1, { pump: 1 }),
      make(A) {
        const X = 400, B = 690, HIT = [[1040, 560], [850, 640], [1040, 560]], S = { n: 0, t: 0, run: false, end: false, drag: '' };
        return { S, step: steps3(S, A, [2.4, 5.5, 3.5], k => A.say(['v_on', 'v_pump', 'v_back'][k - 1])), down: tap3(S, A, HIT), ...three(S, HIT, ['点我开闹钟', '点我抽空气', '点我放空气回来'], [125, 135, 125]), ask: () => S.q ? LABQ.jar : null,
          draw(H) {
            const r = S.run, on = S.n > 0 || r && S.t > .3 ? 1 : 0, air = S.n === 1 && r ? 1 - .97 * S.t : S.n === 2 ? (r ? .03 + .97 * S.t : .03) : 1, m = on ? H_mix(.4, 8, air) : 0;
            return bg6(H, 520) + H.jar(X, B, 1.3, air, on, { pump: 1, on: S.n === 1 && r }) + (on ? H.ring3(690, 330, H_mix(18, 58, air), H_mix(.25, 1, air)) : '') + meter(H, 300, 110, m, '听到的声音') + (S.n === 2 ? H.tag(X, 215, '空气快抽光了', '#0369a1', '#f0f9ff', 34) : '') +
              (S.n === 0 && !r ? box6(H, 1040, 560, H.at(1040, 535, `<rect x="-60" y="-32" width="120" height="58" rx="29" fill="#e5e7eb" stroke="${H.INK}" stroke-width="6"/><circle cx="-30" cy="-3" r="22" fill="#fff" stroke="${H.INK}" stroke-width="5"/>`), '闹钟开关') : S.n === 2 && !r ? box6(H, 1040, 560, H.at(1040, 535, `<path d="M-70 16H70" stroke="${H.INK}" stroke-width="30"/><path d="M-70 16H70" stroke="#cbd5e1" stroke-width="18"/><path d="M0 10V-28M-34 -32H34" stroke="${H.INK}" stroke-width="20" stroke-linecap="round"/><path d="M0 10V-28M-34 -32H34" stroke="#ef4444" stroke-width="10" stroke-linecap="round"/>`), '小阀门') : '') +
              (S.end ? `<rect x="870" y="250" width="310" height="370" rx="24" fill="#fffefb" stroke="#d6b98a" stroke-width="6"/>` + H.jar(1025, 560, .56, 0, 1) + H.txt(1025, 295, '抽走空气时', 32, '#0369a1') : '');
          } };
      } }
  };
