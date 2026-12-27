def load(p):
    global s; s=open(p,encoding='utf-8').read()
def r(a,b,c=1):
    global s
    assert s.count(a)==c,(s.count(a),a[:90]); s=s.replace(a,b)
load('src/quiz.js')
r("""bigTh(H, 26) + H.tag(860, 250, '几度？', VIO, '#f5f3ff', 44) + H.arrow(780, 349, 700, 349, VIO, 8)""","""H.at(611, 0, `<g transform="translate(-640,0)">${bigTh(H, 26)}<path d="M498 349H616" stroke="#dc2626" stroke-width="5" stroke-dasharray="10 7"/><path d="M626 481h13v-22h-13M639 470h46" fill="none" stroke="#8b5a2b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${H.tag(775, 470, '1 小格 2℃', '#8b5a2b', '#fffaf0', 30)}</g>`, 1)""")
i=s.index(".qz-on{display:flex;"); j=s.index("\n",i)
s=s[:i]+""".qz-on{--qw:560px;display:flex;flex-direction:column;justify-content:center;min-height:calc((100vh - 112px)/var(--kz,1))}.qz-on>*{width:var(--qw);max-width:100%;margin-left:auto!important;margin-right:auto!important;box-sizing:border-box}.qz{display:flex;flex-direction:column;gap:10px}.qz-l .qz-pic{width:min(100%,calc(((100vh - 112px)/var(--kz,1) - 308px)*1.58));min-width:min(100%,380px);margin:0 auto;box-sizing:border-box}"""+s[j:]
r(".qz-f:empty{display:none}.qz-f{display:flex;",".qz-f{min-height:80px;display:flex;")
r("body.kxfs .qz-on{height:calc((100vh - 108px)/var(--kz))}\n","")
r(".qz-on{height:auto}.qz-l{flex:none}.qz-l .qz-pic{width:100%;height:auto}",".qz-on{min-height:0}.qz-on>*{width:100%}")
r(".qz-q p{margin:0;font-size:25px;",".qz-q p{margin:0;font-size:22px;")
open('src/quiz.js','w',encoding='utf-8').write(s)
r("H.txt(746, 308, '？℃', 46, VIO)","H.txt(746, 280, '?', 62, VIO) + H.txt(746, 350, '℃', 46, VIO)")
r("font-size:19px;text-align:left;padding:8px 14px;display:flex;gap:10px","font-size:18px;text-align:left;padding:8px 10px;display:flex;gap:8px")
r("font-size:18px}.qz-ex b{display:block}","font-size:17px}.qz-ex b{display:block}")
open('src/quiz.js','w',encoding='utf-8').write(s)
r('.qz-f .lb-go{flex:none;width:170px}','.qz-f .lb-go{flex:none;width:130px}')
open('src/quiz.js','w',encoding='utf-8').write(s)
load('src/after.py'); r("o=['23℃','26℃','30℃']","o=['24℃','26℃','30℃']"); open('src/after.py','w',encoding='utf-8').write(s)
load('src/lab.js')
r("k((innerWidth - 48) / w, (innerHeight - 100) / h, 2.2)","on ? k((innerWidth - 48) / w, (innerHeight - 100) / h, m[1] === 'lab' ? 2.2 : 1.18) : 1")
open('src/lab.js','w',encoding='utf-8').write(s)
