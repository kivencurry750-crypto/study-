src=open('/Users/yulan/测试/三下预习/新界面预览/index.html',encoding='utf8').read()
i=src.index("  const LNK = [[["); j=src.index("  async function link(r) {",i); k=src.index("\n  }\n",j)+5
NEW=r'''  const LNK = [[['What\'s your name?', 'My name\'s Amy Green.', A], ['Where are you from?', 'I\'m from the UK.', A], ['I\'m new here.', 'Me too!', B]], [['What\'s your name?', 'Hi! I\'m Zhang Peng.', B], ['Where are you from?', 'I\'m from Shandong, China.', B], ['I\'m new here.', 'Me too!', B]]];
  // 填空：[中文, 句子（_ 是空格）, 答案, 另外两个选项, 选错时的一句解释, 谁说的]。WF 考单词，GF 考语法
  const WF = [
    ['你叫什么名字？', 'What\'s your _?', 'name', ['from', 'new'], '问名字，要用 name（名字）。', A], ['我是新来的。', 'I\'m _ here.', 'new', ['name', 'about'], 'new 是“新的”，新来的就说 new here。', B],
    ['我也是！', 'Me _!', 'too', ['from', 'here'], 'too 是“也”，我也是就说 Me too!', A], ['你来自哪里？', 'Where are you _?', 'from', ['about', 'name'], 'from 是“来自”，问来自哪里要有它。', A],
    ['我来自英国。', 'I\'m from the _.', 'UK', ['China', 'Shandong'], '英国是 UK，China 是中国。', B], ['你呢？', 'What _ you?', 'about', ['from', 'new'], '反问“你呢”，固定说 What about you?', B],
    ['你来自哪里？', '_ are you from?', 'Where', ['What', 'How'], 'where 是“哪里”，what 是“什么”。', A], ['我来自中国山东。', 'I\'m from Shandong, _.', 'China', ['UK', 'name'], '中国是 China，UK 是英国。', A]
  ], GF = [
    ['你叫什么名字？', '_ your name?', 'What\'s', ['Where\'s', 'I\'m'], '问“什么”用 What\'s，问“在哪里”才用 Where\'s。', A], ['你来自哪里？', 'Where _ you from?', 'are', ['is', 'am'], 'you 要和 are 做朋友。', A],
    ['我是新来的。', '_ new here.', 'I\'m', ['My name\'s', 'What\'s'], '说“我是”用 I\'m；My name\'s 后面要接名字。', B], ['我叫埃米·格林。', 'My _ Amy Green.', 'name\'s', ['name', 'I\'m'], 'name\'s 就是 name is，少了 \'s 就少了“是”。', B],
    ['我来自英国。', 'I\'m _ the UK.', 'from', ['new', 'too'], '“来自”哪里，I\'m 后面要有 from。', B], ['我来自中国山东。', '_ from Shandong, China.', 'I\'m', ['My name\'s', 'Where'], '说“我来自”用 I\'m from；My name\'s 后面要接名字。', A],
    ['你几岁了？', 'How old _ you?', 'are', ['is', 'am'], 'you 要和 are 做朋友。', A], ['你呢？', 'What about _?', 'you', ['your', 'my'], 'you 是“你”；your 是“你的”，后面还要跟别的词。', B]
  ].map(x => [...x, 1]);
  // 上句选下句：[提示, 上句, 下句, 另外两个选项, 解释, 上句是谁说的]
  const NX = [
    ['他问你的名字，你叫埃米', 'What\'s your name?', 'My name\'s Amy Green.', ['I\'m from the UK.', 'Me too!'], '问的是名字，回答要说 My name\'s 加名字。', A], ['她问你的名字，你叫张鹏', 'What\'s your name?', 'Hi! I\'m Zhang Peng.', ['Where are you from?', 'Me too!'], '问的是名字，回答要把名字说出来。', B],
    ['他问你来自哪里', 'Where are you from?', 'I\'m from the UK.', ['I\'m new here.', 'My name\'s Amy Green.'], 'Where 问的是地方，回答要说 I\'m from 加地方。', A], ['她问你来自哪里', 'Where are you from?', 'I\'m from Shandong, China.', ['Hi! I\'m Zhang Peng.', 'Me too!'], 'Where 问的是地方，回答要说 I\'m from 加地方。', B],
    ['她是新来的，你也是新来的', 'I\'m new here.', 'Me too!', ['I\'m from the UK.', 'My name\'s Amy Green.'], '和对方一样，就说 Me too!（我也是）。', B], ['她来自英国，再问问你', 'I\'m from the UK. What about you?', 'I\'m from Shandong, China.', ['Me too!', 'Hi! I\'m Zhang Peng.'], 'What about you? 在问你来自哪里，要说你的家乡。', B]
  ].map(([z, up, a, no, ex, who]) => ({ z, up, a, no, ex, who }));
  const gapOf = ([z, q, a, no, ex, who, g]) => ({ z, q, a, no, ex, who, g });
  // 一题一题选。选错给一句解释，再选；选对了听一遍，再大声读整句
  async function picks(r, Q, msg) {
    const n0 = Q.length, low = []; let got = 0;
    for (let k = 0; k < Q.length; k++) {
      quiet(); const t = tok, x = Q[k], again = k >= n0, en = x.up ? x.a : x.q.replace('_', x.a), to = x.up ? (x.who === A ? B : A) : x.who, play = () => duoSay(spk(to) + en), ask = () => duoSay(spk(x.who) + x.up); let miss = 0;
      W.label(again ? '刚才没选对的，再来一次' : x.up ? '给上句找下句' : x.g ? '语法填空' : '单词填空'); step1(k, Q.length);
      const sent = f => x.q.split('_').map(lineHTML).join(f);
      box().innerHTML = `<div class="pks ${x.up ? 'nxt' : 'gp'}"><p class="zz">${x.z}</p><p class="en">${x.up ? lineHTML(x.up) : sent('<u></u>')}</p><div>${shuffle([x.a, ...x.no]).map(o => `<button type="button"${EYE() && o === x.a ? ' data-ok' : ''}>${esc(o)}</button>`).join('')}</div></div>`; act().innerHTML = `<p>${x.up ? '下一句该怎么接？点一点' : '空格里该填哪一个？点一点'}</p>`; if (x.up) ask();
      await new Promise(res => { $('.pks div', box()).onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.textContent === x.a) { sfx('ok'); return res(); } miss++; sfx('no'); b.disabled = true; b.classList.add('no'); act().innerHTML = `<p class="fex">${esc(x.ex)}</p>`; }; }); if (!alive(t)) return; stopSay(); PTS.add(W, miss ? 1 : 2);
      box().innerHTML = `<div class="pks ok"><p class="${x.up ? 'en' : 'zz'}">${x.up ? lineHTML(x.up) : x.z}</p><h3 class="we">${x.up ? lineHTML(en) : en.split(' ').map(w => w.replace(/[?!.,]+$/, '') === x.a.split(' ').find(y => y === w.replace(/[?!.,]+$/, '')) ? `<span class="hit">${esc(w)}</span>` : `<span>${esc(w)}</span>`).join(' ')}</h3></div>`;
      act().innerHTML = `<p class="${miss ? 'fex' : ''}">${miss ? esc(x.ex) : '选对了，听一遍'}</p>`; if (x.up) { await ask(); if (!alive(t)) return; await sleep(250); if (!alive(t)) return; } await play(); if (!alive(t)) return; await sleep(miss ? 1200 : 250); if (!alive(t)) return;
      const { s } = await once(en, x.up ? '大声说出下一句' : '大声读出整句', play); if (!alive(t)) return; if (!again) { got += miss ? Math.min(s, 2) : s; if (miss && !low.length && !EYE()) low.push(x); if (k === n0 - 1) Q.push(...low); }
    }
    endR(r, sumStars(got / n0 / 3), msg);
  }
  function fill(r) {
    open(r); box().classList.add('pg');
    picks(r, r.id === 'wf' ? rotate('wf', WF, 3).map(gapOf) : r.id === 'gf' ? rotate('gf', GF, 3).map(gapOf) : [...rotate('mxw', WF, 1).map(gapOf), ...rotate('mxg', GF, 2).map(gapOf), ...rotate('mxn', NX, 1)], r.id === 'mx' ? '学过的都还记得！' : '空格都填对了！');
  }
  // 接下句和连线轮着来：给上句选下句；问句连答句；英文连中文
  async function link(r) {
    open(r); box().classList.add('pg'); const c = turnNo('lnk'), m = c % 3; if (!m) return picks(r, rotate('nx', NX, 3), '一问一答，接得真好！');
    const qa = m === 1, Q = qa ? LNK[Math.floor(c / 3) % 2] : rotate('lzh', SENT, 4).map(([z, en, w]) => [en, z, w]), P = shuffle(Q).slice(0, 2), n = P.length + 1, t = tok; let got = 0;
    W.label(qa ? '问句和答句连线' : '英文和中文连线'); step1(0, n); act().innerHTML = `<p>${qa ? '先点左边，再点右边能接上的那一句' : '先点左边的英文，再点右边的意思'}</p>`;
    await new Promise(res => matchOne({ paper: box(), face() {} }, { q: qa ? '哪两句能接上？' : '哪两个意思一样？', pairs: Q.map(([a, b]) => [a, b]), say: Q.map(([a, , w]) => spk(w) + a) }, res)); if (!alive(t)) return; PTS.add(W, 2);
    for (let i = 0; i < P.length; i++) {
      quiet(); const t1 = tok, [a, b, w] = P[i], one = () => duoSay(spk(w) + a), ans = qa ? () => duoSay(spk(w === A ? B : A) + b) : one; step1(i + 1, n);
      box().innerHTML = `<div class="pks ok"><p class="${qa ? 'en' : 'zz'}">${qa ? lineHTML(a) : b}</p><h3 class="we">${lineHTML(qa ? b : a)}</h3></div>`; act().innerHTML = '<p>听……</p>'; await one(); if (!alive(t1)) return; await sleep(250); if (!alive(t1)) return;
      const { s } = await once(qa ? b : a, qa ? '大声说出下一句' : '大声读出来', ans); if (!alive(t1)) return; got += s;
    }
    endR(r, sumStars(got / P.length / 3), qa ? '一问一答，接得真好！' : '英文、中文都连对了！');
  }
'''
R=[(src[i:k],NEW),
("lnk: { s: '接下句', n: '给上句找下句', run: link },","lnk: { s: '接下句和连线', n: '接下句和连线', run: link }, wf: { s: '单词填空', n: '单词填空', run: fill }, gf: { s: '语法填空', n: '语法填空', run: fill }, mx: { s: '混合小考', n: '混合小考', run: fill },"),
("  const R = st.rounds.map(id => ({ id, ...RD[id] }));","""  // 写成数组的是轮着来的：这次做哪个，练完才换下一个，中途退出再进来还是同一个
  const alt = a => { let m = {}; try { m = JSON.parse(localStorage.getItem('yuxi-mix')) || {}; } catch (e) {} return a.find(x => D['s_' + key]?.rd?.includes(x)) || a[(m.call || 0) % a.length]; };
  const R = st.rounds.flatMap(id => Array.isArray(id) ? EYE() ? id : alt(id) : id).map(id => ({ id, ...RD[id] }));"""),
("    endR(r, sumStars(got / Q.length / 3), inn ? '电话接得真棒！'","    if (st.rounds.some(Array.isArray)) turnNo('call'); endR(r, sumStars(got / Q.length / 3), inn ? '电话接得真棒！'"),
("Q = rotate(r.id, SENT, 4), n0","Q = rotate(r.id, SENT, ear ? 3 : 4), n0"),
("split(' ').length > 2), 4), n0","split(' ').length > 2), 2), n0"),
("'四句话都搭好了！'","'句子都搭好了！'"),
("rounds: ['hs', 'blk'], title: '听音选句和拼句子', info: '听声音选句子，再把打乱的词拼成句子，约 3 分钟'","rounds: ['hs', 'wf', 'blk'], title: '听音、填空和拼句子', info: '听声音选句子，选单词填空，再把打乱的词拼成句子，约 4 分钟'"),
("rounds: ['lnk', 'dub'], tail: 'tl', title: '接下句和配音秀', info: '给上句找下句，给角色配音，再听一听选一选，约 4 分钟'","rounds: ['gf', 'lnk', 'dub'], tail: 'tl', title: '填空、接下句和配音秀', info: '语法填空，接下句或连线，给角色配音，再听一听选一选，约 4 分钟'"),
("rounds: ['c1', 'c2', 'card'], tail: 'sp', title: '看中文说英文', info: '看中文打电话，做一张自己的英文名片，约 4 分钟'","rounds: ['mx', ['c1', 'c2'], 'card'], tail: 'sp', title: '混合小考和说英文', info: '填空和接下句混着考，再打电话、做英文名片，约 4 分钟'"),
("if (EYE()) { const k = PV.no ||= {};","if (EYE()) { const k = eyeN;"),
("const EYE = () => !!PV?.eye;","const EYE = () => !!PV?.eye, eyeN = {};"),
]
CSS='''/* 18. 打卡：选词填空、上句选下句 */
.pks>p.zz{font:600 clamp(28px,3vw,38px)/1.3 var(--ui,system-ui);color:var(--mute)}
.pks.gp>p.en{color:#1f2230;font-size:clamp(38px,min(5.2vw,9vh),68px);font-weight:600}
.pks.gp u{display:inline-block;width:2.6em;height:.95em;margin:0 .12em;border-bottom:4px solid var(--ck);border-radius:12px 12px 0 0;background:var(--ck-soft);text-decoration:none;vertical-align:-.12em}
.pks.gp>div{grid-template-columns:repeat(3,minmax(0,1fr));width:min(820px,100%)}.pks.gp button{padding:8px 12px}
.pks .hit{color:var(--ck)}.ckin .wact .fex{color:#9a5b00;font-size:24px}
'''
