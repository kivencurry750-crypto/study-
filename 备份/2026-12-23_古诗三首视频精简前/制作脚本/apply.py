import sys,re
W='/private/tmp/claude-501/s/495893865914/scratchpad/'
def patch(s):
    def r(a,b,n=1):
        nonlocal s; assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
    # 1 讲稿
    i=s.index("\n'yw1-l1': [\n")+1; j=s.index("\n],",i)+3; s=s[:i]+open(W+'shots.js').read()+s[j:]
    # 2 每个字带上位置
    r("out += `<span class=\"${x ? 'k k-' + x.col : ''}","out += `<span data-c=\"${at}\" data-t=\"${esc(c)}\" class=\"${x ? 'k k-' + x.col : ''}")
    # 对偶
    r("row = s => [...s].map((c, i) => { const g = v.g.find(x => i >= x[0] && i < x[0] + x[1]); return `<span class=","row = (s, at) => [...s].map((c, i) => { const g = v.g.find(x => i >= x[0] && i < x[0] + x[1]); return `<span data-c=\"${at}\" data-t=\"${esc(c)}\" class=")
    r('<div class="pr">${row(P[v.i])}','<div class="pr">${row(P[v.i], v.i)}'); r('${row(P[v.i + 1]).replace(','${row(P[v.i + 1], v.i + 1).replace(')
    r("${esc(v.nt || '　')}</div></div>`;\n      },\n      line:","${esc(v.nt || '　')}</div>${v.nt2 ? `<div class=\"st-nt\">${esc(v.nt2)}</div>` : ''}</div>`;\n      },\n      // 描绘了怎样的景象：上面照旧，下面一排时间、地点、景物、心情\n      jx: v => `<div class=\"v-tq jx\"><h4${v.hw ? '' : ''}>${esc(v.tq || '')}</h4>${VH.study({ ...v, tq: null })}<div class=\"q4\">${['时间', '地点', '景物', '心情'].map((n, i) => `<div class=\"q-${'ybgr'[i]}${v.q4[i] !== '？' && !v.ask ? ' has' : ''}${v.cur === i ? ' cur' : ''}\"><b>${n}</b><span>${esc(v.q4[i])}</span></div>`).join('')}</div></div>`,\n      line:")
    s=s.replace("<h4${v.hw ? '' : ''}>","<h4>")
    r("['study', 'line', 'tx', 'word'].includes(v0.t)","['study', 'line', 'tx', 'word', 'jx'].includes(v0.t)")
    r("v.t === 'study' ? pv.p === v.p","v.t === 'study' || v.t === 'jx' ? pv.p === v.p")
    r("if (!sd || r.querySelector('.st-pics')) return;","if (!sd || r.querySelector('.st-pics') || sd.closest('.jx')) return;")
    # 说一说：带着画面
    r("const { title, instruction, done, page, ex, p } = s.wait;","const { title, instruction, done, page, ex, p, v: wv } = s.wait;")
    r("board.innerHTML = p ? `<div class=\"vin\"><div class=\"v-pk\"><p><b>${esc(title)}</b>","board.innerHTML = wv ? `<div class=\"vin\"><div class=\"v-wv\"><p><b>${esc(title)}</b>${esc(instruction)}</p><div>${VH[wv.t]({ ...wv, ask: 1 })}</div><div class=\"row\"><button class=\"btn pri\" type=\"button\" id=\"task-done\" disabled>${esc(done)}</button></div></div></div>` : p ? `<div class=\"vin\"><div class=\"v-pk\"><p><b>${esc(title)}</b>")
    # 跟着声音亮：这一句的 cue 交给播放器
    r("lineOn.st = true; const i = parseInt(id.slice(1), 10); if (painted !== i) showShot(i); } });","lineOn.st = true; const i = parseInt(id.slice(1), 10); if (painted !== i) showShot(i); if (shots[i].cue && source?.mode === 'rec') window.YWL?.begin(board, shots[i].cue); else window.YWL?.clear(); } });")
    r("EN1F.pos(ms); if (!isJ(x.text)) { LIP.pos(ms / rate);","EN1F.pos(ms); window.YWL?.pos(ms); if (!isJ(x.text)) { LIP.pos(ms / rate);")
    # 有 cue 的句子不再用按字数估的老办法
    r("window.YUXI_RD?.begin(x.text, REC.ms(x.text) || 0); }","if (document.querySelector('.vboard .yl,.vboard>.yl')) window.YUXI_RD?.clear(); else window.YUXI_RD?.begin(x.text, REC.ms(x.text) || 0); }")
    # 旧视频看到一半的位置对不上新视频，只清这一条
    r("catch (e) {}\nconst saveAt = () => {","catch (e) {}\ntry { if (!localStorage.getItem('yuxi-yw1l1-v2')) { delete VPOS['yw1-l1']; localStorage.setItem('yuxi-at', JSON.stringify(VPOS)); localStorage.setItem('yuxi-yw1l1-v2', '1'); } } catch (e) {}\nconst saveAt = () => {")
    # 三行的长字幕小一号
    r("sub.classList.remove('lg'); if (","sub.classList.remove('lg', 'lg2'); if (sub.clientWidth >= 420 && sub.scrollHeight > sub.clientHeight + 2) sub.classList.add('lg2'); if (")
    x=open(W+'ywl.js').read(); k=s.rindex('<script id="yw-rd-js">'); s=s[:k]+x+s[k:]
    return s
