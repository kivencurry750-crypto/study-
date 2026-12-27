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

# ---------- 第一单元 A 部分：第 1、2、3 课合起来，连着打 6 天 ----------
def st(d,id,typ,brd,how,cnt,info,mn,extra):
    q=lambda s:"'"+s.replace("'","\\'")+"'"; x=brd=='同步习题'
    return "    { id: 'a%d%s', type: '%s', title: %s, sec: '%s', brd: %s, how: %s, cnt: %d, info: %s, part: 'post', lay: %d, day: %d, min: %s, %s },"%(d,id,typ,q('同步习题' if x else brd+'：'+how),'x' if x else 'b',q(brd),q(how),cnt,q(info),d,d,mn,extra)
N="New words"; LN="Let's learn"; T="Let's talk"; C="Listen and chant"; V="Do a survey"; P="Let's spell"; X="同步习题"
W1="where from about UK"; W2="China Canada USA today teacher student"; W3="name cake make game"
wd=lambda *p:"play: %s, qs: []"%([[a,b] for a,b in p])
tk=lambda r:"rounds: ['%s']"%r
RR='听一句，读一句'; RC='不听原音，看着英文自己读'
DAYS=[
 st(1,'w','quiz',N,'单词跟读',10,'10 个新单词，听一个，读一个',2.5,wd(('fol',W1+' '+W2))),
 st(1,'n','talk',LN,'跟读',6,RR,2,tk('lf')),
 st(1,'t','talk',T,'跟读',6,RR,2,tk('f')),
 st(2,'w','quiz',N,'看图识词、听音选词、词汇识义',16,'选对了都大声读出来',4,wd(('img','UK China Canada USA teacher student'),('ear','where from about today'),('zhw','where from about today China student'))),
 st(2,'n','talk',LN,'跟读',6,RR,1.5,tk('lf')),
 st(2,'t','talk',T,'跟读',6,RR,1.5,tk('f')),
 st(2,'v','talk',V,'跟读',4,'小调查的问句，听一句，读一句',1,tk('vf')),
 st(2,'c','talk',C,'跟读',6,'跟着读歌谣',1.5,tk('ch')),
 st(3,'w','quiz',N,'看图识词、听音选词',10,'选对了都大声读出来',2.5,wd(('img','where from about today'),('ear','UK China Canada USA teacher student'))),
 st(3,'p','quiz',P,'看图识词、词汇识义',8,'a-e 的单词，选对了都大声读出来',2,wd(('img',W3),('zhw',W3))),
 st(3,'n','talk',LN,'朗读',6,RC,1.5,tk('lr')),
 st(3,'t','talk',T,'朗读',6,RC,1.5,tk('rd')),
 st(3,'v','talk',V,'朗读',4,RC,1,tk('vr')),
 st(3,'o','talk','连词成句','拼好再读',4,'把单词排成一句话，再大声读出来',2,tk('o3')),
 st(4,'w','quiz',N,'单词跟读、词汇识义',14,'先跟读，再选意思',3.5,wd(('fol',W2),('zhw',W1+' '+W3))),
 st(4,'s','quiz',P,'单词拼写',4,'听声音，拼出 a-e 的单词',1.5,wd(('dct',W3))),
 st(4,'c','talk',C,'朗读',6,'不听原音，自己读歌谣',1.5,tk('cr')),
 st(4,'t','talk',T,'背诵',6,'看着中文和第一个词，把课文背出来',2,tk('cu')),
 st(4,'x','talk',X,'填空、选回答、听对话、连词成句',8,'做对了都大声读出来',3,"rounds: ['x4'], take: 8"),
 st(5,'w','quiz',LN,'听音选词、单词拼写',10,'听声音，选单词、拼单词',3,wd(('ear',W2),('dct','China Canada teacher student'))),
 st(5,'n','talk',LN,'跟读',6,RR,1.5,tk('lf')),
 st(5,'v','talk',V,'朗读',4,RC,1,tk('vr')),
 st(5,'x','talk',X,'填空、选回答、看中文说英文、连线',9,'做对了都大声读出来',3.5,"rounds: ['x5'], take: 9"),
 st(6,'t','talk',T,'检查背诵',6,'不看提示，把课文背出来',2,tk('ck')),
 st(6,'v','talk',V,'做英文名片',3,'说说自己的名字、家乡和年龄',1.5,tk('card')),
 st(6,'x','talk',X,'前两天做错的题再练',6,'先练做错的，没有错题就换新题',2,"rounds: ['x6'], take: 6")]
