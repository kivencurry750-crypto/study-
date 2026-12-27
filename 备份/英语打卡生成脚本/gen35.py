import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
S=HERE+''
src=open('新界面预览/index.html',encoding='utf8').read()
R=[]
def r(a,b):
    assert src.count(a)==1,(src.count(a),a[:120]); R.append((a,b))
# 单词：跟读、看图、听音。没读好当场再读，不再排到最后；选错的最后再来一次
r("function followWord(W, w, setTurn, done) {","function followWord(W, w, setTurn, done, rt = 0, rep = 1) {")
r("""  const t = readTurn(W, enTh(w), { keep: s => { s1 = Math.max(s1, s); }, next: () => done(s1 >= 2), label: '下一个', model: play }); setTurn(t); t.again(play, '跟着读');
}""","""  // rep 是同一屏连着读几遍
  let k = 0, t = null; const one = () => {
    k++; const more = k < rep && !EYE(); t?.off(); t = readTurn(W, enTh(w), { keep: s => { s1 = Math.max(s1, s); }, next: () => more ? one() : done(s1 >= 2), label: more ? '再读一遍' : '下一个', model: play, rt, rp: rep });
    setTurn(t); W.label(rep > 1 && !EYE() ? `单词跟读：第 ${k} 遍` : '单词跟读'); t.again(play, '跟着读');
  }; one();
}""")
r("孩子在这里开口读，读完自动打分</p>","${o.rp > 1 ? `孩子在这里跟读 ${o.rp} 遍，读完自动打分` : '孩子在这里开口读，读完自动打分'}</p>")
r("return st.play.flatMap(([m, s]) => { const L = s.split(' ').map(by), four = w => [w, ...shuffle([...new Set([...L, ...all])].filter(x => x !== w)).slice(0, 3)];","// 别的选项只用今天这组学过的词；where、from、about 的图都是示意图，不放在一起选\n  const T = /^(where|from|about)$/; return st.play.flatMap(([m, s]) => { const L = s.split(' ').map(by), four = w => [w, ...shuffle([...new Set(st.mix || L.length > 5 ? st.play.flatMap(x => x[1].split(' ')).map(by) : [...L, ...all])].filter(x => x !== w && !(m === 'pic' && T.test(x.en) || m === 'img' && T.test(w.en) && T.test(x.en)))).slice(0, 3)];")
r("{ name: WHOW.fol, fw: w }","{ name: WHOW.fol, fw: w, rt: 2, rep: st.rep }")
r("{ name: WHOW[m], wc: w, how: m, ws: four(w) }); }); };","{ name: st.mix && m === 'img' ? '看图选词' : WHOW[m], wc: w, how: m, ws: four(w), rt: 2, only: st.mix }); }); };")
r("const partPlay = (u, st) => {","// mix：几种题型混着出，选对后听一遍原音就过，不用再读\nconst partPlay = (u, st) => { const P = partPlay0(u, st); return st.mix ? shuffle(P) : P; };\nconst partPlay0 = (u, st) => {")
r("ear: '听音选词', zhw: '词汇识义', dct:","ear: '听音选词', pic: '看词选图', zhw: '词汇识义', dct:")
r("if (p.fw) return followWord(W, p.fw, t => { turn = t; }, done);","if (p.fw) return followWord(W, p.fw, t => { turn = t; }, done, p.rt, p.rep);")
r("if (p.wc) return chooseWord(W, p.wc, p.how, p.ws, t => { turn = t; }, done);","if (p.wc) return chooseWord(W, p.wc, p.how, p.ws, t => { turn = t; }, done, p.rt, p.only);")
r("else { wrong.push(p); Q.push({ ...p, again: true, lv: 1 }); }","else { wrong.push(p); if (!(p.fw && p.rt)) Q.push({ ...p, again: true, lv: 1 }); }")
r("extra: wrong.length ? '<p>没过关的已经再练了一次。</p>' : '' });\n    $('#rb', W.paper).onclick = () => { cur.cleanup(); playWords(","extra: wrong.length && !(st.sec && wrong[0].fw) ? `<p>${st.sec ? '选错' : '没过关'}的已经再练了一次。</p>` : '' });\n    $('#rb', W.paper).onclick = () => { cur.cleanup(); playWords(")
r("function chooseWord(W, w, m, ws, setTurn, done) {","function chooseWord(W, w, m, ws, setTurn, done, rt = 0, only) {")
r("const top = m === 'ear' ? `<button","document.querySelectorAll('.walk.ckin .lack').forEach(e => e.remove()); const lk = m === 'ear' ? lackOf(enTh(w) + '.') : '', cap = rt && m === 'img' ? { where: '在哪里？', from: '来自……', about: '你呢？' }[w.en] : '';\n  // 原音还没录好的，先写明，看着中文选\n  const top = lk ? `<div class=\"ltop\"><p>原音还没录好（${lk}），先看中文选</p><b>${esc(w.zh)}</b></div>` : m === 'pic' ? `<p class=\"en\">${esc(enTh(w))}</p>` : m === 'ear' ? `<button")
r(": m === 'img' ? pic : `<p>${esc(w.zh)}</p>`, tip = {",": m === 'img' ? cap ? pic.replace(/<\\/div>$/, `<p class=\"cap\">${cap}</p></div>`) : pic : `<p>${esc(w.zh)}</p>`, tip = lk ? '这个意思是哪个单词？' : {")
r("abc: '按顺序点字母，拼出这个单词' }[m];","pic: '哪幅图是这个单词？', abc: '按顺序点字母，拼出这个单词' }[m];")
r("<div class=\"pks w\">${top}<div>${shuffle(ws).map(x => `<button type=\"button\"${EYE() && x === w ? ' data-ok' : ''}>${esc(enTh(x))}</button>`)","<div class=\"pks w${m === 'pic' ? ' pcs' : only && m === 'img' ? ' im' : ''}\">${top}<div>${shuffle(ws).map(x => `<button type=\"button\" data-w=\"${esc(enTh(x))}\"${EYE() && x === w ? ' data-ok' : ''}${m === 'pic' ? ` aria-label=\"图\">${wordPic(x, true)}` : `>${esc(enTh(x))}`}</button>`)")
r("const y = b.textContent === enTh(w), g = [...b.parentNode.children].find(x => x.textContent === enTh(w));","const y = b.dataset.w === enTh(w), g = [...b.parentNode.children].find(x => x.dataset.w === enTh(w));")
r("你选的 ${esc(b.textContent)} 是“${esc(ws.find(x => enTh(x) === b.textContent)?.zh || '')}”","你选的 ${esc(b.dataset.w)} 是“${esc(ws.find(x => enTh(x) === b.dataset.w)?.zh || '')}”")
r("    const t = readTurn(W, enTh(w), { keep: s => { s1 = Math.max(s1, s); }, next: () => done(!miss","    if (only) { const e = $('.wcs', P); $('.wact', P).innerHTML = `<p>${miss ? '记住它，听一遍' : '选对了，听一遍'}</p>`; (async () => { await play(); if (EYE()) return; await sleep(900); await LOOK.p; if (e.isConnected) done(!miss); })(); return; }\n    const t = readTurn(W, enTh(w), { keep: s => { s1 = Math.max(s1, s); }, next: () => done(!miss")
r("if (m === 'ear') { $('.ear', P).onclick = play; play(); }","if (m === 'ear' && !lk) { $('.ear', P).onclick = play; play(); }")
r("next: () => done(!miss && s1 >= 2), label: '下一个', auto: true, model: play }); setTurn(t); t.again(play, '大声读出来');","next: () => done(!miss && (rt || s1 >= 2)), label: '下一个', auto: true, model: play, rt }); setTurn(t); t.again(play, '大声读出来');")
r("const t = enTh(w) + '.'; return duoSay(REC.has(t) ? t : w.en); };","const t = enTh(w) + '.'; return duoSay(REC.has(t) || lackOf(t) ? t : w.en); };")
r("? [...w.cr.slice(0, 4), .143] : w.cr, 'ph')","? [...w.cr.slice(0, 4), .143] : bare && w.en === 'teacher' ? [5, .085, .295, .138, .2] : w.cr, 'ph')")
# 当场再读，最多两次，然后往下走
r("let tok = 0, tries = 0, miss = 0, weak = !!o.strict,","let tok = 0, tries = 0, miss = 0, bad = 0, weak = !!o.strict,")
r("      if (!r.star) { sfx('no'); if (++miss > 2)","      if (o.rt && said && !r.star && ++bad > o.rt) { button('wait', '先往下走，等会儿再练', '等一下'); LOG.say(target, 0, MYREC.blob, model); await sleep(1300); if (live(t)) { MYREC.kill(); o.keep(0); o.next(); } return; }\n      if (!r.star) { sfx('no'); if (++miss > 2)")
r("if (r.star === 1 && !weak) {","if (r.star === 1 && (o.rt ? bad++ < o.rt : !weak)) {")
# 两种跟读外观：跳木桩（小兔子）、摩天轮。内容一样，都是先听原音再跟读；别的板块也能用
r("    r1: { s: '我来答', n: '汤圆问，你来答', me: B },","    // 同样的句子换两种样子跟读：小兔子跳木桩，读完一句跳一个；摩天轮，读完一句转一格\n    jp: { s: '跳木桩', n: '跟读：小兔子跳木桩', me: 'all', zh: 1, skin: 'bun' }, fw: { s: '摩天轮', n: '跟读：坐摩天轮', me: 'all', zh: 1, skin: 'wheel' },\n    r1: { s: '我来答', n: '汤圆问，你来答', me: B },")
r("const keep = W; W = null; cur.ptR = 0; W = openWalk(tag(st.title), R.length, cur.exit); keep?.swap(); W.mode(true);","if (r.zh != null) zh = !!r.zh; const keep = W; W = null; cur.ptR = 0; W = openWalk(tag(st.title), R.length, cur.exit); keep?.swap(); W.skin = r.skin; W.mode(true);")
r("label: k < Q.length - 1 ? '下一句' : '说完了', model: say1 });","label: k < Q.length - 1 ? '下一句' : '说完了', model: say1, rt: st.sec && model ? 2 : 0 });")
r("    track(i, m) {\n      const w = $('.ckw', el); if (tk.m !== m) {","    track(i, m) {\n      if (api.skin === 'wheel') return wheel(i, m);\n      const w = $('.ckw', el); el.classList.toggle('bun', api.skin === 'bun'); if (tk.m !== m) {")
r("</ol>${heroHTML('k' + Date.now())}`; }","</ol>${api.skin === 'bun' ? `<div class=\"hero2\">${BUNNY}</div>` : heroHTML('k' + Date.now())}`; }")
r("  const api = {\n    el, paper, n, plain: true,","  // 摩天轮：最下面的座舱是正在读的这一句，读完转一格，全部读完正好转一圈\n  const wheel = (i, m) => {\n    const w = $('.ckw', el); if (tk.m > 0 && tk.m !== m) return; if (tk.m !== m) { tk = { m, i }; w.hidden = false; el.classList.add('trk', 'whl'); w.style.setProperty('--d', 360 / m + 'deg'); w.innerHTML = WHEEL(m); }\n    const up = i > tk.i; tk.i = i; w.style.setProperty('--i', i); w.querySelectorAll('.cab').forEach((c, j) => { c.classList.toggle('past', j < i); c.classList.toggle('on', j === i); }); if (up) sfx('hop');\n    if (i === m && up) w.insertAdjacentHTML('beforeend', CONF());\n  };\n  const api = {\n    el, paper, n, plain: true,")
r("function openPlain(title, n, onClose, { go } = {}) {",r"""// 自己画的小兔子和摩天轮
const BUNF = '<path d="M-13-24C-22-52-16-66-9-66C-1-66-1-46-3-26ZM13-24C22-52 16-66 9-66C1-66 1-46 3-26Z" fill="#fff" stroke="#8d7f9c" stroke-width="3" stroke-linejoin="round"/><path d="M-11-32C-15-48-12-57-9-57C-5-57-5-45-6-32ZM11-32C15-48 12-57 9-57C5-57 5-45 6-32Z" fill="#ffc2d3"/><ellipse rx="29" ry="25" fill="#fff" stroke="#8d7f9c" stroke-width="3"/><circle cx="-11" cy="-2" r="3.6" fill="#1d1b19"/><circle cx="11" cy="-2" r="3.6" fill="#1d1b19"/><ellipse cx="-18" cy="8" rx="5" ry="3.4" fill="#ffc2d3"/><ellipse cx="18" cy="8" rx="5" ry="3.4" fill="#ffc2d3"/><path d="M-3.500 5H3.500L0 9Z" fill="#e8708f"/><path d="M-7 12Q-3 16 0 11Q3 16 7 12" fill="none" stroke="#1d1b19" stroke-width="2.4" stroke-linecap="round"/>';
const BUNNY = `<svg class="ty" viewBox="0 0 120 160" aria-hidden="true"><circle cx="94" cy="124" r="11" fill="#fff" stroke="#8d7f9c" stroke-width="3"/><path d="M32 154C26 118 40 98 60 98C80 98 94 118 88 154Z" fill="#fff" stroke="#8d7f9c" stroke-width="3"/><path d="M36 122C46 132 74 132 84 122L82 108H38Z" fill="#7440c4"/><ellipse cx="44" cy="152" rx="16" ry="7" fill="#fff" stroke="#8d7f9c" stroke-width="3"/><ellipse cx="76" cy="152" rx="16" ry="7" fill="#fff" stroke="#8d7f9c" stroke-width="3"/><g transform="translate(60 80) scale(1.12)">${BUNF}</g></svg>`;
const WHEEL = m => {
  const C = ['#e8553c', '#f2a01f', '#3f9a5b', '#3b86d6', '#7440c4', '#dd6b9a'], xy = (j, r) => { const a = Math.PI / 2 - j * 2 * Math.PI / m; return [(r * Math.cos(a)).toFixed(1), (r * Math.sin(a)).toFixed(1)]; }, L = Array.from({ length: m }, (_, j) => j);
  return `<svg class="fwl" viewBox="0 0 330 392" aria-hidden="true"><path d="M165 160L92 372M165 160L238 372" stroke="#a9713f" stroke-width="12" stroke-linecap="round"/><path d="M112 314H218" stroke="#a9713f" stroke-width="8"/><g transform="translate(165 160)"><g class="rot"><circle r="116" fill="none" stroke="#b79be2" stroke-width="8"/><circle r="84" fill="none" stroke="#dccdf3" stroke-width="5"/>${L.map(j => { const [x, y] = xy(j, 116); return `<path d="M0 0L${x} ${y}" stroke="#b79be2" stroke-width="5"/>`; }).join('')}${L.map(j => { const [x, y] = xy(j, 116); return `<g transform="translate(${x} ${y})"><g class="cab"><path d="M0 0V12" stroke="#5c4a7d" stroke-width="5"/><rect class="gl" x="-34" y="6" width="68" height="66" rx="18"/><path d="M-27 28Q-27 12 0 12Q27 12 27 28Z" fill="${C[j % 6]}"/><rect x="-25" y="28" width="50" height="24" fill="#fff"/><g class="who" transform="translate(0 41) scale(.42)">${BUNF}</g><path d="M-27 48H27V56Q27 66 17 66H-17Q-27 66-27 56Z" fill="${C[j % 6]}"/></g></g>`; }).join('')}</g><circle r="17" fill="#7440c4"/><path d="M0-10L3-3.500L10-3L4.800 1.800L6.500 9L0 5L-6.500 9L-4.800 1.800L-10-3L-3-3.500Z" fill="#ffd94a"/></g><path d="M104 372H226" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/></svg>`;
};
function openPlain(title, n, onClose, { go } = {}) {""")
# 第 1 天的内容
B="part: 'post', lay: 1, day: 1,"; W="where from about UK China Canada USA today teacher student"
r("info: '第 1、2 课的 10 个单词，听一个，读一个', "+B+" min: 3, play: [['fol', '"+W+"']], qs: [] },",
 "info: '第 1、2 课的 10 个单词，听一个，读一个', "+B+" min: MF, play: [['fol', '"+W+"']], qs: [] },\n"+
 "    // 听音只用已经录好原音的词；where、from、about 画不清楚，也放在听音里\n"+
 "    { id: 'a1i', type: 'quiz', title: 'New words：选单词', sec: 'b', brd: 'New words', how: '听音选词、看图选词、看词选图', cnt: 10, info: '三种题混着出，选对后听一遍原音', "+B+" min: MI, mix: 1, play: [['ear', 'where from about UK'], ['img', 'China Canada teacher'], ['pic', 'USA today student']], qs: [] },")
