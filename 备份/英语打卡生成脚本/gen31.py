import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
import sys
S=HERE+''
src=open(sys.argv[1] if len(sys.argv)>1 else '新界面预览/index.html',encoding='utf8').read()
R=[]
def r(a,b):
    assert src.count(a)==1,(src.count(a),a[:120]); R.append((a,b))
def line(a):
    assert src.count(a)==1,(src.count(a),a[:100]); i=src.index(a); return src[src.rfind('\n',0,i)+1:src.index('\n',i)]
def seg(a,b):
    assert src.count(a)==1,(src.count(a),a[:100]); i=src.index(a); return src[i:src.index(b,i)]

# ---------- 每天三块：单词、课文、习题 ----------
def step(id, new_head, qs=True):
    l=line("{ id: '%s', type: '"%id if id!='mx' else ''); return l
def st(id,typ,sec,brd,how,cnt,info,mn,extra,d):
    ti = '同步习题' if sec=='x' else brd+'：'+how
    q=lambda s:"'"+s.replace("'","\\'")+"'"
    return "    { id: '%s', type: '%s', title: %s, sec: '%s', brd: %s, how: %s, cnt: %s, info: %s, part: 'post', lay: %s, day: %s, min: %s%s"%(id,typ,q(ti),sec,q(brd),q(how),cnt,q(info),d,d,mn,extra)
for id in ['dl','fs','jt','bd']: r(line("    { id: '%s', type: 'talk', rounds: ["%id),"")
N="New words"; T="Let's talk"; C="Listen and chant"; X="同步习题"
V="Do a survey"
W={'1':('w1','单词跟读、看图识词、看图说词',12,'4 个新单词，选完都大声读出来',"[['fol', 'img', 'say']]",3),
   '2':('w2','听音选词、词汇识义、放进句子',12,'4 个新单词，做对了都大声读出来',"[['ear', 'zhw', 'sent']]",3.5),
   '4':('w4','词汇识义、单词拼写、看图回忆',12,'4 个新单词，做对了都大声读出来',"[['zhw', 'dct', 'gone']]",4.5),
   '7':('w7','键盘默写、放进句子',8,'看中文打出单词，再大声读出来',"[['key', 'sent']]",3)}
REST={'1':[st('dl','talk','b',T,'全文跟读',8,'听一句，读一句',2.5,", rounds: ['f'], was: [['gy'], ['gd'], old] },",1),
           st('ca','talk','b',C,'全文跟读',6,'跟着读歌谣',1.5,", rounds: ['ch'], opt1: 1, aft: 'dl' },",1),
           st('x1','talk','x',X,'重点填空、听上句选回答、听对话',11,'选对了都大声读出来',4,", rounds: ['e1'], aft: 'dl' },",1)],
      '2':[st('fs','talk','b',T,'全文朗读、角色配音',11,'不听原音，看着英文自己读，再给角色配音',4,", rounds: ['rd', 'dub'], less: { rounds: ['rd'], cnt: 8, how: '全文朗读', info: '不听原音，看着英文自己读' }, was: [['ld'], old] },",2),
           st('cc','talk','b',C,'全文朗读',6,'不听原音，自己读歌谣',1.5,", rounds: ['cr'], aft: 'fs' },",2),
           st('x2','talk','x',X,'填空、看中文说英文、选回答、连词成句',11,'做对了都大声读出来',4.5,", rounds: ['e2'], aft: 'fs' },",2)],
      '4':[st('jt','talk','b',T,'全文背诵',8,'看着中文和第一个词，把课文背出来',3,", rounds: ['cu'], was: [['js', 'pk'], ['tl']] },",4),
           st('cb','talk','b',C,'全文背诵',6,'看着中文和第一个词，把歌谣背出来',2,", rounds: ['cp'], opt1: 1, aft: 'jt' },",4),
           st('x4','talk','x',X,'填空、找上一句、连词成句、连线',12,'做对了都大声读出来',5,", rounds: ['e4'], aft: 'jt' },",4)],
      '7':[st('bd','talk','b',T,'检查背诵',8,'不看提示，把课文背出来',3,", rounds: ['ck'] },",7),
           st('sv','talk','b',V,'打电话问答、做英文名片',8,'用英语接打电话，再介绍自己的名字、家乡和年龄',3,", rounds: [['c1', 'c2'], 'card'], less: { rounds: ['card'], cnt: 3, how: '做英文名片', info: '说说自己的名字、家乡和年龄' }, aft: 'bd' },",7),
           st('x7','talk','x',X,'四天重点混合小考',12,'填空、选回答、听对话混着考，做对了都读出来',5,", rounds: ['e7'], aft: 'bd' },",7)]}
for d,(id,how,cnt,inf,pl,mn) in W.items():
    l=line("    { id: '%s', type: 'quiz', title:"%id); a=src.index(l); e=src.index('\n    ] },',a)+len('\n    ] },')
    blk=src[a:e]; i=l.index(' qs: [')
    r(blk,st(id,'quiz','b',N,how,cnt,inf,mn,", play: %s,"%pl,d)+blk[i:]+"\n"+"\n".join(REST[d]))