r(line("    { id: 'dl', type: 'talk', rounds: ["),"")
a=src.index("    { id: 'w1', type: 'quiz', title:"); z=src.index("    { id: 'mx', type: 'spell'"); old=src[a:z]
# 原来四天的单词小题留在题库里，错题本还找得到
import re
keep=re.findall(r"\{ id: '(w\d)', type: 'quiz', title: '([^']*)'.*?qs: (\[\n.*?\n    \]) \}",old,re.S); assert [k[0] for k in keep]==['w1','w2','w4','w7'],keep and [k[0] for k in keep]
r(old,"\n".join(DAYS)+"\n")
r("// 课后分五层，课文对话和单词同步执行记忆曲线","// 打卡照“一起作业”：第一单元 A 部分（第 1、2、3 课）合在一起，挂在第 1 课上，连着打 6 天；视频还是一课一课看\n    // 每天分基础练习和同步习题。sec 是哪一部分，brd 是课本板块，how 是练法，cnt 是几道。同一段课文先跟读，再朗读，再背诵\n    // 第 15 天再听写、小测。原来课后分五层，课文对话和单词同步执行记忆曲线")
r("day: 15, min: 2.5 }, by('ask')\n  ].filter(Boolean);","day: 15, min: 2.5 }, by('ask')\n  ].filter(Boolean);\n  "+"\n  ".join("quiz('%s', '%s', %s);"%k for k in keep)+"\n  // 第 2、3 课只留视频和提问，练习都在 A 部分的打卡里\n  l.grp = 'Part A'; u.lessons.slice(1, 3).forEach(x => { x.in = 'l1'; x.steps = x.steps.filter(s => s.type === 'video' || s.type === 'ask'); });")
r("ICO.lx = '","Object.assign(ICO, { a1w: ICO.wa, a2w: ICO.wa, a3w: ICO.wa, a4w: ICO.wa, a5w: ICO.wa, a3p: ICO.wa, a4s: ICO.tr, a3o: ICO.sc, a4x: ICO.qz, a5x: ICO.qz, a6x: ICO.qz, a6t: ICO.ld, a6v: ICO.ps }); ['a1n', 'a2n', 'a5n', 'a1t', 'a2t', 'a4t', 'a2v', 'a2c'].forEach(k => { ICO[k] = ICO.js; }); ['a3n', 'a3t', 'a3v', 'a4c', 'a5v'].forEach(k => { ICO[k] = ICO.ld; }); ICO.lx = '")
# 计划和提示
r("const LAYS = [1, 2, 4, 7, 15], LAYN = {","const LAYS = [1, 2, 3, 4, 5, 6, 7, 8, 15], LAY0 = [1, 2, 4, 7, 15], LAYN = {")
r("laySt(f.l, n).length) : LAYS;","laySt(f.l, n).length) : LAY0;")
r("const enSub = steps => layTxt(steps.map(","const enSub = steps => [...new Set(steps.filter(t => t.x.sec).map(t => `${t.u.title} ${t.l.grp} 第 ${t.x.lay} 天`)), layTxt(steps.filter(t => !t.x.sec).map(")
r("nm: t.x.type === 'video' ? '' : LAYN[layOf(t.x)] })));","nm: t.x.type === 'video' ? '' : LAYN[layOf(t.x)] })))].filter(Boolean).join('；');")
r("if (ld[l.id] || !ofDay(l, 1)","if (l.in || ld[l.id] || !ofDay(l, 1)")
r("const subOf = (n, u, ok) => n.l ?","const subOf = (n, u, ok) => n.st?.sec ? `${n.l.grp}　${n.st.cnt} 道` : n.l ?")
r("做下一层：${n.s.title}`; }","${n.s.sec && n.s.lay !== s.lay ? `做第 ${n.s.lay} 天的打卡` : `做下一层：${n.s.title}`}`; }")
r("'再练完成' : `${layWhen(n.date)}：${n.s.title}`;","'再练完成' : `${layWhen(n.date)}：${n.s.sec && n.s.lay !== st.lay ? `第 ${n.s.lay} 天的打卡` : n.s.title}`;")
r("${[1, 2, 4].map(d => { const ss = ofDay(l, d);","${l.in ? '<div><i>打卡</i><span>和第 1 课合在一起，照 A 部分的 6 天练</span></div>' : ''}${[1, 2, 3, 4, 5, 6].map(d => { const ss = ofDay(l, d);")

