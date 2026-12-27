// 插图、数学图形和讲课动画
{
const R = Math.PI / 180;
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const pts = a => a.map(p => p.map(n => +n.toFixed(1)).join(',')).join(' ');
const ngon = (cx, cy, r, n, rot = -90) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((rot + i * 360 / n) * R), cy + r * Math.sin((rot + i * 360 / n) * R)]);
const starPts = (cx, cy, ro, ri) => Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? ri : ro, a = (-90 + i * 36) * R; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });

// ---------- 插图 ----------
const ART = {
  swallow: `<svg viewBox="0 0 200 140" aria-label="燕子"><path d="M168 0C158 38 150 80 152 140" fill="none" stroke="#3d8b3d" stroke-width="2"/>${[20, 38, 56, 74, 92, 110].map((y, i) => `<ellipse cx="${(i % 2 ? 160 : 146) + y * 0.02}" cy="${y}" rx="3" ry="10" fill="#5fae4f" transform="rotate(${i % 2 ? -30 : 30} ${(i % 2 ? 160 : 146)} ${y})"/>`).join('')}
    <g transform="translate(84 72) rotate(-14)"><path d="M-6 -4C12-40 44-62 76-68C54-46 32-20 12-2Z" fill="#1b2142"/><path d="M-40 0C-20-11 20-11 38-3C43 0 43 4 38 5C20 11-10 10-40 0Z" fill="#1b2142"/><path d="M-38 0L-80-18L-52 2L-82 17Z" fill="#1b2142"/><path d="M-4 4C10 30 30 48 60 56C42 34 26 16 12 4Z" fill="#2e3768"/><path d="M8 3C20 8 30 8 38 4C30 10 18 10 8 3Z" fill="#fff"/><circle cx="31" cy="-2" r="2.2" fill="#fff"/><path d="M41-1L50 1L41 3Z" fill="#f2a33a"/></g></svg>`,
  lotus: `<svg viewBox="0 0 200 140" aria-label="荷花"><ellipse cx="60" cy="112" rx="58" ry="20" fill="#3f9a4a"/><ellipse cx="150" cy="118" rx="48" ry="16" fill="#58b25c"/><path d="M60 112L60 96M60 112L30 104M60 112L92 104" stroke="#2c7a37" stroke-width="2"/><path d="M104 118V78" stroke="#3d8b3d" stroke-width="3"/>
    ${[-56, -28, 0, 28, 56].map(a => `<ellipse cx="104" cy="44" rx="11" ry="27" fill="#f8c6d2" stroke="#e5809d" stroke-width="1.5" transform="rotate(${a} 104 76)"/>`).join('')}<ellipse cx="104" cy="62" rx="12" ry="6" fill="#f6d34a"/><ellipse cx="160" cy="70" rx="7" ry="13" fill="#f3a9bd" stroke="#e5809d"/><path d="M160 83V112" stroke="#3d8b3d" stroke-width="2"/></svg>`,
  poem: `<svg viewBox="0 0 200 140" aria-label="春江"><rect y="96" width="200" height="44" fill="#7cc4e8"/><path d="M0 108H200M0 122H200" stroke="#b5e0f4" stroke-width="2" stroke-dasharray="14 10"/><path d="M0 30C40 34 70 22 110 36" fill="none" stroke="#7a4b2a" stroke-width="4"/>
    ${[[30, 30], [62, 26], [92, 32]].map(([x, y]) => [0, 72, 144, 216, 288].map(a => `<ellipse cx="${x}" cy="${y - 7}" rx="5" ry="7" fill="#f7a6bd" transform="rotate(${a} ${x} ${y})"/>`).join('') + `<circle cx="${x}" cy="${y}" r="3" fill="#f6d34a"/>`).join('')}
    <g transform="translate(132 92)"><ellipse cx="0" cy="0" rx="22" ry="11" fill="#fff" stroke="#c9c2b4"/><circle cx="18" cy="-12" r="8" fill="#3f8f4a"/><path d="M25-13L35-11L25-8Z" fill="#f2a33a"/><circle cx="20" cy="-14" r="1.5" fill="#111"/></g><path d="M150 40V96M156 44V96" stroke="#4e9d4e" stroke-width="3"/></svg>`,
  bug: `<svg viewBox="0 0 200 140" aria-label="瓢虫"><path d="M20 120C60 96 130 96 180 120" fill="none" stroke="#3d8b3d" stroke-width="3"/><ellipse cx="60" cy="112" rx="28" ry="9" fill="#5fae4f" transform="rotate(-12 60 112)"/><g transform="translate(104 66)"><circle cy="-36" r="14" fill="#1d1b19"/><ellipse rx="40" ry="44" fill="#e0452b"/><path d="M0-44V44" stroke="#1d1b19" stroke-width="3"/>${[[-18, -18], [20, -14], [-24, 12], [22, 16], [-8, 30], [10, 0]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#1d1b19"/>`).join('')}<path d="M-6-48L-14-62M6-48L14-62" stroke="#1d1b19" stroke-width="2"/></g></svg>`,
  plant: `<svg viewBox="0 0 200 140" aria-label="植物"><path d="M74 96H126L118 134H82Z" fill="#c8693a"/><rect x="70" y="90" width="60" height="10" rx="3" fill="#a9552d"/><path d="M100 92V40" stroke="#3d8b3d" stroke-width="3"/>${[[100, 40, 0], [100, 58, -50], [100, 58, 50], [100, 76, -70], [100, 76, 70]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y - 16}" rx="10" ry="18" fill="#58b25c" transform="rotate(${a} ${x} ${y})"/>`).join('')}</svg>`,
  book: `<svg viewBox="0 0 200 140" aria-label="书本"><path d="M100 36C80 24 46 22 24 28V118C46 112 80 114 100 126Z" fill="#fff" stroke="#1d1b19" stroke-width="2"/><path d="M100 36C120 24 154 22 176 28V118C154 112 120 114 100 126Z" fill="#fff" stroke="#1d1b19" stroke-width="2"/>${[50, 64, 78, 92].map(y => `<path d="M38 ${y}C56 ${y - 4} 74 ${y - 2} 88 ${y + 4}M112 ${y + 4}C126 ${y - 2} 144 ${y - 4} 162 ${y}" stroke="#e0452b" stroke-width="2" fill="none"/>`).join('')}</svg>`,
  fly: `<svg viewBox="0 0 200 140" aria-label="蝴蝶"><path d="M100 64C80 20 34 14 28 44C24 66 56 74 100 74ZM100 64C120 20 166 14 172 44C176 66 144 74 100 74Z" fill="#ffc83d" stroke="#1d1b19" stroke-width="2"/><path d="M100 78C74 78 46 96 54 116C62 134 90 116 100 96ZM100 78C126 78 154 96 146 116C138 134 110 116 100 96Z" fill="#ff9e3d" stroke="#1d1b19" stroke-width="2"/><rect x="96" y="56" width="8" height="58" rx="4" fill="#1d1b19"/><path d="M98 58C94 44 86 38 80 34M102 58C106 44 114 38 120 34" stroke="#1d1b19" stroke-width="2" fill="none"/><path d="M100 10V132" stroke="#fff" stroke-width="2" stroke-dasharray="6 6"/></svg>`,
  car: `<svg viewBox="0 0 200 140" aria-label="缆车"><path d="M0 30L200 18" stroke="#1d1b19" stroke-width="2"/><path d="M96 24V52" stroke="#1d1b19" stroke-width="3"/><rect x="66" y="52" width="62" height="52" rx="8" fill="#ffc83d" stroke="#1d1b19" stroke-width="2"/><rect x="74" y="60" width="20" height="18" fill="#bfe3f5"/><rect x="100" y="60" width="20" height="18" fill="#bfe3f5"/><path d="M20 120H180" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/><path d="M168 112L184 120L168 128" fill="none" stroke="#fff" stroke-width="3"/></svg>`,
  mill: `<svg viewBox="0 0 200 140" aria-label="风车"><path d="M100 70L92 140H108Z" fill="#fff"/><g class="spin">${[0, 90, 180, 270].map((a, i) => `<path d="M100 70L100 18C114 22 118 40 100 70Z" fill="${['#ffc83d', '#e0452b', '#fff', '#7cc4e8'][i]}" transform="rotate(${a} 100 70)"/>`).join('')}</g><circle cx="100" cy="70" r="5" fill="#1d1b19"/></svg>`,
  paper: `<svg viewBox="0 0 200 140" aria-label="剪纸">${(() => { const h = 'M0 6A14 14 0 0 1 0 34L0 36L12 36L34 44L36 52L14 48L16 78L18 108L8 108L4 82L0 82Z'; return [62, 138].map(x => `<g transform="translate(${x} 14)"><path d="${h}" fill="#fff"/><path d="${h}" fill="#fff" transform="scale(-1 1)"/></g>`).join(''); })()}</svg>`,
  star: `<svg viewBox="0 0 200 140" aria-label="五角星"><polygon points="${pts(starPts(100, 72, 56, 22))}" fill="#ffc83d" stroke="#1d1b19" stroke-width="2"/><path d="M100 6V136" stroke="#fff" stroke-width="2" stroke-dasharray="6 6"/></svg>`,
  owl: `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M14 16L18 4L24 12M46 16L42 4L36 12" fill="#8a5a33"/><ellipse cx="30" cy="34" rx="22" ry="24" fill="#a86b3c"/><ellipse cx="30" cy="40" rx="13" ry="14" fill="#f1d9b5"/><circle cx="21" cy="24" r="8" fill="#fff"/><circle cx="39" cy="24" r="8" fill="#fff"/><circle cx="22" cy="25" r="3.5" fill="#1d1b19"/><circle cx="38" cy="25" r="3.5" fill="#1d1b19"/><path d="M27 31L33 31L30 37Z" fill="#f2a33a"/></svg>`
};

