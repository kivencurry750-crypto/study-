  // ================= 小测配图 QP、知识卡配图 CP、总结卡小图标 IC =================
  // 画布 1280×720，看得见的部分是 x 160~1120、y 56~664。问题没回答时，图里不能露出答案
  const VIO = '#7c3aed', WA = ['#7dd3fc', '#e0f2fe', '#7dd3fc'];
  const picTodo = k => H => H.room() + H.txt(640, 350, '还没画：' + k, 70, '#dc2626');
  const empty = (H, x, y, s, on) => H.vessel('sq', x, y, 220 * s, 240 * s, 0, on ? H.at(0, -120 * s, H.mols('box', null, 0, 270, 300, 1, .62 * s)) : '', { lid: 1 });
  const QP = {
    three: H => H.room() + H.iceBlock(340, 420, 210, 196, 14) + H.glass(640, 530, 220, 250, .7, '#7dd3fc') + empty(H, 940, 530, 1) + H.tag(340, 592, '冰块', '#0369a1', '#f0f9ff', 40) + H.tag(640, 592, '水', '#0369a1', '#f0f9ff', 40) + H.tag(940, 592, '水蒸气', '#0369a1', '#f0f9ff', 40),
    pour: H => H.room() + H.vessel('sq', 430, 530, 220, 240, .65) + H.tag(430, 592, '方杯子', '#0369a1', '#f0f9ff', 38) +
      H.vessel('rd', 850, 530, 260, 240, 0) + H.tag(850, 592, '圆杯子', '#0369a1', '#f0f9ff', 38) +
      `<path d="M565 390H690" stroke="#c2410c" stroke-width="10" stroke-dasharray="16 12" stroke-linecap="round"/><path d="M674 370L706 390L674 410" fill="none" stroke="#c2410c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>` +
      H.quest(850, 210, 100),
    mols: H => H.room() + [['gas', 350], ['liquid', 640], ['solid', 930]].map(([k, x], i) => H.lensC(x, 330, 136, H.mols(k, null, 0, k === 'gas' ? 310 : 300, k === 'gas' ? 310 : 290, 1, .74), 'q3' + i) + H.tag(x, 540, `${i + 1} 号`, VIO, '#f5f3ff', 44)).join(''),
    less: H => H.room(590) + H.kettle(365, 510, .8, .9, { fire: 1, boil: 1, fog: 1 }) + H.tag(365, 616, '刚烧时', '#0369a1', '#f0f9ff', 36) +
      H.kettle(875, 510, .8, .46, { fire: 1, boil: 1, fog: 1 }) + H.tag(875, 616, '烧了一会儿', '#c2410c', '#fff7ed', 36) +
      H.arrow(560, 410, 675, 410, '#c2410c', 11) + H.quest(875, 220, 100),
    boil: H => H.room(600) + H.kettle(480, 510, 1.25, .6, { fire: 1, boil: 1, fog: 1 }) + H.th100(880, 590, 100, 430, { hide: 1 }),
    breath: H => H.room(600) + `<rect x="520" y="95" width="490" height="450" rx="22" fill="#93c5fd" stroke="${H.INK}" stroke-width="8"/><path d="M765 95V545M520 320H1010" stroke="#fffefb" stroke-width="12"/><rect x="520" y="95" width="490" height="450" rx="22" fill="none" stroke="${H.INK}" stroke-width="8"/><ellipse cx="730" cy="315" rx="135" ry="96" fill="#fff" opacity=".78"/><ellipse cx="690" cy="295" rx="75" ry="52" fill="#fff" opacity=".65"/><ellipse cx="780" cy="340" rx="85" ry="56" fill="#fff" opacity=".65"/>` +
      `<g transform="translate(325,355)"><circle r="86" fill="#fffefb" stroke="${H.INK}" stroke-width="7"/><circle cx="34" cy="-16" r="10" fill="${H.INK}"/><circle cx="37" cy="-20" r="3.5" fill="#fff"/><ellipse cx="28" cy="14" rx="16" ry="9" fill="#fca5a5" opacity=".75"/><circle cx="62" cy="14" r="9" fill="#f87171" stroke="${H.INK}" stroke-width="4.5"/><path d="M-38 -74Q0 -102 38 -74" fill="#0f766e" stroke="${H.INK}" stroke-width="6"/></g>` +
      `<path d="M408 362Q482 342 585 322M412 376Q492 368 592 344M406 346Q472 316 565 300" fill="none" stroke="#94a3b8" stroke-width="7" stroke-linecap="round" stroke-dasharray="14 10"/>` +
      H.quest(925, 220, 105)
  };
  // o = 点开答案了没有
  const CP = {
    ice: (H, o) => H.room() + H.iceBlock(o ? 400 : 640, 400, 230, 214, 15) + (o ? H.link(420, 370, 26, 830, 340, 206) + H.lensC(830, 340, 206, H.mols('solid', null, 0, 300, 300), 'c1') : ''),
    water: (H, o) => H.room() + H.glass(o ? 400 : 640, 560, 220, 250, .7, '#7dd3fc') + (o ? H.link(415, 455, 26, 830, 340, 206) + H.lensC(830, 340, 206, '<path d="M-210 46H210V210H-210Z" fill="#dff4fe"/>' + H.mols('liquid', null, 0, 300, 320), 'c2') : ''),
    gas: (H, o) => H.room() + H.vessel('sq', o ? 400 : 640, 560, 240, 250, 0, '', { lid: 1 }) + (o ? H.link(400, 420, 26, 830, 340, 206) + H.lensC(830, 340, 206, H.mols('gas', null, 0, 320, 320), 'c3') : ''),
    same: (H, o) => H.room() + H.iceBlock(340, 480, 170, 158, 12) + H.glass(640, 570, 190, 200, .7, '#7dd3fc') + H.vessel('sq', 940, 570, 180, 190, 0, '', { lid: 1 }) + (o ? [['solid', 340], ['liquid', 640], ['gas', 940]].map(([k, x], i) => H.lensC(x, 220, 118, H.mols(k, null, 0, k === 'gas' ? 310 : 300, k === 'gas' ? 310 : 290, 1, .64), 'c4' + i)).join('') : H.txt(490, 220, '＝？', 80, VIO) + H.txt(790, 220, '＝？', 80, VIO)),
    temp: (H, o) => H.room(600) + H.th100(o ? 490 : 640, 580, 50, 430, o ? {} : { hide: 1 }) + (o ? H.iceBlock(810, 500, 120, 108, 12) + H.kettle(820, 265, .52, .65, { fire: 1, boil: 1, fog: 1, stove: false }) : ''),
    fog: (H, o) => { const s = 1.3, X = 450, Y = 550, gx = X + 240 * s, gy = Y - 222 * s;
      return H.room(590) + H.kettle(X, Y, s, .46, { stove: false, boil: 1, fog: 1 }) + (o ?
        `<ellipse cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" rx="40" ry="34" transform="rotate(-32 ${gx.toFixed(1)} ${gy.toFixed(1)})" fill="none" stroke="#16a34a" stroke-width="6" stroke-dasharray="12 8"/>` +
        H.tag(865, 440, '水蒸气，看不见', '#16a34a', '#f0fdf4', 30) + H.arrow(820, 408, 778, 304, '#16a34a', 7) +
        H.tag(965, 290, '小水滴', '#0369a1', '#f0f9ff', 32) + H.drop(965, 195, .62, 1) : H.quest(900, 250, 110)); }
  };
  const IC = { ice: H => H.iceBlock(60, 52, 66, 60, 7), water: H => H.iceCup(60, 54, .5, 0, 0, WA), gas: H => H.at(60, 50, H.mol(-34, -16, .8) + H.mol(26, -26, .8) + H.mol(6, 24, .8)), temp: H => H.at(48, 80, H.thermo(0, 0, 30, 220, { noNum: 1 }), .32), fog: H => H.at(60, 58, H.drop(-26, 0, .42) + H.drop(8, -16, .42) + H.drop(36, 8, .42)) };
