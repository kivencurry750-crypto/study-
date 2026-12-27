# 用法: patch100.py 源 目标 [preview]
import sys,os
src,dst=sys.argv[1:3]; pv=len(sys.argv)>3
s=open(src,encoding='utf-8',newline='').read()
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(c,a[:90]); s=s.replace(a,b)
FN=r'''// 语文、数学的成绩页：100 分制。只是换了显示，记录里还是存对几题、共几题，旧记录照样能算
const CN100 = u => /^(yw|sx)$/.test(u?.subj || '');
const pc100 = (a, n) => a >= n ? 100 : Math.min(99, Math.round(a / n * 100));
function score100(box, { sc, sub, say, again, left = 0, unit = '题', extra = '', btns }) {
  const all = again ? !left : sc === 100;
  const big = again ? (all ? '全学会啦！' : '再练一练') : `${sc}<small>分</small>`;
  const s1 = again ? (all ? unit === '题' ? '错题都做对了' : '写错的都写对了' : `还有 ${left} ${unit}要再想一想`) : sub;
  const s2 = say || (again ? (all ? '刚才不会的，现在都会了，真棒！' : '别着急，再做一遍就记住了。') : all ? '全都一次答对，太棒了！' : sc >= 60 ? '真不错！把错题再做一遍，就都学会了。' : '没关系！把错题再做一遍，就都学会了。');
  box.innerHTML = `<div class="sc-pg">${all ? `<div class="sc-cf" aria-hidden="true">${Array.from({ length: 36 }, (_, k) => `<i style="left:${(k * 37 + 5) % 100}%;background:${['#f59e0b', '#ef4444', '#16a34a', '#0ea5e9', '#a855f7', '#ec4899'][k % 6]};animation-delay:${(k * 7 % 12) / 10}s;--r:${k % 2 ? 540 : -420}deg"></i>`).join('')}</div>` : ''}<div class="lb-ty">${heroHTML('sc' + Date.now())}</div><div class="sc-n${all ? ' ok' : ''}${again ? ' tx' : ''}">${big}</div><p class="sc-s">${s1}</p><p class="big">${s2}</p>${extra}<div class="row" style="justify-content:center">${btns}</div></div>`;
  if (all) sfx('win');
}
'''
CSS='''<style id="sc100">.sc-pg{position:relative;text-align:center;padding:10px 0 24px;overflow:hidden}.sc-pg .lb-ty{position:relative;width:110px;height:118px;margin:0 auto}.sc-pg .lb-ty .hero2{position:relative;width:110px}.sc-n{font-size:150px;font-weight:800;line-height:1.1;color:#c2410c;animation:scp .5s cubic-bezier(.3,1.6,.6,1)}.sc-n.ok{color:#15803d}.sc-n.tx{font-size:76px;margin:14px 0}.sc-n small{font-size:.36em;margin-left:8px;font-weight:700}.sc-s{font-size:21px;margin:4px 0 12px;opacity:.75}.sc-pg .big{margin:0 0 22px;text-wrap:balance}.sc-cf{position:absolute;inset:0;pointer-events:none}.sc-cf i{position:absolute;top:-20px;width:12px;height:18px;border-radius:3px;opacity:0;animation:scf 2.8s ease-in 2}@keyframes scf{0%{opacity:1;transform:none}85%{opacity:1}100%{opacity:0;transform:translateY(480px) rotate(var(--r))}}@keyframes scp{from{transform:scale(.3);opacity:0}}@media(max-width:600px){.sc-n{font-size:116px}.sc-n.tx{font-size:54px}}@media(prefers-reduced-motion:reduce){.sc-cf{display:none}.sc-n{animation:none}}</style>
'''
rep('function runQuiz(box, qs, o = {}) {', FN+'function runQuiz(box, qs, o = {}) {')
rep('  const finish = r => {\n    const p = r.right / r.total;\n','''  const finish = r => {
    const p = r.right / r.total;
    if (cn) score100(box, { sc: pc100(r.right, r.total), again: o.again, left: r.wrong.length, sub: r.wrong.length ? `答对 ${r.right} 题，错 ${r.wrong.length} 题` : `${r.total} 题全对`, btns: `${r.wrong.length ? '<button type="button" class="btn pri" id="ag">再做错题</button>' : ''}${r.wrong.some(q => hasSame(q.qid)) ? '<button type="button" class="btn" id="sm">练同类题</button>' : ''}<button type="button" class="btn${r.wrong.length ? '' : ' pri'}" id="fn">${o.onFin || cur?.adv ? '完成' : '下一步'}</button>` });
    else
''')
rep("{ title: '错题再做一遍', onFin:","{ title: '错题再做一遍', again: true, onFin:")
# 课后题开头的上次成绩
rep("${r?.tot ? `<p>上次成绩：<b>${r.sc}/${r.tot}</b></p>` : ''}<button type=\"button\" class=\"btn pri\" id=\"go\">开始做题","${r?.tot ? `<p>上次成绩：<b>${CN100(cur.u) ? pc100(r.sc, r.tot) + ' 分' : r.sc + '/' + r.tot}</b></p>` : ''}<button type=\"button\" class=\"btn pri\" id=\"go\">开始做题")
rep("return r?.tot ? `上次对了 ${r.sc}/${r.tot}` : s.qs","return r?.tot ? CN100(u) ? `上次 ${pc100(r.sc, r.tot)} 分` : `上次对了 ${r.sc}/${r.tot}` : s.qs")
rep("s.map(r => `${r.sc}/${r.tot}`).join('，') : ''; }","s.map(r => CN100(u) ? `${pc100(r.sc, r.tot)} 分` : `${r.sc}/${r.tot}`).join('，') : ''; }")
# 听写
a=s.index("        box.innerHTML = `<div class=\"score\"><div class=\"n\">${L.length - bad.length}/${L.length}</div>"); b=s.index('\n',a)
s=s[:a]+'''        score100(box, { sc: pc100(L.length - bad.length, L.length), again, left: bad.length, unit: '个词', sub: bad.length ? `写对 ${L.length - bad.length} 个，写错 ${bad.length} 个` : `${L.length} 个全对`, say: bad.length ? '写错的再写一遍，就都学会了。' : again ? '' : '全都写对了，太棒了！', extra: bad.length ? `<p>已放进错题本：${bad.map(i => esc(W[i][0])).join('、')}</p>` : '', btns: `${bad.length ? '<button type="button" class="btn pri" id="ag">只再听写错的</button>' : ''}<button type="button" class="btn" id="al">全部再听写</button><button type="button" class="btn ${bad.length ? '' : 'pri'}" id="nx2">完成</button>` });'''+s[b:]
# 单元小测
a=s.index("    box.innerHTML = `<div class=\"score\"><div class=\"n\">${sc} 分</div>"); b=s.index('\n',a); old=s[a:b]
s=s[:a]+'''    if (CN100(u)) { const miss = r.wrong.length + wrongA; score100(box, { sc, sub: miss ? `答对 ${nW + r.total - miss} 题，错 ${miss} 题` : `${nW + r.total} 题全对`, say: miss && !r.wrong.length ? '写错的词已放进错题本，复习后再测一次。' : '', extra: nW ? `<p>${pw} ${sA} 分，选择填空 ${sB} 分</p>` : '', btns: `${r.wrong.length ? '<button type="button" class="btn pri" id="ag">再做错题</button>' : ''}<button type="button" class="btn" data-go="mistakes">去错题本</button><button type="button" class="btn${r.wrong.length ? '' : ' pri'}" data-go="${u.id}">回到目录</button>` }); $('#ag', box)?.addEventListener('click', () => runQuiz(box, r.wrong.map(q => makeQ(q.qid) || q), { title: '错题再做一遍', again: true, onFin: () => go(u.id) })); return; }
'''+s[a:]
# 家长看板：物理没有单元小测，原来会报错打不开
rep("<tr><td>${esc(u.test.title)}</td><td colspan=\"4\">${D[`s_${u.id}-test`]?.h?.map(x => `${md(x.at)} ${x.sc} 分`).join('，') || '还没测'}</td></tr></tbody>","${u.test ? `<tr><td>${esc(u.test.title)}</td><td colspan=\"4\">${D[`s_${u.id}-test`]?.h?.map(x => `${md(x.at)} ${x.sc} 分`).join('，') || '还没测'}</td></tr>` : ''}</tbody>")
# 语文、数学答完题：对的选项打对号，选错的打错号
rep("  let i = 0, right = 0; const wrong = [];\n  const show = () => {\n    if (i >= qs.length) {","""  let i = 0, right = 0; const wrong = [];
  const cn = cur?.u ? CN100(cur.u) : !qs.some(q => /^(en|kx)/.test(q.qid || ''));
  const mark = (b, ok) => b?.insertAdjacentHTML('beforeend', `<i class="mk ${ok ? 'y' : 'n'}" role="img" aria-label="${ok ? '正确' : '选错了'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ok ? 'M5 12.5l4.700 4.700L19 7.500' : 'M7 7l10 10M17 7L7 17'}"/></svg></i>`);
  const show = () => {
    if (i >= qs.length) {""")