# ---------- 单词 ----------
r("function playWords(u, l, st) {\n  const ws = wordsOf(l).items,","""// A 部分的单词：第 1、2、3 课的放在一起，每道题配三个别的单词做选项
const partWords = u => u.lessons.slice(0, 3).flatMap(l => wordsOf(l).items);
const partPlay = (u, st) => { const all = partWords(u), by = k => all.find(w => w.en === k); return st.play.flatMap(([m, s]) => { const L = s.split(' ').map(by), four = w => [w, ...shuffle([...new Set([...L, ...all])].filter(x => x !== w)).slice(0, 3)]; return (m === 'fol' ? L : shuffle(L)).map(w => m === 'fol' ? { name: WHOW.fol, fw: w } : { name: WHOW[m], wc: w, how: m, ws: four(w) }); }); };
const WHOW = { fol: '单词跟读', img: '看图识词', ear: '听音选词', zhw: '词汇识义', dct: '单词拼写' };
function playWords(u, l, st) {
  const ws = wordsOf(l).items,""")
r("runLevel(st.title, (Array.isArray(st.play[0]) ? st.play[turnNo(st.id) % st.play.length] : st.play).flatMap(k => F[k]()), {","runLevel(st.title, st.sec ? partPlay(u, st) : (Array.isArray(st.play[0]) ? st.play[turnNo(st.id) % st.play.length] : st.play).flatMap(k => F[k]()), {")
r("const sayW = w => { const t = (w.en === 'UK' ? 'the UK' : w.en) + '.'; return","const sayW = w => { const t = enTh(w) + '.'; return")
r("[['img', '看图选单词'], ['zhw', '看中文选单词'], ['ear', '听声音选单词']","[['img', '看图识词'], ['zhw', '词汇识义'], ['ear', '听音选词']")
r("  AUTO.arm();\n  runLevel(st.title, ","  AUTO.arm(); LOG.open(st.id);\n  runLevel(st.title, ")
r("    endCard(W, { title: st.title, stars: sr, big: `第一次就过关 <b>${right}</b> / ${n}`","    LOG.shut(); endCard(W, { title: st.title, stars: sr, big: `第一次就过关 <b>${right}</b> / ${n}`")
# 选错了马上给出正确的和一句解释，最后再做一次
r("if (b.textContent === enTh(w)) { W.keep?.(b); return ok(); } miss++; sfx('no'); b.disabled = true; b.classList.add('no'); };",
  "const y = b.textContent === enTh(w), g = [...b.parentNode.children].find(x => x.textContent === enTh(w)); [...b.parentNode.children].forEach(x => { x.disabled = true; }); LOG.pick(enTh(w), y); if (y) { W.keep?.(b); return ok(); } miss++; sfx('no'); b.classList.add('no'); g.classList.add('rt'); W.keep?.(g); $('.wact', P).innerHTML = `<p class=\"fex\">${esc(enTh(w))} 是“${esc(w.zh)}”，你选的 ${esc(b.textContent)} 是“${esc(ws.find(x => enTh(x) === b.textContent)?.zh || '')}”</p>`; stopSay(); setTimeout(async () => { await LOOK.p; if (g.isConnected) ok(); }, 4500); };")
