# 把 page.html 做成的打卡放进两个正式网页：python3 上线.py 备份名 [输出文件夹]
# 第一次会接好接口；以后再跑只换打卡页本身。给了输出文件夹就只写到那里试，不动正式网页
import sys,os,re,json,shutil,subprocess,tempfile
H=os.path.dirname(os.path.abspath(__file__))+'/';P='/Users/yulan/测试/三下预习/';FS=['新界面预览/index.html','三下预习课_双击有声音.html']
name=sys.argv[1];OUT=sys.argv[2] if len(sys.argv)>2 else ''
t=tempfile.mktemp('.html');subprocess.run([sys.executable,H+'build.py',t],check=True);page=open(t,encoding='utf8').read();os.unlink(t)
pay='<script id="yuxi-ck1">window.YUXI_CK1='+json.dumps(page,ensure_ascii=False).replace('</','<\\/').replace('<!--','<\\!--').replace('\u2028','\\u2028').replace('\u2029','\\u2029')+';</script>'
S="part: 'post', lay: 1, day: 1, "
R=[("title: 'New words：选单词', sec: 'b', brd: 'New words', how: '听音选词、看图选词、看词选图', cnt: 10, info: '三种题混着出，选对后听一遍原音'","title: 'New words：听音选词', sec: 'b', brd: 'New words', how: '听音选词', cnt: 10, info: '听一个单词，从三个彩蛋里选出来'"),
("title: 'Let\\'s talk：跟读', sec: 'b', brd: 'Let\\'s talk', how: '跟读', cnt: 12, row: [['跟读：小兔子跳木桩', 6], ['跟读：坐摩天轮', 6]], info: '同样 6 句跟读两遍：小兔子跳木桩、坐摩天轮'","title: 'Let\\'s talk：全文跟读', sec: 'b', brd: 'Let\\'s talk', how: '全文跟读', cnt: 12, row: [['全文跟读，第 1 遍', 6], ['全文跟读，第 2 遍', 6]], info: '同样 6 句跟读两遍，画面不一样'"),
("title: 'Do a survey：跟读', sec: 'b', brd: 'Do a survey', how: '跟读'","title: 'Do a survey：全文跟读', sec: 'b', brd: 'Do a survey', how: '全文跟读'"),
("title: 'Let\\'s learn：跟读', sec: 'b', brd: 'Let\\'s learn', how: '跟读', cnt: 2, info: '听一句，读一句', part: 'post', lay: 1, day: 1, min: 0.5","title: 'Let\\'s learn：跟读', sec: 'b', brd: 'Let\\'s learn', how: '跟读', cnt: 8, row: [['单词跟读', 6], ['全文跟读', 2]], info: '6 个单词和 2 句话，听一个，读一个', part: 'post', lay: 1, day: 1, min: 2"),
("title: 'Listen and chant：跟读', sec: 'b', brd: 'Listen and chant', how: '跟读'","title: 'Listen and chant：全文跟读', sec: 'b', brd: 'Listen and chant', how: '全文跟读'"),
("if (m[2] === 'map') { setTop(u.subj, u.name, u.subj); return mapView(u); }","if (m[2] === 'map') { setTop(u.subj, u.name, u.subj); mapView(u); return ckOpen(u); }"),
("  if (id === 'rv') return playReview(u, dueKeys(u).slice(0, REVIEW_MAX));\n","  if (n.st && CK1[n.st.id] && plainUI()) return playCK(u, n, inPlan);\n  if (id === 'rv') return playReview(u, dueKeys(u).slice(0, REVIEW_MAX));\n"),
("function startNode(u, id, single) {\n","""// ---------- 英语打卡整屏画面 ----------
// 打卡页整个放在一个 iframe 里（window.YUXI_CK1，由 备份/英语打卡生成脚本/样板 生成），这里只管记录和积分
// 一关对应打卡页里的哪几段，每段几道。每道的进度存在 ck_en1-1，一关全做完才记到这一关的打卡记录里
const CK1 = { a1w: ['wd'], a1i: ['ear'], a1t: ['jump', 'whl'], a1v: ['ask'], a1n: ['pw', 'sen'], a1c: ['chn'] }, CKN = { wd: 10, ear: 10, jump: 6, whl: 6, ask: 3, pw: 6, sen: 2, chn: 6 };
// 进打卡就直接看到打卡首页；按 × 回到路线图
function ckOpen(u) { if (u.id !== 'en1' || pastAt) return; const p = planOf(u), x = p.list.find(y => !nodeDone(u, y, p)); if (x && /^l1:/.test(x) && CK1[x.slice(3)]) startNode(u, x); }
function playCK(u, n, inPlan) {
  const l = n.l, eye = EYE(), st0 = n.st.id, redo = !!PV && !eye, KEY1 = 'ck_en1-1', q = {}, step = s => l.steps.find(x => x.id === s), pages = s => CK1[s].flatMap(g => Array.from({ length: CKN[g] }, (_, i) => g + i));
  if (!PV) { Object.assign(q, D[KEY1]?.q); Object.keys(CK1).forEach(s => { if (isDone(u, l, step(s))) pages(s).forEach(k => { q[k] ||= { d: /^ear/.test(k) ? 1 : { n: null }, g: 3 }; }); }); }
  stopRead(); stopSay();
  const el = document.createElement('div'); el.className = 'walk ckf'; el.innerHTML = '<iframe title="英语打卡" allow="microphone; autoplay"></iframe>';
  const end = s => {
    const K = pages(s); if (!K.every(k => q[k])) return; const id = 's_' + sk(u, l, step(s)), r = D[id] || {}; if (r.done) return;
    cur.st = step(s); cur.sk = sk(u, l, cur.st); const max = K.reduce((a, k) => a + (/^ear/.test(k) ? 2 : 3), 0);
    markDone({ sr: sumStars(K.reduce((a, k) => a + q[k].g, 0) / max), days: [...new Set([...(r.days || []), today()])], on: r.on || today(), lg: K.map(k => /^ear/.test(k) ? [q[k].t, -1, q[k].g > 1] : [q[k].t, q[k].d.n ?? -1, null]) });
    if (!PV) { stamp('g'); if (inPlan) planDone(u, `${l.id}:${s}`); seed(u); }
  };
  window.YUXI_CK = {
    q, eye, redo: redo && CK1[st0], at: redo || !eye && isDone(u, l, n.st) ? CK1[st0][0] : '', pts: PTS.all, au: AUTO.pref, act() { lastAct = Date.now(); },
    setAu(v) { AUTO.set(v); }, exit() { leave(u, false); },
    gain(k) { if (!PV) try { localStorage.setItem('yuxi-pts', JSON.stringify({ t: PTS.all + k })); } catch (e) {} },
    save(g, i, d, k, t) { lastAct = Date.now(); q[g + i] = { d, g: k, t }; put(KEY1, { q }); end(Object.keys(CK1).find(s => CK1[s].includes(g))); }
  };
  document.body.append(el); document.body.classList.add('walking'); const f = $('iframe', el); f.onload = () => f.contentWindow?.focus(); f.srcdoc = window.YUXI_CK1;
  cur.cleanup = () => { el.remove(); delete window.YUXI_CK; if (!$('.walk')) document.body.classList.remove('walking'); };
}
function startNode(u, id, single) {
"""),
("Math.max(innerHeight > 640 ? 196 : 158, Math.min(250, (W - 220) / (k - 1)))","Math.max(innerHeight > 640 ? 196 : 158, Math.min(250, (W - 280) / (k - 1)))"),
("P.push([110 + i * gap, top + (i % 2 ? amp : -amp * .1)])); way.style.cssText = `width:${Math.max(W, 220 + gap * (k - 1))}px","P.push([140 + i * gap, top + (i % 2 ? amp : -amp * .1)])); way.style.cssText = `width:${Math.max(W, 280 + gap * (k - 1))}px"),
("get on() { return on && !fail && !EYE(); }, get hold() { return hold; }","get pref() { return on; }, get on() { return on && !fail && !EYE(); }, get hold() { return hold; }")]
# 2026-12-24：小调查、Let's learn、歌谣合成一关 a1f，去掉重复的 6 个单词。旧记录留着，三关都做过就算这一关做过
A1F="""    // 小调查 3 句、Let's learn 2 句、歌谣 6 句连着读，合成一关。was 是合并前的三关，都做过就算做过
    { id: 'a1f', type: 'talk', title: '全文跟读', sec: 'b', brd: '全文跟读', how: '全文跟读', cnt: 11, row: [['Do a survey', 3, 4], ['Let\\'s learn', 2, 5], ['Listen and chant', 6, 3]], info: '小调查、对话和歌谣，听一句，读一句', part: 'post', lay: 1, day: 1, min: 2.5, rounds: ['v3', 'l2', 'ch'], was: [['a1v', 'a1n', 'a1c']] },\n"""
