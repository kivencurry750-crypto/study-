"""python3 -B 做页面/统一讲法1.py。只重做笔算除法1预览，生成过程中不写其他页或口型缓存。"""
import array
import hashlib
import json
import sys
from pathlib import Path

sys.dont_write_bytecode = True
import 讲明白 as base
from 讲明白 import HERE, ROOT, once, region, readrows, dumps, 做一做排版, 除号

NAME = '笔算除法1'
PAGE = ROOT / '数学_笔算除法1.html'
BEFORE = ROOT.parents[2] / '备份/20261228_统一讲法前' / PAGE.name
PREVIOUS = BEFORE.parent.parent / '20261228_笔算除法1再改前' / PAGE.name
REVISED = {22, 70, 77, 78}
SCENES = HERE / '统一/笔算除法1_新画面.js'
REMOVED = (13, 14, 17, 18)
CSS = """
#vb .numbered{flex-wrap:nowrap;gap:.55cqw}
#vb .numbered button{flex:none;max-width:none;min-width:0;white-space:nowrap;
 font-size:min(2cqw,3.35cqh,26px);padding:.52em .58em}
#vb .numbered:has(.wrong) button{font-size:min(1.78cqw,3cqh,24px)}
@media(orientation:portrait) and (max-width:600px){
 #vb .numbered{left:0;right:0;gap:.55cqw}
 #vb .numbered button{font-size:3.12cqw;padding:.65em .29em}
 #vb .numbered:has(.wrong){flex-wrap:wrap;bottom:-12%}
 #vb .numbered:has(.wrong) button{font-size:2.93cqw}
 #vb .numbered .pri{margin-inline:35%}
}
"""

def voices(rows):
    script = base.lines('统一1')
    assert {f.stem for f in (ROOT/'录音_统一1').glob('U1_*.mp3')} == set(script)
    assert len(script) == 50
    revised = base.lines('统一1再改')
    assert set(revised) == {f'U1_{n}' for n in REVISED}
    assert {f.stem for f in (ROOT/'录音_统一1再改').glob('U1_*.mp3')} == set(revised)
    assert script.keys() & revised.keys() == {'U1_70', 'U1_77'}
    script.update(revised)
    assert len(script) == 52 and len(rows) == 78
    rows.append(None)  # 78 接在 5 后面播放，不移动其余句号。
    for i in REMOVED:
        rows[i] = None
    for key, words in script.items():
        n = int(key.split('_')[1])
        group = '统一1再改' if n in REVISED else '统一1'
        base.replace(rows, n, key, words, group, source=5 if n == 78 else n,
                     board=words.split('。')[0])
        row = rows[n]
        row['voiceKey'] = hashlib.md5((ROOT/row['file']).read_bytes()+words.encode()).hexdigest()[:10]
        assert len(row['times']) == len(words) and row['times'] == sorted(row['times'])
        assert row['times'][-1] <= row['d']+.001
    return {int(k.split('_')[1]) for k in script}

def scenes(page, changed):
    # 删去旧样图中内嵌的整段台词，保持题卡、作答记录和判分函数不变。
    s = region(page, '// 新讲法画面，', '// 每个商位依次记录', '')
    s = region(s, ' }else if(n>=61){', ' else if(n===23)', """ }else if(n===21){
 a=model36(1,1,1,1,false,0)+title('平均每个社区派 18 名志愿者')+line(438,'36 ÷ 2 ＝ 18（名）',42,green)
 }
""")
    s = region(s, '// 笔算除法1 的“从头看一遍”', 'function tasks(n)', '')
    s = region(s, "sequences:{'-1':", ',56:[[', """sequences:{'-1':[1,2,3,4,5,78,6,7,8,9,10,11,12,52,19,20,60,21,56,...list17,22]},
 ordered:[52],q:{52:[['① 第一条横线下的1','② 屋顶上的1','③ 最下面的0'],'① 第一条横线下的1',54,53,55]""")
    s = once(s, "row.className='quizrow';", "row.className=n===52?'quizrow numbered':'quizrow';")
    s = region(s, "[52,55,['36", '\n [56,59,', "[52,55,['还剩1捆没分，竖式里哪个数写的是它？'],{}],")
    s = once(s, "[2,21,['36名", """[12,12,['如果从个位算起，方便吗？'],{}],
 [21,21,['36名志愿者','去2个社区','平均每个社区多少名？'],{}],
 [78,78,['36名志愿者','去2个社区','平均每个社区多少名？'],{}],
 [2,11,['36名""")
    for i in (37,40,43,46):
        s = once(s, f'[{i-2},{i},[', f'[{i-2},{i-1},[')
    s = once(s, "[60,60,['36÷2＝18','用 18×2 验算'],{}],", '')
    # 只保留未换音的旧对字数据。新录音和小题使用本句 times。
    aligned = json.JSONDecoder().raw_decode(s.split('const aligned=')[1])[0]
    keep = {i:v for i,v in aligned.items() if int(i) not in changed}
    source = 'const aligned='+dumps(keep)+';\n'
    source += 'D.forEach((r,i)=>{if(r&&!aligned[i])aligned[i]=r.times});\n'
    s = region(s, 'const aligned=', 'function frame(n,t,state){', source+SCENES.read_text()+'\n')
    return s

