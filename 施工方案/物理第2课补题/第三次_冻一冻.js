    cold: { name: '冻一冻', sub: '一杯水变成冰，再变回水，温度怎么变？', vb: [15, -205, 1260, 935], tasks: ['按住杯子，左右晃一晃', '放进冰柜', '关上门', '等它冻成冰，降到零下 18℃', '拿出来', '再晃一晃', '看它化成水'], hello: 'c01',
      make(A) {
        const DESK = [560, 428], SLOT = [986, 430], K = 1.25, WT = ['#7dd3fc', '#e0f2fe', '#7dd3fc'];
        const S = { open: true, T: 20, f: 0, p: [...DESK], in: false, out: 0, ang: 0, va: 0, sh: 0, auto: 0, soft: 0, hard: 0, cold: 0, end: 0, sec: 0, line: [], drag: '', told: {}, wait: 0 };
        const once = k => { if (!S.told[k]) { S.told[k] = 1; A.say(k); } };
        const shook = () => { if (!S.soft) { S.soft = 1; A.say('c02'); } else if (S.out && !S.hard) { S.hard = 1; A.say('c09'); } };
        const down = k => { S.T = Math.max(k, S.T); };
        return { S,
          step(dt) {
            if (S.auto > 0) { S.auto = Math.max(0, S.auto - dt); S.ang = 26 * Math.max(-1, Math.min(1, 1.7 * Math.sin((2.7 - S.auto) * Math.PI * 2 / 1.35))) * Math.min(1, S.auto * 3); if (!S.auto) shook(); }
            else { S.va *= 1 - Math.min(1, dt * 5); S.ang += ((S.drag === 'sh' ? S.va : 0) - S.ang) * Math.min(1, dt * 12); }
            if (S.in && S.open && !S.cold) { S.wait += dt; if (S.wait > 9) once('c_door'); }
            if (S.end || !(S.in && !S.open || S.out)) return;
            if (S.in) { if (S.T > 0) S.T = Math.max(0, S.T - dt * Math.max((S.T + 18) * 0.12, 1.2)); else if (S.f < 1) { once('c05'); S.f = Math.min(1, S.f + dt / 15); } else if (!S.cold) { once('c06'); S.T -= dt * Math.max((S.T + 18) * 0.22, 1.3); down(-18); if (S.T <= -18) { S.cold = 1; once('c07'); } } else return; }
            else if (S.T < 0) S.T = Math.min(S.hard ? 0 : -12, S.T + dt * Math.max((20 - S.T) * 0.06, 1.3)); else if (S.f > 0) { once('c10'); S.f = Math.max(0, S.f - dt / 14); } else { S.T = Math.min(20, S.T + dt * Math.max((20 - S.T) * 0.2, 1.8)); if (S.T >= 20) { S.end = 1; A.star(); once('c11'); } }
            S.sec += dt; const e = S.line[S.line.length - 1]; if (!e || S.sec - e[0] > 0.25 || S.end) S.line.push([S.sec, S.T]); },
          down(p) { if (S.auto > 0) return;
            if (near(p, S.p[0], S.p[1] + 10, 97, 145)) { if (S.in && !S.open) return S.drag = 'door'; if (S.in && !S.cold) return A.say(S.f < 1 ? 'c18' : 'c06'); if (S.out && S.hard) return; S.p0 = p; S.px = p.x; S.off = [S.p[0] - p.x, S.p[1] - p.y]; return S.drag = !S.in && (!S.soft || S.out) ? 'sh' : 'cup'; }
            if (p.x > 765) return S.drag = 'door'; },
          move(p) { if (S.drag === 'sh') { const d = p.x - S.px; S.px = p.x; S.sh += Math.abs(d); S.va = clamp(S.va + d * 0.8, -26, 26); S.p[0] = DESK[0] + clamp(p.x - S.p0.x, -80, 80); } else if (S.drag === 'cup') S.p = [clamp(p.x + S.off[0], 330, 1190), clamp(p.y + S.off[1], 180, 500)]; },
          up() { const k = S.drag; S.drag = '';
            if (k === 'door') { S.open = !S.open; S.wait = 0; sfx('tap'); if (!S.in) return S.out ? 0 : A.say(S.open ? S.soft ? 'c02' : 'c01' : S.soft ? 'c03' : 'c01'); return A.say(S.open ? S.cold ? 'c19' : S.f < 1 ? 'c_early' : 'c06' : S.cold ? 'c07' : S.T > 0 ? 'c04' : S.f < 1 ? 'c05' : 'c06'); }
            if (k === 'sh') { S.p = [...DESK]; const n0 = S.sh; S.sh = 0; if (n0 > 240) return shook(); S.auto = 2.7; return; }   // 只点一下，也会自己晃
            const to = S.p[0] > 770, was = S.in; if (to && !S.open) { S.p = [...DESK]; return A.say('c_open'); }
            S.in = to; S.p = [...(to ? SLOT : DESK)]; if (to === was) return; sfx('tap'); if (to) A.say('c18'); else { S.out = 1; A.say('c08'); } },
          act() {},
          cue: () => { if (S.drag || S.auto > 0 || S.end) return null; const [x, y] = S.p, cup = w => [x, y + 203, w, false, x, y], door = S.open ? [1229, 130, '点门', true, 1229, 300] : [986, 170, '点门', true, 986, 250];
            if (!S.soft) return cup('按住左右晃'); if (S.out) return S.hard ? null : cup('按住左右晃'); if (!S.in) return S.open ? cup('拖进冰柜') : door; if (S.cold) return S.open ? cup('拖出来') : door; return S.open ? door : null; },
          tasks: () => [!!S.soft, S.in || !!S.out, S.in && !S.open || !!S.cold, !!S.cold, !!S.out, !!S.hard, !!S.end],
          panel: () => '',
          ask: () => S.end ? [['q_zero', ['0℃', '零下 18℃'], 0, 'q_zero_y', 'q_zero_h'], ['q_out', ['0℃', '零下 18℃'], 1, 'q_out_y', 'q_out_h']] : null,
          draw(H) { const t = performance.now(), [x, y] = S.p, deg = `${Math.round(S.T) + 0}℃`.replace('-', '−'), Y = v => 245 - v * 15, yy = n(Y(S.T));
            // 左边：大温度计
            const big = `<rect x="32" y="-190" width="214" height="906" rx="28" fill="#fffefb" stroke="#8b5a2b" stroke-width="9"/>` + H.tag(139, -140, deg, '#b91c1c', '#fff7ed', 46) +
              `<rect x="50" y="-90" width="52" height="708" rx="26" fill="#fff" stroke="${H.INK}" stroke-width="5"/><circle cx="76" cy="646" r="34" fill="#ef4444" stroke="${H.INK}" stroke-width="5"/><path d="M61 ${yy}H91V646H61Z" fill="#ef4444"/><path d="M61 ${yy}H91" stroke="#7f1d1d" stroke-width="5"/><circle cx="65" cy="635" r="8" fill="#fff" opacity=".6"/><rect x="116" y="-78" width="34" height="656" rx="8" fill="#fef9c3" stroke="${H.INK}" stroke-width="4"/>` +
              Array.from({ length: 21 }, (_, k) => k * 2 - 20).map(v => `<path d="M118 ${Y(v)}h${v % 10 ? 14 : 30}" stroke="${H.INK}" stroke-width="${v % 10 ? 3.5 : 6}"/>`).join('') + [-20, -10, 0, 10, 20].map(v => H.txt(197, Y(v), String(v).replace('-', '−'), 38, v === 0 ? '#0369a1' : H.INK)).join('') + H.txt(180, 632, '1 小格', 25, '#8b5a2b') + H.txt(180, 664, '2℃', 27, '#8b5a2b') + `<path d="M61 ${yy}H152" stroke="#dc2626" stroke-width="5" stroke-dasharray="9 6"/>`;
            // 中间上面：温度线
            const L = 362, Rr = 744, mx = Math.max(24, S.sec * 1.04), Cy = v => 0 - v * 5.4, Cx = s => L + s / mx * (Rr - L - 14), e = S.line[S.line.length - 1], flat = S.line.filter(q => q[1] === 0), cut = flat.findIndex((q, i) => i && q[0] - flat[i - 1][0] > 2), F = cut < 0 ? [flat] : [flat.slice(0, cut), flat.slice(cut)];
            const chart = `<rect x="264" y="-190" width="494" height="372" rx="22" fill="#fffefb" stroke="#8b5a2b" stroke-width="6"/>` + H.txt(511, -160, '温度线', 34, '#0369a1') + [20, 0, -18].map(v => `<path d="M${L} ${n(Cy(v))}H${Rr}" stroke="${v ? '#e5dccb' : '#7dd3fc'}" stroke-width="${v ? 3 : 5}"/>` + H.txt(314, Cy(v), String(v).replace('-', '−') + '℃', 28, v ? H.INK : '#0369a1')).join('') + `<path d="M${L} -126V132H${Rr}" fill="none" stroke="${H.INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` + H.txt(553, 158, '时间（这里加快了）', 24, '#6f5f50') +
              (e ? F.map(a => a.length > 8 ? `<path d="M${n(Cx(a[0][0]))} 0H${n(Cx(a[a.length - 1][0]))}" stroke="#fde047" stroke-width="28" stroke-linecap="round" opacity="${S.end ? n(0.55 + 0.4 * Math.sin(t / 300)) : 0.6}"/>` : '').join('') + `<path d="M${S.line.map(([s, v]) => n(Cx(s)) + ' ' + n(Cy(v))).join('L')}" fill="none" stroke="#dc2626" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${n(Cx(e[0]))}" cy="${n(Cy(e[1]))}" r="${n(11 + Math.sin(t / 200) * 2)}" fill="#dc2626" stroke="#fff" stroke-width="4"/>` : H.txt(553, -54, '关上门，这里会画线', 27, '#8b7a68'));
            const hold = S.T === 0 && (S.in ? S.f > 0.02 : S.f < 0.98 && S.f > 0), wire = `<path d="M246 226H${n(x - 26)}Q${n(x)} 226 ${n(x)} 252V${n(y + 40)}" fill="none" stroke="#64748b" stroke-width="7" stroke-linecap="round"/><path d="M${n(x)} ${n(y + 6)}v36" stroke="#334155" stroke-width="13" stroke-linecap="round"/>`;
            const heatP = S.in && !S.open && S.T > -17 ? H.heatRun([[x - 40, y - 40, x - 90, y - 300], [x + 40, y - 40, x + 90, y - 300]], 1900, 1.1) : S.out && !S.end ? H.heatRun([[x - 205, y - 60, x - 70, y + 10], [x + 195, y - 60, x + 70, y + 10]], 1900, 1.1) : '';
            const cup = H.iceCup(n(x), n(y), K, S.f, S.ang, WT), word = S.in ? hold ? H.tag(986, 30, '结冰：热往外跑', '#b91c1c', '#fef2f2', 32) : S.cold ? H.tag(986, 30, '和冰柜一样冷', '#0369a1', '#f0f9ff', 32) : '' : S.drag === 'cup' ? '' : S.end ? H.tag(560, 636, '又变回水了', '#0369a1', '#f0f9ff', 32) : S.out && hold ? H.tag(560, 636, '化冰：热往里钻', '#b91c1c', '#fef2f2', 32) : S.out && S.hard && S.f > 0.98 ? H.tag(560, 636, '固态', '#0369a1', '#f0f9ff', 40) : '';
            const frz = `<rect x="772" y="-130" width="430" height="760" rx="26" fill="#8ec5e2" stroke="${H.INK}" stroke-width="6"/><rect x="787" y="-72" width="400" height="676" rx="14" fill="#eef9ff" stroke="#7fb9d8" stroke-width="5"/><path d="M789 532H1185" stroke="#a9d3e8" stroke-width="10"/>` + H.tag(986, -134, '冰柜 −18℃', '#0369a1', '#f0f9ff', 36);
            const door = S.open ? `<path d="M1202 -124L1268 -160V664L1202 624Z" fill="#a9d8ee" stroke="${H.INK}" stroke-width="6" stroke-linejoin="round"/><path d="M1254 200V320" stroke="${H.INK}" stroke-width="9" stroke-linecap="round"/>` : `<rect x="778" y="-76" width="418" height="700" rx="18" fill="#7dd3fc" opacity=".16"/><rect x="778" y="-76" width="418" height="700" rx="18" fill="none" stroke="#5aa6cc" stroke-width="18"/><path d="M826 -20L876 -60M826 40L936 -60" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".7"/><path d="M796 220V340" stroke="${H.INK}" stroke-width="11" stroke-linecap="round"/>`;
            const inside = S.in && S.drag !== 'cup'; return H.room() + '<rect x="-400" y="-900" width="2400" height="1400" fill="#fff8e8"/>' + big + chart + frz + (inside ? cup + wire + heatP : '') + door + (inside ? '' : cup + wire + heatP) + word; } };
      } }
  };
