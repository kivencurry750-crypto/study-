R=[
("cur.pts = (cur.pts || 0) + n; cur.ptR","if (cur.ptE) cur.pts = cur.ptE = 0; const now = cur.pts = (cur.pts || 0) + n; cur.ptR"),
("$('i', c).textContent = cur?.pts || 0;","$('i', c).textContent = now;"),
("<i>${cur?.pts || 0}</i>","<i>${cur?.ptE ? 0 : cur?.pts || 0}</i>"),
("if (W.plain) cur.pts = 0; W.el.insert","if (W.plain) cur.ptE = 1; W.el.insert"),
]
CSS=''