# 换上这一版之前已经做过那天课文的，习题不再补
r("const isDone = (u, l, st) => st.parts ?","const isDone = (u, l, st) => st.aft && (r => r?.done && (r.on || dayOf(new Date(r.at))) < X_DAY)(D[`s_${u.id}-${l.id}-${st.aft}`]) ? true : st.parts ?")
r("// 课后分五层，课文对话和单词同步执行记忆曲线","// 每天两部分。基础练习按课本板块排（New words、Let's talk、Listen and chant），同步习题混着考。sec 是哪一部分，brd 是板块，how 是练法，cnt 是几道\n    // 同一篇课文一天比一天难：跟读，朗读，背诵，检查背诵；单词拼写从第 4 天开始\n    // 从第 2 课起，每天可以带一项上一课的复习：多写一项，加上 of: '上一课的 id'\n    // 课后分五层，课文对话和单词同步执行记忆曲线")
r("UNITS.filter(u => u.subj === 'en').forEach(u => {\n  u.lessons.forEach(l => {","""const X_DAY = '2026-12-24';\n// 一课一天最多多少小题。题多了从后往前减：先减习题和重复的单词练法，再减可以不做的板块，课文每句都留着
// S 可以是一课的，也可以是几课合在一起的一天
const DAY_N = 24, WHOW = { fol: '单词跟读', img: '看图识词', ear: '听音选词', zhw: '词汇识义', dct: '单词拼写', key: '单词默写', say: '看图说词', sent: '放进句子', gone: '看图回忆' };
function fitDay(S, cap = DAY_N) {
  const L = S.map(s => ({ ...s, ...(s.sec === 'x' ? { take: s.cnt } : {}) })), sum = () => L.reduce((a, s) => a + s.cnt, 0), sized = (s, n, o) => Object.assign(s, { min: Math.max(1, Math.round(s.min * n / s.cnt * 2) / 2), cnt: n }, o);
  const ex = m => { for (const s of L) while (sum() > cap && s.sec === 'x' && s.cnt > m) sized(s, s.cnt - 1, { take: s.cnt - 1 }); }, wd = m => { for (const s of L) if (sum() > cap && s.sec === 'b' && s.play && s.play[0].length > m) { const p = s.play[0].slice(0, m); sized(s, p.length * 4, { play: [p], how: p.map(k => WHOW[k]).join('、') }); s.title = `${s.brd}：${s.how}`; } };
  ex(8); wd(2); for (const s of L) if (sum() > cap && s.less) { sized(s, s.less.cnt, s.less); s.title = `${s.brd}：${s.how}`; } ex(6);
  for (let i = L.length; i--;) if (sum() > cap && L[i].opt1) L.splice(i, 1); wd(1); return L;
}\nUNITS.filter(u => u.subj === 'en').forEach(u => {\n  u.lessons.forEach(l => {""")
r("ICO.lx = '","ICO.x1 = ICO.x2 = ICO.x4 = ICO.x7 = ICO.qz; ICO.ca = ICO.cb = ICO.cc = ICO.dl; ICO.sv = ICO.fs; ICO.lx = '")

r("day: 15, min: 2.5 }, by('ask')\n  ].filter(Boolean);","day: 15, min: 2.5 }, by('ask')\n  ].filter(Boolean);\n  l.steps = [...new Set(l.steps.map(s => s.sec ? s.day : s))].flatMap(k => typeof k === 'number' ? fitDay(l.steps.filter(s => s.sec && s.day === k)) : k);\n  // 第 1 天没排歌谣的话，第 2 天先跟读\n  if (!l.steps.some(s => s.id === 'ca')) { const c = l.steps.find(s => s.id === 'cc'); if (c) Object.assign(c, { rounds: ['ch'], how: '全文跟读', title: 'Listen and chant：全文跟读', info: '跟着读歌谣' }); }")
# ---------- 单词 ----------
r("sent: () => shuffle(ws)","fol: () => ws.map(w => ({ name: '单词跟读', fw: w })), sent: () => shuffle(ws)")
r("[['img', '看图选单词'], ['zhw', '看中文选单词'], ['ear', '听声音选单词']","[['img', '看图识词'], ['zhw', '词汇识义'], ['ear', '听音选词']")
r("  AUTO.arm();\n  runLevel(st.title, (Array.isArray","  AUTO.arm(); LOG.open(st.id);\n  runLevel(st.title, (Array.isArray")
r("    endCard(W, { title: st.title, stars: sr, big: `第一次就过关 <b>${right}</b> / ${n}`","    LOG.shut(); endCard(W, { title: st.title, stars: sr, big: `第一次就过关 <b>${right}</b> / ${n}`")
# 选错了马上给出正确的和一句解释，最后再做一次
r("if (b.textContent === enTh(w)) { W.keep?.(b); return ok(); } miss++; sfx('no'); b.disabled = true; b.classList.add('no'); };",
  "const y = b.textContent === enTh(w), g = [...b.parentNode.children].find(x => x.textContent === enTh(w)); [...b.parentNode.children].forEach(x => { x.disabled = true; }); LOG.pick(enTh(w), y); if (y) { W.keep?.(b); return ok(); } miss++; sfx('no'); b.classList.add('no'); g.classList.add('rt'); W.keep?.(g); $('.wact', P).innerHTML = `<p class=\"fex\">${esc(enTh(w))} 是“${esc(w.zh)}”，你选的 ${esc(b.textContent)} 是“${esc(ws.find(x => enTh(x) === b.textContent)?.zh || '')}”</p>`; stopSay(); setTimeout(async () => { await LOOK.p; if (g.isConnected) ok(); }, 4500); };")
