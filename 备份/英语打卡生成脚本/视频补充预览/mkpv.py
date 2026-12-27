import sys,re,json,base64,os
sys.path.insert(0,os.getcwd()); import vol
P='/Users/yulan/测试/三下预习/'; O=P+'shikan-yingyu-shipin.html'
def strip(b): return b[10+(b[6]<<21|b[7]<<14|b[8]<<7|b[9]):] if b[:3]==b'ID3' else b
def gain(b,k,fl):
    b=bytearray(b)
    for i in range(0,len(b),fl):
        assert b[i]==0xff and b[i+1]==0xf3; v=int.from_bytes(b[i+4:i+13],'big'); g=(v>>34)&255
        if g: assert 0<g+k<256; v+=k<<34
        b[i+4:i+13]=v.to_bytes(9,'big')
    return bytes(b)
USE={'d16':'China.','d25':"I'm nine.",'d27':"Hi! I'm Amy. I'm from the UK.",'d28':'A boy from China, a girl from the UK.','d32':'We are friends. We like to play.','d33':'Students from Canada and the USA.','d31':'We have two new friends today.','d39':'Canada.','d40':'the USA.','d41':'today.','d42':'teacher.','d43':'student.','d34':'I can make a cake.','d35':"Let's play a game.",'d36':'I like my name.','d44':'cake.','d45':'make.','d46':'game.','d47':'cat.','d48':'hat.','d49':'dad.','d50':'date.','d51':'hate.'}
A={}
for d,t in USE.items():
    b=strip(open(P+f'英语打卡新录/{d}.mp3','rb').read()); b=b[192:]; fl={0x64:144,0x84:192}[b[2]&0xfc]; assert len(b)%fl==0,(d,len(b),fl)
    l,pk,_=vol.lev(b); k=round((-15-l)/1.5)
    while k>0 and pk+k*1.5>-.8:k-=1
    if k:b=gain(b,k,fl)
    print(d,l,pk,k); A[t]=['data:audio/mpeg;base64,'+base64.b64encode(b).decode(),len(b)//fl*24]
for m in re.finditer(r'^(v\d+)［汤圆］：(.*)$',open(P+'英语第1课-视频待录清单.txt',encoding='utf-8').read(),re.M):
    if not os.path.exists(P+f'英语视频新录/{m[1]}.mp3'): print('还没录',m[1]); continue
    b=strip(open(P+f'英语视频新录/{m[1]}.mp3','rb').read()); b=b[192:]; fl={0x64:144,0x84:192}[b[2]&0xfc]; assert len(b)%fl==0,m[1]; assert m[2] not in A
    A[m[2]]=['data:audio/mpeg;base64,'+base64.b64encode(b).decode(),len(b)//fl*24]
# the UK：老录音剪掉开头的“意思是英国”，因为前面 v43 已经说了
b=open(P+'新界面预览/voice/en/en1-w1-e92ffd-gemini.mp3','rb').read()[341136:341136+34128][76*144:]; assert b[:2]==b'\xff\xf3'
A['两个字母都要大写，一个一个读。']=['data:audio/mpeg;base64,'+base64.b64encode(b).decode(),len(b)//144*24]
# 单独的音：剪掉开头辅音后面多出来的“呃”，停顿收短；/æ/ 从 dad 里剪出来（snd.py）
KT={l[1]:l[2] for l in re.finditer(r'^(v\d+)［汤圆］：(.*)$',open(P+'英语第1课-视频待录清单.txt',encoding='utf-8').read(),re.M)}
for k,t in json.load(open('m4a/T.json')).items(): A[KT['v'+k]]=['data:audio/mp4;base64,'+base64.b64encode(open(f'm4a/e{k}.m4a','rb').read()).decode(),t[-1]]
PT=json.load(open('m4a/P.json',encoding='utf-8')); PW=json.load(open(P+'英语音库/单词拆法.json',encoding='utf-8'))['words']
MA=lambda f:'data:audio/mp4;base64,'+base64.b64encode(open(f,'rb').read()).decode()
for k,o in PT.items(): A[o['k']]=[MA(f'm4a/p-{k}.m4a'),o['d']]
A['第三组。']=[MA('m4a/third.m4a'),950]
SJ=lambda f:__import__('wave').open(f'py/yk_{f}.wav').getnframes()//24
for k,f in (('eɪk','eik'),('æ','ae'),('eɪ','ei')): A[f'/{k}/']=[MA(P+f'英语音库/{f}.m4a'),SJ(f)]
for x in PW['teacher']: A['/'+x[1]+'/']=[MA(P+f'英语音库/{x[2]}.m4a'),SJ(x[2])]
def cut(i,a,z):  # 去掉第 a 到 z 毫秒（都在停顿里剪）
    b=strip(open(P+f'英语视频新录/{i}.mp3','rb').read())[192:]; b=b[:a//24*144]+b[z//24*144:]; return ['data:audio/mpeg;base64,'+base64.b64encode(b).decode(),len(b)//144*24]
A['打开课本第六页（不用了）。先看红色的字母，前面一个 a，末尾一个 e，它们合起来有一个规律。']=cut('v15',1704,3504)
A['翻到课本第五页，还有一首歌谣。拍着手，一句一句跟着读。']=cut('v13',0,744)
h=open(P+'shikan.html',encoding='utf-8').read()
def rep(a,b,n=1):
    global h; assert h.count(a)==n,(a[:60],h.count(a)); h=h.replace(a,b)
rep("bk.querySelectorAll('i').forEach(x => x.remove())","bk.querySelectorAll('i,.wrt').forEach(x => x.remove())")
# 刷新后记住上次选的倍速（预览页的存储只在内存里，所以记在这个标签页的 window.name）
rep("let vRate = 1; window.YUXI_RATE = 1;","let vRate = RATES.find(r => window.name === 'pv-rate=' + r) || 1; window.YUXI_RATE = vRate;")
rep("rate = vRate = window.YUXI_RATE = +e.target.value;","rate = vRate = window.YUXI_RATE = +e.target.value; window.name = 'pv-rate=' + vRate;")
# 一打开就是 1.75 倍时，不要先判成“只出字幕”，预览页的录音都在
rep("lessonSource = rate > 1.5 && !recd ? { mode: 'captions' } : null;","lessonSource = null;")
# 不自动打开打卡；直接停在第 1 课
i=h.index("addEventListener('load',()=>setTimeout(()=>{const u=UNITS.find"); j=h.index('\n',i); h=h[:i]+h[j+1:]
rep("history.replaceState(null,'','#en1-map')","history.replaceState(null,'','#en1')")
# 饺子没有台词就收起来；两句台词中间隔 3 屏以内不收，免得画面来回变大小
rep("const duoV = shots.some(s => s.say?.some(x => PRE.test(x))),","const jzAt = shots.map((s, i) => s.say?.some(isJ) ? i : -1).filter(i => i >= 0), duoAt = i => jzAt.includes(i) || jzAt.some((x, n) => x < i && jzAt[n + 1] > i && jzAt[n + 1] - x <= 3), duoV = jzAt.length > 0,")
rep("const s = shots[i]; over = false; if ((s.q || s.wait) && menu.hidden) ctl(false);","const s = shots[i]; over = false; if (duoV) { const d = duoAt(i); if (stage.classList.contains('duo') !== d) { stage.classList.toggle('duo', d); shown = null; } } if ((s.q || s.wait) && menu.hidden) ctl(false);")
rep('<title>打卡新画面试看</title>','<title>英语第 1 课视频讲解预览</title>')
a=h.index("'en1-w1': ["); b=h.index("'en1-p5': [",a); w=h[a:b]
def wr(x,y):
    global w; assert w.count(x)==1,x; w=w.replace(x,y)
wr("['这一课有四个词，都藏在今天的对话里。我来读，你也跟着读。']","['今天先学十个单词，学会了，再去看课文。我来读，你也跟着读。\\u200b']")
wr("{ t: 'ews', on: -1 }, ['今天","{ t: 'wl', ws: ['where', 'from', 'about', 'UK', 'China', 'Canada', 'USA', 'today', 'teacher', 'student'] }, ['今天")
wr("{ c: '四个词', f: 'happy' }), s: '这一课先认识 4 个核心单词，听熟了再学对话更轻松！'","{ c: 'New words', f: 'happy' }), s: '今天先学 10 个单词，学会了，再去看课文！'")
i=w.index("  { ...EN1W({ t: 'ews', on: -1 }, ['最后连起来"); w=w[:i]+open('w1add.js',encoding='utf-8').read(); h=h[:a]+w+h[b:]
rep("const EN1C = t =>","const EN1M = t => t + '\\u200b\\u200c', EN1N = (v, say, more) => ({ ...X(v, say, more), say: say.map(t => /[\\u200b\\u200c]$/.test(t) ? t : EN1M(t)) });\nconst EN1C = t =>")
rep("'前面读得轻，后面读得重。单独用的时候，意思是，大约。'","'前面读得轻，后面读得重。它的意思是，关于，也可以是，大约。\\u200b'")
i=h.index("['最后一句问的是年龄，意思是，你几岁了？']"); j=h.index('\n',i)
h=h[:j+1]+open('p4add.js',encoding='utf-8').read()+h[j+1:]
i=h.index("['学完了，就去对话练习里试试吧！']"); i0=h.rindex('EN1Y(',0,i); h=h[:i0]+'EN1N('+h[i0+5:i]+"['今天的课文讲完了，去打卡吧！']"+h[i+len("['学完了，就去对话练习里试试吧！']"):]
rep("      ews: v => `<div class=\"v-ews\">","      wc: v => { const w = enWords(u).find(x => x.en === v.w); return `<div class=\"v-ew\"><div class=\"p\">${wordPic(w)}</div><div><h4>${esc(enTh(w))}</h4><span>${esc(w.zh)}</span>${v.tip ? `<div class=\"tip\">${esc(v.tip)}</div>` : ''}</div></div>`; },\n      wl: v => `<div class=\"v-wl\">${v.ws.map(n => enWords(u).find(x => x.en === n)).map(w => `<div data-f><div class=\"p\">${wordPic(w)}</div><b>${esc(enTh(w))}</b><span>${w.en === 'teacher' ? '老师' : esc(w.zh.split(/[，；]/)[0])}</span></div>`).join('')}${EN1L(v)}</div>`,\n      ews: v => `<div class=\"v-ews\">")
a=h.index("'en1-p4': ["); b=h.index("'en1-w1': [",a); w=h[a:b]
for x,y in (("c: '听对话'","c: 'Let\\'s talk'"),("c: '采访家里人'","c: 'Do a survey'"),("c: '介绍新朋友'","c: 'Let\\'s learn'"),("c: '歌谣'","c: 'Listen and chant · Page 3'"),("head: '问年龄，答年龄'","head: 'Do a survey'")):
    assert w.count(x)==1,x; w=w.replace(x,y)
for x in ('问名字，答名字','问家乡，答家乡','三个缩写','本课小结'):
    assert "c: '%s', "%x in w,x; w=w.replace("c: '%s', "%x,''); w=w.replace("{ c: '%s' }"%x,'{}')
i=w.index("['今天的课文讲完了"); i=w.rindex('  EN1N(',0,i); ch5=open('ch5new.js',encoding='utf-8').read().replace('最后翻到课本第五页','翻到课本第五页'); w=w[:i]+ch5
# 小结挪到最后，Let's spell 接在歌谣后面，整段只有一个结尾
q=w.index("['本课小结！"); q0=w.rindex('\n  EN1Y(',0,q); q1=w.index('\n  EN1Y(',q); e4=w[q0+1:q1]; w=w[:q0]+w[q1:]
y=e4.index("['本课小结！"); z=e4.index('], {',y); e4=e4[:y]+re.sub(r"(?<=[。])'",r"\\u200b'",e4[y:z])+", '今天的课文讲完了，去打卡吧！'"+e4[z:]; e4='  EN1N('+e4[7:]
sp=open('p6n.js',encoding='utf-8').read(); sp=sp[sp.index('\n')+1:sp.rindex('\n],')]
for x,y in ((", '今天的拼读讲完了，去打卡吧！'",""),): assert sp.count(x)==1,x; sp=sp.replace(x,y)
w=w.rstrip()+'\n'+sp+',\n'+e4.rstrip().rstrip(',')+'\n],\n'; h=h[:a]+w+h[b:]
a=h.index("'en1-p6': ["); b=h.index("'en1-p7': [",a); h=h[:a]+open('p6n.js',encoding='utf-8').read()+h[b:]
k='UNITS.forEach(u => u.lessons.forEach(l => [...(l.data || [])'
rep(k,"""{ const L = UNITS.find(x => x.id === 'en1').lessons[0], s = id => L.steps.find(x => x.id === id); L.title = 'Part A'; Object.assign(s('vw'), { name: 'New words', title: 'New words' }); Object.assign(s('v'), { name: 'Let\\'s talk, Let\\'s learn & Let\\'s spell', title: 'Let\\'s talk, Let\\'s learn & Let\\'s spell' }); }
"""+k)
rep("<section><h1>${esc(u.theme)}</h1>${L.length ? L.map(a =>","<section><h1>${u.id === 'en1' ? 'Unit 1　' : ''}${esc(u.theme)}</h1>${u.id === 'en1' && !ext ? ptHTML(u) : L.length ? L.map(a =>")
rep("  app.querySelectorAll('[data-les]').forEach(e => { const l = u.lessons","  if (u.id === 'en1' && !ext) return ptWire(u);\n  app.querySelectorAll('[data-les]').forEach(e => { const l = u.lessons")
rep("const exName = (p, x) =>",open('pt.js',encoding='utf-8').read()+"const exName = (p, x) =>")
add="""// 预览页专用：没录的句子只出字幕，照字数停一会儿
(() => { const M = '\\u200b\\u200c', Z = /[\\u200b\\u200c]+$/, B = t => t.replace(/^(Amy|饺子)：/, ''), AUD = window.PV_AUD, isN = t => t.endsWith(M) || false, got = t => isN(t) && AUD[B(t).replace(Z, '')], mine = t => /^（你来[读写想]）/.test(t), o = { has: REC.has, ms: REC.ms, play: REC.play, stop: REC.stop, pause: REC.pause, resume: REC.resume, rate: REC.rate }, a = new Audio();
  let c = null, held = false, tag = null; const est = t => mine(t) ? (/）长/.test(t) ? 10000 : /自己拼|口诀/.test(t) ? 4000 : t[3] === '想' ? 4000 : t[3] === '写' ? 2600 : 2000) : [...t.replace(Z, '')].length * 230 + 500, show = y => { const s = document.querySelector('#vs'); if (!s) return; tag = s.querySelector('.pvt') || s.appendChild(Object.assign(document.createElement('div'), { className: 'pvt', textContent: '这一句没有录音' })); tag.hidden = !y; };
  const end = ok => { const x = c; c = null; if (!x) return; clearInterval(x.tm); a.onended = a.onerror = null; a.pause(); show(false); x.res(ok); };
  Object.assign(REC, { has: t => isN(t) || o.has(t), ms: t => isN(t) ? (got(t)?.[1] || est(t)) : o.ms(t),
    play(t, rate, on) { if (!isN(t)) { end(false); return o.play(t, rate, on); } o.stop(); end(false); held = false; const g = got(t); show(!g && !mine(t));
      return new Promise(res => { const me = c = { res, lack: !g }; let p = 0, w = performance.now(); if (g) { a.onended = () => end(true); a.onerror = () => end(true); a.src = g[0]; a.playbackRate = a.defaultPlaybackRate = rate; a.play().catch(() => { if (c === me) end(true); }); }
        me.tm = setInterval(() => { const n = performance.now(); if (g) { if (!a.paused) on(a.currentTime * 1000); } else { if (!held) p += (n - w) * rate; window.EN1F?.pos(p); if (p >= est(t)) end(true); } w = n; }, 60); }); },
    stop() { end(false); o.stop(); }, pause() { if (c) { held = true; a.pause(); } else o.pause(); }, resume() { if (c) { held = false; if (!c.lack) a.play(); } else return o.resume(); }, rate(r) { a.playbackRate = a.defaultPlaybackRate = r; o.rate(r); } });
})();
"""
k='// 看视频和朗读共用的声音选择。'; rep(k,add+k)
css="""<style>.v-ph{position:absolute;inset:0;display:grid;place-items:center;padding:1cqh 2cqw 12cqh}.vpr{display:flex;gap:4cqw;justify-content:center;align-items:center;width:100%}.vpw{display:grid;justify-items:center;gap:1cqh}.vpw .p{--mh:27cqh;height:27cqh;width:36cqw;display:grid;place-items:center}.vpl{display:flex;align-items:flex-start}.vpl b{font:700 min(14cqw,22cqh)/1.1 system-ui!important;font-feature-settings:'ss07'!important;color:#37414a;padding:0 .06em;border-radius:.14em;display:grid;justify-items:center}.v-ph.vp2 .vpr{gap:2cqw}.v-ph.vp2 .vpw{flex:1 1 0;min-width:0}.v-ph.vp2 .vpw .p{width:100%}.v-ph.vp2 .vpl b{font-size:min(10cqw,20cqh)!important}.v-ph.vp2 .vpl small{font-size:max(16px,min(2.6cqw,5cqh))}.vpl b.a{color:#d9261c}.vpl b.e{color:#8d959c}.vpl small{font:700 max(18px,min(3.6cqw,6.6cqh))/1.2 system-ui;white-space:nowrap}.vpl b.f-on{background:#ffe98a}.vpw>span{font:600 max(18px,min(3cqw,5.6cqh))/1.2 system-ui;color:#5b554d}.v-ph.quiz small{visibility:hidden}.v-sl{align-content:center;gap:2cqh}.v-sl:has(.kj){gap:1cqh}.v-sl:has(.kj) .vpl b{font-size:min(16cqw,28cqh)!important}.v-sl .vpl{gap:1.2cqw}.v-sl .vpl b{font-size:min(20cqw,38cqh)!important;position:relative}.v-sl .vpl small{font-size:max(20px,min(4cqw,7.4cqh))}.v-sl .slot{width:1em;height:1.12em;border:.4cqw dashed #7440c4;border-radius:.14em;box-sizing:border-box;place-items:center}.v-sl .slot i{font-style:normal;line-height:1;animation:sldrop .7s cubic-bezier(.3,1.4,.6,1) both .25s}@keyframes sldrop{from{transform:translateY(-1.3em);opacity:0}}.v-sl .hu svg{position:absolute;width:.36em;left:50%;transform:translateX(-50%);top:.03em}.kj{margin:0;display:flex;flex-wrap:wrap;justify-content:center;gap:0 .3em;font:700 max(22px,min(4.4cqw,8cqh))/1.4 system-ui;color:#37414a}.kj b{padding:0 .2em;border-radius:.3em}.kj b.f-on{background:#ffe98a}.vpy{position:absolute;bottom:2cqh;visibility:hidden;background:#1c7a37;color:#fff;border-radius:99px;padding:.35em 1.1em;font:700 max(18px,min(3cqw,5.6cqh))/1.2 system-ui}.vpy.f-on{visibility:visible}.v-the h4 i{font-style:normal;display:inline-block;padding:0 .12em;border-radius:.18em}.v-the [data-f]{visibility:hidden}.v-the [data-f].f-on{visibility:visible}.v-the h4 i.f-on{background:#ffe98a;box-shadow:0 0 0 .3cqw #f59e0b;color:#b3400a;animation:en1p .9s ease-in-out both}.v-wl{position:absolute;inset:0;display:grid;grid-template-columns:repeat(5,1fr);gap:2cqh 1.1cqw;padding:3cqh 1.8cqw;align-content:space-evenly}.v-wl>div{display:grid;align-content:center;justify-items:center;gap:.8cqh;text-align:center;border-radius:1.4cqw;padding:1cqh .4cqw;background:#eef6ff}.v-wl>div.f-on{background:#ffe98a;box-shadow:0 0 0 .3cqw #f59e0b;animation:en1p .9s ease-in-out both}.v-wl>div.f-off{opacity:.45}.v-wl .p{--mh:19cqh;width:100%;display:grid;place-items:center}.v-wl .p>svg{width:100%;height:auto;max-height:19cqh}.v-wl{grid-template-rows:repeat(2,minmax(0,1fr));align-content:stretch}.v-wl>div{grid-template-rows:minmax(0,1fr) auto auto;align-content:stretch;overflow:hidden}.v-wl .p{min-height:0;height:100%}.v-wl .p>svg{max-height:100%}.v-wl b{font:700 min(3cqw,6.4cqh)/1.1 Andika,system-ui;color:#7440c4}.v-wl span:last-child{font-size:max(16px,min(1.9cqw,4.6cqh));color:#5b554d}.pvt{position:absolute;right:1.5%;top:2%;z-index:3;background:#ff8f3a;color:#fff;font:700 18px/1 system-ui;padding:9px 14px;border-radius:99px}.pvt[hidden]{display:none}.ptl{display:none;gap:14px;padding:4px 20px 22px}.ls.on .ptl{display:grid}.pt{display:grid;grid-template-columns:minmax(0,38%) minmax(0,1fr) 60px;gap:20px;align-items:center;border:0;border-radius:24px;background:#fff;padding:14px 20px 14px 14px;text-align:left;color:#2b2723;font:inherit;cursor:pointer}.pt .im{display:block;aspect-ratio:2/1;border-radius:16px;overflow:hidden;background:#eef6ff}.pt .im>svg{width:100%;height:100%;display:block}.pt b{display:block;font:900 clamp(22px,2.3vw,30px)/1.2 var(--big);color:#6b3fb8}.pt ul{list-style:none;margin:8px 0 0;padding:0;display:grid;grid-template-columns:minmax(0,1fr);gap:3px}.pt li{display:flex;justify-content:space-between;gap:12px;font-size:17px;line-height:1.4}.pt li i{flex:none;font-style:normal;color:#6b645c;white-space:nowrap}.pt .s{display:block;margin-top:8px;font-size:16px;color:#6b645c}.pt .s em{font-style:normal;color:#b4530a;font-weight:700}.pt .pl{width:60px;height:60px;border-radius:50%;background:#7440c4;color:#fff;display:grid;place-items:center}.pt .pl .ico{width:30px;height:30px}.lt b small{font:500 18px var(--ui,system-ui);margin-left:14px;color:#6b645c}@media(max-width:700px){.pt{grid-template-columns:minmax(0,1fr) 52px}.pt .im{grid-column:1/-1}.pt .pl{width:52px;height:52px}.pt li{flex-wrap:wrap;gap:0 10px}.ls .lt{padding-block:12px}.lt b small{display:block;margin:2px 0 0;font-size:16px}}.vcover .vct{max-width:88vw}.vcover .vct span{white-space:normal}</style>
<script>window.PV_PY="""+json.dumps(PW,ensure_ascii=False)+""";window.PV_AUD="""+json.dumps(A,ensure_ascii=False)+"</script>\n"
# the UK 挪到黑板上，跟在 China 后面讲（和 China、Canada 一样指着国旗和地标），用已有录音
a=h.index("'en1-w1': ["); b=h.index('\n],',a); L=h[a:b].split('\n')
f=lambda t:[x for x in L if t in x]
u1,=f("t: 'ew', i: 3, tip"); u2,=f("t: 'ew', i: 3, ex"); u3,=f('哪一个是英国？')
for x in (u1,u2,u3): L.remove(x)
u1="  EN1N(G(5, p5a, [[.383, .157, .148, .188]], 'UK', '英国'), ['蓝色的米字旗和大本钟，这是英国。', 'UK.', 'UK.', '两个字母都要大写，一个一个读。', 'UK.'], { c: 'UK' }),"
u2="  EN1N({ t: 'th', w: 'UK', fl: [[[2600, [0]]], [[0, [0]]], [[0, [0, 1]]], [[0, [0, 1]]]] }, ['放进句子里，UK 前面要加 the，读 the UK。', 'the UK.\\u200c', 'I\\'m from the UK.\\u200c', 'I\\'m from the UK.\\u200c']),"
u3="  { q: EN1C('哪一个是英国？'), o: ['China', 'UK', 'Shandong'], a: 1, r: EN1C('答对了！'), w: EN1M('两个字母都大写。') },"
pass
c,=f("'China', '中国')"); j=L.index(c)+1; L[j:j]=[u1,u2,u3]; ns={}; exec(open('pyw.py',encoding='utf-8').read(),ns); P2,head,demo,end=(ns[k] for k in ('P2','head','demo','end'))
f=lambda t:[x for x in L if t in x]
for k in ('where','from','about'):
    x,=[y for y in L if f"c: '{k}' }})" in y]; y=x.replace(f"['{k}.', '{k}.', ",f"['{k}.', ").replace(f", '{k}.', '{k}.']","]"); assert len(y)<len(x)-20; L[L.index(x):L.index(x)+1]=[y,P2[k]]
for k in ('China','UK','Canada','USA','today','student'):
    x,=[y for y in L if f"c: '{k}' }})" in y]; L.insert(L.index(x)+1,P2[k])
x,=f("c: 'teacher' })"); L.remove(x); i=L.index(f('今天先学十个单词')[0])+1; L[i:i]=head+[x]+demo
i=L.index(f("c: 'New words 1–10'")[0]); L[i:i]=end
h=h[:a]+'\n'.join(L)+h[b:]
# 单词卡照课本写 UK、USA；the 单独亮出来。卡片裁到白边以内，不露黑板
rep("<b>${esc(enTh(w))}</b><span>${w.en === 'teacher'","<b>${esc(w.en)}</b><span>${w.en === 'teacher'")
PH=r"""      ph: v => { const K = { cat: ['小猫', [6, .125, .815, .14, .13]], dad: ['爸爸', [6, .522, .795, .13, .14]], cake: ['蛋糕', [6, .345, .82, .13, .115]], make: ['做', [6, .29, .333, .25, .157]], game: ['游戏', [6, .29, .333, .44, .157]], name: ['名字', [6, .69, .815, .16, .12]], Jake: ['杰克', [6, .29, .333, .25, .157]], Dave: ['戴夫', [6, .53, .335, .21, .155]] };
        return `<div class="v-ph${v.ws.length > 1 ? ' vp2' : ''}${v.quiz ? ' quiz' : ''}"><div class="vpr">${v.ws.map(w => `<div class="vpw"><div class="p">${crop(K[w][1], 'ph')}</div><div class="vpl">${[...w].map((c, i) => `<b data-f class="${i === 1 ? 'a' : i === 3 ? 'e' : ''}">${c}${i === 1 ? `<small>${w.length > 3 ? '/eɪ/' : '/æ/'}</small>` : i === 3 ? '<small>不出声</small>' : ''}</b>`).join('')}</div><span>${K[w][0]}</span></div>`).join('')}</div>${v.ws.length > 1 ? '' : '<div class="vpy" data-f>轮到你读</div>'}${EN1L(v)}</div>`; },
"""
PH+=open("pyv.js",encoding="utf-8").read()
PH+=r"""      sl: v => `<div class="v-ph v-sl"><div class="vpl"><b data-f class="a">a${v.hush ? '<small>/eɪ/</small>' : ''}</b><b data-f class="slot">${v.c ? `<i>${v.c}</i>` : ''}</b><b data-f class="e${v.hush ? ' hu' : ''}">e${v.hush ? '<small>不出声</small><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#ffe3b8" stroke="#8a5a2b" stroke-width="4"/><path d="M24 40q8-8 16 0M60 40q8-8 16 0" fill="none" stroke="#4a3626" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="66" r="7" fill="#b5533c"/><path d="M50 98V58" stroke="#f3b87f" stroke-width="14" stroke-linecap="round"/><path d="M43 98V58a7 7 0 0 1 14 0V98" fill="none" stroke="#8a5a2b" stroke-width="3"/></svg>' : ''}</b></div>${v.kj ? '<p class="kj"><b data-f>e 在后面不说话，</b><b data-f>a 常常读 /eɪ/。</b></p>' : ''}<div class="vpy" data-f>${v.kj ? '跟我说一遍' : '轮到你读'}</div>${EN1L(v)}</div>`,
"""
rep("      wc: v => {",PH+"      th: v => { const w = enWords(u).find(x => x.en === v.w); return `<div class=\"v-ew v-the\"><div class=\"p\">${wordPic(w)}</div><div><h4><i data-f>the</i> ${v.w}</h4><span>${esc(w.zh)}</span><div class=\"x\" data-f>I'm from <mark>the</mark> ${v.w}.<small>我来自${esc(w.zh)}。</small></div></div>${EN1L(v)}</div>`; },\n      wc: v => {")
for n,x in (('China',.212),('UK',.383),('Canada',.554),('USA',.724)):
    rep(f"{n}: [5, {str(x)[1:]}, .157, .148, .188]",f"{n}: [5, {[.2134,.3846,.5558,.727][('China','UK','Canada','USA').index(n)]}, .1577, .1456, .1838]")
# 第 4、5、6 页换成自己画的矢量图（和课本同一套坐标，高亮框不用改）
import urllib.parse
i=h.index('window.EN_PAGES='); o,n=json.JSONDecoder().raw_decode(h[i+16:]); D=P+'英语课本重画图/整页-第%s页.svg'
for k in '456': o[k]['src']='data:image/svg+xml;base64,'+base64.b64encode(open(D%k,'rb').read()).decode()
h=h[:i+16]+json.dumps(o)+h[i+16+n:]
i=h.index('<title>'); h=h[:i]+css+h[i:]
# 中文贴在正在读的那一句下面；读一句时，课本上别的句子变得很淡
i=h.index("const bkHi = v => {"); i=h.index("let zh = '';",i); j=h.index("return bs + cs + zh + EN1L(v);};",i)
h=h[:i]+"""const LN = window.EN1LN[v.p]; if (LN) return bs + cs + window.EN1Z(v) + (v.wr ? window.EN1R(v) : '') + EN1L(v); """+h[i:]
rep("const bkTx = v => `<div class=\"bkt\"><b>${esc(v.en)}</b>${v.zh ?","const bkTx = v => `<div class=\"bkt\"><b>${esc(v.en)}</b>${v.zh && !(window.EN1LN[v.p] && window.EN1Z(v).includes('zhu')) ?")
rep("window.EN1L = v =>","""window.EN1LN = { 4: [[.13, .18, .296, .038], [.13, .22, .3, .034], [.5, .18, .35, .038], [.565, .219, .22, .036], [.183, .298, .145, .057], [.135, .397, .342, .058], [.59, .413, .26, .033], [.59, .445, .27, .033], [.112, .511, .29, .084], [.52, .727, .295, .029], [.52, .757, .322, .029], [.52, .787, .275, .029]],
    5: [[.22, .352, .325, .082], [.415, .453, .19, .03], [.385, .484, .245, .03], [.23, .728, .47, .029], [.23, .758, .55, .029], [.23, .788, .54, .029], [.23, .818, .47, .029]],
    6: [[.155, .207, .255, .027], [.155, .237, .255, .027], [.155, .267, .23, .027], [.155, .296, .275, .027], [.568, .207, .175, .027], [.568, .237, .175, .027], [.568, .267, .26, .027], [.568, .296, .27, .027]] };
  // 第 6 页最后一题：公布答案时，把单词写在四线格上，圈和字写过的一直留着
  window.EN1R = v => `<svg class="wrt" viewBox="0 0 1040 1469">${v.wr.map(([n, r, w]) => { const x = [136, 352, 567, 782][n], e = n % 2 && n < 3 || n === 3; return `<ellipse data-wj="${r}" class="${r < 0 ? 'w-on' : ''}" cx="${x + (e ? 87.500 : 12.500)}" cy="1043" rx="${e ? 36 : 15.500}" ry="${e ? 18 : 15.500}"/><text data-wj="${w}" class="${w < 0 ? 'w-on' : ''}" x="${x}" y="1136"${n ? '' : ' textLength="58" lengthAdjust="spacingAndGlyphs"'}>${['cat', 'cake', 'dad', 'name'][n]}</text>`; }).join('')}</svg>`;
  window.EN1Z = v => {
    const E = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;'), pc = x => (x * 100).toFixed(2) + '%', H = v.hi, hit = ([a, b, c, d], [x, y, w, h]) => Math.max(0, Math.min(a + c, x + w) - Math.max(a, x)) * Math.max(0, Math.min(b + d, y + h) - Math.max(b, y)) > .3 * Math.min(c * d, w * h);
    const L = EN1LN[v.p], on = L.map(l => H.map((q, i) => hit(l, q) ? i : -1).filter(i => i >= 0)), all = !v.fl;
    const dim = on.some(o => o.length) ? L.map((l, i) => `<i class="bkd${all && !on[i].length ? ' z-on' : ''}" data-b="${on[i]}" style="left:${pc(l[0])};top:${pc(l[1])};width:${pc(l[2])};height:${pc(l[3])}"></i>`).join('') : '';
    let zs = v.zs; if (!zs && v.zh && H.length > 1) { const a = v.zh.split('\\u3000').map(x => x.trim()), b = v.zh.split('，'); if (a.length === H.length) zs = a; else if (/ 和 /.test(v.en) && b.length === H.length) zs = b; }
    const put = (t, x, y, w, h, b, k) => { const up = h > .1 && v.p === 5, cx = Math.max(v.at[0] + .02 + t.length * .0125, Math.min(v.at[0] + v.at[2] - .02 - t.length * .0125, x + w / 2)); return `<i class="bkz zhu${all ? ' z-on' : ''}" data-b="${b}" style="left:${pc(cx)};${up ? `bottom:${pc(1 - y + .009)}` : `top:${pc(y + h + (k ? .034 : .005))}`}">${E(t)}</i>`; };
    if (zs) return dim + zs.map((t, i) => t ? put(t, ...H[i].slice(0, 4), i) : '').join('');
    const F = H.filter(q => !q[4]); if (!v.zh || !F.length || (v.p === 6 && !on.some(o => o.length) && H.length > 1)) return dim;
    if (v.nz) return dim;
    const x0 = Math.min(...F.map(q => q[0])), y0 = Math.min(...F.map(q => q[1])), x1 = Math.max(...F.map(q => q[0] + q[2])), y1 = Math.max(...F.map(q => q[1] + q[3]));
    return dim + put(v.zh, x0, y0, x1 - x0, y1 - y0, 'u', H.some(q => q[4]));
  };
  window.EN1L = v =>""")
rep("[...r.querySelectorAll('i:not(.flx):not(.bkz)')]","[...r.querySelectorAll('i:not(.flx):not(.bkz):not(.bkd)')]")
rep("    r.querySelectorAll('.e4r').forEach(e => { const y","    r.querySelectorAll('[data-wj]').forEach(e => e.classList.toggle('w-on', EN1F.j >= +e.dataset.wj));\n    { const act = on.filter(i => i < bx.length), ds = [...r.querySelectorAll('.bkd')], hasL = ds.some(d => d.dataset.b.split(',').some(i => i !== '' && act.includes(+i))); ds.forEach(d => d.classList.toggle('z-on', hasL && !d.dataset.b.split(',').some(i => i !== '' && act.includes(+i)))); r.querySelectorAll('.zhu').forEach(z => z.classList.toggle('z-on', z.dataset.b === 'u' ? !on.length || act.length > 0 : act.includes(+z.dataset.b))); }\n    r.querySelectorAll('.e4r').forEach(e => { const y")
rep("'How old are you? 你几岁了？', ''","'How old are you?', '你几岁了？'")
rep("'Do a survey', '拿 3 个问题，去采访家里人'), fl","'Do a survey', '拿 3 个问题，去采访家里人'), zs: ['你叫什么名字？', '你来自哪里？', '你几岁了？'], fl")
i=h.index('</style>',h.index('<style>.v-ph')); h=h[:i]+""".bkp .wrt{position:absolute;inset:0;width:100%;height:100%;z-index:3;overflow:visible;font-family:-apple-system,BlinkMacSystemFont,Andika,system-ui,sans-serif;font-feature-settings:'ss07'}.wrt text{font-size:42px;font-style:italic;font-weight:600;fill:#1f5fd0;clip-path:inset(-20% 100% -30% -5%);transition:clip-path 1.1s linear}.wrt ellipse{fill:none;stroke:#e4252b;stroke-width:3;opacity:0;transition:opacity .25s}.wrt text.w-on{clip-path:inset(-20% -8% -30% -5%)}.wrt ellipse.w-on{opacity:1}.bkp i:not(.bkd):not(.bkz):not(.rep):not(.cov):not(.flx){z-index:2}.bkp i.bkd{transition:none!important;background:rgba(255,255,255,.86);box-shadow:none;border-radius:6px;animation:none;opacity:0;z-index:1}.bkp i.bkd.z-on{opacity:1}.bkp i.bkz.zhu{animation:none;opacity:0;transition:none!important;font:700 clamp(16px,2.9cqw,44px)/1.25 var(--ui,system-ui);padding:.12em .5em;border:0;border-radius:.4em;background:#fff6cf;box-shadow:0 2px 8px rgba(0,0,0,.16);z-index:5}.bkp i.bkz.zhu.z-on{opacity:1}.v-dlg.chant:has(p.on) p:not(.on){opacity:.2}.v-dlg.chant:has(p.on) p:not(.on) small{visibility:hidden}"""+".v-py{position:absolute;inset:0;display:grid;justify-items:center;align-content:center;gap:1.2cqh;padding:1cqh 2cqw 11cqh}.v-py .p{--mh:23cqh;height:23cqh;width:44cqw;display:grid;place-items:center}.v-py .p>svg{height:100%;max-width:100%}.v-py .pw{display:flex}.v-py .pw b{font:700 min(13cqw,21cqh)/1.1 system-ui!important;font-feature-settings:'ss07'!important;color:#7440c4;padding:0 .05em;border-radius:.14em;min-width:.5em;text-align:center}.v-py u{text-decoration:none}.v-py .pw b.f-on{background:#ffd95c;color:#4a2391}.v-py .pw .yk{border-bottom:.6cqh dotted #b45309;border-radius:.14em .14em 0 0}.v-py .pw b.yhid{border-bottom:.6cqh solid #37414a;border-radius:0;margin:0 .06em}.v-py .pw b.yhid u{visibility:hidden}.v-py .pw b.yhid.f-on u{visibility:visible}.v-py .pi{display:flex;gap:1.2cqw;align-items:center;font:500 max(20px,min(5cqw,8.6cqh))/1.2 system-ui}.v-py .pi b{font-weight:500;background:#f6eedd;color:#2b2438;border-radius:.3em;min-width:1.7em;padding:.12em .3em;text-align:center}.v-py .pi b.f-on{background:#ff8f3a;color:#2b1400}.v-py .pi em{font-style:normal;color:#6b6478}.v-py .pi.no{display:none}.v-py .yz{font:600 max(18px,min(3.2cqw,5.6cqh))/1.3 system-ui;color:#4b453d;display:flex;gap:1.5cqw;align-items:center}.v-py mark{background:#fff6cf;color:#8a4207;border-radius:.4em;padding:.05em .5em}.v-r3{position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);gap:2cqw;align-items:center;padding:4cqh 3cqw}.v-r3>div{background:#f3ecfd;border-radius:2cqw;padding:5cqh 1cqw;display:grid;justify-items:center;gap:2cqh;text-align:center;border:.4cqw solid transparent}.v-r3>div.f-on{background:#ffe98a;border-color:#f59e0b}.v-r3 i{font:700 max(20px,min(5cqw,9cqh))/1.5 system-ui;background:#7440c4;color:#fff;width:1.5em;border-radius:50%}.v-r3 b{font:700 max(22px,min(5cqw,9cqh))/1.2 system-ui;color:#4a2391}.v-r3 span{font:600 max(16px,min(2.7cqw,5cqh))/1.3 system-ui;color:#4b453d}"+"@media(min-width:760px){.vp.en .vbot{padding:2px 24px max(8px,env(safe-area-inset-bottom,0px));background:rgba(16,18,26,.97)}.vp.en .vscr{height:26px}.vp.en .vscr::before,.vp.en .vscr>i,.vp.en .vscr>s{top:9px}.vp.en .vscr>b{top:2px}.vp.en .vscr>span{bottom:30px}.vp.en .vrow{margin-top:0}.vp.en .vmid button{width:48px;height:48px}.vp.en .vmid #vpp{width:56px;height:56px}.vp.en .vcb{min-height:44px;padding:0 14px}.vp.en.ctl:not(:has(.vcover:not([hidden]))) .vtopb{inset:0 auto auto 0;width:calc((100cqw - min(100cqw,177.78cqh))/2 + .178*min(100cqw,177.78cqh));flex-wrap:wrap;gap:8px;padding:14px 6px 0 14px;background:none;color:#2b2438}.vp.en.ctl:not(:has(.vcover:not([hidden]))) .vtopb>div{flex:1 0 100%;order:1}.vp.en.ctl:not(:has(.vcover:not([hidden]))) .vtopb>div b{white-space:normal;font-size:16px}.vp.en.ctl:not(:has(.vcover:not([hidden]))) .vtopb .vcb{background:rgba(43,36,56,.82);color:#fff;order:2;font-size:16px;min-height:40px;padding:0 12px}.vp.en.ctl:not(:has(.vcover:not([hidden]))) .vtopb #vx{order:0;min-width:44px}}.bkp:has(img[alt=\"课本第 6 页\"])::before{content:\"\";position:absolute;left:0;top:94%;width:10%;height:5%;background:#fff}.v-pr{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;gap:2cqw;align-content:center;padding:2cqh 2cqw 12cqh}.v-pr>div:not(.vpy){display:grid;justify-items:center;gap:1.6cqh;padding:2.4cqh .5cqw;border-radius:2cqw;background:#faf6ee}.v-pr .dimw{opacity:.42}.v-pr .ru{font:700 max(18px,min(3cqw,5.6cqh))/1.2 system-ui;color:#4a2391}.v-pr .pw{display:flex}.v-pr .pw b{font:700 min(10.5cqw,24cqh)/1.1 system-ui!important;font-feature-settings:'ss07'!important;color:#37414a;padding:0 .05em;border-radius:.14em}.v-pr .pw b.a{color:#d9261c}.v-pr .pw b.e{color:#a9b0b6}.v-pr .pw b.f-on{background:#ffd95c}.v-pr .pi{display:flex;gap:.8cqw;align-items:center;font:500 max(18px,min(4.4cqw,8cqh))/1.2 system-ui}.v-pr .pi b{font-weight:500;background:#efe5d0;color:#2b2438;border-radius:.3em;min-width:1.5em;padding:.1em .25em;text-align:center}.v-pr .pi b.f-on{background:#ff8f3a;color:#2b1400}.v-pr .pi em{font-style:normal;color:#6b6478}.v-pr .mz{font:700 max(20px,min(4cqw,7.4cqh))/1.2 system-ui;color:#5a3b00;background:#fff0b8;border-radius:.4em;padding:.1em .6em}.v-pr .vpy{justify-self:center}.v-ps{position:absolute;inset:0;display:grid;align-content:center;gap:1.4cqh;padding:1cqh 2.5cqw}.v-ps h4{margin:0;font:700 max(18px,min(3.6cqw,6.4cqh))/1.2 system-ui;color:#7440c4;text-align:center}.v-ps .row{display:block;border-radius:2cqw;padding:1cqh 1.6cqw;background:#faf6ee;border:.4cqw solid transparent}.v-ps .row.f-on{background:#fff0b8;border-color:#f59e0b}.v-ps p{margin:0 0 .6cqh;white-space:nowrap;font:700 max(16px,min(3.4cqw,5.8cqh))/1.3 system-ui;color:#2b2438}.v-ps mark{background:none;color:#d9261c}.v-ps .row>div{display:flex;gap:0 2cqw}.v-ps span{display:grid;justify-items:center;font:600 max(16px,min(2.4cqw,4.4cqh))/1.2 system-ui;color:#5b554d}.v-ps span b{font:700 max(17px,min(3.1cqw,7cqh))/1.15 system-ui;font-feature-settings:'ss07';color:#37414a}.v-ps u{text-decoration:none;color:#d9261c}.v-ps small.f-on{background:#fff0b8}.v-ps small{border-radius:.4em;text-align:center;font:500 max(16px,min(2.2cqw,4.2cqh))/1.3 system-ui;color:#5b554d}"+h[i:]
# 2026-12-25 按 Antigravity 试用清单改
for a_,b_ in [('([n, r, w]) => {', '([n, r, w, m]) => {'), ('<ellipse data-wj="${r}"', '<ellipse data-wj="${r}" data-wm="${m || 0}"'), ('EN1F.j >= +e.dataset.wj)', 'EN1F.j > +e.dataset.wj || EN1F.j === +e.dataset.wj && ms >= +(e.dataset.wm || 0))'), ("t[3] === '写' ? 2600", "t[3] === '写' ? (/）词/.test(t) ? 7000 : 4500)"), ("${crop(K[w][1], 'ph')}", "${{ make: F.ART.e_make, game: F.ART.e_game }[w] || crop(K[w][1], 'ph')}"), ('.v-ph.quiz small{visibility:hidden}', '.vpw .p>svg{height:100%;max-width:100%}.v-ph.quiz:not(:has(.vpl .f-on)) small,.v-ph.quiz:not(:has(.vpl .f-on)) .vpw>span{visibility:hidden}'), ("o: ['My name\\'s Amy.', 'I\\'m from China.', 'Me too!'], a: 1, r: EN1K(", "o: ['My name\\'s Amy.', 'I\\'m from China.', 'I\\'m Amy.'], a: 1, r: EN1K("), ("o: ['China', 'UK', 'Shandong']", "o: ['China', 'the UK', 'Shandong']"), ("'Amy：I\\'m nine.'], { f: 'happy' }", "'I\\'m nine.'], { f: 'happy' }"), ('EN1N = (v, say, more) => ({ ...X(v, say, more),', "EN1N = (v, say, more) => ({ ...X(v, say.filter((t, i) => !/^（你来/.test(t) && say.findIndex(x => x.replace(/[\\u200b\\u200c]/g, '') === t.replace(/[\\u200b\\u200c]/g, '')) === i), more),")]: rep(a_,b_)
open(O+'.tmp','w',encoding='utf-8').write(h); os.replace(O+'.tmp',O); print(len(h))
