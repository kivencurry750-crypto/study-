  // ================= 小测配图 QP、知识卡配图 CP、总结卡小图标 IC。没回答、没点开时，图里不能露出答案 =================
  const VIO = '#7c3aed', BL = '#0369a1', RD = '#b91c1c', bt3 = (H, x, y, w, s) => H.tag(x, y, w, BL, '#f0f9ff', s || 38), nm = (H, x, y, w) => H.tag(x, y, w, VIO, '#f5f3ff', 52);
  const bar5 = (H, o) => H.plainRoom(600) + `<defs><linearGradient id="b5${o ? 1 : 0}"><stop offset="0" stop-color="#fca5a5"/><stop offset="1" stop-color="#bae6fd"/></linearGradient></defs><rect x="260" y="240" width="760" height="200" rx="40" fill="url(#b5${o ? 1 : 0})" stroke="${H.INK}" stroke-width="7"/>` + H.tag(350, 180, '热', RD, '#fef2f2', 48) + H.tag(930, 180, '冷', BL, '#f0f9ff', 48);
  const QP = {
    qsmell: H => H.kitchen() + H.face(1025, 400, .8, 0) + H.quest(740, 260, 115),
    qink: H => H.plainRoom(470) + H.inkCup(430, 540, 1.15, .05) + H.inkCup(850, 540, 1.15, .05, 1, { hot: 1 }) + bt3(H, 430, 592, '冷水', 34) + H.tag(850, 592, '热水', RD, '#fef2f2', 34),
    qbag: H => H.plainRoom(420) + H.at(480, 430, `<path d="M-120 -110Q-150 -130 -110 -150H-40V-190H40V-150H110Q150 -130 120 -110V100Q130 130 90 130H-90Q-130 130 -120 100Z" fill="#ef4444" stroke="${H.INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-60 -90V90M0 -90V90M60 -90V90" stroke="#fff" stroke-width="7" opacity=".5"/><rect x="-46" y="-214" width="92" height="34" rx="10" fill="#475569" stroke="${H.INK}" stroke-width="6"/>`) + H.at(810, 545, `<path d="M-46 -230H50V-46Q124 -30 142 6Q142 30 114 30H-46Q-68 -30 -46 -230Z" fill="#fcd9b6" stroke="${H.INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-50 -330H54V-200H-50Z" fill="#60a5fa" stroke="${H.INK}" stroke-width="7"/><path d="M88 26v-20M112 26v-18M64 26v-20" stroke="${H.INK}" stroke-width="5"/>`) + H.quest(650, 230, 100),
    qspoon: H => H.spoonPan({ k: 0 }) + H.quest(930, 260, 115),
    qpan: H => H.plainRoom(560) + H.wok(500, 370) + H.quest(850, 230, 115),
    qboil: H => H.gpot({ warm: 0 }) + H.quest(1030, 300, 110),
    qsun: H => H.space() + H.sunB(300, 330, 95) + H.earth(980, 330, 80) + H.quest(640, 330, 130),
    qshirt: H => H.garden() + H.sunB(400, 170, 60) + H.shirt(760, 200, 1.15, '#1f2937', '#000') + H.shirt(760, 440, 1.15, '#ffffff', H.INK) + H.quest(1000, 320, 100),
    qsea: H => H.beach() + H.quest(400, 300, 110)
  };
  const CP = {
    diff: (H, o) => H.kitchen() + (o ? H.scent(1) + nm(H, 700, 540, '扩散') : H.quest(740, 260, 115)),
    way: (H, o) => bar5(H, o) + (o ? H.heatRun([[340, 300, 930, 300], [340, 380, 930, 380]], 2300, 1.1) + H.arrow(330, 520, 950, 520, RD, 16) : H.quest(640, 335, 120)),
    cond: (H, o) => H.spoonPan({ k: o ? 1 : 0 }) + (o ? nm(H, 930, 230, '热传导') : H.quest(930, 260, 115)),
    conv: (H, o) => H.gpot({ warm: o ? 1 : 0, inside: o ? H.loops(1, 1) : '' }) + (o ? nm(H, 640, 372, '对流') : H.quest(1030, 300, 110)),
    rad: (H, o) => H.space() + H.sunB(300, 300, 95) + H.earth(980, 300, 80) + (o ? [-46, 0, 46].map(d => H.ray(430, 300 + d, 880, 300 + d * .7, 1)).join('') + nm(H, 640, 500, '热辐射') : H.quest(640, 300, 130)),
    water: (H, o) => H.plainRoom(560) + H.cupT(430, 540, 1.6, 'water') + H.cupT(850, 540, 1.6, 'sand') + bt3(H, 430, 592, '水', 34) + H.tag(850, 592, '沙子', '#a16207', '#fefce8', 34) + (o ? H.tag(430, 165, '热得慢，凉得慢', BL, '#f0f9ff', 38) : H.quest(640, 260, 115))
  };
  const IC = {
    diff: H => [[22, 60], [38, 36], [58, 64], [78, 34], [98, 58]].map(([a, b]) => H.cmol(a, b, .5, H.SCENT)).join(''),
    cond: H => H.pic3(0, 60, 50, .6), conv: H => H.pic3(1, 60, 52, .72), rad: H => H.pic3(2, 58, 48, .75),
    water: H => H.drop(60, 50, .55)
  };
