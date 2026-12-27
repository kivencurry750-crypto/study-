import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
import os,re,subprocess,shutil
src=open(HERE+'e2.py').read()
ns={'__file__':__file__}
exec(src[:src.index("R=[")]+src[src.index("def check"):src.index("B='备份")],ns); check=ns['check']
R=[
("  const p = planOf(u), L = p.list.map(id => nodeOf(u, id)).filter(Boolean), done = L.map(n => nodeDone(u, n.id, p)), at",
 "  const p = planOf(u), G = pastDays(u, p), pi = hopFrom == null ? G.findIndex(g => g.d === pastAt) : -1, past = G[pi], prev = past ? G[pi - 1] : G.at(-1); if (!past) pastAt = '';\n  const L = (past ? past.ids : p.list).map(id => nodeOf(u, id)).filter(Boolean), done = L.map(n => !!past || nodeDone(u, n.id, p)), at"),
("<div class=\"wsum\">${n ? `连续 <b>${n}</b> 天` : '第 1 天'}</div><button type=\"button\" class=\"mbtn\" id=\"mall\">",
 "${prev ? '<button type=\"button\" class=\"mbtn\" id=\"mprev\">← 前一天</button>' : ''}<div class=\"wsum\">${past ? `第 <b>${pi + 1}</b> 天` : n ? `连续 <b>${n}</b> 天` : '第 1 天'}</div><button type=\"button\" class=\"mbtn\" id=\"mall\">"),
("<b>${!L.length ? '休息日' : all ?","<b>${past ? '这天做完啦' : !L.length ? '休息日' : all ?"),
("<div class=\"mbar\">${all ? doneBar(u, L.length)",
 "<div class=\"mbar\">${past ? `<div><b>第 ${pi + 1} 天　${mdOf(past.d)}</b><span>点一关可以再练，不会改动打卡记录</span></div><div class=\"mnx\">${G[pi + 1] ? '<button type=\"button\" class=\"cbtn wh\" id=\"mnext\">后一天</button>' : ''}<button type=\"button\" class=\"cbtn\" id=\"mnow\">回到今天</button></div>` : all ? doneBar(u, L.length)"),
("b.classList.add('no'); sfx('no'); return; } startNode(u, L[i].id); };",
 "b.classList.add('no'); sfx('no'); return; } if (past) { previewOn(true); return startNode(u, L[i].id, true); } startNode(u, L[i].id); };\n  const turnTo = (id, d) => { const b = $(id, el); if (b) b.onclick = () => { sfx('tap'); pastAt = d; mapView(u); }; };\n  turnTo('#mprev', prev?.d); turnTo('#mnext', G[pi + 1]?.d); turnTo('#mnow', '');"),
("let mapEl = null;\n",'''// 以前做过的关按学的那天分页，地图上点“前一天”往回看。今天任务里的关不算在内
let pastAt = ''; addEventListener('hashchange', () => { pastAt = ''; });
function pastDays(u, p) {
  const by = new Map(), ld = srsOf(u).ld;
  u.lessons.forEach(l => must(l).forEach(s => {
    const id = `${l.id}:${s.id}`; if (!s.day || p.list.includes(id) || !isDone(u, l, s)) return;
    const r = D['s_' + sk(u, l, s)], t = today(), d = r?.on || (ld[l.id] ? plusDay(ld[l.id], s.day - 1) : r?.at ? dayOf(new Date(r.at)) : t), k = d > t ? t : d;
    if (!by.has(k)) by.set(k, []); by.get(k).push(id);
  }));
  return [...by].sort((a, b) => a[0] < b[0] ? -1 : 1).map(([d, ids]) => ({ d, ids }));
}
let mapEl = null;
'''),
("if (n.l && !b.dataset.ask && !isDone(u, n.l, n.st)) previewOn(); startNode","if (n.l && !b.dataset.ask) previewOn(isDone(u, n.l, n.st)); startNode"),
("function previewOn() { PV = { old: {} }; }","// re：做过的再练一次，同样不改动记录\nfunction previewOn(re) { PV = { old: {}, re }; }"),
("const tag = t => PV ? '预览 · ' + t : t;","const tag = t => PV ? (PV.re ? '再练 · ' : '预览 · ') + t : t;"),
("  if (PV) return '<p class=\"mute\">这是预览，不算打卡</p>';","  if (PV) return `<p class=\"mute\">${PV.re ? '这是再练，不会改动打卡记录' : '这是预览，不算打卡'}</p>`;"),
("b = p ? plusDay(p, 1) : a,","b = p ? s.lay === L[i - 1].lay ? p : plusDay(p, 1) : a,"),
("return n.due ? s === n.s : s === n.last; }","return n.due ? s.lay === n.s.lay : s === n.last; }\nconst layWhen = d => d <= today() ? '今天接着' : d === plusDay(today(), 1) ? '明天' : mdOf(d);"),
("`做完了。${n.date === plusDay(today(), 1) ? '明天' : mdOf(n.date)}做下一层","`做完了。${layWhen(n.date)}做下一层"),
("'这一课全部学会了。' : `${n.date === plusDay(today(), 1) ? '明天' : mdOf(n.date)}：","PV?.re ? '再练完成' : '这一课全部学会了。' : PV?.re ? '再练完成' : `${layWhen(n.date)}："),
]
CSS='''/* 13. 2026-12-23 英语地图“前一天”按钮 */
@media(max-width:600px){.emap #mprev{padding:0 12px}}
'''
B='备份/2026-12-23_加前一天前/'; out=[]
for f in ['新界面预览/index.html','三下预习课_双击有声音.html']:
    st=os.stat(f); b=open(f,'rb').read()
    for o,w in R:
        o,w=o.encode(),w.encode(); assert b.count(o)==1,(f,b.count(o),o.decode()); b=b.replace(o,w)
    i=b.index(b'<style id="yw-card-match">'); j=b.index(b'</style>',i); b=b[:j]+CSS.encode()+b[j:]
    assert check(b,f)==0; out.append((f,b,st.st_mtime_ns))
for f,b,t in out:
    assert os.stat(f).st_mtime_ns==t,'changed'
    os.makedirs(os.path.dirname(B+f),exist_ok=True); assert not os.path.exists(B+f); shutil.copy2(f,B+f)
    open(f+'.tmp','wb').write(b); os.replace(f+'.tmp',f)
