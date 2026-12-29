"""python3 -B 做页面/统一讲法3.py。只生成笔算 3 预览，复用笔算 2 的口型和四步板书。"""
import hashlib
import json
import re
from pathlib import Path
from 统一讲法2 import unified, measure, once, readrows, root

PAGE=root/'数学_笔算除法3.html'
BASE=root.parents[2]/'备份/20261228_四步练习改前'/PAGE.name
ART=Path(__file__).parent/'统一'
SLOTS=dict(zip(range(130,138),(30,31,32,33,38,39,40,41)))
SKIP={34,35,36,42,128}


def section(s,start,end):
    i=s.index(start)
    return s[i:s.index(end,i)]


def build():
    original=BASE.read_text()
    current=PAGE.read_text()
    before,source=readrows(original)
    rows=before.copy()
    assert len(rows)==129
    items=re.findall(r'^(U3_([0-9]+))：(.+)$',(root/'录音清单_统一3四步.txt').read_text(),re.M)
    changed=set()
    for key,i,words in items:
        n=SLOTS.get(int(i),int(i))
        assert n not in changed
        changed.add(n)
        rows[n]=dict(page=before[n]['page'],**measure(key,words,'四步'))
    assert changed==set(range(16,23))|{27,43,126,127}|set(SLOTS.values())|(set(range(51,117))-{67,72,85,102})
    for n in SKIP:
        rows[n]=None
    page=once(original,source,json.dumps(rows,ensure_ascii=False))
    # 保留旧书签和题卡使用的句号。退场的句子不再占用播放时长。
    page=once(page,'0,125,126,127,128);',"""0,125,126,127);
lesson.sequences['-1']=lesson.sequences['-1'].filter(n=>D[n]);""")
    page=once(page,'enterVideo(seq.includes(n)?n:1)',"""n=({34:33,35:33,36:33,42:41,128:127})[n]??n;
 enterVideo(seq.includes(n)?n:1)""")
    for a,b in [("[23,'十位不够分']","[16,'208÷2 · 写竖式'],[22,'验算'],[23,'十位不够分'],[27,'216÷2 · 分乘减落']"),
                ("[44,'小结']","[43,'有余数的验算'],[44,'小结']")]:
        page=once(page,a,b)
    page=once(page,'29:1.2,31:1.2,37:1.2,39:1.2,42:1.2','29:1.2,37:1.2')
    for name in ['const gaps=', 'const divisionTracks=']:
        source=next(x for x in page.splitlines() if x.startswith(name))
        obj=json.loads(source[len(name):].rstrip(';'))
        keep={i:v for i,v in obj.items() if int(i) not in changed|SKIP or (name=='const gaps=' and i=='18')}
        page=once(page,source,name+json.dumps(keep,ensure_ascii=False)+';')
    common=(ART/'笔算除法2_新画面.js').read_text()
    film=(ART/'笔算除法3_新画面.js').read_text()
    film=once(film,'// 插入四步竖式',section(common,'// 四步竖式。','// 沿用笔算除法 1'))
    film=once(film,'// 插入乘法验算',section(common,' // 从“列竖式”',' // 十根收拢后'))
    page=once(page,'function rodPiece(p,hot=false){',section(common,'// 敞口箱','// 四步竖式。')+'function rodPiece(p,hot=false){')
    page=once(page,next(x for x in page.splitlines() if x.startswith(' const crate=box(')),' const crate=hundredBox(hot);')
    page=once(page,'  if(p.rope)return ropeView(p,t,st,column);','')
    # 清掉例六旧分镜，29、37 的原题仍由原播放器绘制。
    page=once(page,section(page,'function ropeView(','function frame(n,t,state)'),film+'\n')
    page=once(page,section(page,' else if(n===36)a=compareForms',' else if(n>=44)a='),'')
    page=once(page,section(page,' else{\n let h=n<37',' }else if(n===46)a='),'')
    page=once(page,'function frame(n,t,state){',"""function frame(n,t,state){
 if(fourFilm.has(n))return fourFilm.frame(n,t);""")
    final=readrows(page)[0]
    for n,row in enumerate(final):
        if n in changed|SKIP:
            assert before[n]['file'] not in page,n
            if row:
                assert row==rows[n] and row['who']=='草莓' and page.count(row['file'])==1
        else:
            assert row==before[n],n
        if row:
            assert (root/row['file']).is_file(),n
    for a,b in [('lesson.cards=', 'function plates'),('function worksheet(', 'function start(n=')]:
        assert section(original,a,b)==section(page,a,b)
    assert 'aria-label="草莓老师"' in page and 'class="grade">看完啦！' in page
    page=unified(page,'3',{138:22,139:43})
    page=once(page,r'x(Math.max(0,s.search(/\d/)-1))-25,j*50+25,x(width-1)+26',
                   'x(0)-27,j*50+25,x(width-1)+31')
    page=once(page,'x(0)-25,y(row+1)+23,x(i)+24','x(0)-30,y(row+1)+23,741')
    page=once(page,'function simple(num,div,p=99,blank=false,guide=true)',
                   'function simple(num,div,p=99,blank=false,guide=true,compare=false)')
    page=once(page,'let body=vertical(num,div,-1,{guide:false});',
                   "let body=vertical(num,div,-1,{guide:false,hot:compare?'div':''});")
    page=once(page,"simple(245,8,n===44?0:Y('写零')?99:Y('前两位')?1:0)",
                   "simple(245,8,n===44?0:Y('写零')?99:Y('前两位')?1:0,false,true,n===44&&divisorBeat(n,t))")
    # 钱和竖式同时指向同一数时，把唯一的黄底留在竖式。单独数钱的动画保留。
    page=once(page,' return top+put(48,65,g(left,',""" if(right.includes('#ffe58a'))left=left.replaceAll('#ffe58a','#d9edff').replaceAll('#efa525','#8bb8e7');
 return top+put(48,65,g(left,""")
    assert current==PAGE.read_text(),'页面被其他人改动，未写入'
    if page!=current:
        PAGE.write_text(page)
    print('笔算除法 3',
          sum(map(bool,rows)),'句合计',hashlib.sha256(page.encode()).hexdigest())


if __name__=='__main__':
    build()