r("spellOne(W, { ...w, ask: m }, { dct: 2, wrt: 3, key: 4 }[m], right => right ? ok(1) : done(false));","spellOne(W, { ...w, ask: m }, { dct: 2, wrt: 3, key: 4 }[m], right => { LOG.pick(enTh(w), right); right ? ok(1) : done(false); });")

# ---------- 课文 ----------
r("rd: { s: '再读一遍', n: '第 1 天的句子，再读一遍', me: 'all' },","rd: { s: '朗读', n: '全文朗读', me: 'all', cold: 1 }, ch: { s: '跟读', n: '全文跟读', me: 'all', ch: 1 }, cr: { s: '朗读', n: '全文朗读', me: 'all', ch: 1, cold: 1 }, cp: { s: '背诵', n: '全文背诵', me: 'all', ch: 1, hide: 1, cue: 1 }, cu: { s: '背诵', n: '全文背诵', me: 'all', hide: 1, cue: 1 }, ck: { s: '检查背诵', n: '检查背诵', me: 'all', hide: 1, bk: 1 }, e1: { s: '习题', n: '习题', run: mixed }, e2: { s: '习题', n: '习题', run: mixed }, e4: { s: '习题', n: '习题', run: mixed }, e7: { s: '习题', n: '习题', run: mixed },")
r("linesOf = r => /^(f|rd)$/.test(r.id)","CH = (l.data.find(d => d.id === 'c')?.lines || []).map(([, en, z], i) => [i % 2 ? 'C2' : 'C1', en, z]), linesOf = r => r.ch ? CH : /^(f|rd|cu|ck)$/.test(r.id)")
r("f: { s: '跟读', n: '一句一句跟读', me: 'all' }","f: { s: '跟读', n: '全文跟读', me: 'all' }")
# 歌谣用课文讲解里录好的声音，键末尾带看不见的记号；同一句第二次出现多一个
r("isMe = all || who === r.me, s = spk(who);","isMe = all || who === r.me, s = spk(who), say1 = () => duoSay(r.ch ? en + '\\u200b'.repeat(L.slice(0, i + 1).filter(x => x[1] === en).length) : s + en);")
r("const ok = await duoSay(s + en); if (!alive(t)) return; if (ok && sayOk)","const ok = await say1(); if (!alive(t)) return; if (ok && sayOk)")
r("model: () => duoSay(s + en) });\n        turn.reset(","model: say1 });\n        turn.reset(")
r("const ok = await duoSay(s + en); if (r.hide","const ok = await say1(); if (r.hide")
r("ckKey = t => { if (!plainUI()) return ''; const","ckKey = t => { if (!plainUI()) return ''; if (t.endsWith('\\u200b')) return REC.has(t) ? t : ''; const")
r("async function duoSay0(t, rate = 1) {","// 只知道句子、不知道谁说的：先找打卡录音\nconst sayAny = t => duoSay([BOY + t, GIRL + t, t + '\\u200b'].find(k => ckKey(k)) || t);\nasync function duoSay0(t, rate = 1) {")
r("label(t) { $('.ckt', el).textContent = t; },","label(t, own) { const s = !own && t !== '同步习题' && cur?.st; if (s?.brd) t = t.replace(s.brd + '：', ''); $('.ckt', el).innerHTML = `${s?.sec ? `<small>${s.sec === 'x' ? '同步习题' : `基础练习　${esc(s.brd)}`}</small>` : ''}${esc(t)}`; },")
r("(n.st.play ? playWords : null); run ? run(u, n.l, n.st)","(n.st.play ? playWords : null), of = u.lessons.find(x => x.id === n.st.of) || n.l; run ? run(u, of, n.st)")
r("r.hide && (r.cue || r.me === who) ? ' cvr' : ''","r.hide && (r.me === 'all' || r.me === who) ? ' cvr' : ''")
r("r.cue ? cueOf(en) : r.gap ? blankOf(en) : '轮到你说'","r.cue ? cueOf(en) : r.gap ? blankOf(en) : r.bk ? `${who === A ? '张鹏' : 'Amy '}说了什么？` : '轮到你说'")
r("model = all && !r.hide, Q =","model = all && !r.hide && !r.cold, Q =")
r("if (all && r.hide) box().classList.add('zh');","if (all && r.cue) box().classList.add('zh');")
r("r.hide ? '看不见字了，想一想再说'","r.bk ? '想一想这一句，大声背出来' : r.cold ? '看着英文，自己读出来' : r.hide ? '看不见字了，想一想再说'")
r("h.textContent = r.hide ? '想不起来？看一眼' : '再听一遍';","h.textContent = r.hide ? '想不起来？看一眼' : r.cold ? '不会读？听一听' : '再听一遍';")
# 只有一步的时候，上面不用放切换按钮
r("""${r.ask && R.length < 2 ? 'hidden' : ''}>${R.map((x, i) => `<button type="button" data-r=""","""${R.length < 2 ? r.run || r.hide ? 'hidden' : 'data-solo' : ''}>${R.map((x, i) => `<button type="button" ${R.length < 2 ? 'hidden' : ''} data-r=""")
r("""aria-pressed="${zh}" ${r.run ? 'hidden' : ''}>中文</button>""","""aria-pressed="${zh}" ${r.run || r.hide ? 'hidden' : ''}>中文</button>""")
r("open(r), paint(r), r.hear ? hear(r) : speak(r)); }","open(r), paint(r), r.hear ? hear(r) : speak(r)); }\n  if (st.lay < 15) LOG.open(st.id, !doneR().length);")
r("    quiet(); const v = [...Object.values(rs).map(x => x / 3)","    quiet(); LOG.shut(); const v = [...Object.values(rs).map(x => x / 3)")

