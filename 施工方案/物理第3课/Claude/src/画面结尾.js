  // 还没画的场景：显示编号，方便检查。交工时一个都不能剩
  function TODO(k) { top = title('还没画：' + k, RED); return room() + txt(640, 330, k, 120, RED) + txt(640, 440, '照“第3课_定稿.md”画', 40, INK); }
  if (turn.lab) return { props: turn.lab({ INK, room, freezer, outdoor, thermo, th100, glass, iceBlock, heat, heatRun, hand, eye, burner, beaker, iceCup, tag, txt, arrow, at, op, clock, steam, flake, snowCrystal, puddle, sun, mol, mols, molAt, lensC, link, fog, bubbles, kettle, vessel, vesselPath, drop, quest, tick, tilt, mix, t, ...(typeof SHARE === "object" ? SHARE : {}) }) };
  props = SC[sc] ? SC[sc]() : '';
  return { top, props, lookT, bg, bgCls: 'paper-hide', tintCls: '', paperMode, jzFx, tyFx, walk };
}
