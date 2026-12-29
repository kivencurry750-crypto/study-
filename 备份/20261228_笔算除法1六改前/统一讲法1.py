"""python3 -B 做页面/统一讲法1.py。只重做笔算除法1预览，生成过程中不写其他页或口型缓存。"""
import array
import hashlib
import json
import re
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
LAST = BEFORE.parent.parent / '20261228_笔算除法1三改前' / PAGE.name
THIRD = {24,25,27,28,30,31,32,33,35,36,38,39,41,42,44,45,48,49,50,51,63,67,71,75,77}
FOURTH = {6,7,9,10}
FOURTH_BASE = BEFORE.parent.parent / '20261228_笔算除法1四改前' / PAGE.name
FIFTH = {7,9,10}
FIFTH_BASE = BEFORE.parent.parent / '20261228_笔算除法1五改前' / PAGE.name
def voice_key(n):
    return f'U1_{n:02d}'

# 这几段有连读，原对字器把句中停顿当成了分句，或退回全段匀速。
# 按本次录音量出的分句起止（秒），每一对对应一个标点前的小句。
TIMING = {
    32: [(0.04,1.63),(2,2.94),(3.25,4.63),(5.41,6.57),(6.68,7.54),
         (8.04,9.08),(9.3,10.46),(11.13,12.91),(13.58,14.29),(14.46,15.15),(15.86,17.65),(18.03,19.17)],
    39: [(0.28,2.29),(2.66,4.39),(4.58,5.45),(6.18,7.56),(7.98,8.96),(9.41,10.66),
         (11.48,12.28),(12.47,13.09),(13.69,14.7),(14.93,15.85),(16.5,18.36),(18.92,19.76),
         (19.86,20.61),(21.31,23.31),(23.84,24.64),(25.38,26.53),(26.82,28.04)],
    44: [(0.02,1.62),(2.09,2.95),(3.37,4.56),(5.4,6.49),(6.64,7.39),(8.13,9.07),
         (9.28,10.33),(10.99,12.4),(12.96,13.91),(13.98,14.71),(15.58,17.33),(17.72,18.74)],
    50: [(0.02,1.28),(1.91,3.22),(3.48,4.46),(4.84,6.07),(6.84,7.76),(7.76,8.43),
         (8.87,9.8),(10.04,10.99),(11.66,13.12),(13.53,14.49),(14.58,15.3),(15.94,17.35),(17.67,18.8)],
    51: [(0.03,2.51),(3.01,4.99),(5.26,6.33),(7.14,8.85),(9.2,10.17),(10.62,11.67),
         (12.52,13.52),(13.6,14.29),(14.78,15.72),(15.97,16.97),(17.6,19.31),(19.95,21.05),
         (21.4,22.16),(22.88,24.79),(25.19,26.14),(26.93,28.15),(28.47,29.27),(29.84,31.03)]
}