# ---------- 习题 ----------
# 一题的做法从原来的 picks 里拿出来
a="  async function picks(r, Q, msg) {"
old=seg(a,"  // 第 1 天的句子，看着中文自己说出来")
i=old.index("      W.label(again ?"); j=old.index("      const { s } = await once(en,")
body=old[i:j]
body=body.replace("W.label(again ? '刚才没选对的，再来一次' : x.ear ? '听上句，选回答' : x.rev ? '看回答，找上一句' : '重点填空'); step1(k, Q.length);","W.label(again ? '刚才没做对的，再来一次' : x.tq ? '听对话，选一选' : x.ear ? '听上句，选回答' : x.rev ? '看回答，找上一句' : '重点填空');")
b0="""if (b.textContent === key) { sfx('ok'); W.keep(b); return res(); } miss++; sfx('no'); b.disabled = true; b.classList.add('no'); act().innerHTML = `<p class="fex">${esc(x.ex)}</p>`; }; }); if (!alive(t)) return; stopSay(); PTS.add(W, miss ? 1 : 2);"""
assert b0 in body
# 选错了：马上标出正确的，给一句解释
body=body.replace(b0,"""const g = [...b.parentNode.children].find(y => y.textContent === key); [...b.parentNode.children].forEach(y => { y.disabled = true; }); LOG.pick(en, b === g); if (b === g) { sfx('ok'); W.keep(b); return res(); } miss++; stopSay(); sfx('no'); b.classList.add('no'); g.classList.add('rt'); W.keep(g); act().innerHTML = `<p class="fex">${esc(x.ex)}</p>`; setTimeout(async () => { await LOOK.p; res(); }, 4500); }; }); if (!alive(t)) return null; stopSay(); PTS.add(W, miss ? 1 : 2);""")
body=body.replace("if (!alive(t)) return;","if (!alive(t)) return null;")
# 听对话选中文答案的题：选对以后读对话里的那一句
body=body.replace("""x.ear ? `<button type="button" class="ear\"""","""x.ear ? `${x.tq ? `<p class="zz">${esc(x.q)}</p>` : ''}<button type="button" class="ear\"""")
assert '他是这样回答的' in body; body=body.replace('他是这样回答的','对方是这样回答的')
body=body.replace("const tip = x.ear ?","const tip = x.tq ? '听一听，点一点' : x.ear ?")
body=body.replace("""<p class="${x.up || x.full ? 'en' : 'zz'}">${x.up ?""","""<p class="${(x.up && !x.tq) || x.full ? 'en' : 'zz'}">${x.tq ? `${esc(x.q)}${esc(key)}` : x.up ?""")
body=body.replace("for (const f of x.ear ?","for (const f of x.tq ? [play] : x.ear ?")
assert "x.tq ? [play]" in body and "x.tq ? `${esc(x.q)}" in body
new="""  const bare = w => w.replace(/[?!.,]+$/, '');
  async function pick1(x, again) {
      quiet(); const t = tok, key = x.tq ? x.key : x.rev ? x.up : x.a, en = x.tq ? x.a : x.up ? key : x.full || x.q.replace('_', x.a), to = x.tq || !x.up || x.rev ? x.who : x.who === A ? B : A, play = () => duoSay(spk(to) + en), ask = async () => { for (const [w, s] of x.tq || [[x.who, x.up]]) if (!await duoSay(spk(w) + s)) return false; return true; }, resp = () => duoSay(spk(x.who === A ? B : A) + x.a); let miss = 0;
"""+body+"""      const { s } = await once(en, x.tq ? '大声读出这一句' : x.ear ? '大声说出回答' : x.rev ? '大声说出上一句' : '大声读出整句', play); return alive(t) ? { s, miss } : null;
  }
  // 看着中文自己说出来
  async function zh1(x) {
    quiet(); const t = tok, [z, en, who] = x.zh, play = () => duoSay(spk(who) + en), show = () => box().classList.remove('noen'); let seen = false; W.label('看中文，说英文');
    box().classList.add('noen'); box().innerHTML = `<div class="pks ok zq"><p>${esc(z)}</p><h3 class="we">${lineHTML(en)}</h3></div>`; act().innerHTML = '';
    const p = once(en, '不看英文，用英语说出来', play, { shown: show }); hint('想不起来？听一听', () => { seen = true; show(); turn.again(play, '跟着读一遍'); }); const { s } = await p; if (!alive(t)) return null; show(); return { s: seen ? Math.min(s, 2) : s, miss: s < 2 ? 1 : 0 };
  }
  // 连词成句：拼好了听一遍，再大声读
  async function ord1(x, again) {
    quiet(); const t = tok, [z, en, who] = x.ord, ws = en.split(' '), play = () => duoSay(spk(who) + en); let mix = shuffle(ws), bad = 0; if (mix.join() === ws.join()) mix = [...ws].reverse(); W.label(again ? '刚才没做对的，再来一次' : '连词成句');
    box().innerHTML = `<div class="bkw"><p>${esc(z)}</p><div class="bks">${ws.map(w => `<span>${esc(w)}</span>`).join('')}</div><div class="bkq">${mix.map(w => `<button type="button">${esc(w)}</button>`).join('')}</div></div>`; act().innerHTML = '<p>按顺序点单词，拼成这句话</p>'; const S1 = $('.bks', box());
    await new Promise(res => { let at = 0; $('.bkq', box()).onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.textContent !== ws[at]) { bad++; sfx('no'); b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 400); if (bad === 2) act().innerHTML = `<p class="fex">下一个词是 ${esc(ws[at])}</p>`; return; } sfx('tap'); b.disabled = true; S1.children[at++].classList.add('in'); if (at === ws.length) res(); }; }); if (!alive(t)) return null;
    LOG.pick(en, bad < 2); PTS.add(W, bad < 2 ? 2 : 1); $('.bkw', box()).classList.add('good'); act().innerHTML = '<p>拼好了，听一遍</p>'; await play(); if (!alive(t)) return null; await sleep(300); if (!alive(t)) return null;
    const { s } = await once(en, '大声读出整句', play); return alive(t) ? { s, miss: bad < 2 ? 0 : 1 } : null;
  }
  // 连线：一问一答，连完读出其中一组的回答
  async function lnk1(x) {
    quiet(); const t = tok, [a, b, w] = x.pair; W.label('问句和答句连线'); act().innerHTML = '<p>先点左边，再点右边能接上的那一句</p>';
    const ok = await new Promise(res => matchOne({ paper: box(), face() {} }, { q: '哪两句能接上？', pairs: x.lnk.map(([p, q]) => [p, q]), say: x.lnk.map(([p, , q]) => spk(q) + p) }, res)); if (!alive(t)) return null; W.keep(); PTS.add(W, ok ? 2 : 1); LOG.pick(b, ok);
    box().innerHTML = `<div class="pks ok"><p class="en">${lineHTML(a)}</p><h3 class="we">${lineHTML(b)}</h3></div>`; act().innerHTML = '<p>听……</p>'; await duoSay(spk(w) + a); if (!alive(t)) return null; await sleep(250); if (!alive(t)) return null;
    const { s } = await once(b, '大声说出下一句', () => duoSay(spk(w === A ? B : A) + b)); return alive(t) ? { s, miss: 0 } : null;
  }
  // 每天的习题：几种题混着出，挨着的两题不考同一个重点，四天不重样；没做对的，最后都再做一次
  async function mixed(r) {
    open(r); box().classList.add('pg'); const Q0 = EX[r.id], tk = Math.min(st.take || 99, Q0.length), k0 = turnNo('x' + r.id) * tk, Q = Array.from({ length: tk }, (_, i) => Q0[(k0 + i) % Q0.length]), n0 = Q.length, low = []; let got = 0; step1(0, n0);
    for (let k = 0; k < Q.length; k++) {
      step1(k, Q.length); const x = Q[k], again = k >= n0, o = await (x.zh ? zh1(x) : x.ord ? ord1(x, again) : x.lnk ? lnk1(x) : pick1(x, again)); if (!o) return;
      if (!again) { got += o.miss ? Math.min(o.s, 2) : o.s; if (o.miss && !EYE()) low.push(x); if (k === n0 - 1) Q.push(...low); }
    }
    endR(r, sumStars(got / n0 / 3), low.length ? '没做对的都再练过了！' : '习题全做对了！');
  }
"""
r(old,new)
# 题库
r("  const kpOf = id =>","""  // 听对话选一选：[对话, 问题, 正确, 另外两个, 解释, 选对后读的那句, 谁说的]
  const TQ = (tq, q, key, no, ex, a, who) => ({ tq, q, key, no, ex, a, who, ear: 1, up: '1' }), kq = (k, i = 0) => (([z, q, a, no, ex, who, full]) => ({ z, q, a, no, ex, who, full }))(K[k][i]), sq = i => SENT[i], LK = LNK[0];
  const EX = {
    e1: [kq('uk'), ANS[1], kq('from'), TQ([[B, 'What about you?']], '听一听，这句是什么意思？', '你呢？', ['你好吗？', '你是谁？'], 'What about you? 是反问对方“你呢？”', 'What about you?', B), kq('im'), ANS[3], kq('whats'), ANS[0], kq('about'), TQ([[A, 'What\\'s your name?'], [B, 'My name\\'s Amy Green.']], '听对话，她叫什么名字？', '埃米·格林', ['张鹏', '李明'], 'My name\\'s 后面就是名字，Amy Green 是埃米·格林。', 'My name\\'s Amy Green.', B), kq('old')],
    e2: [kq('where'), ANS[4], kq('names'), { zh: sq(3) }, ANS[5], { ord: sq(1) }, kq('place'), TQ([[A, 'How old are you?'], [B, 'I\\'m nine.']], '听对话，她几岁了？', '九岁', ['八岁', '十岁'], 'nine 是九。', 'I\\'m nine.', B), { zh: sq(9) }, TQ([[B, 'I\\'m new here.'], [A, 'Me too!']], '听对话，谁是新来的？', '两个人都是', ['只有张鹏', '只有 Amy'], 'Me too! 是“我也是”，所以两个人都是新来的。', 'Me too!', A), kq('about', 1)],
    e4: [kq('amy'), REV[1], kq('too', 1), { ord: sq(8) }, kq('where', 1), { lnk: LK, pair: LK[0] }, { zh: sq(2) }, TQ([[A, 'Where are you from?'], [B, 'I\\'m from the UK.']], '听对话，Amy 来自哪里？', '英国', ['中国', '美国'], 'the UK 是英国。', 'I\\'m from the UK.', B), kq('old', 1), REV[3], kq('from', 1), REV[0]],
    e7: [kq('uk2'), REV[2], kq('full'), TQ([[B, 'What about you?'], [A, 'I\\'m from Shandong, China.']], '听对话，张鹏来自哪里？', '中国山东', ['英国', '中国北京'], 'Shandong, China 是中国山东。', 'I\\'m from Shandong, China.', A), kq('zp'), ANS[2], kq('full', 2), REV[4], kq('too'), REV[5], kq('lip'), { zh: sq(5) }]
  };
  const kpOf = id =>""")
