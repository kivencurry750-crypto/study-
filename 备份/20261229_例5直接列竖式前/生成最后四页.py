"""python3 -B 做页面/生成最后四页.py [J K L N]。按讲稿原文重取台词、录音和时间。"""
import json, re, subprocess, sys
from pathlib import Path
from 生成页面 import preview, frame_gaps

here=Path(__file__).resolve().parent
root=here.parent
config={
    'J':('解决问题2',41,[(1,31),(18,32),(41,33)],'例 9 · 例 10 · 做一做'),
    'K':('练习六',31,[(1,33),(17,34)],'第 1～8 题'),
    'L':('整理和复习',26,[(1,35),(12,36)],'知识结构图 · 鸡蛋装盒'),
    'N':('练习七',36,[(1,37),(26,38)],'第 1～9 题 · 成长小档案')
}
def extract(code,name,total,pages):
    rows=[None]
    for key,s,scene in re.findall(r'^('+code+r'\d+)｜([^｜]+)｜(.+)$',(root/'后四课_讲稿.md').read_text(),re.M):
        i=int(key[1:])
        while len(rows)<i:
            rows.append(None)
        assert i==len(rows),key
        page=max(p for start,p in pages if start<=i)
        file=f'录音_新讲法/{key}.mp3'
        path=root/file
        row=dict(id=key,s=s,scene=scene,page=str(page),who='汤圆',j=False,file=file)
        if path.is_file() and path.stat().st_size:
            import 取台词
            try:
                timing=取台词.measure(path,s)
            except (AssertionError,ValueError):
                import 本地解码
                timing=本地解码.t.measure(path,s)
            row.update(timing)
        else:
            print('缺录音',key)
            ticks,times=0,[]
            for ch in s:
                times.append(ticks/100)
                ticks+=24+50*(ch=='。')
            row.update(d=ticks/100,times=times,lip='',silent=True)
        rows.append(row)
    assert sum(bool(r) for r in rows)==total
    (here/(name+'_台词.json')).write_text(json.dumps(rows,ensure_ascii=False,indent=1)+'\n')
    return rows

def build(code):
    name,total,pages,summary=config[code]
    unit=f'第 {pages[0][1]}～{pages[-1][1]} 页'
    data=extract(code,name,total,pages)
    lines=(here/'样板_口算除法.html').read_text().splitlines(True)
    def part(a,b):return ''.join(lines[a-1:b])
    def read(n):return (here/n).read_text()
    for row in data:
        if row:row.pop('scene')
    story=read(name+'_分镜.js')
    if code!='J':story=read('解决问题2_分镜.js').split('// 例九开始')[0]+story
    html=part(1,164).replace("media-src 'self' file:;", "media-src 'self' file: blob:;").replace('口算除法 · 第 1 课','口算除法').replace('口算除法',name).replace('第二单元 · 第 1 课','第二单元 · '+unit).replace('例 1 · 例 2 · 例 3 · 小结',summary)
    html=html.replace('</style>',read('图形课.css')+'</style>',1).replace('<div class="vtip"', '<div id="hold" hidden></div><div class="vtip"')
    html=html.replace('<div id="act"', '<div id="sheet"></div><div id="act"')
    script=part(165,167).split('const D=')[0]+'const D='+json.dumps(data,ensure_ascii=False)+';\n'
    script+=part(174,175)+part(179,187)+read('图形教具.js')+read('计算.js')+read('竖式.js')+read('后四页教具.js')+story
    script+=frame_gaps(script)+preview
    script+=part(411,411)+"const aud=new Audio(),path=voicePath,keys='yuxi-pg-'+lesson.key;\n"+part(414,421)
    script+=read('屏幕答题.js')+read('图形播放.js')
    script+=part(428,429)+part(431,432)+part(434,455)+part(548,553)+part(565,567)+part(605,609)
    script+=part(663,684).replace('retry=null;play(seq','if(waiting&&d>0)return resumeHold();retry=null;play(seq')
    script+=part(693,709).replace("if(mode==='video'&&e.pointerType","if(mode==='video'&&!waiting&&!quiz&&e.pointerType").replace("else if(!full())home()","else if(!full())leave()").replace("for(let b of document.querySelectorAll('[data-m]'))","for(let b of document.querySelectorAll('button[data-m]'))")
    # 仅这四页先放原题，再讲解。连看自动进入下一题，小题第二次选错也能听解析。
    script=script.replace('seq[lesson.end&&explain&&seq.length>1?1:0]','seq[0]')
    script=script.replace('return work(practice+1,true)','{range(++practice);return play(seq[0])}')
    script=script.replace('b.disabled=wrong.has(b.value)','b.disabled=false')

    script+="\ninit();\n"
    js='/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc'
    subprocess.run([js,'-e','new Function(JSON.parse(readline()))'],input=(json.dumps(script)+'\n').encode(),cwd=here,check=True)
    dest=root/('数学_'+name+'.html')
    dest.write_text(html+script+part(718,718))
    print(dest.name,total,'句，已生成')

if __name__=='__main__':
    for code in sys.argv[1:] or config:
        build(code)
