  // ================= 小测配图 QP、知识卡配图 CP、总结卡小图标 IC =================
  // 画布 1280×720，看得见的部分是 x 160~1120、y 56~664。没回答、没点开时，图里不能露出答案
  const VIO = '#7c3aed', WA = ['#7dd3fc', '#e0f2fe', '#7dd3fc'];
  const picTodo = k => H => H.room() + H.txt(640, 350, '还没画：' + k, 70, '#dc2626');
  const QP = {
    swim: H => `<rect x="-400" y="0" width="2080" height="480" fill="#e0f2fe"/><rect x="-400" y="480" width="2080" height="240" fill="#f5e6cc"/>` +
      `<path d="M-400 508H460L420 720H-400Z" fill="#38bdf8" stroke="#0284c7" stroke-width="6"/><path d="M-400 492H476L460 512H-400Z" fill="#fffefb" stroke="#cbd5e1" stroke-width="4"/>` +
      [0, 1, 2].map(i => `<path d="M${210 + i * 70} ${280 + i * 65}Q${285 + i * 70} ${264 + i * 65} ${360 + i * 70} ${280 + i * 65}" fill="none" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/>`).join('') +
      H.realKid(600, 395, 'swim', 1.2) + H.drop(565, 435, .18) + H.drop(638, 430, .18) + H.quest(910, 265, 115),
    dish: H => H.room(480) +
      // 左：细口小瓶装着水；右：大盘子装着同样多的水
      `<path d="M396 250H444V320L486 380V530Q486 550 464 550H376Q354 550 354 530V380L396 320Z" fill="#e0f2fe" stroke="${H.INK}" stroke-width="6" stroke-linejoin="round"/>` +
      `<path d="M362 410H478V528Q478 542 462 542H378Q362 542 362 528Z" fill="#7dd3fc"/>` +
      H.tag(420, 608, '小瓶', '#0369a1', '#f0f9ff', 36) +
      `<ellipse cx="860" cy="515" rx="185" ry="52" fill="#fffefb" stroke="${H.INK}" stroke-width="6"/>` +
      `<ellipse cx="860" cy="512" rx="146" ry="34" fill="#7dd3fc"/>` +
      H.tag(860, 608, '大盘子', '#0369a1', '#f0f9ff', 36) +
      H.quest(640, 275, 115),
    dryer: H => H.room(600) +
      `<rect x="525" y="105" width="230" height="165" rx="26" fill="#f1f5f9" stroke="${H.INK}" stroke-width="7"/><rect x="575" y="255" width="130" height="22" rx="8" fill="#64748b" stroke="${H.INK}" stroke-width="5"/>` +
      [-45, 0, 45].map(dx => `<path d="M${640 + dx} 292Q${640 + dx + 14} 338 ${640 + dx} 385" fill="none" stroke="#94a3b8" stroke-width="7" stroke-linecap="round" stroke-dasharray="14 10"/>`).join('') +
      H.at(560, 470, H.hand(0, 0, .82, 1), 1, 180) + H.at(720, 470, H.hand(0, 0, .82, -1), 1, 180) +
      H.drop(555, 440, .16) + H.drop(725, 445, .16) + H.quest(935, 255, 110),
    two: H => H.room(560) + H.glass(410, 530, 190, 215, .62, '#7dd3fc') + H.tag(410, 594, '蒸发', '#0369a1', '#f0f9ff', 38) +
      H.burner(870, 555) + H.glass(870, 488, 190, 215, .6, '#7dd3fc', H.boilBubbles(870, 478, 138, 98, 1)) + H.tag(870, 610, '沸腾', '#b91c1c', '#fef2f2', 38) +
      H.quest(640, 275, 115),
    off: H => H.room(560) +
      `<path d="M460 560H640M482 560L468 616M618 560L632 616" stroke="${H.INK}" stroke-width="8" stroke-linecap="round"/><rect x="518" y="598" width="64" height="18" rx="6" fill="#94a3b8" stroke="${H.INK}" stroke-width="4"/>` +
      H.glass(550, 552, 220, 235, .58, '#7dd3fc', H.boilBubbles(550, 540, 160, 105, .65)) +
      H.adultHand(765, 575, .65, 1) + H.quest(900, 270, 115),
    pots: H => H.room(560) + H.pot2(355, 455, .9, 'big', .72) + H.pot2(770, 455, .9, 'small', .72) +
      H.th100(492, 530, 100, 315, { hide: 1 }) + H.th100(908, 530, 100, 315, { hide: 1 })
  };
  // 知识卡：(H, o) => 画，o = 点开答案了没有。点开前后必须是两张不一样的图
  const CP = {
    vapor: (H, o) => H.room(560) + H.glass(395, 540, 200, 225, .65, '#7dd3fc') +
      H.vessel('sq', 885, 540, 210, 225, 0, o ? H.at(0, -112, H.mols('box', null, 0, 170, 180, 1, .68)) : '', { lid: 1 }) +
      H.arrow(535, 420, 745, 420, o ? VIO : '#94a3b8', 11) +
      (o ? H.heatRun([[290, 560, 365, 470], [495, 560, 425, 470]], 1600, .82) + H.tag(640, 255, '吸热', '#b91c1c', '#fef2f2', 42) : H.quest(640, 275, 115)),
    cool: (H, o) => H.room(560) + H.armBack(610, 465, 1.25, 1) +
      `<path d="M452 422C496 410 586 410 672 420C680 425 676 435 664 434C585 426 496 426 458 434Z" fill="#7dd3fc" opacity=".82"/>` +
      (o ? H.heatRun([[515, 455, 515, 345], [585, 455, 585, 345]], 1500, .72) + H.mol(515, 290, .82) + H.mol(595, 265, .82) + H.tag(885, 260, '变凉', '#0369a1', '#f0f9ff', 44) : H.quest(885, 260, 115)),
    fast: (H, o) => H.room(560) + H.rack(180, 460, 820) + H.suit(640, 315, .95, 1, 1) +
      [[330, 255, `<circle r="44" fill="#fde047" stroke="#f59e0b" stroke-width="6"/>`],
       [950, 255, H.hanky(0, 0, .5, .4, 1)],
       [950, 485, H.fan(0, 18, .68, 1)]].map(([cx, cy, art]) =>
        `<circle cx="${cx}" cy="${cy}" r="88" fill="#fffefb" stroke="${o ? '#16a34a' : '#d97706'}" stroke-width="6" ${o ? '' : 'stroke-dasharray="12 8"'}/>` +
        (o ? H.at(cx, cy, art) : H.txt(cx + 8, cy + 4, '？', 82, '#c2410c'))).join(''),
    diff: (H, o) => H.room(540) + H.glass(410, 495, 185, 200, .62, '#7dd3fc') +
      H.burner(870, 520) + H.glass(870, 455, 185, 200, .6, '#7dd3fc', H.boilBubbles(870, 445, 134, 92, 1)) +
      (o ? H.tag(410, 185, '平时悄悄变', '#0369a1', '#f0f9ff', 32) + H.tag(410, 568, '只在表面', '#16a34a', '#f0fdf4', 32) +
           H.tag(870, 185, '100℃', '#b91c1c', '#fef2f2', 36) + H.tag(870, 568, '内外一起', '#b91c1c', '#fef2f2', 32) : H.quest(640, 285, 115)),
    flat: (H, o) => H.room(560) + (o
      ? H.burner(345, 555) + H.glass(345, 488, 185, 200, .55, '#7dd3fc', H.boilBubbles(345, 478, 130, 90, 1)) + H.chart100(505, 155, 555, 385, 1, 1)
      : H.burner(430, 560) + H.glass(430, 492, 210, 220, .58, '#7dd3fc', H.boilBubbles(430, 482, 155, 105, 1)) + H.th100(730, 555, 100, 380, { lit: 100 }) + H.quest(970, 235, 110)),
    small: (H, o) => H.room(560) + H.pot2(355, 455, .9, 'big', .72) + H.pot2(770, 455, .9, 'small', .72) +
      H.th100(492, 530, 100, 315, o ? { lit: 100 } : { hide: 1 }) + H.th100(908, 530, 100, 315, o ? { lit: 100 } : { hide: 1 }) +
      (o ? H.tick(770, 220, 1.3) : '')
  };
  // 总结卡小图标，画布 120×100
  const IC = {
    vapor: H => H.glass(44, 86, 48, 52, .65, '#7dd3fc') + H.mol(76, 36, .42) + H.mol(94, 54, .42),
    cool: H => H.drop(48, 58, .55) + H.heat(80, 44, .55, false),
    fast: H => `<circle cx="38" cy="40" r="22" fill="#fde047" stroke="#f59e0b" stroke-width="4"/>` + H.fan(82, 68, .48, 0),
    boil: H => H.glass(60, 88, 58, 62, .62, '#7dd3fc', H.boilBubbles(60, 82, 38, 28, .8)),
    small: H => H.pot2(60, 56, .34, 'small', .72)
  };
