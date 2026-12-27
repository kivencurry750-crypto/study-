  // ================= 三个实验。实验一做好了，当样板；实验二、三照“说明/实验说明.md”写 =================
  // 还没写的实验先用这个占位，交工时不能剩
  const labTodo = (A, name) => ({ S: { drag: '' }, step() {}, down() {}, move() {}, up() {}, act() {}, cue: () => null, tasks: () => [false], panel: () => '', ask: () => null, draw: H => H.room() + H.txt(590, 380, name + ' 还没做', 80, '#dc2626') });
  const mix = (a, b, k) => a + (b - a) * k;
  const LABS = {
    vary: { name: '变一变', sub: '温度变了，水会怎么变？', vb: [0, 0, 1200, 800], tasks: ['冰块放进杯子', '点炉子，开火', '看冰化成水', '看水沸腾', '点炉子，关火'], hello: 'v_hello',
      cover: H => H.room(560) + H.kettle(560, 500, 1.35, .6, { fire: 1, boil: 1, fog: 1 }),
      make(A) {
        // 杯子放大，水分子直接画在杯子里；温度计插进水里
        const CX = 600, CY = 630, W = 760, HH = 380, HOME = [112, 186], TX = 300, MS = .8, IX = 625, IW = 340, IH = 214;
        const S = { in: false, pos: [...HOME], T: -10, m: 0, lv: 1, fire: false, end: false, ph: 0, bt: 0, fly: Array(24).fill(0), sh: 20, drag: '', told: {} };
        const once = (k, ...s) => { if (!S.told[k]) { S.told[k] = 1; A.say(s[0], ...s.slice(1)); } }, boil = () => S.T >= 100;
        const off = k => { S.fire = false; S.end = true; A.say(k); A.star(); };
        const ez = k => { k = clamp(k); return k * k * (3 - 2 * k); };
        // 跑出来的水分子，三个三个聚成一颗小水珠
        const D = [[620, 150], [800, 118], [960, 160]], T3 = [[0, -16], [-19, 17], [19, 17]];
        return { S,
          step(dt) { S.ph += dt * 1000 * (1 + Math.max(0, S.T) / 38); if (!S.in) return; S.sh += (S.T - S.sh) * Math.min(1, dt * 4);
            if (S.fire) {
              if (S.T < 0) S.T = Math.min(0, S.T + dt * 3.2); else if (S.m < 1) { S.m = clamp(S.m + dt / 9); if (S.m > .12) once('melt', 'v_melt'); }
              else if (S.T < 100) { S.T = Math.min(100, S.T + dt * 6.5); if (S.T > 8) once('water', 'v_water'); }
              else { S.bt += dt; S.lv = Math.max(0, S.lv - dt * .03); once('boil', 'v_boil'); if (S.fly[2] > 4.4) once('drop', 'v_drop'); if (S.lv < .5) once('off', 'v_off'); if (S.lv < .2) off('v_dry'); }
            }
            const gone = S.lv > .97 ? 0 : S.lv > .5 ? Math.min(3, 1 + Math.floor((.97 - S.lv) * 26)) : S.lv > .3 ? 6 : 9; for (let i = 0; i < gone; i++) S.fly[i] += dt * (i > 2 && S.fly[i] === 0 ? 1 - (i % 3) * .3 : 1); },
          down(p) { if (!S.in && near(p, S.pos[0], S.pos[1], 110, 100)) { S.off = [S.pos[0] - p.x, S.pos[1] - p.y]; S.p0 = p; S.mv = false; return S.drag = 'ice'; }
            if (Math.abs(p.x - CX) > 300 || p.y < CY || S.end) return;                     // 炉子、火、按钮，整块都能点
            if (!S.in) return A.say('v_empty'); if (!S.fire) { S.fire = true; sfx('ok'); return; } boil() ? off('v_end') : A.say('v_wait'); },
          move(p) { if (!S.mv && Math.hypot(p.x - S.p0.x, p.y - S.p0.y) < 10) return; S.mv = true; S.pos = [clamp(p.x + S.off[0], 70, 1130), clamp(p.y + S.off[1], 70, 740)]; },
          up() { S.drag = ''; const ok = !S.mv || Math.abs(S.pos[0] - CX) < W / 2 && S.pos[1] > 180; S.pos = [...HOME]; if (!ok) return A.say('v_cup'); S.in = true; sfx('tap'); A.say('v_ice', 'v_fire'); },
          act() {},
          cue: () => S.drag || S.end ? null : !S.in ? [HOME[0], 326, '拖进杯子', false, ...HOME] : !S.fire ? [CX, CY + 34, '点我开火', true, CX, CY + 90] : S.told.off ? [CX, CY + 34, '点我关火', true, CX, CY + 90] : null,
          tasks: () => [S.in, S.in && (S.fire || S.end), S.m >= 1, S.bt > 2.5 || S.end, S.end],
          panel: () => '',
          ask: () => S.end ? LABQ.vary : null,
          draw(H) { const b = S.fire && boil(), T = Math.round(S.sh), v = S.ph / H.t, hot = clamp(S.T / 100);
            const dep = !S.in ? 0 : 200 * Math.sqrt(S.m) * (S.m < 1 ? 1 : .55 + .45 * S.lv), y0 = CY - 8 - dep, fill = dep / (HH - 26);
            const RY = CY - 14 - Math.max(48, dep * .5);
            const M = S.in ? Array.from({ length: 24 }, (_, i) => { const q = clamp(S.m * 2.2 - i * .05), k = ez(q), B = i > 11, l = H.molAt('liquid', i % 12, 340, 112, v), f = S.fly[i], g = Math.floor(i / 3), d = D[g], r = i % 3, jt = Math.sin(H.t / 70 + i * 2) * 2 * (1 - k);
              let x = mix(IX + (i % 6 - 2.5) * 54 + jt, (B ? 588 : 836) + (B ? -1 : 1) * l[0] * MS + Math.sin(S.ph / 210 + i * 1.9) * 7 * hot, k), y = mix(CY - 8 - IH / 2 + (Math.floor(i / 6) - 1.5) * 51 + Math.cos(H.t / 80 + i * 3) * 2 * (1 - k), RY + l[1] * MS + Math.sin(S.ph / 900 + (B ? 3.1 : 0)) * 20 * clamp(dep / 100 - .9) + Math.cos(S.ph / 240 + i * 2.7) * 9 * hot, k);
              if (f > 0) { const u = ez(f / 2.2), w = ez((f - 2.4) / 1.8), gx = d[0] + (r - 1) * 74, gy = d[1] + [24, -34, 30][r]; x = mix(mix(x, gx, u), d[0] + T3[r][0], w) + Math.sin(H.t / 260 + i * 2) * mix(9 * u, 1.5, w); y = mix(mix(y, gy, u), d[1] + T3[r][1], w) + Math.cos(H.t / 300 + i * 3) * mix(9 * u, 1.5, w); }
              return [x, y, q]; }) : [];
            let hold = ''; M.forEach(([x, y, q], i) => [i % 6 < 5 ? i + 1 : -1, i + 6].forEach(j => { if (j > 0 && j < 24) { const o = 1 - Math.max(q, M[j][2]) * 2; if (o > .02) hold += `<path d="M${n(x)} ${n(y)}L${n(M[j][0])} ${n(M[j][1])}" stroke="#0284c7" stroke-width="8" stroke-linecap="round" opacity="${o.toFixed(2)}"/>`; } }));
            const ih = IH * (1 - S.m), ice = S.in && S.m < .96 ? `<rect x="${IX - IW / 2}" y="${n(CY - 8 - ih)}" width="${IW}" height="${n(ih)}" rx="${n(Math.min(20, ih / 2))}" fill="#d9f1fd" stroke="#38a3d1" stroke-width="6"/><path d="M${IX - IW / 2 + 16} ${n(CY - 8 - ih + 14)}h${n(60 * (1 - S.m))}" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity="${ih > 40 ? 1 : 0}"/>` : '';
            const drops = D.map((d, g) => { const f = Math.min(S.fly[g * 3], S.fly[g * 3 + 1], S.fly[g * 3 + 2]), k = ez((f - 3.6) / .7); return H.op(k, H.drop(d[0], d[1], 1.02)); }).join('');
            const out = S.fly[0] > .8, dr = S.fly[2] > 4.2;
            return `<g transform="translate(-40,130)">${H.room()}</g>` + (S.in ? '' : `<rect x="20" y="104" width="184" height="172" rx="24" fill="#fffefb" stroke="#d6b98a" stroke-width="5" stroke-dasharray="14 10"/>`) +
              `<path d="M${CX - 330} ${CY + 8}H${CX + 330}M${CX - 290} ${CY + 8}L${CX - 310} ${CY + 122}M${CX + 290} ${CY + 8}L${CX + 310} ${CY + 122}" stroke="${H.INK}" stroke-width="11" stroke-linecap="round"/><rect x="${CX - 170}" y="${CY + 98}" width="340" height="22" rx="9" fill="#94a3b8" stroke="${H.INK}" stroke-width="5"/>` + (S.fire ? [-130, -65, 0, 65, 130].map((d, j) => H.heat(CX + d, CY + 66, j % 2 ? 1.4 : 1.7, false)).join('') : '') +
              H.glass(CX, CY, W, HH, fill, '#7dd3fc', ice + (b ? H.bubbles(705, CY - 14, 460, Math.max(20, dep - 24), 1.3) : '')) +
              H.th100(TX, CY - 58, S.sh, 470, { lit: S.in && T === 0 ? 0 : boil() ? 100 : -1 }) + (dep > 4 ? `<rect x="${TX - 34}" y="${n(Math.max(y0, CY - 90))}" width="92" height="${n(Math.min(dep, 82))}" fill="#7dd3fc" opacity=".28"/>` : '') +
              H.tag(TX + 8, 42, `${T}℃`.replace('-', '−'), T >= 100 ? '#dc2626' : '#0369a1', '#fffaf0', 46) +
              (out ? H.tag(1080, 52, '　冷空气', '#0369a1', '#f0f9ff', 30) + H.flake(1022, 52, .3) + H.tag(1080, 118 + 112, dr ? '小水珠' : '水蒸气', dr ? '#0369a1' : '#6d28d9', '#fff', 30) : '') +
              drops + hold + M.map(([x, y]) => H.mol(x, y, MS)).join('') + (S.in ? H.txt(CX, 782, '水分子小得看不见，这里画大了', 26, '#6f5a45') : '') +
              (S.drag || !S.in ? H.iceBlock(S.pos[0] - 12, S.pos[1] + 12, 116, 106, 12) : ''); } };
      } },
    fill: { name: '装一装', sub: '冰、水、水蒸气，谁有自己的形状？', vb: [0, 0, 1200, 800], tasks: ['试试冰块', '试试水', '试试水蒸气'], hello: 'z_hello',
      cover: H => H.room(560) + H.vessel('sq', 420, 540, 260, 280, .6) + H.vessel('rd', 840, 540, 330, 280, .6),
      make(A) {
        // 点一下上面的东西，方盒子和圆盒子里同时各出现一份
        const SX = [240, 600, 960], SY = 140, VX = [350, 850], BY = 680, WA = ['#7dd3fc', '#e0f2fe', '#7dd3fc'], ez = k => { k = clamp(k); return k * k * (3 - 2 * k); };
        const S = { k: 0, st: 0, see: -1, w: 0, z: 0, drag: '' };          // st 0 等着点，1 正在装，2 回答；see = 盒子里现在是哪一样
        return { S,
          step(dt) { if (S.st === 1) { S.w += dt / 1.5; if (S.w >= 1) { S.w = 1; S.st = 2; A.say(['z_i2', 'z_w2', 'z_g2'][S.k]); } } if (S.k === 3) S.z += dt; },
          down(p) { if (S.k >= 3 || S.st) return; const i = SX.findIndex(x => near(p, x, SY, 150, 120)); if (i < 0) return;
            if (i !== S.k) { sfx('no'); return A.say('z_other'); } S.see = i; S.st = 1; S.w = 0; sfx('tap'); },
          move() {}, up() {},
          act(a, v) { if (a !== 'own' || S.k >= 3 || S.st !== 2) return;
            if (v !== (S.k ? '0' : '1')) { sfx('no'); return A.say(['z_ni', 'z_nw', 'z_ng'][S.k]); }
            sfx('ok'); S.st = 0; S.k++; if (S.k === 1) A.say('z_yi', 'z_water'); else if (S.k === 2) A.say('z_yw', 'z_gas', 'z_hot'); else { A.say('z_yg', 'z_end'); A.star(); } },
          cue: () => S.k >= 3 || S.st ? null : [SX[S.k], 292, '点一点', false, SX[S.k], SY],
          tasks: () => [S.k >= 1, S.k >= 2, S.k >= 3],
          panel: () => S.k < 3 && S.st === 2 ? `<p>${['冰', '水', '水蒸气'][S.k]}有自己的形状吗？</p><div><button type="button" data-a="own" data-v="1">有</button><button type="button" data-a="own" data-v="0">没有</button></div>` : '',
          ask: () => S.z > 7 ? LABQ.fill : null,
          draw(H) {
            const jar = (x, y) => H.vessel('sq', x, y + 54, 100, 108, 0, H.at(0, -54, H.mols('box', null, 0, 200, 215, 1, .34)), { lid: 1 }), art = (i, x, y) => i === 0 ? H.iceBlock(x, y, 128, 118, 12) : i === 1 ? H.iceCup(x, y, .74, 0, 0, WA) : jar(x, y);
            const shelf = `<rect x="70" y="32" width="1060" height="218" rx="22" fill="#fffefb" stroke="#d6b98a" stroke-width="5"/>` + ['冰块', '水', '水蒸气'].map((lb, i) => { const on = S.k === i && !S.st; return H.op(on ? 1 : .35, art(i, SX[i], i ? SY - 14 : SY - 6) + H.txt(SX[i], 222, lb, 32, on ? '#4a3222' : '#8b7a68')); }).join('');
            const w = S.w, k = ez(w), kinds = ['sq', 'rd'], sz = [[290, 310], [360, 310]]; let over = '';
            const box = kinds.map((kd, j) => { let lv = 0, inside = '', o = {}; const [bw, bh] = sz[j], X = VX[j];
              if (S.see === 0) { if (w < 1) over += H.iceBlock(mix(SX[0], X, ez(w * 1.6)), mix(SY, BY - 68, w * w) - 60 * Math.sin(w * Math.PI), 128, 118, 12); else inside = H.iceBlock(0, -68, 128, 118, 12); }
              if (S.see === 1) { lv = .6 * ez((w - .2) / .8); if (w < 1) { over += H.iceCup(X - 96, BY - bh - 62, .74, 0, 74 * ez(w * 4), WA) + (w > .2 ? `<path d="M${X - 28} ${BY - bh - 50}Q${X - 2} ${BY - bh - 40} ${X} ${BY - bh}V${n(BY - 10 - (bh - 26) * lv)}" fill="none" stroke="#7dd3fc" stroke-width="18" stroke-linecap="round"/>` : ''); } }
              if (S.see === 2) { inside = Array.from({ length: 12 }, (_, i) => { const p = H.molAt('box', i, j ? 370 : 370, 400), q = ez(w * 1.7 - i * .06); return H.mol(p[0] * .68 * q, mix(-bh - 30, -bh / 2 + p[1] * .68, q), .68); }).join(''); if (w < 1) over += H.op(1 - ez((w - .5) * 3), jar(X, BY - bh - 70)); else o = { lid: 1 }; }
              return H.vessel(kd, X, BY, bw, bh, lv, inside, o) + H.tag(X, BY + 58, j ? '圆盒子' : '方盒子', '#0369a1', '#f0f9ff', 34); }).join('');
            return `<g transform="translate(-40,130)">${H.room()}</g>` + shelf + box + over + (S.k === 3 ? `<rect x="70" y="32" width="1060" height="218" rx="22" fill="#f0fdf4" stroke="#16a34a" stroke-width="7"/>` + H.iceBlock(290, 142, 118, 108, 12) + H.txt(690, 142, '只有冰，有自己的形状', 58, '#15803d') : ''); } };
      } },
    find: { name: '找一找', sub: '水蒸气在哪里，白气在哪里？', vb: [0, 0, 1200, 800], tasks: ['看看水里', '看看紧挨壶嘴的地方', '看看外面白白的地方', '点炉子，关火'], hello: 'b_hello',
      cover: H => H.room(640) + H.kettle(400, 580, 1.5, .55, { fire: 1, boil: 1, fog: 1 }),
      make(A) {
        // 只有一个大放大镜：移到哪里，镜子里就直接看到那里的水分子
        const KX = 366, KY = 650, KS = 1.55, HOME = [970, 590], LR = 128, NX = KX + 216 * KS, NY = KY - 206 * KS, FX = 880, FY = 206;
        const C = [[KX, 560], [776, 272], [1010, 150]], TAGS = [['水', KX, 560, '#0369a1', '#f0f9ff'], ['水蒸气', 780, 272, '#6d28d9', '#f5f3ff'], ['小水滴', 1030, 140, '#0369a1', '#f0f9ff']];
        const S = { step: 0, at: -1, done: [false, false, false], fire: true, fog: 1, drag: '', pos: [...HOME], off: [0, 0], p0: { x: 0, y: 0 }, mv: false };
        const hit = () => C.findIndex(([x, y]) => Math.hypot(S.pos[0] - x, S.pos[1] - y) < 105);
        return { S,
          step(dt) { if (!S.fire && S.fog > 0) S.fog = Math.max(0, S.fog - dt / 3); },
          down(p) {
            if (S.step < 3 && S.at < 0 && Math.hypot(p.x - S.pos[0], p.y - S.pos[1]) < LR + 40) { S.off = [S.pos[0] - p.x, S.pos[1] - p.y]; S.p0 = p; S.mv = false; return S.drag = 'lens'; }
            if (Math.abs(p.x - KX) <= 230 && p.y >= KY) { if (S.step === 3) { S.fire = false; S.step = 4; sfx('ok'); A.say('b_end'); A.star(); } return; }
            if (S.at < 0 && near(p, KX, 480, 300, 170)) return A.say('b_hot');
          },
          move(p) { if (!S.mv && Math.hypot(p.x - S.p0.x, p.y - S.p0.y) < 10) return; S.mv = true; S.pos = [clamp(p.x + S.off[0], 70, 1130), clamp(p.y + S.off[1], 70, 740)]; },
          up() { if (S.drag !== 'lens') return; S.drag = ''; const ok = !S.mv || hit() === S.step; if (!ok) { S.pos = [...HOME]; return A.say('b_miss'); }
            S.pos = [...C[S.step]]; S.at = S.step; sfx('tap'); A.say(['b_s0', 'b_s1', 'b_s2'][S.step]); },
          act(a, v) { if (a !== 'pick' || S.at < 0) return; const i = S.at; if (+v !== i) { sfx('no'); return A.say(['b_n0', 'b_n1', 'b_n2'][i]); }
            sfx('ok'); S.done[i] = true; S.at = -1; S.pos = [...HOME]; S.step++; A.say(['b_y0', 'b_y1', 'b_y2'][i]); },
          cue: () => S.drag || S.at >= 0 || S.step >= 4 ? null : S.step < 3 ? [HOME[0] - 10, HOME[1] - 168, '拖到亮圈里', true, HOME[0], HOME[1]] : [KX, KY + 32, '点我关火', true, KX, 735],
          tasks: () => [S.done[0], S.done[1], S.done[2], S.step >= 4],
          panel: () => S.at < 0 ? '' : '<p>镜子里的是什么？</p><div><button type="button" data-a="pick" data-v="0">水</button><button type="button" data-a="pick" data-v="1">水蒸气</button><button type="button" data-a="pick" data-v="2">小水滴</button></div>',
          ask: () => S.step >= 4 && !S.fog ? LABQ.find : null,
          draw(H) {
            const c = C[S.step], ring = S.step < 3 && S.at < 0 ? `<circle cx="${c[0]}" cy="${c[1]}" r="${n(70 + Math.sin(H.t / 220) * 5)}" fill="#fff7ed" fill-opacity=".45" stroke="#f59e0b" stroke-width="8" stroke-dasharray="15 10"/>` : '';
            const labels = TAGS.map(([lb, x, y, f, bg], i) => S.done[i] && (i === 0 || S.fire) ? H.tag(x, y, lb, f, bg, 34) : '').join('');
            let glass = ''; if (S.step < 3) { const h = hit(), [x, y] = S.pos, g = LR * .7;
              const inside = h === 0 ? '<path d="M-190 -190H190V190H-190Z" fill="#bfe8fb"/>' + H.at(0, 0, H.mols('liquid', null, 0, 260, 112, 1, .74)) : h === 1 ? '<path d="M-190 -190H190V190H-190Z" fill="#f8fbff"/>' + H.mols('gas', null, 0, 330, 330, 1, .7) : h === 2 ? '<path d="M-190 -190H190V190H-190Z" fill="#e8f0f5"/>' + H.drop(-54, -24, .6, 1) + H.drop(52, -34, .6, 1) + H.drop(4, 62, .6, 1) : '';
              glass = h >= 0 ? H.lensC(x, y, LR, inside, 'fg', { grip: 1 }) : H.at(x, y, `<path d="M${g} ${g}L${g + 74} ${g + 74}" stroke="${H.INK}" stroke-width="30" stroke-linecap="round"/><path d="M${g + 10} ${g + 10}L${g + 74} ${g + 74}" stroke="#b9772a" stroke-width="20" stroke-linecap="round"/><circle r="${LR}" fill="#fff" fill-opacity=".45" stroke="#8b5a2b" stroke-width="12"/><path d="M-76 -58A96 96 0 0 1 -30 -91" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`); }
            return `<g transform="translate(-40,130)">${H.room()}</g>` + H.kettle(KX, KY, KS, .55, { fire: S.fire ? 1 : 0, boil: S.fire ? 1 : 0, fog: 0 }) + (S.fog ? H.fog(FX, FY, S.fog, 1.5) : '') + ring + labels + glass; } };
      } }
  };
