  // ================= 三个实验。实验一做好了，当样板；实验二、三照“说明/实验说明.md”写 =================
  // 还没写的实验先用这个占位，交工时不能剩
  const labTodo = (A, name) => ({ S: { drag: '' }, step() {}, down() {}, move() {}, up() {}, act() {}, cue: () => null, tasks: () => [false], panel: () => '', ask: () => null, draw: H => H.room() + H.txt(590, 380, name + ' 还没做', 80, '#dc2626') });
  const LABS = {
    vary: { name: '变一变', sub: '温度变了，水会怎么变？', vb: [0, 0, 1200, 800], tasks: ['冰块放进杯子', '点炉子，开火', '看冰化成水', '看水沸腾', '点炉子，关火'], hello: 'v_hello',
      cover: H => H.room(560) + H.kettle(420, 480, 1.1, .6, { fire: 1, boil: 1, fog: 0 }) + H.lensC(880, 340, 190, H.mols('liquid', null, 0, 300, 300), 'cv'),
      make(A) {
        const CX = 330, CY = 620, HOME = [130, 190], LX = 952, LY = 300, LR = 222, BY = 715;
        const S = { in: false, pos: [...HOME], T: -10, m: 0, lv: 1, fire: false, end: false, ph: 0, bt: 0, fly: Array(12).fill(0), drag: '', told: {} };
        const once = (k, ...s) => { if (!S.told[k]) { S.told[k] = 1; A.say(s[0], ...s.slice(1)); } }, boil = () => S.T >= 100;
        const off = k => { S.fire = false; S.end = true; A.say(k); A.star(); };
        return { S,
          step(dt) { S.ph += dt * 1000 * (1 + Math.max(0, S.T) / 38); if (!S.in) return;
            if (S.fire) {
              if (S.T < 0) S.T = Math.min(0, S.T + dt * 3.2); else if (S.m < 1) { S.m = clamp(S.m + dt / 9); if (S.m > .12) once('melt', 'v_melt'); }
              else if (S.T < 100) { S.T = Math.min(100, S.T + dt * 6.5); if (S.T > 8) once('water', 'v_water'); }
              else { S.bt += dt; S.lv = Math.max(0, S.lv - dt * .042); once('boil', 'v_boil'); if (S.lv < .66) once('off', 'v_off'); if (S.lv < .24) off('v_dry'); }
            }
            const gone = Math.min(9, Math.floor((1 - S.lv) * 13)); for (let i = 0; i < gone; i++) S.fly[i] += dt; },
          down(p) { if (!S.in && near(p, S.pos[0], S.pos[1], 110, 100)) { S.off = [S.pos[0] - p.x, S.pos[1] - p.y]; S.p0 = p; S.mv = false; return S.drag = 'ice'; }
            if (Math.abs(p.x - CX) > 200 || p.y < CY || S.end) return;                     // 炉子、火、按钮，整块都能点
            if (!S.in) return A.say('v_empty'); if (!S.fire) { S.fire = true; sfx('ok'); return; } boil() ? off('v_end') : A.say('v_wait'); },
          move(p) { if (!S.mv && Math.hypot(p.x - S.p0.x, p.y - S.p0.y) < 10) return; S.mv = true; S.pos = [clamp(p.x + S.off[0], 70, 1130), clamp(p.y + S.off[1], 70, 740)]; },
          up() { S.drag = ''; const ok = !S.mv || Math.abs(S.pos[0] - CX) < 210 && S.pos[1] > 180; S.pos = [...HOME]; if (!ok) return A.say('v_cup'); S.in = true; sfx('tap'); A.say('v_ice', 'v_fire'); },
          act() {},
          cue: () => S.drag || S.end ? null : !S.in ? [HOME[0] + 150, HOME[1] + 100, '拖进杯子', 'r', ...HOME] : !S.fire ? [CX, CY + 24, '点我开火', true, CX, BY] : S.told.off ? [CX, CY + 24, '点我关火', true, CX, BY] : null,
          tasks: () => [S.in, S.in && (S.fire || S.end), S.m >= 1, S.bt > 2.5 || S.end, S.end],
          panel: () => '',
          ask: () => S.end ? LABQ.vary : null,
          draw(H) { const b = S.fire && boil(), T = Math.round(S.T), fill = !S.in ? 0 : (.1 + .56 * S.m) * (S.m < 1 ? 1 : .2 + .8 * S.lv);
            const y0 = CY - 8 - 304 * fill, ice = S.in && S.m < .98 ? H.at(CX - 52, y0 - 26 + 34 * S.m, H.iceBlock(0, 0, 118, 108, 12, -5), 1 - .72 * S.m) + H.at(CX + 66, y0 - 20 + 30 * S.m, H.iceBlock(0, 0, 96, 88, 11, 8), 1 - .72 * S.m) : '';
            const mx = S.in ? Array.from({ length: 12 }, (_, i) => { const q = clamp(S.m * 2.2 - (11 - i) * .1), k = q * q * (3 - 2 * q), v = S.ph / H.t, a = H.molAt('solid', i, 340, 360, 1), l = H.molAt('liquid', i, 340, 360, v), f = S.fly[i]; return [H.mix(a[0], l[0], k) + Math.sin(f * 3 + i) * 40 * Math.min(1, f), H.mix(a[1], l[1], k) - f * f * 150 - f * 60, q]; }) : [];
            let hold = ''; mx.forEach(([x, y, q], i) => [i % 4 < 3 ? i + 1 : -1, i + 4].forEach(j => { if (j > 0 && j < 12) { const o = 1 - Math.max(q, mx[j][2]) * 2; if (o > .02) hold += `<path d="M${n(x)} ${n(y)}L${n(mx[j][0])} ${n(mx[j][1])}" stroke="#0284c7" stroke-width="10" stroke-linecap="round" opacity="${o.toFixed(2)}"/>`; } }));
            const inside = (S.m > .05 ? `<path d="M-240 ${n(60 + 60 * (1 - S.m))}H240V240H-240Z" fill="#dff4fe" opacity="${clamp(S.m * 1.5).toFixed(2)}"/>` : '') + hold + mx.map(([x, y]) => y > -LR - 30 ? H.mol(x, y) : '').join('') + (S.in ? '' : H.txt(0, 0, '放进冰块才看得到', 30, '#8b7a68'));
            return `<g transform="translate(-40,130)">${H.room()}</g>` + (S.in ? '' : `<rect x="24" y="76" width="212" height="230" rx="24" fill="#fffefb" stroke="#d6b98a" stroke-width="5" stroke-dasharray="14 10"/>`) +
              `<path d="M${CX - 170} ${CY + 8}H${CX + 170}M${CX - 142} ${CY + 8}L${CX - 160} ${CY + 110}M${CX + 142} ${CY + 8}L${CX + 160} ${CY + 110}" stroke="${H.INK}" stroke-width="10" stroke-linecap="round"/><rect x="${CX - 84}" y="${CY + 88}" width="168" height="22" rx="9" fill="#94a3b8" stroke="${H.INK}" stroke-width="5"/>` + (S.fire ? [-52, 0, 52].map((d, j) => H.heat(CX + d, CY + 56, j === 1 ? 1.9 : 1.5, false)).join('') : '') +
              H.glass(CX, CY, 300, 330, fill, '#7dd3fc', ice + (b ? H.bubbles(CX, CY - 12, 220, Math.max(20, 290 * fill - 20), 1) : '')) + (S.fire ? H.heatRun([[CX - 205, CY + 20, CX - 130, CY - 110], [CX + 205, CY + 20, CX + 130, CY - 110]], 1600, 1) : '') +
              H.th100(535, 690, S.T, 560, { lit: S.in && T === 0 ? 0 : boil() ? 100 : -1 }) + H.tag(575, 62, `${T}℃`.replace('-', '−'), T >= 100 ? '#dc2626' : '#0369a1', '#fffaf0', 46) +
              H.link(CX + 20, CY - 60, 26, LX, LY, LR) + H.lensC(LX, LY, LR, inside, 'v1') + H.tag(LX, LY + LR + 50, '圆镜里：放大一亿倍', '#8b5a2b', '#fffaf0', 32) + (S.in ? H.tag(LX, LY + LR + 118, S.m < .1 ? '冰' : S.m < 1 ? '冰正在化' : b ? '水沸腾了' : '水', '#0369a1', '#f0f9ff', 34) : '') +
              (S.drag || !S.in ? H.at(S.pos[0] - 30, S.pos[1], H.iceBlock(0, 0, 118, 108, 12, -5), 1) + H.at(S.pos[0] + 58, S.pos[1] + 24, H.iceBlock(0, 0, 88, 80, 11, 8), 1) : ''); } };
      } },
    fill: { name: '装一装', sub: '冰、水、水蒸气，谁有自己的形状？', vb: [0, 0, 1200, 800], tasks: ['试试冰块', '试试水', '试试水蒸气', '看看记录'], hello: 'z_hello',
      cover: H => H.room(560) + H.vessel('sq', 420, 540, 260, 280, .6) + H.vessel('rd', 840, 540, 330, 280, .6),
      make: A => labTodo(A, '实验二') },
    find: { name: '找一找', sub: '水蒸气在哪里，白气在哪里？', vb: [0, 0, 1200, 800], tasks: ['看看水里', '看看紧挨壶嘴的地方', '看看外面白白的地方', '点炉子，关火'], hello: 'b_hello',
      cover: H => H.room(640) + H.kettle(400, 580, 1.5, .55, { fire: 1, boil: 1, fog: 1 }),
      make: A => labTodo(A, '实验三') }
  };
