
  // ================= 小测配图 QP、知识卡配图 CP、总结卡小图标 IC。没回答、没点开时，图里不能露出答案 =================
  const VIO = '#7c3aed', BL = '#0369a1';
  const klassN = (H, on) => H.klass() + H.kid8(600, 450, 1.7, { say: 'talk' }) + (on ? H.wf(668, 335, 806, 335, .9, { h: 46, n: 3, gap: 26 }) + H.wf(806, 335, 668, 335, .7, { h: 46, n: 3, gap: 26, c: H.BLU }) : '');
  const mini = (H, x, art, w) => H.box7(x, 340, 250, 270) + art + H.txt(x, 520, w, 36, H.INK);
  const QP = {
    qcliff: H => H.valley() + H.kid8() + H.q7(980, 330, 140),
    qroom: H => klassN(H) + H.q7(960, 330, 130),
    qhouse: H => H.room8(0) + H.q7(540, 380, 170),
    qtime: H => H.valley() + H.kid8() + H.sw8(640, 420, 1.15, 2) + H.tag(640, 230, '2 秒后听到回声', VIO, '#f5f3ff', 40),
    qnight: H => H.cave() + H.bat(560, 370, 1.4) + H.q7(890, 300, 130),
    qear: H => H.plainRoom(560) + H.ear(520, 340, 1.8) + H.q7(850, 320, 150),
    qele: H => H.grass8() + H.eleph(330, 430, .82) + H.eleph(960, 430, .82, -1) + H.q7(645, 300, 130),
    qthree: H => H.plainRoom(610) + mini(H, 360, H.flute(360, 320, .36), '吹笛子') + mini(H, 640, H.car8(640, 330, .55), '倒车') + mini(H, 920, H.drum(920, 310, .5, 0), '敲小鼓'),
    qsea: H => H.sea(-400, 1680, 420, 'sQ') + H.ship(640, 200, 1.1) + `<rect x="230" y="400" width="820" height="180" rx="24" fill="#fffefb" stroke="${H.INK}" stroke-width="6" stroke-dasharray="15 11"/>` + H.q7(640, 490, 130)
  };
  const CP = {
    echo: (H, o) => H.valley() + H.kid8(H.KX, 400, 1.6, { say: 'shout' }) + (o ? H.trip(H.MX, H.MY, 858, H.MY + 20, (H.t % 3200) / 3200, { h: 60 }) : H.q7(640, 300, 130)),
    near: (H, o) => klassN(H, o) + (o ? '' : H.q7(960, 330, 130)),
    soft: (H, o) => o ? H.plainRoom(560) + H.curtain(450, 190, 250, 320) + H.sofa(830, 460, 1.1) : H.plainRoom(560) + H.box7(450, 340, 260, 280) + H.box7(830, 340, 260, 280) + H.q7(450, 340, 130) + H.q7(830, 340, 130),
    far: (H, o) => H.sea(-400, 638, 380, 'sD') + H.sea(642, 1680, 540, 'sE') + `<path d="M640 -200V920" stroke="${H.INK}" stroke-width="8"/>` + H.ship(430, 206, .85) + H.ship(850, 206, .85) + (o ? H.trip(430, 262, 430, 372, (H.t % 4200) / 1500, { h: 44, n: 2, gap: 26 }) + H.trip(850, 262, 850, 530, (H.t % 4200) / 3600, { h: 44, n: 2, gap: 26 }) : H.q7(640, 340, 130)),
    ultra: (H, o) => H.plainRoom(640) + H.LAD(540, [o ? 1 : 0, .35, 0]) + (o ? H.bat(810, 260, .85, { m: 1 }) : H.q7(810, 300, 140)),
    infra: (H, o) => H.plainRoom(640) + H.LAD(500, [0, .35, o ? 1 : 0]) + (o ? H.eleph(810, 450, .8) : H.q7(810, 440, 140))
  };
  const IC = { echo: H => H.echoIc(58, 50, .62), ultra: H => H.bat(60, 58, .32, { still: 1, m: 1 }), infra: H => H.eleph(56, 48, .3) };
