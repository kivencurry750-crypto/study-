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
      make(A) {
        const SX = [220, 600, 980], SY = 150, SQ = [380, 500], RD = [820, 500], WA = ['#7dd3fc', '#e0f2fe', '#7dd3fc'];
        const S = { k: 0, st: 0, w1: 0, w2: 0, rec: [null, null, null], drag: '', pos: [0, 0], off: [0, 0], p0: { x: 0, y: 0 }, mv: false };
        const recTxt = [['都是方冰块', '有'], ['方的→圆的', '没有'], ['占满整个盒子', '没有']];
        return { S,
          step(dt) { if (S.k === 1 && S.st === 1 && S.w1 < 1) S.w1 = clamp(S.w1 + dt / 0.8); if (S.k === 1 && S.st === 2 && S.w2 < 1) S.w2 = clamp(S.w2 + dt / 0.8); },
          down(p) {
            if (S.k >= 3) return;
            for (let i = 0; i < 3; i++) {
              if (near(p, SX[i], SY, 125, 95)) {
                if (i !== S.k || S.st !== 0) { sfx('no'); return A.say('z_other'); }
                S.pos = [SX[i], SY]; S.off = [SX[i] - p.x, SY - p.y]; S.p0 = p; S.mv = false; return S.drag = 'shelf';
              }
            }
            if (S.st === 1 && near(p, SQ[0], SQ[1], 165, 175)) {
              S.pos = [...SQ]; S.off = [SQ[0] - p.x, SQ[1] - p.y]; S.p0 = p; S.mv = false; return S.drag = 'sq';
            }
          },
          move(p) { if (!S.mv && Math.hypot(p.x - S.p0.x, p.y - S.p0.y) < 10) return; S.mv = true; S.pos = [clamp(p.x + S.off[0], 70, 1130), clamp(p.y + S.off[1], 70, 740)]; },
          up() {
            const d = S.drag; S.drag = '';
            if (d === 'shelf') {
              const ok = !S.mv || near({ x: S.pos[0], y: S.pos[1] }, SQ[0], SQ[1], 195, 200);
              if (!ok) return A.say('z_miss');
              S.st = 1; S.w1 = 0; sfx('tap'); return A.say(['z_i1', 'z_w1', 'z_g1'][S.k]);
            }
            if (d === 'sq') {
              const ok = !S.mv || near({ x: S.pos[0], y: S.pos[1] }, RD[0], RD[1], 215, 200);
              if (!ok) return A.say('z_miss');
              S.st = 2; S.w2 = 0; sfx('tap'); return A.say(['z_i2', 'z_w2', 'z_g2'][S.k]);
            }
          },
          act(a, v) {
            if (a !== 'own' || S.k >= 3 || S.st !== 2) return;
            const want = S.k === 0 ? '1' : '0';
            if (v !== want) { sfx('no'); return A.say(['z_ni', 'z_nw', 'z_ng'][S.k]); }
            sfx('ok'); S.rec[S.k] = recTxt[S.k];
            if (S.k === 0) { S.k = 1; S.st = 0; A.say('z_yi', 'z_water'); }
            else if (S.k === 1) { S.k = 2; S.st = 0; A.say('z_yw', 'z_gas', 'z_hot'); }
            else { S.k = 3; S.st = 0; A.say('z_yg', 'z_end'); A.star(); }
          },
          cue: () => S.drag || S.k >= 3 || S.st === 2 ? null : S.st === 0 ? [SX[S.k], 296, '拖进方盒子', false, SX[S.k], SY] : [SQ[0], 286, '拖进圆盒子', true, SQ[0], SQ[1]],
          tasks: () => [S.k >= 1, S.k >= 2, S.k >= 3, S.k >= 3],
          panel: () => {
            const names = ['冰', '水', '水蒸气'];
            const askH = S.k < 3 && S.st === 2 ? `<p>${names[S.k]}有自己的形状吗？</p><div><button type="button" data-a="own" data-v="1">有</button><button type="button" data-a="own" data-v="0">没有</button></div>` : '';
            const rows = names.map((nm, i) => `<tr><td>${nm}</td><td>${S.rec[i] ? S.rec[i][0] : '—'}</td><td>${S.rec[i] ? S.rec[i][1] : '—'}</td></tr>`).join('');
            return askH + `<table><tr><th>东西</th><th>两个盒子里的样子</th><th>有没有自己的形状</th></tr>${rows}</table>`;
          },
          ask: () => S.k >= 3 ? LABQ.fill : null,
          draw(H) {
            const bottle = (x, y) => H.vessel('sq', x, y + 54, 100, 108, 0, H.at(0, -54, H.mols('box', null, 0, 74, 78, 1, .34)), { lid: 1 });
            const itemArt = (i, x, y) => i === 0 ? H.iceBlock(x, y, 106, 98, 11) : i === 1 ? H.iceCup(x, y, .74, 0, 0, WA) : bottle(x, y);
            const shelf = `<rect x="70" y="42" width="1060" height="218" rx="22" fill="#fffefb" stroke="#d6b98a" stroke-width="5" opacity=".95"/>` +
              ['冰块', '水', '水蒸气'].map((lb, i) => {
                const active = S.k === i && S.st === 0, hide = S.drag === 'shelf' && S.k === i;
                return H.op(active ? 1 : .35, (hide ? '' : itemArt(i, SX[i], SY - 14)) + H.txt(SX[i], 232, lb, 30, active ? '#4a3222' : '#8b7a68'));
              }).join('');
            let sqLv = 0, sqIn = '', sqOpt = {}, rdLv = 0, rdIn = '', rdOpt = {};
            const dragSq = S.drag === 'sq';
            if (S.k === 0) {
              if (S.st === 1 && !dragSq) sqIn = H.iceBlock(0, -68, 128, 118, 12);
              if (S.st === 2) rdIn = H.iceBlock(0, -68, 128, 118, 12);
            } else if (S.k === 1) {
              if (S.st === 1 && !dragSq) sqLv = .6 * S.w1;
              if (S.st === 2) rdLv = .6 * S.w2;
            } else if (S.k === 2) {
              if (S.st === 1 && !dragSq) { sqOpt = { lid: 1 }; sqIn = H.at(0, -150, H.mols('box', null, 0, 220, 250, 1, .68)); }
              if (S.st === 2) { rdOpt = { lid: 1 }; rdIn = H.at(0, -150, H.mols('box', null, 0, 260, 250, 1, .68)); }
            } else if (S.k >= 3) {
              rdOpt = { lid: 1 }; rdIn = H.at(0, -150, H.mols('box', null, 0, 260, 250, 1, .68));
            }
            const ghost = S.drag ? itemArt(S.k, S.pos[0], S.pos[1]) : '';
            return `<g transform="translate(-40,130)">${H.room()}</g>` + shelf +
              H.vessel('sq', 380, 650, 270, 300, sqLv, sqIn, sqOpt) + H.tag(380, 720, '方盒子', '#0369a1', '#f0f9ff', 32) +
              H.vessel('rd', 820, 650, 340, 300, rdLv, rdIn, rdOpt) + H.tag(820, 720, '圆盒子', '#0369a1', '#f0f9ff', 32) + ghost;
          }
        };
      } },
    find: { name: '找一找', sub: '水蒸气在哪里，白气在哪里？', vb: [0, 0, 1200, 800], tasks: ['看看水里', '看看紧挨壶嘴的地方', '看看外面白白的地方', '点炉子，关火'], hello: 'b_hello',
      cover: H => H.room(640) + H.kettle(400, 580, 1.5, .55, { fire: 1, boil: 1, fog: 1 }),
      make(A) {
        const KX = 330, KY = 640, KS = 1.7, HOME = [1040, 640];
        const sx = KX + 216 * KS, sy = KY - 206 * KS, fx = KX + 262 * KS, fy = KY - 236 * KS;
        const C = [[330, 570], [(sx + fx) / 2, (sy + fy) / 2], [fx + 90, fy - 90]];
        const TAGS = [['水', 330, 488, '#0369a1', '#f0f9ff'], ['水蒸气', 736, 354, '#6d28d9', '#f5f3ff'], ['小水滴', 980, 149, '#0369a1', '#f0f9ff']];
        const S = { step: 0, at: -1, done: [false, false, false], fire: true, fog: 1, drag: '', pos: [...HOME], off: [0, 0], p0: { x: 0, y: 0 }, mv: false };
        return { S,
          step(dt) { if (!S.fire && S.fog > 0) S.fog = Math.max(0, S.fog - dt / 3); },
          down(p) {
            if (S.step < 3 && S.at < 0 && near(p, S.pos[0], S.pos[1], 115, 115)) {
              S.off = [S.pos[0] - p.x, S.pos[1] - p.y]; S.p0 = p; S.mv = false; return S.drag = 'lens';
            }
            if (Math.abs(p.x - KX) <= 220 && p.y >= KY) {
              if (S.step < 3) return;
              if (S.step === 3) { S.fire = false; S.step = 4; sfx('ok'); A.say('b_end'); A.star(); }
              return;
            }
            if (p.x >= 90 && p.x <= 680 && p.y >= 240 && p.y < KY) return A.say('b_hot');
          },
          move(p) { if (!S.mv && Math.hypot(p.x - S.p0.x, p.y - S.p0.y) < 10) return; S.mv = true; S.pos = [clamp(p.x + S.off[0], 70, 1130), clamp(p.y + S.off[1], 70, 740)]; },
          up() {
            if (S.drag !== 'lens') return;
            S.drag = '';
            const [tx, ty] = C[S.step];
            const ok = !S.mv || Math.hypot(S.pos[0] - tx, S.pos[1] - ty) < 135;
            if (!ok) { S.pos = [...HOME]; return A.say('b_miss'); }
            S.pos = [tx, ty]; S.at = S.step; sfx('tap'); A.say(['b_s0', 'b_s1', 'b_s2'][S.step]);
          },
          act(a, v) {
            if (a !== 'pick' || S.at < 0) return;
            const i = S.at, pick = +v;
            if (pick !== i) { sfx('no'); return A.say(['b_n0', 'b_n1', 'b_n2'][i]); }
            sfx('ok'); S.done[i] = true; S.at = -1; S.pos = [...HOME]; S.step++; A.say(['b_y0', 'b_y1', 'b_y2'][i]);
          },
          cue: () => S.drag || S.at >= 0 || S.step >= 4 ? null : S.step < 3 ? [HOME[0], HOME[1] - 135, '拖进亮圈里', true, HOME[0], HOME[1]] : [KX, KY + 32, '点我关火', true, KX, 725],
          tasks: () => [S.done[0], S.done[1], S.done[2], S.step >= 4],
          panel: () => S.at < 0 ? '' : '<p>圆镜里看到的是什么？</p><div><button type="button" data-a="pick" data-v="0">水</button><button type="button" data-a="pick" data-v="1">水蒸气</button><button type="button" data-a="pick" data-v="2">小水滴</button></div>',
          ask: () => S.step >= 4 ? LABQ.find : null,
          draw(H) {
            const circles = C.map(([x, y], i) => {
              const cur1 = S.step === i, ok = S.done[i];
              const col = ok ? '#16a34a' : cur1 ? '#f59e0b' : '#94a3b8';
              return H.op(cur1 || ok ? 1 : .35, `<circle cx="${n(x)}" cy="${n(y)}" r="60" fill="${cur1 ? '#fff7ed44' : 'none'}" stroke="${col}" stroke-width="${cur1 ? 7 : 5}" stroke-dasharray="13 9"/>`);
            }).join('');
            const labels = TAGS.map(([lb, x, y, c, bg], i) => S.done[i] ? H.tag(x, y, lb, c, bg, 30) : '').join('');
            let big = '';
            if (S.at >= 0) {
              const [cx, cy] = C[S.at];
              const inside = S.at === 0 ? '<path d="M-190 36H190V190H-190Z" fill="#dff4fe"/>' + H.mols('liquid', null, 0, 260, 270, 1, .86)
                : S.at === 1 ? H.mols('gas', null, 0, 280, 280, 1, .86)
                : H.drop(-68, -28, .66, 1) + H.drop(68, -12, .66, 1) + H.drop(-6, 62, .66, 1);
              big = H.link(cx, cy, 60, 985, 250, 170) + H.lensC(985, 250, 170, inside, 'fb');
            }
            const glass = S.step < 3 ? H.lensC(S.pos[0], S.pos[1], 95, '', 'fg', { grip: 1 }) : '';
            return `<g transform="translate(-40,130)">${H.room()}</g>` +
              H.kettle(KX, KY, KS, .55, { fire: S.fire ? 1 : 0, boil: S.fire ? 1 : 0, fog: S.fog }) +
              circles + labels + glass + big;
          }
        };
      } }
  };
