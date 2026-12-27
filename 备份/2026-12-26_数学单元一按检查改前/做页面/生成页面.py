"""运行 python3 -B 做页面/生成_旋转.py 等脚本。已有同名成品时自动另存版本。"""
from pathlib import Path
import json,subprocess
here=Path(__file__).resolve().parent
def build(name,code,total,unit,summary):
    root=here.parent
    lines=(here/'样板_口算除法.html').read_text().splitlines(True)
    def part(a,b):return ''.join(lines[a-1:b])
    def read(n):return (here/n).read_text()
    data=json.loads(read(name+'_台词.json'))
    assert len(data)==total+1
    for i,row in enumerate(data[1:],1):
        f=f'录音/{code}{i:02}.mp3'
        assert f==row['file'] and (root/f).stat().st_size
    html=part(1,164).replace('口算除法 · 第 1 课',name).replace('口算除法',name).replace('第二单元 · 第 1 课','第一单元 · '+unit).replace('例 1 · 例 2 · 例 3 · 小结',summary)
    html=html.replace('</style>',read('图形课.css')+'</style>').replace('<div class="vtip"', '<div id="hold" hidden></div><div class="vtip"')
    script=part(165,167).split('const D=')[0]+'const D='+json.dumps(data,ensure_ascii=False)+';\n'
    script+=part(174,175)+part(179,187)+read('图形教具.js')+read(name+'_分镜.js')
    script+=part(411,411)+"const aud=new Audio(),path=n=>D[n].file,keys='yuxi-pg-'+lesson.key;\n"+part(414,421)
    script+=read('图形播放.js')
    script+=part(428,429)+part(431,432)+part(434,455).replace('arm();\n}', 'arm();\n}').replace('!!quiz&&!quiz.done','!!quiz&&!quiz.done')
    script+=part(470,484).replace('n===41','n===lesson.end').replace('[4,9,14,27,31,34,42,46].includes(n)','!!lesson.wait[n]').replace('(n===7?0:.39)','0')
    script+=part(499,539).replace('++token;', 'resetHold();++token;').replace('paint(n,elapsed);ui();','prepare(n,offset);paint(n,elapsed);ui();').replace('paint(n,elapsed,!aud.paused', 'checkHold();paint(n,elapsed,!aud.paused').replace('if(rest<=0)', 'checkHold();if(run&&rest<=0)')
    script+=part(540,553).replace("if(phase==='failed')","if(waiting)return resumeHold();if(phase==='failed')")
    script+=part(565,567)+part(605,609)+part(663,709).replace('retry=null;play(seq','if(waiting&&d>0)return resumeHold();retry=null;play(seq').replace("if(mode==='video'&&e.pointerType","if(mode==='video'&&!waiting&&!quiz&&e.pointerType").replace("if(m==='sp')","if(m==='ch'&&lesson.ex.length)lesson.ex.forEach((e,i)=>add(e[2],practice===i&&exercise,()=>work(i,true)));\nif(m==='sp')").replace("else if(!full())home()","else if(!full())leave()").replace("for(let b of document.querySelectorAll('[data-m]'))","for(let b of document.querySelectorAll('button[data-m]'))")
    script+="\ninit();\n"
    js='/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc'
    if Path(js).exists():subprocess.run([js,'-e','new Function('+json.dumps(script,ensure_ascii=False)+');'],check=True)
    html+=script+part(718,718)
    dest=root/('数学_'+name+'.html')
    i=1
    while dest.exists():
        i+=1
        dest=root/f'数学_{name}_v{i}.html'
    with dest.open('x') as f:f.write(html)
    print(dest.name,total,'段录音齐全')