R2=[('(s.row || [[s.how, s.cnt]]).map(([h, c]) =>', '(s.row || [[s.how, s.cnt]]).map(([h, c, pg = s.pg]) =>'),("${s.pg ? `<small>课本第 ${s.pg} 页</small>` : ''}</span><i>${c} 道", "${pg ? `<small>课本第 ${pg} 页</small>` : ''}</span><i>${c} 道"),
("a1v: ['ask'], a1n: ['pw', 'sen'], a1c: ['chn'] }, CKN = { wd: 10, ear: 10, jump: 6, whl: 6, ask: 3, pw: 6, sen: 2, chn: 6 };\n","""a1f: ['ask', 'sen', 'chn'] }, CKN = { wd: 10, ear: 10, jump: 6, whl: 6, ask: 3, sen: 2, chn: 6 };
// 合并前的三关：做过的带到新的一关里，旧记录不删
const CK0 = { a1v: ['ask'], a1n: ['sen'], a1c: ['chn'] }, ck0 = (u, s) => D[`s_${sk(u, u.lessons[0], { id: s })}`];
function ckMove(u) {
  if (u.id !== 'en1') return; const l = u.lessons[0], id = 's_' + sk(u, l, { id: 'a1f' }), o = Object.keys(CK0).map(s => ck0(u, s)); if (D[id]?.done || !o.every(r => r?.done)) return;
  put(id, { done: true, sr: Math.min(...o.map(r => r.sr ?? 3)), days: [...new Set(o.flatMap(r => r.days || []))].sort(), on: o.map(r => r.on || dayOf(new Date(r.at || Date.now()))).sort().pop(), lg: [] });
}
function ckPlan(p) {
  const O = Object.keys(CK0).map(s => 'l1:' + s); if (!p.list.some(x => O.includes(x))) return p; const f = a => { let k = 0; return a.flatMap(x => O.includes(x) ? k++ ? [] : ['l1:a1f'] : [x]); }, ok = p.ok || [];
  return { ...p, list: f(p.list), ok: p.list.filter(x => O.includes(x)).every(x => ok.includes(x)) ? f(ok) : ok.filter(x => !O.includes(x)) };
}
"""),
("const planOf = u => { const p = D[pidOf(u)];","const planOf = u => { let p = D[pidOf(u)]; if (u.id === 'en1' && p?.list) p = ckPlan(p);"),
("setTop(u.subj, u.name, u.subj); mapView(u); return ckOpen(u);","ckMove(u); setTop(u.subj, u.name, u.subj); mapView(u); return ckOpen(u);"),
("g: 3 }; }); }); }\n  stopRead();","g: 3 }; }); }); Object.keys(CK0).forEach(s => { if (ck0(u, s)?.done) CK0[s].forEach(g => { for (let i = 0; i < CKN[g]; i++) q[g + i] ||= { d: { n: null }, g: 3, t: '' }; }); }); }\n  stopRead();"),
("save(g, i, d, k, t) { lastAct = Date.now(); q[g + i] = { d, g: k, t }; put(KEY1, { q }); end(","save(g, i, d, k, t) { lastAct = Date.now(); q[g + i] = { d, g: k, t }; put(KEY1, { q }); end("),
("  document.body.append(el); document.body.classList.add('walking'); const f = $('iframe', el);","  if (!PV) Object.keys(CK1).forEach(s => { if (!isDone(u, l, step(s))) end(s); });\n  document.body.append(el); document.body.classList.add('walking'); const f = $('iframe', el);")]
# 2026-12-24：接上第 2 天（a2*，课本第 4、5、6 页，50 道）。第 1 天的步骤名、记录 ck_en1-1 都不动，第 2 天另存 ck_en1-2
A2="""    // 第 2 天（课本第 4、5、6 页）：第 1 天做完，隔天才排到
    { id: 'a2w', type: 'quiz', title: 'New words：单词跟读', sec: 'b', brd: 'New words', how: '单词跟读', cnt: 10, info: '还是第 1、2 课的 10 个单词，听一个，读一个', part: 'post', lay: 2, day: 2, min: 2.5, play: [['fol', 'where from about UK China Canada USA today teacher student']], qs: [] },
    { id: 'a2i', type: 'quiz', title: 'New words：听音选词', sec: 'b', brd: 'New words', how: '听音选词', cnt: 10, info: '听一个单词，从三个彩蛋里选出来', part: 'post', lay: 2, day: 2, min: 1.5, play: [['ear', 'where from about UK China Canada teacher USA today student']], qs: [] },
    { id: 'a2m', type: 'quiz', title: 'New words：看词选义', sec: 'b', brd: 'New words', how: '看词选义', cnt: 10, info: '看英文，选对应的中文', part: 'post', lay: 2, day: 2, min: 2, play: [['ear', 'where from about UK China Canada teacher USA today student']], qs: [] },
    { id: 'a2t', type: 'talk', title: 'Let\\'s talk：全文跟读', sec: 'b', brd: 'Let\\'s talk', how: '全文跟读', cnt: 6, info: '6 句，听一句，读一句', part: 'post', lay: 2, day: 2, min: 1.5, pg: 4, rounds: ['jp'] },
    { id: 'a2f', type: 'talk', title: '全文跟读', sec: 'b', brd: '全文跟读', how: '全文跟读', cnt: 14, row: [['Let\\'s learn', 2, 5], ['Listen and chant', 4, 5], ['Let\\'s spell', 8, 6]], info: '对话和两首歌谣，听一句，读一句', part: 'post', lay: 2, day: 2, min: 4, rounds: ['l2'] },\n"""
