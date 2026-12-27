"""运行 python3 -B 做页面/生成_旋转.py 等脚本。默认另存版本，传 --replace 则更新原页面。"""
from pathlib import Path
import json,subprocess,sys
here=Path(__file__).resolve().parent
def build(name,code,total,unit,summary):
    root=here.parent
    lines=(here/'样板_口算除法.html').read_text().splitlines(True)
    def part(a,b):return ''.join(lines[a-1:b])
    def read(n):return (here/n).read_text()
    data=json.loads(read(name+'_台词.json'))
    assert len(data)==total+1
    for i,row in enumerate(data[1:],1):
        num=row['id'] if code=='J' else f'{code}{i:02}'
        f=f'录音/{num}.mp3'
        assert f==row['file'] and (root/f).stat().st_size
    if code=='J':
        data={int(r['id'][1:]):r for r in data[1:]}
        assert len(data)==total
    if code=='X':
        for n in (17,30):
            for suffix in 'abc':assert (root/f'录音/X{n}{suffix}.mp3').stat().st_size
    html=part(1,164).replace('口算除法 · 第 1 课',name).replace('口算除法',name).replace('第二单元 · 第 1 课','第一单元 · '+unit).replace('例 1 · 例 2 · 例 3 · 小结',summary)
    html=html.replace('</style>',read('图形课.css')+'</style>',1).replace('<div class="vtip"', '<div id="hold" hidden></div><div class="vtip"')
    if code=='L':
        html=html.replace('</style>',read('练习一_答题.css')+'</style>',1)
    script=part(165,167).split('const D=')[0]+'const D='+json.dumps(data,ensure_ascii=False)+';\n'
    script+=part(174,175)+part(179,187)+read('图形教具.js')+read(name+'_分镜.js')
    if code=='L':script+=read('练习一_答题.js')
    script+=part(411,411)+"const aud=new Audio(),path=n=>D[n].file,keys='yuxi-pg-'+lesson.key;\n"+part(414,421)
    script+=read('图形播放.js')
    script+=part(428,429)+part(431,432)+part(434,455)+part(548,553)+part(565,567)+part(605,609)
    script+=part(663,684).replace('retry=null;play(seq','if(waiting&&d>0)return resumeHold();retry=null;play(seq')
    script+=part(693,709).replace("if(mode==='video'&&e.pointerType","if(mode==='video'&&!waiting&&!quiz&&e.pointerType").replace("else if(!full())home()","else if(!full())leave()").replace("for(let b of document.querySelectorAll('[data-m]'))","for(let b of document.querySelectorAll('button[data-m]'))")
    script+="\ninit();\n"
    js='/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc'
    if Path(js).exists():subprocess.run([js,'-e','new Function('+json.dumps(script,ensure_ascii=False)+');'],check=True)
    html+=script+part(718,718)
    dest=root/('数学_'+name+'.html')
    i=1
    replace='--replace' in sys.argv
    while not replace and dest.exists():
        i+=1
        dest=root/f'数学_{name}_v{i}.html'
    with dest.open('w' if replace else 'x') as f:f.write(html)
    print(dest.name,total,'段录音齐全')