// ---------- 数学图形（题目选项用） ----------
const heart = 'M50 85C20 62 10 45 18 30C26 15 45 18 50 32C55 18 74 15 82 30C90 45 80 62 50 85Z';
const heartR = 'M50 32C55 18 74 15 82 30C90 45 80 62 50 85Z';
const treeR = 'M50 10L72 36H62L80 58H66L86 80H56V92H50Z';
const tree = 'M50 10L72 36H62L80 58H66L86 80H56V92H44V80H14L34 58H20L38 36H28Z';
const houseG = '<rect x="25" y="46" width="50" height="40" class="f"/><path d="M18 48L50 18L82 48Z" class="f2"/><rect x="62" y="22" width="8" height="18" class="k1"/><rect x="31" y="62" width="12" height="24" class="k1"/>';
const fishG = '<path d="M34 50L12 34V66Z" class="f2"/><ellipse cx="56" cy="50" rx="28" ry="17" class="f"/><circle cx="70" cy="45" r="3.5" class="k1"/><path d="M50 36Q56 26 64 34" class="f2"/>';
const orient = (o, g) => `<g transform="${{ 0: '', r90: 'rotate(90 50 50)', r180: 'rotate(180 50 50)', m: 'translate(100 0) scale(-1 1)' }[o]}">${g}</g>`;
function clock(h) {
  const ticks = Array.from({ length: 12 }, (_, i) => { const a = (i * 30 - 90) * R; return `<line x1="${50 + 34 * Math.cos(a)}" y1="${50 + 34 * Math.sin(a)}" x2="${50 + 39 * Math.cos(a)}" y2="${50 + 39 * Math.sin(a)}" class="ln"/>`; }).join('');
  const a = (h * 30 - 90) * R;
  return `<circle cx="50" cy="50" r="42" class="bgc"/>${ticks}<text x="50" y="25" class="num">12</text><text x="77" y="54" class="num">3</text><text x="50" y="83" class="num">6</text><text x="23" y="54" class="num">9</text><line x1="50" y1="50" x2="50" y2="20" class="ln thin"/><line x1="50" y1="50" x2="${(50 + 22 * Math.cos(a)).toFixed(1)}" y2="${(50 + 22 * Math.sin(a)).toFixed(1)}" class="ln hand"/><circle cx="50" cy="50" r="3" class="k1"/>`;
}
function shape(name) {
  const [n, v] = name.split(':');
  const g = {
    rect: '<rect x="12" y="28" width="76" height="44" class="f"/>',
    square: '<rect x="22" y="22" width="56" height="56" class="f"/>',
    'tri-iso': '<polygon points="50,14 84,84 16,84" class="f"/>',
    'tri-sc': '<polygon points="10,84 90,84 30,22" class="f"/>',
    circle: '<circle cx="50" cy="50" r="36" class="f"/>',
    para: '<polygon points="8,76 64,76 92,24 36,24" class="f"/>',
    penta: `<polygon points="${pts(ngon(50, 54, 38, 5))}" class="f"/>`,
    star: `<polygon points="${pts(starPts(50, 54, 42, 17))}" class="f"/>`,
    turn: '<path d="M30 90V46Q30 34 42 34H66V20L90 41L66 62V48H45V90Z" class="f"/>',
    paddle: '<circle cx="50" cy="38" r="30" class="f"/><rect x="44" y="64" width="12" height="30" rx="3" class="f2"/>',
    plane: '<path d="M50 6C56 6 57 16 57 26V40L92 58V66L57 56V78L68 86V92L50 88L32 92V86L43 78V56L8 66V58L43 40V26C43 16 44 6 50 6Z" class="f"/>',
    house: orient(v || 0, houseG),
    fish: orient(v || 0, fishG),
    clock: clock(+v),
    arrow: `<polygon points="50,12 74,40 59,40 59,88 41,88 41,40 26,40" class="f" transform="rotate(${+v || 0} 50 50)"/>`,
    heart: `<path d="${heart}" class="f"/>`,
    'heart-half': `<path d="${heartR}" class="f" transform="translate(-20 0)"/><line x1="30" y1="8" x2="30" y2="94" class="fold"/>`,
    'heart-split': `<path d="${heartR}" class="f" transform="translate(8 0)"/><path d="${heartR}" class="f" transform="translate(92 0) scale(-1 1)"/>`,
    tree: `<path d="${tree}" class="f"/>`,
    'tree-half': `<path d="${treeR}" class="f" transform="translate(-20 0)"/><line x1="30" y1="4" x2="30" y2="96" class="fold"/>`,
    'tree-split': `<path d="${treeR}" class="f" transform="translate(8 0)"/><path d="${treeR}" class="f" transform="translate(92 0) scale(-1 1)"/>`,
    '?': '<text x="50" y="66" class="q">?</text>'
  }[n];
  return `<svg viewBox="0 0 100 100" class="shp" aria-label="${n}">${g || ''}</svg>`;
}

