import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
import re
s=open('新界面预览/index.html',encoding='utf8').read()
def cut(a,b,inc=False):
    i=s.index(a);assert s.count(a)==1,(s.count(a),a[:60]);j=s.index(b,i);return s[i:j]
R=[]
# ---- 题库 ----
old=cut("  // 填空：[中文, 句子（_ 是空格）","  // 一题一题选。选错给一句解释")
new=r"""  // 重点填空：视频里单独讲过的重点，一个重点一格，同一格有几种问法就轮着来。
  // [提示, 句子（_ 是横线）, 答案, 容易写错的几个, 选错时的一句解释, 谁说的, 选对后读的整句（不写就是填好的这一句）]
  const K = {
    uk: [['我来自英国。', 'I\'m from _.', 'the UK', ['UK', 'the uk', 'a UK'], '英国要说 the UK：前面有 the，两个字母都大写。', B]],
    uk2: [['我来自英国。', 'I\'m _ UK.', 'from the', ['from', 'from a', 'the from'], 'the UK 才是英国，from 后面别丢了 the。', B]],
    whats: [['你叫什么名字？', '_ your name?', 'What\'s', ['Whats', 'What', 'Where\'s'], 'What\'s 就是 What is，撇号省掉了 i，不能丢。', A]],
    im: [['我是新来的。', '_ new here.', 'I\'m', ['Im', 'i\'m', 'I'], 'I\'m 就是 I am，撇号省掉了 a，I 要大写。', B]],
    where: [['你来自哪里？', '_ are you from?', 'Where', ['What', 'How', 'Were'], '第一个词问的就是“哪里”，用 Where。', A], ['你来自哪里？', 'Where _ you from?', 'are', ['is', 'am', 'be'], 'you 前面用 are。', A]],
    from: [['你来自哪里？', 'Where are you _?', 'from', ['form', 'about', 'name'], 'from 是“从哪里来”，注意 r 在 o 前面。', A], ['我来自中国山东。', 'I\'m _ Shandong, China.', 'from', ['form', 'new', 'where'], '说家乡用 I\'m from，注意 r 在 o 前面。', A]],
    about: [['你呢？', 'What _ you?', 'about', ['from', 'abuot', 'new'], '反问“你呢”，说 What about you? 注意拼写 a-b-o-u-t。', B], ['你呢？', 'What about _?', 'you', ['your', 'my', 'I'], 'you 是“你”，What about you? 就是“你呢？”', B]],
    amy: [['我叫埃米·格林。', 'My name\'s _.', 'Amy Green', ['Green Amy', 'amy green', 'Amy green'], '英语里名在前，姓在后，开头都要大写。', B]],
    names: [['我叫埃米·格林。', 'My _ Amy Green.', 'name\'s', ['names', 'name', 'name is\'s'], 'name\'s 就是 name is，撇号省掉了 i。', B]],
    place: [['我来自中国山东。', 'I\'m from _.', 'Shandong, China', ['China, Shandong', 'Shandong China', 'shandong, china'], '小地方在前，大地方在后，中间加逗号，开头都大写。', A]],
    zp: [['嗨！我是张鹏。', 'Hi! I\'m _.', 'Zhang Peng', ['Peng Zhang', 'zhang peng', 'Zhang peng'], '中文名字不用倒过来，还是姓在前；姓和名开头都大写。', A]],
    old: [['你几岁了？', '_ are you?', 'How old', ['What old', 'How', 'Where'], '问年龄用 How old，两个词都要有。', A], ['我九岁。', '_ nine.', 'I\'m', ['My name\'s', 'I\'m from', 'Me'], '说几岁用 I\'m 加数字。', B]],
    too: [['我也是！', 'Me _!', 'too', ['to', 'two', 'from'], 'too 是“也”，有两个 o；to 和 two 是别的词。', A], ['我也是！', '_ too!', 'Me', ['I', 'I\'m', 'My'], '两个词就够了：Me too!', A]],
    full: [['What\'s 是哪两个词合起来的？', 'What\'s = _', 'What is', ['What are', 'What am', 'Where is'], '撇号省掉了 i，What\'s 就是 What is。', A, 'What\'s your name?'], ['name\'s 是哪两个词合起来的？', 'name\'s = _', 'name is', ['name are', 'name am', 'names is'], '撇号省掉了 i，name\'s 就是 name is。', B, 'My name\'s Amy Green.'], ['I\'m 是哪两个词合起来的？', 'I\'m = _', 'I am', ['I is', 'I are', 'Me am'], '撇号省掉了 a，I\'m 就是 I am。', B, 'I\'m new here.']],
    lip: [['读 name 和 from，最后嘴唇怎么做？', 'name, from：_', '闭上嘴唇', ['张大嘴巴', '咬住舌头', '再加一个音'], '读 name 和 from，最后都要闭上嘴唇，后面不要多加一个音。', A, 'Where are you from?']]
  }, KP = { pk: [K.uk, K.im], wf: [K.whats, K.about], gf: [K.names, K.place, K.amy, [...K.where, ...K.from], K.old], mx: [K.uk2, K.too, K.zp, K.full, K.lip] };
  // 听上句说回答：只放声音，孩子先自己开口，答不出再给选项。[条件（没有它会有两个答案都说得通）, 上句, 课本里的回答, 另外两个选项, 解释, 上句是谁说的]
  // OK 是自己开口时算对的开头：说自己的名字、家乡、年龄都行；no 里的字出现了，就是答错了问题
  const OK = { n: { on: ['My name\'s', 'I\'m'], not: /\b(from|new|too)\b/i }, w: { on: ['I\'m from', 'from'], not: /\b(name|new|too)\b/i }, o: { on: ['I\'m', 'nine'], not: /\b(from|new|name|too)\b/i }, t: { on: ['Me too!'], not: /\b(from|name)\b/i } }, okOf = up => /name/.test(up) ? OK.n : /old/.test(up) ? OK.o : /new/.test(up) ? OK.t : OK.w;
  const ANS = [
    ['', 'Where are you from?', 'I\'m from the UK.', ['I\'m nine.', 'My name\'s Amy Green.'], '听到 Where，问的是哪里，要说 I\'m from 加地方。', A], ['', 'What\'s your name?', 'Hi! I\'m Zhang Peng.', ['I\'m from Shandong, China.', 'Me too!'], '问的是名字，I\'m 后面要接名字。', B],
    ['你来自中国', 'I\'m from the UK. What about you?', 'I\'m from Shandong, China.', ['Me too!', 'Hi! I\'m Zhang Peng.'], 'What about you? 是在反问你来自哪里，你来自中国，不能说 Me too!', B], ['', 'How old are you?', 'I\'m nine.', ['I\'m new here.', 'I\'m from the UK.'], 'How old 问的是几岁，I\'m 后面要接数字。', A],
    ['你也是新来的', 'I\'m new here.', 'Me too!', ['I\'m nine.', 'What\'s your name?'], '和对方一样，说 Me too! 就够了。', B], ['', 'What\'s your name?', 'My name\'s Amy Green.', ['I\'m from the UK.', 'I\'m new here.'], '问的是名字，回答要说 My name\'s 加名字。', A], ['', 'Where are you from?', 'I\'m from Shandong, China.', ['Hi! I\'m Zhang Peng.', 'I\'m new here.'], '听到 Where，问的是哪里，要说 I\'m from 加地方。', B]
  ].map(([z, up, a, no, ex, who]) => ({ z, up, a, no, ex, who, ear: 1 }));
  // 看回答找上一句：[回答, 上一句, 另外两个, 解释, 上一句是谁说的]
  const REV = [
    ['My name\'s Amy Green.', 'What\'s your name?', ['Where are you from?', 'How old are you?'], '回答的是名字，上一句问的就是名字。', A], ['I\'m from Shandong, China.', 'Where are you from?', ['What\'s your name?', 'How old are you?'], '回答的是地方，上一句要用 Where 来问。', B], ['I\'m nine.', 'How old are you?', ['Where are you from?', 'What\'s your name?'], '回答的是几岁，上一句要用 How old 来问。', A],
    ['Me too!', 'I\'m new here.', ['Where are you from?', 'What\'s your name?'], 'Me too! 是“我也是”，上一句要先说一件自己的事。', B], ['I\'m from the UK. What about you?', 'Where are you from?', ['How old are you?', 'I\'m new here.'], '回答的是地方，上一句要用 Where 来问。', A], ['Hi! I\'m Zhang Peng.', 'What\'s your name?', ['How old are you?', 'Where are you from?'], '回答的是名字，上一句问的就是名字。', B]
  ].map(([a, up, no, ex, who]) => ({ a, up, no, ex, who, rev: 1 }));
  const kpOf = id => { const n = turnNo('kp' + id); return shuffle(KP[id]).map(L => L[n % L.length]).map(([z, q, a, no, ex, who, full]) => ({ z, q, a, no, ex, who, full })); };
"""
R.append((old,new))
# ---- 出题 ----
old=cut("  // 一题一题选。选错给一句解释","  // 接下句和连线轮着来")
new=r"""  // 一题一题选。选错给一句解释，再选；选对了听一遍，再大声读整句
  async function picks(r, Q, msg) {
    const n0 = Q.length, low = [], bare = w => w.replace(/[?!.,]+$/, ''); let got = 0;
    for (let k = 0; k < Q.length; k++) {
      quiet(); let t = tok, seen = false; const x = Q[k], again = k >= n0, key = x.rev ? x.up : x.a, en = x.up ? key : x.full || x.q.replace('_', x.a), to = !x.up || x.rev ? x.who : x.who === A ? B : A, play = () => duoSay(spk(to) + en), ask = () => duoSay(spk(x.who) + x.up), resp = () => duoSay(spk(x.who === A ? B : A) + x.a); let miss = 0;
      W.label(again ? '刚才没选对的，再来一次' : x.ear ? '听上句，说回答' : x.rev ? '看回答，找上一句' : '重点填空'); step1(k, Q.length);
      const tip = x.ear ? `${x.z ? x.z + '，' : ''}该怎么回答？点一点` : x.rev ? '上一句说的是什么？点一点' : '横线上该填哪一个？点一点', top = x.ear ? `<button type="button" class="ear" aria-label="再听一遍">${I.spk}<span>再听一遍</span></button>` : x.rev ? `<p class="zz">他是这样回答的</p><p class="en">${lineHTML(x.a)}</p>` : `<p class="zz">${esc(x.z)}</p><p class="en">${x.q.split('_').map(lineHTML).join('<u></u>')}</p>`;
      if (x.ear) { // 先自己开口答；说了两次还不对，或者点了“看选项”，再给选项
        box().innerHTML = `<div class="pks say">${top}<p class="zz">${x.z ? esc(x.z) + '，' : ''}听完用英语回答</p></div>`; act().innerHTML = '<p>听……</p>'; const w = okOf(x.up); let out; const need = new Promise(res => { out = () => res(null); });
        $('.ear', box()).onclick = () => turn ? turn.again(ask) : ask(); await ask(); if (!alive(t)) return; await sleep(250); if (!alive(t)) return;
        const one = once(w.on[0], '自己想一想，用英语回答', play, { strict: 1, alt: w.on, not: w.not, lost: out }); hint('想不起来？看选项', out); const r1 = await Promise.race([one, need]); if (!alive(t)) return;
        if (r1) {
          turn?.off(); turn = null; stopSay(); box().innerHTML = `<div class="pks ok"><p class="en">${lineHTML(x.up)}</p><h3 class="we">${lineHTML(en)}</h3></div>`; act().innerHTML = '<p>答对了！课本里是这样说的</p>';
          for (const f of [ask, play]) { await f(); if (!alive(t)) return; await sleep(300); if (!alive(t)) return; } got += r1.s; if (k === n0 - 1) Q.push(...low); continue;
        }
        seen = true; quiet(); t = tok;
      }
      box().innerHTML = `<div class="pks ${x.ear ? '' : x.rev ? 'nxt' : 'gp n4'}">${top}<div>${shuffle([key, ...x.no]).map(o => `<button type="button"${EYE() && o === key ? ' data-ok' : ''}>${esc(o)}</button>`).join('')}</div></div>`; act().innerHTML = `<p>${tip}</p>`; if (x.ear) { $('.ear', box()).onclick = ask; ask(); }
      await new Promise(res => { $('.pks > div', box()).onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.textContent === key) { sfx('ok'); W.keep(b); return res(); } miss++; sfx('no'); b.disabled = true; b.classList.add('no'); act().innerHTML = `<p class="fex">${esc(x.ex)}</p>`; }; }); if (!alive(t)) return; stopSay(); PTS.add(W, miss ? 1 : 2);
      const hit = x.a.split(' ').map(bare), hot = !x.up && !x.full ? en.split(' ').map(w => `<span${hit.includes(bare(w)) ? ' class="hit"' : ''}>${esc(w)}</span>`).join(' ') : lineHTML(en);
      box().innerHTML = `<div class="pks ok${x.rev ? ' rv' : ''}">${x.rev ? '' : `<p class="${x.up || x.full ? 'en' : 'zz'}">${x.up ? lineHTML(x.up) : x.full ? lineHTML(x.q.replace('_', x.a)) : esc(x.z)}</p>`}<h3 class="we">${hot}</h3>${x.rev ? `<p class="en">${lineHTML(x.a)}</p>` : ''}</div>`;
      act().innerHTML = `<p class="${miss ? 'fex' : ''}">${miss ? esc(x.ex) : '选对了，听一遍'}</p>`; for (const f of x.ear ? [ask, play] : x.rev ? [play, resp] : [play]) { await f(); if (!alive(t)) return; await sleep(250); if (!alive(t)) return; } if (miss) { await sleep(900); if (!alive(t)) return; }
      const { s } = await once(en, x.ear ? '大声说出回答' : x.rev ? '大声说出上一句' : '大声读出整句', play); if (!alive(t)) return; if (!again) { got += miss || seen ? Math.min(s, 2) : s; if (miss && !low.length && !EYE()) low.push(x); if (k === n0 - 1) Q.push(...low); }
    }
    endR(r, sumStars(got / n0 / 3), msg);
  }
  // 第 1 天的句子，看着中文自己说出来
  async function zhSay(r) {
    open(r); box().classList.add('pg'); const Q = rotate('zs', SENT, 3); let got = 0;
    for (let k = 0; k < Q.length; k++) {
      quiet(); const t = tok, [z, en, who] = Q[k], play = () => duoSay(spk(who) + en), show = () => box().classList.remove('hid'); let seen = false; step1(k, Q.length);
      box().classList.add('hid'); box().innerHTML = `<div class="pks ok"><p>${esc(z)}</p><h3 class="we">${lineHTML(en)}</h3></div>`; act().innerHTML = '';
      const p = once(en, '不看英文，用英语说出来', play, { shown: show }); hint('想不起来？听一听', () => { seen = true; show(); turn.again(play, '跟着读一遍'); }); const { s } = await p; if (!alive(t)) return; show(); got += seen ? Math.min(s, 2) : s;
    }
    endR(r, sumStars(got / Q.length / 3), '不看英文也会说了！');
  }
  function fill(r) { open(r); box().classList.add('pg'); r.id === 'hs' ? picks(r, rotate('hs', ANS, 4), '听懂了，也答出来了！') : picks(r, kpOf(r.id), r.id === 'mx' ? '学过的重点都还记得！' : '重点都填对了！'); }
"""
R.append((old,new))
# ---- 接下句和连线 ----
old=cut("  // 接下句和连线轮着来","    await new Promise(res => matchOne({ paper: box()")
new=r"""  // 看回答找上一句，再练时换成问句连答句、句子积木
  async function link(r) {
    open(r); box().classList.add('pg'); const c = turnNo('lnk'); if (c % 3 === 0) return picks(r, rotate('rev', REV, 3), '一问一答，都对上了！');
    if (c % 3 === 2) return blk({ ...r, n: '句子积木' }); const Q = LNK[(c - 1) / 3 % 2], P = [shuffle(Q.filter(x => !/old/.test(x[0])))[0], Q.find(x => /old/.test(x[0]))], n = P.length + 1, t = tok; let got = 0;
    W.label('问句和答句连线'); step1(0, n); act().innerHTML = '<p>先点左边，再点右边能接上的那一句</p>';
"""
R.append((old,new))
old=cut("    await new Promise(res => matchOne({ paper: box()","  // 句子积木：看中文")
new=r"""    await new Promise(res => matchOne({ paper: box(), face() {} }, { q: '哪两句能接上？', pairs: Q.map(([a, b]) => [a, b]), say: Q.map(([a, , w]) => spk(w) + a) }, res)); if (!alive(t)) return; PTS.add(W, 2);
    for (let i = 0; i < P.length; i++) {
      quiet(); const t1 = tok, [a, b, w] = P[i], ans = () => duoSay(spk(w === A ? B : A) + b); step1(i + 1, n);
      box().innerHTML = `<div class="pks ok"><p class="en">${lineHTML(a)}</p><h3 class="we">${lineHTML(b)}</h3></div>`; act().innerHTML = '<p>听……</p>'; await duoSay(spk(w) + a); if (!alive(t1)) return; await sleep(250); if (!alive(t1)) return;
      const { s } = await once(b, '大声说出下一句', ans); if (!alive(t1)) return; got += s;
    }
    endR(r, sumStars(got / P.length / 3), '一问一答，接得真好！');
  }
"""
R.append((old,new))
# 三选一（看中文、听声音选同一句）不再用
R.append((cut("  // 三个里挑一个：看中文挑","  // 接下句：给上句找下句"),""))
R.append(("  // 接下句：给上句找下句。一次是连线，再练时换成听上句直接选\n","  // 连线用的一问一答\n"))
R.append((" + (id === 'hs' ? 1 : 0)) * k",") * k"));R.append(("const n = (turnNo(id)) * k","const n = turnNo(id) * k")) if 0 else None
# ---- 环节名字 ----
R+= [("pk: { s: '选句子', n: '看中文，选英文句子', run: pickS }, hs: { s: '听音选句', n: '听声音，选句子', run: pickS }, lnk: { s: '接下句和连线', n: '接下句和连线', run: link }, wf: { s: '单词填空', n: '单词填空', run: fill }, gf: { s: '语法填空', n: '语法填空', run: fill }",
 "pk: { s: '重点填空', n: '重点填空', run: fill }, rd: { s: '再读一遍', n: '第 1 天的句子，再读一遍', me: 'all' }, zs: { s: '看中文说', n: '看中文，说英文', run: zhSay }, hs: { s: '听上句答', n: '听上句，说回答', run: fill }, lnk: { s: '找上一句', n: '看回答，找上一句', run: link }, wf: { s: '重点填空', n: '重点填空', run: fill }, gf: { s: '重点填空', n: '重点填空', run: fill }"),
("title: '跟读和选句子', info: '跟读课文，看中文选英文句子，再跟读单词，约 4 分钟'","title: '跟读和重点填空', info: '跟读课文，做 2 道视频重点填空，再跟读单词，约 4 分钟'"),
("rounds: ['hs', 'wf', 'blk'], title: '听音、填空和拼句子', info: '听声音选句子，选单词填空，再把打乱的词拼成句子，约 4 分钟'","rounds: ['rd', 'zs', 'hs', 'wf'], title: '再读一遍，听问作答', info: '第 1 天的句子再读一遍，看中文说英文，听上一句开口回答，约 5 分钟'"),
("title: '填空、接下句和配音秀', info: '语法填空，接下句或连线，给角色配音，再听一听选一选，约 4 分钟'","title: '重点填空、找上一句和配音秀', info: '视频重点填空，看回答找上一句，给角色配音，再听一听选一选，约 4 分钟'"),
("info: '填空和接下句混着考，再打电话、做英文名片，约 4 分钟'","info: '四天的重点混着考，再打电话、做英文名片，约 4 分钟'"),
("textContent = '请读，读完会自动停'; }","textContent = o.lost ? '请说，说完会自动停' : '请读，读完会自动停'; }"),
("said ? '没听清，大声再读一遍' : '没听到声音，大声再读一遍'","o.lost ? '没听清，大声再说一遍' : said ? '没听清，大声再读一遍' : '没听到声音，大声再读一遍'"),
# ---- 跟读再用一次、开口回答的宽容 ----
("linesOf = r => r.id === 'f' ? [...L, ...ASK9] : L;","linesOf = r => /^(f|rd)$/.test(r.id) ? [...L, ...ASK9] : L;"),
("said = alts.join('').trim(), r = said ? scoreEn(target, alts) : { star: 0 };\n      if (!r.star) { sfx('no');","said = alts.join('').trim(), r = said ? score(alts) : { star: 0 };\n      if (!r.star) { sfx('no'); if (o.lost && miss) return o.lost();"),
("const r = scoreEn(target, alts); if (r.star) return result(r.star, r.words);\n        sfx('no'); reset(","const r = score(alts); if (r.star) return result(r.star, r.words);\n        sfx('no'); if (o.lost && tries) return o.lost(); reset("),
("  const act = () => $('.wact', W.paper), live = t => t === tok && act(), model = o.model || (() => enSay(target));\n","  const act = () => $('.wact', W.paper), live = t => t === tok && act(), model = o.model || (() => enSay(target));\n  // alt：几种开头都算对；not：说了这些字就是答错了问题\n  const score = alts => o.not && (o.not.test(alts.join(' ')) || /^\\s*(what|where|how)\\b/i.test(alts.join(' '))) ? { star: 0 } : (o.alt || [target]).map(x => scoreEn(x, alts)).reduce((a, b) => b.star > a.star ? b : a);\n"),
# ---- 单词 ----
("title: '单词：看图认词', info: '看图选单词，看中文选单词，选对了读出来', play: [['img', 'say'], ['zhw', 'say']]","title: '单词：看图说单词', info: '看图选单词读出来，再看着图直接说单词', play: [['img', 'say']]"),
("title: '单词：听音选词', info: '听声音选单词，再换一种玩法大声说', play: [['ear', 'gone'], ['ear', 'zhw'], ['ear', 'sent']]","title: '单词：再说一遍', info: '看着图直接说单词，再放进句子里说', play: [['say', 'sent2'], ['say', 'gone2']]"),
("title: '单词：打乱字母拼单词', info: '把打乱的字母拼成单词，拼好了读出来', play: [['abc', 'zhw'], ['abc', 'ear']]","title: '单词：听音拼写和默写', info: '听声音拼写单词，再看中文默写，写对了读出来', play: [['dct', 'wrt2']]"),
("title: '单词：打乱顺序填空', info: '把打乱的字母或单词按正确顺序排好', part: 'post', lay: 7, day: 7, min: 1.5,","title: '单词：键盘默写', info: '看中文，在整个字母键盘上把单词打出来，再放进句子里说', play: [['key', 'sent2'], ['key', 'gone2']], part: 'post', lay: 7, day: 7, min: 2,"),
("['abc', '拼单词']].map(","['abc', '拼单词'], ['dct', '听音默写'], ['wrt', '看中文默写'], ['key', '键盘默写']].map("),
("    sent: () => shuffle(ws).map(w => ({ name: '放进句子里说', sent: w }))\n  };","    sent: () => shuffle(ws).map(w => ({ name: '放进句子里说', sent: w })), gone2: () => F.gone().slice(0, 2), sent2: () => F.sent().slice(0, 2), wrt2: () => F.wrt().slice(0, 2)\n  };"),
("  const top = m === 'ear' ? `<button","  if (/dct|wrt|key/.test(m)) { spellOne(W, { ...w, ask: m }, { dct: 2, wrt: 3, key: 4 }[m], right => right ? ok(1) : done(false)); W.model = play; return; }\n  const top = m === 'ear' ? `<button"),
("  const ok = () => {\n    stopSay(); sfx('ok'); PTS.add(W, miss ? 1 : 2); $('.wcs', P).innerHTML = `<div","  function ok(spelt) {\n    stopSay(); if (spelt) { W.keep?.(); P.innerHTML = '<div class=\"wcs\"></div>'; } else { sfx('ok'); PTS.add(W, miss ? 1 : 2); } $('.wcs', P).innerHTML = `<div class=\"pks w ok\"><div class=\"wcp\">${wordPic(w, true)}</div>@@"),
("const P = W.paper, T = [...x.en]; W.face('smile');","const P = W.paper, T = [...x.en], ear = x.ask === 'dct', hid = x.quiet || ear; W.face('smile');"),
("<div class=\"sph\">${x.quiet ? '' : `<span class=\"qp\">${wordPic(x, true)}</span>`}<p","<div class=\"sph\">${hid ? '' : `<span class=\"qp\">${wordPic(x, true)}</span>`}<p"),
("<span>${esc(x.zh)}${!x.quiet && enTh(x) !== x.en ? '（the 不用写）' : ''}</span></p></div><div class=\"slr\">","<span>${esc(ear ? '听一听，写出这个单词' : x.zh)}${!x.quiet && enTh(x) !== x.en ? '（the 不用写）' : ''}</span></p></div><div class=\"slr\">"),
("${got[i] ? esc(got[i].c) : ''}</i>`).join('');","${got[i] ? esc(got[i].c) : EYE() && !got.length ? `<em class=\"eya\">${esc(T[i])}</em>` : ''}</i>`).join('');"),
("    enSay(x.en); verdict(W, foot, right, `正确拼写","    W.plain ? sayW(x) : enSay(x.en); verdict(W, foot, right, `正确拼写"),
# 第 4 天的小题：听力留着，听音认词去掉（有默写了）
("...wi.slice(0, 2).map(i => ({ name: '听音认词', qid: `${b}-wd-p-${i}` }))];","...(u.id === 'en1' && l.id === 'l1' ? [] : wi.slice(0, 2).map(i => ({ name: '听音认词', qid: `${b}-wd-p-${i}` })))];"),
]
# 修 ok()
a="  const ok = () => {\n    stopSay(); sfx('ok'); PTS.add(W, miss ? 1 : 2);"
i=s.index(a); j=s.index("\n  };",i)+5; body=s[i:j]
nb=body.replace("  const ok = () => {\n    stopSay(); sfx('ok'); PTS.add(W, miss ? 1 : 2);","  function ok(spelt) {\n    stopSay(); if (spelt) { W.keep?.(); P.innerHTML = '<div class=\"wcs\"></div>'; } else { sfx('ok'); PTS.add(W, miss ? 1 : 2); }").rstrip(';')
R=[x for x in R if x and not x[1].endswith('@@')]; R.append((body,nb))
CSS='''/* 21. 重点填空四个选项排两行；默写页给家长看的答案 */
.pks.gp.n4>div{grid-template-columns:repeat(2,minmax(0,1fr))}
@media(max-height:760px){.pks.ok.rv{gap:8px}.pks.rv h3{padding-block:14px}}
.pks.rv>p.en{padding-bottom:10px}
.tkl.hid .pks h3{visibility:hidden}
.sl .eya{font-style:normal;opacity:.45}
@media(max-width:600px){.pks.gp.n4 button{font-size:22px;padding:8px 6px}}
'''
open(HERE+'r29.py','w',encoding='utf8').write('R='+ascii(R)+'\nCSS='+ascii(CSS)+'\n')
