  // =====================================================================
  // 物理第 1 课《水分子的变身》配图：一句一景，跟着进度 lp 推进
  // 遵守技能包：热用火苗画、先不漏答案、温度计细长加虚线、透明杯对比一致
  // =====================================================================
  const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
  const R = (a, b) => ease((lp - a) / (b - a));
  const mix = (a, b, k) => a + (b - a) * k;
  const n1 = v => Number(v).toFixed(1);
  const op = (k, s) => k <= 0.01 ? '' : `<g opacity="${clamp(k).toFixed(2)}">${s}</g>`;
  const at = (x, y, s, sc = 1, rot = 0) => `<g transform="translate(${n1(x)},${n1(y)}) rotate(${n1(rot)}) scale(${Number(sc).toFixed(3)})">${s}</g>`;
  const txt = (x, y, s, size = 26, fill = INK, anchor = 'middle') =>
    `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${anchor}" dominant-baseline="central" font-size="${size}" font-weight="900" fill="${fill}" stroke="#fffdf8" stroke-width="6" stroke-linejoin="round" paint-order="stroke">${s}</text>`;
  const tag = (x, y, s, fg = '#c2410c', bgc = '#fff7ed', size = 26) => {
    let w = 44; for (const ch of s) w += /[\x00-\xff]/.test(ch) ? size * 0.6 : size * 1.02;
    const h = size + 24;
    return `<g transform="translate(${n1(x)},${n1(y)})"><rect x="${n1(-w / 2)}" y="${-h / 2}" width="${n1(w)}" height="${h}" rx="${h / 2}" fill="${bgc}" stroke="${fg}" stroke-width="3.5"/><text x="0" y="1" text-anchor="middle" dominant-baseline="central" font-size="${size}" font-weight="900" fill="${fg}">${s}</text></g>`;
  };
  const RED = '#dc2626', BLUE = '#0369a1', GREEN = '#15803d', ORANGE = '#c2410c', CYAN = '#0284c7';
  const title = (s, col = INK) => tag(0, 0, s, col, '#fffaf0', 30);

  // ---- 基础场景 ----
  const room = (deskY = 500) => `
    <rect x="-400" y="0" width="2080" height="720" fill="#fff8e8"/>
    <g opacity=".55"><rect x="60" y="120" width="150" height="190" rx="12" fill="#d8f0fb" stroke="#d9b98c" stroke-width="9"/><path d="M135 120V310M60 215H210" stroke="#d9b98c" stroke-width="7"/></g>
    <rect x="-400" y="${deskY}" width="2080" height="${720 - deskY}" fill="#e9c08b"/>
    <rect x="-400" y="${deskY}" width="2080" height="13" fill="#d3a066"/>
    <path d="M-400 ${deskY + 48}H1680M-400 ${deskY + 92}H1680" stroke="#d9ab72" stroke-width="3" opacity=".7"/>`;
  const skyBg = () => `
    <rect x="-400" y="0" width="2080" height="720" fill="#dff3ff"/>
    <path d="M-400 540Q150 500 640 532T1680 510V720H-400Z" fill="#bbf7d0"/>
    <circle cx="1010" cy="148" r="50" fill="#fde047" stroke="#f59e0b" stroke-width="6"/>`;
  const arrow = (x1, y1, x2, y2, col = '#ea580c', w = 9) => {
    const a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - Math.cos(a) * 16, hy = y2 - Math.sin(a) * 16;
    return `<path d="M${n1(x1)} ${n1(y1)}L${n1(hx)} ${n1(hy)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><g transform="translate(${n1(x2)},${n1(y2)}) rotate(${n1(a * 180 / Math.PI)})"><path d="M0 0L-24 -15V15Z" fill="${col}"/></g>`;
  };
  const heat = (x, y, s = 1, face = true) => at(x, y, `${flameIcon(0, 0, 1, t + x * 7)}${face ? `<circle cx="-6" cy="7" r="2.8" fill="${INK}"/><circle cx="6" cy="7" r="2.8" fill="${INK}"/><path d="M-5 14Q0 19 5 14" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>` : ''}`, s);
  const heatRun = (paths, period = 2100, s = 0.72) => paths.map(([x1, y1, x2, y2], i) => [0, 0.5].map(d => {
    const k = ((t / period) + i * 0.23 + d) % 1;
    return op(Math.min(1, k * 5, (1 - k) * 5), heat(mix(x1, x2, k), mix(y1, y2, k), s));
  }).join('')).join('');
  const burner = (x, y) => `<path d="M${x - 92} ${y - 66}H${x + 92}M${x - 74} ${y - 66}L${x - 88} ${y}M${x + 74} ${y - 66}L${x + 88} ${y}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><rect x="${x - 28}" y="${y - 14}" width="56" height="16" rx="6" fill="#94a3b8" stroke="${INK}" stroke-width="4"/>${heat(x, y - 36, 0.72, false)}`;
  const puddle = (x, y, r, col = '#7dd3fc') => r < 4 ? '' : `<ellipse cx="${x}" cy="${y}" rx="${n1(r)}" ry="${n1(r * 0.19)}" fill="${col}" stroke="${INK}" stroke-width="4"/><ellipse cx="${n1(x - r * 0.35)}" cy="${n1(y - r * 0.05)}" rx="${n1(r * 0.25)}" ry="${n1(r * 0.04)}" fill="#fff" opacity=".7"/>`;
  const steam = (x, y, col = '#94a3b8') => [-24, 0, 24].map((d, i) => { const k = ((t / 1600) + i * 0.33) % 1; return `<path d="M${x + d} ${n1(y - k * 52)}q-10 -12 0 -24t0 -24" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round" opacity="${(Math.sin(k * 3.14) * 0.85).toFixed(2)}"/>`; }).join('');
  const glass = (x, y, w, h, fill, col, inside = '') => {
    const lv = y - 8 - (h - 26) * fill;
    return `<ellipse cx="${x}" cy="${y + 3}" rx="${w * 0.58}" ry="12" fill="#5a3d28" opacity=".18"/>
      <path d="M${x - w / 2} ${y - h}L${x - w / 2 + 10} ${y - 12}Q${x - w / 2 + 12} ${y} ${x - w / 2 + 24} ${y}H${x + w / 2 - 24}Q${x + w / 2 - 12} ${y} ${x + w / 2 - 10} ${y - 12}L${x + w / 2} ${y - h}Z" fill="#fff" opacity=".32"/>
      ${fill > 0.01 ? `<path d="M${n1(x - w / 2 + 5)} ${n1(lv)}H${n1(x + w / 2 - 5)}L${x + w / 2 - 14} ${y - 14}Q${x + w / 2 - 16} ${y - 5} ${x + w / 2 - 26} ${y - 5}H${x - w / 2 + 26}Q${x - w / 2 + 16} ${y - 5} ${x - w / 2 + 14} ${y - 14}Z" fill="${col}" opacity=".62"/><ellipse cx="${x}" cy="${n1(lv)}" rx="${n1(w / 2 - 5)}" ry="9" fill="#fff" opacity=".52"/>` : ''}
      ${inside}
      <path d="M${x - w / 2} ${y - h}L${x - w / 2 + 10} ${y - 12}Q${x - w / 2 + 12} ${y} ${x - w / 2 + 24} ${y}H${x + w / 2 - 24}Q${x + w / 2 - 12} ${y} ${x + w / 2 - 10} ${y - 12}L${x + w / 2} ${y - h}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M${x - w / 2 + 18} ${y - h + 24}L${x - w / 2 + 24} ${y - 40}" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".82"/>`;
  };
  // 同一个透明玻璃杯倾斜演示（f=1 冻硬，f=0 会流）
  const iceCup = (x, y, s, f, ang = 0, C = ['#38bdf8', '#e0f2fe', '#7dd3fc']) => {
    const c = Math.cos(ang * Math.PI / 180), n = Math.sin(ang * Math.PI / 180), rot = ([a, b]) => [a * c - b * n, a * n + b * c];
    const wall = [[-71, -92], [-58, 70], [-50, 77], [50, 77], [58, 70], [71, -92]], W = wall.map(rot), top = -14;
    const cutAt = (P, L) => { const o = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], pi = p[1] >= L, qi = q[1] >= L; if (pi) o.push(p); if (pi !== qi) { const k = (L - p[1]) / (q[1] - p[1]); o.push([p[0] + (q[0] - p[0]) * k, L]); } }); return o; };
    const area = P => Math.abs(P.reduce((m, p, i) => { const q = P[(i + 1) % P.length]; return m + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
    const block = cutAt(wall, top), A = area(block); let lo = -110, hi = 90; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; area(cutAt(W, m)) > A ? lo = m : hi = m; }
    const d = P => 'M' + P.map(p => n1(p[0]) + ' ' + n1(p[1])).join('L') + 'Z', liq = cutAt(W, lo), xs = liq.filter(p => Math.abs(p[1] - lo) < 0.01).map(p => p[0]), x0 = Math.min(...xs), x1 = Math.max(...xs), wv = Math.sin(t / 260) * 3 * (1 - f);
    const star = (a, b, k) => `<path d="M${a - k} ${b}H${a + k}M${a - k / 2} ${n1(b - k * 0.8)}L${a + k / 2} ${n1(b + k * 0.8)}M${a + k / 2} ${n1(b - k * 0.8)}L${a - k / 2} ${n1(b + k * 0.8)}"/>`;
    return `<g transform="translate(${x},${y}) scale(${s})">${ang ? '' : '<ellipse cx="0" cy="80" rx="86" ry="11" fill="rgba(90,61,40,.18)"/>'}` +
      `<path d="${d(W)}" fill="#fff" opacity=".55"/>` +
      op(1 - f, `<path d="${d(liq)}" fill="${C[0]}" opacity=".8"/><path d="M${n1(x0 + 3)} ${n1(lo)}Q${n1(x0 * 0.6 + x1 * 0.4)} ${n1(lo - 5 - wv)} ${n1((x0 + x1) / 2)} ${n1(lo)}T${n1(x1 - 3)} ${n1(lo)}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`) +
      (f > 0.01 ? op(f, `<g transform="rotate(${n1(ang)})"><path d="M-61 -12Q-30 -24 0 -20T61 -12L55 66Q53 73 46 73H-46Q-53 73 -55 66Z" fill="${C[1]}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-58 -9Q-30 -20 0 -16T58 -9L57 2Q20 -8 -57 2Z" fill="#fff"/><path d="M-38 58L-14 14M-20 60L-6 34M30 52L42 26" stroke="#fff" stroke-width="7" stroke-linecap="round"/><g stroke="#0284c7" stroke-width="2.6" stroke-linecap="round">${star(-34, 8, 7)}${star(36, 6, 6)}${star(-2, 62, 6)}</g></g>`) : '') +
      `<g transform="rotate(${n1(ang)})"><path d="M-75 -96L-61 70Q-60 80 -50 80H50Q60 80 61 70L75 -96" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-60 -76L-55 -26" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".9"/></g></g>`;
  };
  const tilt = () => 24 * Math.max(-1, Math.min(1, 1.7 * Math.sin(t / 850)));

  // ---- 物理第 1 课专用温度计（-20 ~ 110℃，细长，带虚线对刻度） ----
  const thermo1 = (x, y, c, H = 260, showDash = true) => {
    const lo = -20, hi = 110, Y = v => -36 - (v - lo) / (hi - lo) * (H - 52), top = -H - 6;
    const col = c >= 80 ? '#ef4444' : c <= 0 ? '#0284c7' : '#ef4444';
    const marks = [0, 50, 100].map(v => `<path d="M18 ${n1(Y(v))}H36" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/><text x="42" y="${n1(Y(v))}" dominant-baseline="central" font-size="20" font-weight="900" fill="${v === 0 ? BLUE : v === 100 ? RED : INK}" stroke="#fffdf8" stroke-width="5" paint-order="stroke">${v}℃</text>`).join('');
    const dash = showDash ? `<path d="M8 ${n1(Y(c))}H38" stroke="${col}" stroke-width="3" stroke-dasharray="5 4"/>` : '';
    return `<g transform="translate(${n1(x)},${n1(y)})">
      <rect x="-17" y="${top}" width="34" height="${H + 10}" rx="17" fill="#fffefb" stroke="${INK}" stroke-width="4.5"/>
      <rect x="-7" y="${n1(Y(c))}" width="14" height="${n1(-Y(c))}" rx="5" fill="${col}"/>
      <circle r="26" fill="${col}" stroke="${INK}" stroke-width="4.5"/><circle cx="-8" cy="-8" r="6" fill="#fff" opacity=".6"/>
      <path d="M-10 ${top + 18}V-40" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".7"/>${marks}${dash}
    </g>`;
  };

  // ---- 可爱水分子（H2O） ----
  const h2o = (x, y, s = 1, col = '#7dd3fc', rot = 0, mood = 'smile') => at(x, y, `
    <circle cx="-17" cy="-16" r="10.5" fill="#fff" stroke="${INK}" stroke-width="3.2"/>
    <circle cx="17" cy="-16" r="10.5" fill="#fff" stroke="${INK}" stroke-width="3.2"/>
    <circle r="22" fill="${col}" stroke="${INK}" stroke-width="3.8"/>
    <circle cx="-7" cy="-2" r="3" fill="${INK}"/><circle cx="7" cy="-2" r="3" fill="${INK}"/>
    ${mood === 'wow' ? `<circle cx="0" cy="8" r="4.5" fill="#fff" stroke="${INK}" stroke-width="2.5"/>` : mood === 'cold' ? `<path d="M-6 8q3 -3 6 0t6 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>` : `<path d="M-6 7q6 6 12 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`}`, s, rot);

  // ---- 3 种水分子排布 ----
  const molGrid = (cx, cy, shiver = 1) => {
    const gap = 76; let bonds = '', nodes = '';
    const P = (r, c) => [cx + (c - 1.5) * gap + Math.sin(t / 95 + r * 3 + c * 2) * shiver * 2.6, cy + (r - 1) * gap + Math.cos(t / 85 + r * 2 + c * 3) * shiver * 2.2];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      const [x, y] = P(r, c);
      if (c < 3) { const [x2, y2] = P(r, c + 1); bonds += `<path d="M${n1(x)} ${n1(y)}L${n1(x2)} ${n1(y2)}" stroke="#0284c7" stroke-width="8" stroke-dasharray="10 7" stroke-linecap="round" opacity=".7"/>`; }
      if (r < 2) { const [x2, y2] = P(r + 1, c); bonds += `<path d="M${n1(x)} ${n1(y)}L${n1(x2)} ${n1(y2)}" stroke="#0284c7" stroke-width="8" stroke-dasharray="10 7" stroke-linecap="round" opacity=".7"/>`; }
      nodes += h2o(x, y, 0.92, '#dbeafe', 0, 'cold');
    }
    return bonds + nodes;
  };
  const molSlide = (cx, cy) => {
    let s = '';
    for (let i = 0; i < 12; i++) {
      const r = Math.floor(i / 4), c = i % 4;
      const x = cx + (c - 1.5) * 70 + Math.sin(t / 380 + i * 1.9) * 24;
      const y = cy + (r - 1) * 60 + Math.cos(t / 420 + i * 2.3) * 18;
      s += h2o(x, y, 0.92, '#7dd3fc', Math.sin(t / 320 + i) * 14, 'smile');
    }
    return s;
  };
  const molGas = (cx, cy, w = 520, h = 290, opF = 1) => {
    let s = '';
    for (let i = 0; i < 9; i++) {
      const x = cx + Math.sin(t / (220 + i * 18) + i * 2.1) * (w * 0.44);
      const y = cy + Math.cos(t / (190 + i * 22) + i * 1.7) * (h * 0.42);
      s += op(opF * (0.45 + 0.55 * Math.sin(t / 500 + i)), h2o(x, y, 0.78, '#bae6fd', (t / 14 + i * 40) % 360, 'wow'));
    }
    return s;
  };

  // ---- 水壶 + 白气 ----
  const kettle = (x, y, s = 1, fogOn = true, gapHL = false) => at(x, y, `
    <ellipse cx="0" cy="74" rx="112" ry="15" fill="rgba(90,61,40,.18)"/>
    <path d="M-76 -16C-132 -20 -132 -98 -68 -96" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>
    <path d="M-76 -16C-132 -20 -132 -98 -68 -96" fill="none" stroke="#64748b" stroke-width="6" stroke-linecap="round"/>
    <path d="M74 -24L138 -96L156 -80L94 8Z" fill="#ef4444" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M-92 64Q-108 -68 -48 -108H48Q108 -68 92 64Q76 78 0 78Q-76 78 -92 64Z" fill="#f87171" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M-48 -108H48V-90H-48Z" fill="#fca5a5" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="0" cy="-120" r="14" fill="#334155" stroke="${INK}" stroke-width="4"/>
    <path d="M-56 -56Q-66 0 -52 46" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" opacity=".55"/>
    ${gapHL ? `<circle cx="164" cy="-108" r="24" fill="none" stroke="#16a34a" stroke-width="5" stroke-dasharray="7 5"/>` : ''}
    ${fogOn ? [0, 1, 2, 3, 4].map(i => {
      const k = ((t / 1900) + i * 0.2) % 1;
      const px = 176 + k * 92 + Math.sin(k * 7 + i) * 14, py = -126 - k * 108;
      return `<g opacity="${(Math.sin(k * 3.14) * 0.92).toFixed(2)}"><circle cx="${n1(px)}" cy="${n1(py)}" r="${n1(18 + k * 24)}" fill="#fff" stroke="#cbd5e1" stroke-width="2.5"/></g>`;
    }).join('') : ''}`, s);

  const magnifier = (x, y, s = 1) => at(x, y, `
    <path d="M52 52L116 116" stroke="#8b5a2b" stroke-width="22" stroke-linecap="round"/>
    <circle r="72" fill="#e0f2fe" fill-opacity=".42" stroke="${INK}" stroke-width="10"/>
    <path d="M-42 -28Q-20 -52 14 -48" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`, s);

  const card = (x, col, head, art, foot, on = false, seen = true) => op(seen ? 1 : 0.25,
    `<rect x="${x - 142}" y="114" width="284" height="372" rx="26" fill="#fffefb" stroke="${on ? col : '#d6c4a8'}" stroke-width="${on ? 9 : 4}"/>` + txt(x, 158, head, 31, col) + art + txt(x, 452, foot, 25, INK));

  paperMode = true; jzFx = ''; tyFx = ''; bg = 'img_l2/comic_summary_board.jpg';
  const sc = turn.sc;

  const SC = {
    // -------- 第 1 章：壶嘴的怪事 --------
    spoutq() { top = title('壶嘴冒出的“白气”是什么？', ORANGE);
      return room(536) + kettle(580, 464, 1.15, true) + op(R(0.35, 0.55), tag(900, 210, '是水蒸气？', ORANGE, '#fff7ed', 34) + txt(965, 290, '?', 78, ORANGE)); },
    half() { top = title('猜对了一半！', ORANGE);
      return room(536) + kettle(570, 464, 1.12, true) + op(R(0.3, 0.45), tag(890, 210, '不是水蒸气本人！', RED, '#fef2f2', 32) + `<path d="M770 250L1005 170" stroke="${RED}" stroke-width="6" opacity=".2"/>`); },
    three() { top = title('冰、水、气，长得完全不一样！', BLUE);
      return room(536) +
        card(350, BLUE, '冰', iceBlock(350, 310, 120, 114, 12), '硬邦邦', false, lp > 0.0) +
        card(640, CYAN, '水', glass(640, 386, 130, 150, 0.65, '#38bdf8'), '会流动', false, lp > 0.22) +
        card(930, '#64748b', '水蒸气', steam(930, 360, '#94a3b8') + txt(930, 292, '?', 58, '#64748b'), '飘在空中', false, lp > 0.45); },
    same() { top = title('其实它们都是——水！', BLUE);
      return room(536) +
        card(350, BLUE, '冰', h2o(350, 300, 1.4, '#dbeafe', 0, 'cold'), '都是水', true) +
        card(640, CYAN, '水', h2o(640, 300, 1.4, '#7dd3fc', 0, 'smile'), '都是水', true) +
        card(930, '#0284c7', '水蒸气', h2o(930, 300, 1.4, '#bae6fd', 0, 'wow'), '都是水', true) +
        op(R(0.35, 0.55), tag(640, 558, 'H₂O 同一家人', GREEN, '#f0fdf4', 34)); },
    grab() { top = title('拿出超级放大镜！', ORANGE);
      const k = R(0.15, 0.85);
      return room(536) + glass(560, 490, 240, 220, 0.65, '#7dd3fc') + magnifier(mix(880, 560, k), mix(240, 390, k), mix(0.8, 1.35, k)) + op(R(0.45, 0.7), tag(890, 200, '缩小看里面！', ORANGE, '#fff7ed', 34)); },

    // -------- 第 2 章：放大看水分子 --------
    zoom() { top = title('放大一亿倍：水分子', CYAN);
      return `<rect x="-400" y="0" width="2080" height="720" fill="#e0f2fe"/>` +
        `<rect x="260" y="106" width="760" height="456" rx="46" fill="#fffefb" stroke="#8b5a2b" stroke-width="11"/>` +
        op(R(0.1, 0.35), molSlide(640, 334)) + op(R(0.55, 0.75), tag(640, 514, '水分子（H₂O）', BLUE, '#f0f9ff', 34)); },
    cute() { top = title('圆圆滚滚，一直在动！', BLUE);
      return `<rect x="-400" y="0" width="2080" height="720" fill="#e0f2fe"/>` +
        `<rect x="260" y="106" width="760" height="456" rx="46" fill="#fffefb" stroke="#8b5a2b" stroke-width="11"/>` +
        h2o(640, 326 + Math.sin(t / 220) * 14, 3.0, '#7dd3fc', Math.sin(t / 400) * 8, 'smile') +
        txt(450, 210, 'H', 40, '#64748b') + txt(830, 210, 'H', 40, '#64748b') + txt(640, 444, 'O', 44, BLUE); },
    speed() { top = title('冷得慢，热得快！', ORANGE);
      return room(560) +
        `<rect x="240" y="114" width="380" height="390" rx="28" fill="#f0f9ff" stroke="${BLUE}" stroke-width="7"/>` + txt(430, 158, '温度低：慢慢抖', 28, BLUE) + molGrid(430, 326, 0.6) +
        `<rect x="660" y="114" width="380" height="390" rx="28" fill="#fff7ed" stroke="${ORANGE}" stroke-width="7"/>` + txt(850, 158, '温度高：飞快跑', 28, ORANGE) + molGas(850, 326, 280, 220, 1); },
    rule() { top = title('排法决定它是冰、水还是气', BLUE);
      return room(560) +
        card(350, BLUE, '手拉手', at(350, 300, molGrid(0, 0, 0.4), 0.56), '固态 · 冰', false, true) +
        card(640, CYAN, '滑着走', at(640, 300, molSlide(0, 0), 0.56), '液态 · 水', false, lp > 0.25) +
        card(930, ORANGE, '满天飞', at(930, 300, molGas(0, 0, 260, 220, 1), 0.56), '气态 · 气', false, lp > 0.5); },

    // -------- 第 3 章：固态·冰 --------
    ice_t() { top = title('零摄氏度以下：变成冰', BLUE);
      return room(546) + glass(560, 500, 210, 200, 0.72, '#e0f2fe', iceBlock(560, 412, 130, 120, 12)) + thermo1(810, 480, mix(15, -10, R(0.1, 0.7)), 280) + op(R(0.5, 0.75), tag(340, 290, '0℃ 以下', BLUE, '#f0f9ff', 36)); },
    ice_tilt() { top = title('歪过杯子，冰块不动！', BLUE);
      return room(546) + iceCup(640, 392, 1.38, 1, tilt()) + tag(640, 560, '硬邦邦，不会流', BLUE, '#f0f9ff', 34); },
    ice_grid() { top = title('手拉着手，排得整整齐齐', BLUE);
      return `<rect x="-400" y="0" width="2080" height="720" fill="#e0f2fe"/>` +
        `<rect x="260" y="106" width="760" height="456" rx="46" fill="#f0f9ff" stroke="#8b5a2b" stroke-width="11"/>` +
        molGrid(640, 334, 1.1) + op(R(0.35, 0.6), tag(640, 520, '拉手锁住，原地发抖', BLUE, '#dbeafe', 32)); },
    solid_def() { top = title('固态：有固定形状', BLUE);
      return room(546) + at(450, 440, iceBlock(0, -80, 180, 170, 14), 1) + tag(820, 290, '固态', BLUE, '#f0f9ff', 58) + txt(820, 400, '硬硬的 · 形状不变', 34, BLUE); },

    // -------- 第 4 章：液态·水 --------
    melt_0() { top = title('加热到 0℃：冰开始熔化', ORANGE);
      const m = R(0.2, 0.95);
      return room(572) + burner(530, 568) + glass(530, 498, 220, 200, 0.35 + 0.35 * m, '#7dd3fc', at(530, 408 + 12 * m, iceBlock(0, 0, 118, 96, 10), 1 - 0.55 * m)) +
        heatRun([[340, 520, 470, 420], [720, 520, 590, 420]], 1900, 0.85) + thermo1(830, 480, 0, 280) + op(R(0.4, 0.6), tag(990, 240, '0℃', BLUE, '#f0f9ff', 42)); },
    pour_cup() { top = title('倒进什么杯，就是什么形', CYAN);
      return room(546) +
        `<rect x="330" y="290" width="180" height="220" rx="8" fill="#fff" opacity=".45" stroke="${INK}" stroke-width="5"/><rect x="335" y="370" width="170" height="135" fill="#7dd3fc" opacity=".75"/>` + tag(420, 558, '方杯 → 方的', BLUE, '#f0f9ff', 28) +
        arrow(540, 400, 710, 400, CYAN, 12) +
        `<path d="M750 290H950C970 430 920 510 850 510C780 510 730 430 750 290Z" fill="#fff" opacity=".45" stroke="${INK}" stroke-width="5"/><path d="M756 382H944C950 456 910 506 850 506C790 506 750 456 756 382Z" fill="#7dd3fc" opacity=".75"/>` + tag(850, 558, '圆杯 → 圆的', BLUE, '#f0f9ff', 28); },
    mol_slide() { top = title('松开手，挤在一起滑来滑去', CYAN);
      return `<rect x="-400" y="0" width="2080" height="720" fill="#e0f2fe"/>` +
        `<rect x="260" y="106" width="760" height="456" rx="46" fill="#fffefb" stroke="#8b5a2b" stroke-width="11"/>` +
        molSlide(640, 334) + heatRun([[420, 540, 560, 420], [860, 540, 720, 420]], 1900, 0.85) + tag(640, 520, '松开手 → 自由滑动', CYAN, '#f0f9ff', 32); },
    liq_def() { top = title('液态：会流动，没固定形状', CYAN);
      return room(546) + iceCup(470, 392, 1.25, 0, tilt()) + tag(840, 290, '液态', CYAN, '#f0f9ff', 58) + txt(840, 400, '会流动 · 没固定形状', 34, BLUE); },
    rong_def() { top = title('固态 → 液态：熔化（吸热）', ORANGE);
      return room(546) + at(390, 470, iceBlock(0, -60, 130, 120, 10)) + tag(390, 290, '固态 · 冰', BLUE, '#f0f9ff', 30) +
        arrow(500, 430, 760, 430, ORANGE, 14) + txt(630, 376, '熔化', 52, ORANGE) +
        puddle(890, 492, 120, '#7dd3fc') + tag(890, 290, '液态 · 水', CYAN, '#f0f9ff', 30) +
        heatRun([[560, 240, 620, 330], [700, 240, 640, 330]], 1700, 0.9) + tag(630, 558, '吸收热量（吸热）', ORANGE, '#fff7ed', 32); },

    // -------- 第 5 章：气态·水蒸气 --------
    boil_100() { top = title('加热到 100℃：咕嘟咕嘟沸腾！', RED);
      let bub = ''; for (let i = 0; i < 8; i++) { const k = ((t / 900) + i * 0.19) % 1; bub += `<circle cx="${n1(470 + (i % 4) * 38 + Math.sin(t / 200 + i) * 6)}" cy="${n1(480 - k * 140)}" r="${n1(6 + (i % 3) * 5)}" fill="#fff" opacity="${(1 - k * 0.6).toFixed(2)}"/>`; }
      return room(572) + burner(530, 568) + glass(530, 498, 220, 200, 0.72, '#7dd3fc', bub) + heatRun([[350, 520, 470, 430], [710, 520, 590, 430]], 1700, 0.85) + thermo1(830, 480, mix(25, 100, R(0.05, 0.6)), 280) + op(R(0.45, 0.65), tag(990, 220, '100℃ 沸腾', RED, '#fef2f2', 34)); },
    level_drop() { top = title('水越烧越少了！去哪啦？', ORANGE);
      const lv = mix(0.8, 0.38, R(0.05, 0.9));
      return room(572) + burner(560, 568) + glass(560, 498, 240, 220, lv, '#7dd3fc') +
        `<path d="M440 ${n1(490 - 194 * 0.8)}H680" stroke="${RED}" stroke-width="4" stroke-dasharray="10 8"/>` + tag(820, 326, '原来水位', RED, '#fef2f2', 28) +
        arrow(560, 250, 560, 140, CYAN, 12) + txt(650, 170, '飞走啦？', 34, CYAN); },
    qihua_def() { top = title('液态 → 气态：汽化（吸热）', ORANGE);
      return room(546) + glass(390, 500, 180, 190, 0.65, '#7dd3fc') + tag(390, 270, '液态 · 水', CYAN, '#f0f9ff', 30) +
        arrow(510, 420, 760, 420, ORANGE, 14) + txt(635, 366, '汽化', 52, ORANGE) +
        steam(890, 450, '#94a3b8') + tag(890, 270, '气态 · 水蒸气', BLUE, '#f0f9ff', 28) +
        heatRun([[560, 230, 620, 320], [700, 230, 640, 320]], 1700, 0.9) + tag(635, 558, '吸收热量（吸热）', ORANGE, '#fff7ed', 32); },
    mol_gas() { top = title('水分子飞得又快又散！', ORANGE);
      return `<rect x="-400" y="0" width="2080" height="720" fill="#e0f2fe"/>` +
        `<rect x="260" y="106" width="760" height="456" rx="46" fill="#fffefb" stroke="#8b5a2b" stroke-width="11"/>` +
        molGas(640, 334, 620, 340, 1) + tag(640, 520, '彻底挣脱，满屋子飞！', ORANGE, '#fff7ed', 32); },
    invisible() { top = title('小秘密：真正的水蒸气看不见！', BLUE);
      return room(546) + glass(470, 500, 220, 200, 0.7, '#7dd3fc') +
        `<rect x="650" y="210" width="320" height="220" rx="28" fill="#f8fafc" stroke="#94a3b8" stroke-width="4" stroke-dasharray="12 9"/>` +
        op(0.16, molGas(810, 320, 240, 160, 1)) +
        tag(810, 178, '无色透明', BLUE, '#f0f9ff', 32) + tag(810, 470, '眼睛看不见 ✓', GREEN, '#f0fdf4', 32); },

    // -------- 第 6 章：揭秘白气（答题前不漏答案！） --------
    fog_q() { top = title('那壶嘴冒的白气是什么？', ORANGE);
      return room(536) + kettle(580, 464, 1.15, true) + op(R(0.25, 0.5), txt(910, 220, '?', 108, ORANGE)); },
    gap_see() { top = title('壶嘴那一小段是透明的！', GREEN);
      return room(536) + kettle(560, 464, 1.18, true, true) + arrow(880, 270, 770, 330, GREEN, 10) + tag(940, 242, '这里才是真水蒸气', GREEN, '#f0fdf4', 28); },
    condense() { top = title('遇到冷空气：放热变小水滴！', BLUE);
      return room(536) +
        `<circle cx="440" cy="320" r="118" fill="#f0f9ff" stroke="#94a3b8" stroke-width="4" stroke-dasharray="10 8"/>` + txt(440, 172, '真水蒸气（看不见）', 26, '#64748b') + op(0.35, h2o(440, 320, 1.25, '#bae6fd', 0, 'wow')) +
        arrow(576, 320, 714, 320, BLUE, 14) + heatRun([[620, 290, 620, 180], [670, 290, 760, 180]], 1600, 0.9) + tag(645, 480, '放热！', ORANGE, '#fff7ed', 36) +
        `<path d="M850 240C890 300 904 332 904 356A54 54 0 0 1 796 356C796 332 810 300 850 240Z" fill="#7dd3fc" stroke="${INK}" stroke-width="5"/>` + txt(850, 172, '小水滴（液体）', 28, BLUE); },
    fog_drops() { top = title('好多小水滴 = 我们看到的白气', BLUE);
      let ds = ''; for (let i = 0; i < 16; i++) { const x = 440 + (i % 5) * 96 + Math.sin(t / 400 + i) * 14, y = 210 + Math.floor(i / 5) * 78 + Math.cos(t / 350 + i * 2) * 10; ds += `<path d="M${n1(x)} ${n1(y - 22)}C${n1(x + 16)} ${n1(y - 2)} ${n1(x + 20)} ${n1(y + 10)} ${n1(x + 20)} ${n1(y + 18)}A20 20 0 0 1 ${n1(x - 20)} ${n1(y + 18)}C${n1(x - 20)} ${n1(y + 10)} ${n1(x - 16)} ${n1(y - 2)} ${n1(x)} ${n1(y - 22)}Z" fill="#7dd3fc" stroke="${BLUE}" stroke-width="3"/>`; }
      return `<rect x="-400" y="0" width="2080" height="720" fill="#f0f9ff"/>` + ds + tag(640, 520, '千千万万个小水滴飘在一起', BLUE, '#fff', 34); },
    ahha() { top = title('原来白气是小水滴！', GREEN);
      return room(536) + kettle(550, 464, 1.12, true) + tag(910, 210, '小水滴 ✓', GREEN, '#f0fdf4', 40) + tag(910, 300, '不是气体！', RED, '#fef2f2', 32); },
    yehua_def() { top = title('气态 → 液态：液化（放热）', BLUE);
      return room(546) + steam(390, 450, '#94a3b8') + tag(390, 270, '气态 · 水蒸气', '#64748b', '#f8fafc', 28) +
        arrow(510, 420, 760, 420, BLUE, 14) + txt(635, 366, '液化', 52, BLUE) +
        puddle(890, 488, 118, '#7dd3fc') + tag(890, 270, '液态 · 小水滴', BLUE, '#f0f9ff', 28) +
        heatRun([[600, 320, 550, 200], [670, 320, 720, 200]], 1700, 0.9) + tag(635, 558, '放出热量（放热）', ORANGE, '#fff7ed', 32); },

    // -------- 第 7 章：蒸发与液化 --------
    clothes() { top = title('28℃ 没烧开，衣服怎么也干了？', ORANGE);
      return skyBg() + `<path d="M260 220H980" stroke="#78350f" stroke-width="8" stroke-linecap="round"/>` +
        `<path d="M400 224L350 264L374 300L400 282V420H540V282L566 300L590 264L540 224Z" fill="#60a5fa" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
        `<path d="M680 224L640 264L662 296L680 282V410H810V282L828 296L850 264L810 224Z" fill="#f9a8d4" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
        thermo1(990, 460, 28, 220, false) + tag(600, 506, '没有 100℃，也会干？', BLUE, '#fff', 32); },
    evap() { top = title('蒸发：任何温度都在发生！', CYAN);
      const up = [0, 1, 2, 3, 4].map(i => { const k = ((t / 1900) + i * 0.2) % 1; return op(Math.sin(k * 3.14), h2o(390 + i * 110, 400 - k * 190, 0.68, '#bae6fd', 0, 'wow')); }).join('');
      return skyBg() + puddle(640, 456, 260, '#7dd3fc') + up + tag(640, 536, '水分子悄悄飞走 = 蒸发', BLUE, '#fff', 34); },
    evap_vs() { top = title('蒸发和沸腾，都是汽化（吸热）', ORANGE);
      return room(546) +
        `<rect x="260" y="122" width="350" height="360" rx="28" fill="#f0f9ff" stroke="${CYAN}" stroke-width="7"/>` + txt(435, 168, '蒸发', 38, CYAN) + puddle(435, 360, 120, '#7dd3fc') + txt(435, 434, '任何温度 · 慢慢变', 25, INK) +
        `<rect x="670" y="122" width="350" height="360" rx="28" fill="#fff7ed" stroke="${RED}" stroke-width="7"/>` + txt(845, 168, '沸腾', 38, RED) + burner(845, 400) + glass(845, 330, 130, 110, 0.65, '#7dd3fc') + txt(845, 434, '100℃ · 剧烈翻滚', 25, INK) +
        tag(640, 548, '共同点：都是汽化，都要吸热！', ORANGE, '#fff7ed', 32); },
    cola() { top = title('冰可乐瓶壁出“汗”了！', BLUE);
      let dr = ''; [[590, 290], [670, 315], [615, 370], [690, 395], [585, 425], [655, 445]].forEach(([x, y]) => { dr += `<circle cx="${x}" cy="${y}" r="9" fill="#bae6fd" stroke="${BLUE}" stroke-width="2.5"/>`; });
      return room(546) + `<rect x="570" y="210" width="140" height="276" rx="22" fill="#dc2626" stroke="${INK}" stroke-width="6"/><rect x="580" y="198" width="120" height="16" rx="6" fill="#cbd5e1" stroke="${INK}" stroke-width="4"/><text x="640" y="346" text-anchor="middle" font-size="38" font-weight="900" fill="#fff">冰可乐</text>${dr}` + tag(910, 300, '是漏水了吗？', BLUE, '#f0f9ff', 32); },
    cola_exp() { top = title('空气里的水蒸气遇冷液化！', BLUE);
      let dr = ''; [[590, 290], [670, 315], [615, 370], [690, 395]].forEach(([x, y]) => { dr += `<circle cx="${x}" cy="${y}" r="9" fill="#bae6fd" stroke="${BLUE}" stroke-width="2.5"/>`; });
      return room(546) + `<rect x="570" y="210" width="140" height="276" rx="22" fill="#dc2626" stroke="${INK}" stroke-width="6"/><text x="640" y="346" text-anchor="middle" font-size="38" font-weight="900" fill="#fff">冰可乐</text>${dr}` +
        arrow(390, 290, 550, 320, CYAN, 10) + tag(340, 240, '空气里的水蒸气', CYAN, '#f0f9ff', 26) +
        arrow(890, 290, 730, 320, CYAN, 10) + tag(940, 380, '碰到冷瓶变水珠', BLUE, '#f0f9ff', 26) + tag(640, 548, '没漏水！是液化 ✓', GREEN, '#f0fdf4', 32); },
    three_ex() { top = title('生活中的液化：全是小水滴！', BLUE);
      return room(546) +
        card(350, BLUE, '冬天哈白气', `<circle cx="350" cy="306" r="56" fill="#fff" stroke="#cbd5e1" stroke-width="3"/><circle cx="406" cy="274" r="32" fill="#fff" stroke="#cbd5e1" stroke-width="3"/>`, '液化', true) +
        card(640, CYAN, '冰棒冒白雾', `<rect x="612" y="250" width="56" height="106" rx="18" fill="#fde047" stroke="${INK}" stroke-width="4"/><rect x="632" y="356" width="16" height="44" rx="5" fill="#d9a066" stroke="${INK}" stroke-width="3"/>` + steam(640, 246, '#94a3b8'), '液化', true) +
        card(930, '#0284c7', '镜子起雾', `<rect x="870" y="236" width="120" height="150" rx="16" fill="#e2e8f0" stroke="${INK}" stroke-width="5"/><path d="M890 270H970M890 310H956M890 350H972" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"/>`, '液化', true); },

    // -------- 第 8 章：三态总图与复习 --------
    sum_tri() { return SC.tri(0); },
    sum_up() { return SC.tri(1); },
    sum_dn() { return SC.tri(2); },
    tri(mode) {
      top = title(mode === 1 ? '往上变：吸热（熔化、汽化）' : mode === 2 ? '往下变：放热（液化、凝固）' : '水分子的变身总图', mode === 1 ? ORANGE : mode === 2 ? BLUE : INK);
      return room(566) +
        card(330, BLUE, '固态 · 冰', iceBlock(330, 300, 110, 104, 12), '手拉手', mode === 0, true) +
        card(640, CYAN, '液态 · 水', glass(640, 380, 126, 146, 0.65, '#38bdf8'), '滑着走', mode === 0, true) +
        card(950, '#0284c7', '气态 · 水蒸气', steam(950, 356, '#94a3b8') + txt(950, 290, '透明', 26, '#64748b'), '满天飞', mode === 0, true) +
        (mode === 1 ? arrow(440, 246, 536, 246, ORANGE, 11) + txt(488, 206, '熔化', 26, ORANGE) + arrow(750, 246, 846, 246, ORANGE, 11) + txt(798, 206, '汽化', 26, ORANGE) + tag(640, 540, '向右（吸热 🔥）', ORANGE, '#fff7ed', 34) : '') +
        (mode === 2 ? arrow(846, 404, 750, 404, BLUE, 11) + txt(798, 444, '液化', 26, BLUE) + arrow(536, 404, 440, 404, BLUE, 11) + txt(488, 444, '凝固', 26, BLUE) + tag(640, 540, '向左（放热 ❄️）', BLUE, '#f0f9ff', 34) : '');
    },
    sum_temp() { top = title('记住两个关键温度！', BLUE);
      return room(546) +
        `<rect x="280" y="150" width="330" height="310" rx="28" fill="#f0f9ff" stroke="${BLUE}" stroke-width="7"/>` + txt(445, 232, '0℃', 76, BLUE) + txt(445, 340, '冰化水 · 水结冰', 30, INK) +
        `<rect x="670" y="150" width="330" height="310" rx="28" fill="#fef2f2" stroke="${RED}" stroke-width="7"/>` + txt(835, 232, '100℃', 76, RED) + txt(835, 340, '水沸腾变水蒸气', 30, INK); },
    sum_fog() { top = title('最重要的一条！', GREEN);
      return room(546) +
        `<rect x="250" y="156" width="360" height="310" rx="28" fill="#f8fafc" stroke="#94a3b8" stroke-width="6"/>` + txt(430, 250, '真正的水蒸气', 34, '#64748b') + tag(430, 356, '无色 · 看不见', '#64748b', '#fff', 32) +
        `<rect x="670" y="156" width="360" height="310" rx="28" fill="#f0f9ff" stroke="${BLUE}" stroke-width="6"/>` + txt(850, 250, '看到的“白气”', 34, BLUE) + tag(850, 356, '液化的小水滴', BLUE, '#fff', 32); },
    ready() { top = title('水分子变身术，通关！', GREEN);
      return room(546) + h2o(430, 320, 1.8, '#dbeafe', 0, 'cold') + h2o(640, 300, 2.0, '#7dd3fc', 0, 'smile') + h2o(850, 320, 1.8, '#bae6fd', 0, 'wow') + tag(640, 520, '准备好了，去实验室玩吧！', GREEN, '#f0fdf4', 36); },
  };
  props = SC[sc] ? SC[sc]() : '';
  return { top, props, lookT, bg, bgCls: 'paper-hide', tintCls: '', paperMode, jzFx, tyFx };
}
