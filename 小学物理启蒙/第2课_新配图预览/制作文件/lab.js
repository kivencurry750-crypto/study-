  // ================= 课后：动手实验室（2026-12-25） =================
  // 画法全用视频那一套；孩子自己拖器材、点火、读数、记录，结果按真实的冷热变化算出来
  const labFx = (t, fn) => buildSceneFX({ lines: [{ spk: 't', mood: 'smile', lab: fn }] }, 0, t, 0, 1).props;
  const pickOf = a => a[Math.floor(Math.random() * a.length)], near = (p, x, y, w, h) => Math.abs(p.x - x) <= w && Math.abs(p.y - y) <= h;
  const SAYS = @@SAYS@@, T = k => SAYS[k] || k, fm = v => String(v).replace('-', '−') + '℃';
  // 大温度计：左边红线，右边刻度尺，一小格 2℃；x=红线中心，top=尺子最上面，h=从 hi 到 lo 的长度
  const board = (H, x, top, h, lo, hi, T, bulb) => { const Y = v => top + 18 + (hi - v) / (hi - lo) * (h - 24), yb = top + h + 29, a = [];
    for (let v = lo; v <= hi; v += 2) a.push(`<path d="M${x + 24} ${n(Y(v))}h${v % 10 ? 13 : 25}" stroke="${H.INK}" stroke-width="${v % 10 ? 2.5 : 5}"/>` + (v % 10 ? '' : H.txt(x + 81, Y(v), String(v).replace('-', '−'), v < 0 ? 25 : 30, v ? H.INK : '#0369a1')));
    return `<rect x="${x - 30}" y="${top - 8}" width="142" height="${h + 26}" rx="18" fill="#fffefb" stroke="#8b5a2b" stroke-width="5"/><rect x="${x + 22}" y="${top + 4}" width="29" height="${h + 6}" rx="5" fill="#fef9c3"/><rect x="${x - 17}" y="${top}" width="34" height="${h + 34}" rx="17" fill="#fff" stroke="${H.INK}" stroke-width="4.5"/><rect x="${x - 9}" y="${n(Y(T))}" width="18" height="${n(yb - Y(T))}" rx="3" fill="#ef4444"/>` + (bulb ? `<circle cx="${x}" cy="${yb}" r="25" fill="#ef4444" stroke="${H.INK}" stroke-width="4.5"/><circle cx="${x - 8}" cy="${yb - 8}" r="6" fill="#fff" opacity=".6"/>` : '') + a.join('') + `<path d="M${x - 9} ${n(Y(T))}H${x + 53}" stroke="#dc2626" stroke-width="4" stroke-dasharray="7 5"/>`; };
  const LABS = {
    read: { name: '量一量', sub: '三杯水，各是多少度？', vb: [0, -10, 1080, 798], tasks: ['温度计放进水里', '等红线停住', '眼睛和红线顶一样高', '点杯子下面的框，选温度'], hello: 'r_hello',
      make(A) {
        const CX = [112, 316, 520], names = ['冰水', '温水', '热水'], real = [0, pickOf([24, 26, 28, 32]), pickOf([40, 42, 44, 46])];
        const X0 = 700, SX = 776, EX = 1000, px = 10.4, Y = v => 375 - (v - 20) * px, HOME = [316, 230], BOX = 734;
        const S = { T: 20, pos: [...HOME], cup: -1, eye: 120, open: false, bad: [], tip: '', ct: -1, rec: [null, null, null], drag: '', was: false, sh: 0 };
        const seen = () => 20 - (Y(S.T) + (S.eye - Y(S.T)) * (SX - X0) / (EX - X0) - 375) / px, all = () => S.rec.every(x => x != null);
        const lev = () => S.was && S.drag !== 'eye' && S.cup >= 0 && Math.abs(S.eye - Y(S.T)) < 4, need = () => S.cup >= 0 && S.rec[S.cup] == null;
        // 做到第几步：0 放温度计　1 等　2 放平眼睛　3 读数　4 三杯都好了
        const stage = () => all() ? 4 : !need() || S.drag === 'th' ? 0 : !S.was ? 1 : lev() ? 3 : 2;
        const fresh = () => { S.open = false; S.bad = []; S.tip = ''; S.ct = -1; };
        return { S,
          step(dt) { const env = S.cup < 0 || S.drag === 'th' ? 20 : real[S.cup]; S.T += (env - S.T) * (1 - Math.exp(-dt / 1.1)); const still = S.cup >= 0 && S.drag !== 'th' && Math.abs(env - S.T) < 0.25; if (still) S.T = env; if (still && !S.was && need()) A.say('r_still'); S.was = still; if (S.ct >= 0) S.ct += dt; },
          down(p) { const bx = CX.findIndex(x => near(p, x, BOX, 90, 38)); S.open = false;
            if (bx >= 0) { const g = stage(); if (S.rec[bx] != null) return; sfx('tap'); if (bx !== S.cup) return A.say('r_first'); if (g === 1) return A.say('r_wait'); if (g === 2) return A.say('r_still'); S.open = true; return; }
            if (near(p, EX, S.eye, 85, 70)) return S.drag = 'eye'; if (near(p, S.pos[0], S.pos[1] - 100, 50, 165)) { S.off = [S.pos[0] - p.x, S.pos[1] - p.y]; return S.drag = 'th'; } },
          move(p) { if (S.drag === 'eye') S.eye = clamp(p.y, 60, 690); else S.pos = [clamp(p.x + S.off[0], 40, 600), clamp(p.y + S.off[1], 215, 560)]; },
          up() { const k = S.drag; S.drag = '';
            if (k === 'th') { const i = CX.findIndex(x => Math.abs(S.pos[0] - x) < 102 && S.pos[1] > 320); S.cup = i; S.was = false; fresh(); S.pos = i < 0 ? [...HOME] : [CX[i] + 10, 486];
              if (i >= 0 && S.rec[i] == null) { const y = Y(real[i]); if (Math.abs(S.eye - y) < 130) S.eye = y > 375 ? y - 210 : y + 210; } return A.say(i < 0 ? 'r_hello' : S.rec[i] == null ? 'r_wait' : 'r_ok'); }
            if (!S.was || !need()) return; const d = S.eye - Y(S.T); if (Math.abs(d) < 24) { S.eye = Y(S.T); return A.say('r_level'); } A.say(d < 0 ? 'r_high' : 'r_low'); },
          act(k, v) { if (k === 'shut') { S.open = false; return; } if (k !== 'pick' || stage() !== 3) return; const i = S.cup, q = real[i]; v = +v;
            if (v !== q) { if (!S.bad.includes(v)) S.bad.push(v); sfx('no'); S.sh = performance.now(); S.tip = v > q ? 'r_big' : 'r_small'; if (S.bad.length >= 2) { S.ct = 0; A.say(S.tip, 'r_count'); } else A.say(S.tip); return; }
            fresh(); S.rec[i] = q; sfx('ok'); A.star(); A.say(all() ? 'r_all' : 'r_ok'); },
          pick: () => !S.open || stage() !== 3 ? null : { x: 12, w: 612, y: -4, h: `<p class="${S.tip ? 'bad' : ''}">${S.tip ? T(S.tip) : `${names[S.cup]}是几度？`}<button type="button" data-a="shut" aria-label="关上">✕</button></p><div>${Array.from({ length: 26 }, (_, i) => i * 2).map(v => `<button type="button" data-a="pick" data-v="${v}" class="${v % 10 ? '' : 'ten'}" ${S.bad.includes(v) ? 'disabled' : ''}>${v}</button>`).join('')}</div>` },
          tasks: () => { const g = stage(); return [g > 0, g > 1, g > 2, g > 3]; },
          cue: () => { const g = stage(); return S.drag || g === 1 || g > 3 || S.open ? null : g === 0 ? S.cup < 0 ? [S.pos[0] - 108, S.pos[1] - 100, '拖我', 'r', S.pos[0], S.pos[1] - 60] : [S.pos[0], S.pos[1] - 262, '拖到下一杯', true, S.pos[0], S.pos[1] - 60] : g === 3 ? [CX[S.cup], BOX - 79, '点框选温度', true, CX[S.cup], BOX] : [EX, S.eye + (S.eye > 200 ? -98 : 98), '上下拖我', S.eye > 200, EX, S.eye]; },
          panel: () => '',
          ask: () => all() ? [['q_red', ['越高', '越矮'], 0, 'q_red_y', 'q_red_h']] : null,
          draw(H) { const y = Y(S.T), ang = Math.atan2(S.eye - y, EX - X0) * 180 / Math.PI, at = x => y + (S.eye - y) * (x - X0) / (EX - X0), seg = (a, b) => `M${b} ${n(at(b))}L${a} ${n(at(a))}`, g = stage(), ok = g === 3;
            const cup = i => H.glass(CX[i], 548, 186, 250, 0.72, ['#7dd3fc', '#bae6fd', '#fdba74'][i], i ? '' : H.iceBlock(CX[0] - 46, 382, 46, 40, 7, -8) + H.iceBlock(CX[0] + 44, 384, 38, 34, 7, 10)) + (i === 2 ? H.steam(CX[2] + 48, 280) : '');
            // 连错两次：在大温度计的刻度上，从最近的大数字开始一格一格数
            const base = Math.round(S.T / 10) * 10, dir = Math.sign(S.T - base), hop = S.ct < 0 || !ok ? -1 : Math.min(Math.abs(S.T - base) / 2, Math.floor(S.ct / 1.1)), hv = base + dir * 2 * hop;
            const count = hop < 0 ? '' : `<circle cx="${SX + 54}" cy="${n(Y(base))}" r="31" fill="none" stroke="#f59e0b" stroke-width="6"/>` + Array.from({ length: hop }, (_, i) => base + dir * 2 * (i + 1)).map(v => `<path d="M${SX - 14} ${n(Y(v))}h30" stroke="#ea580c" stroke-width="7"/>`).join('') + (hop ? H.tag(SX + 128, Y(hv), hv + '℃', '#c2410c', '#fff7ed', 24) : '');
            const unit = `<path d="M${SX + 24} ${Y(-6)}h13V${Y(-8)}h-13M${SX + 37} ${Y(-7)}H${SX + 96}" fill="none" stroke="#8b5a2b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + H.tag(SX + 190, Y(-7), '1 小格 2℃', '#8b5a2b', '#fffaf0', 27);
            const slot = i => { const v = S.rec[i], on = S.cup === i && g === 3, no = on && S.tip, dx = no ? Math.sin((performance.now() - S.sh) / 28) * 9 * Math.max(0, 1 - (performance.now() - S.sh) / 450) : 0;
              return `<rect x="${n(CX[i] - 84 + dx)}" y="${BOX - 32}" width="168" height="64" rx="14" fill="${v != null ? '#dcfce7' : no ? '#fee2e2' : on ? '#fff3c4' : '#fffefb'}" stroke="${v != null ? '#16a34a' : no ? '#dc2626' : on ? '#f59e0b' : '#b79b72'}" stroke-width="${on ? 7 : 5}"/>` + H.txt(CX[i] + dx, BOX + 1, v != null ? `${v}℃ ✓` : no ? (S.tip === 'r_big' ? '偏大了' : '偏小了') : '？ ℃', 32, v != null ? '#15803d' : no ? '#b91c1c' : H.INK); };
            return H.room() + '<rect x="-400" y="-900" width="2400" height="1400" fill="#fff8e8"/>' + [0, 1, 2].map(i => (S.cup === i ? H.thermo(S.pos[0], S.pos[1], S.T, 200, { noNum: 1 }) : '') + cup(i) + H.tag(CX[i], 583, names[i], ['#0369a1', '#0f766e', '#c2410c'][i], '#fffaf0', 27) + slot(i)).join('') + (S.cup < 0 ? H.thermo(S.pos[0], S.pos[1], S.T, 200, { noNum: 1 }) : '') +
              `<rect x="640" y="10" width="428" height="732" rx="30" fill="#fffefb" stroke="#8b5a2b" stroke-width="9"/><rect x="${X0 - 36}" y="36" width="72" height="686" rx="30" fill="#fff" stroke="${H.INK}" stroke-width="5"/><path d="M${X0 - 20} ${n(y)}H${X0 + 20}V706H${X0 - 20}Z" fill="#ef4444"/><path d="M${X0 - 20} ${n(y)}H${X0 + 20}" stroke="#7f1d1d" stroke-width="5"/>
              <rect x="${SX - 16}" y="44" width="34" height="662" rx="8" fill="#fef9c3" stroke="${H.INK}" stroke-width="4"/>` + Array.from({ length: 31 }, (_, i) => i * 2 - 10).map(v => `<path d="M${SX - 14} ${n(Y(v))}h${v % 10 ? 14 : 30}" stroke="${H.INK}" stroke-width="${v % 10 ? 3 : 5.5}"/>`).join('') + [-10, 0, 10, 20, 30, 40, 50].map(v => H.txt(SX + (v < 0 ? 60 : 54), Y(v), String(v).replace('-', '−'), 34, v === 0 ? '#0369a1' : H.INK)).join('') +
              (g > 1 && g < 4 || S.drag === 'eye' ? `<path d="${seg(SX + 92, EX - 44)}${seg(X0 + 40, SX - 20)}" stroke="${ok ? '#16a34a' : '#7c3aed'}" stroke-width="5" stroke-dasharray="14 10" stroke-linecap="round"/>` : '') + unit + count + H.eye(EX, S.eye, ok ? '#16a34a' : '#7c3aed', ang) + (ok ? '' : `<path d="M${EX} ${n(S.eye - 48)}l-14 16h28zM${EX} ${n(S.eye + 48)}l-14 -16h28z" fill="#7c3aed"/>`); } };
      } },
    heat: { name: '烧一烧', sub: '冰和巧克力，谁的温度不动？', vb: [0, 0, 1100, 850], tasks: ['冰和巧克力，各放一杯', '都插上温度计', '两边都点火', '等都化完，看上面的线'], hello: 'h_hello',
      make(A) {
        const BX = [280, 820], BY = 690, home = { ice: [330, 140], choc: [770, 140], t0: [370, 226], t1: [730, 226] }, KS = ['ice', 'choc', 't0', 't1'], NM = { ice: '冰', choc: '巧克力' }, CO = { ice: '#0369a1', choc: '#92400e' };
        const S = { in: [null, null], th: { t0: -1, t1: -1 }, fire: [0, 0], pos: JSON.parse(JSON.stringify(home)), drag: '', told: {}, end: false };
        const once = (k, s) => { if (!S.told[k]) { S.told[k] = 1; A.say(s); } };
        const thIn = i => ['t0', 't1'].some(k => S.th[k] === i), used = k => S.in.some(b => b?.k === k), food = () => used('ice') && used('choc'), ready = () => food() && thIn(0) && thIn(1);
        const free = k => k[0] === 't' ? S.th[k] < 0 && food() : !used(k), show = k => S.drag === k || free(k), melt = b => b.k === 'ice' ? b.m : clamp((b.T - 26) / 16);
        return { S,
          // 没点火以前什么都不变，慢慢摆也不会先化掉
          step(dt) { if (S.end) return; S.in.forEach((b, i) => { if (!b || !S.fire[i]) return; const P = 1.55 * dt;
              if (b.k === 'ice') { if (b.T < 0) b.T = Math.min(0, b.T + P * 1.6); else if (b.m < 1) b.m = clamp(b.m + P / 24); else b.T = Math.min(18, b.T + P); } else b.T = Math.min(48, b.T + P * 0.72);
              b.sec += dt; if (b.sec - b.last > 0.25 && !(b.k === 'ice' ? b.T >= 18 : b.T >= 48)) { b.last = b.sec; b.line.push([b.sec, b.T]); }
              if (b.k === 'ice' && b.m > 0.2 && b.m < 0.9) once('flat', 'h_flat');
              if (b.k === 'choc' && b.T > 34) once('up', 'h_up');
              if (b.k === 'ice' && b.m >= 1 && b.T > 0.6) once('rise', 'h_rise'); });
            if (ready() && S.in.every(b => melt(b) >= 1 && (b.k === 'choc' || b.T > 9))) { S.end = true; S.fire = [0, 0]; A.say('h_end'); A.star(); } },
          down(p) { for (const k of KS) if (free(k) && near(p, S.pos[k][0], S.pos[k][1] - (k[0] === 't' ? 90 : 0), k[0] === 't' ? 100 : 130, 125)) { S.off = [S.pos[k][0] - p.x, S.pos[k][1] - p.y]; S.p0 = p; S.mv = false; return S.drag = k; }
            const i = BX.findIndex(x => Math.abs(p.x - x) < 235); if (i < 0 || p.y < BY - 10 || S.end) return;      // 炉子、火苗、文字、按钮，整块都能点
            if (!S.in[i]) return A.say('h_empty'); if (!ready()) return A.say(food() ? 'h_noth' : 'h_next'); if (S.fire[i]) return A.say(S.fire[1 - i] ? 'h_burn' : 'h_one');
            S.fire[i] = 1; sfx('ok'); A.say(S.fire[1 - i] ? 'h_burn' : 'h_one'); },
          move(p) { if (!S.mv && Math.hypot(p.x - S.p0.x, p.y - S.p0.y) < 10) return; S.mv = true; S.pos[S.drag] = [clamp(p.x + S.off[0], 60, 1040), clamp(p.y + S.off[1], 80, 780)]; },
          up(p) { const k = S.drag, t = k[0] === 't', has = i => t ? thIn(i) : !!S.in[i]; S.drag = ''; S.pos[k] = [...home[k]];
            const i = S.mv ? p.y > 290 ? BX.findIndex(x => Math.abs(p.x - x) < 235) : -1 : [0, 1].findIndex(j => !has(j));   // 只点一下，也会自己放进空杯子
            if (i < 0) return A.say('h_cup'); if (has(i)) return A.say('h_two'); sfx('tap');
            if (t) S.th[k] = i; else S.in[i] = { k, T: k === 'ice' ? -6 : 20, m: 0, sec: 0, last: -1, line: [] };
            A.say(ready() ? 'h_fire' : food() && !thIn(0) && !thIn(1) ? 'h_th' : 'h_next'); },
          act() {},
          cue: () => { if (S.drag || S.end) return null; const k = KS.find(free); if (k) { const [x, y] = S.pos[k]; return k[0] === 't' ? [x - 122, y - 90, '拖进杯子', 'r', x, y - 90] : [x - 196, y, '拖进杯子', 'r', x, y]; } return null; },
          tasks: () => [food(), ready(), S.end || S.fire[0] > 0 && S.fire[1] > 0, S.end],
          panel: () => '',
          ask: () => S.end ? [['q_ice', ['停在 0℃ 不动', '一直往上升'], 0, 'q_ice_y', 'q_ice_h'], ['q_choc', ['停住不动', '一直往上升'], 1, 'q_choc_y', 'q_choc_h']] : null,
          draw(H) { const t = performance.now(), mx = Math.max(27, ...S.in.map(b => b ? b.sec : 0));
            // 曲线图：就在自己那个杯子的正上方
            const chart = i => { const b = S.in[i], c = CO[b.k], L = BX[i] - 160, R = BX[i] + 215, Yy = v => 218 - (v + 10) / 60 * 150, X = s => L + s / mx * (R - L - 70), e = b.line[b.line.length - 1];
              let g = `<rect x="${BX[i] - 252}" y="12" width="504" height="256" rx="22" fill="#fffefb" stroke="${c}" stroke-width="5"/>` + H.txt(BX[i], 40, `${NM[b.k]}的温度`, 28, c) + [0, 20, 40].map(v => `<path d="M${L} ${Yy(v)}H${R}" stroke="${v ? '#e5dccb' : '#7dd3fc'}" stroke-width="${v ? 2.5 : 4}"/>` + H.txt(L - 44, Yy(v), v + '℃', 25, v ? H.INK : '#0369a1')).join('') + `<path d="M${L} 62V226H${R}" fill="none" stroke="${H.INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M${R - 12} 217l14 9l-14 9" fill="none" stroke="${H.INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` + H.txt(R - 34, 248, '时间', 22, H.INK);
              if (!e) return g + H.txt((L + R) / 2, 112, '点火以后，这里会画线', 25, '#8b7a68');
              g += `<path d="M${b.line.map(([s, v]) => n(X(s)) + ' ' + n(Yy(v))).join('L')}" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${n(X(e[0]))}" cy="${n(Yy(e[1]))}" r="${n(11 + Math.sin(t / 200) * 2)}" fill="${c}" stroke="#fff" stroke-width="4"/>`;
              if (b.k === 'ice') return g + (b.m > 0.2 ? H.txt(X(12), Yy(0) - 28, '一直停在 0℃', 27, c) : '') + (b.T > 3 ? H.txt(X(e[0]) - 30, Yy(e[1]) - 34, '化完才升', 24, c) : '') + (b.m > 0.2 ? '' : H.txt(X(e[0]) + 46, Yy(e[1]) - 24, Math.round(b.T) + '℃', 26, c));
              return g + (b.T > 27 ? H.txt(X(16), Yy(9), '一直往上升', 27, c) : '') + H.txt(X(e[0]) + 46, Yy(e[1]) - 6, Math.round(b.T) + '℃', 26, c); };
            const cup = (x, i) => { const b = S.in[i], y = BY, m = b ? melt(b) : 0, f = S.fire[i];
              const body = !b ? '' : b.k === 'ice' ? (m < 0.98 ? H.at(x - 118, y - 14 - 62 * (1 - 0.7 * m) - 34 * m, H.iceBlock(0, 0, 104, 94, 9, -6), 1 - 0.7 * m) + H.at(x - 22, y - 14 - 56 * (1 - 0.7 * m) - 34 * m, H.iceBlock(0, 0, 88, 80, 9, 8), 1 - 0.7 * m) : '') : H.choc(x - 74 + 4 * m, y - 58 + 6 * m, 1.25 - 0.4 * m, m);
              return `<path d="M${x - 140} ${y + 6}H${x + 140}M${x - 118} ${y + 6}L${x - 134} ${y + 92}M${x + 118} ${y + 6}L${x + 134} ${y + 92}" stroke="${H.INK}" stroke-width="9" stroke-linecap="round"/><rect x="${x - 78}" y="${y + 76}" width="156" height="20" rx="9" fill="#94a3b8" stroke="${H.INK}" stroke-width="5"/>` + (f ? [-48, 0, 48].map((d, j) => H.heat(x + d, y + 50 - (j === 1 ? 6 : 0), j === 1 ? 1.9 : 1.5, false)).join('') : '') +
                H.glass(x, y, 380, 220, b?.k === 'ice' ? 0.04 + 0.4 * m : 0, b?.k === 'ice' ? '#7dd3fc' : 'rgba(0,0,0,0)', body) + (f ? H.heatRun([[x - 130, y - 6, x - 120, y - 90], [x - 40, y - 6, x - 40, y - 90]], 1500, 0.6) : '') +
                (thIn(i) ? board(H, x + 66, 286, 340, -10, 50, b.T, 1) + H.tag(x - 92, 372, `${Math.round(b.T)}℃`.replace('-', '−'), CO[b.k], '#fffaf0', 50) : '') +
                (!ready() || S.end ? '' : f ? H.tag(x, y + 128, '正在加热', '#c2410c', '#fff7ed', 30) : `<g transform="translate(${x},${y + 126}) scale(${n(1 + Math.sin(t / 220) * 0.04)})"><rect x="-120" y="-30" width="240" height="60" rx="30" fill="#c2410c" stroke="#fff" stroke-width="5"/><text y="1" text-anchor="middle" dominant-baseline="central" font-size="34" font-weight="800" fill="#fff">点我开火</text></g>`); };
            const item = k => { const [x, y] = S.pos[k]; return k === 'ice' ? H.at(x - 42, y, H.iceBlock(0, 0, 90, 82, 9, -6), 1) + H.at(x + 48, y + 6, H.iceBlock(0, 0, 78, 70, 9, 8), 1) : k === 'choc' ? H.choc(x, y, 1.25, 0) : S.drag === k ? board(H, x, y - 369, 340, -10, 50, 20, 1) : H.at(x, y, board(H, 0, -369, 340, -10, 50, 20, 1), 0.52); };
            const tray = ready() ? '' : `<rect x="60" y="12" width="980" height="256" rx="26" fill="#fffefb" stroke="#d6b98a" stroke-width="5" stroke-dasharray="14 10"/>` + (food() ? '' : ['ice', 'choc'].filter(k => free(k) && S.drag !== k).map(k => H.txt(home[k][0], 238, NM[k], 32, CO[k])).join(''));
            return `<g transform="translate(-60,172)">${H.room()}</g>` + (ready() ? [0, 1].map(chart).join('') : tray) + BX.map(cup).join('') + KS.filter(show).map(item).join(''); } };
      } },
    cold: { name: '冻一冻', sub: '水和冰淇淋水，冻硬要多久？', vb: [15, -205, 1260, 935], tasks: ['点一点杯子，歪一歪', '都放进冰柜，关上门', '看温度停在几度', '拿出来，再歪一歪'], hello: 'c_hello',
      make(A) {
        const DESK = [[455, 428], [668, 428]], SLOT = [[888, 430], [1084, 430]], K = 1.25, PK = ['#f472b6', '#fce7f3', '#f9a8d4'], WT = ['#7dd3fc', '#e0f2fe', '#7dd3fc'];
        const S = { open: true, hour: 0, c: DESK.map((p, i) => ({ p: [...p], in: false, T: 20, f: 0, ang: 0, tilt: 0, n: i ? '冰淇淋水' : '水', soft: 0, hard: 0 })), drag: '', told: {} };
        const once = (k, s, f) => { if (!S.told[k]) { S.told[k] = 1; A.say(s, f); } };
        const done = () => S.c.every(c => c.hard);
        return { S,
          step(dt) { const run = !S.open && S.c.some(c => c.in); if (run && S.c.some(c => c.in && c.T > -17)) S.hour += dt / 5;
            S.c.forEach((c, i) => { const env = c.in ? S.open ? 9 : -18 : 20, q = (env - c.T) * dt * (c.in && !S.open ? 0.24 : 0.05), v = i ? 0.85 : 1;
              if (c.T > 0 || c.T === 0 && c.f <= 0 && q > 0) c.T = c.f > 0 ? 0 : Math.max(0, c.T + q); else if (c.T === 0) { c.f = clamp(c.f - q * v / 40); if (c.f >= 1 && q < 0) c.T = -0.01; } else c.T = Math.min(0, c.T + q * 0.8);
              if (c.f >= 1) c.iced = true; if (c.iced) { c.f = 1; if (q > 0) c.T = Math.min(-2, c.T - q * 0.75); }   // 冻硬以后拿出来化得很慢，孩子慢慢做也不会白冻
              if (c.tilt > 0) { c.tilt = Math.max(0, c.tilt - dt); c.ang = 26 * Math.max(-1, Math.min(1, 1.7 * Math.sin((3.6 - c.tilt) * Math.PI * 2 / 1.8))) * Math.min(1, c.tilt * 3); } else c.ang = 0; });
            const w = S.c[0]; if (w.in && !S.open && w.f > 0.15 && w.f < 0.8) once('flat', 'c_flat'); if (S.c.every(c => c.f >= 1 && c.in)) once('ok', 'c_ok');
            if (S.open && S.c.some(c => c.in && c.f < 1)) { S.wait = (S.wait || 0) + dt; if (S.wait > 6) once('door', 'c_door'); } },
          down(p) { for (const i of [1, 0]) { const c = S.c[i]; if (near(p, c.p[0], c.p[1] + 10, 97, 145)) { if (c.in && !S.open) return S.drag = 'door'; S.off = [c.p[0] - p.x, c.p[1] - p.y]; S.p0 = p; S.mv = false; return S.drag = 'c' + i; } } if (p.x > 765) return S.drag = 'door'; },
          move(p) { if (S.drag === 'door') return; const c = S.c[+S.drag[1]]; if (!S.mv && Math.hypot(p.x - S.p0.x, p.y - S.p0.y) < 10) return; S.mv = true; c.tilt = 0; c.p = [clamp(p.x + S.off[0], 90, 1190), clamp(p.y + S.off[1], 180, 500)]; },
          up() { const k = S.drag; S.drag = ''; if (k === 'door') { S.open = !S.open; S.wait = 0; sfx('tap'); const inn = S.c.filter(c => c.in), fz = inn.length && inn.every(c => c.f >= 1); return A.say(!inn.length ? 'c_put' : S.open ? fz ? 'c_take' : 'c_early' : inn.length < 2 && !S.c.some(c => c.f >= 1) ? 'c_put' : 'c_close'); }
            const i = +k[1], c = S.c[i];
            if (!S.mv) { if (c.in) return A.say('c_tap'); c.tilt = 3.6; if (c.f < 0.05) { c.soft = 1; return A.say('c_soft'); } if (c.f > 0.95) { c.hard = 1; if (done()) A.star(); return A.say(done() ? 'c_end' : 'c_hard'); } return A.say('c_early'); }
            const to = c.p[0] > 770; if (to && !S.open) { const o = c.in ? SLOT : DESK; c.p = [...o[i]]; return A.say('c_open'); }
            const was = c.in; c.in = to; c.p = [...(to ? SLOT : DESK)[i]]; if (to !== was) sfx('tap'); if (to && !was) A.say(S.c.every(x => x.in) ? 'c_only' : 'c_in1', ...(S.c.every(x => x.in) ? ['c_sugar', 'c_in2'] : [])); else if (was && !to) A.say(c.f >= 1 ? 'c_out' : 'c_early'); },
          act() {},
          cue: () => { if (S.drag || done()) return null; const c = S.c, top = (i, w) => [c[i].p[0], c[i].p[1] + 203, w, false, ...c[i].p], door = S.open ? [1229, 130, '点门', true, 1229, 300] : [986, 170, '点门', true, 986, 250], fz = c.every(x => x.f >= 1);
            if (fz) { if (c.some(x => x.in)) { if (!S.open) return door; return top(c[0].in ? 0 : 1, '拖出来'); } return c.some(x => x.tilt > 0) ? null : top(c[0].hard ? 1 : 0, '点我'); }
            if (!c.some(x => x.soft)) return top(0, '点我'); if (c.some(x => x.tilt > 0)) return null; const o = c.findIndex(x => !x.in); if (o >= 0) return S.open ? top(o, '拖进冰柜') : door; return S.open ? door : null; },
          tasks: () => { const d = done(), fz = S.c.every(c => c.f >= 1); return [d || S.c.some(c => c.soft), d || fz || !S.open && S.c.every(c => c.in), d || fz, d]; },
          panel: () => !S.open && S.c.every(c => c.in) && S.c.some(c => c.f < 1) ? '<p class="lb-nt"><b>为什么只量水？</b>冰淇淋水里有糖和奶，结冰的温度和水不一样。</p>' : '',
          ask: () => done() ? [['q_zero', ['0℃', '零下 18℃'], 0, 'q_zero_y', 'q_zero_h'], ['q_out', ['往外跑，叫放热', '往里钻，叫吸热'], 0, 'q_out_y', 'q_out_h']] : null,
          draw(H) { const cup = i => { const c = S.c[i], [x, y] = c.p; return H.iceCup(n(x), n(y), K, c.f, c.ang, i ? PK : WT); };
            const lab = i => { const c = S.c[i]; return H.tag(c.p[0], c.p[1] + 130, c.n, i ? '#be185d' : '#0369a1', '#fffaf0', 28); }, hot = c => c.in && !S.open && c.T > -12;
            const inn = S.c.map((c, i) => i).filter(i => S.c[i].in && S.drag !== 'c' + i), out = [0, 1].filter(i => !inn.includes(i));
            const w = S.c[0], [wx, wy] = w.p, wire = `<path d="M252 -150H338Q374 -150 374 -112V140C374 230 ${n(wx)} 190 ${n(wx)} ${n(wy - 60)}V${n(wy + 40)}" fill="none" stroke="#64748b" stroke-width="7" stroke-linecap="round"/><path d="M${n(wx)} ${n(wy + 6)}v36" stroke="#334155" stroke-width="13" stroke-linecap="round"/>`;
            // 虚线从红线顶连到刻度，数字那里断开不挡字，度数写在框外面，跟着红线走
            const Y = v => 245 - v * 15, y = n(Y(w.T)), big = `<rect x="32" y="-190" width="214" height="906" rx="28" fill="#fffefb" stroke="#8b5a2b" stroke-width="9"/>` + H.tag(139, -144, '测水温', '#0369a1', '#f0f9ff', 36) +
              `<rect x="50" y="-102" width="52" height="720" rx="26" fill="#fff" stroke="${H.INK}" stroke-width="5"/><circle cx="76" cy="646" r="34" fill="#ef4444" stroke="${H.INK}" stroke-width="5"/><path d="M61 ${y}H91V646H61Z" fill="#ef4444"/><path d="M61 ${y}H91" stroke="#7f1d1d" stroke-width="5"/><circle cx="65" cy="635" r="8" fill="#fff" opacity=".6"/>
              <rect x="116" y="-88" width="34" height="666" rx="8" fill="#fef9c3" stroke="${H.INK}" stroke-width="4"/>` + Array.from({ length: 21 }, (_, k) => k * 2 - 20).map(v => `<path d="M118 ${Y(v)}h${v % 10 ? 14 : 30}" stroke="${H.INK}" stroke-width="${v % 10 ? 3.5 : 6}"/>`).join('') + [-20, -10, 0, 10, 20].map(v => H.txt(197, Y(v), String(v).replace('-', '−'), 38, v === 0 ? '#0369a1' : H.INK)).join('') +
              H.txt(180, 632, '1 小格', 25, '#8b5a2b') + H.txt(180, 664, '2℃', 27, '#8b5a2b') + '<circle cx="248" cy="-150" r="10" fill="#64748b"/>' +
              `<path d="M61 ${y}H152" stroke="#dc2626" stroke-width="5" stroke-dasharray="9 6"/><path d="M246 ${y}l16 -11v22z" fill="#b91c1c"/>` + H.tag(w.T < -9.5 ? 316 : 304, +y, `${Math.round(w.T) + 0}℃`.replace('-', '−'), '#b91c1c', '#fff7ed', w.T < -9.5 ? 21 : 26);
            const side = big + H.txt(550, -164, '水的温度', 34, '#0369a1') + H.tag(550, -100, `${Math.round(w.T) + 0}℃`.replace('-', '−'), '#0369a1', '#fffaf0', 56) + H.at(550, 34, H.clock(0, 0, S.hour % 1, ''), 1.4) + H.txt(550, 118, `冰柜里过了 ${Math.floor(S.hour)} 小时`, 30, H.INK) + H.txt(550, 156, '这里 5 秒，算 1 小时', 23, '#6f5f50');
            const frz = S.c.every(c => c.f >= 1), hint = !done() && S.c.every(c => c.in) && S.open !== frz ? S.open ? '点门，关上' : '点门，打开' : '', sign = hint && H.tag(986, 676, hint, '#0369a1', '#fffaf0', 30);
            return H.room() + '<rect x="-400" y="-900" width="2400" height="1400" fill="#fff8e8"/>' + side + `<rect x="772" y="-130" width="430" height="760" rx="26" fill="#8ec5e2" stroke="${H.INK}" stroke-width="6"/><rect x="787" y="-72" width="400" height="676" rx="14" fill="#eef9ff" stroke="#7fb9d8" stroke-width="5"/><path d="M789 532H1185" stroke="#a9d3e8" stroke-width="10"/>` + H.tag(986, -134, '冰柜 −18℃', '#0369a1', '#f0f9ff', 36) + [0, 1, 2, 3].map(k => H.snowCrystal(832 + k * 103, 0 + k % 2 * 60, 0.5, 0)).join('') +
              (w.in && S.drag !== 'c0' ? wire : '') + inn.map(i => cup(i) + lab(i)).join('') + S.c.filter(hot).map(c => H.heatRun([[c.p[0] - 40, c.p[1] - 40, c.p[0] - 80, c.p[1] - 330], [c.p[0] + 40, c.p[1] - 40, c.p[0] + 74, c.p[1] - 340]], 1900, 1)).join('') +
              (S.open ? `<path d="M1202 -124L1268 -160V664L1202 624Z" fill="#a9d8ee" stroke="${H.INK}" stroke-width="6" stroke-linejoin="round"/><path d="M1254 200V320" stroke="${H.INK}" stroke-width="9" stroke-linecap="round"/>` + sign
                : `<rect x="778" y="-76" width="418" height="700" rx="18" fill="#7dd3fc" opacity=".16"/><rect x="778" y="-76" width="418" height="700" rx="18" fill="none" stroke="#5aa6cc" stroke-width="18"/><path d="M826 -20L876 -60M826 40L936 -60" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".7"/><path d="M796 220V340" stroke="${H.INK}" stroke-width="11" stroke-linecap="round"/>` + sign) +
              (w.in && S.drag !== 'c0' ? '' : wire) + out.map(i => cup(i) + lab(i)).join(''); } };
      } }
  };
  const n = v => Number(v).toFixed(1);
  const labDone = () => D['s_' + cur.sk]?.ex || [];
  // 三个实验的入口
  // 返回一层一层退：做题、看卡、做实验算“里面一层”，返回先回到开始页，再返回才出去。浏览器后退键走同一条路
  let inn = null, atHash = location.hash; const reopen = {};
  const enter = (kind, k, back) => { try { history[inn ? 'replaceState' : 'pushState']({ kx: kind, k }, ''); } catch (e) {} inn = { back, hash: location.hash }; fsFit(); };
  const leaveTo = h => { inn = null; try { history.replaceState(null, '', '#' + h); } catch (e) { location.hash = h; return; } dispatchEvent(new HashChangeEvent('hashchange')); };
  if (history.state?.kx) try { history.replaceState(null, ''); } catch (e) {}
  addEventListener('popstate', e => { if (location.hash !== atHash) { inn = null; return; } if (inn) { const l = inn; inn = null; l.back(); fsFit(); return; } const f = e.state?.kx && reopen[e.state.kx]; if (f) { inn = { hash: location.hash }; f(e.state.k); } });
  addEventListener('hashchange', () => { atHash = location.hash; if (inn && inn.hash !== atHash) inn = null; });
  document.addEventListener('click', e => { const g = inn && e.target.closest?.('[data-go]'); if (!g) return; e.preventDefault(); e.stopPropagation(); if (g.classList.contains('bk') || '#' + g.dataset.go === location.hash) history.back(); else leaveTo(g.dataset.go); }, true);
  const labPage = box => {
    const T = { read: H => H.room() + H.glass(420, 570, 240, 250, 0.72, '#7dd3fc') + H.thermo(460, 510, 26, 300, { noNum: 1 }) + H.eye(860, 330, '#16a34a') + `<path d="M800 330H500" stroke="#16a34a" stroke-width="9" stroke-dasharray="20 14"/>`,
      heat: H => H.room() + H.beaker(360, 610, 0.35) + H.burner(880, 610) + H.glass(880, 540, 250, 220, 0, 'rgba(0,0,0,0)', H.choc(880, 490, 1.2, 0.45)),
      cold: H => H.freezer() + H.iceCup(440, 380, 1.5, 0, 0, ['#7dd3fc', '#e0f2fe', '#7dd3fc']) + H.iceCup(840, 380, 1.5, 1) };
    const paint = () => { const ok = labDone(); box.innerHTML = `<h2>动手实验室</h2><p class="mute">三个实验，自己拿器材、自己做。做错了也没关系，看看会发生什么。</p><div class="lb-ls">${Object.entries(LABS).map(([k, x], i) => `<button type="button" class="lb-it" data-lab="${k}"><svg viewBox="140 60 1000 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${labFx(0, T[k])}</svg><span><b>实验${'一二三'[i]}　${x.name}</b>${x.sub}</span>${ok.includes(k) ? '<i>做完了 ✓</i>' : ''}</button>`).join('')}</div>`; };
    paint(); box.onclick = e => { const b = e.target.closest('[data-lab]'); if (b) openLab(b.dataset.lab, paint); }; reopen.lab = k => LABS[k] && openLab(k, paint);
  };
  const openLab = (key, after) => {
    const L = LABS[key], keys = Object.keys(LABS), el = document.createElement('div'); el.className = 'lb'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', L.name);
    el.innerHTML = `<header><button type="button" class="lb-x" data-a="close" aria-label="退出实验">${I.back}</button><b>实验${'一二三'[keys.indexOf(key)]}　${L.name}</b><button type="button" class="qz-sw" data-a="snd" role="switch" aria-checked="${rdOn()}">声音<em></em></button><button type="button" class="lb-re" data-a="again">重新做</button><button type="button" class="lb-re lb-fs" data-a="full"></button></header><div class="lb-st"><svg viewBox="0 0 1280 720" role="img" aria-label="${L.sub}"><g></g></svg><div class="lb-pk" hidden></div></div><aside><div class="lb-say"><div class="lb-ty">${heroHTML('lb' + Date.now())}</div><p aria-live="polite"></p><button type="button" class="qz-sp" data-a="hear" aria-label="再听一遍">${I.spk}</button></div><ol class="lb-tk"></ol><div class="lb-pn"></div><div class="lb-ak"></div></aside>`;
    document.body.append(el); const q = s => el.querySelector(s), svg = q('.lb-st svg'), G = q('.lb-st g'); let X, Q, last = performance.now(), hash = location.hash;
    const fb = q('.lb-fs'), canFs = document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen, fsL = () => { fb.textContent = isFull() ? '退出全屏' : '全屏'; }; fb.hidden = !canFs; fsL(); const FE = ['fullscreenchange', 'webkitfullscreenchange']; FE.forEach(k => document.addEventListener(k, fsL));
    const put = (e, h) => { if (e._h !== h) { e._h = h; e.innerHTML = h; } };
    let P = Promise.resolve(), sn = 0, now = '', asked = null; const talk = (...k) => { sn++; now = k; P = rdOn() ? speak(...k.map(T)) : (quiet(), Promise.resolve()); return P; }, later = k => { const m = sn; P.then(() => { if (m === sn && el.isConnected && rdOn()) { now = [k]; P = speak(T(k)); } }); };
    const fit = () => { const b = q('.lb-st').getBoundingClientRect(); let [x, y, w, h] = L.vb; if (!b.height) return; const a = b.width / b.height; if (a > w / h) { x -= (h * a - w) / 2; w = h * a; } else { y -= (w / a - h) / 2; h = w / a; } svg.setAttribute('viewBox', [x, y, w, h].map(n).join(' ')); };
    const ro = new ResizeObserver(fit); ro.observe(q('.lb-st'));
    const A = {
      say(k, ...mo) { const more = mo.filter(Boolean), s = [k, ...more].map(T).join(''), p = q('.lb-say p'); talk(k, ...more); p.textContent = s; p.classList.remove('pop'); void p.offsetWidth; p.classList.add('pop'); }, star() { sfx('star'); } };
    const start = () => { asked = null; X = L.make(A); Q = { i: 0, bad: -1, end: false }; A.say(L.hello); }; start();
    const close = () => { quiet(); ro.disconnect(); el.remove(); removeEventListener('keydown', esc1); FE.forEach(k => document.removeEventListener(k, fsL)); after?.(); };
    const esc1 = e => { if (e.key === 'Escape' && !isFull()) history.back(); }; addEventListener('keydown', esc1); enter('lab', key, close);
    const pt = e => { const m = svg.getScreenCTM().inverse(); return { x: e.clientX * m.a + m.e, y: e.clientY * m.d + m.f }; };
    let sx = 0, sy = 0, gx = 0, gy = 0; const at = e => { const p = pt(e); return { x: p.x + sx, y: p.y + sy }; };
    // 橙色箭头标签本身也能点、能拖：点它就等于点它指的东西
    svg.onpointerdown = e => { e.preventDefault(); if (X.S.drag) return; const c = X.cue(), p = pt(e); sx = sy = 0; gx = e.clientX; gy = e.clientY; if (c && c[4] != null && near(p, c[0], c[1], 40 + c[2].length * 15, 36)) { sx = c[4] - p.x; sy = c[5] - p.y; } X.down(at(e)); ui(); if (X.S.drag) { try { svg.setPointerCapture(e.pointerId); } catch (x) {} } };
    svg.onpointermove = e => { if ((sx || sy) && Math.hypot(e.clientX - gx, e.clientY - gy) > 8) sx = sy = 0; const p = at(e); if (X.S.drag) X.move(p); };
    svg.onpointerup = svg.onpointercancel = e => { if (X.S.drag) { X.up(at(e)); ui(); } };
    el.onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a;
      if (a === 'close') return history.back(); if (a === 'full') return toggleFull(); if (a === 'hear') return hear(T(now[now.length - 1])); if (a === 'snd') { const on = !rdOn(); try { localStorage.setItem('yuxi-kxread', on ? '1' : '0'); } catch (x) {} b.setAttribute('aria-checked', on); return on ? talk(...now) : quiet(); } if (a === 'again') return start(); if (a === 'next') { close(); const k = keys[keys.indexOf(key) + 1]; return k ? openLab(k, after) : leaveTo(`${cur.u.id}-${cur.l.id}-quiz`); }
      if (a === 'ans') { const K = X.ask()[Q.i], j = +b.dataset.v; if (Q.ok) return; if (j !== K[2]) { Q.bad = j; sfx('no'); return A.say(K[4]); } Q.ok = true; Q.bad = -1; sfx('star'); A.say('答对啦！', K[3]);
        Promise.all([P, new Promise(z => setTimeout(z, 2600))]).then(() => { if (!el.isConnected) return; Q.ok = false; Q.i++; if (Q.i >= X.ask().length) { Q.end = true; const ex = [...new Set([...labDone(), key])]; saveStep({ ex }); if (ex.length === keys.length) markDone({ ex }); } }); return; }
      X.act(a, b.dataset.v); ui(); };
    function ui() {
      const tk = X.tasks(), cur1 = tk.indexOf(false); put(q('.lb-tk'), L.tasks.map((s, i) => `<li class="${tk[i] ? 'ok' : i === cur1 ? 'on' : ''}">${s}</li>`).join('')); put(q('.lb-pn'), X.panel());
      const pk = X.pick?.(), pe = q('.lb-pk'); pe.hidden = !pk; if (pk) { put(pe, pk.h); const m = svg.getScreenCTM(), b = q('.lb-st').getBoundingClientRect(); pe.style.cssText = `left:${n(pk.x * m.a + m.e - b.left)}px;width:${n(pk.w * m.a)}px;top:${n(Math.max(4, pk.y * m.d + m.f - b.top))}px`; }
      const K = X.ask(); if (K && !Q.end && asked !== Q.i) { asked = Q.i; later(K[Q.i][0]); } put(q('.lb-ak'), Q.end ? `<p><b>这个实验做完了！</b></p><button type="button" class="lb-go" data-a="next">${keys.indexOf(key) < keys.length - 1 ? '做下一个实验' : '去做生活小测'}</button>` : K ? `<p>${T(K[Q.i][0])}</p><div>${K[Q.i][1].map((o, j) => `<button type="button" data-a="ans" data-v="${j}" class="${Q.ok && j === K[Q.i][2] ? 'right' : Q.bad === j ? 'gone' : ''}" ${Q.bad === j ? 'disabled' : ''}>${o}</button>`).join('')}</div>` : ''); el.classList.toggle('ask', !!K);
    }
    (function loop() { if (!el.isConnected) return; if (location.hash !== hash) return close(); const t = performance.now(), dt = Math.min(1.5, (t - last) / 1000); last = t; for (let r = dt; r > 0; r -= 0.05) X.step(Math.min(r, 0.05)); G.innerHTML = labFx(t, H => { const c = X.cue(), b = c && Math.sin(t / 190) * 7, side = c && c[3] === 'r', hw = c && c[2].length * 13 + 16; return '<rect x="-1500" y="-1500" width="4500" height="2010" fill="#fff8e8"/><rect x="-1500" y="505" width="4500" height="2500" fill="#e9c08b"/>' + X.draw(H) + (c ? `<g transform="translate(${n(c[0] + (side ? b : 0))},${n(c[1] + (side ? 0 : b))})" pointer-events="none"><path d="${side ? `M${hw} -15v30l19 -15z` : `M-16 ${c[3] === false ? -20 : 20}h32l-16 ${c[3] === false ? -20 : 20}z`}" fill="#c2410c"/>${H.tag(0, 0, c[2], '#fff', '#c2410c', 26)}</g>` : ''); });
      ui();
      requestAnimationFrame(loop); })();
    window.PH2.X = () => X;
  };
  // 全屏时整块内容跟着屏幕放大，不是只多出空白
  const fsFit = () => { const m = location.hash.match(/^#kx1-l2-(lab|quiz|sum)/), on = !!m && !!inn && isFull() && innerWidth >= 1000, [w, h] = { lab: [980, 470], quiz: [980, 590], sum: [740, 690] }[m?.[1]] || [980, 590], d = document.body, k = (a, b, c) => Math.max(1, Math.min(c, a, b)).toFixed(3);
    d.classList.toggle('kxfs', on); const st0 = !!m && !inn && isFull() && innerWidth >= 1000; d.classList.toggle('kxst', st0); if (st0) d.style.setProperty('--sz', k(innerWidth / 1245, (innerHeight - 90) / 560, 1.6)); d.style.setProperty('--kw', w + 'px'); d.style.setProperty('--kz', on ? k((innerWidth - 48) / w, (innerHeight - 100) / h, m[1] === 'lab' ? 2.2 : Math.max(1.18, innerWidth / 1246)) : 1); d.style.setProperty('--lz', on ? k(innerWidth / 1200, innerHeight / 718, 1.7) : 1); };
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(k => document.addEventListener(k, fsFit)); addEventListener('resize', fsFit); addEventListener('hashchange', fsFit); setTimeout(fsFit);
  const labCss = document.createElement('style'); labCss.textContent = `
.lb-ls{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:14px}.lb-it{position:relative;padding:0;border:2px solid var(--line);border-radius:18px;overflow:hidden;background:var(--card);text-align:left;display:flex;flex-direction:column}.lb-it svg{width:100%;aspect-ratio:5/3;display:block}.lb-it span{padding:10px 14px 14px;font-size:16px}.lb-it b{display:block;font-size:20px}.lb-it i{position:absolute;top:10px;right:10px;background:#16a34a;color:#fff;font-style:normal;font-size:14px;font-weight:700;border-radius:99px;padding:3px 10px}
.lb{position:fixed;inset:0;z-index:400;background:#fbf1dc;color:#4a3222;display:grid;grid-template:auto minmax(0,1fr)/minmax(0,1fr) clamp(330px,27vw,400px);gap:10px;padding:10px;overflow:auto}.lb *{box-sizing:border-box}
.lb header{grid-column:1/-1;display:flex;align-items:center;gap:12px;font-size:20px}.lb header b{flex:1}.lb-x,.lb-re{border:0;background:#fff;border-radius:99px;min-height:44px;min-width:44px;padding:0 16px;font-weight:700;font-size:16px;color:inherit;display:grid;place-items:center}.lb-x{padding:0}.lb-fs[hidden]{display:none}.lb-x svg{width:22px;height:22px}
.lb-st{position:relative;min-height:0;border-radius:20px;overflow:hidden}.lb-st svg{width:100%;height:100%;display:block;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;font-family:-apple-system,system-ui,"PingFang SC","Microsoft YaHei",sans-serif}.lb-st svg:active{cursor:grabbing}
.lb aside{background:#fffefb;border:3px solid #e2cfa9;border-radius:20px;padding:12px;display:flex;flex-direction:column;gap:10px;overflow:auto;font-size:18px;line-height:1.45}
.lb-say{display:flex;gap:8px;align-items:center;min-height:92px}.lb-ty{position:relative;flex:none;width:70px;height:78px}.lb-ty .hero2{position:relative;width:70px}.lb-say p{margin:0;flex:1;background:#eaf6f3;border-radius:14px;padding:8px 10px;font-weight:600}.lb-say p.pop{animation:lbp .25s}@keyframes lbp{from{transform:scale(.94)}}
.lb-tk{list-style:none;margin:0;padding:0;display:grid;gap:4px;counter-reset:a}.lb-tk li{counter-increment:a;padding-left:32px;position:relative;color:#6f5f50}.lb-tk li::before{content:counter(a);position:absolute;left:0;top:0;width:23px;height:23px;border-radius:50%;background:#efe5d0;display:grid;place-items:center;font-size:14px;font-weight:700}.lb-tk .on{color:#4a3222;font-weight:700}.lb-tk .on::before{background:#f59e0b;color:#fff}.lb-tk .ok::before{content:'✓';background:#16a34a;color:#fff}.lb.ask .lb-tk{display:none}
.lb-pk{position:absolute;z-index:5;background:#fffefb;border:4px solid #f59e0b;border-radius:18px;padding:8px;box-shadow:0 8px 24px #5a3d2844}.lb-pk[hidden]{display:none}.lb-pk p{margin:0 0 6px;font-size:19px;font-weight:700;display:flex;align-items:center;justify-content:space-between;padding-left:6px}.lb-pk p.bad{color:#b91c1c}.lb-pk p button{border:0;background:#efe5d0;border-radius:50%;width:40px;height:40px;font-size:18px;color:inherit}.lb-pk div{display:grid;grid-template-columns:repeat(10,1fr);gap:4px}.lb-pk div button{min-height:48px;border:2px solid #e2cfa9;border-radius:10px;background:#fff;font-size:19px;font-weight:600;color:inherit;padding:0}.lb-pk .ten{background:#fef3c7;border-color:#f59e0b;font-weight:800}.lb button:disabled{opacity:.35}
.lb-say .qz-sp{width:40px;height:40px}.lb header .qz-sw{color:inherit}
.lb-nt{margin:0;padding:10px 12px;border-radius:14px;background:#fff7e6;border-left:6px solid #f59e0b}.lb-nt b{display:block}
.lb-go{width:100%;min-height:48px;border:0;border-radius:14px;background:#2f8576;color:#fff;font-weight:700;font-size:18px}
.lb-ak p{margin:0 0 8px;font-weight:700;font-size:18px}.lb-ak div{display:grid;gap:8px}.lb-ak div button{min-height:48px;border:2.5px solid #e2cfa9;border-radius:14px;background:#fff;font-size:17px;font-weight:600}.lb-ak .right{background:#dcfce7;border-color:#16a34a}.lb-ak .gone{background:#ececec;color:#8f8f8f}
body.kxst main{max-width:none!important}body.kxst .act.rl{width:1208px;max-width:none!important;margin:0 auto!important;zoom:var(--sz)}body.kxfs .al{display:none!important}body.kxfs main{max-width:none!important;margin:0!important}body.kxfs .act.rl{display:block!important;max-width:none!important}body.kxfs .act.rl>:not(.al){width:var(--kw)!important;max-width:none!important;margin:0 auto!important;zoom:var(--kz)}
body.kxfs .lb{grid-template-columns:minmax(0,1fr) calc(340px*var(--lz))}body.kxfs .lb aside{font-size:23px;line-height:1.4}body.kxfs .lb-say{flex-wrap:wrap;justify-content:space-between}body.kxfs .lb-say p{order:3;flex:1 0 100%;padding:10px 14px}body.kxfs .lb-say .qz-sp{width:50px;height:50px}body.kxfs .lb-tk li{padding-left:36px}body.kxfs .lb-tk li::before{width:28px;height:28px;top:2px;font-size:17px}body.kxfs .lb-ak p{font-size:23px}body.kxfs .lb-ak div button,body.kxfs .lb-go{font-size:23px;min-height:56px}body.kxfs .lb header>*,body.kxfs .lb aside>*{zoom:var(--lz)}body.kxfs .lb-pk p{font-size:calc(19px*var(--lz))}body.kxfs .lb-pk div button{min-height:calc(48px*var(--lz));font-size:calc(19px*var(--lz))}
@media(max-width:560px){.lb header{gap:6px;font-size:17px}.lb header b{white-space:nowrap;overflow:hidden}.lb header .lb-fs{display:none}.lb-re{padding:0 12px}}
@media(max-width:860px){.lb{grid-template:auto auto auto/minmax(0,1fr)}.lb-st{aspect-ratio:1.33}.lb-pk{position:fixed;left:8px!important;right:8px;top:auto!important;bottom:8px;width:auto!important}.lb-pk div{grid-template-columns:repeat(6,1fr)}}`; document.head.append(labCss);
  Object.assign(window.PH2, { labPage, openLab });
