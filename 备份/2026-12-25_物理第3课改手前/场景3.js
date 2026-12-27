  // ================= 第 3 课 53 句台词，一句一幅画。名字就是台词编号 =================
  // 每个函数返回这一幅的画，并设好 top（上面的标题）。画具见 ../../../物理第1课/说明/画具说明.md，画面要求见 第3课_定稿.md
  const WA = ['#7dd3fc', '#e0f2fe', '#7dd3fc'], VIO = '#6d28d9';
  const lin = (a, b) => clamp((lp - a) / (b - a));                     // 匀速，不忽快忽慢
  // ---- 下面几样从第 1 课搬来，直接用，不要改 ----
  const glassLens = (x, y, r = 66) => at(x, y, `<circle r="${r}" fill="#e0f2fe" fill-opacity=".35" stroke="${INK}" stroke-width="9"/><path d="M${r * .73} ${r * .73}L${r * 1.55} ${r * 1.55}" stroke="#8b5a2b" stroke-width="18" stroke-linecap="round"/><path d="M${-r * .55} ${-r * .4}Q${-r * .3} ${-r * .7} ${r * .1} ${-r * .68}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`);
  // 妈妈：站在炉子左边、桌子后面，一直看着火。mom2 = 伸手点火
  const mom = () => at(338, 380, `<path d="M-46 0Q-54 -62 0 -62T46 0Q50 40 38 46H-38Q-50 40 -46 0Z" fill="#6b3f22" stroke="${INK}" stroke-width="5"/><circle cy="-62" r="17" fill="#6b3f22" stroke="${INK}" stroke-width="5"/><path d="M-30 44H30Q58 52 60 92V180H-60V92Q-58 52 -30 44Z" fill="#fb923c" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-30 74H30V180H-30Z" fill="#fff7ed" stroke="${INK}" stroke-width="4"/><path d="M-30 74L-22 46M30 74L22 46" stroke="${INK}" stroke-width="4"/><circle cy="4" r="38" fill="#fcd9b6" stroke="${INK}" stroke-width="5"/><path d="M-37 -2Q-26 -36 6 -34Q32 -30 37 -2Q16 -8 4 -22Q-8 -4 -37 -2Z" fill="#6b3f22"/><circle cx="-10" cy="8" r="4" fill="${INK}"/><circle cx="16" cy="8" r="4" fill="${INK}"/><path d="M-5 20Q4 28 13 20" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="-19" cy="17" r="6" fill="#fda4af" opacity=".8"/><circle cx="25" cy="17" r="6" fill="#fda4af" opacity=".8"/>`);
  const mom2 = reach => op(reach * 3, at(mix(420, 535, reach), 548, hand(0, 0, .5, 1).replace('#60a5fa', '#fb923c'), 1, -90));
  // 小朋友：hold 手拉手，crowd 挤来挤去，run 到处跑
  const KC = ['#f59e0b', '#38bdf8', '#f472b6', '#4ade80', '#a78bfa', '#fb7185'];
  const kid = (x, y, i, pose, s = 1) => { const w = pose === 'run' ? Math.sin(t / 110 + i * 2) : 0, L = `stroke="${INK}" stroke-width="7" stroke-linecap="round" fill="none"`;
    const arm = pose === 'hold' ? 'M-12 -38L-36 -30M12 -38L36 -30' : pose === 'run' ? `M-12 -38L${n1(-28)} ${n1(-30 + 14 * w)}M12 -38L28 ${n1(-30 - 14 * w)}` : 'M-12 -38L-20 -18M12 -38L20 -18';
    return at(x, y, `<path d="M-7 -12L${n1(-8 - 13 * w)} 10M7 -12L${n1(8 + 13 * w)} 10" ${L}/><path d="${arm}" ${L}/><rect x="-15" y="-46" width="30" height="38" rx="10" fill="${KC[i % 6]}" stroke="${INK}" stroke-width="4"/><circle cy="-64" r="19" fill="#fcd9b6" stroke="${INK}" stroke-width="4"/><path d="M-19 -66Q-16 -86 0 -85T19 -66Q0 -78 -19 -66Z" fill="${INK}"/><circle cx="-6" cy="-60" r="2.6" fill="${INK}"/><circle cx="6" cy="-60" r="2.6" fill="${INK}"/><path d="M-5 -54Q0 -49 5 -54" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`, s); };
  const kids = (pose) => pose === 'hold' ? [0, 1, 2, 3, 4, 5, 6, 7].map(i => kid(((i % 4) - 1.5) * 72 + Math.sin(t / 80 + i * 2) * 1.6, i < 4 ? -6 : 92, i, pose)).join('') :
    pose === 'crowd' ? [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = t / 1100 + i * .785; return [Math.cos(a) * 92, 44 + Math.sin(a) * 38, i]; }).sort((p, q) => p[1] - q[1]).map(([x, y, i]) => kid(x, y, i, pose)).join('') :
    [[-140, 0], [-30, -14], [110, 4], [-90, 92], [40, 78], [150, 96]].map(([x, y], i) => kid(x + Math.sin(t / 420 + i * 2) * 22, y + Math.cos(t / 500 + i * 3) * 8, i, pose)).join('');
  // ---- 第 3 课自己的画具写在这里，每样只画一次，每一幅都用同一个 ----
  // 墙上的钟：h=几点(如10表示上午10点)，m=几分(0..60)
  const wallClock = (x, y, h = 10, m = 0, s = 1) => {
    const ha = ((h % 12) + m / 60) * Math.PI / 6, ma = (m / 60) * Math.PI * 2;
    return at(x, y, `<circle r="54" fill="#fffefb" stroke="#8b5a2b" stroke-width="8"/><circle r="45" fill="none" stroke="#e2cfa9" stroke-width="3"/>` +
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => { const a = i * Math.PI / 6; return `<path d="M${n1(Math.sin(a) * 35)} ${n1(-Math.cos(a) * 35)}L${n1(Math.sin(a) * 42)} ${n1(-Math.cos(a) * 42)}" stroke="${INK}" stroke-width="${i % 3 ? 2.5 : 4.5}" stroke-linecap="round"/>`; }).join('') +
      `<path d="M0 0L${n1(Math.sin(ha) * 24)} ${n1(-Math.cos(ha) * 24)}" stroke="${INK}" stroke-width="6.5" stroke-linecap="round"/>` +
      `<path d="M0 0L${n1(Math.sin(ma) * 36)} ${n1(-Math.cos(ma) * 36)}" stroke="${RED}" stroke-width="4.5" stroke-linecap="round"/><circle r="5.5" fill="${INK}"/>`, s);
  };
  // 演出服：wet 1(湿透深蓝滴水) → 0(干爽浅蓝平整)，hanger=1 带衣架
  const suit = (x, y, s = 1, wet = 1, hanger = 0) => {
    const w = clamp(wet), bodyPath = 'M-52 -74H52L114 -18L80 28L56 8V116H-56V8L-80 28L-114 -18Z';
    const dCnt = w > .7 ? 3 : w > .45 ? 2 : w > .28 ? 1 : 0;
    const dPos = [[-36, 124, 0], [6, 130, .38], [40, 122, .72]].slice(0, dCnt);
    const drops = dPos.map(([dx, dy, ph]) => {
      const q = ((t / 950) + ph) % 1;
      return op(Math.min(1, q * 5) * (1 - q * .7) * clamp((w - .2) * 2), drop(dx, dy + q * 66, .22));
    }).join('');
    const hg = hanger ? `<path d="M0 -116C0 -134 18 -134 18 -120C18 -110 0 -106 0 -98M0 -98L-64 -70H64Z" fill="none" stroke="#8b5a2b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` : '';
    return at(x, y, hg + `<path d="${bodyPath}" fill="#93c5fd" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
      op(w, `<path d="${bodyPath}" fill="#2563eb" opacity=".72"/><path d="M-52 54Q-18 42 12 58T54 48V114H-52Z" fill="#1d4ed8" opacity=".45"/>`) +
      `<path d="M-24 -74Q0 -46 24 -74" fill="#fffaf0" stroke="${INK}" stroke-width="5"/>` +
      `<path d="M0 -24L6 -8L23 -8L10 2L15 18L0 8L-15 18L-10 2L-23 -8L-6 -8Z" fill="#fde047" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>` +
      `<path d="M-54 96H54" stroke="#fde047" stroke-width="6" stroke-linecap="round"/>` + drops, s);
  };
  // 手帕：平铺在桌面（透视梯形+阴影），wet 1→0，open 1(平铺)→0(揉成团)
  const hanky = (x, y, s = 1, wet = 1, open = 1) => {
    const w = clamp(wet), o = clamp(open);
    const flat = `<path d="M-86 -36H86L128 52H-128Z" fill="#000" opacity=".09" transform="translate(6,10)"/>` +
      `<path d="M-86 -36H86L128 52H-128Z" fill="#93c5fd" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
      op(w, `<path d="M-86 -36H86L128 52H-128Z" fill="#2563eb" opacity=".68"/>`) +
      `<path d="M-70 -24H70L106 40H-106Z" fill="none" stroke="#eff6ff" stroke-width="3.5" stroke-dasharray="9 7"/>`;
    const ball = `<ellipse cx="4" cy="40" rx="64" ry="16" fill="#000" opacity=".1"/>` +
      `<path d="M-46 -18C-64 4 -56 36 -26 44C4 52 48 46 56 20C62 -8 40 -36 10 -38C-18 -40 -34 -30 -46 -18Z" fill="#93c5fd" stroke="${INK}" stroke-width="6"/>` +
      op(w, `<path d="M-46 -18C-64 4 -56 36 -26 44C4 52 48 46 56 20C62 -8 40 -36 10 -38C-18 -40 -34 -30 -46 -18Z" fill="#2563eb" opacity=".72"/>`) +
      `<path d="M-30 -6Q2 12 28 -10M-24 22Q8 8 32 24M-6 -26Q-12 4 6 32" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
    return at(x, y, o > .48 ? at(0, 0, flat, .62 + .38 * o) : at(0, 0, ball, 1.1 - .1 * o), s);
  };
  // 干衣秘籍板：done 已翻开几张(0..3)，翻开后只留大图和大字（第三张用折扇）
  const board3 = (done = 0, x = 640, y = 340, s = 1, lit = [1, 1, 1]) => {
    const cards = [
      ['秘籍 1', '晒一晒', `<circle cy="-24" r="34" fill="#fde047" stroke="#f59e0b" stroke-width="6"/>`],
      ['秘籍 2', '摊一摊', `<path d="M-40 -42H40L58 -2H-58Z" fill="#93c5fd" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`],
      ['秘籍 3', '吹一吹', `<g transform="translate(0,-6) scale(.62)"><path d="M0 0L-66 -74A98 98 0 0 1 66 -74Z" fill="#fde68a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M0 0V-96M0 0L-34 -88M0 0L34 -88" stroke="#d97706" stroke-width="4"/><path d="M0 0V26" stroke="#8b5a2b" stroke-width="10" stroke-linecap="round"/></g>`]
    ];
    return at(x, y, `<path d="M-120 -168L0 -202L120 -168" fill="none" stroke="${INK}" stroke-width="6"/><rect x="-350" y="-168" width="700" height="336" rx="24" fill="#fff7e0" stroke="#8b5a2b" stroke-width="10"/>` +
      txt(0, -128, '干衣秘籍板', 34, '#8b5a2b') +
      cards.map(([num, head, icon], i) => {
        const cx = (i - 1) * 218, isOpen = i < done;
        return op(lit[i] ?? 1, at(cx, 16, `<rect x="-96" y="-110" width="192" height="224" rx="18" fill="${isOpen ? '#fffefb' : '#fef3c7'}" stroke="${isOpen ? '#16a34a' : '#d6a85c'}" stroke-width="${isOpen ? 6 : 5}" ${isOpen ? '' : 'stroke-dasharray="12 8"'}/>` +
          (isOpen ? icon + txt(0, 62, head, 36, GREEN) : txt(0, -68, num, 28, '#8b5a2b') + txt(16, 22, '？', 84, ORANGE))));
      }).join(''), s);
  };
  // 晾衣杆
  const rack = (y = 195, x1 = 230, x2 = 1050) => `<path d="M${x1} ${y}H${x2}" stroke="#8b5a2b" stroke-width="10" stroke-linecap="round"/><path d="M${x1 + 30} ${y}V560M${x2 - 30} ${y}V560" stroke="#8b5a2b" stroke-width="8" stroke-linecap="round"/>`;
  // 伸出的手臂和手背：dir=1 从右边伸进来（袖子一直连到右边画面外），dir=-1 从左边伸进来（袖子一直连到左边画面外）
  const armBack = (x, y, s = 1, dir = 1) => `<g transform="translate(${n1(x)},${n1(y)}) scale(${(s * dir).toFixed(2)},${s.toFixed(2)})">` +
    `<rect x="70" y="-38" width="1600" height="76" rx="14" fill="#f472b6" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M74 -34H-20C-54 -34 -74 -22 -118 -20C-134 -19 -134 -2 -118 -1H-66H-128C-144 -1 -144 16 -128 16H-66H-116C-132 16 -132 33 -116 33H-44C-20 33 10 34 74 34Z" fill="#fcd9b6" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
    `<path d="M-24 28C-38 42 -60 52 -74 44C-84 38 -74 22 -52 16" fill="#fcd9b6" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/></g>`;
  // 真人比例小朋友：mode='swim'(泳裤光脚抱臂发抖) | 'hot'(热得皱眉出汗) | 'cool'(凉快笑脸)
  const realKid = (x, y, mode = 'swim', s = 1) => {
    const sh = mode === 'swim' ? Math.sin(t / 58) * 3.5 : 0;
    const isSwim = mode === 'swim';
    // 腿和脚（真实有粗细的腿 + 脚掌/鞋子，站稳在地面 y+168）
    const legs = isSwim
      ? `<path d="M-24 94H-4V152Q-4 162 -28 162Q-38 162 -34 152L-24 148Z" fill="#fcd9b6" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
        `<path d="M4 94H24V148L34 152Q38 162 28 162Q4 162 4 152Z" fill="#fcd9b6" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`
      : `<path d="M-24 96H-4V148H-24Z" fill="#fcd9b6" stroke="${INK}" stroke-width="5"/><path d="M4 96H24V148H4Z" fill="#fcd9b6" stroke="${INK}" stroke-width="5"/>` +
        `<path d="M-28 144H-2V162H-36Q-38 148 -28 144Z" fill="#ef4444" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
        `<path d="M2 144H28Q38 148 36 162H2Z" fill="#ef4444" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
    // 身体和衣服
    const body = isSwim
      ? `<path d="M-36 12Q-38 0 0 0T36 12L34 72H-34Z" fill="#fcd9b6" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
        `<path d="M-35 62H35L32 104H4L0 86L-4 104H-32Z" fill="#0284c7" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
        `<path d="M-34 74H34" stroke="#fde047" stroke-width="5"/>`
      : `<path d="M-38 10Q-38 0 0 0T38 10L36 78H-36Z" fill="#fb923c" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
        `<path d="M-35 72H35L32 106H4L0 88L-4 106H-32Z" fill="#3b82f6" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
    // 手臂和手
    const arms = isSwim
      ? `<path d="M-36 18C-52 30 -50 56 -22 58L22 48C34 45 32 30 18 32L-18 40" fill="#fcd9b6" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<path d="M36 18C52 30 50 58 22 60L-22 50C-34 47 -32 32 -18 34L18 42" fill="#fcd9b6" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`
      : `<path d="M-36 12L-62 56Q-66 66 -54 68Q-44 70 -40 60L-26 32" fill="#fcd9b6" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
        `<path d="M36 12L62 56Q66 66 54 68Q44 70 40 60L26 32" fill="#fcd9b6" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
        `<path d="M-38 10L-52 34L-32 42L-26 24Z" fill="#fb923c" stroke="${INK}" stroke-width="4.5"/><path d="M38 10L52 34L32 42L26 24Z" fill="#fb923c" stroke="${INK}" stroke-width="4.5"/>`;
    // 表情
    const brows = mode === 'hot'
      ? `<path d="M-24 -64L-8 -58M24 -64L8 -58" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`
      : `<path d="M-22 -64Q-14 -70 -6 -64M6 -64Q14 -70 22 -64" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
    const mouth = isSwim
      ? `<path d="M-12 -24Q-6 -30 0 -24T12 -24" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`
      : mode === 'hot'
      ? `<ellipse cx="0" cy="-22" rx="10" ry="7" fill="#ef4444" stroke="${INK}" stroke-width="3.5"/>`
      : `<path d="M-16 -26Q0 -12 16 -26" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`;
    return at(x + sh, y, legs + body + arms +
      `<circle cy="-48" r="46" fill="#fcd9b6" stroke="${INK}" stroke-width="5.5"/>` +
      `<path d="M-45 -52Q-36 -98 0 -96T45 -52Q14 -74 -45 -52Z" fill="${INK}"/>` +
      brows + `<circle cx="-15" cy="-46" r="5" fill="${INK}"/><circle cx="15" cy="-46" r="5" fill="${INK}"/>` +
      `<circle cx="-27" cy="-34" r="7" fill="#fda4af" opacity=".65"/><circle cx="27" cy="-34" r="7" fill="#fda4af" opacity=".65"/>` +
      mouth, s);
  };
  // 纯净室内背景（无左侧小窗，避免挡住大物体）
  const plainRoom = (y = 560) => `<rect x="-400" y="-200" width="2080" height="${y + 200}" fill="#fff8e8"/><rect x="-400" y="${y}" width="2080" height="${920 - y}" fill="#e9c08b"/><path d="M-400 ${y}H1680" stroke="${INK}" stroke-width="6"/>`;
  // 院子背景（天空画到最顶，左阴凉树荫，右温暖阳光）
  const yard = () => `<rect x="-400" y="-200" width="2080" height="645" fill="#e0f2fe"/><rect x="-400" y="445" width="2080" height="475" fill="#dcfce7"/>` +
    `<rect x="140" y="340" width="980" height="170" rx="18" fill="#e9c08b" stroke="#8b5a2b" stroke-width="6"/>` +
    `<rect x="140" y="340" width="490" height="170" rx="18" fill="#64748b" opacity=".24"/>` +
    `<path d="M95 445V210" stroke="#8b5a2b" stroke-width="34" stroke-linecap="round"/><circle cx="115" cy="145" r="120" fill="#4ade80" stroke="${INK}" stroke-width="6"/><circle cx="240" cy="175" r="88" fill="#22c55e" stroke="${INK}" stroke-width="6"/><circle cx="355" cy="135" r="72" fill="#4ade80" stroke="${INK}" stroke-width="6"/>` +
    `<circle cx="1010" cy="155" r="52" fill="#fde047" stroke="#f59e0b" stroke-width="6"/>` +
    [-35, -10, 15, 40].map(a => `<path d="M${n1(1010 - Math.cos(a * .017 + 1.1) * 72)} ${n1(155 + Math.sin(a * .017 + 1.1) * 72)}L${n1(1010 - Math.cos(a * .017 + 1.1) * 140)} ${n1(155 + Math.sin(a * .017 + 1.1) * 140)}" stroke="#f59e0b" stroke-width="6" stroke-linecap="round" opacity=".7"/>`).join('');
  // 窗边背景：宽桌面 + 仅留一扇大窗
  const winRoom = () => plainRoom(365) +
    `<rect x="440" y="96" width="400" height="220" rx="14" fill="#e0f2fe" stroke="#8b5a2b" stroke-width="7"/><path d="M640 96V316M440 206H840" stroke="#8b5a2b" stroke-width="6"/>`;
  // 折扇 + 握着扇子的手（从右边近处伸入，手+袖子不超过 1/4 屏宽）
  const fan = (x, y, s = 1, active = 1) => at(x, y, `<path d="M0 0L-66 -74A98 98 0 0 1 66 -74Z" fill="#fde68a" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M0 0V-96M0 0L-34 -88M0 0L34 -88" stroke="#d97706" stroke-width="3.5"/><path d="M0 0V36" stroke="#8b5a2b" stroke-width="10" stroke-linecap="round"/>`, s, active ? -20 + Math.sin(t / 130) * 24 : -10);
  const fanHand = (x, y, s = 1, active = 1) => {
    const a = active ? -18 + Math.sin(t / 130) * 22 : -10;
    return at(x, y, `<rect x="26" y="-8" width="1400" height="58" rx="12" fill="#f472b6" stroke="${INK}" stroke-width="5.5"/>` +
      at(0, 12, `<path d="M0 0L-66 -74A98 98 0 0 1 66 -74Z" fill="#fde68a" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M0 0V-96M0 0L-34 -88M0 0L34 -88" stroke="#d97706" stroke-width="3.5"/><path d="M0 0V34" stroke="#8b5a2b" stroke-width="10" stroke-linecap="round"/>`, 1, a) +
      `<ellipse cx="14" cy="22" rx="34" ry="26" fill="#fcd9b6" stroke="${INK}" stroke-width="5.5"/><path d="M-8 14Q12 6 32 14M-6 26Q14 20 32 26" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`, s);
  };
  // 从下边伸上来的手握扇子（用于实验二）
  const fanHandUp = (x, y, s = 1, active = 1) => {
    const a = active ? Math.sin(t / 120) * 26 : 0;
    return at(x, y,
      `<rect x="-26" y="34" width="52" height="500" rx="12" fill="#f472b6" stroke="${INK}" stroke-width="5.5"/>` +
      at(0, 12, `<path d="M0 0L-66 -74A98 98 0 0 1 66 -74Z" fill="#fde68a" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M0 0V-96M0 0L-34 -88M0 0L34 -88" stroke="#d97706" stroke-width="3.5"/><path d="M0 0V34" stroke="#8b5a2b" stroke-width="10" stroke-linecap="round"/>`, 1, a) +
      `<ellipse cx="0" cy="28" rx="30" ry="24" fill="#fcd9b6" stroke="${INK}" stroke-width="5.5"/>`, s);
  };
  // 抓揉手帕的手（从左边近处伸入）
  const grabHand = (x, y, s = 1) => `<g transform="translate(${n1(x)},${n1(y)}) scale(${s})">` +
    `<rect x="-1520" y="-34" width="1450" height="68" rx="14" fill="#f472b6" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M-74 -30H18C44 -30 62 -10 56 14C50 34 26 42 8 36C-10 38 -36 36 -74 30Z" fill="#fcd9b6" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
    `<path d="M12 -16Q44 -14 48 6M6 2Q42 4 44 22M-2 18Q32 22 30 34" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></g>`;
  // 大人的手（水平伸入，橙色袖子）
  const adultHand = (x, y, s = 1, dir = 1) => `<g transform="translate(${n1(x)},${n1(y)}) scale(${(s * dir).toFixed(2)},${s.toFixed(2)})">` +
    `<rect x="68" y="-36" width="1600" height="72" rx="14" fill="#fb923c" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M72 -32H-20C-54 -32 -74 -20 -118 -18C-134 -17 -134 0 -118 1H-66H-128C-144 1 -144 18 -128 18H-66H-116C-132 18 -132 35 -116 35H-44C-20 35 10 36 72 36Z" fill="#fcd9b6" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/></g>`;
  // 从画面下边伸上来的大人的手（点炉子开火/关火，只露一小段袖子）
  const adultHandUp = (x, y, s = 1) => at(x, y,
    `<rect x="-34" y="42" width="68" height="600" rx="14" fill="#fb923c" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M-30 46V-16C-30 -44 -20 -64 -18 -96C-17 -110 0 -110 1 -96V-52V-106C1 -120 18 -120 18 -106V-52V-92C18 -106 34 -106 34 -92V-30C34 -6 35 16 34 46Z" fill="#fcd9b6" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`, s);
  // 只留温度计，不带两个紫色小问号（外面另有问号牌盖着）
  const thBlank = (x, y, H) => th100(x, y, 100, H, { hide: 1 }).replace(/<rect[^>]*stroke="#7c3aed"[^>]*\/>\s*<text[^>]*>[^<]*<\/text>/g, '');
  // 遮住温度计红线和刻度的问号牌（没揭晓答案前绝不露红线高低）
  const maskQ = (x, y, w = 160, h = 300) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="18" fill="#fff7ed" stroke="${ORANGE}" stroke-width="6"/>` +
    txt(x + w / 2 + 8, y + h / 2 + 4, '？', 96, ORANGE);
  // 阳台背景：左边有阳台的墙，天空画到最顶
  const balcony = () => `<rect x="-400" y="-200" width="2080" height="650" fill="#bae6fd"/><rect x="-400" y="450" width="2080" height="470" fill="#f3e5d0"/>` +
    `<rect x="-400" y="-200" width="735" height="652" fill="#fff7e6" stroke="#d6c4a8" stroke-width="6"/>` +
    `<circle cx="1010" cy="155" r="50" fill="#fde047" stroke="#f59e0b" stroke-width="6"/>` +
    `<path d="M335 410H1100M335 460H1100" stroke="#94a3b8" stroke-width="8"/>` +
    [380, 480, 580, 680, 780, 880, 980, 1080].map(x => `<path d="M${x} 410V565" stroke="#94a3b8" stroke-width="7"/>`).join('') +
    rack(195, 360, 920);
  // 沸腾气泡：越往上越大，到水面破开
  const boilBubbles = (x, y, w, h, k = 1) => k < .04 ? '' : Array.from({ length: Math.max(2, Math.round(14 * k)) }, (_, i) => {
    const q = ((t / 1200) + i * .273) % 1, bx = x + (((i * 43) % 100) / 100 - .5) * w + Math.sin(t / 150 + i) * 6;
    const by = y - q * h, r = (4 + (i % 3) * 2.5) * (.55 + q * 1.45);
    return q > .92 ? `<path d="M${n1(bx - r)} ${n1(by)}Q${n1(bx)} ${n1(by - r * .7)} ${n1(bx + r)} ${n1(by)}" fill="none" stroke="#38a3d1" stroke-width="3.5" opacity="${((1 - q) * 12).toFixed(2)}"/>`
      : `<circle cx="${n1(bx)}" cy="${n1(by)}" r="${n1(r)}" fill="#f4fcff" stroke="#38a3d1" stroke-width="3"/>`;
  }).join('');
  // 温度线图（80℃→100℃斜线 + 100℃平线）：数字大号且在框内，绝不压边框
  const chart100 = (x, y, w, h, prog = 1, hiFlat = 0) => {
    const x0 = x + 106, y0 = y + h - 48, cw = w - 134, ch = h - 78;
    const yV = v => y0 - (v - 70) / 45 * ch;
    const y100 = yV(100), y80 = yV(80), xMid = x0 + cw * .45;
    let pts = '';
    if (prog > .01) {
      const p1 = Math.min(1, prog / .45), xe1 = mix(x0, xMid, p1), ye1 = mix(y80, y100, p1);
      pts = `M${n1(x0)} ${n1(y80)}L${n1(xe1)} ${n1(ye1)}`;
      if (prog > .45) { const p2 = Math.min(1, (prog - .45) / .55); pts += `L${n1(mix(xMid, x0 + cw, p2))} ${n1(y100)}`; }
    }
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="#fffefb" stroke="#8b5a2b" stroke-width="6"/>` +
      `<path d="M${x0} ${y + 24}V${y0}H${x0 + cw + 14}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M${x0} ${n1(y100)}H${x0 + cw}" stroke="#fca5a5" stroke-width="4" stroke-dasharray="10 8"/>` +
      txt(x0 - 52, y100, '100℃', 28, RED) + txt(x0 - 48, y80, '80℃', 28, INK) +
      txt(x0 + cw - 20, y0 + 26, '时间', 26, '#6f5f50') + txt(x0 - 44, y + 26, '温度', 26, '#6f5f50') +
      (pts ? `<path d="${pts}" fill="none" stroke="${RED}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>` : '') +
      (hiFlat ? `<ellipse cx="${n1((xMid + x0 + cw) / 2)}" cy="${n1(y100)}" rx="${n1(cw * .3)}" ry="28" fill="none" stroke="${ORANGE}" stroke-width="7" stroke-dasharray="12 8"/>` : '');
  };
  // 厨房锅 + 炉火：可选插进水里的温度计（hide=1 时用问号牌完全盖住红线和刻度）
  const pot2 = (x, y, s = 1, fire = 'big', lv = .72, thMode = 0) => {
    const fH = fire === 'big' ? 1.55 : .78, bK = fire === 'big' ? 1.15 : .55;
    const wH = Math.max(18, 128 * lv);
    const thPart = !thMode ? '' : thMode === 'hide'
      ? thBlank(32, 22, 315) + maskQ(-32, -318, 160, 245)
      : th100(32, 22, 100, 315, { lit: 100 });
    return at(x, y,
      `<path d="M-112 68H112M-88 68L-102 126M88 68L102 126" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>` +
      (fire === 'big' ? [-44, 0, 44].map((d, j) => heat(d, 102, j === 1 ? fH : fH * .85, false)).join('') : heat(0, 108, fH, false)) +
      `<rect x="-132" y="-82" width="26" height="22" rx="8" fill="#64748b" stroke="${INK}" stroke-width="5"/><rect x="106" y="-82" width="26" height="22" rx="8" fill="#64748b" stroke="${INK}" stroke-width="5"/>` +
      `<path d="M-108 -108H108V42Q108 62 84 62H-84Q-108 62 -108 42Z" fill="#e2e8f0" stroke="${INK}" stroke-width="7"/>` +
      `<path d="M-98 ${n1(54 - wH)}H98V42Q98 54 84 54H-84Q-98 54 -98 42Z" fill="#7dd3fc"/>` +
      boilBubbles(0, 48, 168, wH - 12, bK) +
      fog(-62, -135, fire === 'big' ? .85 : .4, fire === 'big' ? .8 : .5) + thPart, s);
  };
  // 角落里的阳台演出服小卡（移到最右上角空白处，绝不挡卡和字）
  const miniSuit = (wet, x = 1135, y = 165) => at(x, y, `<rect x="-78" y="-72" width="156" height="144" rx="18" fill="#bae6fd" stroke="#8b5a2b" stroke-width="5"/>` +
    `<path d="M-68 -48H68" stroke="#8b5a2b" stroke-width="5"/>` + suit(0, 10, .42, wet, 1));
  // 想法泡泡（从左下角饺子头上冒出）
  const thoughtCloud = (inside) => {
    const E = [[430, 320, 130, 105], [565, 225, 150, 115], [765, 218, 165, 115], [920, 315, 130, 125], [775, 415, 185, 105], [540, 415, 165, 105], [670, 315, 195, 115]];
    return E.map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a + 6}" ry="${b + 6}" fill="${INK}"/>`).join('') +
      `<circle cx="310" cy="450" r="18" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="256" cy="488" r="11" fill="#fff" stroke="${INK}" stroke-width="5"/>` +
      E.map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#fff"/>`).join('') + inside;
  };

  // 实验和配图也要用的画具，把名字写进来，那边就能用 H.suit(…)、H.hanky(…)
  const SHARE = { plainRoom, wallClock, suit, hanky, board3, rack, armBack, realKid, yard, winRoom, fan, fanHand, fanHandUp, grabHand, adultHand, adultHandUp, thBlank, maskQ, balcony, boilBubbles, chart100, pot2 };

  const SC = {
    // ---- 1 湿透的演出服（引出悬念） ----
    e01() { top = title('演出服还湿漉漉的！', ORANGE);
      const basin = `<path d="M405 520H635L612 582H428Z" fill="#fca5a5" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><ellipse cx="520" cy="520" rx="115" ry="18" fill="#fee2e2" stroke="${INK}" stroke-width="5"/><ellipse cx="520" cy="524" rx="88" ry="12" fill="#7dd3fc"/>`;
      const hook = `<circle cx="520" cy="176" r="11" fill="#8b5a2b" stroke="${INK}" stroke-width="4"/><path d="M520 185V206Q520 218 532 214" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
      return room(560) + wallClock(930, 190, 10, lin(0, 1) * 5, 1.1) + hook + basin +
        suit(520, 336, 1.08, 1, 1) +
        op(R(.62, .76), tag(830, 415, '还湿着！', BLUE, '#f0f9ff', 42)); },
    e02() { top = title('湿衣服贴在手上，好凉？', ORANGE);
      // 放大手背（从左边近处伸来，只露一小段袖子），湿衣服挂在挂钩上且下边落在桌上；软袖口只搭住手背一半，五个手指全露出来
      const shrink = R(.48, .78), hx = mix(295, 240, shrink), hy = mix(435, 405, shrink);
      const hook = `<circle cx="585" cy="186" r="10" fill="#8b5a2b" stroke="${INK}" stroke-width="4"/><path d="M585 194V212" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
      const cuff = `<path d="M525 325C470 338 415 362 338 386C312 396 308 430 332 446C364 466 420 458 475 432C505 418 525 412 540 416Z" fill="#2563eb" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>` +
        `<path d="M460 368Q412 384 352 406M470 398Q422 414 366 432" fill="none" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round"/>` +
        drop(355, 456 + ((t / 950) % 1) * 32, .18);
      return room(560) + hook + suit(585, 365, 1.15, 1, 1) + armBack(hx, hy, 1.38, -1) + cuff +
        op(R(.55, .72), tag(865, 245, '凉飕飕？', ORANGE, '#fff7ed', 42)); },
    e03() { top = title('帮衣服快点变干', BLUE);
      return plainRoom(560) + board3(0, 640, 345, 1, [R(.42, .56), R(.6, .74), R(.78, .92)]); },
    e04() { top = title('两个小问号', ORANGE);
      const dropIn = R(0, .25);
      return room(560) + rack(195) + suit(500, mix(260, 326, dropIn), 1.08, 1, 1) +
        op(R(.3, .46), arrow(725, 285, 622, 315, ORANGE, 8) + tag(865, 275, '为什么变干？', ORANGE, '#fff7ed', 36)) +
        op(R(.62, .78), arrow(725, 430, 560, 415, BLUE, 8) + tag(865, 435, '为什么发凉？', BLUE, '#f0f9ff', 36)); },
    // ---- 2 悄悄飞走的水——蒸发与吸热 ----
    e05() { top = title('湿衣服怎么干了？', BLUE);
      const dry = lin(.15, .95);
      // 右边大圆镜：衣服纤维上的水分子一个一个离开同伴飞走
      const inside = `<rect x="-200" y="20" width="400" height="190" fill="#93c5fd"/><rect x="-200" y="20" width="400" height="190" fill="#2563eb" opacity="${(0.65 * (1 - dry * .85)).toFixed(2)}"/>` +
        Array.from({ length: 9 }, (_, i) => {
          const col = i % 3, row = Math.floor(i / 3), bx = (col - 1) * 95, by = 48 + row * 48;
          if (row > 0) return mol(bx + Math.sin(t / 320 + i) * 7, by + Math.cos(t / 290 + i) * 6, .92);
          const q = lin(.12 + col * .24, .52 + col * .24);
          return op(1 - clamp((q - .7) * 3.3), mol(bx + Math.sin(t / 150 + i) * 10, mix(by, -175, ease(q)), .92));
        }).join('');
      return room(560) + rack(195, 230, 630) + suit(430, 326, 1.05, 1 - dry * .92, 1) +
        link(455, 345, 22, 855, 320, 185) + lensC(855, 320, 185, inside, 'e05') +
        op(R(.6, .74), tag(855, 555, '水 → 水蒸气', VIO, '#f5f3ff', 38)); },
    e06() { top = title('没烧开，怎么跑出来的？', ORANGE);
      const y25 = 485 - 44 - (25 + 10) / 120 * (350 - 70);
      // 屋里温度计挂在墙上的木板上
      const wallTh = `<rect x="762" y="106" width="232" height="408" rx="18" fill="#fef3c7" stroke="#8b5a2b" stroke-width="5"/><circle cx="838" cy="122" r="7" fill="#8b5a2b"/>` +
        `<path d="M846 ${n1(y25)}H1010" stroke="${RED}" stroke-width="4.5" stroke-dasharray="9 7"/>` +
        th100(815, 485, 25, 350);
      return room(560) + rack(195, 230, 610) + suit(420, 330, 1.02, .55, 1) + wallTh +
        op(R(.15, .3), tag(1115, y25, '25℃ 没烧开', ORANGE, '#fff7ed', 30)) +
        op(R(.55, .7), quest(685, 275, 110)); },
    e07() { top = title('钻到水面看一看', BLUE);
      const fast = R(.52, .85);
      const inside = `<path d="M-210 -10H210V210H-210Z" fill="#dff4fe"/>` +
        Array.from({ length: 12 }, (_, i) => {
          const isTop = i < 3;
          const bx = isTop ? (i - 1) * 105 : ((i % 3) - 1) * 98 + (Math.floor(i / 3) % 2 ? 22 : -22);
          const by = isTop ? 14 : 62 + Math.floor((i - 3) / 3) * 44;
          const jx = Math.sin(t / (isTop ? 110 : 340) + i * 2.1) * (isTop ? 10 + 14 * fast : 9);
          const jy = Math.cos(t / (isTop ? 95 : 310) + i * 1.7) * (isTop ? 8 + 16 * fast : 7);
          return mol(bx + jx, by + jy, .95);
        }).join('');
      return room(560) + glass(350, 540, 210, 250, .65, '#7dd3fc') +
        link(350, 388, 24, 825, 330, 198) + lensC(825, 330, 198, inside, 'e07') +
        op(R(.12, .25), tag(350, 242, '水面', BLUE, '#f0f9ff', 36)) +
        op(R(.68, .82), tag(825, 570, '跑得快', ORANGE, '#fff7ed', 38)); },
    e08() { top = title('最上面的先飞走', VIO);
      // 下面 9 个留在水里；上面 3 个一个接一个飞出圆镜外，慢慢变淡（不被镜框切半）
      const stay = `<path d="M-210 -10H210V210H-210Z" fill="#dff4fe"/>` +
        Array.from({ length: 9 }, (_, j) => {
          const i = j + 3, bx = ((i % 3) - 1) * 98 + (Math.floor(i / 3) % 2 ? 22 : -22), by = 62 + Math.floor(j / 3) * 44;
          return mol(bx + Math.sin(t / 340 + i * 2.1) * 9, by + Math.cos(t / 310 + i * 1.7) * 7, .95);
        }).join('');
      const flyOut = [0, 1, 2].map(i => {
        const q = lin(.12 + i * .26, .48 + i * .26);
        const mx = 825 + (i - 1) * 100 + Math.sin(t / 110 + i * 2) * 10 + (i - 1) * 32 * q;
        const my = 330 + mix(14, -245, ease(q));
        return op(1 - clamp((q - .65) * 2.85), mol(mx, my, .95));
      }).join('');
      return room(560) + glass(350, 540, 210, 250, .65, '#7dd3fc') +
        link(350, 388, 24, 825, 330, 198) + lensC(825, 330, 198, stay, 'e08') + flyOut +
        op(R(.6, .74), tag(825, 570, '悄悄飞走', VIO, '#f5f3ff', 40)); },
    e09() { top = title('不用烧开，叫蒸发', BLUE);
      const lv = mix(.66, .62, lin(.15, .95));
      const surfY = 545 - 10 - 254 * lv;
      // 水分子从水面不同地方分散飞走，绝不排成斜线
      const fly = [[-78, .08, 2100], [52, .44, 2600], [-14, .76, 2300], [82, .22, 2800], [-46, .61, 2500]].map(([dx, ph, spd], i) => {
        const q = ((t / spd) + ph) % 1;
        return op(Math.min(1, q * 5) * (1 - q * .85), mol(600 + dx + Math.sin(t / 290 + i * 2.3) * 14, surfY - 8 - q * 155, .72));
      }).join('');
      return room(560) + glass(600, 545, 250, 280, lv, '#7dd3fc') + fly +
        op(R(.3, .44), tag(325, 350, '只在表面', GREEN, '#f0fdf4', 36) + arrow(425, 355, 488, surfY, GREEN, 8)) +
        op(R(.72, .85), tag(900, 305, '蒸发', BLUE, '#f0f9ff', 48)); },
    e10() { top = title('变凉也是因为蒸发吗？', ORANGE);
      // e10、e11、e12 统一用同一只手、同一位置 (265,465)、同一方向(从左伸入，短袖子)
      const waterFilm = `<path d="M168 424C215 414 295 414 358 424C364 428 358 438 348 437C292 429 216 429 174 436Z" fill="#7dd3fc" opacity=".85"/>` +
        drop(210, 418, .15) + drop(272, 415, .17) + drop(332, 420, .14);
      const fly = [[210, .12, 2100], [272, .52, 2400], [332, .81, 2200]].map(([sx, ph, spd], i) => {
        const q = ((t / spd) + ph) % 1;
        return op(Math.min(1, q * 5) * (1 - q * .85), mol(sx + Math.sin(t / 240 + i * 2) * 10, 414 - q * 150, .72));
      }).join('');
      return room(560) + armBack(265, 465, 1.12, -1) + waterFilm + fly +
        op(R(.35, .5), quest(640, 275, 110)) +
        op(R(.58, .72), tag(860, 275, '蒸发 → 变凉？', ORANGE, '#fff7ed', 38)); },
    e11() { top = title('飞出去，得先得到热', RED);
      // 与 e10 同一只手同一位置；结尾圆镜里水里仍留 3 个水分子，上面 3 个被小火苗逐一碰到才飞走
      const items = [[-82, .34], [0, .54], [82, .74]];
      const stayInWater = [[-96, 18], [-8, 22], [86, 16]].map(([dx, dy], i) => mol(dx + Math.sin(t / 260 + i * 2) * 7, dy + Math.cos(t / 240 + i) * 4, .95)).join('');
      const inside = `<rect x="-210" y="34" width="420" height="190" fill="#fcd9b6"/>` +
        `<rect x="-210" y="-14" width="420" height="50" fill="#bae6fd" opacity=".88"/>` + stayInWater +
        items.map(([dx, hitAt], i) => {
          const fK = lin(hitAt - .2, hitAt), mK = lin(hitAt, Math.min(1, hitAt + .28));
          const fy = mix(118, 10, ease(fK)), my = mix(6, -185, ease(mK));
          const flame = fK > .02 && mK < .85 ? op(1 - clamp((mK - .4) * 2.5), heat(dx, mK > 0 ? my + 18 : fy, .6, false)) : '';
          return flame + op(1 - clamp((mK - .68) * 3.2), mol(dx + Math.sin(t / 160 + i * 2) * 8, my, .95));
        }).join('');
      return room(560) + armBack(265, 465, 1.12, -1) +
        `<path d="M168 424C215 414 295 414 358 424C364 428 358 438 348 437C292 429 216 429 174 436Z" fill="#7dd3fc" opacity=".85"/>` +
        link(272, 422, 24, 835, 325, 194) + lensC(835, 325, 194, inside, 'e11') +
        op(R(.16, .28), tag(835, 566, '得到热', RED, '#fef2f2', 40)); },
    e12() { top = title('带走了热，就觉得凉', BLUE);
      // 接着 e11 同一只手同一圆镜：水里留 2 个水分子，皮肤里 6 朵小火苗随 4 个水分子逐一带走只剩 2 朵，再出现“好凉！”
      const take = [[-95, .14], [-32, .32], [32, .50], [95, .68]];
      const skinFlames = [[-110, 95, 0], [-48, 118, 1], [12, 92, 2], [78, 115, 3], [-16, 146, -1], [56, 142, -1]];
      const stayInWater = [[-64, 20], [58, 18]].map(([dx, dy], i) => mol(dx + Math.sin(t / 280 + i * 2) * 7, dy, .95)).join('');
      const inside = `<rect x="-210" y="34" width="420" height="190" fill="#fcd9b6"/>` +
        `<rect x="-210" y="-14" width="420" height="50" fill="#bae6fd" opacity=".82"/>` + stayInWater +
        skinFlames.map(([fx, fy, ti]) => {
          if (ti < 0) return heat(fx, fy, .52, false);
          return op(1 - lin(take[ti][1] - .06, take[ti][1] + .02), heat(fx, fy, .52, false));
        }).join('') +
        take.map(([dx, st], i) => {
          const q = lin(st, Math.min(1, st + .28)), my = mix(10, -185, ease(q));
          return op(1 - clamp((q - .65) * 3), (q > .02 ? heat(dx + 22, my + 8, .5, false) : '') + mol(dx + Math.sin(t / 180 + i) * 8, my, .95));
        }).join('');
      return room(560) + armBack(265, 465, 1.12, -1) +
        `<path d="M168 424C215 414 295 414 358 424C364 428 358 438 348 437C292 429 216 429 174 436Z" fill="#7dd3fc" opacity=".78"/>` +
        link(272, 422, 24, 835, 325, 194) + lensC(835, 325, 194, inside, 'e12') +
        op(R(.18, .3), tag(380, 245, '蒸发吸热', RED, '#fef2f2', 38)) +
        op(R(.76, .88), tag(835, 566, '好凉！', BLUE, '#f0f9ff', 42)); },
    e13() { top = title('游泳上岸，风一吹好冷', BLUE);
      // 真实泳池（池边瓷砖 + 水波），大一点的泳裤光脚小朋友站池边，风从左吹来，水分子带小火苗从湿胳膊和身体飞走（不从头发冒！）
      const pool = `<rect x="-400" y="0" width="2080" height="480" fill="#e0f2fe"/><rect x="-400" y="480" width="2080" height="240" fill="#f5e6cc"/>` +
        `<path d="M-400 508H470L430 720H-400Z" fill="#38bdf8" stroke="#0284c7" stroke-width="6"/>` +
        `<path d="M-400 492H486L470 512H-400Z" fill="#fffefb" stroke="#cbd5e1" stroke-width="4"/>` +
        [0, 1, 2].map(i => `<path d="M${190 + i * 65 + Math.sin(t / 500 + i) * 14} ${545 + i * 38}q22 -8 44 0t44 0" fill="none" stroke="#e0f2fe" stroke-width="5" stroke-linecap="round"/>`).join('');
      const wind = [0, 1, 2].map(i => {
        const q = ((t / 1500) + i * .33) % 1;
        return op(Math.sin(q * Math.PI) * .8, `<path d="M${n1(160 + q * 360)} ${280 + i * 70}Q${n1(240 + q * 360)} ${264 + i * 70} ${n1(320 + q * 360)} ${280 + i * 70}" fill="none" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/>`);
      }).join('');
      const fly = [[575, 425, 0], [635, 415, .33], [610, 455, .66]].map(([sx, sy, ph], i) => {
        const q = ((t / 1900) + ph) % 1;
        return op(Math.min(1, q * 5) * (1 - q * .8), heat(sx + q * 95, sy - q * 85, .45, false) + mol(sx + 20 + q * 105, sy - 10 - q * 95, .72));
      }).join('');
      return pool + sun + wind + realKid(605, 385, 'swim', 1.25) +
        drop(565, 430, .18) + drop(645, 426, .18) + drop(608, 458, .17) + fly +
        op(R(.55, .7), tag(920, 285, '上岸发冷', BLUE, '#f0f9ff', 40)); },
    e14() { top = title('出汗帮身体凉快一点', GREEN);
      // 大一点的真实小朋友，汗珠在额角/太阳穴（不挡眼睛），水分子带小火苗从额角汗珠往右上飞走（不从头发冒！），汗珠变少，表情从热得皱眉变成笑
      const sweat = 1 - lin(.35, .92), isCool = lp > .62;
      const fly = [[636, 308, 0], [564, 310, .45]].map(([sx, sy, ph], i) => {
        const q = ((t / 1900) + ph) % 1, dir = i === 0 ? 1 : -1;
        return op(R(.25, .4) * Math.min(1, q * 5) * (1 - q * .8), heat(sx + dir * q * 78, sy - q * 72, .45, false) + mol(sx + dir * (22 + q * 88), sy - 10 - q * 82, .72));
      }).join('');
      return `<rect x="-400" y="0" width="2080" height="490" fill="#fef9c3"/><rect x="-400" y="490" width="2080" height="230" fill="#e7d5b8"/>` +
        sun + realKid(600, 385, isCool ? 'cool' : 'hot', 1.25) +
        op(sweat, drop(566, 310, .15 * (.4 + .6 * sweat)) + drop(634, 310, .15 * (.4 + .6 * sweat))) + fly +
        op(R(.64, .82), `<path d="M668 358Q702 352 728 364M670 374Q704 376 726 388" fill="none" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>` + tag(915, 290, '出汗变凉快', GREEN, '#f0fdf4', 40)); },
    // ---- 3 干衣秘籍一二三（晒一晒、摊一摊、吹一吹） ----
    e15() { top = title('怎么蒸发得更快？', ORANGE);
      const pulse = .72 + .28 * Math.sin(t / 180);
      return plainRoom(560) + board3(0, 640, 335, 1, [pulse, pulse, pulse]) +
        op(R(.55, .7), tag(640, 558, '怎么变快？', ORANGE, '#fff7ed', 40)); },
    e16() { top = title('两块一样湿的手帕', BLUE);
      return plainRoom(365) + hanky(420, 470, 1.02, 1, 1) + hanky(860, 470, 1.02, 1, 1) +
        op(R(.15, .3), tag(640, 225, '两块一样湿', BLUE, '#f0f9ff', 38)) +
        op(R(.55, .7), tag(640, 575, '只改一个条件', ORANGE, '#fff7ed', 38)); },
    e17() { top = title('阴凉处 vs 晒太阳', ORANGE);
      return yard() + hanky(420, 435, 1.0, 1, 1) + hanky(860, 435, 1.0, 1, 1) +
        op(R(.22, .36), tag(420, 558, '阴凉', BLUE, '#f0f9ff', 36)) +
        op(R(.45, .58), tag(860, 558, '晒太阳', ORANGE, '#fff7ed', 36)) +
        op(R(.72, .85), quest(640, 285, 115)); },
    e18() { top = lp < .42 ? title('哪块先干？', ORANGE) : title('晒太阳的先干！', RED);
      const k = lin(.12, .95);
      // 水分子分散到整块手帕不同位置飞走，绝不挤在上边；阴凉处也慢慢飞出几个
      const flyL = [[-66, 22, .12, 3100], [54, -14, .64, 3400]].map(([dx, dy, ph, spd]) => {
        const q = ((t / spd) + ph) % 1;
        return op(Math.min(1, q * 4) * (1 - q * .85), mol(420 + dx, 445 + dy - q * 110, .68));
      }).join('');
      const flyR = [[-92, 28, .05, 1650], [-42, -16, .42, 1900], [18, 32, .74, 1750], [72, -14, .22, 1850], [92, 24, .58, 1700], [-10, 6, .88, 2000]].map(([dx, dy, ph, spd], i) => {
        const q = ((t / spd) + ph) % 1;
        return op(Math.min(1, q * 5) * (1 - q * .85), mol(860 + dx + Math.sin(t / 230 + i * 2) * 10, 445 + dy - q * 155, .72));
      }).join('');
      return yard() + hanky(420, 435, 1.0, mix(1, .72, k), 1) + hanky(860, 435, 1.0, mix(1, .08, k), 1) +
        heatRun([[985, 185, 925, 435], [955, 198, 860, 448], [925, 210, 795, 435]], 1700, .7) +
        flyL + flyR +
        tag(420, 558, '阴凉', BLUE, '#f0f9ff', 34) +
        op(R(.55, .7), tag(860, 558, '暖和 → 跑得快', RED, '#fef2f2', 34)); },
    e19() { top = title('第一条秘籍：晒一晒', GREEN);
      return plainRoom(560) + board3(lp > .52 ? 1 : 0, 640, 335, 1) +
        op(R(.58, .72), tag(640, 558, '晒一晒：越暖和，越快', GREEN, '#f0fdf4', 36)); },
    e20() { top = title('第二个办法：同一个屋里', BLUE);
      return plainRoom(365) + hanky(350, 470, 1.02, 1, 1) + hanky(860, 470, 1.02, 1, 1) +
        op(R(.5, .66), tag(640, 235, '温度一样', BLUE, '#f0f9ff', 38)); },
    e21() { top = title('揉成团 vs 摊开', ORANGE);
      // 左手帕靠左放，手从左边伸入不超过 1/4 屏宽，抓揉成团再收回
      const crumple = R(.16, .52), handIn = R(.04, .16) * (1 - R(.54, .68));
      return plainRoom(365) + hanky(350, 470, 1.02, 1, 1 - crumple) + hanky(860, 470, 1.02, 1, 1) +
        op(handIn, grabHand(mix(120, 295, handIn), 462 + Math.sin(t / 110) * 6 * (crumple > 0 && crumple < 1 ? 1 : 0), 1.05)) +
        op(R(.36, .48), tag(350, 575, '揉成团', ORANGE, '#fff7ed', 36)) +
        op(R(.56, .68), tag(860, 575, '摊开', BLUE, '#f0f9ff', 36)) +
        op(R(.78, .9), quest(615, 265, 110)); },
    e22() { top = title('哪块会先干呢？', ORANGE);
      return plainRoom(365) + hanky(350, 470, 1.02, 1, 0) + hanky(860, 470, 1.02, 1, 1) +
        tag(350, 575, '揉成团', ORANGE, '#fff7ed', 34) + tag(860, 575, '摊开', BLUE, '#f0f9ff', 34) +
        op(R(.25, .4), arrow(350, 315, 350, 405, ORANGE, 9) + tag(350, 265, '它先干？', ORANGE, '#fff7ed', 40)); },
    e23() { top = lp < .55 ? title('看一看，谁先干？', ORANGE) : title('摊开的先干！', GREEN);
      const k = lin(.12, .95);
      const flyL = [[-28, -14, .1, 2900], [32, -8, .62, 3200]].map(([dx, dy, ph, spd]) => {
        const q = ((t / spd) + ph) % 1;
        return op(Math.min(1, q * 4) * (1 - q * .85), mol(350 + dx, 455 + dy - q * 115, .68));
      }).join('');
      const flyR = [[-92, 26, .06, 1750], [-42, -20, .38, 1950], [16, 30, .71, 1800], [64, -18, .19, 1900], [96, 20, .54, 1700], [-12, 2, .85, 2050]].map(([dx, dy, ph, spd], i) => {
        const q = ((t / spd) + ph) % 1;
        return op(Math.min(1, q * 5) * (1 - q * .85), mol(860 + dx + Math.sin(t / 220 + i * 2) * 10, 465 + dy - q * 155, .72));
      }).join('');
      return plainRoom(365) + hanky(350, 470, 1.02, mix(1, .84, k), 0) + hanky(860, 470, 1.02, mix(1, .08, k), 1) +
        flyL + flyR +
        tag(350, 575, '揉成团', ORANGE, '#fff7ed', 34) +
        op(R(.62, .76), tag(860, 575, '摊开的先干！', GREEN, '#f0fdf4', 36)); },
    e24() { top = title('第二条秘籍：摊一摊', GREEN);
      return plainRoom(560) + board3(lp > .52 ? 2 : 1, 640, 335, 1) +
        op(R(.58, .72), tag(640, 558, '摊一摊：摊得越开，越快', GREEN, '#f0fdf4', 36)); },
    e25() { top = title('没风 vs 吹风', ORANGE);
      const wind = [0, 1, 2].map(i => {
        const q = ((t / 1400) + i * .33) % 1;
        return op(R(.55, .7) * Math.sin(q * Math.PI) * .8, `<path d="M${n1(990 - q * 220)} ${420 + i * 32}Q${n1(945 - q * 220)} ${408 + i * 32} ${n1(900 - q * 220)} ${420 + i * 32}" fill="none" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/>`);
      }).join('');
      return winRoom() + hanky(390, 480, .98, 1, 1) + hanky(840, 480, .98, 1, 1) +
        op(R(.48, .64), fanHand(1040, 372, .92, 1)) + wind +
        op(R(.3, .44), tag(390, 578, '没风', BLUE, '#f0f9ff', 36)) +
        op(R(.58, .72), tag(840, 578, '吹风', ORANGE, '#fff7ed', 36)); },
    e26() { top = title('没风，水分子挤在旁边', ORANGE);
      // 去掉窗避免被圆镜遮住；五六个水分子紧紧挤在水面上方，下面一个想出来被挡住退回去
      const crowd = [[-66, 12], [-22, 6], [22, 12], [66, 6], [-44, -26], [2, -30], [46, -24]];
      const tryQ = wave(t, 1600), tryY = mix(82, 34, tryQ);
      const inside = `<rect x="-170" y="54" width="340" height="120" fill="#2563eb" opacity=".78"/>` +
        [[-72, 92], [68, 94]].map(([x, y], i) => mol(x + Math.sin(t / 280 + i) * 5, y, .82)).join('') +
        mol(0, tryY, .82) +
        crowd.map(([tx, ty], i) => {
          const q = lin(.04 + i * .07, .24 + i * .07);
          return mol(tx + Math.sin(t / 240 + i * 2) * 5, mix(62, ty, ease(q)) + Math.cos(t / 220 + i) * 4, .82);
        }).join('');
      return plainRoom(365) + hanky(390, 480, .98, .92, 1) + hanky(840, 480, .98, .92, 1) + fanHand(1040, 372, .92, 1) +
        link(390, 455, 24, 640, 232, 142) + lensC(640, 232, 142, inside, 'e26') +
        tag(390, 578, '没风', BLUE, '#f0f9ff', 34) +
        op(R(.52, .68), tag(930, 232, '挤在旁边', ORANGE, '#fff7ed', 36)); },
    e27() { top = title('风一吹，把它们吹走了！', GREEN);
      const k = lin(.12, .95);
      // 去掉窗；圆镜看右边那块，水层和水分子一起变少，最后剩很薄一层水和 2 个水分子
      const wTop = mix(42, 114, k);
      const blow = [[-65, -24, 0], [-18, -46, .1], [28, -32, .2], [72, -52, .3]];
      const next = [[-52, .34], [4, .52], [58, .70]];
      const inside = `<rect x="-170" y="${n1(wTop)}" width="340" height="160" fill="#2563eb" opacity=".75"/>` +
        [[-36, 122], [38, 124]].map(([x, y], i) => mol(x + Math.sin(t / 260 + i) * 6, y, .82)).join('') +
        [0, 1, 2].map(i => `<path d="M${n1(140 - ((t / 7 + i * 95) % 240))} ${-78 + i * 40}h-64" stroke="#0284c7" stroke-width="5.5" stroke-linecap="round" opacity=".55"/>`).join('') +
        blow.map(([bx, by, d]) => {
          const q = lin(.08 + d * .4, .46 + d * .4);
          return op(1 - clamp((q - .6) * 2.5), mol(mix(bx, -210, ease(q)), by - 22 * q, .82));
        }).join('') +
        next.map(([nx, st]) => {
          const q = lin(st, Math.min(1, st + .28));
          return op(1 - clamp((q - .7) * 3), mol(nx - 125 * ease(q), mix(wTop + 14, -120, ease(q)), .82));
        }).join('');
      return plainRoom(365) + hanky(390, 480, .98, .86, 1) + hanky(840, 480, .98, mix(.92, .12, k), 1) + fanHand(1040, 372, .92, 1) +
        link(840, 455, 24, 640, 232, 142) + lensC(640, 232, 142, inside, 'e27') +
        tag(840, 578, '吹风', ORANGE, '#fff7ed', 34) +
        op(R(.52, .68), tag(380, 232, '吹走了！', GREEN, '#f0fdf4', 38)); },
    e28() { top = title('第三条秘籍：吹一吹', GREEN);
      return plainRoom(560) + board3(lp > .52 ? 3 : 2, 640, 335, 1) +
        op(R(.58, .72), tag(640, 558, '吹一吹：有风就快', GREEN, '#f0fdf4', 36)); },
    e29() { top = title('挂到阳台上晾一晾', GREEN);
      // 钟挂在左边的阳台墙上，演出服只干了一半
      const wind = [0, 1, 2].map(i => {
        const q = ((t / 1500) + i * .33) % 1;
        return op(Math.sin(q * Math.PI) * .75, `<path d="M${n1(360 + q * 420)} ${260 + i * 65}Q${n1(425 + q * 420)} ${246 + i * 65} ${n1(490 + q * 420)} ${260 + i * 65}" fill="none" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/>`);
      }).join('');
      return balcony() + wallClock(225, 195, 10, 15 + lin(.1, .95) * 30, 1) +
        suit(640, 326, 1.08, mix(1, .5, lin(.15, .95)), 1) + wind +
        op(R(.55, .7), tag(930, 480, '三招一起用！', GREEN, '#f0fdf4', 38)); },
    // ---- 4 如果把水烧开呢？（安全提醒、沸腾与汽化） ----
    e30() { top = title('烤衣服最快？', ORANGE);
      return room(560) + thoughtCloud(
        burner(660, 435) + suit(660, 265, .72, .85, 1) + op(R(.5, .66), quest(830, 290, 95))
      ) + op(R(.6, .75), tag(915, 520, '烤衣服最快？', ORANGE, '#fff7ed', 36)); },
    e31() { top = title('不行！会着火', RED);
      const heater = at(955, 420, `<rect x="-66" y="-54" width="132" height="108" rx="16" fill="#e2e8f0" stroke="${INK}" stroke-width="5"/><rect x="-46" y="-34" width="92" height="22" rx="8" fill="#fb923c"/><rect x="-46" y="4" width="92" height="22" rx="8" fill="#fb923c"/><path d="M-48 -42L48 42M48 -42L-48 42" stroke="${RED}" stroke-width="11" stroke-linecap="round"/>`);
      return room(560) + thoughtCloud(
        burner(660, 435) + suit(660, 265, .72, .85, 1) +
        op(R(.06, .2), `<path d="M555 190L765 400M765 190L555 400" stroke="${RED}" stroke-width="18" stroke-linecap="round"/>`)
      ) + op(R(.48, .64), heater) + op(R(.18, .32), tag(955, 275, '不行！会着火', RED, '#fef2f2', 38)); },
    e32() { top = title('换成一杯水，请大人来烧', BLUE);
      // 去掉站着的大人，只留一只从画面下边伸上来的大人的手和一小段袖子
      const on = lp > .58, reach = R(.32, .56) * (1 - R(.72, .92));
      return room(560) +
        `<path d="M510 562H690M532 562L518 618M668 562L682 618" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><rect x="568" y="600" width="64" height="18" rx="6" fill="#94a3b8" stroke="${INK}" stroke-width="4"/>` +
        (on ? heat(600, 586, .95, false) : '') +
        glass(600, 554, 210, 230, .58, '#7dd3fc') +
        op(reach, adultHandUp(650, mix(770, 625, reach), .75)) +
        op(R(.18, .32), tag(890, 290, '换成水', BLUE, '#f0f9ff', 38)) +
        op(R(.55, .7), tag(890, 415, '大人来做', ORANGE, '#fff7ed', 38)); },
    e33() { top = title('很烫，站远一点', RED);
      // 去掉站着的大人，只留一只大人的手在炉子旁；汤圆和饺子都在红色安全线外面
      return room(530) + `<ellipse cx="600" cy="575" rx="310" ry="34" fill="#fee2e2" stroke="${RED}" stroke-width="6" stroke-dasharray="18 12"/>` +
        burner(600, 560) + glass(600, 490, 210, 220, .58, '#7dd3fc', boilBubbles(600, 480, 155, 105, .35)) + fog(585, 250, .65, .7) +
        adultHandUp(695, 620, .72) +
        op(R(.15, .3), tag(895, 325, '火、热水、热气很烫', RED, '#fef2f2', 34)); },
    e34() { top = title('水烧开，叫沸腾', RED);
      return room(560) + burner(600, 575) +
        glass(600, 505, 240, 250, .6, '#7dd3fc', boilBubbles(600, 492, 185, 130, 1.1)) + fog(590, 235, .9, .85) +
        op(R(.55, .72), tag(900, 315, '沸腾', RED, '#fef2f2', 48)); },
    e35() { top = title('蒸发和沸腾，都叫汽化', VIO);
      const flyL = [[-36, 0], [18, .45]].map(([dx, ph]) => { const q = ((t / 2200) + ph) % 1; return op(Math.min(1, q * 5) * (1 - q * .85), mol(360 + dx, 360 - q * 110, .62)); }).join('');
      const flyR = [[-40, 0], [0, .33], [42, .66]].map(([dx, ph]) => { const q = ((t / 1400) + ph) % 1; return op(Math.min(1, q * 5) * (1 - q * .85), mol(890 + dx, 310 - q * 110, .62)); }).join('');
      return room(560) + glass(360, 530, 170, 190, .62, '#7dd3fc') + flyL +
        burner(890, 555) + glass(890, 490, 175, 190, .58, '#7dd3fc', boilBubbles(890, 480, 128, 95, 1)) + flyR +
        op(R(.35, .52), arrow(460, 320, 560, 235, VIO, 8) + arrow(780, 320, 685, 235, VIO, 8) +
          mol(595, 185, .85) + mol(650, 165, .85) + mol(680, 205, .85)) +
        op(R(.62, .78), tag(625, 340, '汽化', VIO, '#f5f3ff', 50)) +
        op(R(.15, .28), tag(625, 465, '蒸发 + 沸腾', BLUE, '#f0f9ff', 34)); },
    e36() { top = title('蒸发：平时悄悄发生', BLUE);
      // 左杯亮，绝对没有气泡；右杯变淡
      const flyL = [[-42, 0], [0, .35], [40, .7]].map(([dx, ph]) => { const q = ((t / 2300) + ph) % 1; return op(Math.min(1, q * 5) * (1 - q * .85), mol(420 + dx, 345 - q * 125, .68)); }).join('');
      return room(560) + glass(420, 535, 200, 220, .62, '#7dd3fc') + flyL +
        op(.25, burner(890, 555) + glass(890, 490, 175, 190, .58, '#7dd3fc')) +
        op(R(.25, .4), tag(420, 215, '平时悄悄发生', BLUE, '#f0f9ff', 36)) +
        op(R(.65, .8), tag(660, 375, '只在表面', GREEN, '#f0fdf4', 36) + arrow(575, 375, 520, 392, GREEN, 8)); },
    e37() { top = title('沸腾要烧到 100℃', RED);
      // 温度计红球插进烧杯水里（不碰底），刻度在杯口上面；“到达 100℃”移到右边不挡刻度
      const c = mix(30, 100, R(.12, .72)), b = c > 98 ? 1 : 0;
      return room(560) + burner(530, 575) + glass(530, 505, 220, 220, .62, '#7dd3fc', boilBubbles(530, 495, 165, 115, b)) + fog(510, 255, b * .75, .7) +
        th100(590, 465, c, 330, { lit: b ? 100 : -1 }) +
        op(R(.68, .82), tag(945, 240, '到达 100℃', RED, '#fef2f2', 36)); },
    e38() { top = title('水里面也变成水蒸气', RED);
      return room(560) + burner(600, 580) +
        glass(600, 508, 280, 280, .64, '#7dd3fc', boilBubbles(600, 492, 220, 155, 1.35)) +
        op(R(.45, .62), tag(920, 330, '水里面也变气', RED, '#fef2f2', 36) + arrow(810, 355, 720, 395, RED, 8)); },
    e39() { top = title('气泡越升越大，到水面破开', BLUE);
      // 放大水中到水面：气泡清晰越升越大，到达水面咕嘟破开
      const bg = `<rect x="-400" y="0" width="2080" height="235" fill="#e0f2fe"/><rect x="-400" y="235" width="2080" height="485" fill="#7dd3fc"/>` +
        `<path d="M-400 235Q-100 218 200 235T800 235T1400 235" fill="none" stroke="#0284c7" stroke-width="7"/>`;
      const cols = [[360, 0], [540, .28], [720, .56], [890, .82]];
      const bs = cols.map(([bx, ph], i) => {
        const q = ((t / 2200) + ph) % 1, by = mix(590, 228, q), r = mix(14, 54, q);
        if (q > .88) {
          const pk = (q - .88) / .12;
          return op(1 - pk, `<path d="M${n1(bx - r - pk * 24)} 232Q${n1(bx)} ${n1(200 - pk * 25)} ${n1(bx + r + pk * 24)} 232" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>` +
            mol(bx - 18, 210 - pk * 65, .75) + mol(bx + 22, 195 - pk * 75, .75));
        }
        return `<circle cx="${n1(bx + Math.sin(t / 220 + i) * 10)}" cy="${n1(by)}" r="${n1(r)}" fill="#f0f9ff" stroke="#0284c7" stroke-width="5"/>` +
          `<path d="M${n1(bx - r * .5)} ${n1(by - r * .3)}A${n1(r * .65)} ${n1(r * .65)} 0 0 1 ${n1(bx + r * .1)} ${n1(by - r * .6)}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;
      }).join('');
      return bg + bs + op(R(.35, .52), tag(955, 165, '越升越大', BLUE, '#f0f9ff', 40)); },
    // ---- 5 烧开了还一直加热，水会更烫吗？（沸腾时温度不变） ----
    e40() { top = title('水温还会继续升吗？', ORANGE);
      // 只有饺子想象的泡泡里红线冲破 100℃ 冲到 120℃，旁边打问号
      const shoot = R(.25, .82), topY = mix(242, 162, shoot);
      const fakeTh = `<rect x="615" y="150" width="38" height="235" rx="19" fill="#fff" stroke="${INK}" stroke-width="5"/>` +
        `<rect x="625" y="${n1(topY)}" width="18" height="${n1(378 - topY)}" rx="4" fill="${RED}"/>` +
        `<circle cx="634" cy="390" r="28" fill="${RED}" stroke="${INK}" stroke-width="5"/>` +
        `<path d="M658 242H682M658 192H682" stroke="${INK}" stroke-width="4.5"/>` +
        txt(736, 242, '100℃', 28, RED) + txt(736, 192, '120℃', 28, RED);
      return room(560) + thoughtCloud(fakeTh + op(R(.52, .68), quest(835, 315, 95))) +
        op(R(.55, .72), tag(872, 520, '会冲到 120℃ 吗？', ORANGE, '#fff7ed', 36)); },
    e41() { top = title('换一杯水，画温度线', BLUE);
      // 1.先关火(0..0.18) 2.左手把旧杯子拿走(0.18..0.42) 3.左手放新水(0.42..0.68) 4.曲线图从右移入(0.62..0.85) 5.再点火(0.84..1)
      const fireOn = lp < .14 || lp > .86;
      const takeOut = R(.18, .42), putIn = R(.42, .68), chIn = R(.62, .85);
      const bx = lp < .42 ? mix(260, -180, takeOut) : mix(-180, 260, putIn);
      const by = lp < .42 ? mix(530, 480, takeOut) : mix(480, 530, putIn);
      const showSwapHand = lp > .15 && lp < .72;
      const showFireHand = (lp > .02 && lp < .18) || (lp > .8 && lp < .98);
      const fhY = lp < .5 ? mix(760, 625, R(.02, .12) * (1 - R(.14, .18))) : mix(760, 625, R(.8, .88) * (1 - R(.92, .98)));
      return plainRoom(560) +
        `<path d="M180 540H340M198 540L186 592M322 540L334 592" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><rect x="230" y="576" width="60" height="16" rx="6" fill="#94a3b8" stroke="${INK}" stroke-width="4"/>` +
        (fireOn ? heat(260, 565, .85, false) : '') +
        at(bx, by, glass(0, 0, 175, 190, .62, '#7dd3fc', lp < .42 ? boilBubbles(0, -10, 120, 80, .6) : ''), 1) +
        (lp >= .66 ? th100(305, 495, 80, 310) : '') +
        (showSwapHand ? adultHand(bx - 55, by - 90, .58, -1) : '') +
        (showFireHand ? adultHandUp(295, fhY, .66) : '') +
        op(chIn, chart100(mix(1180, 545, chIn), 145, 540, 380, 0)) +
        op(R(.7, .84), tag(815, 568, '画温度线', BLUE, '#f0f9ff', 38)); },
    e42() { top = title('正在升温：80℃ → 100℃', RED);
      const k = lin(.1, .92), c = mix(80, 100, k);
      return plainRoom(560) +
        at(260, 530, burner(0, 62) + glass(0, 0, 175, 190, .62, '#7dd3fc', boilBubbles(0, -10, 125, 85, k > .8 ? .5 : .1)), 1) +
        th100(305, 495, c, 310, { lit: c > 99 ? 100 : -1 }) +
        chart100(545, 145, 540, 380, k * .45) +
        op(R(.45, .62), tag(815, 568, '正在升温', RED, '#fef2f2', 38)); },
    e43() { top = title('沸腾了，温度停在 100℃！', RED);
      const k = lin(.1, .92);
      return plainRoom(560) + wallClock(110, 185, 10, 20 + k * 3, .85) +
        at(260, 530, burner(0, 62) + glass(0, 0, 175, 190, mix(.62, .48, k), '#7dd3fc', boilBubbles(0, -10, 125, 80, 1.2)), 1) +
        th100(305, 495, 100, 310, { lit: 100 }) +
        chart100(545, 145, 540, 380, .45 + k * .55) +
        op(R(.65, .8), tag(815, 568, '停在 100℃！', RED, '#fef2f2', 40)); },
    // 课中小题第一次答错时看的提示图：只有温度线，不写结论
    h43() { top = title('看看温度线', BLUE);
      return plainRoom(560) +
        at(260, 530, burner(0, 62) + glass(0, 0, 175, 190, .55, '#7dd3fc', boilBubbles(0, -10, 125, 80, 1.2)), 1) +
        th100(305, 495, 100, 310) + chart100(545, 145, 540, 380, 1); },
    e44() { top = title('和冰化的时候好像！', ORANGE);
      // 第 2 课回忆小图放大放在右下空处，绝不挡温度计和主曲线图
      const mem = at(815, 530, `<rect x="-215" y="-64" width="430" height="128" rx="20" fill="#f0f9ff" stroke="${BLUE}" stroke-width="6"/>` +
        txt(-95, -24, '第 2 课：冰化', 28, BLUE) + txt(-95, 24, '0℃ 平线', 30, BLUE) +
        `<path d="M35 36L85 6H155L190 -26" fill="none" stroke="${BLUE}" stroke-width="8" stroke-linecap="round"/>`);
      return plainRoom(560) + at(260, 530, burner(0, 62) + glass(0, 0, 175, 190, .48, '#7dd3fc', boilBubbles(0, -10, 125, 80, 1.1)), 1) +
        th100(305, 495, 100, 310, { lit: 100 }) +
        chart100(545, 120, 540, 325, 1, 1) +
        op(R(.42, .58), mem); },
    e45() { top = title('热全用来变成水蒸气', RED);
      // 只画水里面放大的样子（不画烧杯外框）：小火苗碰到哪个水分子，哪个才离开同伴冲进气泡，一个一个来
      const bg = `<rect x="-400" y="0" width="2080" height="720" fill="#bfe8fb"/>`;
      const bub = `<circle cx="845" cy="310" r="195" fill="#f8fdff" stroke="${BLUE}" stroke-width="9"/><path d="M725 205A145 145 0 0 1 875 155" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/>`;
      const stay = [[280, 330], [385, 340], [315, 435], [420, 445], [510, 440], [350, 520]];
      const movers = [[480, 320, 770, 250, .14], [545, 375, 895, 240, .36], [475, 470, 785, 365, .58], [565, 485, 910, 355, .78]];
      return bg + bub +
        stay.map(([x, y], i) => mol(x + Math.sin(t / 150 + i * 2) * 8, y + Math.cos(t / 140 + i) * 7, 1)).join('') +
        movers.map(([sx, sy, tx, ty, hit], i) => {
          const fK = lin(hit - .16, hit), mK = lin(hit, Math.min(1, hit + .22));
          const flame = fK > .02 && mK < .5 ? op(1 - mK * 2, heat(mix(sx - 40, sx, fK), mix(610, sy + 20, fK), .7, false)) : '';
          const mx = mix(sx, tx, ease(mK)) + Math.sin(t / 150 + i * 2) * 10;
          const my = mix(sy, ty, ease(mK)) + Math.cos(t / 140 + i) * 9;
          return flame + mol(mx, my, 1);
        }).join('') +
        op(R(.45, .62), tag(845, 560, '热全用来变气', RED, '#fef2f2', 40)); },
    e46() { top = title('关火，沸腾很快停下来', GREEN);
      // 去掉站着的大人，只留一只从下边伸上来的大人的手关火，关火后气泡慢慢变少再停
      const off = lp > .36, reach = R(.06, .36) * (1 - R(.48, .66));
      const bPow = off ? 1 - lin(.36, .88) : 1.1;
      return room(560) +
        `<path d="M510 562H690M532 562L518 618M668 562L682 618" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><rect x="568" y="600" width="64" height="18" rx="6" fill="#94a3b8" stroke="${INK}" stroke-width="4"/>` +
        (off ? '' : heat(600, 586, .95, false)) +
        glass(600, 554, 220, 235, .52, '#7dd3fc', boilBubbles(600, 542, 165, 110, bPow)) +
        fog(590, 295, bPow * .75, .75) +
        op(reach, adultHandUp(645, mix(770, 625, reach), .74)) +
        op(R(.55, .72), tag(900, 330, '关火 → 很快停沸', GREEN, '#f0fdf4', 36)); },
    e47() { top = title('沸腾要同时做到两件事', GREEN);
      // 温度计放在文字下方不挡字，演出服小图放在右上角空白处不挡对勾
      const c1 = R(.25, .42), c2 = R(.58, .75);
      const card1 = op(c1, at(400, 355, `<rect x="-175" y="-145" width="350" height="290" rx="26" fill="#fffefb" stroke="${RED}" stroke-width="8"/>` +
        txt(-16, -96, '① 达到 100℃', 34, RED) + th100(-45, 112, 100, 145, { lit: 100 }) + tick(138, -108, .85)));
      const card2 = op(c2, at(810, 355, `<rect x="-175" y="-145" width="350" height="290" rx="26" fill="#fffefb" stroke="${ORANGE}" stroke-width="8"/>` +
        txt(-16, -96, '② 继续吸热', 34, ORANGE) + heat(0, 55, 1.5, false) + tick(138, -108, .85)));
      return plainRoom(560) + card1 + card2 + op(R(.78, .92), miniSuit(.22, 1130, 165)); },
    // ---- 6 厨房小妙招（生活应用） ----
    e48() { top = title('大火还是小火，哪个更烫？', ORANGE);
      // 温度计插进水里，并用问号牌把两支温度计的红线和刻度全盖住，不露答案
      return room(560) + pot2(375, 455, 1, 'big', .72, 'hide') + pot2(815, 455, 1, 'small', .72, 'hide') +
        op(R(.25, .4), tag(255, 225, '大火？', RED, '#fef2f2', 36)) +
        op(R(.5, .65), tag(695, 225, '小火？', ORANGE, '#fff7ed', 36)); },
    e49() { top = title('只要在滚，都是 100℃', RED);
      // 翻开两支插在水里的温度计，“都是 100℃”放在两口锅中间上方不挡温度计
      return room(560) + pot2(375, 455, 1, 'big', .72, 'show') + pot2(815, 455, 1, 'small', .72, 'show') +
        op(R(.45, .62), tag(694, 300, '都是 100℃', RED, '#fef2f2', 36)); },
    e50() { top = title('水开了，请大人调小火', GREEN);
      const k = lin(.1, .75);
      return room(560) + pot2(375, 455, 1, 'big', mix(.72, .34, k)) + pot2(815, 455, 1, 'small', mix(.72, .66, k)) +
        op(R(.45, .6), tick(815, 250, 1.25) + tag(815, 175, '请大人调小火', GREEN, '#f0fdf4', 36)) +
        op(R(.76, .92), miniSuit(.05, 1135, 165)); },
    // ---- 7 小结 & 演出服干啦（总复习） ----
    e51() { top = title('今天学了汽化的两种方式', INK);
      // 去掉左小窗；卡片内大字放大，每张最多两行
      const left = `<rect x="190" y="115" width="430" height="465" rx="28" fill="#fffefb" stroke="${BLUE}" stroke-width="10"/>` +
        tag(405, 170, '蒸发', BLUE, '#f0f9ff', 44) +
        glass(405, 358, 145, 142, .6, '#7dd3fc') + mol(375, 225, .62) + mol(435, 218, .62) +
        txt(405, 435, '表面悄悄变 · 带走热', 36, INK) + txt(405, 505, '晒 · 摊 · 吹，干得快', 36, GREEN);
      const right = op(.25, `<rect x="660" y="115" width="430" height="465" rx="28" fill="#fffefb" stroke="#d6c4a8" stroke-width="4"/>` +
        tag(875, 170, '沸腾', RED, '#fef2f2', 44));
      return plainRoom(560) + left + right; },
    e52() { top = title('今天学了汽化的两种方式', INK);
      const left = `<rect x="190" y="115" width="430" height="465" rx="28" fill="#fffefb" stroke="${BLUE}" stroke-width="6"/>` +
        tag(405, 170, '蒸发', BLUE, '#f0f9ff', 44) +
        glass(405, 358, 145, 142, .6, '#7dd3fc') +
        txt(405, 435, '表面悄悄变 · 带走热', 36, INK) + txt(405, 505, '晒 · 摊 · 吹，干得快', 36, GREEN);
      const right = `<rect x="660" y="115" width="430" height="465" rx="28" fill="#fffefb" stroke="${RED}" stroke-width="10"/>` +
        tag(875, 170, '沸腾', RED, '#fef2f2', 44) +
        burner(875, 382) + glass(875, 332, 138, 128, .58, '#7dd3fc', boilBubbles(875, 324, 98, 70, 1)) +
        txt(875, 438, '100℃ · 继续加热', 38, RED) + txt(875, 506, '里外一起变 · 温度不动', 35, INK);
      return plainRoom(560) + left + right; },
    e53() { top = title('演出服完全干啦！', GREEN);
      // “干啦！上台喽！”移到右侧空白处，不挡晾衣架
      const take = R(.06, .42), go = lin(.55, 1);
      const sx = mix(640, 215, ease(take)) + go * 1160, sy = mix(326, 488, ease(take)) - Math.abs(Math.sin(t / 120)) * 12 * (go > 0 ? 1 : 0);
      return balcony() + wallClock(225, 195, 12, 0, 1) +
        suit(sx, sy, mix(1.08, .72, ease(take)), 0, take < .12 ? 1 : 0) +
        op(R(.12, .28), tag(1025, 295, '干啦！上台喽！', GREEN, '#f0fdf4', 38)); }
  };
  // 走路：编号: () => [饺子往右多少, 汤圆往右多少]。e53 说到“我要上台去喽”饺子往右走出画面
  const WALK = { e53: () => [1160 * lin(.55, 1), 0] };
  const walk = WALK[sc] ? WALK[sc]() : [0, 0];
