  // ================= 44 句台词，一句一幅画。名字就是台词编号 =================
  // 每个函数返回这一幅的画，并设好 top（上面的标题）。可以用的画具见 说明/画具说明.md
  const SC = {
    // ---- 1 水去哪了 ----
    a01() { top = title('满满一壶水，怎么只剩半壶？', ORANGE);
      return room(560) + kettle(560, 480, 1.18, .46, { old: 1, fire: 1, boil: 1, fog: 1 }) + op(R(.45, .6), tag(858, 306, '原来的水', RED, '#fef2f2', 32) + arrow(780, 300, 726, 284, RED, 7)); },
    a02() { top = title('水没有漏掉', BLUE);
      return room(560) + kettle(560, 480, 1.18, .46, { old: 1, fire: 1, boil: 1, fog: 1 }) + op(R(.35, .5), `<ellipse cx="560" cy="468" rx="186" ry="22" fill="none" stroke="#16a34a" stroke-width="7" stroke-dasharray="12 9"/>` + tick(790, 470) + tag(930, 420, '壶底没有洞', GREEN, '#f0fdf4', 30)) + op(R(.6, .75), tick(790, 590) + tag(930, 590, '桌上是干的', GREEN, '#f0fdf4', 30)); },
    a03() { top = title('是谁把水喝了？', ORANGE);
      return room(560) + kettle(560, 480, 1.18, .46, { old: 1, fire: 1, boil: 1, fog: 1 }) + glass(930, 556, 120, 130, 0, '#7dd3fc') + op(R(.4, .55), quest(930, 360)); },
    a04() { const lv = mix(.92, .46, R(.1, .95)); top = title('水换了样子，从壶嘴跑出去了', BLUE);
      return room(560) + kettle(560, 480, 1.18, lv, { old: 1, fire: 1, boil: 1, fog: 1 }) + [0, 1, 2].map(i => { const k = ((t / 2400) + i / 3) % 1, P = [[560, 470 - 212 * lv], [600, 290], [700, 330], [816, 236], [960, 150]], q = k * 4, j = Math.min(3, Math.floor(q)), f = q - j; return op(Math.min(1, k * 6, (1 - k) * 6), `<circle cx="${n1(mix(P[j][0], P[j + 1][0], f))}" cy="${n1(mix(P[j][1], P[j + 1][1], f))}" r="15" fill="#0284c7" stroke="#fff" stroke-width="5"/>`); }).join(''); },
    a05() { top = title('白气，就是水蒸气吗？', ORANGE);
      return room(640) + kettle(330, 600, 1.75, .46, { stove: false, boil: 1, fog: 1 }) + op(R(.5, .65), quest(930, 380, 130)); },
    a06() { top = title('水有几种样子？', BLUE); const fk = R(0, .35);
      const note = at(mix(640, 1090, fk), mix(330, 150, fk), `<rect x="-125" y="-52" width="250" height="104" rx="14" fill="#ffedd5" stroke="${ORANGE}" stroke-width="5"/><text x="0" y="2" text-anchor="middle" dominant-baseline="central" font-size="32" font-weight="900" fill="${ORANGE}">白气是什么？</text>`, mix(1.05, .64, fk));
      const card0 = (x, k) => op(k, `<rect x="${x - 100}" y="200" width="200" height="260" rx="22" fill="#fffefb" stroke="${BLUE}" stroke-width="6" stroke-dasharray="12 9"/>` + txt(x, 330, '？', 92, BLUE));
      return room(560) + card0(400, R(.5, .62)) + card0(640, R(.6, .72)) + card0(880, R(.7, .82)) + note; },
    // ---- 2 硬硬的冰 ----
    a07() { top = title('同一块冰，放进两个盘子', BLUE); const k = R(.5, .78), x = mix(430, 850, k), y = 430 - 150 * Math.sin(k * Math.PI);
      return room() + `<path d="M300 440H560L600 510H260Z" fill="#fffefb" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M322 452H538L562 496H298Z" fill="#eef4f8"/><ellipse cx="850" cy="476" rx="172" ry="40" fill="#fffefb" stroke="${INK}" stroke-width="6"/><ellipse cx="850" cy="474" rx="130" ry="26" fill="#eef4f8"/>` +
        iceBlock(x, y - 30 + (k > 0 ? 0 : -190 * (1 - R(0, .22))), 150, 136, 12) + tag(430, 560, '方盘子', BLUE, '#f0f9ff', 32) + tag(850, 560, '圆盘子', BLUE, '#f0f9ff', 32); },
    a08() { top = title('冰的样子没有变', BLUE); const box = (cx) => `<rect x="${cx - 88}" y="284" width="226" height="198" rx="16" fill="none" stroke="${RED}" stroke-width="6" stroke-dasharray="12 9"/>`;
      return room() + `<path d="M300 440H560L600 510H260Z" fill="#fffefb" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M322 452H538L562 496H298Z" fill="#eef4f8"/><ellipse cx="850" cy="476" rx="172" ry="40" fill="#fffefb" stroke="${INK}" stroke-width="6"/><ellipse cx="850" cy="474" rx="130" ry="26" fill="#eef4f8"/>` +
        iceBlock(430, 400, 150, 136, 12) + iceBlock(850, 400, 150, 136, 12) + tag(430, 560, '方盘子', BLUE, '#f0f9ff', 32) + tag(850, 560, '圆盘子', BLUE, '#f0f9ff', 32) +
        op(R(.4, .54), box(430) + box(850)) + op(R(.6, .74), tag(640, 330, '一样', RED, '#fef2f2', 36)); },
    a09() { top = title('冰有自己的形状', BLUE); const WA = ['#7dd3fc', '#e0f2fe', '#7dd3fc'];
      return room() + iceCup(640, 380, 1.7, 1, tilt(), WA) + op(R(.75, .88), tag(930, 300, '固态', BLUE, '#f0f9ff', 48)); },
    // ---- 3 会流的水 ----
    a10() { top = title('冰慢慢化成水', BLUE); const k = R(.15, .9), lv = 502 - 194 * (.55 * k), s = Math.max(0, 1 - k * 1.05);
      const cy1 = mix(466, lv - 6 * s, R(.15, .6)), cy2 = mix(468, lv - 4 * s, R(.2, .65));
      const ice = s > .02 ? at(640 - 44 * (1 - .25 * k), cy1, iceBlock(0, 0, 82, 72, 9, -6), s) + at(640 + 44 * (1 - .25 * k), cy2, iceBlock(0, 0, 76, 68, 9, 8), s) : '';
      return room() + glass(640, 510, 240, 220, .55 * k, '#7dd3fc', ice) + tag(330, 560, '屋里', '#8b5a2b', '#fffaf0', 32); },
    a11() { const a = R(.08, .42), b = R(.56, .9), f = b > 0 ? 1 : 0, X = f ? 850 : 430, k = f ? b : a, on = k > .02 && k < .98; top = title('倒进什么杯子，就是什么形状', BLUE);
      return room() + vessel('sq', 430, 520, 200, 220, .7 * a) + vessel('rd', 850, 520, 250, 220, .7 * b) + (on ? `<path d="M${X - 6} 176C${X} 190 ${X} 200 ${X} 224V${n1(510 - 136 * k)}" fill="none" stroke="#38bdf8" stroke-width="16" stroke-linecap="round"/>` : '') +
        at(X - 74, 158, iceCup(0, 0, .72, 0, on ? 62 : 20, ['#7dd3fc', '#e0f2fe', '#7dd3fc'])) + op(R(.36, .44), tag(430, 566, '方的', BLUE, '#f0f9ff', 34)) + op(R(.88, .95), tag(850, 566, '圆的', BLUE, '#f0f9ff', 34)); },
    a12() { top = title('水没有自己的形状', BLUE); const WA = ['#7dd3fc', '#e0f2fe', '#7dd3fc'];
      return room() + iceCup(640, 380, 1.7, 0, tilt(), WA) + op(R(.75, .88), tag(930, 300, '液态', BLUE, '#f0f9ff', 48)); },
    a13() { top = title('它们是同一种东西吗？', ORANGE); const WA = ['#7dd3fc', '#e0f2fe', '#7dd3fc'];
      return room() + iceBlock(400, 400, 170, 158, 12) + iceCup(880, 410, 1.2, 0, 0, WA) + tag(400, 560, '冰', BLUE, '#f0f9ff', 34) + tag(880, 560, '水', BLUE, '#f0f9ff', 34) + op(R(.5, .64), quest(690, 380, 130)); },
    // ---- 4 钻进水里看 ----
    a14() { const k = R(.1, .75); top = title('一滴水里面有什么？', BLUE);
      return room(640) + op(1 - clamp(k * 3 - 2), drop(640, 330, mix(.5, 3.1, k))) + op(clamp(k * 3 - 2), lensC(640, 336, 218, `<rect x="-230" y="-230" width="460" height="460" fill="#dff4fe"/>` + at(0, 0, mols('liquid', null, 0, 330, 330)) , 'a14')) + op(R(.8, .92), tag(640, 580, '很多很多水分子', BLUE, '#f0f9ff', 36)); },
    a15() { top = title('水分子有多小呀？', ORANGE); const mx = mix(940, 560, R(.1, .5));
      return room(640) + drop(560, 370, 1.2) +
        lensC(mx, 360, 150, `<rect x="-160" y="-160" width="320" height="320" fill="#eef9ff"/>` + drop(560 - mx, 10, 1.7) + `<path d="M-82 -52Q-44 -96 18 -90" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".75"/>`, 'a15', { grip: 1 }) +
        op(R(.6, .74), tag(400, 580, '还是看不到水分子', ORANGE, '#fff7ed', 32)); },
    a16() { const k = R(.42, .85); top = title('放大一亿倍，才和葡萄差不多大', BLUE);
      return room() + at(850, 420, `<path d="M0 -78Q6 -116 34 -130" fill="none" stroke="#7a5230" stroke-width="10" stroke-linecap="round"/><circle r="80" fill="#8b5cf6" stroke="${INK}" stroke-width="6"/><path d="M-44 -30Q-32 -54 -8 -58" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".8"/>`) + tag(850, 556, '一颗葡萄', '#6d28d9', '#f5f3ff', 32) +
        mol(430, 420, mix(.02, 3.75, k)) + op(1 - clamp(k * 5), `<circle cx="430" cy="420" r="70" fill="none" stroke="#8b5a2b" stroke-width="6" stroke-dasharray="12 10"/>` + txt(430, 310, '看不见', 34, '#6f5f50')) + tag(430, 556, '一个水分子', BLUE, '#f0f9ff', 32) + op(R(.42, .55), arrow(566, 420, 706, 420, ORANGE, 12) + tag(640, 250, '放大一亿倍', ORANGE, '#fff7ed', 40)); },
    a17() { top = title('冰里面：手拉着手，排整齐', BLUE);
      return room(560) + iceBlock(360, 456, 190, 176, 14) + link(372, 430, 26, 790, 336, 214) + lensC(790, 336, 214, mols('solid', null, 0, 300, 300), 'a17') + op(R(.35, .5), tag(360, 250, '冰', BLUE, '#f0f9ff', 46)); },
    a18() { top = title('水里面：挤在一起，滑来滑去', BLUE);
      return room(560) + iceCup(360, 440, 1.25, 0, 0, ['#7dd3fc', '#e0f2fe', '#7dd3fc']) + link(366, 480, 26, 790, 336, 214) + lensC(790, 336, 214, `<path d="M-230 ${n1(mix(-120, 58, R(0, .4)))}H230V230H-230Z" fill="#dff4fe"/>` + mols('solid', 'liquid', R(0, .4), 300, 330), 'a18') + op(R(.35, .5), tag(360, 250, '水', BLUE, '#f0f9ff', 46)); },
    a19() { top = title('里面都是水分子', BLUE);
      return room(560) + lensC(400, 320, 190, mols('solid', null, 0, 290, 290), 'a19a') + lensC(880, 320, 190, `<rect x="-200" y="-200" width="400" height="400" fill="#dff4fe"/>` + mols('liquid', null, 0, 290, 300), 'a19b') +
        txt(312, 558, '冰', 36, BLUE) + op(R(.4, .52), tag(410, 558, '12 个', BLUE, '#f0f9ff', 30)) +
        txt(848, 558, '水', 36, BLUE) + op(R(.7, .82), tag(946, 558, '12 个', BLUE, '#f0f9ff', 30)); },
    a20() { top = title('水分子没有变', GREEN);
      return room(560) + lensC(400, 320, 190, mols('solid', null, 0, 290, 290), 'a20a') + lensC(880, 320, 190, `<rect x="-200" y="-200" width="400" height="400" fill="#dff4fe"/>` + mols('liquid', null, 0, 290, 300), 'a20b') +
        txt(312, 558, '冰', 36, BLUE) + tag(410, 558, '12 个', BLUE, '#f0f9ff', 30) +
        txt(848, 558, '水', 36, BLUE) + tag(946, 558, '12 个', BLUE, '#f0f9ff', 30) +
        op(R(.1, .5), mol(640, 320, 2)) +
        op(R(.7, .82), tag(640, 570, '只是排法和动法变了', GREEN, '#f0fdf4', 28)); },
    // ---- 5 看不见的水蒸气 ----
    a21() { const k = R(.2, .95); top = title('水越热，水分子动得越快', RED);
      return room(560) + kettle(330, 480, .86, .7, { fire: 1, boil: k > .8 ? .4 : 0 }) + at(200, 0, th100(400, 520, mix(20, 80, k), 400)) + link(330, 420, 24, 944, 330, 168) + lensC(944, 330, 168, `<path d="M-230 42H230V230H-230Z" fill="#dff4fe"/>` + at(0, 0, mols('liquid', null, 0, 260, 300, (t + 11000 * lp * lp) / t), .94), 'a21') + op(k, [[-60, 26], [48, 20], [-4, 12]].map(([a, b], i) => `<path d="M${944 + a} ${330 + b - 20}q8 -12 0 -24" fill="none" stroke="${ORANGE}" stroke-width="6" stroke-linecap="round"/>`).join('')); },
    a22() { const k = R(0, .35); top = title('一百摄氏度，水沸腾了', RED);
      return room(560) + kettle(420, 480, 1.12, .62, { fire: 1, boil: 1, fog: 1 }) + th100(925, 540, mix(80, 100, k), 400, { lit: k > .97 ? 100 : -1 }) + op(R(.72, .84), tag(420, 172, '沸腾', RED, '#fef2f2', 44)); },
    a23() { top = title('大气泡里是什么？', ORANGE);
      return room(560) + kettle(420, 480, 1.12, .62, { fire: 1, boil: 1, fog: 1 }) + link(420, 420, 20, 860, 330, 150) +
        `<circle cx="860" cy="330" r="150" fill="#fff" stroke="${BLUE}" stroke-width="8"/>` + op(R(.4, .54), quest(860, 340, 130)); },
    a24() { top = title('主要是水蒸气', '#6d28d9'); const pts = [[-72, -52], [68, -46], [2, 8], [-64, 66], [62, 58]];
      const gm = pts.map(([px, py], i) => mol(860 + px + Math.sin(t / 520 + i * 1.7) * 14, 330 + py + Math.cos(t / 470 + i * 2.1) * 12, 1)).join('');
      return room(560) + kettle(420, 480, 1.12, .62, { fire: 1, boil: 1, fog: 1 }) + link(420, 420, 20, 860, 330, 150) +
        `<defs><clipPath id="b24"><circle cx="860" cy="330" r="146"/></clipPath></defs><circle cx="860" cy="330" r="150" fill="#f5f3ff" stroke="${BLUE}" stroke-width="8"/>` +
        op(1 - R(.3, .5), quest(860, 340, 130)) + op(R(.3, .6), `<g clip-path="url(#b24)">${gm}</g>`) + op(R(.7, .84), tag(860, 530, '水蒸气', '#6d28d9', '#f5f3ff', 36)); },
    a25() { top = title('水蒸气里：离得很远，到处乱飞', '#6d28d9');
      return room(640) + kettle(300, 560, 1.3, .5, { fire: 1, boil: 1, fog: 1, stove: false }) + link(594, 288, 20, 850, 366, 196) + lensC(850, 366, 196, at(0, 0, mols('gas', null, 0, 350, 350, 1)), 'a25') + op(R(.5, .62), tag(850, 594, '看不见', '#6d28d9', '#f5f3ff', 38)); },
    a26() { top = title('水蒸气会四处散开', '#6d28d9'); const k = R(.1, .8), sx = 524.4, sy = 294.6;
      const D = [[250, 175], [405, 148], [585, 152], [775, 145], [975, 170], [1105, 260], [1035, 378], [870, 286], [705, 312], [650, 472], [568, 224], [945, 245]];
      const fly = D.map(([tx, ty], i) => { const q = ease(clamp(k * 1.35 - i * .03)); return op(q, mol(mix(sx, tx, q) + Math.sin(t / 460 + i * 1.9) * 10 * q, mix(sy, ty, q) + Math.cos(t / 420 + i * 2.3) * 8 * q, 1)); }).join('');
      return room(560) + kettle(330, 480, .9, .5, { fire: 1, boil: 1 }) + fly + op(R(.75, .88), tag(860, 470, '气态', '#6d28d9', '#f5f3ff', 48)); },
    a27() { const lv = mix(.92, .46, R(.1, .7)); top = title('原来水变成水蒸气飞走了', BLUE);
      const P = [[560, 470 - 212 * lv], [608, 300], [706, 316], [815, 237], [975, 136]];
      const fly = [0, 1, 2, 3, 4].map(i => { const q = ((t / 2500) + i / 5) % 1, w = q * 4, j = Math.min(3, Math.floor(w)), f = w - j; return op(Math.min(1, q * 6, (1 - q) * 6), mol(mix(P[j][0], P[j + 1][0], f), mix(P[j][1], P[j + 1][1], f), .6)); }).join('');
      return room(560) + kettle(560, 480, 1.18, lv, { old: 1, fire: 1, boil: 1, fog: 1 }) + fly; },
    // ---- 6 白气是谁 ----
    a28() { top = title('白气就是水蒸气吗？', ORANGE); const fk = R(0, .3);
      const note = at(mix(1090, 900, fk), mix(150, 420, fk), `<rect x="-125" y="-52" width="250" height="104" rx="14" fill="#ffedd5" stroke="${ORANGE}" stroke-width="5"/><text x="0" y="2" text-anchor="middle" dominant-baseline="central" font-size="32" font-weight="900" fill="${ORANGE}">白气是什么？</text>`, mix(.64, 1.05, fk));
      return room(640) + kettle(330, 600, 1.75, .46, { stove: false, boil: 1, fog: 1 }) + note + op(R(.6, .74), quest(900, 285, 110)); },
    a29() { top = title('很烫，手不能碰', RED);
      const cross = `<path d="M892 338L988 434M988 338L892 434" stroke="${RED}" stroke-width="16" stroke-linecap="round"/>`;
      return room(560) + kettle(560, 480, 1.18, .46, { fire: 1, boil: 1, fog: 1 }) + op(R(.35, .5), hand(940, 390, .75, 1)) + op(R(.55, .68), cross + tag(930, 510, '离远一点', RED, '#fef2f2', 34)); },
    a30() { top = title('紧挨壶嘴的一小段，好像什么也没有', GREEN); const s = 2.3, X = 60, Y = 690, gx = X + 240 * s, gy = Y - 222 * s;
      return room(690) + kettle(X, Y, s, .3, { stove: false, boil: 1, fog: 1 }) + `<ellipse cx="${n1(gx)}" cy="${n1(gy)}" rx="66" ry="54" transform="rotate(-32 ${n1(gx)} ${n1(gy)})" fill="none" stroke="#16a34a" stroke-width="8" stroke-dasharray="16 11"/>` + op(R(.62, .76), tag(gx + 300, gy + 210, '这里是水蒸气，看不见', GREEN, '#f0fdf4', 36) + arrow(gx + 170, gy + 172, gx + 62, gy + 62, '#16a34a', 9)); },
    a31() { const k = R(.3, .8); top = title('碰到冷一些的空气，又聚到一起', BLUE);
      const T = [[0, -20], [-24, 12], [24, 12], [0, 44], [-32, 44], [32, 44]], S0 = [[-250, -105], [-300, 20], [-150, -90], [-230, 150], [-110, 90], [-60, -115]];
      return `<rect x="-400" y="0" width="2080" height="720" fill="#eaf5fb"/><rect x="-400" y="0" width="860" height="720" fill="#fff1dc"/>` + txt(330, 125, '热', 40, ORANGE) + txt(850, 125, '冷一些', 40, BLUE) + arrow(420, 560, 720, 560, BLUE, 12) + at(mix(560, 850, k), 350, op(clamp(k * 4 - 3), drop(0, 0, 1.9)) + T.map(([a, b], i) => { const w = (1 - k) * 22; return mol(mix(S0[i][0], a * 1.9, k) + Math.sin(t / 190 + i * 2) * w, mix(S0[i][1], b * 1.9, k) + Math.cos(t / 170 + i * 3) * w, 1.18); }).join('')) + op(R(.84, .94), tag(850, 556, '一颗很小的水滴', BLUE, '#f0f9ff', 36)); },
    a32() { const k = R(.1, .7), s = mix(1.5, .16, k), n0 = 46; top = title('很多小水滴，就是白气', BLUE);
      return `<rect x="-400" y="0" width="2080" height="720" fill="#dcebf4"/>` + op(clamp(k * 2.4 - 1.4), at(640, 340, [[-130, 30, 100], [-30, -30, 130], [100, 10, 118], [190, 50, 80], [20, 60, 120]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#fff" opacity=".8"/>`).join(''))) +
        Array.from({ length: n0 }, (_, i) => { const a = i * 2.4, r = Math.sqrt(i) * 34, sp = mix(7.5, 1, k); return drop(640 + Math.cos(a) * r * sp + Math.sin(t / 500 + i) * 5, 350 + Math.sin(a) * r * .62 * sp + Math.cos(t / 450 + i) * 5, s); }).join('') + op(R(.76, .88), tag(640, 566, '白气 = 很多很多小水滴', BLUE, '#f0f9ff', 40)); },
    a33() { top = title('白气是小水滴', GREEN); const s = 2.3, X = 60, Y = 690, gx = X + 240 * s, gy = Y - 222 * s;
      return room(690) + kettle(X, Y, s, .3, { stove: false, boil: 1, fog: 1 }) +
        op(R(.3, .44), `<ellipse cx="${n1(gx)}" cy="${n1(gy)}" rx="66" ry="54" transform="rotate(-32 ${n1(gx)} ${n1(gy)})" fill="none" stroke="#16a34a" stroke-width="8" stroke-dasharray="16 11"/>` + tag(gx + 300, gy + 210, '水蒸气，看不见', GREEN, '#f0fdf4', 34) + arrow(gx + 170, gy + 172, gx + 62, gy + 62, '#16a34a', 9)) +
        op(R(.65, .79), tag(1000, 240, '小水滴，看得见', BLUE, '#f0f9ff', 34) + arrow(882, 212, 796, 152, BLUE, 9)); },
    // ---- 7 温度说了算 ----
    a34() { top = title('温度让水换样子', RED); const c = mix(-10, 110, R(.1, .88)), WA = ['#7dd3fc', '#e0f2fe', '#7dd3fc'];
      const guide = `<path d="M406 468H1020M406 193H1020" stroke="#cbd5e1" stroke-width="4" stroke-dasharray="10 8"/>`;
      const iceOn = c <= 5 ? 1 : .42, wOn = c > 5 && c < 99 ? 1 : c >= 99 ? .42 : .24, gOn = c >= 99 ? 1 : .24;
      return room(560) + th100(330, 540, c, 400, { lit: c >= 99.5 ? 100 : c <= .5 ? 0 : -1 }) + guide +
        op(iceOn, iceBlock(660, 530, 68, 60, 8) + tag(830, 530, '冰　固态', BLUE, '#f0f9ff', 30)) +
        op(wOn, iceCup(660, 336, .66, 0, 0, WA) + tag(830, 336, '水　液态', BLUE, '#f0f9ff', 30)) +
        op(gOn, vessel('sq', 660, 190, 72, 68, 0, '', { lid: 1 }) + tag(830, 156, '水蒸气　气态', '#6d28d9', '#f5f3ff', 30)); },
    a35() { const c = mix(20, 0, R(.12, .42)), f = R(.55, .95); top = title('水冷到 0℃，再放热，就结冰', BLUE);
      return freezer() + iceCup(440, 390, 1.7, f, 0, ['#7dd3fc', '#e0f2fe', '#7dd3fc']) + th100(830, 520, c, 400, { lit: c < .5 ? 0 : -1 }) + op(R(.5, .6), heatRun([[340, 330, 250, 190], [540, 330, 640, 190]], 1900, .95)) + op(R(.9, .97), tag(440, 562, '结冰了', BLUE, '#f0f9ff', 38)); },
    a36() { const c = mix(-10, 0, R(0, .35)), WA = ['#7dd3fc', '#e0f2fe', '#7dd3fc']; top = title('冰到 0℃，再吸热，就化成水', RED);
      return room() + iceCup(440, 390, 1.7, 1 - R(.5, .95), 0, WA) + th100(830, 520, c, 400, { lit: c >= -.5 ? 0 : -1 }) + op(R(.4, .52), heatRun([[250, 190, 340, 330], [640, 190, 540, 330]], 1900, .95)) + op(R(.9, .97), tag(440, 562, '化成水了', BLUE, '#f0f9ff', 38)); },
    a37() { const c = mix(60, 100, R(.05, .4)), b = R(.55, .7); top = title('烧到 100℃，再加热，就沸腾', RED);
      return room(560) + kettle(420, 480, 1.12, mix(.72, .52, R(.6, 1)), { fire: 1, boil: b, fog: b }) + th100(925, 540, c, 400, { lit: c > 99.5 ? 100 : -1 }) + op(R(.45, .55), heatRun([[215, 560, 320, 440], [625, 560, 530, 450]], 1700, .9)); },
    a38() { top = title('不烧开，就不会变吗？', ORANGE);
      const shirt = (col) => `<path d="M460 220L400 264L426 306L460 286V420H580V286L614 306L640 264L580 220Q520 250 460 220Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
      const d1 = ((t / 1200) % 1), d2 = ((t / 1200 + .5) % 1);
      const drops = `<path transform="translate(490,${n1(426 + d1 * 68)})" d="M0 -12C9 2 11 7 11 11A11 11 0 0 1 -11 11C-11 7 -9 2 0 -12Z" fill="#38bdf8" stroke="${BLUE}" stroke-width="3" opacity="${(1 - d1 * .5).toFixed(2)}"/>` +
        `<path transform="translate(550,${n1(426 + d2 * 68)})" d="M0 -12C9 2 11 7 11 11A11 11 0 0 1 -11 11C-11 7 -9 2 0 -12Z" fill="#38bdf8" stroke="${BLUE}" stroke-width="3" opacity="${(1 - d2 * .5).toFixed(2)}"/>`;
      return room(560) + `<path d="M210 198Q520 222 830 198" fill="none" stroke="#8b5a2b" stroke-width="6" stroke-linecap="round"/>` + shirt('#38bdf8') + `<rect x="472" y="194" width="12" height="34" rx="4" fill="#b9772a" stroke="${INK}" stroke-width="3"/><rect x="556" y="194" width="12" height="34" rx="4" fill="#b9772a" stroke="${INK}" stroke-width="3"/>` + drops + tag(960, 150, '25℃', ORANGE, '#fff7ed', 36) + op(R(.5, .64), quest(930, 340, 120)); },
    a39() { top = title('也会变，只是慢一些', GREEN); const k = R(.1, .7);
      const rC = Math.round(mix(56, 224, k)), gC = Math.round(mix(189, 242, k)), bC = Math.round(mix(248, 254, k));
      const shirt = (col) => `<path d="M460 220L400 264L426 306L460 286V420H580V286L614 306L640 264L580 220Q520 250 460 220Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
      const d1 = ((t / 1200) % 1), d2 = ((t / 1200 + .5) % 1);
      const drops = op(1 - clamp(k * 2.5), `<path transform="translate(490,${n1(426 + d1 * 68)})" d="M0 -12C9 2 11 7 11 11A11 11 0 0 1 -11 11C-11 7 -9 2 0 -12Z" fill="#38bdf8" stroke="${BLUE}" stroke-width="3"/>` + `<path transform="translate(550,${n1(426 + d2 * 68)})" d="M0 -12C9 2 11 7 11 11A11 11 0 0 1 -11 11C-11 7 -9 2 0 -12Z" fill="#38bdf8" stroke="${BLUE}" stroke-width="3"/>`);
      const fly = [0, 1, 2, 3].map(i => { const q = ((t / 2600) + i / 4) % 1; return op(Math.min(1, q * 5, (1 - q) * 5), mol(475 + i * 32 + q * 46, 310 - q * 160, .65)); }).join('');
      return room(560) + `<path d="M210 198Q520 222 830 198" fill="none" stroke="#8b5a2b" stroke-width="6" stroke-linecap="round"/>` + shirt(`rgb(${rC},${gC},${bC})`) + `<rect x="472" y="194" width="12" height="34" rx="4" fill="#b9772a" stroke="${INK}" stroke-width="3"/><rect x="556" y="194" width="12" height="34" rx="4" fill="#b9772a" stroke="${INK}" stroke-width="3"/>` + drops + fly + tag(960, 150, '25℃', ORANGE, '#fff7ed', 36) + op(R(.75, .88), tag(880, 490, '第三课再讲', GREEN, '#f0fdf4', 36)); },
    // ---- 8 总复习 ----
    a40() { return SC.sum(1); },
    a41() { return SC.sum(2); },
    a42() { return SC.sum(3); },
    a43() { return SC.sum(4); },
    // 三格图：n = 说到第几格
    sum(n) { top = title(n < 4 ? '水的三种样子' : '样子变了，水分子没有变', INK);
      const one = (i, x, col, name, art, kind, foot) => op(n >= i ? 1 : .25, `<rect x="${x - 142}" y="104" width="284" height="${n === 4 ? 424 : 480}" rx="26" fill="#fffefb" stroke="${n === i || n === 4 ? col : '#d6c4a8'}" stroke-width="${n === i || n === 4 ? 10 : 4}"/>` + txt(x, 142, name, 34, col) + art + lensC(x, 398, 104, at(0, 0, mols(kind, null, 0, kind === 'gas' ? 340 : 300, kind === 'gas' ? 340 : 290), .58), 'sum' + i) + (n === 4 ? '' : txt(x, 548, foot, 28, INK)));
      return room() + one(1, 335, BLUE, '冰　固态', iceBlock(335, 224, 92, 84, 8), 'solid', '手拉手，原地抖') + one(2, 640, '#0e7490', '水　液态', iceCup(640, 226, .62, 0, 0, ['#7dd3fc', '#e0f2fe', '#7dd3fc']), 'liquid', '挤在一起，滑来滑去') + one(3, 945, '#6d28d9', '水蒸气　气态', vessel('sq', 945, 276, 96, 92, 0, '', { lid: 1 }), 'gas', '离得很远，到处飞') + (n === 4 ? op(R(.3, .5), tag(640, 570, '它们都是水', '#0f766e', '#f0fdfa', 44)) : ''); },
    a44() { const off = lp >= .55 ? 1 : 0, hk = R(.15, .5); top = title('水开了，就关火', GREEN);
      return room(560) + kettle(560, 480, 1.18, .46, { fire: off ? 0 : 1, boil: off ? 0 : 1, fog: 1 - R(.6, 1) }) + op(R(.15, .3), at(mix(820, 690, hk), 542, hand(0, 0, .62, -1), 1, -78)); }
  };
