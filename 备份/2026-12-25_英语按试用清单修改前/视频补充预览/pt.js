// Unit 1 目录：按课本 Part A、B、C 分组，每个视频写明包含的板块和页码。im 是封面用课本的哪一块
const UPTS = [
  ['Part A', 'How do we greet new people?', 'Page 4–6', [
    ['l1', 'vw', 'New words', [5, .195, .15, .7, .202], [['where, from, about, UK', 'Page 4'], ['China, Canada, USA, today, teacher, student', 'Page 5']]],
    ['l1', 'v', 'Let\'s talk, Let\'s learn & Let\'s spell', [4, .378, .262, .249, .121], [['Let\'s talk', 'Page 4'], ['Do a survey', 'Page 4'], ['Let\'s learn', 'Page 5'], ['Listen and chant', 'Page 3, 5'], ['Let\'s spell', 'Page 6']]]]],
  ['Part B', 'How can we be polite?', 'Page 7–9', [
    ['l4', 'v', 'Let\'s talk', [7, .32, .268, .38, .132], [['Let\'s talk', 'Page 7']]],
    ['l5', 'v', 'Let\'s learn', [8, .08, .128, .82, .3], [['Let\'s learn', 'Page 8'], ['Listen and do', 'Page 8']]],
    ['l6', 'v', 'Read and write', [9, .32, .44, .25, .165], [['Read and write', 'Page 9']]]]],
  ['Part C', '', 'Page 10–13', [
    ['l7', 'v', 'Project & Reading time', [11, .19, .11, .66, .375], [['Make a poster for the food festival', 'Page 10–11'], ['Reading time', 'Page 12–13']]]]]
];
let ptOn = 0;
const ptIm = ([p, x, y, w, h]) => { const P = PAGES[p], r = P.r * 1000; return `<svg viewBox="${x * 1000} ${y * r} ${w * 1000} ${h * r}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><svg x="${x * 1000}" y="${y * r}" width="${w * 1000}" height="${h * r}" viewBox="${x * 1000} ${y * r} ${w * 1000} ${h * r}"><image href="${P.src}" width="1000" height="${r}"/></svg></svg>`; };
const ptSec = src => { const V = VPOS[src]; return `${V ? `上次看到 ${Math.round(V.p)}%　` : ''}约 ${vidMin(src)} 分钟${(a => a.filter(t => REC.ms(t)).length * 2 > a.length)((window.VIDEOS?.[src] || []).flatMap(s => s.say || [])) ? '' : '　<em>还没有录音</em>'}`; };
const ptHTML = u => UPTS.map(([n, q, pg, vs], i) => `<div class="ls ${i === ptOn ? 'on' : ''}" data-pt="${i}"><button type="button" class="lt" aria-expanded="${i === ptOn}"><b>${n}<small>${[q, pg].filter(Boolean).join('　')}</small></b><span></span><svg class="ico cv" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="ptl">${vs.map(([lid, sid, t, im, li]) => { const st = anyStep(u.lessons.find(x => x.id === lid), sid); return `<button type="button" class="pt" data-l="${lid}" data-s="${sid}"><span class="im">${ptIm(im)}</span><span><b>${esc(t)}</b><ul>${li.map(([a, b]) => `<li><span>${esc(a)}</span><i>${b}</i></li>`).join('')}</ul><span class="s" data-src="${st.src}">${ptSec(st.src)}</span></span><span class="pl">${I.play}</span></button>`; }).join('')}</div></div>`).join('');
const ptWire = u => {
  UPTS.forEach(p => p[3].forEach(([lid, sid, t]) => { const st = anyStep(u.lessons.find(x => x.id === lid), sid); st.name = t; }));
  app.querySelectorAll('.pt').forEach(b => { const l = u.lessons.find(x => x.id === b.dataset.l); b.onclick = () => watch(u, l, anyStep(l, b.dataset.s)); });
  app.querySelectorAll('[data-pt] .lt').forEach(b => { b.onclick = () => { const e = b.parentElement, on = !e.classList.contains('on'); ptOn = on ? +e.dataset.pt : -1; app.querySelectorAll('[data-pt]').forEach(x => { const y = x === e && on; x.classList.toggle('on', y); $('.lt', x).setAttribute('aria-expanded', y); }); if (on) e.scrollIntoView({ block: 'nearest' }); }; });
  app.querySelectorAll('[data-go]').forEach(b => { b.onclick ||= () => go(b.dataset.go); });
  REC.ready.then(() => app.querySelectorAll('.pt .s').forEach(x => { x.innerHTML = ptSec(x.dataset.src); }));
};
