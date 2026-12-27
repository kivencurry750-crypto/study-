  // ================= 小测配图 QP、知识卡配图 CP、总结卡小图标 IC =================
  // 画布 1280×720，看得见的部分是 x 160~1120、y 56~664。问题没回答时，图里不能露出答案
  const VIO = '#7c3aed', WA = ['#7dd3fc', '#e0f2fe', '#7dd3fc'];
  const picTodo = k => H => H.room() + H.txt(640, 350, '还没画：' + k, 70, '#dc2626');
  const empty = (H, x, y, s, on) => H.vessel('sq', x, y, 220 * s, 240 * s, 0, on ? H.at(0, -120 * s, H.mols('box', null, 0, 270, 300, 1, .62 * s)) : '', { lid: 1 });
  const QP = {
    three: H => H.room() + H.iceBlock(340, 420, 210, 196, 14) + H.glass(640, 530, 220, 250, .7, '#7dd3fc') + empty(H, 940, 530, 1) + H.tag(340, 592, '冰块', '#0369a1', '#f0f9ff', 40) + H.tag(640, 592, '水', '#0369a1', '#f0f9ff', 40) + H.tag(940, 592, '水蒸气', '#0369a1', '#f0f9ff', 40),
    pour: picTodo('pour'),
    mols: H => H.room() + [['gas', 350], ['liquid', 640], ['solid', 930]].map(([k, x], i) => H.lensC(x, 330, 136, H.mols(k, null, 0, k === 'gas' ? 310 : 300, k === 'gas' ? 310 : 290, 1, .74), 'q3' + i) + H.tag(x, 540, `${i + 1} 号`, VIO, '#f5f3ff', 44)).join(''),
    less: picTodo('less'),
    boil: H => H.room(600) + H.kettle(480, 510, 1.25, .6, { fire: 1, boil: 1, fog: 1 }) + H.th100(880, 590, 100, 430, { hide: 1 }),
    breath: picTodo('breath')
  };
  // o = 点开答案了没有
  const CP = {
    ice: (H, o) => H.room() + H.iceBlock(o ? 400 : 640, 400, 230, 214, 15) + (o ? H.link(420, 370, 26, 830, 340, 206) + H.lensC(830, 340, 206, H.mols('solid', null, 0, 300, 300), 'c1') : ''),
    water: picTodo('water'), gas: picTodo('gas'),
    same: (H, o) => H.room() + H.iceBlock(340, 480, 170, 158, 12) + H.glass(640, 570, 190, 200, .7, '#7dd3fc') + H.vessel('sq', 940, 570, 180, 190, 0, '', { lid: 1 }) + (o ? [['solid', 340], ['liquid', 640], ['gas', 940]].map(([k, x], i) => H.lensC(x, 220, 118, H.mols(k, null, 0, k === 'gas' ? 310 : 300, k === 'gas' ? 310 : 290, 1, .64), 'c4' + i)).join('') : H.txt(490, 220, '＝？', 80, VIO) + H.txt(790, 220, '＝？', 80, VIO)),
    temp: picTodo('temp'), fog: picTodo('fog')
  };
  const IC = { ice: H => H.iceBlock(60, 52, 66, 60, 7), water: H => H.iceCup(60, 54, .5, 0, 0, WA), gas: H => H.at(60, 50, H.mol(-34, -16, .8) + H.mol(26, -26, .8) + H.mol(6, 24, .8)), temp: H => H.at(48, 80, H.thermo(0, 0, 30, 220, { noNum: 1 }), .32), fog: H => H.at(60, 58, H.drop(-26, 0, .42) + H.drop(8, -16, .42) + H.drop(36, 8, .42)) };
