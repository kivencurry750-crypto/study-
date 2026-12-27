# 《平移》习题照讲稿最后的表调整。两个主文件各做同样的局部替换，每处必须正好出现一次
import os,sys
R='/Users/yulan/测试/三下预习/'
E=[
("{ k: 'choice', q: '推拉窗打开、关上，是（　）。', o: ['平移', '旋转'], a: 0 }","{ k: 'choice', q: '推拉窗打开、关上，是（　）。', o: ['平移', '不是平移'], a: 0 }"),
("ch('汽车笔直往前开，车轮的运动是（　）。', ['旋转', '平移', '没有运动'], 0, '车身平移，车轮绕着轴旋转。')","ch('汽车笔直往前开，车轮的转动（　）。', ['不是平移', '是平移'], 0, '车轮一直在转圈，朝向一直在变，不是平移。')"),
("ch('汽车笔直往前开，车身的运动是（　）。', ['平移', '旋转', '没有运动'], 0)","ch('汽车笔直往前开，车身的运动（　）。', ['是平移', '不是平移'], 0, '车身沿着一个方向往前走，朝向没有变，是平移。')"),
("""  { ...mu('哪些小鱼能通过平移和上面这条重合？', [{ s: 'fish:r90' }, { s: 'fish:0' }, { s: 'fish:m' }, { s: 'fish:0' }], [1, 3], '看朝向是不是一样。'), stem: ['fish:0'] },
  jd('图形平移以后，大小会变。', false)
]);""","""  // 这两题换过，用新编号，旧题的对错不会算到新题上
  { ...jd('荡秋千是平移。', false, '秋千走的是一条弯弯的路，方向一直在变，不是平移。'), qx: 'sx1-l2-kq-7' },
  { ...ch('小船平移以后，（　）变了。', ['位置', '大小', '朝向'], 0, '平移以后，位置变了，形状、大小、朝向都不变。'), qx: 'sx1-l2-kq-8' }
]);"""),
("数格子有的卷子会考，放在《平移》同步练习的“考点讲解”里。","数格子放在《平移》的“拓展”里，选做。"),
("v: { t: 'title', a: '平移 · 考点讲解', b: '课本上没有，卷子里会考' }","v: { t: 'title', a: '平移 · 拓展', b: '课本上没有，选做' }"),
("""  plan('l5', { n: '做练习一',""","""  // 《平移》：课本这一课的题是基础；数格子、汽车出库课本没有，放到选做的拓展
  {
    const l = U.lessons.find(x => x.id === 'l2'), lx = l.steps.find(s => s.id === 'lx'), kv = lx.parts.find(p => p.id === 'kv'), kq = lx.parts.find(p => p.id === 'kq');
    const all = kq.qs.map((q, i) => ({ ...q, qx: q.qx || `sx1-l2-kq-${i}` })), ext = [0, 1, 4];
    kq.qs = all.filter((_, i) => !ext.includes(i)); Object.assign(kq, { title: '基础题 2', sub: '车身和车轮、秋千、什么变了' });
    Object.assign(lx, { title: '基础练习', how: '从第 1 关做到第 2 关。做错的题会自动放进错题本。', parts: lx.parts.filter(p => p !== kv) });
    Object.assign(kv, { title: '看视频', name: '平移 · 拓展', sub: '学完第 3 课再看：车身和车轮、数格子、汽车出库' });
    const kt = { id: 'kt', type: 'quiz', title: '拓展题', sub: '数格子、汽车出库', was: [['kq']], qs: ext.map(i => all[i]) };
    const tz = { id: 'tz', type: 'practice', title: '拓展', opt: true, how: '选做。学完第 3 课《旋转》再来挑战。先看视频，再做题。', parts: [kv, kt] };
    l.steps.push(tz); l.plan.push({ when: '选学', at: '', name: '拓展：数格子和汽车出库', ids: ['tz'] });
    l.steps.forEach(s => { s.tier = s === tz ? 'ext' : 'base'; (s.parts || []).forEach(p => { p.tier = s.tier; }); });
    Object.assign(window.YUXI_TIER, { 'sx1-l2': 'base', 'sx1-l2a': 'base', 'sx1-l2b': 'base', 'sx1-l2k': 'ext', 'sx1-l2-quiz': 'base', 'sx1-l2-kq': 'base', 'sx1-l2-kt': 'ext' });
  }
  plan('l5', { n: '做练习一',"""),
# 旧课小练不抽选做的拓展题
("&& !/-(kt|tz)-/.test(k))","&& QIDX.get(k).st.tier !== 'ext')"),
]
src=sys.argv[1:] or [R+'新界面预览/index.html',R+'三下预习课_双击有声音.html']
out=[]
for f in src:
    m=os.stat(f).st_mtime_ns; s=open(f,encoding='utf8',newline='').read()
    for a,b in E:
        n=s.count(a); assert n==1,(f,n,a[:60])
        s=s.replace(a,b)
    out.append((f,m,s))
for f,m,s in out:
    assert os.stat(f).st_mtime_ns==m,'文件刚被别人改过，重来 '+f
    t=f+'.tmp-py'; open(t,'w',encoding='utf8',newline='').write(s); os.chmod(t,os.stat(f).st_mode&0o777); os.replace(t,f); print('ok',f,len(s))
