import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
import re,json
S=HERE+''
g=open(S+'gen33.py',encoding='utf8').read()
def e(a,b,n=1):
    global g
    assert g.count(a)==n,(g.count(a),a[:110]); g=g.replace(a,b)
e('r(line("    { id: \'dl\', type:','''DAYS=[
 st(1,'w','quiz',N,'单词跟读',10,'第 1、2 课的 10 个单词，听一个，读一个',3,wd(('fol',W1+' '+W2))),
 st(1,'t','talk',T,'跟读',6,RR,2,"pg: 4, "+tk('f')),
 st(1,'v','talk',V,'跟读',3,'小调查的三个问句，听一句，读一句',1,"pg: 4, "+tk('v3')),
 st(1,'n','talk',LN,'跟读',2,RR,0.5,"pg: 5, "+tk('l2')),
 st(1,'c','talk',C,'跟读',6,'课本第 3 页的歌谣，跟着读',1.5,"pg: 3, "+tk('ch'))]
r(line("    { id: 'dl', type:''')
e("第一单元 7 课合在一起，挂在第 1 课上，连着打 10 天：A 是第 1 到 6 天，B 是第 4 到 8 天，C 是第 9、10 天；视频还是一课一课看","第一单元一周学完，连着打 7 天，都挂在第 1 课上；视频还是一课一课看。现在先做好第 1 天（第 1、2 课）")
e("第一单元 A、B、C 合起来，连着打 10 天","第一单元连着打 7 天，先做第 1 天")
e("// 别的课只留视频、提问、做海报和自我检查，练习都在这 10 天的打卡里","// 第 2 课只留视频和提问，练习并进第 1 天的打卡")
e("u.lessons.slice(1).forEach(x => { x.in = 'l1'","u.lessons.slice(1, 2).forEach(x => { x.in = 'l1'")
e("  l.grp = '打卡';","  l.grp = '打卡'; l.steps = l.steps.filter(s => s.id !== 'mx' && s.id !== 'qz');")
e("照第一单元的 10 天练","照第一单元的打卡练")
e("lf: { s: '跟读', n: '跟读', me: 'all', set: LN }","l2: { s: '跟读', n: '跟读', me: 'all', set: LN.slice(0, 2) }, v3: { s: '跟读', n: '跟读', me: 'all', set: SV.slice(0, 3) }, lf: { s: '跟读', n: '跟读', me: 'all', set: LN }")
# 预览：只列已经做好的天
e("const days = [...new Set(S.map(s => s.day))], sum","const days = [...new Set(S.map(s => s.day))], sum")
e("""'<button type="button" class="cbtn" id="eyo">看这一天</button>'""","""(days.at(-1) < 7 ? '<p class="eyn">后面几天做好以后，会接着放在这里。</p>' : '') + '<button type="button" class="cbtn" id="eyo">看这一天</button>'""")
e(".eyi .cbtn{margin:auto 0 0 auto}",".eyi .cbtn{margin:auto 0 0 auto}.eyi .eyn{margin:14px 0 0;font-size:18px;color:#6b6a75}")
# 没录好的原音
e("<span>${esc(s.how)}</span><i>","<span>${esc(s.how)}${s.pg ? `<small>课本第 ${s.pg} 页</small>` : ''}</span><i>")
e(".eyi .eyn{",".eyi li small{margin-left:16px;font-size:17px;color:#6b6a75}.eyi .eyn{")
L=open('/Users/yulan/测试/三下预习/英语打卡新录/录音清单-第2批.txt',encoding='utf8').read()
P={}
for num,who,t in re.findall(r'^(d\d+)［(.+?)］：(.+)$',L,re.M): P[t.rstrip('.').lower()]=num
js=json.dumps(P,ensure_ascii=False)
g+='''
'''
i=g.index("# ---------- 单词 ----------")
g=g[:i]+r'''# 跟读单词：the USA 也带 the；一天打完了说清楚
r("const t0 = (w.en === 'UK' ? 'the UK' : w.en) + '.', play = () => duoSay(REC.has(t0) ? t0 : w.en)","const t0 = enTh(w) + '.', play = () => duoSay(REC.has(t0) || lackOf(t0) ? t0 : w.en)")
r("n.done ? PV?.re ? '再练完成' : '这一课全部学会了。'","n.done ? PV?.re ? '再练完成' : st.sec ? `第 ${st.lay} 天的打卡全部完成` : '这一课全部学会了。'")
# 今天是合在一起的打卡，就不再加别的新课
r("min += m; n++;","min += m; n = l.grp ? NEW_MAX : n + 1;")
r("filter(x => x === today()).length < NEW_MAX && nextNew(u), tested","filter(x => x === today()).length < NEW_MAX && !u.lessons.some(x => x.grp && srsOf(u).ld[x.id] === today()) && nextNew(u), tested")
r("<div><i>复习</i>${[1, 2, 3, 4].map(b => `<button type=\"button\" data-rv=\"${l.id}:${b}\">${ico('rv')}${NTH[b]}</button>`).join('')}","<div><i>${l.grp || l.in ? '提问' : '复习'}</i>${l.grp || l.in ? '' : [1, 2, 3, 4].map(b => `<button type=\"button\" data-rv=\"${l.id}:${b}\">${ico('rv')}${NTH[b]}</button>`).join('')}")
'''+g[i:]
i=g.index("# ---------- 单词 ----------")
g=g[:i]+'''r("S = laySteps(l).filter(s => s.type !== 'sheet'), el","S = laySteps(l).filter(s => s.sec || s.type !== 'sheet' && !l.steps.some(x => x.sec)), el")
'''+g[i:]
i=g.index("# ---------- 单词 ----------")
g=g[:i]+'''# 等 Gemini 录的句子：不用别的声音代替，写明编号，过一会儿往下走；录音放进来就自动念
r("async function duoSay0(t, rate = 1) {","const LACK = '''+js.replace('\\','\\\\').replace('"','\\"')+''';\\nconst lackOf = t => ckKey(t) ? '' : plainUI() && LACK[bareT(t).replace(/[\\u200b\\u200d]/g, '').replace(/[.!?]$/, '').toLowerCase()] || '';\\nfunction lackTip(n) { const p = [...document.querySelectorAll('.walk.ckin')].pop(); if (!p) return; p.querySelector('.lack')?.remove(); p.insertAdjacentHTML('beforeend', `<p class=\\"lack\\" role=\\"status\\">这一句的原音还没录好（${n}）</p>`); const e = p.lastElementChild; setTimeout(() => e.remove(), 2600); }\\nasync function duoSay0(t, rate = 1) {")
r("const ck = ckKey(t), rec = async","const lk = lackOf(t); if (lk) { lackTip(lk); await new Promise(r => setTimeout(r, 1200)); if (tok !== sayTok) return false; sayOk = true; return true; }\\n  const ck = ckKey(t), rec = async")
'''+g[i:]
e(".eyp .mp1{width:min(980px,96vw)",".walk .lack{position:absolute;left:50%;top:86px;transform:translateX(-50%);z-index:5;margin:0;padding:6px 18px;border-radius:12px;background:#fdeccb;color:#7a4800;font:500 18px/1.4 var(--ui,system-ui);white-space:nowrap}\n.eyp .mp1{width:min(980px,96vw)")
g=g.replace("open(S+'r33.py'","open(S+'r34.py'")
open(S+'gen34.py','w',encoding='utf8').write(g)
