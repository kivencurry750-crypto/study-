  // ================= 44 句台词，一句一幅画。名字就是台词编号 =================
  // 每个函数返回这一幅的画，并设好 top（上面的标题）。可以用的画具见 说明/画具说明.md
  const FULL = .9, HALF = .46;                                              // 满满一壶（正好到“原来的水”那条虚线）、半壶
  const late = (a, s, b = '') => lp >= a ? op(clamp((lp - a) / .06), s) : b;   // 标题等说到了才换
  // 墙上的钟：k 从 0 到 1，长针转 turns 圈，表示过了很久
  const wallClock = (x, y, k, turns = 3) => at(x, y, `<circle r="56" fill="#fffefb" stroke="${INK}" stroke-width="7"/><path d="M0 -46V-37M46 0H37M0 46V37M-46 0H-37" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` + at(0, 0, `<path d="M0 0V-24" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`, 1, 60 + k * turns * 30) + at(0, 0, `<path d="M0 0V-37" stroke="${RED}" stroke-width="6" stroke-linecap="round"/>`, 1, k * turns * 360) + `<circle r="6" fill="${INK}"/>`);
  const SC = {
    // ---- 1 水去哪了 ----
    // a01 录音中间加长了停顿（声音/a01.wav）：0.52 前说“满满一壶水”，0.52~0.78 停顿，0.78 后说“怎么只剩半壶了”
    a01() { const k = R(.5, .8); top = late(.8, title('满满一壶水，怎么只剩半壶？', ORANGE), title('满满一壶水', BLUE));
      return room(560) + wallClock(320, 190, k) + kettle(560, 480, 1.18, mix(FULL, HALF, k), { old: clamp(k * 8), fire: 1, boil: 1, fog: 1 }) + op(R(.8, .88), tag(858, 306, '原来的水', RED, '#fef2f2', 32) + arrow(780, 300, 726, 284, RED, 7)); },
    a02() { top = late(.8, title('水没有漏掉', GREEN), title('水去哪儿了？', ORANGE));
      return room(560) + kettle(560, 480, 1.18, .46, { old: 1, fire: 1, boil: 1, fog: 1 }) +
        op(R(.35, .45), `<ellipse cx="560" cy="468" rx="186" ry="22" fill="none" stroke="#16a34a" stroke-width="7" stroke-dasharray="14 10"/>` + tick(790, 470) + tag(930, 420, '壶底没有洞', GREEN, '#f0fdf4', 32)) +
        op(R(.6, .7), tick(790, 590) + tag(930, 590, '桌上是干的', GREEN, '#f0fdf4', 32)); },
    a03() { top = title('是谁把水喝了？', ORANGE);
      return room(560) + kettle(560, 480, 1.18, .46, { old: 1, fire: 1, boil: 1, fog: 1 }) + glass(930, 556, 120, 130, 0, '#7dd3fc') + op(R(.4, .52), quest(930, 360)); },
    a04() { const bk = R(.02, .28), dn = R(.34, .95), lv = mix(mix(HALF, FULL, bk), HALF, dn); top = late(.34, title('水换了样子，从壶嘴跑出去了', BLUE), title('倒回去，再看一遍', ORANGE));
      return room(560) + wallClock(320, 190, 1 - bk + dn) + kettle(560, 480, 1.18, lv, { old: 1, fire: 1, boil: 1, fog: 1 }) + (lp < .34 ? [] : [0, 1, 2]).map(i => { const k = ((t / 2400) + i / 3) % 1, P = [[560, 470 - 212 * lv], [600, 290], [700, 330], [816, 236], [960, 150]], q = k * 4, j = Math.min(3, Math.floor(q)), f = q - j; return op(Math.min(1, k * 6, (1 - k) * 6), `<circle cx="${n1(mix(P[j][0], P[j + 1][0], f))}" cy="${n1(mix(P[j][1], P[j + 1][1], f))}" r="15" fill="#0284c7" stroke="#fff" stroke-width="5"/>`); }).join(''); },
    a05() { top = title('白气，就是水蒸气吗？', ORANGE);
      return room(583) + kettle(560, 590, 1.4, .46, { stove: false, boil: 1, fog: 1 }) + op(R(.6, .7), quest(980, 430, 130)); },
    a06() { top = title('水有几种样子？', BLUE); const k = R(0, .35), nx = mix(640, 1090, k), ny = mix(330, 150, k), ns = mix(1.12, .72, k);
      return room() + [[400, .6], [640, .7], [880, .8]].map(([x, s]) => op(R(s, s + .1), `<rect x="${x - 100}" y="200" width="200" height="260" rx="22" fill="#fffefb" stroke="#8b5a2b" stroke-width="5" stroke-dasharray="14 10"/>` + txt(x + 8, 336, '？', 90, ORANGE))).join('') +
        at(nx, ny, `<rect x="-150" y="-44" width="300" height="88" rx="16" fill="#fff7ed" stroke="${ORANGE}" stroke-width="6"/>` + txt(0, 2, '白气是什么？', 36, ORANGE), ns); },
    // ---- 2 硬硬的冰 ----
    a07() { top = title('同一块冰，放进两个盘子', BLUE); const k = R(.78, .97), x = mix(430, 850, k), y = 430 - 150 * Math.sin(k * Math.PI);
      return room() + `<path d="M300 440H560L600 510H260Z" fill="#fffefb" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M322 452H538L562 496H298Z" fill="#eef4f8"/><ellipse cx="850" cy="476" rx="172" ry="40" fill="#fffefb" stroke="${INK}" stroke-width="6"/><ellipse cx="850" cy="474" rx="130" ry="26" fill="#eef4f8"/>` +
        iceBlock(x, y - 30 + (k > 0 ? 0 : -170 * (1 - R(.5, .7))), 150, 136, 12) + tag(430, 560, '方盘子', BLUE, '#f0f9ff', 32) + tag(850, 560, '圆盘子', BLUE, '#f0f9ff', 32); },
    a08() { top = title('冰的样子没有变', BLUE);
      return room() + `<path d="M300 440H560L600 510H260Z" fill="#fffefb" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M322 452H538L562 496H298Z" fill="#eef4f8"/><ellipse cx="850" cy="476" rx="172" ry="40" fill="#fffefb" stroke="${INK}" stroke-width="6"/><ellipse cx="850" cy="474" rx="130" ry="26" fill="#eef4f8"/>` +
        iceBlock(430, 400, 150, 136, 12) + iceBlock(850, 400, 150, 136, 12) + tag(430, 560, '方盘子', BLUE, '#f0f9ff', 32) + tag(850, 560, '圆盘子', BLUE, '#f0f9ff', 32) +
        op(R(.2, .32), [430, 850].map(x => `<rect x="${x - 88}" y="284" width="226" height="198" rx="16" fill="none" stroke="${RED}" stroke-width="6" stroke-dasharray="14 10"/>`).join('')) +
        op(R(.6, .72), tag(640, 330, '一样', GREEN, '#f0fdf4', 40)); },
    a09() { top = title('冰有自己的形状', BLUE);
      return room() + iceCup(640, 380, 1.7, 1, tilt(), ['#7dd3fc', '#e0f2fe', '#7dd3fc']) + op(R(.82, .9), tag(930, 300, '固态', BLUE, '#f0f9ff', 48)); },
    // ---- 3 会流的水 ----
    a10() { top = title('冰慢慢化成水', BLUE); const k = R(.42, .97), s = 1 - k, lv = 502 - 194 * (.55 * k);
      return room() + glass(640, 510, 240, 220, .55 * k, '#7dd3fc', s > .04 ? iceBlock(598, mix(466, lv, k), 74 * s, 68 * s, 8 * s, -8) + iceBlock(684, mix(470, lv + 4, k), 66 * s, 60 * s, 8 * s, 10) : '') + tag(340, 540, '屋里', '#6f5f50', '#fffaf0', 34); },
    a11() { const a = R(.08, .34), b = R(.58, .82), f = b > 0 ? 1 : 0, X = f ? 850 : 430, k = f ? b : a, on = k > .02 && k < .98; top = title('倒进什么杯子，就是什么形状', BLUE);
      return room() + vessel('sq', 430, 520, 200, 220, .7 * a) + vessel('rd', 850, 520, 250, 220, .7 * b) + (on ? `<path d="M${X - 6} 176C${X} 190 ${X} 200 ${X} 224V${n1(510 - 136 * k)}" fill="none" stroke="#38bdf8" stroke-width="16" stroke-linecap="round"/>` : '') +
        at(X - 74, 158, iceCup(0, 0, .72, 0, on ? 62 : 20, ['#7dd3fc', '#e0f2fe', '#7dd3fc'])) + op(R(.36, .44), tag(430, 566, '方的', BLUE, '#f0f9ff', 34)) + op(R(.82, .9), tag(850, 566, '圆的', BLUE, '#f0f9ff', 34)); },
    a12() { top = title('水没有自己的形状', BLUE);
      return room() + iceCup(640, 380, 1.7, 0, tilt(), ['#7dd3fc', '#e0f2fe', '#7dd3fc']) + op(R(.84, .92), tag(930, 300, '液态', BLUE, '#f0f9ff', 48)); },
    a13() { top = title('它们是同一种东西吗？', ORANGE);
      return room() + iceBlock(400, 400, 170, 158, 12) + iceCup(880, 410, 1.2, 0, 0, ['#7dd3fc', '#e0f2fe', '#7dd3fc']) + tag(400, 540, '冰', BLUE, '#f0f9ff', 36) + tag(880, 540, '水', BLUE, '#f0f9ff', 36) + op(R(.6, .7), quest(690, 380, 130)); },
    // ---- 4 钻进水里看 ----
    a14() { const k = R(.1, .75); top = title('一滴水里面有什么？', BLUE);
      return room(640) + op(1 - clamp(k * 3 - 2), drop(640, 330, mix(.5, 3.1, k))) + op(clamp(k * 3 - 2), lensC(640, 336, 218, `<rect x="-230" y="-230" width="460" height="460" fill="#dff4fe"/>` + at(0, 0, mols('liquid', null, 0, 330, 330)) , 'a14')) + op(R(.8, .92), tag(640, 580, '很多很多水分子', BLUE, '#f0f9ff', 36)); },
    a15() { top = title('水分子有多小？', ORANGE); const k = R(.1, .5), lx = mix(940, 560, k);
      return room(640) + drop(560, 370, 1.2) + lensC(lx, 360, 150, drop(560 - lx, 10, 1.7), 'a15', { grip: 1 }) + op(R(.6, .72), tag(400, 580, '还是看不到水分子', ORANGE, '#fff7ed', 36)); },
    a16() { const k = R(.5, .76); top = late(.72, title('放大一亿倍，才和葡萄差不多大', BLUE), title('水分子有多小？', ORANGE));
      return room() + op(R(.7, .78), at(850, 420, `<path d="M0 -78Q6 -116 34 -130" fill="none" stroke="#7a5230" stroke-width="10" stroke-linecap="round"/><circle r="80" fill="#8b5cf6" stroke="${INK}" stroke-width="6"/><path d="M-44 -30Q-32 -54 -8 -58" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".8"/>`) + tag(850, 556, '一颗葡萄', '#6d28d9', '#f5f3ff', 32) + arrow(566, 420, 706, 420, ORANGE, 12)) +
        mol(430, 420, mix(.02, 3.75, k)) + op(1 - clamp(k * 5), `<circle cx="430" cy="420" r="70" fill="none" stroke="#8b5a2b" stroke-width="6" stroke-dasharray="12 10"/>` + txt(430, 310, '看不见', 34, '#6f5f50')) + tag(430, 556, '一个水分子', BLUE, '#f0f9ff', 32) + op(R(.5, .58), tag(640, 250, '放大一亿倍', ORANGE, '#fff7ed', 40)); },
    a17() { top = title('冰里面：手拉着手，排整齐', BLUE);
      return room(560) + iceBlock(360, 456, 190, 176, 14) + link(372, 430, 26, 790, 336, 214) + lensC(790, 336, 214, mols('solid', null, 0, 300, 300), 'a17') + op(R(.05, .14), tag(360, 250, '冰', BLUE, '#f0f9ff', 46)); },
    a18() { top = title('水里面：挤在一起，滑来滑去', BLUE);
      return room(560) + iceCup(360, 440, 1.25, 0, 0, ['#7dd3fc', '#e0f2fe', '#7dd3fc']) + link(366, 480, 26, 790, 336, 214) + lensC(790, 336, 214, `<path d="M-230 ${n1(mix(-120, 58, R(0, .15)))}H230V230H-230Z" fill="#dff4fe"/>` + mols('solid', 'liquid', R(0, .15), 300, 330), 'a18') + op(R(.04, .13), tag(360, 250, '水', BLUE, '#f0f9ff', 46)); },
    a19() { top = title('里面都是水分子', BLUE);
      return room(560) + lensC(400, 320, 190, mols('solid', null, 0, 280, 280, 1, .92), 'a19a') +
        lensC(880, 320, 190, `<path d="M-210 46H210V210H-210Z" fill="#dff4fe"/>` + mols('liquid', null, 0, 280, 300, 1, .92), 'a19b') +
        tag(340, 558, '冰', BLUE, '#f0f9ff', 36) + op(R(.2, .32), tag(466, 558, '12 个', GREEN, '#f0fdf4', 34)) +
        tag(820, 558, '水', BLUE, '#f0f9ff', 36) + op(R(.64, .76), tag(946, 558, '12 个', GREEN, '#f0fdf4', 34)); },
    a20() { top = title('水分子没有变', GREEN);
      return room(560) + lensC(400, 320, 190, mols('solid', null, 0, 280, 280, 1, .92), 'a20a') +
        lensC(880, 320, 190, `<path d="M-210 46H210V210H-210Z" fill="#dff4fe"/>` + mols('liquid', null, 0, 280, 300, 1, .92), 'a20b') +
        op(R(.08, .2), mol(640, 320, 2)) + tag(340, 558, '冰', BLUE, '#f0f9ff', 34) + tag(940, 558, '水', BLUE, '#f0f9ff', 34) +
        op(R(.4, .5) * (1 - R(.7, .75)), tag(640, 570, '只是排法和动法变了', GREEN, '#f0fdf4', 34)) + op(R(.75, .83), tag(640, 570, '冰和水，是同一种东西', GREEN, '#f0fdf4', 34)); },
    // ---- 5 看不见的水蒸气 ----
    a21() { const k = R(.44, .97); top = title('水越热，水分子动得越快', RED);
      return room(560) + kettle(330, 480, .86, FULL, { fire: lp > .28 ? 1 : 0, boil: k > .8 ? .4 : 0 }) + at(200, 0, th100(400, 520, mix(20, 80, k), 400)) + link(330, 420, 24, 944, 330, 168) + lensC(944, 330, 168, `<path d="M-230 42H230V230H-230Z" fill="#dff4fe"/>` + at(0, 0, mols('liquid', null, 0, 260, 300, (t + 11000 * lp * lp) / t), .94), 'a21') + op(k, [[-60, 26], [48, 20], [-4, 12]].map(([a, b], i) => `<path d="M${944 + a} ${330 + b - 20}q8 -12 0 -24" fill="none" stroke="${ORANGE}" stroke-width="6" stroke-linecap="round"/>`).join('')); },
    a22() { const k = R(0, .22); top = title('一百摄氏度，水沸腾了', RED);
      return room(560) + kettle(420, 480, 1.12, FULL, { fire: 1, boil: mix(.4, 1, R(.18, .3)), fog: R(.18, .4) }) + th100(925, 540, mix(80, 100, k), 400, { lit: k > .97 ? 100 : -1 }) + op(R(.8, .88), tag(420, 172, '沸腾', RED, '#fef2f2', 44)); },
    a23() { top = title('大气泡里是什么？', ORANGE);
      return room(560) + kettle(420, 480, 1.12, FULL, { fire: 1, boil: 1, fog: 1 }) + link(420, 420, 22, 860, 330, 150) +
        `<circle cx="860" cy="330" r="150" fill="#f8fdff" stroke="${BLUE}" stroke-width="8"/><path d="M775 245A115 115 0 0 1 885 202" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".9"/>` +
        op(R(.4, .52), quest(892, 340, 130)); },
    a24() { top = late(.47, title('主要是水蒸气', '#6d28d9'), title('大气泡里是什么？', ORANGE)); const P5 = [[-72, -52], [68, -46], [0, 8], [-64, 62], [74, 54]];
      return room(560) + kettle(420, 480, 1.12, FULL, { fire: 1, boil: 1, fog: 1 }) + link(420, 420, 22, 860, 330, 150) +
        `<circle cx="860" cy="330" r="150" fill="#f8fdff" stroke="${BLUE}" stroke-width="8"/>` +
        op(1 - R(.4, .48), quest(892, 340, 130)) +
        op(R(.46, .6), P5.map(([dx, dy], i) => mol(860 + dx + Math.sin(t / 460 + i * 2) * 14, 330 + dy + Math.cos(t / 420 + i * 3) * 12, 1)).join('')) +
        op(R(.52, .62), tag(860, 530, '水蒸气', '#6d28d9', '#f5f3ff', 38)); },
    a25() { top = title('水蒸气里：离得很远，到处乱飞', '#6d28d9');
      return room(560) + kettle(420, 490, .95, FULL, { fire: 1, boil: 1, fog: 1 }) + link(636, 283, 18, 890, 350, 190) + lensC(890, 350, 190, at(0, 0, mols('gas', null, 0, 330, 330, 1)), 'a25') + op(R(.8, .9), tag(890, 580, '看不见', '#6d28d9', '#f5f3ff', 38)); },
    a26() { top = title('水蒸气会四处散开', '#6d28d9'); const k = R(.1, .8), sx = 330 + 216 * .9, sy = 480 - 206 * .9;
      const D12 = [[640, 150], [790, 125], [960, 155], [1110, 195], [620, 270], [770, 240], [930, 265], [1090, 315], [660, 390], [820, 355], [980, 395], [730, 465]];
      return room(560) + kettle(330, 480, .9, FULL, { fire: 1, boil: 1 }) +
        D12.map(([tx, ty], i) => { const q = clamp(k * 1.4 - i * .035); return op(Math.min(1, q * 4), mol(mix(sx, tx, q) + Math.sin(t / 340 + i * 2) * 10 * q, mix(sy, ty, q) + Math.cos(t / 300 + i * 3) * 10 * q, 1)); }).join('') +
        op(R(.84, .92), tag(860, 470, '气态', '#6d28d9', '#f5f3ff', 48)); },
    a27() { top = title('原来水变成水蒸气飞走了', BLUE); const dn = R(.05, .53), lv = mix(FULL, HALF, dn);
      return room(560) + wallClock(320, 190, dn) + kettle(560, 480, 1.18, lv, { old: 1, fire: 1, boil: 1, fog: 1 }) +
        [0, 1, 2, 3, 4].map(i => { const k = ((t / 2400) + i / 5) % 1, P = [[540 + i * 12, 468 - 210 * lv], [620, 290], [720, 320], [815, 237], [990, 130 + (i % 3) * 35]], q = k * 4, j = Math.min(3, Math.floor(q)), f = q - j;
          return op(Math.min(1, k * 6, (1 - k) * 6), mol(mix(P[j][0], P[j + 1][0], f), mix(P[j][1], P[j + 1][1], f), .6)); }).join('') +
        op(R(.62, .7), tag(560, 330, '不见的半壶水', RED, '#fef2f2', 30)); },
    // ---- 6 白气是谁 ----
    a28() { top = title('白气就是水蒸气吗？', ORANGE); const k = R(0, .3), nx = mix(1090, 950, k), ny = mix(150, 465, k), ns = mix(.64, .88, k);
      return room(583) + kettle(560, 590, 1.4, .46, { stove: false, boil: 1, fog: 1 }) +
        at(nx, ny, `<rect x="-150" y="-44" width="300" height="88" rx="16" fill="#fff7ed" stroke="${ORANGE}" stroke-width="6"/>` + txt(0, 2, '白气是什么？', 36, ORANGE), ns) +
        op(R(.6, .72), quest(985, 365, 100)); },
    a29() { top = title('很烫，手不能碰', RED);
      return room(560) + kettle(560, 480, 1.18, .46, { fire: 1, boil: 1, fog: 1 }) +
        op(R(.64, .73), hand(940, 390, .75, 1)) +
        op(R(.76, .85), `<path d="M890 338L990 438M990 338L890 438" stroke="${RED}" stroke-width="14" stroke-linecap="round"/>` + tag(930, 510, '离远一点', RED, '#fef2f2', 36)); },
    a30() { top = title('紧挨壶嘴的一小段，好像什么也没有', GREEN); const s = 1.6, X = 555, Y = 600, gx = X + 240 * s, gy = Y - 222 * s;
      return room(593) + kettle(X, Y, s, HALF, { stove: false, boil: 1, fog: 1 }) + op(R(.1, .2), `<ellipse cx="${n1(gx)}" cy="${n1(gy)}" rx="48" ry="40" transform="rotate(-32 ${n1(gx)} ${n1(gy)})" fill="none" stroke="#16a34a" stroke-width="7" stroke-dasharray="13 9"/>`) + op(R(.76, .86), tag(1075, 400, '这里是水蒸气，看不见', GREEN, '#f0fdf4', 30) + arrow(985, 364, 957, 298, '#16a34a', 8)); },
    a31() { const k = R(.3, .8); top = title('碰到冷一些的空气，又聚到一起', BLUE);
      const T = [[0, -20], [-24, 12], [24, 12], [0, 44], [-32, 44], [32, 44]], S0 = [[-250, -105], [-300, 20], [-150, -90], [-230, 150], [-110, 90], [-60, -115]];
      return `<rect x="-400" y="0" width="2080" height="720" fill="#eaf5fb"/><rect x="-400" y="0" width="860" height="720" fill="#fff1dc"/>` + txt(330, 125, '热', 40, ORANGE) + txt(850, 125, '冷一些', 40, BLUE) + arrow(420, 560, 720, 560, BLUE, 12) + at(mix(560, 850, k), 350, op(clamp(k * 4 - 3), drop(0, 0, 1.9)) + T.map(([a, b], i) => { const w = (1 - k) * 22; return mol(mix(S0[i][0], a * 1.9, k) + Math.sin(t / 190 + i * 2) * w, mix(S0[i][1], b * 1.9, k) + Math.cos(t / 170 + i * 3) * w, 1.18); }).join('')) + op(R(.84, .94), tag(850, 556, '一颗很小的水滴', BLUE, '#f0f9ff', 36)); },
    a32() { const k = R(.1, .7), s = mix(1.5, .16, k), n0 = 46; top = title('很多小水滴，就是白气', BLUE);
      return `<rect x="-400" y="0" width="2080" height="720" fill="#dcebf4"/>` + op(clamp(k * 2.4 - 1.4), at(640, 340, [[-130, 30, 100], [-30, -30, 130], [100, 10, 118], [190, 50, 80], [20, 60, 120]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#fff" opacity=".8"/>`).join(''))) +
        Array.from({ length: n0 }, (_, i) => { const a = i * 2.4, r = Math.sqrt(i) * 34, sp = mix(7.5, 1, k); return drop(640 + Math.cos(a) * r * sp + Math.sin(t / 500 + i) * 5, 350 + Math.sin(a) * r * .62 * sp + Math.cos(t / 450 + i) * 5, s); }).join('') + op(R(.82, .9), tag(640, 566, '白气 = 很多很多小水滴', BLUE, '#f0f9ff', 40)); },
    a33() { top = title('白气是小水滴', GREEN); const s = 1.6, X = 555, Y = 600, gx = X + 240 * s, gy = Y - 222 * s;
      return room(593) + kettle(X, Y, s, HALF, { stove: false, boil: 1, fog: 1 }) +
        op(R(.3, .42), `<ellipse cx="${n1(gx)}" cy="${n1(gy)}" rx="48" ry="40" transform="rotate(-32 ${n1(gx)} ${n1(gy)})" fill="none" stroke="#16a34a" stroke-width="7" stroke-dasharray="13 9"/>` +
          tag(1010, 410, '水蒸气，看不见', GREEN, '#f0fdf4', 32) + arrow(965, 376, 951, 300, '#16a34a', 8)) +
        op(R(.65, .78), tag(1130, 320, '小水滴，看得见', BLUE, '#f0f9ff', 32) + arrow(1130, 286, 1100, 215, BLUE, 8)); },
    // ---- 7 温度说了算 ----
    a34() { top = late(.63, title('温度让水换样子', RED), title('是谁让水换样子？', ORANGE)); const c = mix(-10, 110, R(.05, .95)), isIce = c <= 0, isLiq = c > 0 && c < 100, isGas = c >= 100;
      return room(560) + `<path d="M490 468H1020M516 193H1020" stroke="#d6c4a8" stroke-width="4" stroke-dasharray="10 8"/>` +
        th100(330, 540, c, 400, { lit: isIce ? 0 : isGas ? 100 : -1 }) +
        op(isIce ? 1 : .28, iceBlock(680, 530, 96, 86, 10) + tag(870, 530, '冰（固态）', BLUE, '#f0f9ff', 32)) +
        op(isLiq ? 1 : .28, iceCup(680, 335, .82, 0, 0, ['#7dd3fc', '#e0f2fe', '#7dd3fc']) + tag(870, 335, '水（液态）', '#0e7490', '#ecfeff', 32)) +
        op(isGas ? 1 : .28, vessel('sq', 680, 188, 86, 70, 0, [[-24, -48], [22, -52], [-6, -26], [28, -20]].map(([a, b], i) => mol(a + Math.sin(t / 300 + i * 2) * 4, b + Math.cos(t / 270 + i * 3) * 4, .42)).join(''), { lid: 1 }) + tag(890, 152, '水蒸气（气态）', '#6d28d9', '#f5f3ff', 32)); },
    a35() { const c = mix(20, 0, R(.3, .58)), f = R(.7, .98); top = title('水冷到 0℃，再放热，就结冰', BLUE);
      return freezer() + iceCup(440, 390, 1.7, f, 0, ['#7dd3fc', '#e0f2fe', '#7dd3fc']) + th100(830, 520, c, 400, { lit: c < .5 ? 0 : -1 }) + op(R(.64, .72), heatRun([[340, 330, 250, 190], [540, 330, 640, 190]], 1900, .95)) + op(R(.9, .97), tag(440, 562, '结冰了', BLUE, '#f0f9ff', 38)); },
    a36() { const c = mix(-10, 0, R(0, .35)), m = R(.55, .97); top = title('冰到 0℃，再吸热，就化成水', RED);
      return room() + iceCup(440, 390, 1.7, 1 - m, 0, ['#7dd3fc', '#e0f2fe', '#7dd3fc']) + th100(830, 520, c, 400, { lit: c > -.5 ? 0 : -1 }) +
        op(R(.46, .54), heatRun([[230, 210, 355, 345], [650, 210, 525, 345]], 1800, .95)) + op(R(.9, .97), tag(440, 562, '化成水了', BLUE, '#f0f9ff', 38)); },
    a37() { const c = mix(60, 100, R(.05, .32)), b = R(.55, .66); top = title('烧到 100℃，再加热，就沸腾', RED);
      return room(560) + kettle(420, 480, 1.12, mix(FULL, .62, R(.7, 1)), { fire: 1, boil: b, fog: b }) + th100(925, 540, c, 400, { lit: c > 99.5 ? 100 : -1 }) + op(R(.37, .46), heatRun([[215, 560, 320, 440], [625, 560, 530, 450]], 1700, .9)); },
    a38() { top = title('不烧开，就不会变吗？', ORANGE); const dy = ((t / 900) % 1) * 76;
      const shirt = `<path d="M220 210Q640 232 1060 210" fill="none" stroke="${INK}" stroke-width="6"/><g transform="translate(640,224)"><path d="M-56 0H56L118 54L82 96L58 76V232H-58V76L-82 96L-118 54Z" fill="#38bdf8" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-26 0Q0 26 26 0" fill="#fffaf0" stroke="${INK}" stroke-width="5"/><rect x="-42" y="-18" width="14" height="30" rx="5" fill="#b9772a" stroke="${INK}" stroke-width="4"/><rect x="28" y="-18" width="14" height="30" rx="5" fill="#b9772a" stroke="${INK}" stroke-width="4"/></g>`;
      return room(560) + shirt + drop(610, 480 + dy, .26) + drop(672, 466 + ((dy + 38) % 76), .26) + tag(980, 148, '25℃', ORANGE, '#fff7ed', 36) + op(R(.5, .62), quest(930, 340, 120)); },
    a39() { top = title('也会变，只是慢一些', GREEN); const k = R(.24, .76);
      const shirt = `<path d="M220 210Q640 232 1060 210" fill="none" stroke="${INK}" stroke-width="6"/><g transform="translate(640,224)"><path d="M-56 0H56L118 54L82 96L58 76V232H-58V76L-82 96L-118 54Z" fill="#dbeafe" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-56 0H56L118 54L82 96L58 76V232H-58V76L-82 96L-118 54Z" fill="#38bdf8" opacity="${(1 - k * .82).toFixed(2)}"/><path d="M-26 0Q0 26 26 0" fill="#fffaf0" stroke="${INK}" stroke-width="5"/><rect x="-42" y="-18" width="14" height="30" rx="5" fill="#b9772a" stroke="${INK}" stroke-width="4"/><rect x="28" y="-18" width="14" height="30" rx="5" fill="#b9772a" stroke="${INK}" stroke-width="4"/></g>`;
      return room(560) + shirt + [[-40, 0], [0, .2], [42, .4], [-20, .6], [24, .8]].map(([dx, ph], i) => { const q = ((t / 2400) + ph) % 1; return op(k * Math.min(1, q * 5, (1 - q) * 4), mol(640 + dx + Math.sin(t / 300 + i) * 14, 340 - q * 210, .72)); }).join('') +
        tag(980, 148, '25℃', ORANGE, '#fff7ed', 36) + op(R(.82, .9), tag(930, 340, '第三课再讲', GREEN, '#f0fdf4', 34)); },
    // ---- 8 总复习 ----
    a40() { return SC.sum(1); },
    a41() { return SC.sum(2); },
    a42() { return SC.sum(3); },
    a43() { return SC.sum(4); },
    // 三格图：n = 说到第几格
    sum(n) { top = title(n < 4 ? '水的三种样子' : '样子变了，水分子没有变', INK);
      const one = (i, x, col, name, art, kind, foot) => op(n >= i ? 1 : .25, `<rect x="${x - 142}" y="104" width="284" height="${n === 4 ? 424 : 480}" rx="26" fill="#fffefb" stroke="${n === i || n === 4 ? col : '#d6c4a8'}" stroke-width="${n === i || n === 4 ? 10 : 4}"/>` + txt(x, 142, name, 34, col) + art + lensC(x, 398, 104, at(0, 0, mols(kind, null, 0, kind === 'gas' ? 340 : 300, kind === 'gas' ? 340 : 290), .58), 'sum' + i) + (n === 4 ? '' : txt(x, 548, foot, 28, INK)));
      return room() + one(1, 335, BLUE, '冰　固态', iceBlock(335, 224, 92, 84, 8), 'solid', '手拉手，原地抖') + one(2, 640, '#0e7490', '水　液态', iceCup(640, 226, .62, 0, 0, ['#7dd3fc', '#e0f2fe', '#7dd3fc']), 'liquid', '挤在一起，滑来滑去') + one(3, 945, '#6d28d9', '水蒸气　气态', vessel('sq', 945, 276, 96, 92, 0, '', { lid: 1 }), 'gas', '离得很远，到处飞') + (n === 4 ? op(R(.3, .5), tag(640, 570, '它们都是水', '#0f766e', '#f0fdfa', 44)) : ''); },
    a44() { top = late(.49, title('水开了，就关火', GREEN), title('白气是小水滴', BLUE)); const off = lp > .88 ? 1 : 0, fg = 1 - R(.89, 1), hk = R(.6, .86);
      return room(560) + kettle(560, 480, 1.18, FULL, { fire: off < .5 ? 1 : 0, boil: off < .5 ? 1 : 0, fog: fg }) +
        op(R(.12, .22) * (1 - R(.46, .52)), tag(935, 330, '小水滴，看得见', BLUE, '#f0f9ff', 32) + arrow(935, 296, 925, 232, BLUE, 8)) + op(R(.58, .64), at(mix(860, 715, hk), mix(660, 568, hk), hand(0, 0, .62, 1).replace('y="-190" width="68" height="92"', 'y="-1500" width="68" height="1402"').replace('#60a5fa', '#fb923c'), 1, 121)) + op(R(.62, .7) * (1 - R(.86, .9)), tag(910, 460, '请大人来帮忙', ORANGE, '#fff7ed', 32)) + op(R(.9, .97), tag(900, 310, '关火啦', GREEN, '#f0fdf4', 38)); }
  };
