  // ================= 小测配图 QP、知识卡配图 CP、总结卡小图标 IC。没回答、没点开时，图里不能露出答案 =================
  const VIO = '#7c3aed', BL = '#0369a1', RD = '#b91c1c', bt3 = (H, x, y, w, s) => H.tag(x, y, w, BL, '#f0f9ff', s || 38);
  const pop = (H, x, y, s) => H.at(x, y, `<rect x="-14" y="90" width="28" height="120" rx="12" fill="#e9c08b" stroke="${H.INK}" stroke-width="5"/><path d="M-70 100V-70Q-70 -140 0 -140T70 -70V100Q70 112 58 112H-58Q-70 112 -70 100Z" fill="#fda4af" stroke="${H.INK}" stroke-width="6"/><path d="M-36 70V-60" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".7"/>`, s);
  const QP = {
    qliq: H => H.plainRoom(560) + H.icoGas(390, 330, 2.2) + bt3(H, 390, 520, '水蒸气') + H.drop(890, 320, 1.1) + bt3(H, 890, 520, '水') + H.arrow(540, 345, 740, 345, VIO, 12) + H.quest(640, 225, 110),
    qglass: H => H.plainRoom(560) + `<rect x="230" y="120" width="240" height="440" fill="#dbeafe" stroke="#8b5a2b" stroke-width="16"/>` + Array.from({ length: 9 }, (_, i) => `<circle cx="${250 + (i * 67) % 200}" cy="${140 + (i * 83 + H.t / 25) % 400}" r="7" fill="#fff"/>`).join('') + H.realKid(690, 345, 'cool', 1.6) + H.at(690, 345, `<path d="M-35 72H35L32 150H4L0 100L-4 150H-32Z" fill="#3b82f6" stroke="${H.INK}" stroke-width="4.5" stroke-linejoin="round"/><path d="M-34 18L-54 56M34 18L54 56" stroke="${H.INK}" stroke-width="27" stroke-linecap="round"/><path d="M-34 18L-54 56M34 18L54 56" stroke="#fb923c" stroke-width="18" stroke-linecap="round"/><rect x="-34" y="-6" width="68" height="18" rx="9" fill="#ef4444" stroke="${H.INK}" stroke-width="4"/><path d="M12 10H30V48H12Z" fill="#ef4444" stroke="${H.INK}" stroke-width="4" stroke-linejoin="round"/>`, 1.6) + `<path d="M664 270H716M640 268L618 262M740 268L762 262" stroke="${H.INK}" stroke-width="7"/><circle cx="662" cy="272" r="26" fill="#fff" stroke="${H.INK}" stroke-width="7"/><circle cx="718" cy="272" r="26" fill="#fff" stroke="${H.INK}" stroke-width="7"/>` + H.quest(960, 260, 115),
    qbot: H => H.plainRoom(420) + H.soda(640, 580, 1.3, { dew: 1, big: 1.3, id: 'q' }) + H.quest(930, 290, 115),
    qsuit: H => H.snowYard() + H.iceSuit(560, 340, 1.25, 1) + H.thermo(880, 520, -6, 270) + H.quest(775, 260, 90),
    qdry: H => H.plainRoom(480) + H.dryIce(600, 500, 1.7) + H.quest(930, 270, 115),
    qwin: H => H.plainRoom(540) + H.win4(360, 105, 560, 385, 1) + H.quest(1020, 300, 100),
    qpop: H => H.plainRoom(600) + pop(H, 600, 330, 1.3) + H.op(.9, [0, 1, 2, 3, 4, 5].map(i => { const q = (H.t / 3200 + i / 6) % 1, d = i % 2 ? 1 : -1; return `<ellipse cx="${(600 + d * (110 + q * 45)).toFixed(1)}" cy="${(300 + i * 24 + q * 80).toFixed(1)}" rx="42" ry="24" fill="#fff" stroke="#c3d3df" stroke-width="3" opacity="${Math.sin(q * 3.14).toFixed(2)}"/>`; }).join('')) + H.quest(920, 270, 115),
    qtri: H => H.plainRoom(610) + H.tri() + H.arrow(445, 490, 835, 490, '#94a3b8', 8) + H.arrow(835, 490, 445, 490, '#94a3b8', 8) + H.arrow(420, 425, 585, 250, '#94a3b8', 8) + H.arrow(585, 250, 420, 425, '#94a3b8', 8) + H.arrow(860, 425, 695, 250, '#94a3b8', 8) + H.arrow(695, 250, 860, 425, '#94a3b8', 8) + H.quest(640, 395, 95),
    qsafe: H => H.plainRoom(480) + H.dryIce(600, 500, 1.5) + H.lowFog(600, 535, 170, .8) + H.quest(930, 270, 115)
  };
  const chg = (H, A, B, a, b, o, w, hot) => H.plainRoom(560) + H.stateBox(A, 385, 320, 135, 'k' + w) + bt3(H, 385, 510, a) + H.stateBox(B, 895, 320, 135, 'j' + w) + bt3(H, 895, 510, b) + H.arrow(535, 345, 745, 345, o ? VIO : '#94a3b8', 12) + (o ? H.tag(640, 240, w, VIO, '#f5f3ff', 50) + H.tag(640, 450, hot ? '吸热' : '放热', RD, '#fef2f2', 42) + H.heatRun(hot ? [[215, 130, 300, 230], [385, 90, 385, 175]] : [[800, 235, 720, 140], [900, 180, 900, 85]], 1700, .85) : H.quest(640, 230, 105));
  const CP = {
    liq: (H, o) => chg(H, 'gas', 'liquid', '气态', '液态', o, '液化', 0),
    dew: (H, o) => H.plainRoom(420) + H.soda(o ? 800 : 640, 580, 1.25, { dew: 1, big: 1.3, id: 'k' + (o ? 1 : 0) }) + (o ? H.airMols(400, 290, 260, 240, 6, 1) + bt3(H, 400, 500, '空气里的水蒸气', 34) + H.arrow(545, 330, 680, 390, VIO, 11) : H.quest(930, 290, 115)),
    sub: (H, o) => chg(H, 'solid', 'gas', '固态', '气态', o, '升华', 1),
    dry: (H, o) => H.plainRoom(480) + H.dryIce(o ? 440 : 600, 500, 1.4) + (o ? H.lowFog(440, 535, 150, .7) + H.tag(860, 250, '二氧化碳', '#c2410c', '#fff7ed', 42) + H.tag(860, 370, '只看，不碰', RD, '#fef2f2', 42) : H.quest(930, 270, 115)),
    dep: (H, o) => chg(H, 'gas', 'solid', '气态', '固态', o, '凝华', 0),
    frost: (H, o) => `<rect x="-400" y="-200" width="2080" height="1120" fill="#e0f2fe"/>` + H.leaf(500, 210, .95, { dew: 1 }) + bt3(H, 500, 300, '露水', 34) + H.leaf(500, 470, .95, { frost: 1 }) + bt3(H, 500, 565, '霜', 34) + (o ? H.lensC(890, 210, 100, H.tiny(140, 140, 7), 'c1') + bt3(H, 890, 330, '小水珠', 30) + H.lensC(890, 465, 100, H.snowCrystal(0, 0, 2), 'c2') + bt3(H, 890, 585, '小冰晶', 30) : H.quest(900, 340, 115))
  };
  const IC = {
    liq: H => H.icoGas(32, 48, .6) + H.arrow(54, 50, 76, 50, BL, 5) + H.drop(98, 50, .3),
    sub: H => H.icoIce(28, 52, .5) + H.arrow(50, 50, 72, 50, RD, 5) + H.icoGas(96, 48, .6),
    dep: H => H.icoGas(30, 48, .6) + H.arrow(52, 50, 74, 50, VIO, 5) + H.snowCrystal(98, 50, .6),
    fog: H => H.at(60, 50, H.tiny(100, 74, 10), .9),
    dry: H => H.dryIce(60, 80, .42)
  };
