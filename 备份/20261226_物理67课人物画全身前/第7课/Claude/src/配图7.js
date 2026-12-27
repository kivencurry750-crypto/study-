
  // ================= 小测配图 QP、知识卡配图 CP、总结卡小图标 IC。没回答、没点开时，图里不能露出答案 =================
  const VIO = '#7c3aed', BL = '#0369a1', nm = (H, x, y, w, s) => H.tag(x, y, w, VIO, '#f5f3ff', s || 52);
  const cups = (H, L = [.24, .52, .86], X = [390, 640, 890]) => X.map((x, i) => H.cup7(x, 560, 1.15, L[i])).join('');
  const kidsB = H => H.stand(430, 400, 1, 0, 1.5) + H.stand(560, 420, 0, 0, 1.4) + H.at(860, 430, `<path d="M-170 20H170V120H-170Z" fill="#fbcfe8" stroke="${H.INK}" stroke-width="7"/><path d="M-170 20V-60M170 20V-20M-150 120V160M150 120V160" stroke="${H.INK}" stroke-width="14" stroke-linecap="round"/><ellipse cx="60" cy="16" rx="110" ry="42" fill="#7dd3fc" stroke="${H.INK}" stroke-width="6"/><circle cx="-84" cy="-10" r="52" fill="#fcd9b6" stroke="${H.INK}" stroke-width="6"/><path d="M-108 -8q12 10 22 0M-76 -8q12 10 22 0M-92 18q8 7 16 0" fill="none" stroke="${H.INK}" stroke-width="5" stroke-linecap="round"/><path d="M-90 -62q10 -18 20 0" fill="none" stroke="${H.INK}" stroke-width="6"/>`) + H.txt(900, 260, 'z z z', 52, '#64748b');
  const QP = {
    qhigh: H => H.garden() + H.birdA(410, 330, 1, 0) + H.cowA(880, 390, .85, 0) + H.quest(686, 230, 130),
    qbig: H => H.plainRoom(480) + H.drum(430, 370, .85, 0, 0) + H.drum(860, 370, .85, 0, 0) + H.quest(676, 270, 130),
    qruler: H => H.desk7() + H.ruler7(300, 0) + `<path d="M650 300H980V510H610Z" fill="#fffefb" stroke="#c2410c" stroke-width="6" stroke-dasharray="15 11"/>` + H.quest(829, 405, 120),
    qfreq: H => H.plainRoom(620) + H.box7(640, 350, 740, 200) + H.txt(640, 180, '1 秒', 56, H.INK) + `<path d="M280 220H1000M280 204V236M1000 204V236" stroke="${H.INK}" stroke-width="6"/>` + H.quest(671, 350, 130),
    qhit: H => H.plainRoom(430) + H.drum(560, 350, 1.3, 0, 0) + H.mal(560, 350, 150, 1.2) + H.quest(979, 220, 120),
    qbaby: H => H.plainRoom(560) + kidsB(H),
    qdoor: H => H.doorway(0) + H.ear(330, 350, 1.2, -1) + H.quest(964, 330, 140),
    qmos: H => H.garden() + H.mosq(520, 330, 1.7) + H.quest(924, 300, 140),
    qcups: H => H.plainRoom(520) + cups(H) + H.quest(666, 200, 110)
  };
  const CP = {
    high: (H, o) => H.garden() + H.birdA(420, 330, .95, 0) + H.cowA(880, 390, .8, 0) + (o ? H.upA(420, 170, 1) + H.dnA(900, 200, 1) + nm(H, 650, 250, '音调') : H.quest(686, 240, 130)),
    why: (H, o) => H.plainRoom(620) + (o ? H.secBar(640, 250, 740, 150, 4, 34, { c: BL }) + H.secBar(640, 440, 740, 150, 12, 34, { c: H.HI }) : H.box7(640, 250, 740, 150) + H.box7(640, 440, 740, 150) + H.quest(676, 345, 150)),
    loud: (H, o) => H.plainRoom(480) + H.drum(430, 370, .85, o ? .4 : 0, o ? 18 : 0) + H.drum(860, 370, .85, o ? 1 : 0, o ? 100 : 0) + (o ? nm(H, 645, 210, '响度') : H.quest(676, 270, 130)),
    far: (H, o) => H.garden() + (o ? H.rings(370, 380, 100, 700, 9999, { gap: 84, w: 15, a: .9, thin: 1 }) : '') + H.drum(370, 380, .7, o ? 1 : 0) + H.ear(950, 360, .8) + (o ? H.tag(820, 200, '变小', BL, '#f0f9ff', 46) : H.quest(711, 300, 130)),
    tone: (H, o) => H.plainRoom(620) + H.box7(640, 240, 760, 180) + H.piano7(420, 240, .5) + H.box7(640, 440, 760, 180) + H.flute(420, 440, .34) + (o ? H.wav(790, 240, 360, 4, 44, { c: H.HI }) + H.wav(790, 440, 360, 4, 44, { c: BL, kind: 1 }) : H.quest(824, 240, 100) + H.quest(824, 440, 100)),
    cup: (H, o) => H.plainRoom(520) + cups(H, [.86, .24], [450, 830]) + (o ? H.dnA(450, 220, 1) + H.txt(530, 220, '低', 52, BL) : H.quest(671, 260, 130))
  };
  const IC = {
    high: H => H.wav(60, 50, 96, 4, 26, { c: H.HI, w: 8 }), loud: H => H.drum(60, 42, .3, 1), tone: H => H.voice7(60, 50, 0).replace('<g', '<g transform="translate(30,25) scale(.5)"')
  };