# 旧的几种练法已经并进习题，去掉不再用的
r(seg("  // 第 1 天的句子，看着中文自己说出来","  // 句子积木：看中文"),"")
r(seg("  // 句子积木：看中文","  // 打电话：没有英文字"),"")
r(seg("  const kpOf = id =>","  // 一题一题选。选错给一句解释"),"")
kl=line("  }, KP = {"); r(kl,"  };")
rl=line("const rotate = (id, L, k)"); r(rl+"\n","")
rd=line("    dub: { s: '配音秀', n: '配音秀：你来演', run: dub }")
import re
nrd=rd
for k in ['blk','pk','zs','hs','lnk','wf','gf','mx']:
    nrd,n=re.subn(r" %s: \{ s: '[^']*', n: '[^']*', run: \w+ \},"%k,"",nrd); assert n==1,k
nrd=nrd.replace("rd: { s: '再读一遍', n: '第 1 天的句子，再读一遍', me: 'all' },",[b for a,b in R if a.startswith("rd: { s: '再读一遍'")][0])
R[:]=[(a,b) for a,b in R if not a.startswith("rd: { s: '再读一遍'")]; r(rd,nrd)

# ---------- 成绩单 ----------
r("  if (EYE()) return eyeTurn(W, o);","  if (EYE()) return eyeTurn(W, o, target);")
r("function eyeTurn(W, o) {","function eyeTurn(W, o, target) {")
r("off = true; stopSay(); o.keep(3); o.shown?.(3); o.next(); };","off = true; stopSay(); LOG.say(target, 3, null, model, o.strict); o.keep(3); o.shown?.(3); o.next(); };")
r("PTS.add(W, s - pt); pt = Math.max(pt, s); o.shown?.(s);","PTS.add(W, s - pt); pt = Math.max(pt, s); LOG.say(target, s, MYREC.blob, model, o.strict); o.shown?.(s);")
r("// 录一句。手动：点话筒录","""// 今天三块练习的每一句、每个词：读得怎么样，选得对不对，孩子自己的录音。录音只留在这一页，关掉就没了；评分跟着这一步的记录存在这台电脑上
const LOG = (() => {
  let key = '', on = '', B = {}; const ok15 = () => cur?.st?.lay < 15;
  const row = t => { let x = B[on].find(y => y.t === t); if (!x) B[on].push(x = { t, s: -1, ok: null, b: on }); return x; };
  return {
    open(b, fresh = true) {
      on = ''; if (!ok15()) return; const k = [cur.u.id, cur.l.id, cur.st.lay, EYE() ? 'e' : PV ? 'p' : '', today()].join(); if (k !== key) { key = k; B = {}; }
      on = b; if (fresh || !B[b]) B[b] = []; if (!EYE() && MYREC.ask) MYREC.allow();
    },
    at(b) { on = b; },
    pick(t, ok) { if (!on) return; const x = row(t); if (x.ok === false && ok) x.fix = true; x.ok = x.ok !== false && ok; },
    say(t, s, clip, play, part) { if (!on) return; if (part && !/[.!?]$/.test(t)) t += ' …'; const x = row(t); x.part = t.endsWith('…'); x.play = play; if (s >= x.s) { x.s = s; if (clip) { x.clip = clip; x.c = null; } } },
    shut() { if (on && !EYE()) saveStep({ lg: B[on].map(x => [x.t, x.s, x.ok]) }); on = ''; },
    // 三块都做完了，才有成绩单
    get full() { if (!ok15()) return false; return EYE() ? cur.st.sec === 'x' : laySt(cur.l, cur.st.lay).every(s => isDone(cur.u, cur.l, s)); },
    rows() { return laySt(cur.l, cur.st.lay).map(s => { const b = s.id, r = D[`s_${cur.u.id}-${cur.l.id}-${s.id}`]; return [s, B[b]?.length ? B[b] : (B[b] = (r?.at && dayOf(new Date(r.at)) === today() && r.lg || []).map(([t, s1, ok]) => ({ t, s: s1, ok, b, part: t.endsWith('…') })))]; }); }
  };
})();
function report(W, p0 = 0) {
  const el = document.createElement('div'); el.className = 'rvw rpt'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', '成绩单');
  const G = LOG.rows(), all = G.flatMap(g => g[1]), low = all.filter(x => !x.part && (x.s < 2 || x.ok === false && !x.re)), N = { l: `再读几句 ${low.length}`, b: '基础练习', x: '同步习题' }, P = [];
  [[{ sec: 'l' }, low], ...G].forEach(([s, L]) => { for (let i = 0; i < L.length; i += 6) P.push({ k: s.sec, h: s.brd ? `${s.brd}　${s.how}` : '', L: L.slice(i, i + 6) }); }); if (!P.length) P.push({ k: 'b', L: [] });
  const tabs = [...new Set(P.map(p => p.k))], clips = all.some(x => x.clip); let i = Math.min(p0, P.length - 1), run = 0; const q = s => $(s, el), good = all.filter(x => x.s === 3).length;
  el.innerHTML = `<header><p class="ckt">第 ${cur.st.lay} 天成绩单</p><div class="tkb" role="group" aria-label="看哪一块">${tabs.map(k => `<button type="button" data-k="${k}">${N[k]}</button>`).join('')}</div><button type="button" class="cbtn" id="vx">${cur.goText?.() || '完成'}</button></header><div class="wbrd"><div class="rpl"></div></div><div class="row rvb"><p>${EYE() ? '孩子读完，这里会有真的评分和录音' : `一共 ${all.length} 条，读得很准 ${good} 条`}</p>${clips || EYE() ? `<button type="button" class="cbtn wh" id="va">${I.play}<span>按顺序听${EYE() ? '一遍' : '我的录音'}</span></button>` : ''}</div><button type="button" class="ckar ckv" id="vp" aria-label="上一页">${CHEV(0)}</button><button type="button" class="ckar cknx" id="vn" aria-label="下一页">${CHEV(1)}</button>`;
  const mark = x => x.ok === null || x.ok === undefined ? '' : x.ok ? '<i class="y">选对了</i>' : `<i class="n">${x.fix ? '错过，改对了' : '选错了'}</i>`;
  const draw = () => {
    q('#vp').disabled = !i; q('#vn').disabled = i === P.length - 1; el.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === P[i].k));
    q('.rpl').innerHTML = (P[i].k === 'x' ? '' : `<h3>${esc(P[i].h || '这几句再读一次，会更熟')}</h3>`) + P[i].L.map((x, j) => `<div class="rpi" data-j="${j}"><p>${esc(x.t)}</p><div>${x.s < 0 ? '' : starRow(x.s)}${mark(x)}<button type="button" class="ckb" data-p="${j}" aria-label="${x.clip ? '我的录音' : '听原音'}">${x.clip ? I.play : I.spk}${P[i].k === 'l' && !EYE() ? '' : x.clip ? '我的录音' : '听原音'}</button>${P[i].k === 'l' && !EYE() ? `<button type="button" class="ckb re" data-r="${j}">再读一次</button>` : ''}</div></div>`).join('') || '<p class="mute">今天还没有成绩</p>';
  };
  const hush1 = () => { run++; stopSay(); CLIP.stop(); el.querySelectorAll('.rpi.on').forEach(e => e.classList.remove('on')); };
  const one = async (x, j) => { const e = q(`.rpi[data-j="${j}"]`); e?.classList.add('on'); if (x.clip) x.c ||= await CLIP.make(x.clip); await (x.clip && x.c ? CLIP.play(x.c) : x.play ? x.play() : sayAny(x.t)); e?.classList.remove('on'); };
  el.onclick = async e => {
    const b = e.target.closest('button'); if (!b) return; hush1(); sfx('tap'); const t = run;
    if (b.id === 'vx') { el.remove(); return cur.adv(); } if (b.id === 'vp') i--, draw(); else if (b.id === 'vn') i++, draw();
    else if (b.dataset.k) i = P.findIndex(p => p.k === b.dataset.k), draw(); else if (b.dataset.p) one(P[i].L[b.dataset.p], b.dataset.p);
    else if (b.dataset.r) { el.remove(); reread(W, P[i].L[b.dataset.r], i); }
    else if (b.id === 'va') for (let k = P.findIndex(p => p.k !== 'l'); k >= 0 && k < P.length; k++) { i = k; draw(); for (let j = 0; j < P[k].L.length; j++) { const x = P[k].L[j]; if (!x.clip && !EYE()) continue; await one(x, j); if (t !== run || !el.isConnected) return; await sleep(300); if (t !== run || !el.isConnected) return; } }
  };
  W.el.append(el); draw(); q('#vx').focus({ preventScroll: true });
}
// 成绩单里没读好的，再读一次，读完回到成绩单
function reread(W, x, i) {
  const P = W.paper, old = [...P.childNodes], hist = cur.hist; LOG.at(x.b); AUTO.arm(); W.label('再读一次', 1); P.replaceChildren(); P.innerHTML = `<div class="wcs"><div class="pks ok"><h3 class="we">${lineHTML(x.t)}</h3></div><div class="wact"></div></div>`;
  const play = x.play || (() => sayAny(x.t)), t = readTurn(W, x.t, { keep: () => { x.re = true; }, next: () => { t.off(); AUTO.end(); LOG.at(''); P.replaceChildren(...old); cur.hist = hist; W.label('成绩单', 1); report(W, i); }, label: '下一步', model: play }); t.again(play, '再读一次');
}
// 录一句。手动：点话筒录""")
r("""id="rb">${left || '再来一次'}</button><button type="button" class="cbtn" id="rn">${cur.goText?.() || '回到路线'}</button></div>`;""","""id="rb">${left || '再来一次'}</button><button type="button" class="cbtn${W.plain && LOG.full ? ' wh' : ''}" id="rn">${cur.goText?.() || '回到路线'}</button>${W.plain && LOG.full ? '<button type="button" class="cbtn" id="rp">看今天的成绩单</button>' : ''}</div>`; if ($('#rp', W.paper)) $('#rp', W.paper).onclick = () => { sfx('tap'); report(W); };\n  const nx = cur.st?.sec === 'b' && !EYE() && laySt(cur.l, cur.st.lay).find((s, i, a) => a[i - 1] === cur.st); if (nx?.sec === 'x' && !cur.cut) { $('.wend', W.paper).insertAdjacentHTML('beforeend', '<p class=\"brk\">基础练习做完了。可以歇一会儿，回来接着做同步习题</p>'); $('#rb', W.paper).insertAdjacentHTML('beforebegin', '<button type=\"button\" class=\"cbtn wh\" id=\"rk\">歇一会儿</button>'); $('#rk', W.paper).onclick = () => cur.exit(); }""")
# 基础练习做完，可以停下来，下次从同步习题接着做
r("${left || '再来一次'}</button><button type=\"button\" class=\"cbtn\" id=\"rn\">${cur.goText?.() || '回到路线'}</button></div>`;","")
R.pop()
# 家长预览的面板：每天练哪个板块，用什么练法，一眼看清
r("${S.filter(s => s.day === d).map(s => `<span>${esc(s.title)}</span>`).join('')}</button>`).join('')}</div></div>`;\n  mapEl.append(el); const shut = () => el.remove(); $('.wx', el).onclick = shut;\n  el.onclick = e => { if (e.target === el) return shut(); const b = e.target.closest('[data-d]')",
  "${(D1 => D1[0].sec ? `<small>${D1.reduce((a, s) => a + s.cnt, 0)} 道，约 ${Math.round(D1.reduce((a, s) => a + s.min, 0))} 分钟</small>${['b', 'x'].map(k => `<span class=\"e${k}\"><i>${k === 'b' ? '基础练习' : '同步习题'}</i><span>${D1.filter(s => s.sec === k).map(s => k === 'b' ? `<u>${esc(s.brd)}</u>${esc(s.how)}` : `${esc(s.how)}`).join('<br>')}</span></span>`).join('')}` : `<span>${D1.map(s => esc(s.title)).join('，')}</span>`)(S.filter(s => s.day === d))}</button>`).join('')}</div></div>`;\n  mapEl.append(el); const shut = () => el.remove(); $('.wx', el).onclick = shut;\n  el.onclick = e => { if (e.target === el) return shut(); const b = e.target.closest('[data-d]')")