// ---------- 讲课动画 ----------
function tween(ms, f, done) {
  if (reduce()) { f(1); done && done(); return () => {}; }
  let t0 = 0, stop = false;
  const step = t => { if (stop) return; t0 ||= t; const k = Math.min(1, (t - t0) / ms); f(k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2); k < 1 ? requestAnimationFrame(step) : done && done(); };
  requestAnimationFrame(step);
  return () => { stop = true; };
}
function clip(poly, a, b, sign) {
  const side = p => sign * ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]));
  const out = [];
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length], sp = side(p), sq = side(q);
    if (sp >= 0) out.push(p);
    if ((sp >= 0) !== (sq >= 0)) { const t = sp / (sp - sq); out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]); }
  });
  return out;
}
const ext = (a, b, k = 1.6) => { const c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; return [[c[0] + (a[0] - c[0]) * k, c[1] + (a[1] - c[1]) * k], [c[0] + (b[0] - c[0]) * k, c[1] + (b[1] - c[1]) * k]]; };

function Fold(el) {
  const rect = [[70, 60], [230, 60], [230, 160], [70, 160]], sq = [[90, 50], [210, 50], [210, 170], [90, 170]];
  const flyL = '<path d="M150 98C126 46 70 36 62 72C57 96 96 110 150 110Z" class="wa"/><path d="M150 114C116 114 80 132 88 160C96 184 130 162 150 132Z" class="wb"/><circle cx="104" cy="76" r="9" class="spot"/><path d="M148 82C144 66 136 58 128 52" class="ant"/>';
  const D = {
    butterfly: { name: '蝴蝶', axis: [[150, 14], [150, 206]], ok: true },
    'rect-v': { name: '长方形 竖着折', poly: rect, axis: [[150, 40], [150, 180]], ok: true },
    'rect-h': { name: '长方形 横着折', poly: rect, axis: [[50, 110], [250, 110]], ok: true },
    'rect-d': { name: '长方形 沿对角线折', poly: rect, axis: [[70, 160], [230, 60]], ok: false },
    'square-d': { name: '正方形 沿对角线折', poly: sq, axis: [[90, 170], [210, 50]], ok: true },
    circle: { name: '圆', poly: ngon(150, 110, 72, 60), axis: [[150 - 90 * Math.cos(30 * R), 110 - 90 * Math.sin(30 * R)], [150 + 90 * Math.cos(30 * R), 110 + 90 * Math.sin(30 * R)]], ok: true },
    para: { name: '平行四边形', poly: [[50, 160], [200, 160], [250, 60], [100, 60]], axis: [[150, 40], [150, 180]], ok: false }
  };
  el.innerHTML = `<svg viewBox="0 0 300 220" class="anim"><g class="st"></g><g class="mv"></g><line class="axis"/><text x="150" y="212" class="msg"></text></svg><div class="chips">${Object.entries(D).map(([k, d]) => `<button type="button" data-fold="${k}">${d.name}</button>`).join('')}</div>`;
  const $ = s => el.querySelector(s), st = $('.st'), mv = $('.mv'), ax = $('.axis'), msg = $('.msg');
  let cancel = () => {};
  function run(k) {
    const d = D[k]; if (!d) return;
    cancel(); msg.textContent = ''; msg.className.baseVal = 'msg';
    el.querySelectorAll('[data-fold]').forEach(b => b.classList.toggle('on', b.dataset.fold === k));
    const [a, b] = d.axis, [e1, e2] = ext(a, b, d.poly ? 1.25 : 1);
    Object.entries({ x1: e1[0], y1: e1[1], x2: e2[0], y2: e2[1] }).forEach(([n, v]) => ax.setAttribute(n, v));
    if (d.poly) {
      st.innerHTML = `<polygon points="${pts(clip(d.poly, a, b, 1))}" class="half1"/>`;
      mv.innerHTML = `<polygon points="${pts(clip(d.poly, a, b, -1))}" class="half2"/>`;
    } else {
      st.innerHTML = flyL + '<rect x="145" y="70" width="10" height="80" rx="5" class="body"/>';
      mv.innerHTML = `<g transform="translate(300 0) scale(-1 1)">${flyL}</g>`;
    }
    const th = Math.atan2(b[1] - a[1], b[0] - a[0]) / R;
    const set = s => mv.setAttribute('transform', `translate(${a[0]} ${a[1]}) rotate(${th}) scale(1 ${s}) rotate(${-th}) translate(${-a[0]} ${-a[1]})`);
    set(1);
    setTimeout(() => {
      cancel = tween(1400, k2 => set(1 - 2 * k2), () => {
        msg.textContent = d.ok ? '完全重合！这条线是对称轴' : '对不上！这条线不是对称轴';
        msg.className.baseVal = 'msg ' + (d.ok ? 'ok' : 'bad');
      });
    }, 500);
  }
  el.addEventListener('click', e => { const b = e.target.closest('[data-fold]'); if (b) run(b.dataset.fold); });
  run('butterfly');
  return { run };
}

