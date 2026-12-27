# 物理课实验和小测成绩页的新样式（kevin 2026-12-25 定）。三节课通用，直接改网页或外壳文件里的原文
# 用法：from 实验和成绩新样式 import lab, score；lab(文字, 哪些话算提示)；score(文字)
import re
def lab(s, hint):
    """右边一次只出现一样东西：顶上一行“第 1 步，共 4 步”，动手时一句大字，答题时只有大字题目和选项"""
    def r(a,b,c=1):
        nonlocal s
        assert s.count(a)==c,(s.count(a),a[:80]); s=s.replace(a,b)
    r("p.textContent = s; p.classList.remove('pop')","p.textContent = s; el.classList.toggle('hint', "+hint+".test(k)); p.classList.remove('pop')")
    r("put(q('.lb-pn'), X.panel());","put(q('.lb-pn'), X.panel()); el.classList.toggle('pq', !!q('.lb-pn button'));")
    r("put(q('.lb-tk'), L.tasks.map((s, i) => `<li class=\"${tk[i] ? 'ok' : i === cur1 ? 'on' : ''}\">${s}</li>`).join(''));","put(q('.lb-tk'), cur1 < 0 ? '' : `<li>第 ${cur1 + 1} 步，共 ${tk.length} 步</li>`);")
    i=s.index(".lb-tk{list-style"); j=s.index(".lb.ask .lb-tk{display:none}")
    s=s[:i]+""".lb aside{padding:16px;gap:0}.lb-tk{list-style:none;margin:0 0 14px;padding:0;order:-1;text-align:center;font-size:17px;font-weight:600;color:#6f5f50;min-height:24px}
.lb-say{flex-wrap:wrap;justify-content:space-between}.lb-say p{order:3;flex:1 0 100%;font-size:24px;line-height:1.45;padding:14px 16px;font-weight:700}.lb.ask:not(.hint) .lb-say p,.lb.pq:not(.hint) .lb-say p{display:none}.lb.hint .lb-say p{background:#fff7e6;font-size:20px;font-weight:600}.lb-pn:not(:empty),.lb-ak:not(:empty){margin-top:28px}
"""+s[j:]
    r(".lb.ask .lb-tk{display:none}","")
    if ".lb-pn div" in s: r(".lb-pn p{margin:0 0 8px;font-weight:700;font-size:18px}",".lb-pn p{margin:0 0 18px;font-weight:800;font-size:28px;line-height:1.4}")
    if ".lb-pn div" in s: r(".lb-pn div{display:grid;gap:8px}.lb-pn div button{min-height:48px;border:2.5px solid #e2cfa9;border-radius:14px;background:#fff;font-size:17px;font-weight:600}",".lb-pn div{display:grid;gap:14px}.lb-pn div button{min-height:68px;border:3px solid #e2cfa9;border-radius:18px;background:#fff;font-size:24px;font-weight:700;color:inherit}")
    r(".lb-ak p{margin:0 0 8px;font-weight:700;font-size:18px}.lb-ak div{display:grid;gap:8px}.lb-ak div button{min-height:48px;border:2.5px solid #e2cfa9;border-radius:14px;background:#fff;font-size:17px;font-weight:600}",".lb-ak p{margin:0 0 18px;font-weight:800;font-size:28px;line-height:1.4}.lb-ak div{display:grid;gap:14px}.lb-ak div button{min-height:68px;border:3px solid #e2cfa9;border-radius:18px;background:#fff;font-size:22px;font-weight:700;color:inherit;padding:8px 12px}")
    for a in ("body.kxfs .lb-tk li{padding-left:36px}","body.kxfs .lb-tk li::before{width:28px;height:28px;top:2px;font-size:17px}","body.kxfs .lb-ak p{font-size:23px}"): r(a,"")
    r("body.kxfs .lb-ak div button,body.kxfs .lb-go{font-size:23px;min-height:56px}","body.kxfs .lb-go{font-size:23px;min-height:56px}")
    r("body.kxfs .lb-say p{order:3;flex:1 0 100%;padding:10px 14px}","")
    s=re.sub(r"body\.kxfs \.lb-pn p,body\.kxfs \.lb-pn div button,body\.kxfs \.lb-pn table\{font-size:23px\}","",s)
    # 话没念完就点“重新做”：旧的回答作废，不再报错
    a="const K = X.ask()[Q.i], j = +b.dataset.v;"; r(a,"const Q0 = Q, "+a[6:])
    r("if (!el.isConnected) return; Q.ok = false;","if (!el.isConnected || Q !== Q0) return; Q.ok = false;")
    return s