def align_voice(original, file, words):
    sync = original(file, words)
    path = Path(file)
    if path.parent.name == '录音_统一1三改' and (n := int(path.stem.split('_')[1])) in TIMING:
        parts = re.findall(r'[^，。！？、：]+[，。！？、：]', words)
        assert ''.join(parts) == words and len(parts) == len(TIMING[n]), n
        sync['f'] = [(a+(b-a)*i/(len(part)-1))*1000/sync['d']
                     for part,(a,b) in zip(parts,TIMING[n]) for i in range(len(part))]
    return sync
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
    third = base.lines('统一1三改')
    assert len(third) == 25 and set(third) == {f'U1_{n}' for n in THIRD}
    assert {f.stem for f in (ROOT/'录音_统一1三改').glob('U1_*.mp3')} == set(third)
    assert third.keys() <= script.keys() and THIRD & REVISED == {77}
    script.update(third)
    fourth = base.lines('统一1四改')
    assert set(fourth) == {voice_key(n) for n in FOURTH} <= script.keys()
    assert {f.stem for f in (ROOT/'录音_统一1四改').glob('U1_*.mp3')} == set(fourth)
    assert FOURTH.isdisjoint(THIRD | REVISED)
    script.update(fourth)
    fifth = base.lines('统一1五改')
    assert set(fifth) == {voice_key(n) for n in FIFTH} < fourth.keys()
    assert {f.stem for f in (ROOT/'录音_统一1五改').glob('U1_*.mp3')} == set(fifth)
    assert FOURTH - FIFTH == {6}
    script.update(fifth)
    assert len(script) == 52 and len(rows) == 78
    rows.append(None)  # 78 接在 5 后面播放，不移动其余句号。
    for i in REMOVED:
        rows[i] = None
    for key, words in script.items():
        n = int(key.split('_')[1])
        group = ('统一1五改' if n in FIFTH else '统一1四改' if n in FOURTH else '统一1三改' if n in THIRD
                 else '统一1再改' if n in REVISED else '统一1')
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
    # 第 77 句没有题目条，仍为它保留第 7 句的板书原点。
    s = once(s, 'const top=INFO.some(', 'const top=n===77||INFO.some(')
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
    last_page = LAST.read_text()
    last = readrows(last_page)[0]
    baseline = FOURTH_BASE.read_text()
    prior = readrows(baseline)[0]
    fifth_base = FIFTH_BASE.read_text()
    fourth = readrows(fifth_base)[0]
    assert len(prior) == len(fourth) == len(final)
    # 五改只替换三行数据与本课分镜。题卡、播放顺序、判分和播放器均须逐字相同。
    def unchanged(s):
        s = once(s, readrows(s)[1], '[]')
        return region(s, '// 本页独用。', 'function frame(n,t,state){', '')
    assert unchanged(page) == unchanged(fifth_base) == unchanged(baseline)
    assert len(last) == len(final) and '再来一遍' not in page
    assert page[page.index('function tasks(n)'):] == last_page[last_page.index('function tasks(n)'):]
    assert page[page.index('const list17='):page.index('const aligned=')] == last_page[last_page.index('const list17='):last_page.index('const aligned=')]
    assert len(previous) == len(before) == 78 and len(final) == 79
    assert sum(map(bool, final)) == 72 and '[1,2,3,4,5,78,6,7,' in page
    for n,r in enumerate(final):
        if n in FIFTH:
            old = fourth[n]
            assert r['file'] == f'录音_统一1五改/{voice_key(n)}.mp3' and n in changed
            assert old['file'] not in page and old['s'] not in page,n
            assert all(r[k] != old[k] for k in ('d','times','lip','m','voiceKey')),n
        else:
            assert r == fourth[n],n
        if n in FOURTH:
            assert fourth[n]['file'] == f'录音_统一1四改/{voice_key(n)}.mp3' and n in changed
            for old in (prior[n], last[n], previous[n]):
                assert old['file'] not in page and old['s'] not in dumps(r),n
            # 63、67 和 77 原本就有相同讲法。只允许这些未改句保留原文。
            old_text = prior[n]['s']
            keep = {7:{63,77},10:{67}}.get(n,set())
            assert {i for i,v in enumerate(final) if v and old_text in v['s']} == keep,n
            assert page.count(old_text) == len(keep),n
            assert r['m'] != prior[n]['m'] and r['times'] != prior[n]['times'],n
        else:
            assert r == prior[n],n
        if n in THIRD:
            assert r['file'] == f'录音_统一1三改/U1_{n}.mp3'
            assert last[n]['s'] not in page and last[n]['file'] not in page,n
            assert '屋顶上的' in r['s'] and '乘屋外的' in r['s']
        elif n not in FOURTH:
            assert r == last[n],n
        if n in REVISED or n in THIRD:
            if n not in THIRD:
                assert r['file'] == f'录音_统一1再改/U1_{n}.mp3'
            if n < len(previous):
                assert dumps(previous[n]['s']) not in page and previous[n]['file'] not in page,n
        elif n not in FOURTH:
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
    original_at = base.对字.at
    try:
        import 本地解码
        base.取台词.pcm = 本地解码.read
        base.对字.Y.pcm = lambda file: array.array('h', 本地解码.read(Path(file)))
        base.对字.at = lambda file, words: align_voice(original_at, file, words)
        page = render()
    finally:
        base.对字.at = original_at
        base.取台词.pcm, base.对字.Y.pcm = measure_pcm, align_pcm
    assert PAGE.read_text() == current, '生成期间页面已变更，保留现场'
    if current != page:
        PAGE.write_text(page)
    print(NAME, '已生成，统一讲法 52 句（含三改 25 句、四改 1 句、五改 3 句）录音已核对，全课共 72 句')

if __name__ == '__main__':
    build()