function Slide(el) {
  const M = {
    h: { name: '缆车：左右', from: [40, 0], to: [200, 0], scene: '<path d="M0 40L320 40" class="ln"/>', obj: '<path d="M40 40V62" class="ln"/><rect x="14" y="62" width="52" height="44" rx="7" class="o"/><rect x="21" y="70" width="16" height="14" class="win"/><rect x="43" y="70" width="16" height="14" class="win"/>' },
    v: { name: '电梯：上下', from: [0, 0], to: [0, -110], scene: '<rect x="118" y="20" width="84" height="180" class="shaft"/>', obj: '<rect x="126" y="140" width="68" height="56" rx="3" class="o"/><path d="M160 144V192" class="ln"/>' },
    d: { name: '滑梯：斜着', from: [0, 0], to: [150, 110], scene: '<path d="M70 62L250 186" class="slope"/><path d="M70 62V200M54 62V200" class="ln"/>', obj: '<circle cx="64" cy="22" r="11" class="o"/><path d="M64 33V52M52 42H76M64 52L56 64M64 52L72 64" class="ln thick"/>' }
  };
  el.innerHTML = `<svg viewBox="0 0 320 210" class="anim"><g class="sc"></g><g class="gh"></g><path class="arr" marker-end="url(#ah)"/><g class="ob"></g><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" class="ahd"/></marker></defs><text x="160" y="206" class="msg"></text></svg><div class="chips">${Object.entries(M).map(([k, d]) => `<button type="button" data-slide="${k}">${d.name}</button>`).join('')}</div>`;
  const $ = s => el.querySelector(s);
  let cancel = () => {};
  function run(k) {
    const d = M[k]; if (!d) return; cancel();
    el.querySelectorAll('[data-slide]').forEach(b => b.classList.toggle('on', b.dataset.slide === k));
    $('.sc').innerHTML = d.scene; $('.gh').innerHTML = `<g transform="translate(${d.from})" opacity=".28">${d.obj}</g>`; $('.ob').innerHTML = d.obj; $('.msg').textContent = '';
    const c = { h: [40, 84], v: [160, 168], d: [64, 40] }[k];
    $('.arr').setAttribute('d', `M${c[0] + d.from[0]} ${c[1] + d.from[1]}L${c[0] + d.to[0]} ${c[1] + d.to[1]}`);
    const g = $('.ob');
    g.setAttribute('transform', `translate(${d.from})`);
    setTimeout(() => { cancel = tween(1800, t => g.setAttribute('transform', `translate(${d.from[0] + (d.to[0] - d.from[0]) * t} ${d.from[1] + (d.to[1] - d.from[1]) * t})`), () => { $('.msg').textContent = '方向不变、样子不变，这是平移'; }); }, 400);
  }
  el.addEventListener('click', e => { const b = e.target.closest('[data-slide]'); if (b) run(b.dataset.slide); });
  run('h');
  return { run };
}

