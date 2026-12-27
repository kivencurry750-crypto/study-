  // ================= 三个实验。照 第3课_定稿.md 的“动手实验设计”写；写法照第 1 课 模板/src/实验.js 的实验一 =================
  const labTodo = (A, name) => ({ S: { drag: '' }, step() {}, down() {}, move() {}, up() {}, act() {}, cue: () => null, tasks: () => [false], panel: () => '', ask: () => null, draw: H => H.room() + H.txt(590, 380, name + ' 还没做', 80, '#dc2626') });
  // 实验二专用大室温温度计：15℃ 到 30℃，一小格 1℃，标出 15、20、25、30，红线顶拉虚线对准刻度
  const thCool = (H, x, top, h, T) => {
    const Y = v => top + 20 + (30 - v) / 15 * (h - 28), yb = top + h + 32, ticks = [];
    for (let v = 15; v <= 30; v++) {
      ticks.push(`<path d="M${x + 26} ${n(Y(v))}h${v % 5 ? 14 : 26}" stroke="${H.INK}" stroke-width="${v % 5 ? 2.5 : 5}"/>` +
        (v % 5 ? '' : H.txt(x + 82, Y(v), String(v), 28, H.INK)));
    }
    return `<rect x="${x - 32}" y="${top - 8}" width="144" height="${h + 26}" rx="18" fill="#fffefb" stroke="#8b5a2b" stroke-width="5"/>` +
      `<rect x="${x + 24}" y="${top + 4}" width="30" height="${h + 6}" rx="5" fill="#fef9c3"/>` +
      `<rect x="${x - 18}" y="${top}" width="36" height="${h + 36}" rx="18" fill="#fff" stroke="${H.INK}" stroke-width="4.5"/>` +
      `<rect x="${x - 10}" y="${n(Y(T))}" width="20" height="${n(yb - Y(T))}" rx="3" fill="#ef4444"/>` +
      `<circle cx="${x}" cy="${yb}" r="28" fill="#ef4444" stroke="${H.INK}" stroke-width="4.5"/><circle cx="${x - 9}" cy="${yb - 9}" r="7" fill="#fff" opacity=".6"/>` +
      ticks.join('') + `<path d="M${x - 10} ${n(Y(T))}H${x + 56}" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="7 5"/>`;
  };
  // 实验三实时温度线图（边烧边画，横轴“时间”，纵轴“温度”，只画水的温度线）
  const liveChart = (H, x, y, w, h, pts) => {
    const x0 = x + 104, y0 = y + h - 42, cw = w - 130, ch = h - 70;
    const yV = v => y0 - (v - 70) / 42 * ch, y100 = yV(100), y80 = yV(80);
    const span = Math.max(14, pts[pts.length - 1][0]);
    const d = pts.length > 1 ? 'M' + pts.map(([tm, tv]) => `${n(x0 + tm / span * cw)} ${n(yV(tv))}`).join('L') : '';
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="#fffefb" stroke="#8b5a2b" stroke-width="5"/>` +
      `<path d="M${x0} ${y + 22}V${y0}H${x0 + cw + 14}" fill="none" stroke="${H.INK}" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M${x0} ${n(y100)}H${x0 + cw}" stroke="#fca5a5" stroke-width="4" stroke-dasharray="10 8"/>` +
      H.txt(x0 - 50, y100, '100℃', 26, '#dc2626') + H.txt(x0 - 44, y80, '80℃', 26, H.INK) +
      H.txt(x0 + cw - 16, y0 + 24, '时间', 24, '#6f5f50') + H.txt(x0 - 44, y + 28, '温度', 24, '#6f5f50') +
      (d ? `<path d="${d}" fill="none" stroke="#dc2626" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>` : '');
  };
  const LABS = {
    dry: { name: '晾一晾', sub: '怎么让湿手帕干得最快？', vb: [0, 0, 1200, 800], tasks: ['比一比：晒一晒', '比一比：摊一摊', '比一比：吹一吹', '看看记录'], hello: 'd_hello',
      cover: H => H.yard() + H.hanky(420, 435, .95, .8, 1) + H.hanky(860, 435, .95, .2, 1),
      make(A) {
        const S = { r: 0, ready: false, run: false, p: 0, rec: [false, false, false], drag: '', pos: [470, 470], off: [0, 0], p0: { x: 0, y: 0 }, mv: false };
        const startRun = () => { if (S.r >= 3 || S.run) return; if (!S.ready) { sfx('no'); return A.say('d_same'); } S.run = true; S.p = 0; sfx('ok'); };
        return { S,
          step(dt) {
            if (S.r >= 3) { if (!A.busy) S.end = true; return; }
            if (!S.run) return;
            S.p = clamp(S.p + dt / 3.6);
            if (S.p < 1) return;
            // 干了以后停在这个画面，等汤圆把结论说完，再换下一样
            if (!S.rec[S.r]) { S.rec[S.r] = true; S.w = 0; return A.say(['d_r1', 'd_r2', 'd_r3'][S.r]); }
            S.w += dt;
            if (S.w < 2 || A.busy) return;
            S.run = false; S.ready = false; S.p = 0; S.r++;
            A.say([, 'd_two', 'd_three', 'd_end'][S.r]);
            if (S.r === 3) A.star();
          },
          down(p) {
            if (S.r >= 3 || S.run) return;
            if (near(p, 600, 700, 150, 46)) return startRun();
            if (S.r === 0 && !S.ready && near(p, S.pos[0], S.pos[1], 130, 90)) {
              S.off = [S.pos[0] - p.x, S.pos[1] - p.y]; S.p0 = p; S.mv = false; return S.drag = 'hk';
            }
            if (S.r === 1 && !S.ready && near(p, 840, 480, 130, 95)) {
              S.ready = true; sfx('tap'); return A.say('d_go2');
            }
            if (S.r === 2 && !S.ready && near(p, 1045, 460, 125, 115)) {
              S.ready = true; sfx('tap'); return A.say('d_go3');
            }
          },
          move(p) { if (!S.mv && Math.hypot(p.x - S.p0.x, p.y - S.p0.y) < 10) return; S.mv = true; S.pos = [clamp(p.x + S.off[0], 90, 1110), clamp(p.y + S.off[1], 190, 620)]; },
          up() {
            if (S.drag !== 'hk') return;
            S.drag = '';
            const ok = !S.mv || near({ x: S.pos[0], y: S.pos[1] }, 895, 470, 185, 135);
            if (!ok) { S.pos = [470, 470]; return A.say('d_miss'); }
            S.pos = [895, 470]; S.ready = true; sfx('tap'); A.say('d_go1');
          },
          act() {},
          cue: () => {
            if (S.drag || S.run || S.r >= 3) return null;
            if (S.ready) return [600, 626, '点我开始观察', true, 600, 700];
            if (S.r === 0) return [470, 358, '拖到太阳底下', true, 470, 470];
            if (S.r === 1) return [840, 368, '点我摊开', true, 840, 480];
            return [1045, 330, '点我扇风', true, 1045, 460];
          },
          tasks: () => [S.r >= 1, S.r >= 2, S.r >= 3, !!S.end],
          panel: () => '',
          ask: () => S.end ? LABQ.dry : null,
          draw(H) {
            // 画面上方三张记录小卡（太阳、摊开的手帕、扇子），比完打勾写“先干”
            const recCards = [
              [340, `<circle cy="-10" r="24" fill="#fde047" stroke="#f59e0b" stroke-width="5"/>`],
              [600, H.hanky(0, -8, .34, .35, 1)],
              [860, H.fan(0, 12, .52, 0)]
            ].map(([cx, icon], i) => {
              const ok = S.rec[i];
              return H.at(cx, 82, `<rect x="-105" y="-54" width="210" height="108" rx="18" fill="#fffefb" stroke="${ok ? '#16a34a' : '#d6b98a'}" stroke-width="${ok ? 6 : 4}"/>` +
                H.at(ok ? -44 : 0, 0, icon) + (ok ? H.tick(42, -16, .8) + H.txt(42, 26, '先干', 28, '#16a34a') : ''));
            }).join('');
            const wetL = S.run ? (S.r === 0 ? H.mix(1, .72, S.p) : S.r === 1 ? H.mix(1, .86, S.p) : H.mix(1, .78, S.p)) : 1;
            const wetR = S.run ? H.mix(1, .06, S.p) : (S.r >= 3 ? .06 : 1);
            const goBtn = S.r < 3 && !S.run ? H.tag(600, 700, '开始观察', '#fff', S.ready ? '#16a34a' : '#94a3b8', 32) : '';
            const clk = S.run ? H.wallClock(1075, 86, 10, S.p * 45, .88) : '';
            // 观察时水分子一个个从手帕飞走：先干的多且快，另一块少且慢
            const molsFly = (cx, cy, fast) => !S.run ? '' : (fast
              ? [[-72, 16, .05, 1450], [-24, -18, .35, 1650], [26, 20, .62, 1550], [74, -12, .18, 1700], [0, 4, .82, 1600]]
              : [[-36, 8, .12, 2900], [38, -8, .62, 3200]]).map(([dx, dy, ph, spd], i) => {
                const q = ((H.t / spd) + ph) % 1;
                return H.op(Math.min(1, q * 5) * (1 - q * .85), H.mol(cx + dx + Math.sin(H.t / 220 + i * 2) * 10, cy + dy - q * 140, .68));
              }).join('');
            if (S.r === 0) {
              const rx = S.ready ? 895 : S.pos[0], ry = S.ready ? 470 : S.pos[1];
              const box = !S.ready ? `<rect x="755" y="385" width="280" height="170" rx="22" fill="#fef08a44" stroke="#f59e0b" stroke-width="6" stroke-dasharray="14 10"/>` : '';
              return `<g transform="translate(-40,40)">${H.yard()}</g>` + recCards + box + clk +
                H.hanky(235, 470, .9, wetL, 1) + H.hanky(rx, ry, .9, wetR, 1) +
                molsFly(235, 470, false) + molsFly(rx, ry, true) +
                H.tag(235, 588, '阴凉', '#0369a1', '#f0f9ff', 32) + H.tag(895, 588, '太阳底下', '#c2410c', '#fff7ed', 32) + goBtn;
            }
            if (S.r === 1) {
              return `<g transform="translate(-40,40)">${H.plainRoom(365)}</g>` + recCards + clk +
                H.hanky(340, 480, .96, wetL, 0) + H.hanky(840, 480, .96, wetR, S.ready ? 1 : 0) +
                molsFly(340, 475, false) + molsFly(840, 480, true) +
                H.tag(340, 592, '揉成团', '#c2410c', '#fff7ed', 32) + H.tag(840, 592, S.ready ? '摊开' : '揉成团', '#0369a1', '#f0f9ff', 32) + goBtn;
            }
            const wind = S.ready || S.r >= 3 ? [0, 1, 2].map(i => { const q = ((H.t / 1300) + i * .33) % 1; return H.op(Math.sin(q * Math.PI) * .8, `<path d="M${n(980 - q * 210)} ${430 + i * 32}Q${n(935 - q * 210)} ${418 + i * 32} ${n(890 - q * 210)} ${430 + i * 32}" fill="none" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/>`); }).join('') : '';
            return `<g transform="translate(-40,40)">${H.plainRoom(365)}</g>` + recCards + clk +
              H.hanky(350, 480, .94, wetL, 1) + H.hanky(830, 480, .94, wetR, 1) +
              molsFly(350, 480, false) + molsFly(830, 480, true) +
              H.fanHand(1045, 460, .92, S.ready || S.r >= 3 ? 1 : 0) + wind +
              H.tag(350, 592, '没风', '#0369a1', '#f0f9ff', 32) + H.tag(830, 592, S.ready || S.r >= 3 ? '吹风' : '没风', '#c2410c', '#fff7ed', 32) + goBtn;
          }
        };
      } },
    cool: { name: '凉一凉', sub: '水蒸发的时候，温度会怎么变？', vb: [0, 0, 1200, 800], tasks: ['包上湿棉球', '点扇子，一起吹风', '看红线怎么变'], hello: 'c_hello',
      cover: H => H.plainRoom(560) + thCool(H, 420, 160, 320, 26) + thCool(H, 800, 160, 320, 26),
      make(A) {
        const HOME = [1045, 595], BULB = [740, 560];
        const S = { wrapped: false, fan: false, t: 0, T: 26, wet: 1, end: false, told: {}, drag: '', pos: [...HOME], off: [0, 0], p0: { x: 0, y: 0 }, mv: false };
        const once = (k, ...s) => { if (!S.told[k]) { S.told[k] = 1; A.say(s[0], ...s.slice(1)); } };
        return { S,
          step(dt) {
            if (S.end) { if (!A.busy) S.q = true; return; }
            if (!S.fan) return;
            if (S.T <= 22.4 && S.t < 6.4 && !A.busy) once('down', 'c_down', 'c_left');
            // 降到 22℃ 就停在那里，等汤圆讲完再往下走
            if (S.t > 6.3 && S.t < 6.4 && (!S.told.down || A.busy)) return;
            if (S.t > 10.3 && A.busy) return;
            S.t += dt;
            if (S.t < 4.2) {
              S.T = H_mix(26, 22, S.t / 4.2); S.wet = H_mix(1, .35, S.t / 4.2);
            } else if (S.t < 6.4) {
              S.T = 22; S.wet = H_mix(.35, .12, (S.t - 4.2) / 2.2);
            } else if (S.t < 10.4) {
              once('up', 'c_up'); S.wet = 0; S.T = H_mix(22, 26, (S.t - 6.4) / 4);
            } else {
              S.T = 26; S.wet = 0; S.fan = false; S.end = true; A.say('c_end'); A.star();
            }
          },
          down(p) {
            if (S.end) return;
            if (!S.wrapped && near(p, S.pos[0], S.pos[1], 105, 105)) {
              S.off = [S.pos[0] - p.x, S.pos[1] - p.y]; S.p0 = p; S.mv = false; return S.drag = 'cot';
            }
            if (near(p, 540, 645, 130, 115)) {
              if (!S.wrapped) { sfx('no'); return A.say('c_dry'); }
              if (!S.fan) { S.fan = true; sfx('ok'); return A.say('c_look'); }
            }
          },
          move(p) { if (!S.mv && Math.hypot(p.x - S.p0.x, p.y - S.p0.y) < 10) return; S.mv = true; S.pos = [clamp(p.x + S.off[0], 80, 1120), clamp(p.y + S.off[1], 80, 720)]; },
          up() {
            if (S.drag !== 'cot') return;
            S.drag = '';
            const ok = !S.mv || Math.hypot(S.pos[0] - BULB[0], S.pos[1] - BULB[1]) < 150;
            if (!ok) { S.pos = [...HOME]; return A.say('c_miss'); }
            S.wrapped = true; S.pos = [...BULB]; sfx('tap'); A.say('c_on');
          },
          act() {},
          cue: () => S.drag || S.end || S.fan ? null : !S.wrapped ? [HOME[0], HOME[1] - 120, '包到右边红球上', true, HOME[0], HOME[1]] : [540, 520, '点我一起吹风', true, 540, 645],
          tasks: () => [S.wrapped, S.wrapped && (S.fan || S.end), S.end],
          panel: () => '',
          ask: () => S.q ? LABQ.cool : null,
          draw(H) {
            // 桌上的两个木头支架，稳稳托住两支温度计（不浮空）；扇子由画面下边伸上来的手拿着
            const stand = x => `<rect x="${x - 62}" y="622" width="124" height="22" rx="8" fill="#8b5a2b" stroke="${H.INK}" stroke-width="5"/>` +
              `<path d="M${x - 42} 622V345H${x - 16}" fill="none" stroke="#8b5a2b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
            const cotton = (x, y, w) => H.at(x, y, `<path d="M-38 -12C-44 -34 -18 -46 0 -36C18 -46 44 -34 38 -12C48 10 30 34 6 30C-18 36 -48 14 -38 -12Z" fill="#f8fafc" stroke="${H.INK}" stroke-width="5"/>` +
              H.op(w, `<path d="M-38 -12C-44 -34 -18 -46 0 -36C18 -46 44 -34 38 -12C48 10 30 34 6 30C-18 36 -48 14 -38 -12Z" fill="#7dd3fc" opacity=".62"/>`));
            const wind = S.fan ? [-1, 1].map(dir => [0, 1].map(i => {
              const q = ((H.t / 1200) + i * .5) % 1;
              return H.op(Math.sin(q * Math.PI) * .8, `<path d="M${n(540 + dir * (60 + q * 165))} ${565 - i * 38}Q${n(540 + dir * (95 + q * 165))} ${553 - i * 38} ${n(540 + dir * (130 + q * 165))} ${565 - i * 38}" fill="none" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/>`);
            }).join('')).join('') : '';
            const evap = S.fan && S.wet > .08 ? [0, 1, 2].map(i => {
              const q = ((H.t / 1600) + i * .33) % 1;
              return H.op(Math.min(1, q * 5) * (1 - q * .8), H.heat(740 + (i - 1) * 32, 545 - q * 115, .45, false) + H.mol(760 + (i - 1) * 36, 535 - q * 125, .62));
            }).join('') : '';
            const tray = !S.wrapped ? `<rect x="955" y="510" width="180" height="175" rx="22" fill="#fffefb" stroke="#d6b98a" stroke-width="5" stroke-dasharray="14 10"/>` + H.txt(1045, 660, '湿棉球', 28, '#0369a1') : '';
            return `<g transform="translate(-40,56)">${H.plainRoom()}</g>` + tray +
              stand(320) + stand(740) +
              thCool(H, 320, 128, 400, 26) + H.tag(360, 74, '干：26℃', '#0369a1', '#f0f9ff', 36) +
              thCool(H, 740, 128, 400, S.T) + H.tag(780, 74, `${S.wrapped ? '湿' : '干'}：${Math.round(S.T)}℃`, S.T < 24.5 ? '#0284c7' : '#0369a1', '#f0f9ff', 36) +
              (S.wrapped ? cotton(BULB[0], BULB[1], S.wet) : cotton(S.pos[0], S.pos[1], 1)) +
              evap + H.fanHandUp(540, 650, 1.0, S.fan ? 1 : 0) + wind +
              (S.T <= 22.5 ? H.tag(975, 360, '变凉了！', '#0284c7', '#f0f9ff', 38) : '');
          }
        };
      } },
    boil: { name: '烧开水', sub: '水烧开了，继续加热会更烫吗？', vb: [0, 0, 1200, 800], tasks: ['放好温度计', '点炉子，开火', '看水沸腾', '看温度线走平', '点炉子，关火'], hello: ['f_hello', 'f_put'],
      cover: H => H.plainRoom(560) + H.burner(580, 560) + H.glass(580, 490, 230, 240, .6, '#7dd3fc', H.boilBubbles(580, 480, 170, 120, 1)),
      make(A) {
        const CX = 380, CY = 620, HOME = [945, 535];
        const S = { in: false, show: 26, fire: false, offDone: false, end: false, T: 80, lv: .66, time: 0, boilT: 0, flatOk: false, offT: 0, bPow: 0, handT: 0, pts: [[0, 80]], told: {}, drag: '', pos: [...HOME], off: [0, 0], p0: { x: 0, y: 0 }, mv: false };
        const once = (k, ...s) => { if (!S.told[k]) { S.told[k] = 1; A.say(s[0], ...s.slice(1)); } };
        return { S,
          step(dt) {
            if (S.handT > 0) S.handT = Math.max(0, S.handT - dt);
            if (S.end) { if (!A.busy) S.q = true; return; }
            if (!S.in) return;
            // 温度计放进热水，红线从屋里的 26℃ 升到水温
            S.show = S.show < S.T - 1 && !S.fire && !S.offDone ? Math.min(S.T, S.show + dt * 45) : S.T;
            if (S.fire) {
              S.time += dt;
              if (S.T < 100) { S.T = Math.min(100, S.T + dt * 5.2); S.bPow = S.T > 95 ? .4 : .08; }
              else { S.boilT += dt; S.bPow = 1.15; S.lv = Math.max(.38, S.lv - dt * .022); if (!A.busy) { if (!S.told.boil) once('boil', 'f_boil'); else if (S.boilT >= 3.4) { S.flatOk = true; once('flat', 'f_flat'); } } }
              if (S.time - S.pts[S.pts.length - 1][0] >= .25) S.pts.push([S.time, S.T]);
            } else if (S.offDone && !S.end) {
              S.offT += dt; S.bPow = Math.max(0, S.bPow - dt * .55); S.time += dt; S.T = Math.max(86, S.T - dt * 2);
              if (S.time - S.pts[S.pts.length - 1][0] >= .25) S.pts.push([S.time, S.T]);
              if (S.offT >= 2.6 && !A.busy) { S.end = true; A.say('f_end'); A.star(); }
            }
          },
          down(p) {
            if (S.end) return;
            if (!S.in && Math.abs(p.x - S.pos[0] - 50) <= 150 && p.y >= S.pos[1] - 345 && p.y <= S.pos[1] + 90) {
              S.off = [S.pos[0] - p.x, S.pos[1] - p.y]; S.p0 = p; S.mv = false; return S.drag = 'th';
            }
            if (Math.abs(p.x - CX) <= 190 && p.y >= CY) {
              if (!S.in) { sfx('no'); return A.say('f_first'); }
              if (!S.fire && !S.offDone) { S.fire = true; S.handT = 1.6; sfx('ok'); return A.say('f_fast'); }
              if (S.fire) {
                if (!S.flatOk) { sfx('no'); return A.say('f_wait'); }
                S.fire = false; S.offDone = true; S.handT = 1.6; sfx('ok'); return A.say('f_off');
              }
            }
          },
          move(p) { if (!S.mv && Math.hypot(p.x - S.p0.x, p.y - S.p0.y) < 10) return; S.mv = true; S.pos = [clamp(p.x + S.off[0], 80, 1120), clamp(p.y + S.off[1], 120, 700)]; },
          up() {
            if (S.drag !== 'th') return;
            S.drag = '';
            const ok = !S.mv || near({ x: S.pos[0], y: S.pos[1] }, CX, 500, 210, 190);
            if (!ok) { S.pos = [...HOME]; return A.say('f_miss'); }
            S.in = true; S.pos = [CX + 58, 558]; sfx('tap'); A.say('f_fire');
          },
          act() {},
          cue: () => {
            if (S.drag || S.end || S.offDone) return null;
            if (!S.in) return [HOME[0] - 165, HOME[1] - 40, '拖进烧杯里', 'r', HOME[0], HOME[1]];
            if (!S.fire) return [CX, CY + 24, '点我开火', true, CX, 710];
            if (S.flatOk) return [CX, CY + 24, '点我关火', true, CX, 710];
            return null;
          },
          tasks: () => [S.in, S.in && (S.fire || S.offDone), S.boilT > .3 || S.offDone, S.flatOk, S.offDone],
          panel: () => '',
          ask: () => S.q ? LABQ.boil : null,
          draw(H) {
            const stove = `<path d="M${CX - 145} ${CY + 8}H${CX + 145}M${CX - 122} ${CY + 8}L${CX - 140} ${CY + 106}M${CX + 122} ${CY + 8}L${CX + 140} ${CY + 106}" stroke="${H.INK}" stroke-width="10" stroke-linecap="round"/><rect x="${CX - 72}" y="${CY + 86}" width="144" height="22" rx="9" fill="#94a3b8" stroke="${H.INK}" stroke-width="5"/>` +
              (S.fire ? [-44, 0, 44].map((d, j) => H.heat(CX + d, CY + 56, j === 1 ? 1.7 : 1.35, false)).join('') : '');
            const tray = !S.in ? `<rect x="858" y="210" width="272" height="390" rx="22" fill="#fffefb" stroke="#d6b98a" stroke-width="5" stroke-dasharray="14 10"/>` : '';
            // 烧杯宽 220 (x 270..490)，温度计放 x=438 红球在 y=556（稳稳泡在水里，远离杯底 620，0℃ 数字在 525 远离杯边 490）
            const tx = S.in ? CX + 58 : S.pos[0], ty = S.in ? 556 : S.pos[1];
            const surfY = CY - 10 - 265 * S.lv;
            // 水分子直接画在大杯子里，和气泡一起往上走，到水面一个个飞出去
            const cupMols = (S.fire || S.bPow > .08) ? [[-64, .05, 1900], [-14, .34, 2100], [32, .62, 1850], [-42, .81, 2200], [8, .18, 2000]].map(([dx, ph, spd], i) => {
              const q = ((H.t / spd) + ph) % 1;
              const my = H_mix(CY - 30, surfY - 88, q);
              return H.op(Math.min(1, q * 5) * (1 - clamp((q - .78) * 4.5)), H.mol(CX + dx + Math.sin(H.t / 200 + i * 2) * 10, my, .62));
            }).join('') : '';
            // 点火和关火时，大人的手从画面下边伸上来再收回去
            const hk = Math.sin((S.handT / 1.6) * Math.PI);
            const handArt = S.handT > .02 ? H.adultHandUp(CX + 104, H_mix(860, 680, hk), .78) : '';
            return `<g transform="translate(-40,130)">${H.plainRoom()}</g>` +
              liveChart(H, 120, 16, 540, 222, S.pts) + tray + stove +
              H.glass(CX, CY, 220, 290, S.lv, '#7dd3fc', H.boilBubbles(CX, CY - 10, 160, Math.max(20, 250 * S.lv - 20), S.bPow)) +
              cupMols +
              H.th100(tx, ty, S.show, 292, { lit: S.T >= 99.5 ? 100 : -1 }) +
              handArt +
              (S.in ? H.tag(790, 96, `${Math.round(S.show)}℃`, S.T >= 99.5 ? '#dc2626' : '#0369a1', '#fffaf0', 44) : '') +
              (S.fire ? H.tag(790, 174, '快进', '#c2410c', '#fff7ed', 32) : '');
          }
        };
      } }
  };
  const H_mix = (a, b, k) => a + (b - a) * clamp(k);