r("spellOne(W, { ...w, ask: m }, { dct: 2, wrt: 3, key: 4 }[m], right => right ? ok(1) : done(false));","spellOne(W, { ...w, ask: m }, { dct: 2, wrt: 3, key: 4 }[m], right => { LOG.pick(enTh(w), right); right ? ok(1) : done(false); });")

# ---------- 课文 ----------
r("rd: { s: '再读一遍', n: '第 1 天的句子，再读一遍', me: 'all' },","rd: { s: '朗读', n: '朗读', me: 'all', cold: 1 }, ch: { s: '跟读', n: '跟读', me: 'all', ch: 1 }, cr: { s: '朗读', n: '朗读', me: 'all', ch: 1, cold: 1 }, cp: { s: '背诵', n: '背诵', me: 'all', ch: 1, hide: 1, cue: 1 }, cu: { s: '背诵', n: '背诵', me: 'all', hide: 1, cue: 1 }, ck: { s: '检查背诵', n: '检查背诵', me: 'all', hide: 1, bk: 1 }, lf: { s: '跟读', n: '跟读', me: 'all', set: LN }, lr: { s: '朗读', n: '朗读', me: 'all', set: LN, cold: 1 }, vf: { s: '跟读', n: '跟读', me: 'all', set: SV }, vr: { s: '朗读', n: '朗读', me: 'all', set: SV, cold: 1 }, ...Object.fromEntries(['o3', 'x4', 'x5', 'x6'].map(k => [k, { s: '习题', n: '习题', run: mixed }])),")
r(line("  const ASK9 = [[A, 'How old are you?'")+"\n","")
r("  const RD = { h: {","""  // Let's learn（课本第 5 页，对话加歌谣）、Do a survey（第 4 页）、Listen and chant（第 3 页）。C1 是汤圆读，C2 是饺子读
  const LN = [['Miss White', 'We have two new friends today.', '今天我们有两位新朋友。'], [B, 'Hi! I\\'m Amy. I\\'m from the UK.', '嗨！我是埃米。我来自英国。'], ['C1', 'We are friends. We like to play.', '我们是朋友，我们喜欢一起玩。'], ['C2', 'A boy from China, a girl from the UK.', '一个来自中国的男孩，一个来自英国的女孩。'], ['C1', 'Students from Canada and the USA.', '来自加拿大和美国的学生们。'], ['C1', 'We are friends. We like to play.', '我们是朋友，我们喜欢一起玩。']];
  const SV = [[A, 'What\\'s your name?', '你叫什么名字？'], [A, 'Where are you from?', '你来自哪里？'], [A, 'How old are you?', '你几岁了？'], [B, 'I\\'m nine.', '我九岁。']];
  const CH = (l.data.find(d => d.id === 'c')?.lines || []).map(([, en, z], i) => [i % 2 ? 'C2' : 'C1', en, z]), linesOf = r => r.ch ? CH : r.set || L;
  const RD = { h: {""")