R3=[("现在先做好第 1 天（第 1、2 课）","现在做好了第 1、2 天（第 1、2 课）"),
("每道的进度存在 ck_en1-1，一关","每道的进度按天存在 ck_en1-1、ck_en1-2，一关"),
("const CK1 = { a1w: ['wd'], a1i: ['ear'], a1t: ['jump', 'whl'], a1f: ['ask', 'sen', 'chn'] }, CKN = { wd: 10, ear: 10, jump: 6, whl: 6, ask: 3, sen: 2, chn: 6 };",
"""const CKD = { 1: { s: { a1w: ['wd'], a1i: ['ear'], a1t: ['jump', 'whl'], a1f: ['ask', 'sen', 'chn'] }, n: { wd: 10, ear: 10, jump: 6, whl: 6, ask: 3, sen: 2, chn: 6 } },
  2: { s: { a2w: ['wd'], a2i: ['ear'], a2m: ['ship'], a2t: ['jump'], a2f: ['sen', 'chn', 'spl'] }, n: { wd: 10, ear: 10, ship: 10, jump: 6, sen: 2, chn: 4, spl: 8 } } };
const CKS = Object.assign({}, ...Object.values(CKD).map(x => x.s)), ckPick = k => /^(ear|ship)/.test(k);"""),
("x && /^l1:/.test(x) && CK1[x.slice(3)]","x && /^l1:/.test(x) && CKS[x.slice(3)]"),
("KEY1 = 'ck_en1-1', q = {}","day = n.st.day, CK1 = CKD[day].s, CKN = CKD[day].n, KEY1 = 'ck_en1-' + day, q = {}"),
("q[k] ||= { d: /^ear/.test(k) ? 1","q[k] ||= { d: ckPick(k) ? 1"),
("}); Object.keys(CK0).forEach(s => { if (ck0(u, s)?.done)","}); if (day === 1) Object.keys(CK0).forEach(s => { if (ck0(u, s)?.done)"),
("a + (/^ear/.test(k) ? 2 : 3)","a + (ckPick(k) ? 2 : 3)"),
("lg: K.map(k => /^ear/.test(k) ?","lg: K.map(k => ckPick(k) ?"),
("    q, eye, redo: redo && CK1[st0]","    day, q, eye, redo: redo && CK1[st0]"),
("if (n.st && CK1[n.st.id] && plainUI())","if (n.st && CKS[n.st.id] && plainUI())"),
("!isDone(u, l, st) && min + st.min <= DAY_MIN &&","!isDone(u, l, st) && (st.sec || min + st.min <= DAY_MIN) &&"),
# 第 2 天到了只排第 2 天，不和后面课的旧练习混在一天
("  for (const l of u.lessons) {\n    const todo = ofDay(l, 1).filter(st => !isDone(u, l, st)), m =","  if (!old.some(x => nodeOf(u, x)?.st?.sec)) for (const l of u.lessons) {\n    const todo = ofDay(l, 1).filter(st => !isDone(u, l, st)), m ="),
# 学的那天按真正做完的日子算，不按打开网页的日子
("ch = true; ld[l.id] = today();","ch = true; ld[l.id] = l.grp && ofDay(l, 1).map(s => doneOn(u, l, s)).filter(Boolean).sort().pop() || today();"),
("!u.lessons.some(x => x.grp && srsOf(u).ld[x.id] === today())","!u.lessons.some(x => x.grp && (srsOf(u).ld[x.id] === today() || x.steps.some(s => s.sec && doneOn(u, x, s) === today())))"),
("n ? `连续 <b>${n}</b> 天` : '第 1 天'}","n ? `连续 <b>${n}</b> 天` : `第 ${G.length + 1} 天`}")]
CSS='.walk.ckf{display:block;padding:0;z-index:70;background:#e9f8f6}.ckf iframe{display:block;width:100%;height:100%;border:0}\n'
JSC='/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc'
def check(b,f):
    bad=0;N=0
    for a,m in re.findall(r'<script([^>]*)>(.*?)</script>',b,re.S):
        if 'src=' in a or 'json' in a: continue
        N+=1;x=tempfile.mktemp('.js');open(x,'w').write('try{new Function(readFile("'+x+'.t"));}catch(e){print("ERR "+e)}');open(x+'.t','w').write(m)
        o=subprocess.run([JSC,x],capture_output=True,text=True);bad+='ERR' in o.stdout+o.stderr or o.returncode!=0
        if 'ERR' in o.stdout+o.stderr: print(f,o.stdout[:300],o.stderr[:300])
        os.unlink(x);os.unlink(x+'.t')
    print(f,N,'段脚本',bad,'处错误');return bad