def pauses(s):
    # 原脚本的顶层循环写回八个文件，只在内存中执行本课的那次循环。
    src = (HERE/'停顿.py').read_text()
    src = region(src, 'for k in ', '    f=R/', "for k in ['笔算除法1']:\n")
    class OnePage:
        def __truediv__(self, name):
            assert name == PAGE.name
            return self
        def read_text(self, encoding):
            return s
        def write_text(self, text, encoding):
            self.result = text
    page = OnePage()
    src = region(src, 'R=Path(', 'E=[', '')
    exec(compile(src, '停顿.py', 'exec'), {'R':page})
    assert 'aud.currentTime=p.audio' not in page.result and '(p.end-p.start)/1.2' in page.result
    return page.result

def render():
    original = BEFORE.read_text()
    rows = readrows(original)[0]
    changed = voices(rows)
    page = (做一做排版.BACKUP/PAGE.name).read_text()
    page = once(page, readrows(page)[1], dumps(rows))
    page = scenes(page, changed)
    page = base.strawberry(NAME, page)
    page = 做一做排版.build(page, NAME)
    page = 除号.fix(base.topics(NAME, page))
    # 沿用换讲法前的闪动和播放器暂停保护。
    flash = original[original.index('.pulse{animation:rodFlash'):original.index('</style></head>')]
    page = once(page, '</style></head>', CSS+flash+'</style></head>')
    page = page.replace("aud.play().catch(()=>{if(id===token&&run)fail()})",
        "aud.play().catch(e=>{if(id===token&&run&&phase==='voice'&&(e.name!=='AbortError'||aud.paused))fail()})")
    page = page.replace("aud.play().catch(()=>{run=false;ui()})",
        "aud.play().catch(e=>{if(e.name!=='AbortError'){run=false;ui()}})")
    page = page.replace('total+=D[lesson.extra[i]].d','total+=filmLength(lesson.extra[i])')
    page = pauses(page)
    final = readrows(page)[0]
    before = readrows(original)[0]
    previous = readrows(PREVIOUS.read_text())[0]
    assert len(previous) == len(before) == 78 and len(final) == 79
    assert sum(map(bool, final)) == 72 and '[1,2,3,4,5,78,6,7,' in page
    for n,r in enumerate(final):
        if n in REVISED:
            assert r['file'] == f'录音_统一1再改/U1_{n}.mp3'
            if n < len(previous):
                assert dumps(previous[n]['s']) not in page and previous[n]['file'] not in page,n
        else:
            assert r == previous[n],n
        if n == 78:
            assert n in changed and r['page'] == final[5]['page']
        elif n in changed or n in REMOVED:
            assert dumps(before[n]['s']) not in page and before[n]['file'] not in page,n
        else:
            assert r == before[n],n
        if r:
            assert (ROOT/r['file']).is_file() and r['m'] and (n not in changed or abs(len(r['m'])/25-r['d']) < .041),n
    assert '每份的数' not in page and '笔算除法，从十位算起' not in page
    return page

def build():
    current = PAGE.read_text()
    # 测时、对字、口型共用内存解码。讲明白.py 批量生成时，后面的课仍用原解码器。
    measure_pcm, align_pcm = base.取台词.pcm, base.对字.Y.pcm
    try:
        import 本地解码
        base.取台词.pcm = 本地解码.read
        base.对字.Y.pcm = lambda file: array.array('h', 本地解码.read(Path(file)))
        page = render()
    finally:
        base.取台词.pcm, base.对字.Y.pcm = measure_pcm, align_pcm
    assert PAGE.read_text() == current, '生成期间页面已变更，保留现场'
    if current != page:
        PAGE.write_text(page)
    print(NAME, '已生成，统一讲法 52 句录音已核对，全课共 72 句')

if __name__ == '__main__':
    build()
