  // =====================================================================
  // 2026-12-25 重画配图：一幕只演一件事，看图就懂；按录音实际念到的时间推进
  // =====================================================================
  const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
  const R = (a, b) => ease((lp - a) / (b - a));     // 这一句说到 a~b 之间时，从 0 变到 1
  const mix = (a, b, k) => a + (b - a) * k;
  const n1 = v => Number(v).toFixed(1);
  const op = (k, s) => k <= 0.01 ? '' : `<g opacity="${clamp(k).toFixed(2)}">${s}</g>`;
  const at = (x, y, s, sc = 1, rot = 0) => `<g transform="translate(${n1(x)},${n1(y)}) rotate(${n1(rot)}) scale(${Number(sc).toFixed(3)})">${s}</g>`;
  const txt = (x, y, s, size = 26, fill = INK, anchor = 'middle') =>
    `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${anchor}" dominant-baseline="central" font-size="${size}" font-weight="900" fill="${fill}" stroke="#fffdf8" stroke-width="6" stroke-linejoin="round" paint-order="stroke">${s}</text>`;
  const tag = (x, y, s, fg = '#c2410c', bgc = '#fff7ed', size = 26) => {
    let w = 44; for (const ch of s) w += /[\x00-\xff]/.test(ch) ? size * 0.6 : size * 1.02;
    const h = size + 24;
    return `<g transform="translate(${n1(x)},${n1(y)})"><rect x="${n1(-w/2)}" y="${-h/2}" width="${n1(w)}" height="${h}" rx="${h/2}" fill="${bgc}" stroke="${fg}" stroke-width="3.5"/><text x="0" y="1" text-anchor="middle" dominant-baseline="central" font-size="${size}" font-weight="900" fill="${fg}">${s}</text></g>`;
  };
  const RED = '#dc2626', BLUE = '#0369a1', GREEN = '#15803d', ORANGE = '#c2410c';

  // ---- 场景底：房间 + 木桌 / 冰柜 / 户外 ----
  const room = (deskY = 500) => `
    <rect x="-400" y="0" width="2080" height="720" fill="#fff8e8"/>
    <g opacity=".55"><rect x="60" y="120" width="150" height="190" rx="12" fill="#d8f0fb" stroke="#d9b98c" stroke-width="9"/><path d="M135 120V310M60 215H210" stroke="#d9b98c" stroke-width="7"/></g>
    <rect x="-400" y="${deskY}" width="2080" height="${720 - deskY}" fill="#e9c08b"/>
    <rect x="-400" y="${deskY}" width="2080" height="13" fill="#d3a066"/>
    <path d="M-400 ${deskY + 48}H1680M-400 ${deskY + 92}H1680" stroke="#d9ab72" stroke-width="3" opacity=".7"/>`;
  // 同一个玻璃杯：f = 冻硬了多少（0 会流动，1 冻硬），ang = 杯子歪多少度。没冻时水面一直是平的；冻硬后整块跟着杯子一起歪
  const iceCup = (x, y, s, f, ang = 0, C = ['#f472b6', '#fce7f3', '#f9a8d4']) => {
    const c = Math.cos(ang * Math.PI / 180), n = Math.sin(ang * Math.PI / 180), rot = ([a, b]) => [a * c - b * n, a * n + b * c];
    const wall = [[-71, -92], [-58, 70], [-50, 77], [50, 77], [58, 70], [71, -92]], W = wall.map(rot), top = -14;
    const cutAt = (P, L) => { const o = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], pi = p[1] >= L, qi = q[1] >= L; if (pi) o.push(p); if (pi !== qi) { const k = (L - p[1]) / (q[1] - p[1]); o.push([p[0] + (q[0] - p[0]) * k, L]); } }); return o; };
    const area = P => Math.abs(P.reduce((m, p, i) => { const q = P[(i + 1) % P.length]; return m + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
    const block = cutAt(wall, top), A = area(block); let lo = -110, hi = 90; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; area(cutAt(W, m)) > A ? lo = m : hi = m; }
    const d = P => 'M' + P.map(p => n1(p[0]) + ' ' + n1(p[1])).join('L') + 'Z', liq = cutAt(W, lo), xs = liq.filter(p => Math.abs(p[1] - lo) < 0.01).map(p => p[0]), x0 = Math.min(...xs), x1 = Math.max(...xs), wv = Math.sin(t / 260) * 3 * (1 - f);
    const star = (a, b, k) => `<path d="M${a - k} ${b}H${a + k}M${a - k / 2} ${n1(b - k * 0.8)}L${a + k / 2} ${n1(b + k * 0.8)}M${a + k / 2} ${n1(b - k * 0.8)}L${a - k / 2} ${n1(b + k * 0.8)}"/>`;
    return `<g transform="translate(${x},${y}) scale(${s})">${ang ? '' : '<ellipse cx="0" cy="80" rx="86" ry="11" fill="rgba(90,61,40,.18)"/>'}` +
      `<path d="${d(W)}" fill="#fff" opacity=".55"/>` +
      op(1 - f, `<path d="${d(liq)}" fill="${C[0]}" opacity=".85"/><path d="M${n1(x0 + 3)} ${n1(lo)}Q${n1(x0 * 0.6 + x1 * 0.4)} ${n1(lo - 5 - wv)} ${n1((x0 + x1) / 2)} ${n1(lo)}T${n1(x1 - 3)} ${n1(lo)}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`) +
      (f > 0.01 ? op(f, `<g transform="rotate(${n1(ang)})"><path d="M-61 -12Q-30 -24 0 -20T61 -12L55 66Q53 73 46 73H-46Q-53 73 -55 66Z" fill="${C[1]}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-58 -9Q-30 -20 0 -16T58 -9L57 2Q20 -8 -57 2Z" fill="#fff"/><path d="M-38 58L-14 14M-20 60L-6 34M30 52L42 26" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M4 8L14 22L6 34L20 48" fill="none" stroke="${C[2]}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><g stroke="#0284c7" stroke-width="2.6" stroke-linecap="round">${star(-34, 8, 7)}${star(36, 6, 6)}${star(-2, 62, 6)}</g></g>`) : '') +
      `<g transform="rotate(${n1(ang)})"><path d="M-75 -96L-61 70Q-60 80 -50 80H50Q60 80 61 70L75 -96" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-60 -76L-55 -26" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".9"/></g></g>`;
  };
  // 歪过去停一会儿，再歪回来
  const tilt = () => 24 * Math.max(-1, Math.min(1, 1.7 * Math.sin(t / 850)));
  const freezer = () => `
    <rect x="-400" y="0" width="2080" height="720" fill="#d9effb"/>
    <rect x="205" y="96" width="870" height="498" rx="34" fill="#f3fbff" stroke="#7fb9d8" stroke-width="10"/>
    <path d="M214 500H1066" stroke="#a9d3e8" stroke-width="9"/>
    ${[270, 380, 490, 600, 710, 820, 930, 1020].map(x => `<path d="M${x} 505V584" stroke="#c9e5f2" stroke-width="5"/>`).join('')}
    ${[0,1,2,3,4,5].map(k => snowCrystal(262 + k * 151, 150 + ((k * 67 + t / 60) % 300), 0.42, 0)).join('').replace(/^/, '<g opacity=".35">')}</g>`;
  const outdoor = (warm) => `
    <rect x="-400" y="0" width="2080" height="720" fill="${warm ? '#dbe7f3' : '#cfeaff'}"/>
    <path d="M-400 500Q-200 500 0 470Q210 420 430 458T860 452T1280 440T1680 470V720H-400Z" fill="#ffffff"/>
    <path d="M-400 500Q-200 500 0 470Q210 420 430 458T860 452T1280 440T1680 470" fill="none" stroke="#b7cfe0" stroke-width="4"/>`;

  // ---- 会走的真温度计：刻度是真的，红线高度按温度算 ----
  const TH = { lo: -10, hi: 50 };
  const thermo = (x, y, c, H = 230, o = {}) => {        // y = 玻璃泡中心
    const Y = v => -34 - (v - TH.lo) / (TH.hi - TH.lo) * (H - 50);
    const top = -H - 6;
    const marks = [0, 10, 20, 30, 40].map(v => `<path d="M21 ${n1(Y(v))}H${v % 20 ? 31 : 39}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` +
      (v % 20 === 0 && !o.noNum ? `<text x="46" y="${n1(Y(v))}" dominant-baseline="central" font-size="21" font-weight="900" fill="${v === 0 ? BLUE : INK}" stroke="#fffdf8" stroke-width="5" paint-order="stroke">${v}℃</text>` : '')).join('');
    return `<g transform="translate(${n1(x)},${n1(y)}) scale(${o.s || 1})">
      <rect x="-20" y="${top}" width="40" height="${H + 12}" rx="20" fill="#fffefb" stroke="${INK}" stroke-width="4.5"/>
      <rect x="-9" y="${n1(Y(c))}" width="18" height="${n1(-Y(c))}" rx="6" fill="#ef4444"/>
      <circle r="29" fill="#ef4444" stroke="${INK}" stroke-width="4.5"/><circle cx="-9" cy="-9" r="7" fill="#fff" opacity=".6"/>
      <path d="M-12 ${top + 20}V-40" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>${marks}
    </g>`;
  };
  // 玻璃杯：fill 0~1 水位；inside 画在水里
  const glass = (x, y, w, h, fill, col, inside = '', back = '') => {   // y = 杯底
    const lv = y - 8 - (h - 26) * fill;
    return `<ellipse cx="${x}" cy="${y + 3}" rx="${w * 0.6}" ry="12" fill="#5a3d28" opacity=".18"/>
      <path d="M${x - w/2} ${y - h}L${x - w/2 + 10} ${y - 12}Q${x - w/2 + 12} ${y} ${x - w/2 + 24} ${y}H${x + w/2 - 24}Q${x + w/2 - 12} ${y} ${x + w/2 - 10} ${y - 12}L${x + w/2} ${y - h}Z" fill="#ffffff" opacity=".22"/>
      ${back}
      <path d="M${n1(x - w/2 + 5)} ${n1(lv)}H${n1(x + w/2 - 5)}L${x + w/2 - 14} ${y - 14}Q${x + w/2 - 16} ${y - 5} ${x + w/2 - 26} ${y - 5}H${x - w/2 + 26}Q${x - w/2 + 16} ${y - 5} ${x - w/2 + 14} ${y - 14}Z" fill="${col}" opacity=".55"/>
      <ellipse cx="${x}" cy="${n1(lv)}" rx="${n1(w/2 - 5)}" ry="9" fill="#fff" opacity=".45"/>
      ${inside}
      <path d="M${x - w/2} ${y - h}L${x - w/2 + 10} ${y - 12}Q${x - w/2 + 12} ${y} ${x - w/2 + 24} ${y}H${x + w/2 - 24}Q${x + w/2 - 12} ${y} ${x + w/2 - 10} ${y - 12}L${x + w/2} ${y - h}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M${x - w/2 + 18} ${y - h + 24}L${x - w/2 + 24} ${y - 40}" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>`;
  };
  // 热气小精灵（一小团热）
  const heat = (x, y, s = 1, face = true) => at(x, y, `${flameIcon(0, 0, 1, t + x * 7)}${face ? `<circle cx="-6" cy="7" r="2.8" fill="${INK}"/><circle cx="6" cy="7" r="2.8" fill="${INK}"/><path d="M-5 14Q0 19 5 14" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>` : ''}`, s);
  // 一群热沿着路线走：从 a 到 b，循环
  const heatRun = (paths, period = 2200, s = 0.72) => paths.map(([x1, y1, x2, y2], i) => [0, 0.5].map(d => {
    const k = ((t / period) + i * 0.23 + d) % 1;
    return op(Math.min(1, k * 5, (1 - k) * 5), heat(mix(x1, x2, k), mix(y1, y2, k), s));
  }).join('')).join('');
  const arrow = (x1, y1, x2, y2, col = '#ea580c', w = 9) => {
    const a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - Math.cos(a) * 16, hy = y2 - Math.sin(a) * 16;
    return `<path d="M${n1(x1)} ${n1(y1)}L${n1(hx)} ${n1(hy)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><g transform="translate(${n1(x2)},${n1(y2)}) rotate(${n1(a * 180 / Math.PI)})"><path d="M0 0L-24 -15V15Z" fill="${col}"/></g>`;
  };
  // 甜筒：k = 冰淇淋球剩多少（1 满，0 没了），尖端在 y
  const cone = (x, y, k, s = 1) => at(x, y, `
    ${k > 0.03 ? at(0, -190, `<path d="M-74 6C-96 -50 -60 -96 -18 -100C-14 -128 24 -136 26 -104C72 -96 94 -44 74 6C62 30 46 12 34 22C20 36 6 12 -10 24C-26 36 -40 12 -52 22C-62 28 -70 18 -74 6Z" fill="#f9a8d4" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-46 -36Q-38 -68 -10 -74" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".75"/>`, Math.pow(k, 0.6)) : ''}
    <path d="M-66 -190L0 0L66 -190Z" fill="#e8a64e" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M-44 -190L20 -58M-8 -190L38 -108M44 -190L-20 -58M8 -190L-38 -108" stroke="#b9772a" stroke-width="4"/>
    <ellipse cx="0" cy="-190" rx="66" ry="${k > 0.5 ? 10 : 15}" fill="${k > 0.5 ? '#f9a8d4' : '#c98534'}" stroke="${INK}" stroke-width="5"/>`, s);
  const puddle = (x, y, r, col = '#f9a8d4') => r < 4 ? '' : `<ellipse cx="${x}" cy="${y}" rx="${n1(r)}" ry="${n1(r * 0.19)}" fill="${col}" stroke="${INK}" stroke-width="4"/><ellipse cx="${n1(x - r * 0.35)}" cy="${n1(y - r * 0.05)}" rx="${n1(r * 0.25)}" ry="${n1(r * 0.04)}" fill="#fff" opacity=".7"/>`;
  const drip = (x, y1, y2, col = '#f472b6') => { const k = (t / 900) % 1; return `<path transform="translate(${x},${n1(mix(y1, y2, k * k))})" d="M0 -12C8 0 9 5 9 8A9 9 0 0 1 -9 8C-9 5 -8 0 0 -12Z" fill="${col}" stroke="${INK}" stroke-width="3"/>`; };
  const eye = (x, y, col, dir = 0) => `<g transform="translate(${n1(x)},${n1(y)}) rotate(${n1(dir)})"><path d="M-44 0Q0 -40 44 0Q0 40 -44 0Z" fill="#fffefb" stroke="${col}" stroke-width="6" stroke-linejoin="round"/><circle cx="-14" r="17" fill="#7c4a21"/><circle cx="-18" r="9" fill="#241610"/><circle cx="-21" cy="-5" r="4" fill="#fff"/></g>`;
  const clock = (x, y, turn, label) => `<g transform="translate(${x},${y})"><circle r="42" fill="#fffefb" stroke="${INK}" stroke-width="5"/><path d="M0 0L0 0L${n1(Math.sin(turn * 6.283) * 42)} ${n1(-Math.cos(turn * 6.283) * 42)}" stroke="none"/><path d="M0 -34V-28M34 0H28M0 34V28M-34 0H-28" stroke="${INK}" stroke-width="4"/><path d="M0 0L${n1(Math.sin(turn * 6.283) * 28)} ${n1(-Math.cos(turn * 6.283) * 28)}" stroke="${RED}" stroke-width="6" stroke-linecap="round"/><circle r="5" fill="${INK}"/></g>${label ? txt(x, y + 66, label, 24) : ''}`;
  const steam = (x, y) => [-26, 0, 26].map((d, i) => { const k = ((t / 1700) + i * 0.33) % 1; return `<path d="M${x + d} ${n1(y - k * 46)}q-11 -13 0 -26t0 -26" fill="none" stroke="#fb923c" stroke-width="6" stroke-linecap="round" opacity="${(Math.sin(k * 3.14) * 0.85).toFixed(2)}"/>`; }).join('');
  const burner = (x, y) => `<path d="M${x - 92} ${y - 66}H${x + 92}M${x - 74} ${y - 66}L${x - 88} ${y}M${x + 74} ${y - 66}L${x + 88} ${y}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><rect x="${x - 28}" y="${y - 14}" width="56" height="16" rx="6" fill="#94a3b8" stroke="${INK}" stroke-width="4"/>${heat(x, y - 36, 0.72, false)}`;


  paperMode = true; jzFx = ''; tyFx = ''; bg = 'img_l2/comic_summary_board.jpg';
  const title = (s, col = INK) => tag(0, 0, s, col, '#fffaf0', 30);
  // 巧克力：m=0 是硬硬的一块，m=1 化成一摊
  const choc = (x, y, s, m) => { const w = 124 + 30 * m, hh = 64 - 46 * m, top = 34 - hh, r = 8 + 10 * m, f = 1 - clamp(m * 1.5 - 0.15);
    return at(x, y, (m > 0.06 ? `<ellipse cx="0" cy="38" rx="${n1(50 + 42 * m)}" ry="${n1(7 + 11 * m)}" fill="#6b3410" stroke="#451a03" stroke-width="3"/><ellipse cx="-30" cy="${n1(35 - 2 * m)}" rx="${n1(14 + 14 * m)}" ry="3.5" fill="#c08457" opacity=".7"/>` : '') +
      op(1 - clamp(m * 5 - 4), `<path d="M${n1(-w/2)} ${n1(top + r)}Q${n1(-w/2)} ${n1(top)} ${n1(-w/2 + r)} ${n1(top)}Q0 ${n1(top + 14 * m)} ${n1(w/2 - r)} ${n1(top)}Q${n1(w/2)} ${n1(top)} ${n1(w/2)} ${n1(top + r)}V34Q0 ${n1(38 + 8 * m)} ${n1(-w/2)} 34Z" fill="#7c3f1d" stroke="#451a03" stroke-width="4" stroke-linejoin="round"/>`) +
      op(f, [-39, 0, 39].map(cx => [0, 1].map(q => `<rect x="${cx - 16}" y="${n1(top + 6 + q * (hh / 2 - 2))}" width="32" height="${n1(Math.max(2, hh / 2 - 9))}" rx="4" fill="#9a5228" stroke="#5c2a0e" stroke-width="2"/>`).join('')).join('')), s); };
  const flake = (x, y, s, rot = 0) => at(x, y, [0,1,2,3,4,5].map(i => `<g transform="rotate(${i * 60})"><path d="M0 0V-46M0 -20L-12 -32M0 -20L12 -32M0 -33L-9 -42M0 -33L9 -42" fill="none" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/></g>`).join('') + `<circle r="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="4"/>`, s, rot);
  const sc = turn.sc;
  const hand = (x, y, s = 1, flip = 1) => `<g transform="translate(${n1(x)},${n1(y)}) scale(${s * flip},${s})">
    <rect x="-34" y="-190" width="68" height="92" rx="12" fill="#60a5fa" stroke="${INK}" stroke-width="5"/>
    <path d="M-28 -100V-38C-38 -28 -48 -10 -53 8C-57 23 -42 29 -37 17C-34 9 -33 5 -31 0C-32 14 -31 28 -30 42C-28 54 -14 54 -13 42V12V52C-12 66 4 66 5 52V12V46C6 59 21 58 21 45V8V30C23 42 36 40 35 28C35 2 34 -14 28 -30V-100Z" fill="#fcd9b6" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g>`;
  const scoop = `M-74 6C-96 -50 -60 -96 -18 -100C-14 -128 24 -136 26 -104C72 -96 94 -44 74 6Z`;
  // 烧杯 + 小火；m = 冰化了多少，c = 杯里水温
  const beaker = (x, y, m, on = true) => (on ? burner(x, y) : '') + glass(x, y - 70, 250, 220, 0.44 + 0.24 * m, '#7dd3fc',
    m < 0.98 ? at(x - 48, y - 176 + 6 * m, iceBlock(0, 0, 80, 72, 8, -6), 1 - 0.75 * m) + at(x + 48, y - 170 + 6 * m, iceBlock(0, 0, 72, 64, 8, 8), 1 - 0.75 * m) : '');
  const molecules = (br) => {
    const N = 4, gap = 74, ox = 590, oy = 206; let mol = '', bond = '';
    const pos = (r, q) => { const f = clamp(br * 7.4 - (q + (N - 1 - r))); return [ox + q * gap + f * Math.sin(t / 420 + r * 2 + q * 3) * 17, oy + r * gap + f * (Math.cos(t / 380 + r * 3 + q) * 15 + 6), f]; };
    for (let r = 0; r < N; r++) for (let q = 0; q < N; q++) {
      const [x, y, f] = pos(r, q);
      [[r, q + 1], [r + 1, q]].forEach(([a, b]) => { if (a < N && b < N) { const [x2, y2, f2] = pos(a, b), o = 1 - Math.max(f, f2); if (o > 0.02) bond += `<path d="M${n1(x)} ${n1(y)}L${n1(x2)} ${n1(y2)}" stroke="#0284c7" stroke-width="11" stroke-linecap="round" opacity="${o.toFixed(2)}"/>`; } });
      mol += `<circle cx="${n1(x)}" cy="${n1(y)}" r="22" fill="${f > 0.5 ? '#7dd3fc' : '#e0f7ff'}" stroke="${INK}" stroke-width="4"/><circle cx="${n1(x - 7)}" cy="${n1(y - 2)}" r="3" fill="${INK}"/><circle cx="${n1(x + 7)}" cy="${n1(y - 2)}" r="3" fill="${INK}"/><path d="M${n1(x - 5)} ${n1(y + 7)}q5 5 10 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
    }
    return bond + mol;
  };
  const lens = (m, br) => at(330, 575, `<g transform="translate(-330,-575)">${beaker(330, 575, m)}</g>`, 0.86) +
    `<path d="M300 424L520 176M300 424L520 474" stroke="#8b5a2b" stroke-width="5" stroke-dasharray="10 9"/><circle cx="300" cy="424" r="24" fill="none" stroke="#8b5a2b" stroke-width="7"/>
     <rect x="516" y="138" width="370" height="356" rx="38" fill="#f0f9ff" stroke="#8b5a2b" stroke-width="10"/>` + molecules(br);
  const plate = (x, col, on) => `<rect x="${x - 205}" y="112" width="410" height="484" rx="28" fill="#fffefb" stroke="${on ? col : '#d6c4a8'}" stroke-width="${on ? 10 : 4}"/>`;
  const versus = (m, f) => { const c = mix(16, 36, m); return room() + plate(430, '#0284c7', f === 1 || f === 3) + plate(850, '#ea580c', f === 2 || f === 3) +
    puddle(345, 432, 50 + 52 * m, '#7dd3fc') + at(345, 426, iceBlock(0, -52, 110, 104, 8), 1 - 0.55 * m) + thermo(503, 432, 0, 230) +
    choc(764, 390, 1.12, m) + thermo(930, 432, c, 230) + heat(345, 494, 0.8, false) + heat(764, 494, 0.8, false) +
    txt(345, 164, '冰', 40, BLUE) + txt(764, 164, '巧克力', 40, '#92400e'); };
  // 看刻度的侧面大图
  const scaleView = (st, cnt = 0, nl = 0) => {
    const x0 = 390, y20 = 338, px = 8.2, sx = 520, ex = 850, Y = v => y20 - (v - 20) * px;
    const eyeY = v => y20 + (Y(v) - y20) * (ex - x0) / (sx - x0);
    const line = (v, col, ok) => `<path d="M${ex - 42} ${n1(mix(y20, eyeY(v), (ex - 42 - x0) / (ex - x0)))}${nl ? `H${sx - 20}M${sx - 76} ${y20}` : ''}L${x0} ${y20}" stroke="${col}" stroke-width="7" ${ok ? '' : 'stroke-dasharray="16 11"'} stroke-linecap="round"/><circle cx="${sx}" cy="${n1(Y(v))}" r="${n1(16 + Math.sin(t / 160) * 2)}" fill="none" stroke="${col}" stroke-width="7"/>`;
    return room(620) + `<rect x="${x0 - 46}" y="106" width="92" height="520" rx="30" fill="#fffefb" stroke="${INK}" stroke-width="6"/>
      <rect x="${x0 - 24}" y="${y20}" width="48" height="290" fill="#ef4444"/>
      <rect x="${sx - 14}" y="112" width="28" height="500" rx="8" fill="#fef9c3" stroke="${INK}" stroke-width="4"/>
      ${Array.from({ length: 28 }, (_, i) => i * 2 - 8).filter(v => Y(v) > 124 && Y(v) < 606).map(v => `<path d="M${sx - 12} ${n1(Y(v))}h${v % 10 ? 12 : 24}" stroke="${INK}" stroke-width="${v % 10 ? 2.5 : 4.5}"/>`).join('')}
      ${[0, 10, 20, 30, 40].map(v => txt(st === 'none' || nl ? sx - 49 : sx + 46, Y(v) + (v === 20 && st === 'flat' && !nl ? 28 : 0), v, 28, v === 0 ? BLUE : INK)).join('')}
      <path d="M${x0 - 24} ${y20}H${x0 + 24}" stroke="#7f1d1d" stroke-width="6"/>` + txt(x0 - 112, y20 - 20, '红线顶', 27, RED) + arrow(x0 - 82, y20 + 10, x0 - 50, y20 + 1, RED, 6) +
      (st === 'hi1' ? line(28, RED) + eye(ex, eyeY(28), RED, -27) + op(R(0.7, 0.8), tag(925, eyeY(28) + 96, '28℃？', RED, '#fef2f2', 34)) : '') +
      (st === 'hi2' ? line(28, RED) + eye(ex, eyeY(28), RED, -27) + op(R(0.3, 0.42), txt(760, Y(28) + 170, '穿过了上面的刻度', 30, RED)) + op(R(0.7, 0.82), tag(925, eyeY(28) + 96, '28℃ ✗ 偏大', RED, '#fef2f2', 34)) : '') +
      (st === 'lo' ? line(12, RED) + eye(ex, eyeY(12), RED, 27) + op(R(0.3, 0.42), txt(760, Y(12) - 190, '穿过了下面的刻度', 30, RED)) + op(R(0.7, 0.82), tag(925, eyeY(12) - 96, '12℃ ✗ 偏小', RED, '#fef2f2', 34)) : '') +
      (st === 'flat' ? line(20, '#16a34a', true) + eye(ex, y20, '#16a34a') + op(R(0.45, 0.6), tag(890, y20 + 92, '一样高，平着看 ✓', GREEN, '#f0fdf4', 32)) : '') +
      (st === 'count' ? `<rect x="${sx - 14}" y="${n1(Y(cnt))}" width="28" height="${n1(Y(0) - Y(cnt))}" fill="#22c55e" opacity=".5"/><circle cx="${sx}" cy="${n1(Y(0))}" r="17" fill="none" stroke="${BLUE}" stroke-width="7"/>` + arrow(sx + 160, Y(cnt), sx + 82, Y(cnt), '#16a34a', 9) + txt(sx + 206, Y(cnt), cnt, 50, GREEN) + tag(890, Y(0) - 10, '一小格 = 2℃', BLUE, '#f0f9ff', 32) + op(R(0.84, 0.92), tag(890, 226, '20℃ ✓', GREEN, '#f0fdf4', 44)) : '');
  };
  // 两只杯子和一支温度计
  const twoCups = (pos, c, lab) => { const cx = 430, hx = 850, x = mix(cx, hx, pos), y = 470 - 150 * Math.sin(clamp(pos) * Math.PI);
    return room() + steam(hx + 66, 340) + thermo(x, y, c, 290) + glass(hx, 540, 210, 180, 0.75, '#fdba74') + glass(cx, 540, 210, 180, 0.75, '#7dd3fc', iceBlock(cx - 58, 422, 44, 38, 6, -8) + iceBlock(cx + 54, 426, 40, 34, 6, 10)) + tag(cx, 574, '冰水', BLUE, '#f0f9ff') + tag(hx, 574, '热水', ORANGE); };
  // 管子放大：液体小颗粒占的地方变大 / 变小
  const tube = (x, k, col) => { let s = ''; const gapY = mix(21, 33, k); for (let i = 0; i < 10; i++) { const y = 500 - i * gapY; s += `<circle cx="${n1(x - 13 + Math.sin(t / (120 - 60 * k) + i) * (1 + 2.5 * k))}" cy="${n1(y)}" r="10" fill="${col}"/><circle cx="${n1(x + 13 + Math.cos(t / (120 - 60 * k) + i) * (1 + 2.5 * k))}" cy="${n1(y)}" r="10" fill="${col}"/>`; } return `<rect x="${x - 36}" y="150" width="72" height="372" rx="30" fill="#fffefb" stroke="${INK}" stroke-width="5"/>${s}`; };
  const flakes = (n) => Array.from({ length: n }, (_, k) => flake(230 + (k * 131) % 830, 120 + ((k * 97 + t / 24) % 350), 0.36 + (k % 3) * 0.1, t / 60 + k * 40)).join('');
  const man = (x, y, m, s = 1) => at(x, y, puddle(0, 0, m > 0.02 ? 70 + 100 * m : 0, '#7dd3fc') + `<g transform="translate(0,${n1(m * 6)}) scale(${(1 + m * 0.15).toFixed(2)},${(1 - m * 0.5).toFixed(2)})">
      <circle cy="-62" r="74" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cy="-172" r="52" fill="#fff" stroke="${INK}" stroke-width="5"/>
      <circle cx="-17" cy="-182" r="6" fill="${INK}"/><circle cx="17" cy="-182" r="6" fill="${INK}"/><path d="M0 -172L44 -162L0 -158Z" fill="#fb923c" stroke="${INK}" stroke-width="3"/>
      <path d="M-50 -128Q0 -102 50 -128L46 -108Q0 -86 -46 -108Z" fill="#ef4444" stroke="${INK}" stroke-width="4"/><circle cy="-62" r="6" fill="${INK}"/><circle cy="-34" r="6" fill="${INK}"/></g>`, s);
  const sun = `<circle cx="980" cy="160" r="46" fill="#fde047" stroke="#f59e0b" stroke-width="6"/>`;
  const card = (x, col, head, art, foot, on, seen) => op(seen ? 1 : 0.25, `<rect x="${x - 138}" y="112" width="276" height="370" rx="26" fill="#fffefb" stroke="${on ? col : '#d6c4a8'}" stroke-width="${on ? 10 : 4}"/>` + txt(x, 154, head, 33, col) + art + txt(x, 450, foot, 27, INK));

  const SC = {
    gone() { top = title('冰淇淋去哪了？', '#b45309'); const go = R(0.4, 0.68);
      return room() + puddle(640, 548, 120) + cone(640, 540, 0, 1.25) + (go < 1 ? op(1 - go, at(640, 302, `<path d="${scoop}" fill="#f9a8d4" stroke="${INK}" stroke-width="5"/>`, 1.2)) : '') +
        op(R(0.68, 0.78), `<path transform="translate(640,302) scale(1.2)" d="${scoop}" fill="none" stroke="#db2777" stroke-width="5" stroke-dasharray="12 10"/>` + txt(640, 246, '?', 84, '#db2777')); },
    look() { return SC.search(R(0.35, 0.75), 0); },
    clue() { return SC.search(1, R(0.2, 0.45)); },
    search(k, g) { top = title('找线索：桌上多了什么？', '#b45309');
      return room() + puddle(640, 548, 165) + cone(640, 540, 0, 1.25) + drip(588, 420, 535) + at(mix(640, 742, k) + Math.sin(t / 420) * 6, mix(300, 528, k), `<circle r="66" fill="#e0f2fe" fill-opacity=".45" stroke="${INK}" stroke-width="9"/><path d="M48 48L104 100" stroke="#8b5a2b" stroke-width="18" stroke-linecap="round"/><path d="M-36 -26Q-18 -46 8 -44" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`) + op(g, tag(880, 390, '一摊粉红色的水', '#be185d', '#fdf2f8', 32)); },
    back() { top = title('冰淇淋没有丢，它变成了水', '#b45309'); const k = R(0.6, 0.97);
      return room() + puddle(640, 548, mix(165, 24, k)) + cone(640, 540, k, 1.25) + op(R(0.55, 0.65), `<g transform="translate(900,300) rotate(${n1(-t / 5 % 360)})"><path d="M44 0A44 44 0 1 1 20 -39" fill="none" stroke="#0284c7" stroke-width="11" stroke-linecap="round"/><path d="M44 -54L16 -40L38 -16Z" fill="#0284c7"/></g>` + txt(900, 392, '倒回去看', 32, BLUE)); },
    melt() { top = title('热钻进去，冰淇淋化成了水', ORANGE); const m = R(0.42, 0.95);
      return room() + puddle(640, 548, 24 + 166 * m) + cone(640, 540, 1 - m, 1.25) + (m > 0.03 && m < 0.98 ? drip(578, 330, 540) + drip(700, 340, 540) : '') + heatRun([[330, 200, 556, 268], [300, 350, 566, 330], [950, 200, 724, 268], [980, 350, 714, 330]], 2300, 0.95) + tag(322, 140, '空气里的热') + op(R(0.85, 0.95), tag(890, 480, '化成了水', '#be185d', '#fdf2f8', 32)); },
    howhot() { top = title('到底有多热？', ORANGE);
      return room() + puddle(400, 548, 130) + cone(400, 540, 0, 1.1) + at(720, 330, heat(0, 0, 3.2)) + op(R(0.35, 0.5), txt(890, 250, '?', 110, ORANGE) + txt(890, 380, '几度', 40, ORANGE)); },

    hands1() { top = title('试一试：用手摸，准不准？', ORANGE); const a = R(0.45, 0.6), b = R(0.72, 0.87);
      return room() + steam(910, 330) + hand(370, mix(290, 430, a), 1.05, -1) + hand(910, mix(290, 430, b), 1.05) + glass(370, 540, 220, 190, 0.72, '#7dd3fc', iceBlock(302, 424, 42, 36, 6, -8) + iceBlock(449, 428, 36, 32, 6, 10)) + glass(640, 540, 220, 190, 0.72, '#cfe8e4') + glass(910, 540, 220, 190, 0.72, '#fdba74') + tag(370, 576, '冰水', BLUE, '#f0f9ff') + tag(640, 576, '温水', '#0f766e', '#f0fdfa') + tag(910, 576, '热水', ORANGE) + txt(262, 180, '左手', 32, BLUE) + txt(1016, 180, '右手', 32, ORANGE); },
    hands2() { top = title('同一杯水，两只手说的不一样', ORANGE); const a = R(0.02, 0.16);
      return room() + hand(mix(460, 566, a), mix(300, 410, a), 1.05, -1) + hand(mix(820, 714, a), mix(300, 410, a), 1.05) + glass(640, 540, 400, 220, 0.74, '#cfe8e4') + tag(640, 576, '同一杯温水', '#0f766e', '#f0fdfa') + txt(478, 170, '左手', 30, BLUE) + txt(802, 170, '右手', 30, ORANGE) +
        op(R(0.24, 0.32), tag(330, 290, '好热！', RED, '#fef2f2', 40)) + op(R(0.38, 0.46), tag(950, 290, '好凉！', BLUE, '#f0f9ff', 40)) + op(R(0.84, 0.92), tag(640, 122, '手摸不准 ✗', RED, '#fef2f2', 38)); },
    read30() { top = title('温度计：看数字就知道', ORANGE); const inn = R(0.12, 0.3);
      return room() + at(0, mix(-300, 0, inn), thermo(640, 470, mix(18, 30, R(0.32, 0.5)), 290)) + glass(640, 540, 230, 190, 0.72, '#cfe8e4') + op(R(0.5, 0.58), tag(870, 270, '30℃', GREEN, '#f0fdf4', 56) + `<path d="M600 ${n1(470 - 34 - 40 / 60 * 240)}H662" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>`) + op(R(0.72, 0.8), arrow(420, 440, 420, 190, RED, 13) + txt(330, 200, '更热', 36, RED) + txt(330, 440, '更冷', 36, BLUE)); },
    why() { top = title('红线为什么会变高、变矮？', ORANGE);
      return room() + at(0, 0, thermo(640, 520, 20 + 20 * Math.sin(t / 620), 370)) + arrow(510, 300, 510, 200, RED, 11) + arrow(510, 360, 510, 460, '#0284c7', 11) + txt(810, 320, '?', 120, ORANGE); },
    hot() { top = title('遇热：液体变大，红线爬高', RED); const k = R(0.42, 0.75);
      return room() + steam(330, 330) + thermo(420, 470, mix(20, 44, k), 290) + glass(420, 540, 210, 180, 0.75, '#fdba74') + tag(420, 576, '热水', ORANGE) + op(R(0.02, 0.1), `<path d="M446 300L776 200M446 340L776 470" stroke="#8b5a2b" stroke-width="4" stroke-dasharray="9 8"/>` + tube(820, k, '#ef4444') + txt(820, 130, '管子放大看', 26, INK)) + op(R(0.46, 0.55), txt(970, 420, '变大了', 36, RED)) + op(R(0.7, 0.78), arrow(930, 330, 930, 190, RED, 13) + txt(1010, 250, '爬高', 40, RED)); },
    cold() { top = title('遇冷：液体缩小，红线变矮', BLUE); const k = 1 - R(0.3, 0.78);
      return room() + thermo(420, 470, mix(3, 44, k), 290) + glass(420, 540, 210, 180, 0.75, '#7dd3fc', iceBlock(362, 422, 44, 38, 6, -8) + iceBlock(476, 426, 40, 34, 6, 10)) + tag(420, 576, '冰水', BLUE, '#f0f9ff') + `<path d="M446 300L776 200M446 340L776 470" stroke="#8b5a2b" stroke-width="4" stroke-dasharray="9 8"/>` + tube(820, k, '#ef4444') + txt(820, 130, '管子放大看', 26, INK) + op(R(0.42, 0.52), txt(970, 420, '缩小了', 36, BLUE)) + op(R(0.72, 0.82), arrow(930, 190, 930, 330, '#0284c7', 13) + txt(1010, 250, '变矮', 40, BLUE)); },
    both() { top = title('热胀冷缩', ORANGE); const h = R(0.02, 0.2), cc = R(0.24, 0.42);
      return room() + steam(990, 330) + thermo(850, 470, mix(20, 44, h), 290) + thermo(430, 470, mix(20, 3, cc), 290) + glass(850, 540, 210, 180, 0.75, '#fdba74') + glass(430, 540, 210, 180, 0.75, '#7dd3fc', iceBlock(372, 422, 44, 38, 6, -8) + iceBlock(484, 426, 40, 34, 6, 10)) + tag(850, 576, '热 → 胀', ORANGE, '#fff7ed', 30) + tag(430, 576, '冷 → 缩', BLUE, '#f0f9ff', 30) + op(h, arrow(760, 320, 760, 212, RED, 13)) + op(cc, arrow(330, 212, 330, 320, '#0284c7', 13)) + op(R(0.5, 0.6), tag(640, 152, '热胀冷缩', ORANGE, '#fffbeb', 50)); },

    hi1() { top = title('从高处看', RED); return scaleView('hi1'); },
    hi2() { top = title('从高处看：偏大', RED); return scaleView('hi2'); },
    lo() { top = title('从低处看：偏小', RED); return scaleView('lo'); },
    flat() { top = title('平着看：才准', GREEN); return scaleView('flat'); },
    count() { top = title('从 0 往上数', GREEN); return scaleView('count', Math.round(R(0.5, 0.86) * 10) * 2); },

    solid() { top = title('固态：有自己的形状', BLUE); const k = R(0.45, 0.6);
      return room() + at(640, 530 - Math.abs(Math.sin(t / 260)) * 26 * (1 - k), iceBlock(0, -110, 220, 220, 10)) + op(R(0.8, 0.9), tag(940, 300, '固态', BLUE, '#f0f9ff', 52)) + op(k, txt(370, 330, '硬硬的', 42, BLUE)); },
    liquid() { top = title('液态：会流动，没有固定形状', BLUE);
      return room() + glass(400, 540, 150, 290, mix(0.05, 0.7, R(0.05, 0.3)), '#7dd3fc') + glass(690, 540, 300, 170, mix(0.05, 0.75, R(0.35, 0.65)), '#7dd3fc') +
        (lp < 0.32 ? `<path d="M400 100V500" stroke="#7dd3fc" stroke-width="18" stroke-linecap="round" opacity=".85"/>` : lp < 0.67 ? `<path d="M690 100V510" stroke="#7dd3fc" stroke-width="18" stroke-linecap="round" opacity=".85"/>` : '') + op(R(0.78, 0.88), tag(970, 260, '液态', BLUE, '#f0f9ff', 52)); },
    rong() { top = title('固态 → 液态，叫熔化', ORANGE); const m = R(0.08, 0.32);
      return room() + puddle(400, 540, 20 + 90 * m, '#7dd3fc') + at(400, 530, iceBlock(0, -66, 130, 130, 8), 1 - 0.5 * m) + tag(400, 330, '固态 冰', BLUE, '#f0f9ff', 32) + arrow(530, 470, 750, 470, '#ea580c', 14) + op(m, puddle(880, 530, 130, '#7dd3fc') + drip(880, 420, 515, '#38bdf8') + tag(880, 330, '液态 水', BLUE, '#f0f9ff', 32)) + op(R(0.36, 0.44), txt(640, 418, '熔化', 52, ORANGE)) +
        op(R(0.52, 0.6), `<rect x="560" y="140" width="160" height="160" rx="24" fill="#fff7ed" stroke="#ea580c" stroke-width="6"/><text x="640" y="222" text-anchor="middle" dominant-baseline="central" font-size="122" font-weight="900" fill="${INK}">熔</text><rect x="576" y="162" width="52" height="116" rx="12" fill="none" stroke="${RED}" stroke-width="7"/>` + heat(516, 210, 1.5)); },
    fire() { top = title('冰得到热，这叫吸热', ORANGE); const m = R(0.3, 1) * 0.22;
      return room(560) + beaker(640, 575, m) + op(R(0.1, 0.25), heatRun([[420, 540, 575, 400], [860, 540, 705, 400], [560, 545, 600, 420], [720, 545, 690, 420]], 2000, 0.9)) + op(R(0.82, 0.9), tag(930, 270, '吸热', ORANGE, '#fff7ed', 48) + arrow(850, 296, 746, 372, '#ea580c', 11)); },
    clock() { top = title('冰越来越小，温度却不动？', ORANGE); const mm = Math.min(3, 1 + Math.floor(lp / 0.13)), m = 0.22 + 0.3 * R(0, 0.65);
      return room(560) + beaker(470, 575, m) + heatRun([[290, 540, 410, 410], [650, 540, 530, 410]], 1900, 0.8) + thermo(780, 500, 0, 300) + clock(975, 220, lp / 0.13, `${mm} 分钟`) + op(R(0.68, 0.8), tag(960, 520, '还是 0℃？', BLUE, '#f0f9ff', 36)); },
    lens1() { top = title('放大看：水分子手拉着手', BLUE); return room(560) + lens(0.52, 0) + op(R(0.72, 0.82), tag(1000, 230, '手拉手', BLUE, '#f0f9ff', 34) + tag(1000, 310, '排得齐', BLUE, '#f0f9ff', 34)); },
    lens2() { top = title('热都忙着拆开它们的手', ORANGE); return room(560) + lens(0.55, R(0.12, 0.9)) + heatRun([[590, 560, 612, 440], [701, 565, 701, 440], [812, 560, 790, 440]], 1500, 0.8) + thermo(985, 440, 0, 260) + op(R(0.6, 0.7), tag(985, 516, '温度不动', BLUE, '#f0f9ff', 30)); },
    after() { const m = 0.55 + 0.45 * R(0.02, 0.5), c = mix(0, 24, R(0.72, 0.98)); top = title(lp < 0.45 ? '冰没化完：一直是 0℃' : '全部化成水，温度才上升', BLUE);
      return room(560) + beaker(480, 575, m) + heatRun([[300, 540, 420, 410], [660, 540, 540, 410]], 1900, 0.8) + thermo(800, 500, c, 310) + (lp < 0.45 ? tag(1016, 330, '停在 0℃', BLUE, '#f0f9ff', 36) : op(R(0.74, 0.82), arrow(960, 380, 960, 220, RED, 13) + txt(1030, 300, '上升', 40, RED))); },

    pocket() { const m = R(0.3, 0.9); top = title('巧克力也化了', '#92400e');
      return room() + `<path d="M430 250H850V470Q850 540 780 540H500Q430 540 430 470Z" fill="#93c5fd" stroke="${INK}" stroke-width="6"/>` + at(640, 252, chocBar(0, 0, 1.75, m)) + `<path d="M430 330H850V470Q850 540 780 540H500Q430 540 430 470Z" fill="#7fb3ee" stroke="${INK}" stroke-width="6"/><path d="M448 346H832V466Q832 522 776 522H504Q448 522 448 466Z" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/>` + op(m, `<path d="M560 330Q564 420 580 420Q596 420 598 330M680 330Q684 390 698 390Q712 390 714 330" fill="#6b3410" stroke="#451a03" stroke-width="4"/>`) + heatRun([[280, 380, 420, 330], [280, 250, 430, 270]], 1900, 0.9) + txt(640, 476, '口袋', 32, '#1e3a8a') + op(R(0.55, 0.7), hand(970, 420, 1.0) + `<path d="M944 412Q950 396 962 404Q976 394 984 408Q996 414 986 426Q972 438 956 430Q940 428 944 412Z" fill="#6b3410" stroke="#451a03" stroke-width="3"/><path d="M946 458v12M964 466v10M981 462v10" stroke="#6b3410" stroke-width="11" stroke-linecap="round"/>`); },
    vs() { top = title('一样加热，谁的温度不动？', INK); return versus(0.12 * R(0.6, 1), 0) + op(R(0.72, 0.85), txt(503, 156, '?', 60, ORANGE) + txt(930, 156, '?', 60, ORANGE)); },
    vsice() { top = title('先看冰', BLUE); return versus(0.12 + 0.33 * R(0, 1), 1) + op(R(0.5, 0.65), tag(430, 554, '一直是 0℃', BLUE, '#f0f9ff', 34)); },
    vschoc() { top = title('再看巧克力', ORANGE); const m = 0.45 + 0.55 * R(0, 1); return versus(m, 2) + tag(430, 554, '一直是 0℃', BLUE, '#f0f9ff', 34) + op(R(0.45, 0.6), tag(850, 554, `升到 ${Math.round(mix(16, 36, m))}℃ ↑`, ORANGE, '#fff7ed', 34)); },
    vsend() { const b = R(0.52, 0.6), c = mix(30, 46, R(0.6, 1)); top = title(b > 0.5 ? '蜡烛也没有固定温度' : '冰有固定温度，巧克力没有', INK);
      return op(1 - b, versus(1, 3) + tag(430, 554, '有固定温度', BLUE, '#f0f9ff', 34) + tag(850, 554, '没有固定温度', ORANGE, '#fff7ed', 34)) +
        op(b, room() + `<ellipse cx="560" cy="540" rx="${n1(90 + 50 * R(0.6, 1))}" ry="20" fill="#fecaca" stroke="${INK}" stroke-width="4"/><path d="M505 ${n1(270 + 60 * R(0.6, 1))}Q560 ${n1(296 + 60 * R(0.6, 1))} 615 ${n1(270 + 60 * R(0.6, 1))}V536H505Z" fill="#fca5a5" stroke="${INK}" stroke-width="5"/><path d="M560 ${n1(284 + 60 * R(0.6, 1))}v-34" stroke="${INK}" stroke-width="6"/>` + heat(560, 216 + 60 * R(0.6, 1), 1.3, false) + drip(620, 340, 520, '#fca5a5') + thermo(800, 480, c, 290) + op(R(0.7, 0.8), tag(1020, 200, '越软越热 ↑', ORANGE, '#fff7ed', 32))); },

    refreeze() { top = title('冻回去，能变回甜筒吗？', BLUE);
      return freezer() + iceCup(480, 392, 1.35, 0) + op(R(0.45, 0.6), `<path d="M700 330C660 250 720 170 800 190C830 120 960 130 970 210C1040 230 1030 340 950 344H760Q716 350 700 330Z" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="668" cy="362" r="13" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="640" cy="384" r="8" fill="#fff" stroke="${INK}" stroke-width="4"/>` + cone(826, 326, 1, 0.52) + txt(916, 252, '?', 70, '#db2777')); },
    out() { top = title('冰柜里：热往外跑，水变硬', BLUE); const f = R(0.72, 0.96);
      return freezer() + iceCup(640, 392, 1.35, f) + op(R(0.32, 0.42) * (1 - R(0.86, 0.98)), heatRun([[560, 380, 330, 210], [545, 440, 290, 400], [740, 370, 950, 210], [760, 440, 990, 400]], 2100, 1)) + op(R(0.42, 0.5), tag(640, 190, '热跑出来', ORANGE, '#fff7ed', 36)); },
    ning() { top = title('液态 → 固态，叫凝固', BLUE);
      return freezer() + iceCup(400, 385, 1.1, 0, tilt()) + tag(400, 168, '液态', '#be185d', '#fdf2f8', 34) + arrow(540, 420, 740, 420, '#0284c7', 14) + iceCup(880, 385, 1.1, 1, tilt()) + txt(400, 540, '杯子一歪，它就流', 30, '#be185d') + txt(880, 540, '杯子歪了，它不动', 30, '#be185d') + tag(880, 168, '固态', '#be185d', '#fdf2f8', 34) + op(R(0.37, 0.46), txt(640, 366, '凝固', 54, BLUE)) + op(R(0.55, 0.65), heatRun([[600, 330, 560, 170], [680, 330, 720, 170]], 1700, 0.9)) + op(R(0.78, 0.88), tag(640, 510, '放热', ORANGE, '#fff7ed', 44)); },
    brick() { top = title('只能冻成一整块', BLUE);
      return freezer() + iceCup(460, 392, 1.35, 1) + txt(460, 550, '杯子里冻成一整块', 32, '#be185d') + op(R(0.5, 0.65), cone(850, 460, 1, 0.95) + `<path d="M760 190L940 440M940 190L760 440" stroke="${RED}" stroke-width="18" stroke-linecap="round" opacity=".9"/>` + tag(850, 520, '变不回来', RED, '#fef2f2', 34)); },
    ice0q() { return SC.freezeWater(0, 0); },
    ice0() { return SC.freezeWater(R(0.15, 0.85), 1); },
    freezeWater(f, ans) { top = title('水结冰的时候，是几度？', BLUE); const topY = 540 - 8 - 214 * 0.75, lv = 526, hh = (lv - topY) * f * 0.78;
      return freezer() + glass(480, 540, 270, 240, 0.75, '#7dd3fc', f > 0.02 ? `<path d="M352 ${n1(topY)}H608L${n1(608 - 9 * f)} ${n1(topY + hh)}H${n1(352 + 9 * f)}Z" fill="#e6f8ff" stroke="#7fb9d8" stroke-width="4"/>` + op(f, `<path d="M400 ${n1(topY + 20)}l30 34M520 ${n1(topY + 16)}l26 40" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`) : '') + op(R(0.4, 0.6) * ans, txt(480, topY + 44, '冰', 36, BLUE)) + txt(480, 508, '水', 34, BLUE) + thermo(720, 480, 0, 290) +
        (ans ? heatRun([[370, 330, 270, 210], [590, 330, 680, 190]], 1900, 0.85) + op(R(0.72, 0.84), tag(946, 300, '也是 0℃ ✓', GREEN, '#f0fdf4', 31)) : txt(950, 330, '?', 110, ORANGE)); },

    snowq() { const b = R(0.48, 0.58); top = title('下雪不冷，化雪反而冷？', BLUE);
      return outdoor(b < 0.5) + op(1 - b, flakes(12) + man(640, 545, 0) + tag(640, 200, '下雪：不太冷', ORANGE, '#fff7ed', 38)) + op(b, sun + man(640, 545, 0.45) + drip(720, 440, 530, '#38bdf8') + tag(640, 200, '化雪：好冷！', BLUE, '#f0f9ff', 38)); },
    snowthink() { top = title('想一想：雪化成水', INK); return outdoor(false) + sun + man(640, 560, 0.4) + drip(720, 460, 540, '#38bdf8') + op(R(0.3, 0.36), tag(360, 300, '吸热？', ORANGE, '#fff7ed', 48)) + op(R(0.42, 0.48), tag(910, 330, '放热？', BLUE, '#f0f9ff', 48)); },
    thaw() { top = title('化雪：把空气里的热吸走', BLUE);
      return outdoor(false) + man(560, 560, 0.25 + 0.45 * R(0.05, 0.95)) + op(R(0.3, 0.42), heatRun([[290, 170, 470, 400], [260, 400, 440, 470], [830, 170, 650, 400], [560, 130, 560, 290]], 1900, 1)) + op(R(0.3, 0.4), tag(330, 545, '吸热', ORANGE, '#fff7ed', 42)) + thermo(940, 470, mix(5, 0, R(0.6, 0.95)), 270) + op(R(0.78, 0.88), tag(940, 552, '空气变冷 ↓', BLUE, '#f0f9ff', 32)); },
    fall() { top = title('下雪：往空气里放一点热', ORANGE); const g = R(0.25, 0.55);
      return outdoor(true) + flakes(6) + op(1 - g, [0,1,2,3,4,5,6,7,8].map(i => `<circle cx="${n1(560 + Math.cos(i * 0.7 + t / 900) * 130 * (1.1 - g))}" cy="${n1(330 + Math.sin(i * 0.7 + t / 900) * 110 * (1.1 - g))}" r="13" fill="#bae6fd" stroke="#0284c7" stroke-width="4"/>`).join('') + txt(560, 160, '水汽', 36, BLUE)) + op(g, `<g transform="translate(560,330)">${flake(0, 0, 0.6 + 1.7 * g, t / 90)}</g>` + txt(560, 494, '雪花', 36, BLUE)) + op(R(0.55, 0.65), heatRun([[520, 290, 330, 170], [500, 360, 290, 430], [620, 290, 800, 170], [630, 360, 800, 420]], 1900, 1) + tag(330, 545, '放热', ORANGE, '#fff7ed', 42)) + thermo(940, 470, mix(1, 4, R(0.6, 0.95)), 270) + op(R(0.8, 0.9), tag(940, 552, '没那么冷', ORANGE, '#fff7ed', 32)); },
    snowend() { top = title('下雪不冷，化雪冷', INK);
      return outdoor(true) + [[430, '下雪', '放热 → 没那么冷', ORANGE, '#fff7ed', 0.5], [850, '化雪', '吸热 → 更冷', BLUE, '#f0f9ff', 0.68]].map(([x, a, z, c1, c2, d], i) => `<rect x="${x - 195}" y="112" width="390" height="484" rx="30" fill="#fffefb" stroke="${c1}" stroke-width="7"/>` + txt(x, 160, a, 44, c1) + (i ? man(x, 470, 0.4) + heatRun([[x - 160, 230, x - 70, 340], [x + 160, 230, x + 70, 340]], 1800, 0.8) : `<g transform="translate(${x},350)">${flake(0, 0, 1.6, t / 90)}</g>` + heatRun([[x - 50, 310, x - 150, 235], [x + 50, 310, x + 150, 235], [x - 50, 400, x - 150, 470], [x + 50, 400, x + 150, 470]], 1800, 0.75)) + op(R(d, d + 0.1), tag(x, 548, z, c1, c2, 31))).join(''); },

    sum1() { return SC.sum(1); }, sum2() { return SC.sum(2); }, sum3() { return SC.sum(3); }, sum4() { return SC.sum(4); },
    sum(n) { top = title('今天学会了', INK);
      return room() + card(350, ORANGE, '温度计', thermo(285, 385, 22 + 18 * Math.sin(t / 700), 160, { noNum: 1 }) + `<path d="M312 290H366" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>` + at(412, 290, eye(0, 0, '#16a34a'), 0.9), n === 1 && lp > 0.7 ? '眼睛平着看' : '热胀冷缩', n === 1, true) +
        card(640, RED, '熔化 吸热', puddle(640, 392, 88, '#7dd3fc') + iceBlock(630, 336, 86, 80, 8) + heatRun([[536, 220, 590, 290], [744, 220, 692, 290]], 1700, 0.75), '冰 → 水', n === 2, n >= 2) +
        card(930, BLUE, '凝固 放热', iceBlock(922, 336, 100, 94, 8) + heatRun([[880, 285, 826, 215], [980, 285, 1036, 215]], 1700, 0.75), '水 → 冰', n === 3, n >= 3) + op(n === 4 ? R(0.05, 0.3) : 0, tag(640, 546, '冰熔化、水结冰，都是 0℃', BLUE, '#f0f9ff', 40)); },
    safe() { top = title('冰柜里，热进不来', BLUE); return freezer() + [0,1,2,3,4].map(i => cone(300 + i * 170, 470, 1, 0.95)).join('') + tag(640, 550, '-18℃', BLUE, '#f0f9ff', 38) + heat(130, 250 + Math.sin(t / 200) * 8, 1.3) + heat(1150, 250 + Math.cos(t / 200) * 8, 1.3); }
  };
  if (turn.lab) return { props: turn.lab({ INK, room, freezer, thermo, glass, iceBlock, heat, heatRun, hand, eye, burner, beaker, choc, iceCup, tag, txt, arrow, at, op, cone, clock, steam, flake, snowCrystal, outdoor, puddle, man, sun, scaleView, molecules }) };
  props = SC[sc] ? SC[sc]() : '';
  return { top, props, lookT, bg, bgCls: 'paper-hide', tintCls: '', paperMode, jzFx, tyFx };
}
