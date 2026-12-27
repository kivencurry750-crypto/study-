def load(p):
    global s; s=open(p,encoding='utf-8').read()
def r(a,b,c=1):
    global s
    assert s.count(a)==c,(s.count(a),a[:90]); s=s.replace(a,b)
load('src/quiz.js')
r("""<div class="qz-o">${q.o.map""","""<div class="qz-o${q.o.some(x => x.length > 8) ? ' col' : ''}">${q.o.map""")
r("@media(max-width:760px){.qz-in","""body.kxfs .qz-on{--qw:800px;min-height:calc((100vh - 108px)/var(--kz,1))}body.kxfs .qz-hd{margin-bottom:8px}body.kxfs .qz-no{font-size:25px}body.kxfs .qz-hd,body.kxfs .qz-sw{font-size:23px}body.kxfs:not(#z) .qz-q p{font-size:31px!important;line-height:1.3!important}
body.kxfs .qz-o button{font-size:25px;min-height:66px;padding:8px 14px;gap:12px}body.kxfs .qz-o span{width:38px;height:38px;font-size:21px}body.kxfs .qz-o.col{grid-template-columns:minmax(0,1fr);gap:8px}body.kxfs .qz-o.col button{min-height:52px;padding:4px 14px}
body.kxfs .qz-f{min-height:96px}body.kxfs .qz-ex{font-size:23px;line-height:1.35;padding:8px 14px}body.kxfs .qz-f .lb-go{width:160px;font-size:25px}
body.kxfs .qz-l .qz-pic{min-width:320px;width:min(560px,calc(((100vh - 108px)/var(--kz,1) - 316px)*1.58))}body.kxfs .qz-l:has(+.col) .qz-pic{width:min(560px,calc(((100vh - 108px)/var(--kz,1) - 412px)*1.58))}
body.kxfs .kc{max-width:720px;margin-top:4px}body.kxfs .kc-t{padding:8px 60px 10px;gap:2px}body.kxfs:not(#z) .kc-t .kc-q{font-size:28px!important}body.kxfs .kc-t b{font-size:42px}body.kxfs:not(#z) .kc-t p{font-size:25px!important;line-height:1.35!important}body.kxfs .kc-t button,body.kxfs .kc-n .btn{font-size:24px}body.kxfs .kc-t button{min-height:56px}
body.kxfs .kc-s h3{font-size:30px}body.kxfs:not(#z) .kc-s p{font-size:23px!important;line-height:1.35!important}body.kxfs .kc-s b{font-size:26px}body.kxfs .kc-s em{font-size:25px}
@media(max-width:760px){.qz-in""")
open('src/quiz.js','w',encoding='utf-8').write(s)
load('src/lab.js')
r("sum: [660, 640]","sum: [740, 690]"); r("m[1] === 'lab' ? 2.2 : 1.18","m[1] === 'lab' ? 2.2 : Math.max(1.18, innerWidth / 1246)")
r("calc(330px*var(--lz))}","calc(340px*var(--lz))}body.kxfs .lb aside{font-size:23px;line-height:1.4}body.kxfs .lb-say{flex-wrap:wrap;justify-content:space-between}body.kxfs .lb-say p{order:3;flex:1 0 100%;padding:10px 14px}body.kxfs .lb-say .qz-sp{width:50px;height:50px}body.kxfs .lb-tk li{padding-left:36px}body.kxfs .lb-tk li::before{width:28px;height:28px;top:2px;font-size:17px}body.kxfs .lb-ak p{font-size:23px}body.kxfs .lb-ak div button,body.kxfs .lb-go{font-size:23px;min-height:56px}")
open('src/lab.js','w',encoding='utf-8').write(s)