function Spin(el) {
  const blades = [0, 90, 180, 270].map((a, i) => `<path d="M90 100L90 46C104 50 108 70 90 100Z" fill="${['#ffc83d', '#e0452b', '#ffffff', '#7cc4e8'][i]}" stroke="#1d1b19" transform="rotate(${a} 90 100)"/>`).join('');
  const nums = [[12, 0], [3, 90], [6, 180], [9, 270]].map(([n, a]) => `<text x="${230 + 44 * Math.sin(a * R)}" y="${106 - 44 * Math.cos(a * R)}" class="num">${n}</text>`).join('');
  el.innerHTML = `<svg viewBox="0 0 320 210" class="anim"><path d="M90 100L82 200H98Z" class="pole"/><circle cx="90" cy="100" r="54" class="trail"/><g class="bl">${blades}<circle cx="90" cy="46" r="5" class="tip"/></g><circle cx="90" cy="100" r="5" class="k1"/>
    <circle cx="230" cy="100" r="58" class="bgc"/>${nums}<line x1="230" y1="100" x2="230" y2="62" class="ln hand cl"/><circle cx="230" cy="100" r="4" class="k1"/><path class="dir" fill="none" marker-end="url(#ah2)"/><defs><marker id="ah2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" class="ahd"/></marker></defs><text x="160" y="206" class="msg"></text></svg>
    <div class="chips"><button type="button" data-spin="wind">风车旋转</button><button type="button" data-spin="cw">顺时针</button><button type="button" data-spin="ccw">逆时针</button></div>`;
  const $ = s => el.querySelector(s);
  let cancel = () => {};
  function run(k) {
    cancel();
    el.querySelectorAll('[data-spin]').forEach(b => b.classList.toggle('on', b.dataset.spin === k));
    const msg = $('.msg'), dir = $('.dir');
    if (k === 'wind') {
      dir.setAttribute('d', ''); msg.textContent = '绕着中心转，叶尖的红点转出一个圆';
      cancel = tween(4000, t => $('.bl').setAttribute('transform', `rotate(${t * 720} 90 100)`));
    } else {
      const s = k === 'cw' ? 1 : -1;
      dir.setAttribute('d', s > 0 ? 'M262 46A70 70 0 0 1 296 92' : 'M198 46A70 70 0 0 0 164 92');
      msg.textContent = s > 0 ? '顺时针：和时针转的方向相同' : '逆时针：和时针转的方向相反';
      cancel = tween(3000, t => $('.cl').setAttribute('transform', `rotate(${s * t * 360} 230 100)`));
    }
  }
  el.addEventListener('click', e => { const b = e.target.closest('[data-spin]'); if (b) run(b.dataset.spin); });
  run('wind');
  return { run };
}

