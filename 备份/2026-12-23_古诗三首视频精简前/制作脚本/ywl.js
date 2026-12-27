<style id="yw-follow">
/* 《古诗三首》视频：讲到哪里亮哪里。只换底色，不缩放不闪 */
.yl .k,.yl .k0{animation:none}
.yl :is([data-c],.st-side li,.st-nt,.q4>div,.st-pic,.v-cards .cd,.v-vs>div,.v-sum li,.v-tq>h4){transition:background-color .35s,opacity .35s,box-shadow .35s}
.yl [data-c].yl-w{background-color:transparent}
.yl [data-c].yl-w u{opacity:0}
.yl [data-c].yl-on:not(.k){background-color:#fff0a8}
.yl [data-c].yl-on{box-shadow:0 .16em 0 #e0452b}
.yl :is(.st-side li,.st-nt).yl-w{opacity:.28}
.yl :is(.st-side li,.st-nt).yl-on{box-shadow:0 0 0 .3cqw #f0a73a}
.yl .st-pic.yl-d{opacity:.45}
.yl .st-pic.yl-on{box-shadow:0 0 0 .5cqw #f0a73a}
.yl :is(.v-cards .cd,.v-vs>div).yl-d,.yl .v-sum li.yl-d{opacity:.45}
.yl .v-tq>h4.yl-on{background:#fff0a8}
.v-tq.jx{grid-template-rows:auto minmax(0,1fr) auto;gap:.8cqw}
.v-tq.jx .v-study{min-height:0}
.v-tq.jx .v-study .st-r:has(.st-pics.n4) .st-pics{width:min(100%,64cqh);justify-self:center}
.q4{display:grid;grid-template-columns:.8fr 1fr 1.7fr 1fr;gap:.9cqw}
.q4>div{display:grid;align-content:center;justify-items:center;text-align:center;border-radius:1.2cqw;padding:.3cqw .5cqw;background:#f4f1ea;min-height:7.4cqw;min-width:0}
.q4 b{font-size:max(11px,2cqw);line-height:1.35;font-weight:700}
.q4 span{font-size:max(11px,2.25cqw);line-height:1.3;transition:opacity .35s}
.q4 .cur{box-shadow:inset 0 0 0 .3cqw #d9ccae}
.q4 .has.q-y{background:#fff0a8}.q4 .has.q-b{background:#d3e8ff}.q4 .has.q-g{background:#d5efc2}.q4 .has.q-r{background:#ffd9cf}
.yl .q4>.yl-w{background:#f4f1ea!important}.yl .q4>.yl-w span{opacity:0}
.yl .q4>.yl-on{box-shadow:inset 0 0 0 .4cqw #e0452b}
.v-wv{position:absolute;inset:1cqw 1.4cqw;display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:.7cqw}
.v-wv>p{margin:0;text-align:center;font-size:clamp(13px,2.7cqw,28px);line-height:1.35}.v-wv>p b{display:inline-block;background:#ffc83d;color:#1d1b19;border-radius:1.2cqw;padding:0 .6em;margin-right:.5em}
.v-wv .row{justify-content:center;margin:0}.v-wv .v-tq.jx>h4{display:none}.v-wv .v-tq.jx{grid-template-rows:minmax(0,1fr) auto}
.v-wv .v-study .st-r:has(.st-pics.n4) .st-pics{width:min(100%,54cqh)!important}
.vin:has(.v-wv,.jx){padding:0;position:static;animation:ywFade .28s ease-out both}.vin.still:has(.jx){animation:none}.v-wv>div:nth-child(2){min-height:0;position:relative}
.v-tq.jx{position:absolute;inset:.9cqw 1.4cqw;width:auto;height:auto}.v-wv .v-tq.jx{inset:0}
.v-tq.jx .v-study .st-p{align-self:center}.v-tq.jx .st-p h4{font-size:3.3cqw}.v-tq.jx .st-p .au{font-size:2.2cqw;margin:0 0 .3cqw}.v-tq.jx .v-study{height:auto}
.vstage:has([data-c],.jx) .vsub.lg2{font-size:2.25cqw;line-height:1.3}
@media (max-width:600px) and (orientation:portrait),(max-height:500px){.v-tq.jx>h4{font-size:3.4cqw!important;line-height:1.3}.v-tq.jx .v-study .st-r:has(.st-pics.n4) .st-pics{width:74%!important}.v-tq.jx .st-p :is(h4,.au){line-height:1.25}.v-tq.jx .st-p p{font-size:3.3cqw!important;line-height:1.4!important}.v-tq.jx .q4>div{min-height:0}.v-wv .q4{display:none}.v-wv .v-tq.jx{grid-template-rows:minmax(0,1fr)}.v-wv>p{font-size:12px}.v-wv .btn{font-size:12px;padding:.15em 1.2em}}
@media(prefers-reduced-motion:reduce){.yl *{transition:none!important}}
.v-wv .st-p p{font-size:3.4cqw!important;line-height:1.38!important}.v-wv .q4>div{min-height:6.4cqw}.v-wv .btn{font-size:clamp(13px,2.2cqw,24px);padding:.35em 1.4em;min-height:0}
</style>
<script id="yw-follow-js">
// 画面上哪一块在第几毫秒亮。写法：0:迟日＝第 1 句里的词，t: 题目，a: 作者，L0 整句，s 右边解释，n 下面解释，p 配图，q 四格，c 字卡，v 左右两格，l 小结，h 标题
window.YWL = (() => {
  let st = null;
  const find = (root, g) => {
    const d = g.match(/^([ab])\/(.+)$/); if (d) { const x = root.querySelectorAll('.v-duo>div')[d[1] === 'a' ? 0 : 1]; return x ? find(x, d[2]) : []; }
    const w = g.match(/^([\dta]):(.+)$/);
    if (w || /^L\d$/.test(g)) {
      const cs = [...root.querySelectorAll(`[data-c="${w ? w[1] : g[1]}"]`)]; if (!w) return cs.filter(e => !e.classList.contains('pun'));
      const i = cs.map(e => e.dataset.t).join('').indexOf(w[2]); return i < 0 ? [] : cs.slice(i, i + w[2].length);
    }
    const S = { s: '.st-side li', n: '.st-nt', p: '.st-pics .st-pic', q: '.q4>div', c: '.v-cards .cd', v: '.v-vs>div', l: '.v-sum li', h: '.v-tq>h4' }[g[0]];
    const e = S && root.querySelectorAll(S)[+g.slice(1)]; return e ? [e] : [];
  };
  const clear = () => { if (!st) return; st.root.classList.remove('yl'); st.root.querySelectorAll('.yl-w,.yl-on,.yl-d').forEach(e => e.classList.remove('yl-w', 'yl-on', 'yl-d')); st = null; };
  return {
    clear,
    begin(root, cue) {
      clear(); if (!root || !cue) return;
      const cs = cue.map(([t, gs]) => ({ t, el: new Set(gs.flatMap(g => find(root, g))) })), all = new Set(cs.flatMap(c => [...c.el]));
      root.classList.add('yl'); const dim = [...all].filter(e => e.matches('.st-pic,.cd,.v-vs>div,.v-sum li'));
      st = { root, cs, all, at: -1, dim }; all.forEach(e => { if (!dim.includes(e)) e.classList.add('yl-w'); });
    },
    pos(ms) {
      if (!st) return; let k = -1; st.cs.forEach((c, i) => { if (ms >= c.t) k = i; }); if (k === st.at) return; st.at = k;
      const on = st.cs[k]?.el || new Set(); st.cs.forEach((c, i) => { if (i <= k) c.el.forEach(e => e.classList.remove('yl-w')); });
      st.all.forEach(e => e.classList.toggle('yl-on', on.has(e))); const d = st.dim.some(e => on.has(e)); st.dim.forEach(e => e.classList.toggle('yl-d', d && !on.has(e)));
    }
  };
})();
</script>
