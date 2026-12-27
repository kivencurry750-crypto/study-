import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
S=HERE+''
t=open(S+'e9.py').read(); a=t.index('R=[\n'); c=t.index("B='备份/")
HEAD=t[:a]; TAIL=t[c:]
src=open('新界面预览/index.html',encoding='utf8').read()
i=src.index("  // 换成自己的情况来回答，不评对错，只听句子的开头说没说\n  function askMe(r) {"); j=src.index("  // 对话练完，接着做几道小题",i)
ASK=src[i:j]
NEW=r'''  // 说一句就往下走，不停在星星页。回来的是几颗星，和听到的字
  const once = (target, tip, model) => new Promise(res => { const o = { once: s => res({ s, said: (o.said || [])[0] || '' }), keep() {}, next: () => res({ s: 0, said: '' }), label: '下一句', model }; turn = readTurn(W, target, o); turn.reset(tip); });
  const hint = (txt, f) => { W.paper.querySelector('.tkh')?.remove(); const h = document.createElement('button'); h.type = 'button'; h.className = 'tkh'; h.textContent = txt; h.onclick = f; act().after(h); const off = turn.off; turn.off = () => { off(); h.remove(); }; return h; };
  // 每个环节的结尾：大星星、大字
  function endR(r, s, msg, btns = '') {
    quiet(); W.goal(); W.paper.querySelector('.tkh')?.remove(); box().className = 'tkl pg'; box().innerHTML = `<div class="rsv">${starRow(s, 'pop')}<p>${msg}</p></div>`; sfx('star');
    foot(r, s, btns);
  }
  function foot(r, s, btns = '') {
    saveStep({ rs: { ...starR(), [r.id]: Math.max(starR()[r.id] || 0, s) } });
    act().innerHTML = `<div class="row">${btns}<button type="button" class="cbtn" id="tn">${R.at(-1) === r && !st.tail ? '看成绩' : '下一步'}</button></div>`; $('#tn', W.paper).onclick = () => next(r, s);
  }
  // 配音秀：挑一个角色，一句一句演，最后和课文原声连成一段放出来
  const DIR = ['挥挥手，热情地打招呼', '有点害羞，笑着说', '好惊喜！大声说', '很好奇地问', '大方地回答，再问问对方', '很自豪地说'];
  function scene(i, role, tag1) {
    const [who, en, z] = L[i], my = who === role;
    box().innerHTML = `<div class="dbs">${[A, B].map(p => `<div class="dbp${p === who ? ' on' : ''}">${faceOf(p)}<b>${CN[p]}</b><i>${p === role ? '你来配音' : '课文原声'}</i></div>`).join('')}<div class="dbl ${who === A ? 'a' : 'b'}"><p class="dbt">${tag1 || (my ? `导演说：${DIR[i]}` : '听对方说')}</p><p class="dbe we">${lineHTML(en)}</p><p class="dbz">${esc(z)}</p></div></div>`;
  }
  function dub(r) {
    open(r); step1(0); const t = tok; box().classList.add('pg');
    box().innerHTML = `<div class="dbk"><p>你想给谁配音？</p><div>${[A, B].map(p => `<button type="button" data-p="${p}">${faceOf(p)}<b>${CN[p]}</b><span>${L.filter(x => x[0] === p).length} 句</span></button>`).join('')}</div></div>`;
    act().innerHTML = '<p>你来演，录好以后和课文原声连起来，听听你的作品</p>';
    box().querySelectorAll('[data-p]').forEach(b => { b.onclick = async () => {
      if (b.disabled) return; box().querySelectorAll('button').forEach(x => { x.disabled = true; }); b.classList.add('on'); sfx('tap'); AUTO.arm();
      if (MYREC.can && !MYREC.on) { act().innerHTML = '<p>正在打开录音……</p>'; await MYREC.allow(); if (!alive(t)) return; }
      shoot(r, b.dataset.p);
    }; });
  }
  async function shoot(r, role) {
    const clips = L.map(() => null); let got = 0, mine = 0; box().className = 'tkl pg'; W.label(r.n);
    for (let i = 0; i < L.length; i++) {
      quiet(); const t = tok, [who, en] = L[i], play = () => duoSay(spk(who) + en); scene(i, role); step1(i);
      if (who !== role) { act().innerHTML = `<p>${CN[who]}在说……</p>`; const ok = await play(); if (!alive(t)) return; await sleep(ok ? 250 : 1500); if (!alive(t)) return; continue; }
      const p = once(en, '轮到你演，点话筒', play); hint('听听原声怎么说', () => turn.again(play)); const { s } = await p; if (!alive(t)) return;
      clips[i] = await CLIP.make(MYREC.blob); if (!alive(t)) return; mine++; got += s; sfx('ok'); act().innerHTML = '<p class="bigok">这条过了！</p>'; await sleep(700); if (!alive(t)) return;
    }
    film(r, role, clips, sumStars(got / mine / 3));
  }
  async function film(r, role, clips, s) {
    quiet(); const t = tok, have = clips.some(Boolean); box().className = 'tkl pg film'; W.label('首映：听听你的作品');
    act().innerHTML = `<p>${have ? '正在放映……' : '这里录不了音，成片先用课文原声'}</p>`;
    for (let i = 0; i < L.length; i++) {
      scene(i, role, clips[i] ? '你的声音' : '课文原声'); await (clips[i] ? CLIP.play(clips[i]) : duoSay(spk(L[i][0]) + L[i][1])); if (!alive(t)) return; await sleep(300); if (!alive(t)) return;
    }
    W.goal(); sfx('win'); box().innerHTML = `<div class="dbz9"><h3>New friends</h3><p>${[A, B].map(p => `<span>${CN[p]}　<b>${p === role && have ? '你 配音' : '课文原声'}</b></span>`).join('')}</p></div>`;
    foot(r, s, '<button type="button" class="cbtn wh" id="ta">再放一遍</button><button type="button" class="cbtn wh" id="tb">换个角色演</button>'); $('#ta', W.paper).onclick = () => film(r, role, clips, s); $('#tb', W.paper).onclick = () => { AUTO.arm(); shoot(r, role === A ? B : A); };
  }
  // 我的英文名片：说对一句，填上一项。听到的字先给孩子看，改好了才写上去；只存在这台电脑上
  const ASKS = [['name', 'Name', '名字', 'What\'s your name?', 'My name\'s ...', 'My name\'s', '说出你的名字'], ['home', 'From', '家乡', 'Where are you from?', 'I\'m from ..., China.', 'I\'m from', '说出你的家乡'], ['age', 'Age', '年龄', 'How old are you?', 'I\'m ...', 'I\'m', '说出你几岁']];
  const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen'];
  const guess = (k, said) => {
    const s = said.replace(/[.,!?]/g, ' ').replace(/’/g, '\'').replace(/\s+/g, ' ').trim(), up = x => x.split(' ').filter(Boolean).slice(0, 3).map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
    if (k === 'age') { const m = s.match(/\d+/)?.[0], n = NUM.findIndex(w => new RegExp(`\\b${w}\\b`, 'i').test(s)); return m || (n > 0 ? String(n) : ''); }
    if (k === 'home') return up((s.match(/\bfrom (.*)/i)?.[1] || '').replace(/\bchina\b.*/i, ''));
    return up(s.match(/\bname(?:'s| is|s)? (.*)/i)?.[1] || '');
  };
  const readCard = () => { try { return JSON.parse(localStorage.getItem('yuxi-card')) || {}; } catch (e) { return {}; } };
  async function card(r) {
    open(r); box().classList.add('pg'); const Q = ASKS.slice(0, st.ask || 3), old = readCard(), now = {}, clips = []; let got = 0;
    const show = (k, v) => k === 'home' && v ? `${v}, China` : v, face = i => {
      const nm = now.name || ''; return `<div class="cdc"><header>My Card<small>我的英文名片</small></header><div class="cdb"><i>${esc(nm[0] || '?')}</i><dl>${Q.map(([k, en, z], j) => `<div class="${now[k] ? 'ok' : ''}${j === i ? ' on' : ''}"><dt>${en}<small>${z}</small></dt><dd>${esc(show(k, now[k] || ''))}</dd></div>`).join('')}</dl></div></div>`;
    };
    for (let i = 0; i < Q.length;) {
      quiet(); const t = tok, [k, , z, q, tip, target, zh1] = Q[i], play = () => duoSay((i % 2 ? JZ : BOY) + q); step1(i, Q.length);
      box().innerHTML = `<div class="cdw">${face(i)}<div class="cdq"><p class="q1">${esc(q)}</p><p class="q2">${esc(tip)}</p><p class="q3">${zh1}</p></div></div>`; act().innerHTML = '<p>听问题……</p>';
      await play(); if (!alive(t)) return; const p = once(target, '用整句回答', play); hint('再听一遍问题', () => turn.again(play)); const { s, said } = await p; if (!alive(t)) return;
      const clip = await CLIP.make(MYREC.blob); if (!alive(t)) return; turn?.off(); turn = null; sfx('ok');
      act().innerHTML = `<div class="cdf"><label>${z}写成<input type="text" maxlength="24" autocomplete="off" spellcheck="false" placeholder="${{ name: 'Li Ming', home: 'Beijing', age: '9' }[k]}" value="${esc(old[k] || guess(k, said))}">${k === 'home' ? '<span>, China</span>' : ''}</label><div class="row"><button type="button" class="cbtn wh" id="ta">再说一次</button><button type="button" class="cbtn" id="tn">写到名片上</button></div></div><p>电脑可能听错，不对就改一改，写拼音就行</p>`;
      const ok = await new Promise(res => { const n = $('.cdf input', act()); $('#ta', act()).onclick = () => { AUTO.arm(); res(false); }; $('#tn', act()).onclick = () => { if (!n.value.trim()) { n.focus(); n.classList.add('bad'); return; } now[k] = n.value.trim(); res(true); }; n.onkeydown = e => { if (e.key === 'Enter') $('#tn', act()).click(); }; }); if (!alive(t)) return;
      if (!ok) continue; try { localStorage.setItem('yuxi-card', JSON.stringify({ ...readCard(), ...now })); } catch (e) {}
      got += s; if (clip) clips.push(clip); sfx('star'); $('.cdc', box()).outerHTML = face(-1); act().innerHTML = '<p class="bigok">写上去了！</p>'; await sleep(1000); if (!alive(t)) return; i++;
    }
    quiet(); const s = sumStars(got / Q.length / 3); W.goal(); W.label('名片做好了'); box().innerHTML = `<div class="cdw fin">${face(-1).replace('</header>', '</header><em class="cds"><b>GREAT</b>介绍成功</em>')}</div>`; sfx('win');
    foot(r, s, clips.length ? '<button type="button" class="cbtn wh" id="ta">听听我的介绍</button>' : ''); act().insertAdjacentHTML('afterbegin', '<p>拿着名片，向家里人介绍自己吧</p>');
    if (clips.length) $('#ta', W.paper).onclick = async () => { const t = tok; for (const c of clips) { await CLIP.play(c); if (!alive(t)) return; await sleep(250); } };
  }
  // 看中文选句子：三个里挑一个，挑对了大声读出来
  const PKS = [['你叫什么名字？', 'What\'s your name?', ['Where are you from?', 'How old are you?'], A], ['我也是！', 'Me too!', ['I\'m new here.', 'What about you?'], A], ['你来自哪里？', 'Where are you from?', ['What\'s your name?', 'What about you?'], A], ['我来自英国。', 'I\'m from the UK.', ['I\'m from Shandong, China.', 'My name\'s Amy Green.'], B]];
  async function pickS(r) {
    open(r); box().classList.add('pg'); const Q = [...PKS], n0 = Q.length, low = []; let got = 0;
    for (let k = 0; k < Q.length; k++) {
      quiet(); const t = tok, [z, en, no, who] = Q[k], again = k >= n0, play = () => duoSay(spk(who) + en); let miss = 0;
      W.label(again ? '刚才没选对、没说准的，再来一次' : r.n); step1(k, Q.length);
      box().innerHTML = `<div class="pks"><p>${z}</p><div>${shuffle([en, ...no]).map(x => `<button type="button">${esc(x)}</button>`).join('')}</div></div>`; act().innerHTML = '<p>哪一句是这个意思？点一点</p>';
      await new Promise(res => { $('.pks div', box()).onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.textContent === en) { sfx('ok'); return res(); } miss++; sfx('no'); b.disabled = true; b.classList.add('no'); }; }); if (!alive(t)) return;
      box().innerHTML = `<div class="pks ok"><p>${z}</p><h3 class="we">${lineHTML(en)}</h3></div>`; act().innerHTML = '<p>选对了，听一遍</p>'; await play(); if (!alive(t)) return; await sleep(250); if (!alive(t)) return;
      const { s } = await once(en, '大声读出来', play); if (!alive(t)) return; if (!again) { got += miss ? Math.min(s, 2) : s; if ((miss || s < 2) && low.length < 2) low.push(Q[k]); if (k === n0 - 1) Q.push(...low); }
      sfx(s > 1 ? 'star' : 'ok'); act().innerHTML = `<p class="bigok">${s > 1 ? '读对了！' : '记住它，等会儿再来'}</p>`; await sleep(900); if (!alive(t)) return;
    }
    endR(r, sumStars(got / n0 / 3), '中文、英文都对上了！');
  }
  // 问句和回答连一连，连完听问句，大声说回答
  const LNK = [['What\'s your name?', 'My name\'s Amy Green.', A], ['Where are you from?', 'I\'m from the UK.', A], ['I\'m new here.', 'Me too!', B]];
  async function link(r) {
    open(r); box().classList.add('pg'); const t = tok, n = LNK.length + 1; let got = 0; step1(0, n); act().innerHTML = '<p>先点左边，再点右边能接上的那一句</p>';
    await new Promise(res => matchOne({ paper: box(), face() {} }, { q: '哪两句能接上？', pairs: LNK.map(([a, b]) => [a, b]), say: LNK.map(([a, , w]) => spk(w) + a) }, res)); if (!alive(t)) return;
    for (let i = 0; i < LNK.length; i++) {
      quiet(); const t1 = tok, [a, b, w] = LNK[i], ask = () => duoSay(spk(w) + a); step1(i + 1, n);
      box().innerHTML = `<div class="pks ok"><p class="en">${esc(a)}</p><h3 class="we">${lineHTML(b)}</h3></div>`; act().innerHTML = '<p>听……</p>'; await ask(); if (!alive(t1)) return; await sleep(250); if (!alive(t1)) return;
      const { s } = await once(b, '大声说出回答', () => duoSay(spk(w === A ? B : A) + b)); if (!alive(t1)) return; got += s; sfx('ok');
    }
    endR(r, sumStars(got / LNK.length / 3), '一问一答，接得真好！');
  }
  // 句子积木：看中文，点积木拼成一句；拼好了积木翻过去，凭记忆说出来
  const BLK = [['Where are you from?', '你来自哪里？', A], ['My name\'s Amy Green.', '我叫埃米·格林。', B], ['I\'m from Shandong, China.', '我来自中国山东。', A], ['What about you?', '你呢？', B]];
  async function blk(r) {
    open(r); box().classList.add('pg'); const Q = [...BLK], n0 = Q.length, low = []; let got = 0;
    for (let k = 0; k < Q.length; k++) {
      quiet(); const t = tok, [en, z, who] = Q[k], ws = en.split(' '), again = k >= n0, play = () => duoSay(spk(who) + en); let mix = shuffle(ws); if (mix.join() === ws.join()) mix = [...ws].reverse();
      W.label(again ? '没说准的，再拼一次' : r.n); step1(k, Q.length);
      box().innerHTML = `<div class="bkw"><p>${z}</p><div class="bks">${ws.map(w => `<span>${esc(w)}</span>`).join('')}</div><div class="bkt">${mix.map(w => `<button type="button">${esc(w)}</button>`).join('')}</div></div>`; act().innerHTML = '<p>按顺序点积木，拼成这句话</p>';
      const S1 = $('.bks', box());
      await new Promise(res => { let at = 0; $('.bkt', box()).onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.textContent !== ws[at]) { sfx('no'); b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 400); return; } sfx('tap'); b.disabled = true; S1.children[at++].classList.add('in'); if (at === ws.length) res(); }; }); if (!alive(t)) return;
      act().innerHTML = '<p>拼好了，听一遍</p>'; await play(); if (!alive(t)) return; await sleep(300); if (!alive(t)) return;
      $('.bkw', box()).classList.add('flip'); let seen = false; const p = once(en, '积木翻过去了，说出整句', play); hint('想不起来？翻开看看', e => { seen = true; $('.bkw', box()).classList.remove('flip'); });
      let { s } = await p; if (!alive(t)) return; if (seen) s = Math.min(s, 2); $('.bkw', box()).classList.remove('flip'); $('.bkw', box()).classList.add('good');
      if (!again) { got += s; if (s < 2 && low.length < 2) low.push(Q[k]); if (k === n0 - 1) Q.push(...low); } sfx(s > 1 ? 'star' : 'ok'); act().innerHTML = `<p class="bigok">${s > 1 ? '说对了！' : '记住它，等会儿再来'}</p>`; await sleep(1100); if (!alive(t)) return;
    }
    endR(r, sumStars(got / n0 / 3), '四句话都搭好了！');
  }
  // 打电话：没有英文字，听对方说什么，按中文任务自己接话
  const CALLS = {
    c1: { who: A, T: [{ h: 'Hi! I\'m Zhang Peng. What\'s your name?', t: '告诉他你的名字', x: 'My name\'s', tip: 'My name\'s ...' }, { t: '告诉他你是新来的', x: 'I\'m new here.' }, { h: ['Me too!', 'Where are you from?'], t: '告诉他你来自哪里', x: 'I\'m from', tip: 'I\'m from ..., China.' }, { t: '反问他：你呢？', x: 'What about you?', end: 'I\'m from Shandong, China.' }] },
    c2: { who: B, T: [{ t: '问她叫什么名字', x: 'What\'s your name?' }, { h: 'My name\'s Amy Green. I\'m new here.', t: '告诉她，你也是新来的', x: 'Me too!' }, { t: '问她从哪里来', x: 'Where are you from?' }, { h: 'I\'m from the UK. What about you?', t: '告诉她你来自哪里', x: 'I\'m from', tip: 'I\'m from ..., China.' }] }
  };
  async function call(r) {
    open(r); step1(0); box().classList.add('pg'); const { who, T: Q } = CALLS[r.id], inn = r.id === 'c1', nm = CN[who]; let got = 0, t = tok;
    const phone = (state, right) => { box().innerHTML = `<div class="phw"><div class="phn ${state === 'talk' ? 'talk' : ''}">${faceOf(who)}<b>${nm}</b><span>${{ ring: inn ? '来电话了' : '准备拨打', talk: '正在说话', you: '在听你说' }[state]}</span></div><div class="pht">${right}</div></div>`; };
    phone('ring', `<p class="ph1">${inn ? `${nm}打来电话` : `给 ${nm} 打个电话`}</p><p class="ph2">${inn ? '电话里看不到字，仔细听，用英语回答' : '这次你先开口，看中文任务，用英语说'}</p>`); act().innerHTML = `<button type="button" class="cbtn cal" id="tn">${inn ? '接电话' : '拨打'}</button>`; sfx('star');
    await new Promise(res => { $('#tn', act()).onclick = () => { sfx('tap'); AUTO.arm(); res(); }; }); if (!alive(t)) return;
    const hear = async h => { phone('talk', '<p class="ph1">听……</p>'); act().innerHTML = ''; for (const x of [h].flat()) { const ok = await duoSay(spk(who) + x); if (!alive(t)) return false; if (!ok) $('.pht', box()).innerHTML = `<p class="ph1">${esc(x)}</p>`; await sleep(ok ? 250 : 1800); if (!alive(t)) return false; } return true; };
    for (let i = 0; i < Q.length; i++) {
      const x = Q[i]; let best = 0; step1(i, Q.length);
      for (let k = 0; k < 2; k++) {
        quiet(); t = tok; if (x.h && !k && !await hear(x.h)) return; if (!alive(t)) return;
        const line = x.tip || x.x, tip = `<p class="ph3">${esc(line)}</p>`; let seen = !!k; phone('you', `<p class="ph2">${k ? '信号不好，再说一次' : '你来说'}</p><p class="ph1">${x.t}</p>${k ? tip : ''}`);
        const p = once(x.x, '点话筒，用英语说', x.h ? () => duoSay(spk(who) + [x.h].flat().at(-1)) : async () => {}); if (!k) hint('想不起来？看提示', () => { seen = true; if (!$('.ph3', box())) $('.pht', box()).insertAdjacentHTML('beforeend', tip); $('.tkh', W.paper)?.remove(); });
        const { s } = await p; if (!alive(t)) return; best = Math.max(best, seen ? Math.min(s, 2) : s); if (s > 1) break;
      }
      got += best; sfx('ok'); if (x.end) { quiet(); t = tok; if (!await hear(x.end)) return; }
    }
    endR(r, sumStars(got / Q.length / 3), inn ? '电话接得真棒！' : `${nm} 听懂你说的了！`, '<button type="button" class="cbtn wh" id="ta">再打一次</button>'); $('#ta', W.paper).onclick = () => { AUTO.arm(); start(ri); };
  }
'''
CSS=open(S+'c11.css',encoding='utf8').read()
def one(s): return s
R=[
("rounds: ['f', 'g', 'me'], ask: 2, tail: 'fw', title: '听音跟读', info: '跟读，补词说整句，再说说自己，约 4 分钟'","rounds: ['f', 'pk', 'card'], ask: 2, tail: 'fw', title: '跟读和英文名片', info: '跟读，看中文选句子，再做一张自己的英文名片，约 4 分钟'"),
("rounds: ['p', 'k1', 'k2'], title: '看提示复述', info: '看提示说整句，再和汤圆、饺子接话，约 3 分钟'","rounds: ['blk', 'dub', 'c2'], title: '拼句子和配音秀', info: '把打乱的词拼成句子，给角色配音，再看中文打电话说英文，约 4 分钟'"),
("rounds: ['r1', 'r2'], tail: 'tl', title: '角色对话和听力', info: '和汤圆、饺子对话，再听一听选一选，约 2 分钟', part: 'post', lay: 4, day: 4, min: 2","rounds: ['lnk', 'c1'], tail: 'tl', title: '问答连线和接电话', info: '给问句找到回答，接张鹏的电话，再听一听选一选，约 3 分钟', part: 'post', lay: 4, day: 4, min: 3"),
("part: 'post', lay: 2, day: 2, min: 3, was: [['ld'], old]","part: 'post', lay: 2, day: 2, min: 4, was: [['ld'], old]"),
("playTalk(u, l, { ...st, rounds: ['me'], from: st })","playTalk(u, l, { ...st, rounds: ['card'], from: st })"),
("b2: { s: '背提问', n: '换过来：你来问', me: A, hide: 1 }, me: { s: '说自己', n: '说说你自己', ask: 1 } };","b2: { s: '背提问', n: '换过来：你来问', me: A, hide: 1 },\n    dub: { s: '配音秀', n: '配音秀：你来演', run: dub }, card: { s: '做名片', n: '做我的英文名片', ask: 1, run: card }, blk: { s: '句子积木', n: '句子积木', run: blk }, c1: { s: '接电话', n: '接电话', run: call }, pk: { s: '选句子', n: '看中文，选英文句子', run: pickS }, lnk: { s: '连一连', n: '问句和回答连一连', run: link }, c2: { s: '打电话', n: '打电话', run: call } };"),
("p: { s: '复述', n: '看提示，说出整句', me: 'all', hide: 1, cue: 1, re: 1 },\n    g: { s: '补词', n: '补上空格里的词，说出整句', me: 'all', hide: 1, gap: 1, re: 1 }, k1: { s: '我来答', n: '接话：你演 Amy', me: B, hide: 1, gap: 1 }, k2: { s: '我来问', n: '换过来：你演张鹏', me: A, hide: 1, gap: 1 },\n","\n"),
("quiet = () => { tok++; turn?.off(); turn = null; stopRead(); stopSay(); };\n  cur.cleanup = () => { quiet(); W?.close(); W = null; };\n  const doneR","quiet = () => { tok++; turn?.off(); turn = null; stopRead(); stopSay(); CLIP.stop(); };\n  cur.cleanup = () => { quiet(); W?.close(); W = null; };\n  const doneR"),
("  const step1 = (i, n = L.length) => W.prog((ri + i / n) / R.length, `${Math.min(i + 1, n)} / ${n}`);","  const step1 = (i, n = L.length) => { W.prog((ri + i / n) / R.length, `${Math.min(i + 1, n)} / ${n}`); W.track(i, n); };"),
("</button><div class=\"ckp\"><i></i></div><b class=\"ckn\"></b>","</button><div class=\"ckm\"><p class=\"ckt\"></p><div class=\"ckp\"><i></i></div></div><b class=\"ckn\"></b>"),
("<div class=\"wbrd\"><p class=\"ckt\"></p><div class=\"wpap\" tabindex=\"-1\"></div></div>`;\n  document.body.append(el); document.body.classList.add('walking');\n  const paper = $('.wpap', el), back = document.activeElement, key","<div class=\"wbrd\"><div class=\"wpap\" tabindex=\"-1\"></div></div><div class=\"ckw\" aria-hidden=\"true\" hidden></div>`;\n  document.body.append(el); document.body.classList.add('walking');\n  const paper = $('.wpap', el), back = document.activeElement, key"),
("    at(i, hop, txt) { api.prog(Math.min(1, i / n), txt || `${Math.min(i + 1, n)} / ${n}`); paper.scrollTop = 0; },","""    at(i, hop, txt) { api.prog(Math.min(1, i / n), txt || `${Math.min(i + 1, n)} / ${n}`); api.track(Math.min(i, n), n); paper.scrollTop = 0; },
    // 汤圆跳木桩：做好一句往前跳一根，最后跳到小旗子那里。只是陪着走，不用等它
    track(i, m) {
      const w = $('.ckw', el); if (tk.m !== m) { tk = { m, i }; w.hidden = false; el.classList.add('trk'); w.style.setProperty('--m', m); w.innerHTML = `<ol>${Array.from({ length: m + 1 }, (_, j) => `<li>${STUMP}${j === m ? '<svg class="flag" viewBox="0 0 40 60"><path d="M8 4V58" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/><path d="M10 6L36 15L10 26Z" fill="#e8553c"/></svg>' : ''}</li>`).join('')}</ol>${heroHTML('k' + Date.now())}`; }
      const up = i > tk.i; tk.i = i; w.style.setProperty('--i', i); [...w.querySelectorAll('li')].forEach((li, j) => { li.classList.toggle('past', j < i); li.classList.toggle('on', j === i); });
      const h = $('.hero2', w); $('.ty', h).setAttribute('class', 'ty f-' + (i === m ? 'happy' : 'smile')); if (up) { h.classList.remove('hop'); void h.offsetWidth; h.classList.add('hop'); sfx('hop'); }
      w.classList.toggle('goal', i === m); if (i === m && up) w.insertAdjacentHTML('beforeend', CONF());
    },
    goal() { if (tk.m) api.track(tk.m, tk.m); },"""),
("  const api = {\n    el, paper, n, plain: true,","  let tk = {};\n  const api = {\n    el, paper, n, plain: true,"),
("  $('#mall', el).onclick = () => allPanel(u);\n}","""  $('#mall', el).onclick = () => allPanel(u);
  const rolls = past ? 0 : diceLeft(done.filter(Boolean).length);
  if (rolls) { const b = document.createElement('button'); b.type = 'button'; b.className = 'mbtn'; b.id = 'mdice'; b.textContent = `掷骰子 ${rolls} 次`; $('.wsum', el).before(b); b.onclick = () => dicePanel(u, done.filter(Boolean).length); }
}
// 掷骰子走几步：每过一关送一次，走一圈得一朵小红花。只是玩，单独记，不影响打卡
const DICEK = 'yuxi-dice', diceOf = () => { let r = {}; try { r = JSON.parse(localStorage.getItem(DICEK)) || {}; } catch (e) {} return { at: 0, star: 0, lap: 0, ...r, used: r.d === today() ? r.used || 0 : 0, d: today() }; }, diceLeft = n => Math.max(0, n - diceOf().used);
function dicePanel(u, n) {
  const N = 16, SP = { 3: 's', 6: 'g', 9: 's', 13: 's' }, el = document.createElement('div'); el.className = 'mpanel dcp'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', '掷骰子');
  const cell = i => i < 6 ? [i + 1, 1] : i < 8 ? [6, i - 4] : i < 14 ? [14 - i, 4] : [1, 17 - i], pip = k => `<svg viewBox="0 0 90 90"><rect x="3" y="3" width="84" height="84" rx="18" fill="#fff" stroke="#d9ccae" stroke-width="4"/>${[[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]][k].map(j => `<circle cx="${22 + j % 3 * 23}" cy="${22 + (j / 3 | 0) * 23}" r="8" fill="${k === 1 ? '#dc3d43' : '#2b2440'}"/>`).join('')}</svg>`;
  let r = diceOf(), busy = false; const save = () => { if (!PV) try { localStorage.setItem(DICEK, JSON.stringify(r)); } catch (e) {} };
  el.innerHTML = `<div class="mp1"><header><h2>掷骰子，走一圈</h2><button type="button" class="wx" aria-label="关闭"><svg viewBox="0 0 24 24"><path d="M5.5 5.5l13 13M18.5 5.5l-13 13"/></svg></button></header><div class="dcb">${Array.from({ length: N }, (_, i) => `<i style="grid-area:${cell(i)[1]}/${cell(i)[0]}" class="${SP[i] || ''}">${i ? { s: STAR, g: '再走 2 步' }[SP[i]] || '' : '起点'}</i>`).join('')}<div class="dcm1"><div class="dcd">${pip(6)}</div><button type="button" class="cbtn" id="dgo"></button><p></p></div>${heroHTML('d' + Date.now(), 'happy')}</div></div>`;
  const hero = $('.hero2', el), put1 = hop => { const [x, y] = cell(r.at); hero.style.gridArea = `${y}/${x}`; if (hop) { hero.classList.remove('hop'); void hero.offsetWidth; hero.classList.add('hop'); sfx('hop'); } }, draw = m => { const k = diceLeft(n); $('p', el).textContent = `${m ? m + ' ' : ''}星星 ${r.star} 颗，小红花 ${r.lap} 朵`; $('#dgo', el).textContent = k ? `掷骰子（还有 ${k} 次）` : '今天掷完了'; $('#dgo', el).disabled = !k; };
  const walk = async k => { for (; k--;) { r.at = (r.at + 1) % N; if (!r.at) r.lap++; put1(true); await sleep(230); } };
  $('#dgo', el).onclick = async () => {
    if (busy || !diceLeft(n)) return; busy = true; const k = 1 + Math.floor(Math.random() * 6), lap = r.lap, at0 = r.at; let to = at0 + k, m = `走了 ${k} 步。`; if (SP[to % N] === 'g') to += 2;
    const star = r.star + (SP[to % N] === 's' ? 1 : 0), end = { ...r, used: r.used + 1, at: to % N, lap: lap + (to >= N ? 1 : 0), star }; const now = r; r = end; save(); r = { ...now, used: end.used }; $('#dgo', el).disabled = true;
    for (let j = 0; j < 6; j++) { $('.dcd', el).innerHTML = pip(1 + Math.floor(Math.random() * 6)); await sleep(70); } $('.dcd', el).innerHTML = pip(k); sfx('ok'); await walk(k); if (to - at0 > k) { await sleep(250); await walk(2); m += '踩到加油格，又走 2 步。'; }
    r = end; if (SP[r.at] === 's') { m += '捡到一颗星星！'; sfx('star'); } if (r.lap > lap) { m += '走完一圈，得到一朵小红花！'; sfx('win'); } busy = false; draw(m);
  };
  const shut = () => { el.remove(); if (mapEl) mapView(u); }; $('.wx', el).onclick = shut; el.onclick = e => { if (e.target === el) shut(); }; mapEl.append(el); put1(); draw();
}"""),
("r.ask ? askMe(r) : (open(r), paint(r)","r.run ? r.run(r) : (open(r), paint(r)"),
("<button type=\"button\" class=\"tz\" aria-pressed=\"${zh}\">译</button></div><div class=\"wact\"></div></div></div>`;\n    W.paper.querySelectorAll('[data-r]')","<button type=\"button\" class=\"tz\" aria-pressed=\"${zh}\" ${r.run ? 'hidden' : ''}>译</button></div><div class=\"wact\"></div></div></div>`;\n    W.paper.querySelectorAll('[data-r]')"),
("box().classList.toggle('one', all); box().classList.toggle('gps', !!r.gap);","box().classList.toggle('one', all); box().classList.toggle('pair', !all); box().classList.toggle('gps', !!r.gap);"),
("      box().classList.remove('one'); box().classList.toggle('zh', zh); focus(-1); const s = sumStars(got / mine / 3), last = R.at(-1) === r;\n      act().innerHTML = `${starRow(s, 'pop')}<p>${s === 3 ? '说得真流利！' : '说完整段了！再练一遍会更熟'}</p><div","      const s = sumStars(got / mine / 3), last = R.at(-1) === r; W.goal(); box().className = 'tkl pg'; box().innerHTML = `<div class=\"rsv\">${starRow(s, 'pop')}<p>${s === 3 ? '说得真流利！' : '说完整段了！再练一遍会更熟'}</p></div>`;\n      act().innerHTML = `<div"),
(ASK,NEW),
("  if (all1()) saveStep({ rd: [], rs: {} });\n","  if (all1() || rec().done && doneR().some(x => !R.some(r => r.id === x))) saveStep({ rd: [], rs: {} });\n"),
("  function result(s, ws, self) {\n    tries++; lastAct = Date.now(); st = 'done'; paint(ws);","  function result(s, ws, self) {\n    if (o.once) { lastAct = Date.now(); quietly(); st = 'done'; return o.once(s); }\n    tries++; lastAct = Date.now(); st = 'done'; paint(ws);"),
("  function rate(q) {\n    st = 'done'; act()","  function rate(q) {\n    if (o.once) return result(2);\n    st = 'done'; act()"),
("      await MYREC.stop(); if (!live(t)) return;\n      if (code === 'ended')","      await MYREC.stop(); if (!live(t)) return; o.said = alts;\n      if (code === 'ended')"),
("        await MYREC.stop(); if (!live(t)) return;\n        if (/not_granted","        await MYREC.stop(); if (!live(t)) return; o.said = alts;\n        if (/not_granted"),
("if (r.star === 1 && !weak) {","if (r.star === 1 && !weak && !o.once) {"),
("  const a = new Audio(), can = !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);","  let blob = null; const a = new Audio(), can = !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);"),
("if (url) URL.revokeObjectURL(url); url = ''; };\n  const off = m","if (url) URL.revokeObjectURL(url); url = ''; blob = null; };\n  const off = m"),
("    get on() { return can && ok; }, get ask()","    can, get blob() { return blob; }, get on() { return can && ok; }, get ask()"),
("drop(); url = URL.createObjectURL(new Blob(m.bits, { type: m.r.mimeType })); return true;","drop(); blob = new Blob(m.bits, { type: m.r.mimeType }); url = URL.createObjectURL(blob); return true;"),
("// 录一句。手动：点话筒录","""// 把录音剪掉前后的空白、调到差不多响，好和原声连起来放。只留在内存里，关掉这一页就没了
const CLIP = (() => {
  let src = null, end = null;
  return {
    async make(b) {
      if (!b) return null;
      try {
        AC ||= new (window.AudioContext || window.webkitAudioContext)(); const d = await AC.decodeAudioData(await b.arrayBuffer()), x = d.getChannelData(0), n = Math.round(d.sampleRate * .02), V = [];
        for (let i = 0; i + n <= x.length; i += n) { let q = 0; for (let k = i; k < i + n; k++) q += x[k] * x[k]; V.push(Math.sqrt(q / n)); }
        const top = Math.max(0, ...V); if (top < .004) return null; const a = V.findIndex(v => v > top * .12), z = V.findLastIndex(v => v > top * .12);
        return { d, at: Math.max(0, a * .02 - .12), len: (z - a) * .02 + .35, g: Math.min(8, .25 / top) };
      } catch (e) { return null; }
    },
    play(c) { CLIP.stop(); return new Promise(res => { end = res; try { if (AC.state === 'suspended') AC.resume(); const s = src = AC.createBufferSource(), g = AC.createGain(); s.buffer = c.d; g.gain.value = c.g; s.connect(g).connect(AC.destination); s.onended = () => res(); s.start(0, c.at, c.len); } catch (e) { res(); } }); },
    stop() { try { src?.stop(); } catch (e) {} src = null; end?.(); end = null; }
  };
})();
// 录一句。手动：点话筒录"""),
]
for o,_ in R:
    if src.count(o)!=1: print('COUNT',src.count(o),o[:120])
TAIL=TAIL.replace('打卡句子页一屏前','重做口语打卡前')
open(S+'e11.py','w',encoding='utf8').write(HEAD+'R='+ascii(R)+'\nCSS='+ascii(CSS)+'\n'+TAIL)
