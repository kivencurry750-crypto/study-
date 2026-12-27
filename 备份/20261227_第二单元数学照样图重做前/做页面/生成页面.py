"""运行 python3 -B 做页面/生成页面.py 一次重建五页，也可加 A B C E D 中任一编号。台词由同目录 JSON 读取。"""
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
        row.pop('scene',None)  # 旧分镜的停顿说明不带入网页
        f='录音/C34.mp3' if code=='D' and i==23 else f'录音/{code}{i:02}.mp3'
        assert f==row['file'] and (root/f).stat().st_size
    html=part(1,164).replace('口算除法 · 第 1 课','口算除法').replace('口算除法',name).replace('第二单元 · 第 1 课','第二单元 · '+unit).replace('例 1 · 例 2 · 例 3 · 小结',summary)
    html=html.replace('</style>',read('图形课.css')+'</style>',1).replace('<div class="vtip"', '<div id="hold" hidden></div><div class="vtip"')
    html=html.replace('<div id="act"', '<div id="sheet"></div><div id="act"')
    script=part(165,167).split('const D=')[0]+'const D='+json.dumps(data,ensure_ascii=False)+';\n'
    script+=part(174,175)+part(179,187)+read('图形教具.js')+read('计算.js')+(read('竖式.js') if code in 'CED' else '')+read(name+'_分镜.js')
    from 补停顿 import gaps_for
    script+=gaps_for(script)
    script+=part(411,411)+"const aud=new Audio(),path=n=>D[n].file,keys='yuxi-pg-'+lesson.key;\n"+part(414,421)
    script+=read('屏幕答题.js')+read('图形播放.js')
    script+=part(428,429)+part(431,432)+part(434,455)+part(548,553)+part(565,567)+part(605,609)
    script+=part(663,684).replace('retry=null;play(seq','if(waiting&&d>0)return resumeHold();retry=null;play(seq')
    script+=part(693,709).replace("if(mode==='video'&&e.pointerType","if(mode==='video'&&!waiting&&!quiz&&e.pointerType").replace("else if(!full())home()","else if(!full())leave()").replace("for(let b of document.querySelectorAll('[data-m]'))","for(let b of document.querySelectorAll('button[data-m]'))")
    script+="\ninit();\n"
    js='/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc'
    subprocess.run([js,'-e','new Function(JSON.parse(readline()))'],input=(json.dumps(script)+'\n').encode(),cwd=here,check=True)
    html+=script+part(718,718)
    dest=root/('数学_'+name+'.html')
    dest.write_text(html)
    print(dest.name,total,'句录音齐全')
config={'A':('口算除法2',39,'第 12 页','例 4 · 估算'),
'B':('练习二',58,'第 13～14 页','第 1～11 题'),
'C':('笔算除法1',59,'第 15 页','例 1 · 两位数除以一位数'),
'E':('笔算除法2',96,'第 16～18 页','三位数除以一位数'),
'D':('练习三',133,'第 19～21 页','第 1～16 题')}
if __name__=='__main__':
    for code in sys.argv[1:] or list('ABCED'):
        name,total,unit,summary=config[code]
        if not (here/(name+'_台词.json')).exists():
            import 本地解码 as local
            local.t.make(name,code,total)
        build(name,code,total,unit,summary)
