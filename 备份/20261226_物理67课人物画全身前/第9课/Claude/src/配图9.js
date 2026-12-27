  // ================= 小测配图 QP、知识卡配图 CP、总结卡小图标 IC。没回答、没点开时，图里不能露出答案 =================
  const VIO = '#7c3aed', BL = '#0369a1';
  const good = (H, k = 1) => H.wav(0, -4, 440, 5, 70, { kind: 1, c: '#0f766e', w: 7, k });
  const three9q = H => H.plainRoom(610) + [0, 1, 2].map(i => H.box7(390 + i * 250, 340, 220, 270, '#fffefb', '#c2410c', 'd') + H.q7(390 + i * 250, 340, 130)).join('');
  const QP = {
    qline: H => H.plainRoom(610) + H.scope(640, 340, good(H), 1.15),
    qdrill: H => H.plainRoom(610) + H.drill(480, 540, 1.9, 1) + H.q7(800, 340, 170),
    qpiano: H => H.plainRoom(560) + `<rect x="626" y="-200" width="28" height="760" fill="#94a3b8" stroke="${H.INK}" stroke-width="6"/>` + H.crib(440, 470, .8, { up: 0 }) + H.stand(840, 300, 2, 0, 1.6) + `<rect x="700" y="330" width="280" height="190" rx="12" fill="#334155" stroke="${H.INK}" stroke-width="7"/><rect x="700" y="420" width="280" height="42" fill="#fff" stroke="${H.INK}" stroke-width="5"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${728 + i * 28} 420v42" stroke="${H.INK}" stroke-width="3"/><rect x="${722 + i * 28}" y="420" width="12" height="24" fill="${H.INK}"/>`).join('')}` + H.mnote(728, 270) + H.mnote(965, 250, .8) + H.q7(440, 270, 110),
    qsign: H => H.road() + H.board9(640, 290, 68, 1.05) + `<rect x="560" y="354" width="160" height="56" fill="#1e293b"/>` + H.tx9(640, 384, '？', 56, '#fbbf24'),
    qsleep: H => H.plainRoom(560) + H.bedIc(560, 420, 1.25) + H.q7(900, 280, 150),
    qmoto: H => H.road() + H.moto(620, 400, 1.5) + `<circle cx="806" cy="491" r="84" fill="none" stroke="#dc2626" stroke-width="10"/>`,
    qwall: H => H.bridge9(1) + H.car8(330, 350, .82) + H.q7(720, 260, 110),
    qmuff: H => H.road() + H.worker(520, 560, 1.15, { on: 1, muff: 1 }) + H.q7(860, 300, 150),
    qphone: H => H.plainRoom(610) + H.phones9(480, 350, 1.6) + H.aclock(820, 370, 1.5)
  };
  const CP = {
    tone: (H, o) => H.plainRoom(610) + H.violin(360, 370, 1.05, o) + H.scope(740, 318, o ? good(H) : H.q7(0, 0, 120), .95),
    noise: (H, o) => H.plainRoom(610) + H.drill(360, 540, 1.7, o) + H.scope(740, 318, o ? H.jag(0, -4, 440, 96) : H.q7(0, 0, 120), .95),
    night: (H, o) => H.nightNb() + (o ? H.wf(450, 370, 700, 370, (H.t % 1500) / 1500, { h: 60, n: 4, gap: 40 }) + H.bigFace(820, 330, 1, { cover: 1 }) + H.bed9(820, 510) : H.q7(820, 340, 170)),
    ruler: (H, o) => H.plainRoom(610) + (o ? H.db9(420, 50, { c: '#4ade80' }) + [[90, '护耳朵', '#dc2626'], [70, '学习', '#c2410c'], [50, '睡觉', '#15803d']].map(([v, w, c]) => H.txt(500, 560 - v * 3.8, w + '：不超过 ' + v, 42, c, 'start')).join('') : H.bigFace(420, 350, 1.1, { cover: 1 }) + H.q7(820, 340, 170)),
    three: (H, o) => o ? H.three9([1, 1, 1]) : three9q(H),
    way: (H, o) => o ? H.three9([0, 1, 0]) : H.bridge9(1) + H.car8(330, 350, .82) + H.q7(720, 260, 110)
  };
  const IC = { noise: H => H.jag(58, 50, 96, 34, 1, { w: 6 }), ruler: H => H.at(58, 50, `<rect x="-20" y="-44" width="40" height="88" rx="7" fill="#fff" stroke="${H.INK}" stroke-width="5"/><rect x="-17" y="2" width="34" height="39" fill="#4ade80"/><path d="M-18 -24h16M-18 -4h16M-18 16h16" stroke="${H.INK}" stroke-width="4"/>`), three: H => [0, 1, 2].map(j => `<circle cx="${22 + j * 36}" cy="50" r="16" fill="#c2410c" stroke="${H.INK}" stroke-width="3"/>` + H.tx9(22 + j * 36, 51, j + 1, 22, '#fff')).join('') };