CSS="""
/* 21. 基础练习、同步习题 */
.ckin .ckt:has(small){display:block;line-height:1.15}.ckin .ckt small{display:block;font-size:18px;line-height:1.2;font-weight:500;color:var(--ck)}
.eyp .mp1{width:min(1020px,96vw);max-width:none}.eyg{gap:10px 14px;margin-top:10px}.eyg button{position:relative;align-content:start;padding:10px 16px;gap:4px;font-size:18px}.eyg button b{font-size:23px}.eyg button>small{position:absolute;right:16px;top:14px;font-size:18px;color:#6b6a75}
.eyg button>span[class]{display:grid;grid-template-columns:auto 1fr;gap:10px;align-items:start}.eyg i{font-style:normal;padding:1px 10px;border-radius:10px;background:#efe8fb;color:#5b34a8}.eyg .ex i{background:#fdeccb;color:#8a5200}.eyg u{text-decoration:none;font-family:var(--ck-en,inherit);font-weight:600;margin-right:10px}
.eyg button:last-child:nth-child(odd){grid-column:1/-1;display:flex;align-items:center;gap:18px}
.ckin .tkb[data-solo]{background:none!important;justify-content:flex-end}.ckin .tkb[data-solo] .tz{flex:none;min-width:96px;border:1.5px solid var(--ck-line)}
.wend .brk{font-size:20px;color:#8a5200}
.rpt .rpl h3{grid-column:1/-1;margin:0;font:600 21px/1.2 var(--ui,system-ui);color:var(--mute)}
.pks button.rt{border-color:#2f8a4c!important;background:#e8f5ea!important;opacity:1}
/* 22. 成绩单 */
.rpt header{gap:14px}.rpt header .tkb{flex:1;max-width:620px;margin:0 auto}.rpt header .ckt{flex:none}.rpt .rpl{display:grid;grid-template-columns:1fr 1fr;gap:12px 14px;align-content:center;height:100%}
.rpi{display:grid;gap:4px;align-content:center;min-height:112px;padding:8px 16px;border:1.5px solid var(--ck-line);border-radius:18px;background:#fff}.rpi.on{border-color:var(--ck);background:var(--ck-soft)}
.rpi p{margin:0;font:600 24px/1.25 var(--ck-en);color:#1f2230;text-wrap:balance}.rpi>div{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.rpi .stars{display:inline-flex}.rpi .stars i{width:24px;height:24px}.rpi .ckb{margin-left:auto}.rpi .ckb+.ckb{margin-left:0}:is(#z,.rpt) .rpi .ckb.re{color:#fff!important;background:var(--ck)!important;border-color:var(--ck);padding-inline:16px}.rpi .ckb{flex:none}.rpt header .ckt{order:-1}
.rpi div>i.y,.rpi div>i.n{font:500 18px/1.3 var(--ui,system-ui);color:#17864f}.rpi div>i.n{color:#9a5b00}.rpt .rvb{align-items:center;gap:20px}.rpt .rvb p{margin:0;font-size:20px;color:var(--mute)}
@media(max-width:760px){.rpt header{flex-wrap:wrap}.rpt .rpl{grid-template-columns:1fr;height:auto}.rpt .wbrd{overflow:auto!important}}
"""
open(S+'r31.py','w',encoding='utf8').write('R='+ascii(R)+"\nCSS="+ascii(CSS)+"\n")