r("const spk = who => who === A ? BOY : GIRL;","const spk = who => who === A ? BOY : who === B || who === 'C2' ? GIRL : '';")
r("w.toLowerCase() + '.' + CKZ : ''; return k","w.toLowerCase() + '.' + CKZ : b + CKZ; return k")
0 and r("linesOf = r => /^(f|rd)$/.test(r.id)","CH = (l.data.find(d => d.id === 'c')?.lines || []).map(([, en, z], i) => [i % 2 ? 'C2' : 'C1', en, z]), linesOf = r => r.ch ? CH : /^(f|rd|cu|ck)$/.test(r.id)")
r("f: { s: '跟读', n: '一句一句跟读', me: 'all' }","f: { s: '跟读', n: '跟读', me: 'all' }")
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
  const r1 = () => st.sec === 'b';
  async function ord1(x, again) {
    quiet(); const t = tok, [z, en, who] = x.ord, ws = en.split(' '), play = () => duoSay(spk(who) + en); let mix = shuffle(ws), bad = 0; if (mix.join() === ws.join()) mix = [...ws].reverse(); W.label(again ? '刚才没做对的，再来一次' : r1() ? '拼好再读' : '连词成句');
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
    open(r); box().classList.add('pg'); const Q0 = EX[r.id], tk = Math.min(st.take || 4, Q0.length), k0 = turnNo('x' + r.id) * tk, Q = [...(r.id === 'x6' ? redo() : []), ...Array.from({ length: tk }, (_, i) => Q0[(k0 + i) % Q0.length])].slice(0, tk), n0 = Q.length, low = []; let got = 0; step1(0, n0);
    for (let k = 0; k < Q.length; k++) {
      step1(k, Q.length); const x = Q[k], again = k >= n0, o = await (x.zh ? zh1(x) : x.ord ? ord1(x, again) : x.lnk ? lnk1(x) : pick1(x, again)); if (!o) return;
      if (!again) { got += o.miss ? Math.min(o.s, 2) : o.s; if (o.miss && !EYE()) low.push(x); if (k === n0 - 1) Q.push(...low); }
    }
    endR(r, sumStars(got / n0 / 3), low.length ? '没做对的都再练过了！' : r.id === 'o3' ? '句子全拼对了！' : '习题全做对了！');
  }
