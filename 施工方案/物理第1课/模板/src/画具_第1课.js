  // ================= 第 1 课的画具：水分子、玻璃水壶、圆镜、高温度计、方盒子圆盒子 =================
  const wave = (a, b) => { const k = ((a / b) % 2 + 2) % 2; return k < 1 ? k : 2 - k; };        // 0→1→0 来回走
  // 一个水分子：大小、颜色、样子永远一样，只有位置会变
  const mol = (x, y, s = 1) => `<g transform="translate(${n1(x)},${n1(y)}) scale(${s})"><circle r="21" fill="#bae6fd" stroke="${INK}" stroke-width="4"/><circle cx="-7" cy="-2" r="3" fill="${INK}"/><circle cx="7" cy="-2" r="3" fill="${INK}"/><path d="M-5 7q5 5 10 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/></g>`;
  // 12 个水分子的位置，以 (0,0) 为中心。solid 排整齐原地抖，liquid 挤在下半边滑动，gas 离得很远乱飞（会飞出框外，用在圆镜里），box 也是气，但关在盒子里；v = 动得多快
  const molAt = (kind, i, w, h, v = 1) => {
    if (kind === 'solid') return [((i % 4) - 1.5) * 68 + Math.sin(t / 70 + i * 2) * 2.2 * v, (Math.floor(i / 4) - 1) * 68 + Math.cos(t / 80 + i * 3) * 2.2 * v];
    if (kind === 'liquid') { const L = 204, R0 = 23, C = Math.PI * R0, d = (((t * v / 1500 + i) % 12 + 12) % 12) * (2 * L + 2 * C) / 12, cy = h / 2 - 56;      // 沿着一个扁圈慢慢滑，前后挨着，不重叠
      const [x, y] = d < L ? [d - L / 2, -R0] : d < L + C ? [L / 2 + Math.sin((d - L) / R0) * R0, -Math.cos((d - L) / R0) * R0] : d < 2 * L + C ? [L / 2 - (d - L - C), R0] : [-L / 2 - Math.sin((d - 2 * L - C) / R0) * R0, Math.cos((d - 2 * L - C) / R0) * R0];
      return [x + Math.sin(t / 420 + d / 90) * 4, cy + y + Math.cos(t / 380 + d / 70) * 3]; }
    const j = (i * 5) % 12, q = t * v / 1000;
    if (kind === 'box') return [(wave(q / 2.6 + i / 6, 1) - .5) * w, (wave(q / 2.1 + j / 6 + .13, 1) - .5) * h];      // 关在盒子里：碰到边就弹回来，散满整个盒子
    const m1 = x => ((x % 1) + 1) % 1; return [(m1(i / 12 + [1, -1, .7, -.8][i % 4] * q / 4) - .5) * w * 1.35, (m1(j / 12 + [.6, .9, -1, -.7][i % 4] * q / 3.6) - .5) * h * 1.35];
  };
  // from → to，k 从 0 到 1；手拉手的线只有 solid 才有
  const mols = (from, to, k, w, h, v = 1, s = 1) => { const P = Array.from({ length: 12 }, (_, i) => { const a = molAt(from, i, w, h, v), b = to ? molAt(to, i, w, h, v) : a, q = clamp(k * 2.2 - (11 - i) * .1); return [mix(a[0], b[0], ease(q)), mix(a[1], b[1], ease(q)), q]; });
    const hold = from === 'solid' ? 1 : 0; let g = '';
    if (hold) P.forEach(([x, y, q], i) => [i % 4 < 3 ? i + 1 : -1, i + 4].forEach(j => { if (j > 0 && j < 12) { const o = 1 - Math.max(q, P[j][2]) * 2; if (o > .02) g += `<path d="M${n1(x)} ${n1(y)}L${n1(P[j][0])} ${n1(P[j][1])}" stroke="#0284c7" stroke-width="10" stroke-linecap="round" opacity="${clamp(o).toFixed(2)}"/>`; } }));
    return `<g transform="scale(${s})">${g + P.map(p => mol(p[0], p[1])).join('')}</g>`; };
  // 圆镜：里面的东西以圆心为 (0,0)。id 每个圆镜不同
  const lensC = (x, y, r, inside, id, o = {}) => `<defs><clipPath id="lc${id}"><circle r="${r}"/></clipPath></defs><g transform="translate(${n1(x)},${n1(y)})">${o.grip ? `<path d="M${n1(r * .7)} ${n1(r * .7)}L${n1(r * .7 + 74)} ${n1(r * .7 + 74)}" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><path d="M${n1(r * .7 + 10)} ${n1(r * .7 + 10)}L${n1(r * .7 + 74)} ${n1(r * .7 + 74)}" stroke="#b9772a" stroke-width="20" stroke-linecap="round"/>` : ''}<circle r="${r}" fill="#f4fbff"/><g clip-path="url(#lc${id})">${inside}</g><circle r="${r}" fill="none" stroke="#8b5a2b" stroke-width="10"/></g>`;
  const link = (x, y, r, X, Y, RR) => { const a = Math.atan2(Y - y, X - x), p = Math.PI / 2; return `<path d="M${n1(x + Math.cos(a - p) * r)} ${n1(y + Math.sin(a - p) * r)}L${n1(X + Math.cos(a - p) * RR)} ${n1(Y + Math.sin(a - p) * RR)}M${n1(x + Math.cos(a + p) * r)} ${n1(y + Math.sin(a + p) * r)}L${n1(X + Math.cos(a + p) * RR)} ${n1(Y + Math.sin(a + p) * RR)}" stroke="#8b5a2b" stroke-width="4" stroke-dasharray="10 9"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#8b5a2b" stroke-width="6"/>`; };
  // 白气：从 (x,y) 开始往右上飘。k = 浓淡（0 没有）。紧挨壶嘴的一段由调用的人留空
  const fog = (x, y, k = 1, s = 1) => op(k, at(x, y, [0, 1, 2, 3, 4, 5, 6].map(i => { const q = ((t / 3600) + i / 7) % 1, px = q * 190 + Math.sin(q * 6 + i) * 10, py = -q * 120 + Math.cos(q * 5 + i * 2) * 8, r = 16 + q * 34; return `<circle cx="${n1(px)}" cy="${n1(py)}" r="${n1(r)}" fill="#e3ebf1" stroke="#a9bac7" stroke-width="2.5" opacity="${(Math.min(1, q * 7) * (1 - q) * .95).toFixed(2)}"/>`; }).join(''), s));
  const bubbles = (x, y, w, h, k = 1) => Array.from({ length: Math.round(12 * k) }, (_, i) => { const q = ((t / 1300) + i * .283) % 1; return `<circle cx="${n1(x + (((i * 37) % 100) / 100 - .5) * w + Math.sin(t / 160 + i) * 5)}" cy="${n1(y - q * h)}" r="${n1((5 + (i % 4) * 3.5) * (.6 + q * .6))}" fill="#f4fcff" stroke="#38a3d1" stroke-width="2.5"/>`; }).join('');
  // 透明玻璃水壶：(x,y) = 壶底中间；lv 水有多满；o.old 画“原来的水”虚线；o.boil 冒泡；o.fog 白气浓淡；o.fire 炉子开着
  // 壶嘴口在 (x+216*s, y-206*s)，白气从 (x+262*s, y-236*s) 开始，中间那一段是透明的水蒸气
  const KB = 'M-128 0Q-150 -8 -146 -60L-122 -182Q-116 -204 -96 -204H96Q116 -204 122 -182L146 -60Q150 -8 128 0Z';
  const kettle = (x, y, s, lv, o = {}) => { const Y = -8 - 180 * lv, id = 'kt' + Math.round(x) + '_' + Math.round(y), wob = o.boil ? 5 * Math.sin(t / 90) : 0;
    return (o.stove === false ? '' : at(x, y + 74 * s, `<path d="M-150 -68H150M-128 -68L-146 0M128 -68L146 0" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><rect x="-60" y="-14" width="120" height="17" rx="7" fill="#94a3b8" stroke="${INK}" stroke-width="5"/>${o.fire ? [-44, 0, 44].map(d => heat(d, -38, .85, false)).join('') : ''}`, s)) +
      at(x, y, `<defs><clipPath id="${id}"><path d="${KB}"/></clipPath></defs>
      <path d="M-128 -160C-218 -170 -222 -48 -146 -42" fill="none" stroke="${INK}" stroke-width="24" stroke-linecap="round"/><path d="M-128 -160C-218 -170 -222 -48 -146 -42" fill="none" stroke="#b9772a" stroke-width="13" stroke-linecap="round"/>
      <path d="M133 -122L196 -222L236 -194L143 -72" fill="#ffffff" fill-opacity=".6" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <path d="${KB}" fill="#fff" opacity=".6"/>
      <g clip-path="url(#${id})"><path d="M-160 ${n1(Y)}Q-80 ${n1(Y - 5 - wob)} 0 ${n1(Y)}T160 ${n1(Y)}V10H-160Z" fill="#7dd3fc" opacity=".75"/><path d="M-150 ${n1(Y)}Q-75 ${n1(Y - 5 - wob)} 0 ${n1(Y)}T150 ${n1(Y)}" fill="none" stroke="#fff" stroke-width="6"/>${o.boil ? bubbles(0, -8, 210, 180 * lv - 14, o.boil) : ''}</g>
      <path d="${KB}" fill="none" stroke="${INK}" stroke-width="6"/><path d="M-104 -166L-122 -76" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".9"/>
      <path d="M-100 -204Q0 -246 100 -204Z" fill="#b9772a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cy="-234" r="14" fill="#8b5a2b" stroke="${INK}" stroke-width="5"/>
      ${o.old ? `<path d="M-128 -170H128" stroke="${RED}" stroke-width="5" stroke-dasharray="13 9"/>` : ''}`, s) + (o.fog ? fog(x + 262 * s, y - 236 * s, o.fog, s * (o.fs || 1)) : ''); };
  // 从 -10 到 110 的高温度计：一小格 10℃，只写 0 和 100。红线顶拉虚线到刻度。y = 玻璃泡中心，H = 管子高
  const th100 = (x, y, c, H = 400, o = {}) => { const Y = v => y - 44 - (v + 10) / 120 * (H - 70), top = y - H - 14, m = [];
    for (let v = 0; v <= 100; v += 10) m.push(`<path d="M${x + 26} ${n1(Y(v))}h${v % 50 ? 14 : 26}" stroke="${INK}" stroke-width="${v % 50 ? 3 : 5}"/>`);
    return `<rect x="${x + 22}" y="${top + 14}" width="32" height="${H - 30}" rx="7" fill="#fef9c3" stroke="${INK}" stroke-width="3"/><rect x="${x - 18}" y="${top}" width="36" height="${H}" rx="18" fill="#fffefb" stroke="${INK}" stroke-width="5"/><rect x="${x - 9}" y="${n1(Y(c))}" width="18" height="${n1(y - Y(c))}" fill="#ef4444"/><circle cx="${x}" cy="${y}" r="29" fill="#ef4444" stroke="${INK}" stroke-width="5"/><circle cx="${x - 9}" cy="${y - 9}" r="7" fill="#fff" opacity=".6"/>` + m.join('') +
      [[0, '0℃', 82, BLUE], [100, '100℃', 112, RED]].map(([v, a, w, col]) => o.hide ? `<rect x="${x + 60}" y="${n1(Y(v) - 27)}" width="${w}" height="54" rx="14" fill="#fffaf0" stroke="#7c3aed" stroke-width="5"/>` + txt(x + 60 + w / 2, Y(v), '？', 34, '#7c3aed') : (o.lit === v ? `<rect x="${x + 60}" y="${n1(Y(v) - 27)}" width="${w}" height="54" rx="27" fill="#fff" stroke="${col}" stroke-width="7"/>` : '') + txt(x + 60 + w / 2, Y(v), a, 34, col)).join('') +
      `<path d="M${x - 9} ${n1(Y(c))}H${x + 54}" stroke="${RED}" stroke-width="4" stroke-dasharray="8 6"/>`; };
  // 透明容器：kind = 'sq' 方的 / 'rd' 圆的，(x,y) = 底部中间。lv 水有多满；inside 画在里面（会按容器形状裁掉）；o.lid 盖子
  const vesselPath = (kind, w, h) => kind === 'sq' ? `M${-w / 2} ${-h}V-12Q${-w / 2} 0 ${-w / 2 + 12} 0H${w / 2 - 12}Q${w / 2} 0 ${w / 2} -12V${-h}Z` : `M${-w * .34} ${-h}C${-w * .62} ${-h * .8} ${-w * .62} 0 ${-w * .2} 0H${w * .2}C${w * .62} 0 ${w * .62} ${-h * .8} ${w * .34} ${-h}Z`;
  const vessel = (kind, x, y, w, h, lv, inside = '', o = {}) => { const id = 'vs' + kind + Math.round(x) + '_' + Math.round(y) + (o.id || ''), p = vesselPath(kind, w, h), Y = -(h - 26) * lv - 4;
    return at(x, y, `<ellipse cy="4" rx="${w * .5}" ry="11" fill="#5a3d28" opacity=".18"/><defs><clipPath id="${id}"><path d="${p}"/></clipPath></defs><path d="${p}" fill="#fff" opacity=".6"/><g clip-path="url(#${id})">${lv > .01 ? `<rect x="${-w}" y="${n1(Y)}" width="${2 * w}" height="${h}" fill="#7dd3fc" opacity=".8"/><path d="M${-w} ${n1(Y)}H${w}" stroke="#fff" stroke-width="6"/>` : ''}${inside}</g><path d="${o.lid ? p : p.replace(/Z$/, '')}" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>${o.lid ? `<rect x="${kind === 'sq' ? -w / 2 - 8 : -w * .34 - 8}" y="${-h - 16}" width="${kind === 'sq' ? w + 16 : w * .68 + 16}" height="20" rx="8" fill="#b9772a" stroke="${INK}" stroke-width="5"/>` : ''}`); };
  // 小水滴：里面是聚在一起的水分子
  const drop = (x, y, s = 1, open = 0) => at(x, y, `<path d="M0 -78C34 -30 56 -4 56 26A56 56 0 0 1 -56 26C-56 -4 -34 -30 0 -78Z" fill="#dff4fe" stroke="${BLUE}" stroke-width="6"/>` + (open ? [[0, -20], [-24, 12], [24, 12], [0, 44], [-32, 44], [32, 44]].map(([a, b], i) => mol(a + Math.sin(t / 300 + i) * 2, b, .62)).join('') : `<path d="M-30 26A30 30 0 0 0 -8 52" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`), s);
  const quest = (x, y, s = 100) => txt(x, y + Math.sin(t / 260) * 6, '？', s, ORANGE);
  const tick = (x, y, s = 1) => at(x, y, `<circle r="26" fill="#16a34a"/><path d="M-12 1L-3 11L13 -9" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`, s);