function Paper(el) {
  const h = 'M0 6A14 14 0 0 1 0 34L0 36L12 36L34 44L36 52L14 48L16 78L18 108L8 108L4 82L0 82Z';
  const per = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="${h}" class="cut"/><path d="${h}" class="cut" transform="scale(-1 1)"/></g>`;
  const S = {
    s0: { t: '剪纸作品', g: per(122, 50) + per(198, 50) },
    s1: { t: '第 1 步：把纸对折', g: '<rect x="100" y="40" width="120" height="140" class="sheet" opacity=".3"/><rect x="160" y="40" width="60" height="140" class="sheet"/><line x1="160" y1="30" x2="160" y2="192" class="fold"/><text x="160" y="24" class="lab">折痕</text>' },
    s2: { t: '第 2 步：从折痕处画半个纸人', g: `<rect x="160" y="40" width="60" height="140" class="sheet"/><line x1="160" y1="30" x2="160" y2="192" class="fold"/><g transform="translate(160 50)"><path d="${h}" class="draw"/></g><text x="160" y="24" class="lab">头和身体贴着折痕</text>` },
    s3: { t: '第 3 步：剪下来，展开', g: `${per(160, 50)}<line x1="160" y1="40" x2="160" y2="170" class="fold"/><text x="160" y="24" class="lab">折痕就是对称轴</text>` },
    wrong: { t: '不从折痕处画起会怎样？', g: `<g transform="translate(176 50)"><path d="${h}" class="cut"/></g><g transform="translate(144 50) scale(-1 1)"><path d="${h}" class="cut"/></g><line x1="160" y1="40" x2="160" y2="170" class="fold"/><text x="160" y="24" class="lab bad">展开是两个半边，不完整</text>` },
    s4: { t: '对折 2 次：2 个手拉手的纸人', g: per(122, 50) + per(198, 50) + '<line x1="160" y1="40" x2="160" y2="170" class="fold"/><text x="160" y="24" class="lab">手画到另一边，展开后连在一起</text>' }
  };
  el.innerHTML = `<svg viewBox="0 0 320 210" class="anim"><g class="pg"></g><text x="160" y="204" class="msg"></text></svg><div class="chips">${Object.entries(S).map(([k, d]) => `<button type="button" data-paper="${k}">${d.t.split('：')[0]}</button>`).join('')}</div>`;
  function run(k) {
    const d = S[k]; if (!d) return;
    el.querySelectorAll('[data-paper]').forEach(b => b.classList.toggle('on', b.dataset.paper === k));
    const g = el.querySelector('.pg'); g.innerHTML = d.g; el.querySelector('.msg').textContent = d.t;
    if (!reduce()) g.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
  }
  el.addEventListener('click', e => { const b = e.target.closest('[data-paper]'); if (b) run(b.dataset.paper); });
  run('s0');
  return { run };
}

// ---------- 汤圆老师 ----------
const ty = (id = 'a', face = 'smile') => `<svg viewBox="0 0 200 200" class="ty f-${face}" aria-label="汤圆老师"><defs><radialGradient id="tyg-${id}" cx="38%" cy="30%" r="78%"><stop offset="0" stop-color="#ffffff"/><stop offset=".62" stop-color="#f9f3eb"/><stop offset="1" stop-color="#e2d4c2"/></radialGradient></defs>
<ellipse cx="100" cy="187" rx="64" ry="9" fill="#000" opacity=".13"/>
<g class="tyb"><path d="M100 46C153 46 184 84 184 126C184 163 149 183 100 183C51 183 16 163 16 126C16 84 47 46 100 46Z" fill="url(#tyg-${id})" stroke="#d6c7b3" stroke-width="2.5"/>
<ellipse cx="64" cy="78" rx="18" ry="9" fill="#fff" transform="rotate(-28 64 78)"/>
<path d="M56 52L102 33L148 52L102 69Z" fill="#2d2f45"/><path d="M79 60V73Q102 82 125 73V60L102 69Z" fill="#41456a"/><path d="M148 52V76" stroke="#ffc83d" stroke-width="3"/><circle cx="148" cy="78" r="4.5" fill="#ffc83d"/>
<ellipse cx="56" cy="138" rx="15" ry="8.5" fill="#ffa9b3" opacity=".85"/><ellipse cx="144" cy="138" rx="15" ry="8.5" fill="#ffa9b3" opacity=".85"/>
<g class="e-n"><circle cx="75" cy="116" r="8.5" fill="#2b2622"/><circle cx="125" cy="116" r="8.5" fill="#2b2622"/><circle cx="78" cy="112.5" r="2.8" fill="#fff"/><circle cx="128" cy="112.5" r="2.8" fill="#fff"/></g>
<g class="e-h" fill="none" stroke="#2b2622" stroke-width="5" stroke-linecap="round"><path d="M64 118Q75 105 86 118"/><path d="M114 118Q125 105 136 118"/></g>
<g class="e-w"><circle cx="75" cy="114" r="12" fill="#fff" stroke="#2b2622" stroke-width="3"/><circle cx="125" cy="114" r="12" fill="#fff" stroke="#2b2622" stroke-width="3"/><circle cx="75" cy="115" r="5.5" fill="#2b2622"/><circle cx="125" cy="115" r="5.5" fill="#2b2622"/></g>
<g class="e-k"><circle cx="75" cy="116" r="8.5" fill="#2b2622"/><circle cx="78" cy="112.5" r="2.8" fill="#fff"/><path d="M114 118Q125 107 136 118" fill="none" stroke="#2b2622" stroke-width="5" stroke-linecap="round"/></g>
<g class="e-t"><circle cx="78" cy="111" r="8.5" fill="#2b2622"/><circle cx="128" cy="111" r="8.5" fill="#2b2622"/><circle cx="80" cy="108" r="2.8" fill="#fff"/><circle cx="130" cy="108" r="2.8" fill="#fff"/><path d="M66 98L84 94M116 94L134 98" stroke="#2b2622" stroke-width="3.5" stroke-linecap="round"/></g>
<path class="mc" d="M88 143Q100 154 112 143" fill="none" stroke="#2b2622" stroke-width="4.5" stroke-linecap="round"/>
<path class="mo" d="M85 140Q100 167 115 140Z" fill="#c8453f" stroke="#2b2622" stroke-width="3.5" stroke-linejoin="round"/>
<ellipse cx="180" cy="132" rx="11" ry="9" fill="#f6efe6" stroke="#d6c7b3" stroke-width="2"/><path d="M185 125L198 98" stroke="#9c6a3c" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="20" cy="140" rx="10" ry="8" fill="#f6efe6" stroke="#d6c7b3" stroke-width="2"/></g></svg>`;

window.FIGS = { ART, shape, ty, ANIM: { fold: Fold, slide: Slide, spin: Spin, paper: Paper } };
}