"""
r(old,new)
r("ænd'] };\n  let box = null","ænd'], we: ['我们', 'wiː'], have: ['有', 'hæv'], two: ['二；两个', 'tuː'], like: ['喜欢', 'laɪk'], play: ['玩', 'pleɪ'], boy: ['男孩', 'bɔɪ'], girl: ['女孩', 'ɡɜːl'], students: ['学生们', 'ˈstjuːdnts'], usa: ['美国', 'ˌjuː es ˈeɪ'], can: ['能，会', 'kæn'], 'let\\'s': ['让我们，我们……吧', 'lets'], she: ['她', 'ʃiː'], he: ['他', 'hiː'], cat: ['猫', 'kæt'], hat: ['帽子', 'hæt'], dad: ['爸爸', 'dæd'], date: ['日期', 'deɪt'], hate: ['讨厌', 'heɪt'] };\n  let box = null")
r("x = t === 'UK' ? 'the UK' : t; box.classList","x = /^(UK|USA)$/.test(t) ? 'the ' + t : t; box.classList")
r("<b>${esc(t === 'UK' ? 'the UK' : t)}</b>","<b>${esc(/^(UK|USA)$/.test(t) ? 'the ' + t : t)}</b>")
# 题库
r("  const kpOf = id =>","""  // 听对话选一选：[对话, 问题, 正确, 另外两个, 解释, 选对后读的那句, 谁说的]
  const TQ = (tq, q, key, no, ex, a, who) => ({ tq, q, key, no, ex, a, who, ear: 1, up: '1' }), kq = (k, i = 0) => (([z, q, a, no, ex, who, full]) => ({ z, q, a, no, ex, who, full }))(K[k][i]), sq = i => SENT[i], LK = LNK[0];
  const fl = (z, q, a, no, ex, who = '', full) => ({ z, q, a, no, ex, who, full }), od = (z, en, who = '') => ({ ord: [z, en, who] }), zs = (z, en, who = '') => ({ zh: [z, en, who] });
  // 第 2、3 课的题
  const N = {
    usa: fl('我来自美国。', 'I\\'m from _.', 'the USA', ['USA', 'the UK', 'a USA'], '美国要说 the USA，前面的 the 不能丢。', B), can: fl('他来自加拿大。', 'He is from _.', 'Canada', ['the Canada', 'China', 'the USA'], 'Canada 前面不用加 the。'),
    tea: fl('她是一位老师。', 'She is a _.', 'teacher', ['student', 'friend', 'boy'], 'teacher 是老师，student 是学生。'), stu: fl('我是一名学生。', 'I\\'m a _.', 'student', ['teacher', 'students', 'girl'], '一名学生，用 a student，后面不加 s。', B),
    day: fl('今天我们有两位新朋友。', 'We have two new friends _.', 'today', ['too', 'here', 'about'], 'today 是今天。'), two: fl('今天我们有两位新朋友。', 'We have two new _ today.', 'friends', ['friend', 'student', 'teacher'], '两位朋友，friend 后面要加 s。'),
    boy: fl('一个来自中国的男孩，一个来自英国的女孩。', 'A boy _ China, a girl from the UK.', 'from', ['about', 'to', 'and'], '来自哪里，用 from。', B), like: fl('我们是朋友，我们喜欢一起玩。', 'We are friends. We _ to play.', 'like', ['are', 'have', 'make'], 'like 是喜欢，like to play 就是喜欢玩。'),
    cake: fl('我会做蛋糕。', 'I can make a _.', 'cake', ['game', 'name', 'cat'], 'cake 是蛋糕，game 是游戏。'), make: fl('我会做蛋糕。', 'I can _ a cake.', 'make', ['play', 'like', 'name'], 'make 是做，做蛋糕说 make a cake。'),
    game: fl('我们来玩游戏吧。', 'Let\\'s play a _.', 'game', ['cake', 'name', 'make'], 'game 是游戏，play a game 就是玩游戏。'), name: fl('我喜欢我的名字。', 'I like my _.', 'name', ['game', 'cake', 'friend'], 'name 是名字。'),
    e: fl('name 里，哪个字母不出声？', 'name：_', '最后的 e', ['开头的 n', '中间的 a', '中间的 m'], 'a-e 里，最后的 e 不出声，它让 a 读字母名的音。', '', 'I like my name.')
  };
  const pickW = (w, no, ex) => TQ([['', w]], '听一听，是哪个单词？', w, no, ex, w, '');
  const H = {
    two: TQ([['', 'We have two new friends today.']], '听一听，来了几位新朋友？', '两位', ['一位', '三位'], 'two 是二，two new friends 是两位新朋友。', 'We have two new friends today.', ''), amy: TQ([[B, 'Hi! I\\'m Amy. I\\'m from the UK.']], '听一听，Amy 来自哪个国家？', '英国', ['美国', '加拿大'], 'the UK 是英国，the USA 才是美国。', 'Hi! I\\'m Amy. I\\'m from the UK.', B),
    stu: TQ([['', 'Students from Canada and the USA.']], '听一听，学生们来自哪里？', '加拿大和美国', ['中国和英国', '加拿大和英国'], 'Canada 是加拿大，the USA 是美国。', 'Students from Canada and the USA.', ''), boy: TQ([[B, 'A boy from China, a girl from the UK.']], '听一听，谁来自中国？', '男孩', ['女孩', '老师'], 'A boy from China 是来自中国的男孩。', 'A boy from China, a girl from the UK.', B),
    cake: pickW('cake', ['cat', 'game'], 'cake 最后有不出声的 e，a 读字母名的音。'), date: pickW('date', ['dad', 'hat'], 'date 最后有不出声的 e，a 读字母名的音。'), hat: pickW('hat', ['hate', 'date'], 'hat 最后没有 e，a 读短短的音。')
  };
  const Hname = TQ([[A, 'What\\'s your name?'], [B, 'My name\\'s Amy Green.']], '听对话，她叫什么名字？', '埃米·格林', ['张鹏', '李明'], 'My name\\'s 后面就是名字，Amy Green 是埃米·格林。', 'My name\\'s Amy Green.', B), Hold = TQ([[A, 'How old are you?'], [B, 'I\\'m nine.']], '听对话，她几岁了？', '九岁', ['八岁', '十岁'], 'nine 是九。', 'I\\'m nine.', B), Hnew = TQ([[B, 'I\\'m new here.'], [A, 'Me too!']], '听对话，谁是新来的？', '两个人都是', ['只有张鹏', '只有 Amy'], 'Me too! 是“我也是”，所以两个人都是新来的。', 'Me too!', A), Hshan = TQ([[B, 'What about you?'], [A, 'I\\'m from Shandong, China.']], '听对话，张鹏来自哪里？', '中国山东', ['英国', '中国北京'], 'Shandong, China 是中国山东。', 'I\\'m from Shandong, China.', A);
  const EX = {
    o3: [od('你来自哪里？', 'Where are you from?', A), od('今天我们有两位新朋友。', 'We have two new friends today.'), od('我来自中国山东。', 'I\\'m from Shandong, China.', A), od('我会做蛋糕。', 'I can make a cake.'), od('你叫什么名字？', 'What\\'s your name?', A), od('我们来玩游戏吧。', 'Let\\'s play a game.'), od('你几岁了？', 'How old are you?', A), od('她是一位老师。', 'She is a teacher.')],
    x4: [kq('uk'), ANS[1], N.tea, H.two, { ord: sq(5) }, ANS[3], N.cake, kq('from'), N.can, ANS[0], H.cake, kq('whats'), od('我喜欢我的名字。', 'I like my name.'), N.day, REV[1], Hname, kq('im'), N.game, ANS[4], kq('old'), H.stu, N.like, kq('names'), REV[0]],
    x5: [N.usa, REV[2], kq('about'), zs('我会做蛋糕。', 'I can make a cake.'), H.date, { lnk: LK, pair: LK[0] }, N.stu, ANS[5], kq('place'), N.make, Hold, zs('我来自美国。', 'I\\'m from the USA.', B), kq('where'), REV[3], N.two, H.amy, kq('amy'), { zh: sq(3) }, N.e, ANS[2], kq('too', 1), Hshan, N.name, { zh: sq(9) }],
    x6: [kq('uk2'), H.hat, REV[4], N.boy, { zh: sq(5) }, ANS[6], kq('full'), H.boy, kq('zp'), REV[5], zs('她是一位老师。', 'She is a teacher.'), kq('where', 1), Hnew, kq('full', 1), kq('old', 1), { zh: sq(2) }, kq('from', 1), kq('full', 2), kq('too'), kq('lip'), kq('about', 1), { ord: sq(8) }]
  };
  // 做这道题最后读的是哪一句，成绩单也按这一句记
  const enOfQ = x => x.zh?.[1] || x.ord?.[1] || x.pair?.[1] || (x.tq ? x.a : x.rev ? x.up : x.up ? x.a : x.full || x.q.replace('_', x.a));
  // 第 6 天：前两天选错的先练，不够再用新题
  const redo = () => { const bad = ['a4x', 'a5x'].flatMap(k => D[`s_${u.id}-${l.id}-${k}`]?.lg || []).filter(y => y[2] === false).map(y => y[0]); return [...EX.x4, ...EX.x5].filter((x, i, a) => bad.includes(enOfQ(x)) && a.findIndex(z => enOfQ(z) === enOfQ(x)) === i); };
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
# 家长预览的面板：左边选第几天，右边看这天练哪个板块、用什么练法
r(seg("  el.innerHTML = `<div class=\"mp1\"><header><h2>家长预览</h2>","  mapEl.append(el); const shut = () => el.remove(); $('.wx', el).onclick = shut;\n  el.onclick = e => { if (e.target === el) return shut(); const b = e.target.closest('[data-d]')"),r"""  const days = [...new Set(S.map(s => s.day))], sum = (a, k) => Math.round(a.reduce((x, s) => x + s[k], 0)); let d0 = eyeDay && days.includes(eyeDay) ? eyeDay : days[0];
  el.innerHTML = `<div class="mp1"><header><h2>家长预览</h2><button type="button" class="wx" aria-label="关闭"><svg viewBox="0 0 24 24"><path d="M5.5 5.5l13 13M18.5 5.5l-13 13"/></svg></button></header><p>看看孩子每天练什么、听听声音。<b>不用说话，不开麦克风，</b>不记分，也不影响孩子的打卡记录。</p><div class="eyw"><div class="eyd" role="group" aria-label="选哪一天">${days.map(d => `<button type="button" data-d="${d}">第 ${d} 天</button>`).join('')}</div><div class="eyi"></div></div></div>`;
  const pick = d => {
    d0 = eyeDay = d; el.querySelectorAll('.eyd [data-d]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.d === d)); const L = S.filter(s => s.day === d), row = s => `<li><b>${esc(s.brd)}</b><span>${esc(s.how)}</span><i>${s.cnt} 道</i></li>`;
    $('.eyi', el).innerHTML = (L[0].sec ? `<h3>第 ${d} 天<small>${sum(L, 'cnt')} 道，约 ${sum(L, 'min')} 分钟</small></h3>${[['b', '基础练习'], ['x', '同步习题']].map(([k, n]) => { const a = L.filter(s => s.sec === k); return a.length ? `<h4 class="e${k}">${n}</h4><ul>${a.map(row).join('')}</ul>` : ''; }).join('')}` : `<h3>第 ${d} 天<small>约 ${sum(L, 'min')} 分钟</small></h3><ul>${L.map(s => `<li><b>${esc(s.title)}</b></li>`).join('')}</ul>`) + '<button type="button" class="cbtn" id="eyo">看这一天</button>';
  };
  pick(d0);
""")
r("if (e.target === el) return shut(); const b = e.target.closest('[data-d]'); if (!b) return; shut(); eyeRun(u, S.filter(s => s.day === +b.dataset.d)","if (e.target === el) return shut(); const b = e.target.closest('[data-d]'); if (b) return pick(+b.dataset.d); if (!e.target.closest('#eyo')) return; shut(); eyeRun(u, S.filter(s => s.day === d0)")
r("function eyePanel(u) {","let eyeDay = 0;\nfunction eyePanel(u) {")
r("// 家长预览：第 1 课四天的打卡随便看","// 家长预览：每一天的打卡随便看")
CSS="""
/* 21. 基础练习、同步习题 */
.ckin .ckt:has(small){display:block;line-height:1.15}.ckin .ckt small{display:block;font-size:18px;line-height:1.2;font-weight:500;color:var(--ck)}
.eyp .mp1{width:min(980px,96vw);max-width:none}.eyw{display:grid;grid-template-columns:150px 1fr;gap:20px;margin-top:10px;min-height:420px}.eyd{display:grid;gap:8px;align-content:start}
.eyd button{min-height:44px;border:1.5px solid var(--ck-line,#e4ddd0);border-radius:14px;background:#fff;font:500 19px/1.2 var(--ui,system-ui);color:#1f2230;cursor:pointer}.eyd button[aria-pressed=true]{background:#6b3fb8;border-color:#6b3fb8;color:#fff}
.eyi{display:flex;flex-direction:column;font-family:var(--ui,system-ui)}.eyi h3{margin:0;font-size:25px}.eyi h3 small{margin-left:14px;font-size:19px;font-weight:400;color:#6b6a75}.eyi h4{align-self:flex-start;margin:10px 0 2px;padding:2px 12px;border-radius:10px;font-size:18px;font-weight:500;background:#efe8fb;color:#5b34a8}.eyi h4.ex{background:#fdeccb;color:#8a5200}
.eyi ul{margin:0;padding:0;list-style:none}.eyi li{display:grid;grid-template-columns:190px 1fr auto;gap:12px;padding:5px 4px;border-bottom:1px solid #eee7da;font-size:19px;line-height:1.35}.eyi li b{font-weight:600}.eyi li i{font-style:normal;color:#6b6a75}.eyi .cbtn{margin:auto 0 0 auto}
@media(max-width:700px){.eyw{grid-template-columns:1fr}.eyd{grid-template-columns:repeat(4,1fr)}.eyi li{grid-template-columns:1fr auto}.eyi li span{grid-column:1;grid-row:2}}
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
open(S+'r32.py','w',encoding='utf8').write('R='+ascii(R)+"\nCSS="+ascii(CSS)+"\n")
