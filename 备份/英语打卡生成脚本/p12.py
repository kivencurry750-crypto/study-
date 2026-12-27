import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
S=HERE+''
t=open(S+'e9.py').read(); HEAD=t[:t.index('R=[\n')]; TAIL=t[t.index("B='备份/"):]
src=open('新界面预览/index.html',encoding='utf8').read()
def cut(a,b):
    i=src.index(a); return src[i:src.index(b,i)]
oldPK=cut("  // 看中文选句子：三个里挑一个","  // 问句和回答连一连")
oldLK=cut("  // 问句和回答连一连","  // 句子积木：看中文")
oldB0=cut("  const BLK = [[","  async function blk(r) {")
newPK=r'''  // 课文里的句子都备着，每次轮着出几句，再练的时候题目不一样
  const SENT = [['你叫什么名字？', 'What\'s your name?', A], ['你来自哪里？', 'Where are you from?', A], ['我是新来的。', 'I\'m new here.', B], ['我来自英国。', 'I\'m from the UK.', B], ['我也是！', 'Me too!', A], ['你呢？', 'What about you?', B], ['我来自中国山东。', 'I\'m from Shandong, China.', A], ['我叫埃米·格林。', 'My name\'s Amy Green.', B], ['你几岁了？', 'How old are you?', A], ['嗨！我是张鹏。', 'Hi! I\'m Zhang Peng.', A]];
  // 三个里挑一个：看中文挑，或者只听声音挑。挑对了大声读出来
  async function pickS(r) {
    open(r); box().classList.add('pg'); const ear = r.id === 'hs', Q = rotate(r.id, SENT, 4), n0 = Q.length, low = []; let got = 0;
    for (let k = 0; k < Q.length; k++) {
      quiet(); const t = tok, [z, en, who] = Q[k], again = k >= n0, play = () => duoSay(spk(who) + en); let miss = 0;
      W.label(again ? '刚才没选对、没说准的，再来一次' : r.n); step1(k, Q.length);
      const no = shuffle(SENT.filter(x => x[1] !== en)).slice(0, 2).map(x => x[1]);
      box().innerHTML = `<div class="pks">${ear ? `<button type="button" class="ear" aria-label="再听一遍">${I.spk}<span>再听一遍</span></button>` : `<p>${z}</p>`}<div>${shuffle([en, ...no]).map(x => `<button type="button">${esc(x)}</button>`).join('')}</div></div>`; act().innerHTML = `<p>${ear ? '听到的是哪一句？点一点' : '哪一句是这个意思？点一点'}</p>`;
      if (ear) { $('.ear', box()).onclick = play; play(); }
      await new Promise(res => { $('.pks div', box()).onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.textContent === en) { sfx('ok'); return res(); } miss++; sfx('no'); b.disabled = true; b.classList.add('no'); }; }); if (!alive(t)) return; stopSay();
      box().innerHTML = `<div class="pks ok"><p>${z}</p><h3 class="we">${lineHTML(en)}</h3></div>`; act().innerHTML = '<p>选对了，听一遍</p>'; await play(); if (!alive(t)) return; await sleep(250); if (!alive(t)) return;
      const { s } = await once(en, '大声读出来', play); if (!alive(t)) return; if (!again) { got += miss ? Math.min(s, 2) : s; if ((miss || s < 2) && low.length < 2) low.push(Q[k]); if (k === n0 - 1) Q.push(...low); }
      sfx(s > 1 ? 'star' : 'ok'); act().innerHTML = `<p class="bigok">${s > 1 ? '读对了！' : '记住它，等会儿再来'}</p>`; await sleep(900); if (!alive(t)) return;
    }
    endR(r, sumStars(got / n0 / 3), ear ? '耳朵真灵，句子都听出来了！' : '中文、英文都对上了！');
  }
'''
newLK=r'''  // 接下句：给上句找下句。一次是连线，再练时换成听上句直接选
  const LNK = [[['What\'s your name?', 'My name\'s Amy Green.', A], ['Where are you from?', 'I\'m from the UK.', A], ['I\'m new here.', 'Me too!', B]], [['What\'s your name?', 'Hi! I\'m Zhang Peng.', B], ['Where are you from?', 'I\'m from Shandong, China.', B], ['I\'m new here.', 'Me too!', B]]];
  async function link(r) {
    open(r); box().classList.add('pg'); const c = turnNo('lnk'), Q = LNK[(c >> 1) % 2], pick = c % 2, n = Q.length + (pick ? 0 : 1); let got = 0;
    if (!pick) {
      const t = tok; step1(0, n); act().innerHTML = '<p>先点左边，再点右边能接上的那一句</p>';
      await new Promise(res => matchOne({ paper: box(), face() {} }, { q: '哪两句能接上？', pairs: Q.map(([a, b]) => [a, b]), say: Q.map(([a, , w]) => spk(w) + a) }, res)); if (!alive(t)) return;
    }
    for (let i = 0; i < Q.length; i++) {
      quiet(); const t1 = tok, [a, b, w] = Q[i], ask = () => duoSay(spk(w) + a), ans = () => duoSay(spk(w === A ? B : A) + b); let miss = 0; step1(i + (pick ? 0 : 1), n);
      if (pick) {
        box().innerHTML = `<div class="pks"><p class="en">${esc(a)}</p><div>${shuffle(Q.map(x => x[1])).map(x => `<button type="button">${esc(x)}</button>`).join('')}</div></div>`; act().innerHTML = '<p>下一句该怎么接？点一点</p>'; ask();
        await new Promise(res => { $('.pks div', box()).onclick = e => { const x = e.target.closest('button'); if (!x || x.disabled) return; if (x.textContent === b) { sfx('ok'); return res(); } miss++; sfx('no'); x.disabled = true; x.classList.add('no'); }; }); if (!alive(t1)) return; stopSay();
      }
      box().innerHTML = `<div class="pks ok"><p class="en">${esc(a)}</p><h3 class="we">${lineHTML(b)}</h3></div>`; act().innerHTML = '<p>听……</p>'; await ask(); if (!alive(t1)) return; await sleep(250); if (!alive(t1)) return;
      const { s } = await once(b, '大声说出下一句', ans); if (!alive(t1)) return; got += miss ? Math.min(s, 2) : s; sfx('ok');
    }
    endR(r, sumStars(got / Q.length / 3), '一问一答，接得真好！');
  }
'''
fsOld=cut("rounds: ['blk', 'dub', 'c2'], title","part: 'post', lay: 2, day: 2, min: 4")
jtOld=cut("rounds: ['lnk', 'c1'], tail: 'tl'","part: 'post', lay: 4, day: 4, min: 3")
dlOld=cut("rounds: ['f', 'pk', 'card'], ask: 2","part: 'post', lay: 1, day: 1, min: 4")
R=[
(dlOld,"rounds: ['f', 'pk'], ask: 2, tail: 'fw', title: '跟读和选句子', info: '跟读课文，看中文选英文句子，再跟读单词，约 4 分钟', "),
(fsOld,"rounds: ['hs', 'blk'], title: '听音选句和拼句子', info: '听声音选句子，再把打乱的词拼成句子，约 3 分钟', "),
(jtOld,"rounds: ['lnk', 'dub'], tail: 'tl', title: '接下句和配音秀', info: '给上句找下句，给角色配音，再听一听选一选，约 4 分钟', "),
("rounds: ['b1', 'b2'], tail: 'sp', title: '背对话', info: '遮住字背对话，看中文说英文，约 2 分钟', part: 'post', lay: 7, day: 7, min: 2 }","rounds: ['c1', 'c2', 'card'], tail: 'sp', title: '看中文说英文', info: '看中文打电话，做一张自己的英文名片，约 4 分钟', part: 'post', lay: 7, day: 7, min: 4 }"),
("info: '看图选词，再看图大声说', play: ['pick', 'say']","info: '看图选单词，看中文选单词，选对了读出来', play: [['img', 'say'], ['zhw', 'say']]"),
("title: '单词：听音选图', info: '听音选图，猜哪个不见了，再放进句子里说', play: ['pick', 'gone', 'sent']","title: '单词：听音选词', info: '听声音选单词，再换一种玩法大声说', play: [['ear', 'gone'], ['ear', 'zhw'], ['ear', 'sent']]"),
("title: '单词：连线配对', info: '把英文单词和正确的中文意思配对', part","title: '单词：打乱字母拼单词', info: '把打乱的字母拼成单词，拼好了读出来', play: [['abc', 'zhw'], ['abc', 'ear']], part"),
("    say: () => shuffle(ws).map(w => ({ name: '看图，大声说', sp: w })),","    say: () => shuffle(ws).map(w => ({ name: '看图，大声说', sp: w })),\n    ...Object.fromEntries([['img', '看图选单词'], ['zhw', '看中文选单词'], ['ear', '听声音选单词'], ['abc', '拼单词']].map(([m, name]) => [m, () => shuffle(ws.filter(w => m !== 'abc' || w.en.length > 2)).map(w => ({ name, wc: w, m, ws }))])),"),
("runLevel(st.title, st.play.flatMap(k => F[k]())","runLevel(st.title, (Array.isArray(st.play[0]) ? st.play[turnNo(st.id) % st.play.length] : st.play).flatMap(k => F[k]())"),
("// 先记住四张图，盖住一张，说出不见的是哪个\n",r'''// 第几次做：每打开一次加一，题目就轮着换。只管换题，和打卡记录没有关系
const turnNo = id => { let m = {}; try { m = JSON.parse(localStorage.getItem('yuxi-mix')) || {}; } catch (e) {} const n = m[id] || 0; try { localStorage.setItem('yuxi-mix', JSON.stringify({ ...m, [id]: n + 1 })); } catch (e) {} return n; };
const rotate = (id, L, k) => { const n = turnNo(id) * k; return shuffle(Array.from({ length: k }, (_, i) => L[(n + i) % L.length])); };
// 选单词（看图、看中文、只听声音）或者把打乱的字母拼成单词；做对了大声读出来
function chooseWord(W, w, m, ws, setTurn, done) {
  const P = W.paper, abc = m === 'abc', pic = `<div class="wcp">${wordPic(w, true)}</div>`, play = () => sayW(w), L = w.en.split(''); let miss = 0, s1 = 0, mix = shuffle(L); if (mix.join() === L.join()) mix = [...L].reverse();
  const top = m === 'ear' ? `<button type="button" class="ear" aria-label="再听一遍">${I.spk}<span>再听一遍</span></button>` : m === 'img' ? pic : `<p>${esc(w.zh)}</p>`, tip = { img: '这幅图是哪个单词？', zhw: '这个意思是哪个单词？', ear: '听到的是哪个单词？', abc: '按顺序点字母，拼出这个单词' }[m];
  P.innerHTML = `<div class="wcs">${abc ? `<div class="bkw">${top}<div class="bks">${L.map(x => `<span>${esc(x)}</span>`).join('')}</div><div class="bkt">${mix.map(x => `<button type="button">${esc(x)}</button>`).join('')}</div></div>` : `<div class="pks w">${top}<div>${shuffle(ws).map(x => `<button type="button">${esc(x.en)}</button>`).join('')}</div></div>`}<div class="wact"><p>${tip}</p></div></div>`;
  if (m === 'ear') { $('.ear', P).onclick = play; play(); }
  const ok = () => {
    stopSay(); sfx('ok'); $('.wcs', P).innerHTML = `<div class="pks w ok">${pic}<h3 class="we"><span>${esc(w.en)}</span></h3><p class="z">${esc(w.zh)}</p></div><div class="wact"></div>`;
    const t = readTurn(W, w.en, { keep: s => { s1 = Math.max(s1, s); }, next: () => done(!miss && s1 >= 2), label: '下一个', auto: true, model: play }); setTurn(t); t.again(play, '大声读出来');
  };
  if (abc) { let at = 0; $('.bkt', P).onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.textContent !== L[at]) { miss++; sfx('no'); b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 400); return; } sfx('tap'); b.disabled = true; $('.bks', P).children[at++].classList.add('in'); if (at === L.length) setTimeout(() => { if (P.contains(b)) ok(); }, 500); }; }
  else $('.pks > div:last-child', P).onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.textContent === w.en) return ok(); miss++; sfx('no'); b.disabled = true; b.classList.add('no'); };
}
// 先记住四张图，盖住一张，说出不见的是哪个
'''),
("    if (p.gone) return goneWord","    if (p.wc) return chooseWord(W, p.wc, p.m, p.ws, t => { turn = t; }, done);\n    if (p.gone) return goneWord"),
("run: pickS }, lnk: { s: '连一连', n: '问句和回答连一连', run: link }","run: pickS }, hs: { s: '听音选句', n: '听声音，选句子', run: pickS }, lnk: { s: '接下句', n: '给上句找下句', run: link }"),
("2: '复述、听音选图', 4: '角色对话、连线', 7: '背对话、打乱填空'","2: '听音选句、拼句子', 4: '接下句、配音秀', 7: '看中文说英文'"),
(oldPK,newPK),(oldLK,newLK),(oldB0,""),
("const Q = [...BLK], n0","const Q = rotate('blk', SENT.filter(x => x[1].split(' ').length > 2), 4), n0"),
("[en, z, who] = Q[k], ws = en.split(' ')","[z, en, who] = Q[k], ws = en.split(' ')"),
]
for o,_ in R:
    if src.count(o)!=1: print('COUNT',src.count(o),o[:120])
