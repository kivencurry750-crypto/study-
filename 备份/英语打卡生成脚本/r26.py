R=[
(".wcp svg,.wcp img{display:block;width:100%;height:auto;max-height:clamp(130px,28vh,230px)}",".wcp{--mh:clamp(130px,28vh,230px)}.wcp .pgc{margin-inline:auto}.wcp svg{display:block;width:100%;height:auto;max-height:var(--mh)}"),
("// 国家图下面印着英文，默写的时候要裁掉","// 句子里说英国要带 the，单词卡、选项和读音都写成 the UK\nconst enTh = w => /^(UK|USA)$/.test(w.en) ? 'the ' + w.en : w.en;\n// 国家图下面印着英文，选词和默写的时候要裁掉"),
("`<span class=\"qp\">${wordPic(x)}</span><span>${esc(x.l)}</span>`","`<span class=\"qp\">${wordPic(x, true)}</span><span>${esc(x.l)}</span>`"),
# 跟读
("<div class=\"kpic\">${wordPic(w)}</div><div class=\"kr\"><div class=\"wtxt\"><p class=\"we\"><span>${esc(w.en)}</span></p><p class=\"wq\">${esc(w.zh)}</p>","<div class=\"kpic\">${wordPic(w)}</div><div class=\"kr\"><div class=\"wtxt\"><p class=\"we\">${lineHTML(enTh(w))}</p><p class=\"wq\">${esc(w.zh)}</p>"),
("const t = readTurn(W, w.en, { keep: s => { s1 = Math.max(s1, s); }, next: () => done(s1 >= 2), label: '下一个', model: play }); setTurn(t); t.again(play, '跟着读');","const t = readTurn(W, enTh(w), { keep: s => { s1 = Math.max(s1, s); }, next: () => done(s1 >= 2), label: '下一个', model: play }); setTurn(t); t.again(play, '跟着读');"),
# 选词
("shuffle(ws).map(x => `<button type=\"button\">${esc(x.en)}</button>`)","shuffle(ws).map(x => `<button type=\"button\">${esc(enTh(x))}</button>`)"),
("${pic}<h3 class=\"we\"><span>${esc(w.en)}</span></h3>","${pic}<h3 class=\"we\">${lineHTML(enTh(w))}</h3>"),
("const t = readTurn(W, w.en, { keep: s => { s1 = Math.max(s1, s); }, next: () => done(!miss && s1 >= 2)","const t = readTurn(W, enTh(w), { keep: s => { s1 = Math.max(s1, s); }, next: () => done(!miss && s1 >= 2)"),
("if (b.textContent === w.en) return ok();","if (b.textContent === enTh(w)) return ok();"),
# 哪个不见了
("<p class=\"wq\">记住这 4 张图</p><p class=\"we\" hidden><span>${esc(w.en)}</span></p>","<p class=\"wq\">记住这 4 张图</p><p class=\"we\" hidden>${lineHTML(enTh(w))}</p>"),
("const t = readTurn(W, w.en, { keep: s => { one.classList","const t = readTurn(W, enTh(w), { keep: s => { one.classList"),
# 看图说
("<div class=\"kpic\">${wordPic(w)}</div><div class=\"kr\"><div class=\"wtxt\"><p class=\"wq\">“${esc(w.zh)}”用英语怎么说？</p><p class=\"we\" hidden><span>${esc(w.en)}</span></p>","<div class=\"kpic\">${wordPic(w, true)}</div><div class=\"kr\"><div class=\"wtxt\"><p class=\"wq\">“${esc(w.zh)}”用英语怎么说？</p><p class=\"we\" hidden>${lineHTML(enTh(w))}</p>"),
("t = readTurn(W, w.en, { keep: s => { we.hidden = false; $('.tkh', W.paper).hidden = true;","t = readTurn(W, enTh(w), { model: () => sayW(w), keep: s => { we.hidden = false; $('.tkh', W.paper).hidden = true;"),
("t.again(() => duoSay(REC.has(w.en + '.') ? w.en + '.' : w.en), '跟着读一遍')","t.again(() => sayW(w), '跟着读一遍')"),
# 默写
("<b>${esc(ws[i].en)}</b><span>${esc(ws[i].zh)}</span>${first","<b>${esc(enTh(ws[i]))}</b><span>${esc(ws[i].zh)}</span>${first"),
("<b>${esc(ws[x.i].en)}</b>${x.ok ?","<b>${esc(enTh(ws[x.i]))}</b>${x.ok ?"),
("aria-label=\"听发音\">${I.spk}</button>`}<span>${esc(x.zh)}</span></p></div><div class=\"slr\">","aria-label=\"听发音\">${I.spk}</button>`}<span>${esc(x.zh)}${!x.quiet && enTh(x) !== x.en ? '（the 不用写）' : ''}</span></p></div><div class=\"slr\">"),
("`正确拼写：${x.en}`","`正确拼写：${enTh(x)}`"),
# 题目
("{ p: 'e_about', l: 'about' }, { p: 'e_uk', l: 'UK' }], a: 0, ex: 'where：","{ p: 'e_about', l: 'about' }, { p: 'e_uk', l: 'the UK' }], a: 0, ex: 'where："),
("{ p: 'e_about', l: 'about' }, { p: 'e_uk', l: 'UK' }], a: 0, ex: 'from：","{ p: 'e_about', l: 'about' }, { p: 'e_uk', l: 'the UK' }], a: 0, ex: 'from："),
("{ p: 'e_from', l: 'from' }, { p: 'e_uk', l: 'UK' }], a: 0, ex: 'What about","{ p: 'e_from', l: 'from' }, { p: 'e_uk', l: 'the UK' }], a: 0, ex: 'What about"),
("o: [{ p: 'e_uk', l: 'UK' },","o: [{ p: 'e_uk', l: 'the UK' },"),
("{ k: 'choice', big: 'UK', q: '选出对应的中文意思', o: ['英国', '在哪里；到哪里'","{ k: 'choice', big: 'the UK', q: '选出对应的中文意思', o: ['英国', '在哪里；到哪里'"),
("box.innerHTML = `<p><b>${esc(t)}</b>","box.innerHTML = `<p><b>${esc(t === 'UK' ? 'the UK' : t)}</b>"),
]
CSS='\n'
