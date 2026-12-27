import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
import os,re,subprocess,shutil,sys
S=HERE+''
R=[
# 步骤
("rounds: ['f'], tail: 'fw', title: '听音跟读', info: '听一句，跟读一句，再跟读单词，约 2 分钟', part: 'post', lay: 1, day: 1, min: 2,",
 "rounds: ['f', 'g', 'me'], ask: 2, tail: 'fw', title: '听音跟读', info: '跟读，补词说整句，再说说自己，约 4 分钟', part: 'post', lay: 1, day: 1, min: 4,"),
("title: '单词：看图认词', info: '看图片选出正确的英文单词', part: 'post', lay: 1, day: 1, min: 1,",
 "title: '单词：看图认词', info: '看图选词，再看图大声说', play: ['pick', 'say'], part: 'post', lay: 1, day: 1, min: 1.5,"),
("rounds: ['h', 'p'], title: '看提示复述', info: '先听一遍，再看提示说出来，约 2 分钟', part: 'post', lay: 2, day: 2, min: 1.5,",
 "rounds: ['p', 'k1', 'k2'], title: '看提示复述', info: '看提示说整句，再和汤圆、饺子接话，约 3 分钟', part: 'post', lay: 2, day: 2, min: 3,"),
("title: '单词：听音选图', info: '听发音选出对应的图片和中文', part: 'post', lay: 2, day: 2, min: 1,",
 "title: '单词：听音选图', info: '听音选图，猜哪个不见了，再放进句子里说', play: ['pick', 'gone', 'sent'], part: 'post', lay: 2, day: 2, min: 2,"),
("level: playLevel }[n.st.type]; run ?","level: playLevel }[n.st.type] || (n.st.play ? playWords : null); run ?"),
# 各种练法
("p: { s: '复述', n: '看提示，说出整句', me: 'all', hide: 1, cue: 1 },",
 "p: { s: '复述', n: '看提示，说出整句', me: 'all', hide: 1, cue: 1, re: 1 },\n    g: { s: '补词', n: '补上空格里的词，说出整句', me: 'all', hide: 1, gap: 1, re: 1 }, k1: { s: '我来答', n: '接话：你演 Amy', me: B, hide: 1, gap: 1 }, k2: { s: '我来问', n: '换过来：你演张鹏', me: A, hide: 1, gap: 1 },"),
("'说出你几岁']];\n","'说出你几岁']].slice(0, st.ask || 3);\n"),
("${r.cue ? cueOf(en) : '轮到你说'}","${r.cue ? cueOf(en) : r.gap ? blankOf(en) : '轮到你说'}"),
("model = all && !r.cue; let got = 0, mine = 0; box().classList.toggle('one', all); if (r.cue) box().classList.add('zh');",
 "model = all && !r.hide, Q = L.map((_, i) => i), top = []; let got = 0, mine = 0, more = !r.re; box().classList.toggle('one', all); box().classList.toggle('gps', !!r.gap); if (all && r.hide) box().classList.add('zh');"),
("    const step = async i => {\n      quiet(); if (i >= L.length) return res(); if (i && capOver()) return cut(r, got, mine); const t = tok, [who, en] = L[i], isMe = all || who === r.me, s = spk(who); focus(i); step1(i);",
 "    // 一遍说完，没说准的（最多 3 句）再来一次\n    const step = async k => {\n      quiet(); if (k >= Q.length && !more) { more = true; Q.push(...Q.filter(i => top[i] < 2).slice(0, 3)); } if (k >= Q.length) return res(); if (k && capOver()) return cut(r, got, mine); const i = Q[k], again = k >= L.length, t = tok, [who, en] = L[i], isMe = all || who === r.me, s = spk(who); if (again) { box().children[i].classList.remove('show'); W.label('没说准的，再说一次'); } focus(i); step1(k, Q.length);"),
("all ? me() : step(i + 1); }; $('#tn'","all ? me() : step(k + 1); }; $('#tn'"),
("        mine++; let b = 0, hinted = false;","        if (!again) mine++; let b = top[i] ||= 0, hinted = false;"),
("got += Math.max(0, s - b); b = Math.max(b, s); }, next: () => { row.classList.add('show'); step(i + 1); }, label: i < L.length - 1 ? '下一句' : '说完了'",
 "got += Math.max(0, s - b); b = top[i] = Math.max(b, s); }, next: () => { row.classList.add('show'); step(k + 1); }, label: k < Q.length - 1 ? '下一句' : '说完了'"),
("r.cue ? '看着中文和提示，说出整句' : r.hide","r.cue ? '看着中文和提示，说出整句' : r.gap ? '补上空格里的词，说出整句' : r.hide"),
("id=\"tn\">${last ? '看成绩' : '下一步'}</button></div>`; sfx('star');","id=\"tn\">${last && !st.tail ? '看成绩' : '下一步'}</button></div>`; sfx('star');"),
("去问问家里人吧</p><button type=\"button\" class=\"cbtn\" id=\"tn\">看成绩</button>`","去问问家里人吧</p><button type=\"button\" class=\"cbtn\" id=\"tn\">${st.tail ? '下一步' : '看成绩'}</button>`"),
("label: i < 2 ? '下一个问题' : '说完了'","label: i < ME.length - 1 ? '下一个问题' : '说完了'"),
# 单词
("    if (p.fw) return followWord(","    if (p.gone) return goneWord(W, p.gone, p.ws, t => { turn = t; }, done);\n    if (p.sent) return sentWord(W, p.sent, t => { turn = t; }, done);\n    if (p.fw) return followWord("),
("// 只留每句的第一个词，别的词变成横线\n", r'''// 单词打卡：选一选之后换几种形式开口说。play 里写着用哪几种
function playWords(u, l, st) {
  const ws = wordsOf(l).items, b = `${u.id}-${l.id}-${st.id}`, F = {
    pick: () => shuffle(st.qs.map((_, i) => ({ name: st.title.replace('单词：', ''), qid: `${b}-${i}` }))),
    say: () => shuffle(ws).map(w => ({ name: '看图，大声说', sp: w })),
    gone: () => shuffle(ws).map(w => ({ name: '哪个不见了', gone: w, ws })),
    sent: () => shuffle(ws).map(w => ({ name: '放进句子里说', sent: w }))
  };
  AUTO.arm();
  runLevel(st.title, st.play.flatMap(k => F[k]()), { fin: ({ W, right, n, wrong }) => {
    const sr = sumStars(right / n); cur.win({ sr });
    endCard(W, { title: st.title, stars: sr, big: `第一次就过关 <b>${right}</b> / ${n}`, extra: wrong.length ? '<p>没过关的已经再练了一次。</p>' : '' });
    $('#rb', W.paper).onclick = () => { cur.cleanup(); playWords(u, l, st); };
  } });
}
// 先记住四张图，盖住一张，说出不见的是哪个
function goneWord(W, w, ws, setTurn, done) {
  const L = shuffle(ws), k = L.indexOf(w); let s1 = 0, seen = false;
  W.paper.innerHTML = `<div class="kl wd sw gone"><div class="mis">${L.map(x => `<span class="qp">${wordPic(x, true)}</span>`).join('')}</div><div class="kr"><div class="wtxt"><p class="wq">记住这 4 张图</p><p class="we" hidden><span>${esc(w.en)}</span></p></div><div class="wact"><button type="button" class="cbtn wh" id="gn">记好了</button></div><button type="button" class="tkh" hidden>想不起来？听一听</button></div></div>`;
  const P = W.paper, box = $('.gone', P), we = $('.we', P), hp = $('.tkh', P), one = $('.mis', P).children[k]; let on = false;
  const hide = () => {
    if (on || !box.isConnected) return; on = true; one.classList.add('off'); $('.wq', P).textContent = '哪个不见了？用英语说出来'; hp.hidden = false;
    const t = readTurn(W, w.en, { keep: s => { one.classList.remove('off'); we.hidden = false; hp.hidden = true; if (!seen) s1 = Math.max(s1, s); }, next: () => done(s1 >= 2), label: '下一个', auto: true, model: () => sayW(w) }); setTurn(t); t.reset('大声说出来');
    hp.onclick = () => { seen = true; we.hidden = false; t.again(() => sayW(w), '跟着读一遍'); };
  };
  $('#gn', P).onclick = hide; setTimeout(hide, 4000);
}
// 看着图和中文，把单词补进句子，说出整句
function sentWord(W, w, setTurn, done) {
  const who = /about|UK/.test(w.en) ? GIRL : BOY, play = () => duoSay(who + w.ex); let s1 = 0, seen = false;
  W.paper.innerHTML = `<div class="kl two sw"><div class="kpic">${wordPic(w, true)}</div><div class="kr"><div class="wtxt"><p class="wq">${esc(w.exZh)}</p><p class="wgp">${blankOf(w.ex, new RegExp(`^${w.en}\\b`, 'i'))}</p><p class="we" hidden>${lineHTML(w.ex)}</p></div><div class="wact"></div><button type="button" class="tkh">想不起来？听一听</button></div></div>`;
  const P = W.paper, show = () => { $('.we', P).hidden = false; $('.wgp', P).hidden = true; }, t = readTurn(W, w.ex, { keep: s => { show(); $('.tkh', P).hidden = true; if (!seen) s1 = Math.max(s1, s); }, next: () => done(s1 >= 2), label: '下一个', auto: true, model: play }); setTurn(t); t.reset('补上空格里的词，说出整句');
  $('.tkh', P).onclick = () => { seen = true; show(); t.again(play, '跟着读一遍'); };
}
const sayW = w => { const t = (w.en === 'UK' ? 'the UK' : w.en) + '.'; return duoSay(REC.has(t) ? t : w.en); };
// 关键词变成横线，别的词留着
const blankOf = (en, re = /^(name|new|too|where|from|about|UK|China)\b/i) => en.split(' ').map(w => re.test(w) ? `<span><u style="width:${Math.max(2, w.match(/^\w+/)[0].length) * .55}em"></u>${esc(w.replace(/^\w+/, ''))}</span>` : esc(w)).join(' ');
// 只留每句的第一个词，别的词变成横线
'''),
]
CSS='''/* 11. 2026-12-23 英语第 1 课：补词接话、哪个不见了、放进句子里说 */
.ckin .tkl.gps:not(.one) .tkn.cvr:not(.show) .tq{font:600 clamp(22px,2.4vw,28px)/1.35 var(--ck-en);color:#1f2230}
.ckin .wgp{margin:0;font:600 clamp(28px,3.6vw,46px)/1.5 var(--ck-en);color:#1f2230}
.ckin .wgp[hidden],.ckin .sw .we[hidden]{display:none}
.wgp u{display:inline-block;border-bottom:3px solid #b6afc8;text-decoration:none;height:.9em;margin:0 .08em}
.wgp span{display:inline-block}
.ckin .kl.sw:not(.wd) .wtxt{align-items:center;text-align:center}
.ckin .mis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;--mh:20vh}
.ckin .mis .qp{position:relative;display:grid;place-items:center;aspect-ratio:1.25;padding:10px;border:1.5px solid var(--ck-line);border-radius:var(--ck-r);background:#fff;overflow:hidden}
.ckin .mis .qp>svg{width:100%;height:100%}
.ckin .mis .off>*{visibility:hidden}
.ckin .mis .off::after{content:"?";position:absolute;inset:0;display:grid;place-items:center;font:600 64px var(--ck-en);color:var(--ck);background:var(--ck-soft)}
@media(max-width:600px){.ckin .mis{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ckin .mis .qp{aspect-ratio:1.7}}
'''
def check(b,f):
    bad=k=0
    for m in re.finditer(rb'<script([^>]*)>(.*?)</script>',b,re.S):
        if b'src=' in m[1] or b'json' in m[1]: continue
        k+=1; open(S+'x.js','wb').write(m[2]); open(S+'c.js','w').write("try{new Function(read('%s'))}catch(e){print('ERR '+e)}"%(S+'x.js'))
        r=subprocess.run(['/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc',S+'c.js'],capture_output=True,text=True)
        if r.stdout.strip() or r.returncode: bad+=1; print(f,k,r.stdout[:300],r.stderr[:300])
    print(f,'scripts',k,'errors',bad); return bad
B='备份/2026-12-23_加开口练习前/'; out=[]
for f in ['新界面预览/index.html','三下预习课_双击有声音.html']:
    st=os.stat(f); b=o0=open(f,'rb').read()
    for o,w in R:
        o,w=o.encode(),w.encode(); assert b.count(o)==1,(f,b.count(o),o.decode()); b=b.replace(o,w)
    i=b.index(b'<style id="yw-card-match">'); j=b.index(b'</style>',i); b=b[:j]+CSS.encode()+b[j:]
    assert check(b,f)==0; out.append((f,b,st.st_mtime_ns))
for f,b,t in out:
    assert os.stat(f).st_mtime_ns==t,'changed'
    os.makedirs(os.path.dirname(B+f),exist_ok=True); assert not os.path.exists(B+f); shutil.copy2(f,B+f)
    open(f+'.tmp','wb').write(b); os.replace(f+'.tmp',f)