res=[]
for f in FS:
    ns=os.stat(P+f).st_mtime_ns;b=open(P+f,encoding='utf8').read()
    if 'id="yuxi-ck1"' in b: i=b.index('<script id="yuxi-ck1">');b=b[:i]+pay+b[b.index('</script>',i)+9:]
    else:
        for o,w in R: assert b.count(o)==1,(f,b.count(o),o[:90]);b=b.replace(o,w)
        i=b.index('</style>',b.index('<style id="yw-card-match">'));b=b[:i]+CSS+b[i:]
        i=b.index('<script>',i);b=b[:i]+pay+'\n'+b[i:]  # 要在主程序前面：刷新时主程序一跑就要用到
    if "id: 'a1f'" not in b:
        i=b.index("    { id: 'a1v', type: 'talk'");j=b.index("\n",b.index("    { id: 'a1c', type: 'talk'",i))+1;assert b[i:j].count('\n')==3;b=b[:i]+A1F+b[j:]
        for o,w in R2: assert b.count(o)==1,(f,b.count(o),o[:90]);b=b.replace(o,w)
    if "id: 'a2f'" not in b:
        i=b.index("\n",b.index("    { id: 'a1f', type: 'talk'"))+1;b=b[:i]+A2+b[i:]
        for o,w in R3: assert b.count(o)==1,(f,b.count(o),o[:90]);b=b.replace(o,w)
    assert check(b,f)==0;res.append((f,b,ns))
for f,b,ns in res:
    if OUT: open(os.path.join(OUT,'o_'+('a' if '新' in f else 'b')+'.html'),'w',encoding='utf8').write(b);continue
    assert os.stat(P+f).st_mtime_ns==ns,'网页刚被别人改过'
    B=P+'备份/'+name+'/'+f;os.makedirs(os.path.dirname(B),exist_ok=True);assert not os.path.exists(B);shutil.copy2(P+f,B)
    open(P+f+'.tmp','w',encoding='utf8').write(b);os.replace(P+f+'.tmp',P+f)
print('写好',OUT or '正式网页')
