R=[
("async function duoSay0(t, rate = 1) {\n","""// 第 1 课打卡用固定的三个声音：老师汤圆、女孩饺子（演 Amy）、男孩张鹏。录音的键末尾带看不见的记号，和别处分开
const CKZ = '\\u200d', ckKey = t => { if (!plainUI()) return ''; const b = bareT(t), w = b.replace(/[.!?]$/, ''), k = t.startsWith(BOY) ? BOY + b + CKZ : isJ(t) ? b + CKZ + CKZ : /^(the )?[A-Za-z']+$/i.test(w) ? w.toLowerCase() + '.' + CKZ : ''; return k && REC.has(k) ? k : ''; };
async function duoSay0(t, rate = 1) {
"""),
("  const rec = async () => { if (!REC.has(t)) return false; REC.unlock(); try { return await REC.play(t, rate, () => {}); }","  const ck = ckKey(t), rec = async () => { if (!ck && !REC.has(t)) return false; REC.unlock(); try { return await REC.play(ck || t, rate, () => {}); }"),
("  if (!own || VOX.rec(rate)) ok = await rec();\n  if (!ok && tok === sayTok && own) try { await VLOG","  if (ck || !own || VOX.rec(rate)) ok = await rec();\n  if (!ok && tok === sayTok && own) try { await VLOG"),
("let dk = 0; const sayQ = async () => { if (!q.dia) return enSay(q.say || q.big);","let dk = 0; const sayQ = async () => { if (!q.dia) return (W.plain ? duoSay : enSay)(q.say || q.big);"),
("$('.qv', P).onclick = () => enSay(x.en); if (lv < 3) enSay(x.en); }","const sx = () => W.plain ? sayW(x) : enSay(x.en); $('.qv', P).onclick = sx; if (lv < 3) sx(); }"),
("q: '听汤圆的问题，怎么回答？'","q: '听张鹏的问题，怎么回答？'"),
("q: '听对话，汤圆来自哪里？'","q: '听对话，张鹏来自哪里？'"),
("'只有汤圆'","'只有张鹏'"),
("(isJ(x) ? '饺子：' : '汤圆：') + bareT(x)","(isJ(x) ? '饺子：' : x.startsWith(BOY) ? BOY : '汤圆：') + bareT(x)"),
]
CSS='\n'