rep("      $('#fbk', box).innerHTML = `<div class=\"fb ${ok ? 'ok' : 'no'}\">","""      if (cn) { opts.forEach(b => { if (b.classList.contains('right')) mark(b, true); else if (b.classList.contains('wrong')) mark(b, false); });
        if (q.k === 'sort') q.items.forEach(([, c], j) => { mark($(`[data-s="${j}:${c}"]`, box), true); if (sorted[j] !== c) mark($(`[data-s="${j}:${sorted[j]}"]`, box), false); }); }
      $('#fbk', box).innerHTML = `<div class=\"fb ${ok ? 'ok' : 'no'}\">""")
rep("body = `<div class=\"opts ${grid ? 'g' : ''}\">","body = `<div class=\"opts ${grid ? 'g' : ''} ${cn ? 'cn' : ''}\">")
rep("<span style=\"font-size:28px\">对 √</span>","<span style=\"font-size:28px\">${cn ? '对' : '对 √'}</span>")
rep("<span style=\"font-size:28px\">错 ×</span>","<span style=\"font-size:28px\">${cn ? '错' : '错 ×'}</span>")
CSS+="""<style id="mk100">.opt,.sort [data-s]{position:relative}.opts.cn:not(.g) .opt{padding-right:70px!important}.mk{position:absolute;right:16px;top:50%;width:40px;height:40px;margin-top:-20px;border-radius:50%;display:grid;place-items:center}.mk.y{background:#15803d}.mk.n{background:#dc2626}.mk svg{width:28px;height:28px;fill:none;stroke:#fff;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}.opts.g .mk{top:8px;right:8px;margin:0}.sort .mk{width:26px;height:26px;top:-9px;right:-7px;margin:0}.sort .mk svg{width:18px;height:18px}</style>
"""
i=s.rindex('</body>'); s=s[:i]+CSS+s[i:]
if pv:
    P='''<script>(()=>{const P='s100-',o=Storage.prototype,g=o.getItem,s=o.setItem;o.getItem=function(k){const v=g.call(this,P+k);return v===null?g.call(this,k):v};o.setItem=function(k,v){return s.call(this,P+k,v)};o.removeItem=function(k){return s.call(this,P+k,'')}})();</script>'''
    i=s.index('<head>')+6; s=s[:i]+P+s[i:]
t=dst+'.tmp'; open(t,'w',encoding='utf-8',newline='').write(s); os.replace(t,dst); print('ok',len(s))
