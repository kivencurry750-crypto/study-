"""python3 -B 生成后四页.py F G H I。只生成指定的后四页，沿用原句录音和停顿，新句按清单替换。"""
import re
from 生成页面 import voice_rows,frame_gaps,preview
borrow={'G44':'F99','G69':'F61'}
def extract(name,code,total):
    import 本地解码 as local
    src=(here.parent/(name+('_讲解' if name.startswith('练习') else '_讲稿')+'.md')).read_text()
    voices=dict(line.split('：',1) for line in (here.parent/'录音清单2.txt').read_text().splitlines() if re.match(r'^[FGHI]\d+：',line))
    data=[None]
    for line in src.splitlines():
        fields=[f.strip() for f in line.strip('|').split('|')]
        if not re.fullmatch(code+r'\d+',fields[0]):continue
        num,s,scene,board,page=fields
        assert num==f'{code}{len(data):02}',num
        key=borrow.get(num,num)
        if key!=num:s=voices[key]
        if s!=voices[key]:print('原稿与清单不同',num,s,voices[key])
        file='录音/'+key+'.mp3'
        data.append(dict(id=num,s=s,who='汤圆',j=False,scene=scene,board=board,page=page,file=file,**local.t.measure(here.parent/file,s)))
    assert len(data)==total+1,len(data)
    (here/(name+'_台词.json')).write_text(json.dumps(data,ensure_ascii=False,indent=1))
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
        f='录音/'+borrow.get(row['id'],row['id'])+'.mp3'
        assert f==row['file'] and (root/f).stat().st_size
    voice_rows(code,data)
    html=part(1,164).replace("media-src 'self' file:;", "media-src 'self' file: blob:;").replace('口算除法 · 第 1 课','口算除法').replace('口算除法',name).replace('第二单元 · 第 1 课','第二单元 · '+unit).replace('例 1 · 例 2 · 例 3 · 小结',summary)
    html=html.replace('</style>',read('图形课.css')+'</style>',1).replace('<div class="vtip"', '<div id="hold" hidden></div><div class="vtip"')
    html=html.replace('<div id="act"', '<div id="sheet"></div><div id="act"')
    script=part(165,167).split('const D=')[0]+'const D='+json.dumps(data,ensure_ascii=False)+';\n'
    script+=part(174,175)+part(179,187)+read('图形教具.js')+read('计算.js')+read('竖式.js')+read('后四页教具.js')+read(name+'_分镜.js')
    script+=frame_gaps(script)+preview
    script+=part(411,411)+"const aud=new Audio(),path=voicePath,keys='yuxi-pg-'+lesson.key;\n"+part(414,421)
    script+=read('屏幕答题.js')+read('图形播放.js')
    script+=part(428,429)+part(431,432)+part(434,455)+part(548,553)+part(565,567)+part(605,609)
    script+=part(663,684).replace('retry=null;play(seq','if(waiting&&d>0)return resumeHold();retry=null;play(seq')
    script+=part(693,709).replace("if(mode==='video'&&e.pointerType","if(mode==='video'&&!waiting&&!quiz&&e.pointerType").replace("else if(!full())home()","else if(!full())leave()").replace("for(let b of document.querySelectorAll('[data-m]'))","for(let b of document.querySelectorAll('button[data-m]'))")
    if code=='F':
        script+="""
const showWholeExercise=work,finishWholeExercise=advance;
work=function(i,push=false,done=false){
 showWholeExercise(i,push,done);
 if(!done)chooseClip(i)
};
advance=function(){
 if(exercise&&segments[lesson.ex[practice][0]].some(([a,b])=>seq[0]===a&&seq.at(-1)===b)&&shot===seq.at(-1)){
   work(practice);return
 }
 return finishWholeExercise()
};
"""
    script+="\ninit();\n"
    js='/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc'
    subprocess.run([js,'-e','new Function(JSON.parse(readline()))'],input=(json.dumps(script)+'\n').encode(),cwd=here,check=True)
    html+=script+part(718,718)
    dest=root/('数学_'+name+'.html')
    dest.write_text(html)
    print(dest.name,sum(bool(r) for r in data),'句，已生成')

config={'F':('笔算除法3',124,'第 22～24 页','例 4 · 例 5 · 例 6'),
'G':('练习四',150,'第 25～26 页','第 1～12 题'),
'H':('解决问题1',53,'第 27～29 页','例 7 · 例 8'),
'I':('练习五',69,'第 29～30 页','第 1～9 题')}
if __name__=='__main__':
    for code in sys.argv[1:] or 'FGHI':
        name,total,unit,summary=config[code]
        if not (here/(name+'_台词.json')).exists():extract(name,code,total)
        build(name,code,total,unit,summary)
