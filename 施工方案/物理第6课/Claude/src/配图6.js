
  // ================= 小测配图 QP、知识卡配图 CP、总结卡小图标 IC。没回答、没点开时，图里不能露出答案 =================
  const VIO = '#7c3aed', BL = '#0369a1', nm = (H, x, y, w, s) => H.tag(x, y, w, VIO, '#f5f3ff', s || 52);
  const QP = {
    qvib: H => H.plainRoom(430) + H.drum(560, 330, 1.45, 0, 0) + H.quest(930, 240, 130),
    qdrum: H => H.plainRoom(560) + H.ear(560, 330, 2.1) + H.quest(830, 300, 140),
    qvoice: H => H.plainRoom(560) + H.body(560, 205, .87, { m: 1 }) + H.quest(840, 400, 130),
    qflute: H => H.plainRoom(560) + H.flute(640, 400, 1.1) + H.quest(640, 230, 140),
    qfar: H => H.garden() + H.drum(380, 380, .75, 0) + H.ear(940, 340, 1.4) + H.quest(660, 300, 130),
    qfish: H => H.pond() + H.walker(430, 284, 0) + H.fish(880, 470, 1, 1) + H.quest(820, 210, 120),
    qtrack: H => H.tracks(0),
    qmoon: H => H.moonG() + H.astro(430, 260, .95, 1, 1) + H.astro(850, 260, .95, -1) + H.quest(640, 230, 120),
    qcup: H => H.plainRoom(600) + H.phone(300, 0, 0) + `<rect x="540" y="210" width="200" height="180" rx="22" fill="#fffefb" stroke="#c2410c" stroke-width="6" stroke-dasharray="15 11"/>` + H.quest(640, 300, 110)
  };
  const CP = {
    vib: (H, o) => H.plainRoom(430) + H.drum(640, 340, 1.45, o ? 1 : 0, o ? 90 : 0) + (o ? nm(H, 640, 190, '振动') : H.quest(950, 230, 130)),
    stop: (H, o) => H.plainRoom(430) + H.drum(640, 330, 1.45, 0, 0) + H.upHand(690, 322, 1.25) + (o ? H.tag(400, 200, '不振动了', BL, '#f0f9ff', 44) : H.quest(400, 210, 130)),
    cord: (H, o) => H.plainRoom(560) + H.body(420, 205, .87, { m: 1 }) + (o ? H.link(420, 292, 24, 830, 310, 170) + H.lensC(830, 310, 170, H.cords(190, 1), 'cp6') + nm(H, 830, 540, '声带') : H.quest(830, 320, 150)),
    path: (H, o) => H.plainRoom(560) + (o ? H.airRow(480, 890, 200, 480, { src: 470 }) + H.bands(470, 890, 340, 290, 9999) : '') + H.drumV(440, 340, 1.05, o ? 1 : 0) + H.ear(970, 340, 1.05) + (o ? '' : H.quest(690, 330, 140)),
    solid: (H, o) => H.plainRoom(610) + H.med(0, 370, 300, 1.05) + H.tag(370, 440, '空气', BL, '#f0f9ff', 36) + [1, 2].map(i => o ? H.med(i, 370 + i * 270, 300, 1.05) + H.tag(370 + i * 270, 440, ['', '水', '桌子'][i], BL, '#f0f9ff', 36) : `<rect x="${265 + i * 270}" y="216" width="210" height="168" rx="22" fill="#fffefb" stroke="#c2410c" stroke-width="6" stroke-dasharray="15 11"/>` + H.quest(370 + i * 270, 300, 100)).join(''),
    vac: (H, o) => H.plainRoom(520) + H.jar(530, 550, 1.1, 0, 1) + (o ? nm(H, 910, 300, '真空', 60) : H.quest(910, 300, 140))
  };
  const IC = {
    vib: H => H.drum(60, 42, .3, 1), solid: H => H.med(2, 60, 50, .5),
    fast: H => H.at(60, 50, `<path d="M-50 -14H50M-50 18H50" stroke="#475569" stroke-width="7"/><path d="M-36 -24V28M-6 -24V28M24 -24V28" stroke="#92400e" stroke-width="7" opacity=".6"/><circle cx="34" cy="2" r="13" fill="#f97316" stroke="#fff" stroke-width="4"/>`),
    vac: H => H.jar(60, 88, .23, 0, 0)
  };