def score(s):
    """成绩页：大大的 100 分，下面小字说明；满分撒彩纸；错题再做，全做对说都学会了。没有新录音"""
    i=s.index("      const end = () => { box.classList.remove('qz-on');"); j=s.index("\n",i)
    s=s[:i]+r"""      const end = () => { box.classList.remove('qz-on'); if (!again) { markDone({ sc: right, tot: qs.length }); saveStep({ go: null }); }
        const tot = qs.length, full = right === tot, pc = Math.round(right / tot * 100), miss = tot - right, all1 = again && !wrong.length, cheer = all1 || !again && full;
        const [big, sub, say] = again ? all1 ? ['全学会啦！', '错题都做对了', '刚才不会的，现在都会了，真棒！'] : ['再练一练', `还有 ${wrong.length} 题要再想一想`, '别着急，再做一遍就记住了。'] : full ? [`${pc}<small>分</small>`, `${tot} 题全对`, '全都一次答对，太棒了！'] : [`${pc}<small>分</small>`, `答对 ${right} 题，错 ${miss} 题`, pc >= 60 ? '真不错！把错题再做一遍，就都学会了。' : '没关系！把错题再做一遍，就都学会了。'];
        box.innerHTML = `<div class="sc-pg">${cheer ? `<div class="sc-cf" aria-hidden="true">${Array.from({ length: 36 }, (_, k) => `<i style="left:${(k * 37 + 5) % 100}%;background:${['#f59e0b', '#ef4444', '#16a34a', '#0ea5e9', '#a855f7', '#ec4899'][k % 6]};animation-delay:${(k * 7 % 12) / 10}s;--r:${k % 2 ? 540 : -420}deg"></i>`).join('')}</div>` : ''}<div class="lb-ty">${heroHTML('sc' + Date.now())}</div><div class="sc-n${pc === 100 || again ? ' ok' : ''}${again ? ' tx' : ''}">${big}</div><p class="sc-s">${sub}</p><p class="big">${say}</p><div class="row" style="justify-content:center">${wrong.length ? '<button type="button" class="btn pri" id="ag">再做错题</button>' : ''}<button type="button" class="btn${wrong.length ? '' : ' pri'}" id="fn">去看知识卡</button></div></div>`; if (cheer) sfx('star'); $('#ag', box)?.addEventListener('click', () => run(wrong, true)); $('#fn', box).onclick = () => leaveTo(`${cur.u.id}-${cur.l.id}-sum`); };"""+s[j:]
    a="<p>上次成绩：<b>${r.sc}/${r.tot}</b></p>"; k=s.rindex("box.innerHTML = `<h2>生活小测</h2>"); n=s.index(a,k); s=s[:n]+"<p>上次成绩：<b>${Math.round(r.sc / r.tot * 100)} 分</b></p>"+s[n+len(a):]
    a=".qz-pic{width:100%"; assert s.count(a)==1,s.count(a)
    return s.replace(a,""".sc-pg{position:relative;text-align:center;padding:10px 0 24px;overflow:hidden}.sc-pg .lb-ty{position:relative;width:110px;height:118px;margin:0 auto}.sc-pg .lb-ty .hero2{position:relative;width:110px}.sc-n{font-size:150px;font-weight:800;line-height:1.1;color:#c2410c;animation:scp .5s cubic-bezier(.3,1.6,.6,1)}.sc-n.ok{color:#15803d}.sc-n.tx{font-size:76px;margin:14px 0}.sc-n small{font-size:.36em;margin-left:8px;font-weight:700}.sc-s{font-size:21px;margin:4px 0 12px;opacity:.75}.sc-pg .big{margin:0 0 22px}.sc-cf{position:absolute;inset:0;pointer-events:none}.sc-cf i{position:absolute;top:-20px;width:12px;height:18px;border-radius:3px;opacity:0;animation:scf 2.8s ease-in 2}@keyframes scf{0%{opacity:1;transform:none}85%{opacity:1}100%{opacity:0;transform:translateY(480px) rotate(var(--r))}}@keyframes scp{from{transform:scale(.3);opacity:0}}@media(prefers-reduced-motion:reduce){.sc-cf{display:none}.sc-n{animation:none}}
"""+a)
