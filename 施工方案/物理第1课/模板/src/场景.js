  // ================= 44 句台词，一句一幅画。名字就是台词编号 =================
  // 每个函数返回这一幅的画，并设好 top（上面的标题）。可以用的画具见 说明/画具说明.md
  const SC = {
    // ---- 1 水去哪了 ----
    a01() { top = title('满满一壶水，怎么只剩半壶？', ORANGE);
      return room(560) + kettle(560, 480, 1.18, .46, { old: 1, fire: 1, boil: 1, fog: 1 }) + op(R(.45, .6), tag(858, 306, '原来的水', RED, '#fef2f2', 32) + arrow(780, 300, 726, 284, RED, 7)); },
    a02() { return TODO('a02'); },
    a03() { return TODO('a03'); },
    a04() { const lv = mix(.92, .46, R(.1, .95)); top = title('水换了样子，从壶嘴跑出去了', BLUE);
      return room(560) + kettle(560, 480, 1.18, lv, { old: 1, fire: 1, boil: 1, fog: 1 }) + [0, 1, 2].map(i => { const k = ((t / 2400) + i / 3) % 1, P = [[560, 470 - 212 * lv], [600, 290], [700, 330], [816, 236], [960, 150]], q = k * 4, j = Math.min(3, Math.floor(q)), f = q - j; return op(Math.min(1, k * 6, (1 - k) * 6), `<circle cx="${n1(mix(P[j][0], P[j + 1][0], f))}" cy="${n1(mix(P[j][1], P[j + 1][1], f))}" r="15" fill="#0284c7" stroke="#fff" stroke-width="5"/>`); }).join(''); },
    a05() { top = title('白气，就是水蒸气吗？', ORANGE);
      return room(583) + kettle(560, 590, 1.4, .46, { stove: false, boil: 1, fog: 1 }) + op(R(.5, .65), quest(980, 430, 130)); },
    a06() { return TODO('a06'); },
    // ---- 2 硬硬的冰 ----
    a07() { top = title('同一块冰，放进两个盘子', BLUE); const k = R(.5, .78), x = mix(430, 850, k), y = 430 - 150 * Math.sin(k * Math.PI);
      return room() + `<path d="M300 440H560L600 510H260Z" fill="#fffefb" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M322 452H538L562 496H298Z" fill="#eef4f8"/><ellipse cx="850" cy="476" rx="172" ry="40" fill="#fffefb" stroke="${INK}" stroke-width="6"/><ellipse cx="850" cy="474" rx="130" ry="26" fill="#eef4f8"/>` +
        iceBlock(x, y - 30 + (k > 0 ? 0 : -190 * (1 - R(0, .22))), 150, 136, 12) + tag(430, 560, '方盘子', BLUE, '#f0f9ff', 32) + tag(850, 560, '圆盘子', BLUE, '#f0f9ff', 32); },
    a08() { return TODO('a08'); },
    a09() { return TODO('a09'); },
    // ---- 3 会流的水 ----
    a10() { return TODO('a10'); },
    a11() { const a = R(.08, .42), b = R(.56, .9), f = b > 0 ? 1 : 0, X = f ? 850 : 430, k = f ? b : a, on = k > .02 && k < .98; top = title('倒进什么杯子，就是什么形状', BLUE);
      return room() + vessel('sq', 430, 520, 200, 220, .7 * a) + vessel('rd', 850, 520, 250, 220, .7 * b) + (on ? `<path d="M${X - 6} 176C${X} 190 ${X} 200 ${X} 224V${n1(510 - 136 * k)}" fill="none" stroke="#38bdf8" stroke-width="16" stroke-linecap="round"/>` : '') +
        at(X - 74, 158, iceCup(0, 0, .72, 0, on ? 62 : 20, ['#7dd3fc', '#e0f2fe', '#7dd3fc'])) + op(R(.36, .44), tag(430, 566, '方的', BLUE, '#f0f9ff', 34)) + op(R(.88, .95), tag(850, 566, '圆的', BLUE, '#f0f9ff', 34)); },
    a12() { return TODO('a12'); },
    a13() { return TODO('a13'); },
    // ---- 4 钻进水里看 ----
    a14() { const k = R(.1, .75); top = title('一滴水里面有什么？', BLUE);
      return room(640) + op(1 - clamp(k * 3 - 2), drop(640, 330, mix(.5, 3.1, k))) + op(clamp(k * 3 - 2), lensC(640, 336, 218, `<rect x="-230" y="-230" width="460" height="460" fill="#dff4fe"/>` + at(0, 0, mols('liquid', null, 0, 330, 330)) , 'a14')) + op(R(.8, .92), tag(640, 580, '很多很多水分子', BLUE, '#f0f9ff', 36)); },
    a15() { return TODO('a15'); },
    a16() { const k = R(.42, .85); top = title('放大一亿倍，才和葡萄差不多大', BLUE);
      return room() + at(850, 420, `<path d="M0 -78Q6 -116 34 -130" fill="none" stroke="#7a5230" stroke-width="10" stroke-linecap="round"/><circle r="80" fill="#8b5cf6" stroke="${INK}" stroke-width="6"/><path d="M-44 -30Q-32 -54 -8 -58" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".8"/>`) + tag(850, 556, '一颗葡萄', '#6d28d9', '#f5f3ff', 32) +
        mol(430, 420, mix(.02, 3.75, k)) + op(1 - clamp(k * 5), `<circle cx="430" cy="420" r="70" fill="none" stroke="#8b5a2b" stroke-width="6" stroke-dasharray="12 10"/>` + txt(430, 310, '看不见', 34, '#6f5f50')) + tag(430, 556, '一个水分子', BLUE, '#f0f9ff', 32) + op(R(.42, .55), arrow(566, 420, 706, 420, ORANGE, 12) + tag(640, 250, '放大一亿倍', ORANGE, '#fff7ed', 40)); },
    a17() { top = title('冰里面：手拉着手，排整齐', BLUE);
      return room(560) + iceBlock(360, 456, 190, 176, 14) + link(372, 430, 26, 790, 336, 214) + lensC(790, 336, 214, mols('solid', null, 0, 300, 300), 'a17') + op(R(.35, .5), tag(360, 250, '冰', BLUE, '#f0f9ff', 46)); },
    a18() { top = title('水里面：挤在一起，滑来滑去', BLUE);
      return room(560) + iceCup(360, 440, 1.25, 0, 0, ['#7dd3fc', '#e0f2fe', '#7dd3fc']) + link(366, 480, 26, 790, 336, 214) + lensC(790, 336, 214, `<path d="M-230 ${n1(mix(-120, 58, R(0, .4)))}H230V230H-230Z" fill="#dff4fe"/>` + mols('solid', 'liquid', R(0, .4), 300, 330), 'a18') + op(R(.35, .5), tag(360, 250, '水', BLUE, '#f0f9ff', 46)); },
    a19() { return TODO('a19'); },
    a20() { return TODO('a20'); },
    // ---- 5 看不见的水蒸气 ----
    a21() { const k = R(.2, .95); top = title('水越热，水分子动得越快', RED);
      return room(560) + kettle(330, 480, .86, .7, { fire: 1, boil: k > .8 ? .4 : 0 }) + at(200, 0, th100(400, 520, mix(20, 80, k), 400)) + link(330, 420, 24, 944, 330, 168) + lensC(944, 330, 168, `<path d="M-230 42H230V230H-230Z" fill="#dff4fe"/>` + at(0, 0, mols('liquid', null, 0, 260, 300, (t + 11000 * lp * lp) / t), .94), 'a21') + op(k, [[-60, 26], [48, 20], [-4, 12]].map(([a, b], i) => `<path d="M${944 + a} ${330 + b - 20}q8 -12 0 -24" fill="none" stroke="${ORANGE}" stroke-width="6" stroke-linecap="round"/>`).join('')); },
    a22() { const k = R(0, .35); top = title('一百摄氏度，水沸腾了', RED);
      return room(560) + kettle(420, 480, 1.12, .62, { fire: 1, boil: 1, fog: 1 }) + th100(925, 540, mix(80, 100, k), 400, { lit: k > .97 ? 100 : -1 }) + op(R(.72, .84), tag(420, 172, '沸腾', RED, '#fef2f2', 44)); },
    a23() { return TODO('a23'); },
    a24() { return TODO('a24'); },
    a25() { top = title('水蒸气里：离得很远，到处乱飞', '#6d28d9');
      return room(560) + kettle(420, 490, .95, .5, { fire: 1, boil: 1, fog: 1 }) + link(636, 283, 18, 890, 350, 190) + lensC(890, 350, 190, at(0, 0, mols('gas', null, 0, 330, 330, 1)), 'a25') + op(R(.5, .62), tag(890, 580, '看不见', '#6d28d9', '#f5f3ff', 38)); },
    a26() { return TODO('a26'); },
    a27() { return TODO('a27'); },
    // ---- 6 白气是谁 ----
    a28() { return TODO('a28'); },
    a29() { return TODO('a29'); },
    a30() { top = title('紧挨壶嘴的一小段，好像什么也没有', GREEN); const s = 1.6, X = 555, Y = 600, gx = X + 240 * s, gy = Y - 222 * s;
      return room(593) + kettle(X, Y, s, .3, { stove: false, boil: 1, fog: 1 }) + `<ellipse cx="${n1(gx)}" cy="${n1(gy)}" rx="48" ry="40" transform="rotate(-32 ${n1(gx)} ${n1(gy)})" fill="none" stroke="#16a34a" stroke-width="7" stroke-dasharray="13 9"/>` + op(R(.62, .76), tag(1075, 400, '这里是水蒸气，看不见', GREEN, '#f0fdf4', 30) + arrow(985, 364, 957, 298, '#16a34a', 8)); },
    a31() { const k = R(.3, .8); top = title('碰到冷一些的空气，又聚到一起', BLUE);
      const T = [[0, -20], [-24, 12], [24, 12], [0, 44], [-32, 44], [32, 44]], S0 = [[-250, -105], [-300, 20], [-150, -90], [-230, 150], [-110, 90], [-60, -115]];
      return `<rect x="-400" y="0" width="2080" height="720" fill="#eaf5fb"/><rect x="-400" y="0" width="860" height="720" fill="#fff1dc"/>` + txt(330, 125, '热', 40, ORANGE) + txt(850, 125, '冷一些', 40, BLUE) + arrow(420, 560, 720, 560, BLUE, 12) + at(mix(560, 850, k), 350, op(clamp(k * 4 - 3), drop(0, 0, 1.9)) + T.map(([a, b], i) => { const w = (1 - k) * 22; return mol(mix(S0[i][0], a * 1.9, k) + Math.sin(t / 190 + i * 2) * w, mix(S0[i][1], b * 1.9, k) + Math.cos(t / 170 + i * 3) * w, 1.18); }).join('')) + op(R(.84, .94), tag(850, 556, '一颗很小的水滴', BLUE, '#f0f9ff', 36)); },
    a32() { const k = R(.1, .7), s = mix(1.5, .16, k), n0 = 46; top = title('很多小水滴，就是白气', BLUE);
      return `<rect x="-400" y="0" width="2080" height="720" fill="#dcebf4"/>` + op(clamp(k * 2.4 - 1.4), at(640, 340, [[-130, 30, 100], [-30, -30, 130], [100, 10, 118], [190, 50, 80], [20, 60, 120]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#fff" opacity=".8"/>`).join(''))) +
        Array.from({ length: n0 }, (_, i) => { const a = i * 2.4, r = Math.sqrt(i) * 34, sp = mix(7.5, 1, k); return drop(640 + Math.cos(a) * r * sp + Math.sin(t / 500 + i) * 5, 350 + Math.sin(a) * r * .62 * sp + Math.cos(t / 450 + i) * 5, s); }).join('') + op(R(.76, .88), tag(640, 566, '白气 = 很多很多小水滴', BLUE, '#f0f9ff', 40)); },
    a33() { return TODO('a33'); },
    // ---- 7 温度说了算 ----
    a34() { return TODO('a34'); },
    a35() { const c = mix(20, 0, R(.12, .42)), f = R(.55, .95); top = title('水冷到 0℃，再放热，就结冰', BLUE);
      return freezer() + iceCup(440, 390, 1.7, f, 0, ['#7dd3fc', '#e0f2fe', '#7dd3fc']) + th100(830, 520, c, 400, { lit: c < .5 ? 0 : -1 }) + op(R(.5, .6), heatRun([[340, 330, 250, 190], [540, 330, 640, 190]], 1900, .95)) + op(R(.9, .97), tag(440, 562, '结冰了', BLUE, '#f0f9ff', 38)); },
    a36() { return TODO('a36'); },
    a37() { const c = mix(60, 100, R(.05, .4)), b = R(.55, .7); top = title('烧到 100℃，再加热，就沸腾', RED);
      return room(560) + kettle(420, 480, 1.12, mix(.72, .52, R(.6, 1)), { fire: 1, boil: b, fog: b }) + th100(925, 540, c, 400, { lit: c > 99.5 ? 100 : -1 }) + op(R(.45, .55), heatRun([[215, 560, 320, 440], [625, 560, 530, 450]], 1700, .9)); },
    a38() { return TODO('a38'); },
    a39() { return TODO('a39'); },
    // ---- 8 总复习 ----
    a40() { return SC.sum(1); },
    a41() { return SC.sum(2); },
    a42() { return SC.sum(3); },
    a43() { return SC.sum(4); },
    // 三格图：n = 说到第几格
    sum(n) { top = title(n < 4 ? '水的三种样子' : '样子变了，水分子没有变', INK);
      const one = (i, x, col, name, art, kind, foot) => op(n >= i ? 1 : .25, `<rect x="${x - 142}" y="104" width="284" height="${n === 4 ? 424 : 480}" rx="26" fill="#fffefb" stroke="${n === i || n === 4 ? col : '#d6c4a8'}" stroke-width="${n === i || n === 4 ? 10 : 4}"/>` + txt(x, 142, name, 34, col) + art + lensC(x, 398, 104, at(0, 0, mols(kind, null, 0, kind === 'gas' ? 340 : 300, kind === 'gas' ? 340 : 290), .58), 'sum' + i) + (n === 4 ? '' : txt(x, 548, foot, 28, INK)));
      return room() + one(1, 335, BLUE, '冰　固态', iceBlock(335, 224, 92, 84, 8), 'solid', '手拉手，原地抖') + one(2, 640, '#0e7490', '水　液态', iceCup(640, 226, .62, 0, 0, ['#7dd3fc', '#e0f2fe', '#7dd3fc']), 'liquid', '挤在一起，滑来滑去') + one(3, 945, '#6d28d9', '水蒸气　气态', vessel('sq', 945, 276, 96, 92, 0, '', { lid: 1 }), 'gas', '离得很远，到处飞') + (n === 4 ? op(R(.3, .5), tag(640, 570, '它们都是水', '#0f766e', '#f0fdfa', 44)) : ''); },
    a44() { return TODO('a44'); }
  };
