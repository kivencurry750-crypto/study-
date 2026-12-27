import re,json
t=open('/Users/yulan/测试/三下预习/shikan-yingyu-shipin.html',encoding='utf-8').read()
ix=json.load(open('/Users/yulan/测试/三下预习/新界面预览/voice/en.json',encoding='utf-8'))['ix']
ks=['en1-p6','en1-p7','en1-p8','en1-p9','en1-p10']
for i,k in enumerate(ks):
    a=t.index("'%s': ["%k); b=t.index("'%s': ["%ks[i+1]) if i<4 else a+3000
    n=m=0
    for g in re.findall(r"\), \[(.*?)\](?:, \{|\),|\)\n)",t[a:b]):
        for x in re.findall(r"'((?:\\'|[^'])*)'",g): n+=1; m+= x.replace("\\'","'") not in ix
    print(k,n,'missing',m)
s=open('mkpv.py',encoding='utf-8').read()
def r(a,b):
    global s; assert s.count(a)==1,(a[:50],s.count(a)); s=s.replace(a,b)
i=s.index('rep("<section><h1>'); j=s.index('\n',i)
s=s[:i]+'''rep("<section><h1>${esc(u.theme)}</h1>${L.length ? L.map(a =>","<section><h1>${u.id === 'en1' ? 'Unit 1　' : ''}${esc(u.theme)}</h1>${u.id === 'en1' && !ext ? ptHTML(u) : L.length ? L.map(a =>")
rep("  app.querySelectorAll('[data-les]').forEach(e => { const l = u.lessons","  if (u.id === 'en1' && !ext) return ptWire(u);\\n  app.querySelectorAll('[data-les]').forEach(e => { const l = u.lessons")
rep("const exName = (p, x) =>",open('pt.js',encoding='utf-8').read()+"const exName = (p, x) =>")
'''+s[j+1:]
i=s.index("rep('// 看视频和朗读共用的声音选择。',"); j=s.index("i=h.index('<title>')",i); s=s[:i]+s[j:]
a="{ name: 'Let\\\\'s talk', title: 'Let\\\\'s talk' }"
r(a,a.replace("s talk'","s talk & Let\\\\'s learn'"))
r(".pvt[hidden]{display:none}",".pvt[hidden]{display:none}"+open('pt.css').read().strip())
open('mkpv.py','w',encoding='utf-8').write(s)
