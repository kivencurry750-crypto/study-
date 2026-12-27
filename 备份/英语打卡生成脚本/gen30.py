import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
S=HERE+''
src=open('新界面预览/index.html',encoding='utf8').read()
R=[]
def r(a,b):
    assert src.count(a)==1,(src.count(a),a[:100]); R.append((a,b))
def cut(a,b):
    i=src.index(a); assert src.count(a)==1,a; return src[i:src.index(b,i)]
# 箭头
r('<button type="button" class="ckv" aria-label="看上一题" hidden>‹ <span>上一题</span></button>','')
r('<div class="ckw" aria-hidden="true" hidden></div>`;','<div class="ckw" aria-hidden="true" hidden></div><button type="button" class="ckar ckv" aria-label="上一题" hidden>${CHEV(0)}</button><button type="button" class="ckar cknx" aria-label="下一题" hidden>${CHEV(1)}</button>`;')
r("function openPlain(title, n, onClose, { go } = {}) {","const CHEV = r => `<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"${r ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'}\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>`;\nfunction openPlain(title, n, onClose, { go } = {}) {")
r("back1.onclick = () => { sfx('tap'); pastView(api); };","""back1.onclick = () => { sfx('tap'); pastView(api); };
  // 右箭头：孩子打卡时，这一题做完了才出现；家长预览时一直在。原来的“下一句”“下一步”按钮收起来，由它代替
  const nx1 = $('.cknx', el), done1 = () => [...paper.querySelectorAll('.wact #rn,.wact #tn')].find(b => b.id === 'rn' || /下一步|看成绩/.test(b.textContent));
  const sync = () => {
    const b = done1(), run = !!b?.classList.contains('cdn'); if (b && !b.classList.contains('fwd')) b.classList.add('fwd'); nx1.hidden = EYE() ? !!$('.wbtn', paper) || !paper.children.length : !b;
    nx1.classList.toggle('go', !!b); if (run) nx1.style.setProperty('--cdt', b.style.getPropertyValue('--cdt') || '2.2s'); if (nx1.classList.contains('cdn') !== run) nx1.classList.toggle('cdn', run);
    if (EYE()) { const h = $('.tkh:not([hidden])', paper), e = $('#eya', paper), x = h?.textContent || ''; h?.classList.toggle('dup', /^再听|^听听原声/.test(x)); e?.classList.toggle('dup', /听一听|看一眼/.test(x)); }
  };
  new MutationObserver(sync).observe(paper, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] });
  nx1.onclick = () => { sfx('tap'); EYE() ? eyeSkip(api) : done1()?.click(); };""")
r("at(i, hop, txt) { api.snap();","at(i, hop, txt) { api.fwd = false; api.snap();")
r("""<b class="eyb">家长预览</b><button type="button" class="eys">跳过</button>'); $('.eys', el).onclick = () => eyeSkip(api); }""","""<b class="eyb">家长预览</b>'); }""")
# 回看
r("""<div class="row rvb"><button type="button" class="cbtn wh" id="vp">‹ 上一题</button><button type="button" class="cbtn wh" id="vl">${I.spk}听原音</button><button type="button" class="cbtn wh" id="vn">下一题 ›</button></div>`;""","""<div class="row rvb"><button type="button" class="cbtn wh" id="vl">${I.spk}听原音</button></div><button type="button" class="ckar ckv" id="vp" aria-label="上一题">${CHEV(0)}</button><button type="button" class="ckar cknx" id="vn" aria-label="下一题">${CHEV(1)}</button>`;""")
r("q('#vp').disabled = !i; q('#vn').disabled = i === H.length - 1;","q('#vp').disabled = !i;")
r("q('#vn').onclick = () => { i++; draw(); };","q('#vn').onclick = () => { if (i === H.length - 1) return LOOK.free(true); i++; draw(); };")
# 家长预览的朗读页
r("""听原音</button><button type="button" class="cbtn" id="eyn">下一题</button></div>`; $('#eya', a).onclick = () => model(); $('#eyn', a).onclick = next; };""","""听原音</button></div>`; $('#eya', a).onclick = () => model(); };""")
r("const api = { reset() { tok++; show(); },","const api = { reset() { tok++; if (W.fwd) { W.fwd = false; return next(); } show(); },")
r("// “跳过”：朗读的直接过","// 家长预览的右箭头：朗读的直接过")
r("    else if (nx) nx.click();\n","    else if (nx) { const go = nx.textContent === '直接读'; nx.click(); if (go) W.turnNow?.next?.(); }\n")
r("    else stopSay();\n  } finally { hush = false; }","    else { if (q('.pks.ok')) W.fwd = true; stopSay(); }\n  } finally { hush = false; }")
# 译
r("""${r.run ? 'hidden' : ''}>译</button>""","""${r.run ? 'hidden' : ''}>中文</button>""")
# 看中文说
r("show = () => box().classList.remove('hid'); let seen","show = () => box().classList.remove('noen'); let seen")
r("""box().classList.add('hid'); box().innerHTML = `<div class="pks ok"><p>""","""box().classList.add('noen'); box().innerHTML = `<div class="pks ok zq"><p>""")
r(".tkl.hid .pks h3{visibility:hidden}",".tkl.noen .pks h3{display:none}\n.pks.zq>p{font:600 clamp(40px,min(5.6vw,10vh),64px)/1.35 var(--ui,system-ui);color:#1f2230}")
# 听上句选回答
r(cut("  // 听上句说回答：","  const ANS = ["),"  // 听上句选回答：只放声音，三个选项里只有一个说得通，选对后读出来。[条件（没有它会有两个答案都说得通）, 上句, 课本里的回答, 另外两个选项, 解释, 上句是谁说的]\n")
r(cut("      if (x.ear) { // 先自己开口答","      box().innerHTML = `<div class=\"pks ${x.ear"),"")
r("let t = tok, seen = false; const x = Q[k], again","const t = tok, x = Q[k], again")
r("got += miss || seen ? Math.min(s, 2)","got += miss ? Math.min(s, 2)")
r("x.ear ? '听上句，说回答' : x.rev","x.ear ? '听上句，选回答' : x.rev")
r("hs: { s: '听上句答', n: '听上句，说回答', run: fill }","hs: { s: '听上句选', n: '听上句，选回答', run: fill }")
r("'听懂了，也答出来了！'","'听懂了，也答对了！'")
r("for (const f of x.ear ? [ask, play] : x.rev ? [play, resp] : [play]) { await f(); if (!alive(t)) return; await sleep(250); if (!alive(t)) return; }","for (const f of x.ear ? [ask, play] : x.rev ? [play, resp] : [play]) { if (W.fwd) break; await f(); if (!alive(t)) return; await sleep(250); if (!alive(t)) return; }")
r("听上一句开口回答，","听上一句选出回答再读出来，")
r("['I\\'m nine.', 'What\\'s your name?'], '和对方一样","['I\\'m nine.', 'My name\\'s Amy Green.'], '和对方一样")
r("['Hi! I\\'m Zhang Peng.', 'I\\'m new here.'], '听到 Where","['Hi! I\\'m Zhang Peng.', 'I\\'m nine.'], '听到 Where")
r("['How old are you?', 'I\\'m new here.'], '回答的是地方","['How old are you?', 'What\\'s your name?'], '回答的是地方")
# 开口回答不用了，ckTurn 改回原样
r(cut("  // alt：几种开头都算对","  const paint = ws"),"")
r("said ? score(alts) : { star: 0 }","said ? scoreEn(target, alts) : { star: 0 }")
r("sfx('no'); if (o.lost && miss) return o.lost();","sfx('no');")
r("const r = score(alts);","const r = scoreEn(target, alts);")
r("if (o.lost && tries) return o.lost(); ","")
r("textContent = o.lost ? '请说，说完会自动停' : '请读，读完会自动停'; }","textContent = '请读，读完会自动停'; }")
r("o.lost ? '没听清，大声再说一遍' : said ?","said ?")
# 选项
for a,b in [
("['UK', 'the uk', 'a UK'], '英国要说 the UK：前面有 the，两个字母都大写。'","['UK', 'a UK', 'China'], '英国要说 the UK，前面的 the 不能丢。'"),
("['from', 'from a', 'the from']","['from', 'the', 'from a']"),
("['Whats', 'What', 'Where\\'s'], 'What\\'s 就是 What is，撇号省掉了 i，不能丢。'","['What', 'Where', 'How'], 'What\\'s 就是 What is，“是”就在 \\'s 里，不能丢。'"),
("['Im', 'i\\'m', 'I'], 'I\\'m 就是 I am，撇号省掉了 a，I 要大写。'","['I', 'My', 'My name\\'s'], 'I\\'m 就是 I am，“我是”，\\'m 不能丢。'"),
("['What', 'How', 'Were']","['What', 'How', 'What\\'s']"),
("['is', 'am', 'be']","['is', 'am', 'I\\'m']"),
("['form', 'about', 'name'], 'from 是“从哪里来”，注意 r 在 o 前面。'","['about', 'name', 'new'], 'from 是“从……来”，问家乡就用 Where are you from?'"),
("['form', 'new', 'where'], '说家乡用 I\\'m from，注意 r 在 o 前面。'","['about', 'new', 'where'], '说家乡用 I\\'m from 加地名。'"),
("['from', 'abuot', 'new'], '反问“你呢”，说 What about you? 注意拼写 a-b-o-u-t。'","['from', 'new', 'too'], '反问“你呢”，说 What about you?'"),
("['your', 'my', 'I']","['your', 'my', 'name']"),
("['Green Amy', 'amy green', 'Amy green'], '英语里名在前，姓在后，开头都要大写。'","['Green Amy', 'Zhang Peng', 'Amy Zhang'], '英语里名在前，姓在后，Amy 是名，Green 是姓。'"),
("['names', 'name', 'name is\\'s'], 'name\\'s 就是 name is，撇号省掉了 i。'","['name', 'from', 'I\\'m'], 'name\\'s 就是 name is，“是”就在 \\'s 里，不能丢。'"),
("['China, Shandong', 'Shandong China', 'shandong, china'], '小地方在前，大地方在后，中间加逗号，开头都大写。'","['China, Shandong', 'China', 'the UK'], '小地方在前，大地方在后，中间加逗号。'"),
("['Peng Zhang', 'zhang peng', 'Zhang peng'], '中文名字不用倒过来，还是姓在前；姓和名开头都大写。'","['Peng Zhang', 'Amy Green', 'Zhang Amy'], '中文名字不用倒过来，还是姓在前，名在后。'"),
("['What old', 'How', 'Where'], '问年龄","['How', 'Where', 'What'], '问年龄"),
("['My name\\'s', 'I\\'m from', 'Me'], '说几岁","['My name\\'s', 'I\\'m from', 'Me too'], '说几岁"),
("['to', 'two', 'from'], 'too 是“也”，有两个 o；to 和 two 是别的词。'","['new', 'you', 'here'], 'too 是“也”，“我也是”说 Me too!'"),
("['I', 'I\\'m', 'My'], '两个词就够了","['I', 'My', 'I\\'m'], '两个词就够了"),
("['name are', 'name am', 'names is']","['name are', 'name am', 'name too']"),
("['I is', 'I are', 'Me am']","['I is', 'I are', 'You are']"),
("// [提示, 句子（_ 是横线）, 答案, 容易写错的几个,","// 选项只用学过的真实单词，一眼能看出不同，不放拼错的词，也不只差大小写。\n  // [提示, 句子（_ 是横线）, 答案, 容易选错的几个,"),
]: r(a,b)
r("face: { 'Zhang Peng': [4, .437, .291, .105]","face: { 'Zhang Peng': [4, .437, .298, .105]")
r(".wcp{--mh:clamp(130px,28vh,230px)}",".wcp{--mh:clamp(104px,min(28vh,50vh - 190px),230px)}")
r(".phn.talk .face{outline:6px",".phn.talk{grid-template-columns:minmax(0,1fr);gap:clamp(4px,1vh,8px);align-items:center}.ph1.e{font-family:var(--ck-en)}.phn.talk .face{outline:6px")
r("@media(max-height:760px){.ckin .pg .mtg button{min-height:74px}.ckin .phn{padding-block:7px}}","@media(max-height:760px){.ckin .pg .mtg button{min-height:74px}.ckin .phn{padding-block:7px}.ckin .dbp .face{width:92px!important}.dbs{padding-top:6px}}\n.walk.ckin :is(.wpap,.tkl){overflow-x:clip}\n@media(min-width:601px) and (max-height:700px){.ckin .tkl:is(.one,.pg){gap:0}.ckin .tkl.one .tkn.on{gap:2px}.ckin .tkl.one .face{width:46px!important}.ckin .kl .wq{text-wrap:balance}.cdw .cdc header{padding:5px 18px!important;line-height:1.15}.cdw .cdb{padding-block:6px}.cdw .cdb dl{gap:0}.cdw .cdb dd{min-height:40px;line-height:37px}.ckin .wend .ptg,.ckin .wend .big{line-height:1.3;margin-block:0}.ckin .wend .ptg b,.ckin .wend .big b{line-height:1.2}.ckin .ckd i{width:34px;height:34px}.cks b{line-height:1}.ckin .wpap{padding-top:4px}.ckin .wact{gap:6px}}\n@media(min-width:601px) and (max-width:1260px){.cdw:not(.fin){grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:22px}.cdw:not(.fin) .cdb{gap:16px;padding-inline:18px}.cdw:not(.fin) .cdb>i{width:84px;height:84px;font-size:48px}.cdw:not(.fin) .cdb dl>div{grid-template-columns:72px minmax(0,1fr)}}")
# 样式
r(""".ckv{flex:none;min-height:44px;padding:0 16px;border:1.5px solid var(--ck-line);border-radius:22px;background:#fff;color:var(--ck);font:600 20px/1 var(--ui,system-ui);white-space:nowrap}.ckv[hidden]{display:none}""",""".ckar{position:absolute;z-index:8;top:50%;width:52px;height:96px;margin-top:-62px;padding:0;display:grid;place-items:center;border:1.5px solid var(--ck-line);border-radius:18px;background:#fff;color:var(--ck);cursor:pointer}.ckar svg{width:40px;height:40px}.ckar[hidden]{display:none}.ckar:disabled{visibility:hidden}
.ckar.ckv{left:max(6px,calc(50% - 624px))}.ckar.cknx{right:max(6px,calc(50% - 624px))}.ckar.go{background:var(--ck);border-color:var(--ck);color:#fff}.ckin .ckar.cdn{position:absolute}.ckin :is(.fwd,.dup){display:none!important}
@media(max-width:1260px){.walk.ckin .wbrd{padding-inline:66px!important}}
.ckin .tkb button.tz[aria-pressed]{flex:0 0 auto;margin-left:6px;padding:0 18px;border:1.5px solid var(--ck-line);background:#fff;color:var(--mute);box-shadow:none}.ckin .tkb button.tz[aria-pressed=true]{border-color:var(--ck);background:var(--ck-soft);color:var(--ck)}""")
r("@media(max-width:600px){.ckv{padding:0 14px;font-size:22px}.ckv span{display:none}.rvw .rvb{gap:8px;padding:10px}.rvw .cbtn{padding:0 12px;font-size:17px}}","@media(max-width:600px){.ckar{width:38px;height:80px;border-radius:14px}.ckar svg{width:30px;height:30px}.ckar.ckv{left:2px}.ckar.cknx{right:2px}.walk.ckin .wbrd{padding-inline:44px!important}.rvw .rvb{gap:8px;padding:10px}.rvw .cbtn{padding:0 12px;font-size:17px}}")
open(S+'r30.py','w',encoding='utf8').write('R='+ascii(R)+"\nCSS=''\n")
