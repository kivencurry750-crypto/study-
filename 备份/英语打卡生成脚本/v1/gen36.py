import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
S=HERE+''
R=[]
def r(a,b): R.append((a,b))
art=open(S+'art.js',encoding='utf8').read(); css=open(S+'scn.css',encoding='utf8').read()
r("function openPlain(title, n, onClose, { go } = {}) {",art+"function openPlain(title, n, onClose, { go } = {}) {")
r("tk = { m, i }; w.hidden = false; el.classList.add('trk', 'whl'); w.style.setProperty('--d', 360 / m + 'deg'); w.innerHTML = WHEEL(m); }","tk = { m, i }; w.hidden = false; el.classList.add('trk', 'scn', 'dusk', 'whl'); w.innerHTML = SCN.wheel(m); }")
r("  const api = {\n    el, paper, n, plain: true,","""  // 木桩场景：角色站着不动，木桩和水面往后退；下蹲、腾空、落地、溅水都在 CSS 里
  const jump = (i, m) => {
    const w = $('.ckw', el); if (api.skin === 'ty') { el.classList.add('scn', 'tyy'); w.hidden = false; tk = { m, i }; return; } if (tk.m !== m) { tk = { m, i }; w.hidden = false; el.classList.add('trk', 'scn', 'bun'); w.style.setProperty('--i', i); w.innerHTML = SCN.jump(m, api.skin); }
    const up = i > tk.i; tk.i = i; w.style.setProperty('--i', i);
    if (up) { w.classList.remove('go2'); void w.offsetWidth; w.classList.add('go2'); sfx('hop'); } if (i === m && up) w.insertAdjacentHTML('beforeend', CONF());
  };
  const api = {
    skin: cur?.st?.mix ? 'ty' : '', bg(m) { const w = $('.ckw', el); if (w.dataset.bg !== m) { w.dataset.bg = m; w.innerHTML = SCN.bg[m]; } }, el, paper, n, plain: true,""")
r("      if (api.skin === 'wheel') return wheel(i, m);\n","      if (api.skin === 'wheel') return wheel(i, m); if (api.skin) return jump(i, m);\n")
# 选词换成场景：草地彩蛋、热气球、小火车
r("  P.innerHTML = `<div class=\"wcs\">${abc ?","""  // 场景选词：三个大东西任选一个，颜色和小动物每次随机，不提示答案
  const SC = only && W.skin === 'ty' && SCN.bg[m]; if (SC) {
    W.bg(m); const o3 = shuffle([w, ...shuffle(ws.filter(x => x !== w)).slice(0, 2)]), pl = SCN.pals(), an = shuffle([0, 1, 2, 3, 4, 5]);
    P.innerHTML = `<div class=\"wcs\"><div class=\"pks w sc-${m}\">${m === 'img' ? `${SCN.easel}<div class=\"esb\">${pic}</div>` : m === 'pic' ? `<div class=\"sgn\">${esc(enTh(w))}</div>${SCN.loco}` : top}<div class=\"row3\">${o3.map((x, i) => `<button type=\"button\" class=\"ob\" data-w=\"${esc(enTh(x))}\"${EYE() && x === w ? ' data-ok' : ''}${m === 'pic' ? ` aria-label=\"图 ${i + 1}\"` : ''}>${SCN.obj[m](pl[i], an[i])}${m === 'pic' ? `<div class=\"ph1\">${wordPic(x, true)}</div>` : `<span>${esc(enTh(x))}</span>`}</button>`).join('')}</div></div><div class=\"wact\"></div></div>`;
  } else P.innerHTML = `<div class=\"wcs\">${abc ?""")
r("else { sfx('ok'); PTS.add(W, miss ? 1 : 2); } $('.wcs', P).innerHTML =","else { sfx('ok'); PTS.add(W, miss ? 1 : 2); } if (SC) { [...P.querySelectorAll('.ob')].find(x => x.dataset.w === enTh(w)).classList.add('won'); $('.ear', P)?.remove(); $('.wact', P).innerHTML = `<p class=\"wnw\"><b>${esc(enTh(w))}</b>${esc(w.zh)}</p>`; const e = $('.wcs', P); (async () => { await play(); if (EYE()) return; await sleep(1400); await LOOK.p; if (e.isConnected) done(!miss); })(); return; } $('.wcs', P).innerHTML =")
CSS=css
open(S+'r36.py','w',encoding='utf8').write('R='+ascii(R)+'\nCSS='+ascii(CSS)+'\n')