r("how: '跟读', cnt: 6, info: '听一句，读一句', "+B+" min: 2, pg: 4, rounds: ['f'] }","how: '跟读', cnt: 12, row: [['跟读：小兔子跳木桩', 6], ['跟读：坐摩天轮', 6]], info: '同样 6 句跟读两遍：小兔子跳木桩、坐摩天轮', "+B+" min: MT, pg: 4, rounds: ['jp', 'fw'] }")
r("row = s => `<li><b>${esc(s.brd)}</b><span>${esc(s.how)}${s.pg ? `<small>课本第 ${s.pg} 页</small>` : ''}</span><i>${s.cnt} 道</i></li>`;","row = s => (s.row || [[s.how, s.cnt]]).map(([h, c]) => `<li><b>${esc(s.brd)}</b><span>${esc(h)}${s.pg ? `<small>课本第 ${s.pg} 页</small>` : ''}</span><i>${c} 道</i></li>`).join('');")
M=dict(MF='2.5',MI='1.5',ME='3',MT='3')
import re
R=[(a,re.sub(r'min: (M[FIET])\b',lambda m:'min: '+M[m[1]],b)) for a,b in R]
CSS=""".ckin.bun .ckw{--hw:66px;height:96px;overflow:visible}.ckin.bun .ckw li>svg:first-child{width:min(84px,calc(var(--sw) - 6px))}.ckin.bun .ckw .hero2{aspect-ratio:120/160;bottom:24px}.ckin.bun .ckw .hero2 .ty{transform-origin:50% 100%}.ckin.bun .ckw .flag{width:30px;height:45px;bottom:24px}
.ckin.whl .ckw .past{opacity:1}@media(min-width:861px){.ckin.bun .tkl.one .tkn.on{display:flex!important;align-items:center;justify-content:center;gap:24px}.ckin.bun .tkl.one{padding:0 12px!important}.ckin.bun .tkl.one .face{width:76px!important;flex:none}.ckin.bun .tkl.one .tx{line-height:1.22!important}.ckin.bun .tkl.one .tkn.on>div{flex:0 1 auto}}
.ckin .pks.w.ok{overflow:hidden}
.fwl{display:block}.fwl .rot{transform:rotate(calc(var(--i)*var(--d)));transition:transform .8s ease-in-out}.fwl .cab{transform:rotate(calc(var(--i)*var(--d)*-1));transition:transform .8s ease-in-out}.fwl .gl{fill:none}.fwl .on .gl{fill:#fff3c4;stroke:#f2a01f;stroke-width:4}.fwl .who{opacity:0;transition:opacity .3s}.fwl :is(.on,.past) .who{opacity:1}
.walk.ckin.whl{grid-template-rows:auto minmax(0,1fr)}.ckin.whl::after{content:"";position:absolute;left:0;right:0;bottom:0;height:34px;background:linear-gradient(#a5dc6b,#84c93f);border-radius:50% 50% 0 0/14px 14px 0 0}.ckin.whl .ckw{background:none;border-radius:0;overflow:visible;z-index:1}
@media(min-width:861px){.ckin.whl .ckw{position:absolute;left:max(66px,calc(50% - 560px));bottom:8px;width:330px;height:auto}.ckin.whl .fwl{width:100%;height:auto;max-height:calc(100vh - 150px)}.walk.ckin.whl .wbrd{width:auto!important;max-width:none!important;justify-self:stretch;padding-left:0;padding-right:64px;margin-left:max(400px,calc(50% - 226px));margin-right:max(0px,calc(50% - 624px));padding-bottom:40px}.walk.ckin.whl .tkl.one .tx{font-size:clamp(34px,4vw,48px)!important}}
@media(max-width:860px){.walk.ckin.whl{grid-template-rows:auto minmax(0,1fr) auto}.ckin.whl .ckw{height:210px;display:grid;justify-items:center}.ckin.whl .fwl{height:206px;width:auto}}
@media(min-width:861px){.ckin .pks.w.im{grid-template-columns:auto minmax(0,560px)!important;justify-content:center;align-items:center;column-gap:48px;width:100%}.ckin .pks.w.im>.wcp{--mh:clamp(220px,48vh,340px);width:auto;min-width:200px}}
.ckin .pks.pcs>div:last-child{grid-template-columns:repeat(4,1fr)!important;width:min(960px,100%)!important}.ckin .pks.pcs button{display:grid;place-items:center;padding:12px!important;height:210px;overflow:hidden}.ckin .pks.pcs button :is(svg,.pgc){pointer-events:none;max-width:100%;max-height:100%}.ckin .pks.pcs svg{width:100%;height:auto}.ckin .pks.pcs .pgc{height:100%;width:auto}.ckin .pks.pcs>p.en{color:#1f2230;font-size:clamp(44px,6vw,68px)}
@media(max-width:760px){.ckin .pks.pcs>div:last-child{grid-template-columns:1fr 1fr!important}.ckin .pks.pcs button{height:150px}}
.ckin .ltop{display:grid;gap:10px;justify-items:center;text-align:center}.ckin .ltop p{margin:0;padding:6px 18px;border-radius:12px;background:#fdebc8;color:#7a4a00;font:600 20px/1.4 var(--ui,system-ui)}.ckin .ltop b{font:700 clamp(34px,4.4vw,52px)/1.25 var(--ui,system-ui)}
.ckin .wcp .cap{margin:6px 0 0;text-align:center;font:600 26px/1.3 var(--ui,system-ui);color:#1f2230}
"""
open(S+'r35.py','w',encoding='utf8').write('R='+ascii(R)+'\nCSS='+ascii(CSS)+'\n')