CSS='''/* 16. 2026-12-23 选单词、拼字母 */
.pks .ear{display:flex;align-items:center;justify-content:center;gap:14px;width:auto;min-width:260px;min-height:88px;border-radius:44px;border:0;background:var(--ck);color:#fff;font:700 28px/1 var(--ui,system-ui)}.ear svg{width:38px;height:38px;fill:currentColor}
.wcs{display:grid;grid-template-rows:minmax(0,1fr) auto;gap:14px;height:100%;min-height:0;align-items:center}.wcs .wact{display:grid;justify-items:center;gap:8px;min-height:120px;align-content:center;text-align:center}
.wcs p,.wcs h3{margin:0}.wcs .pks{gap:clamp(12px,2.4vh,24px)}.pks.w>div:last-child:not(.wcp){grid-template-columns:1fr 1fr}.pks.w button:not(.ear){min-height:84px;font-size:clamp(32px,4vw,50px)}
.pks>.wcp{display:block;width:min(300px,40vw)}.wcp svg,.wcp img{display:block;width:100%;height:auto;max-height:clamp(130px,28vh,230px)}.pks .z{font-size:32px!important;font-weight:500!important;color:var(--mute)}
.wcs .bks span,.wcs .bkt button{min-width:84px;padding:0 12px}
'''
TAIL=TAIL.replace('打卡句子页一屏前','换题型前')
open(S+'e12.py','w').write(HEAD+'R='+ascii(R)+'\nCSS='+ascii(CSS)+'\n'+TAIL)
