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
SIXTH_BASE = BEFORE.parent.parent / '20261228_笔算除法1六改前' / PAGE.name
SEVENTH_BASE = BEFORE.parent.parent / '20261228_笔算除法1七改前' / PAGE.name
SEVENTH = {22,70,71,73,74,75,77}
REPEAT = set(range(61,69))
SIXTH = {24,25,27,28,30,31,32,33,35,36,38,39,41,42,44,45,48,49,50,51}
# 使用第 12 句后原有的三个空位。旧题卡、书签和章节仍按原下标寻址。
TRIAL = {121:12, 122:13, 123:14, 124:15}
TRIAL_SLOTS = set(TRIAL.values())
def voice_key(n):
    return f'U1_{n:02d}'

# 这几段有连读，原对字器把句中停顿当成了分句，或退回全段匀速。
# 按本次录音量出的分句起止（秒），每一对对应一个标点前的小句。
TIMING = {
    24: [(.03,1.62),(2.14,3.50),(3.98,5.23),(6.26,7.19),(7.50,9.31),(10.25,11.09),
         (11.37,12.35),(13.42,15.44),(15.97,17.07),(18.08,18.63),(18.87,20.55),(21.51,23.49),(24.07,24.99)],
    25: [(0,1.25),(1.66,2.31),(2.89,3.92),(4.43,5.73),(6.67,7.67),(7.97,9.26),(10.04,10.8),
         (11.08,12.29),(13.08,15.09),(15.62,16.36),(17.21,17.87),(18.21,19.47),
         (20.31,22.23),(22.79,23.55),(24.55,26.26),(26.62,27.93)],
    28: [(.04,1.37),(1.64,2.59),(3.08,4.13),(4.41,6.67),(7.28,7.99),(8.31,10.13),
         (10.89,12.29),(12.54,13.51),(13.99,15.32),(16.09,17.17),(17.36,18.48),(19.22,20.03),
         (20.23,21.07),(21.87,24.04),(24.30,25.05),(25.80,26.53),(26.78,28.31),
         (29.21,31.59),(32.09,32.95),(33.69,35.24),(35.53,36.66)],
    49: [(.04,1.25),(1.32,2.46),(2.79,3.77),(4.16,6.07),(6.71,7.41),(7.64,9.27),
         (10,11.42),(11.64,12.69),(13.08,14.21),(15.17,16.03),(16.24,17.39),(17.86,18.59),
         (18.87,19.92),(20.66,22.56),(22.81,23.50),(24.09,24.76),(24.98,26.39),
         (27.07,29.85),(30.62,31.82),(32.16,33.20),(33.62,34.15),(34.34,35.19)]
}

# 七改按 24 kHz 原声波形分句，保留连读和句间停顿。
TIMING7 = {
    70: [(0,1.84),(2.06,3.04),(3.68,4.93),(5.15,6.25),(6.97,8.12),(8.30,9.17),
         (10.18,11.80),(12.22,13.40),(13.60,14.46),(15.05,16.58)],
    71: [(0,1.23),(1.37,3.41),(4.08,4.92),(5.20,6.24),(7.01,8.86),(9.33,10.68),(11.40,12.10),(12.27,14.15)],
    73: [(.01,1.26),(1.46,2.55),(3.06,4.03),(4.44,6.37),(7.03,7.76),(8.13,9.97)],
    74: [(.02,2.12),(2.61,3.54),(3.94,4.93),(5.63,6.85)],
    75: [(0,1.13),(1.29,2.75),(3.49,4.30),(4.51,5.58),(6.32,8.36),(8.71,9.47),(10.18,10.97),(11.15,12.96)],
    77: [(.12,.91),(1.12,2.16),(2.89,3.27),(3.88,5.07),(5.21,6.22),(6.91,7.36),
         (8.04,10.36),(10.37,11.70),(12.56,13.05),(13.55,14.78),(14.92,16.02),
         (16.72,17.01),(17.52,18.61),(18.62,20.60),(20.74,21.54),(22.31,22.75),
         (23.39,23.72),(24.22,24.66),(25.15,25.57),(25.98,26.24)],
    22: [(.01,.77),(.91,1.63),(2.73,3.36),(3.66,6.62)]
}

def align_voice(original, file, words):
    sync = original(file, words)
    path = Path(file)
    timing = {'录音_统一1六改':TIMING, '录音_统一1七改':TIMING7}.get(path.parent.name, {})
    if (n := int(path.stem.split('_')[1])) in timing:
        parts = re.findall(r'[^，。！？、：]+[，。！？、：]', words)
        assert ''.join(parts) == words and len(parts) == len(timing[n]), n
        sync['f'] = [(a+(b-a)*i/(len(part)-1))*1000/sync['d']
                     for part,(a,b) in zip(parts,timing[n]) for i in range(len(part))]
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
    sixth = base.lines('统一1六改')
    assert len(sixth) == 24 and set(sixth) == {voice_key(n) for n in SIXTH | TRIAL.keys()}
    assert {f.stem for f in (ROOT/'录音_统一1六改').glob('U1_*.mp3')} == set(sixth)
    assert SIXTH < THIRD and not (TRIAL.keys() & THIRD)
    del script['U1_12']
    assert all(not rows[i] or i in REMOVED for i in TRIAL_SLOTS-{12})
    script.update(sixth)
    assert len(script) == 55
    seventh = base.lines('统一1七改')
    assert set(seventh) == {voice_key(n) for n in SEVENTH} < script.keys()
    assert set(TIMING7) == SEVENTH
    assert {f.stem for f in (ROOT/'录音_统一1七改').glob('U1_*.mp3')} == set(seventh)
    script.update(seventh)
    assert rows[61]['id'] == 'T01'
    for n in REPEAT - {61}:
        del script[voice_key(n)]
    assert len(script) == 48
    rows.append(None)  # 78 接在 5 后面播放，不移动其余句号。
    for i in REPEAT.union(REMOVED):
        rows[i] = None
    changed = set()
    for key, words in script.items():
        recording = int(key.split('_')[1])
        n = TRIAL.get(recording, recording)
        assert n not in changed
        changed.add(n)
        group = ('统一1七改' if n in SEVENTH else '统一1六改' if key in sixth else '统一1五改' if n in FIFTH else '统一1四改' if n in FOURTH else '统一1三改' if n in THIRD
                 else '统一1再改' if n in REVISED else '统一1')
        base.replace(rows, n, key, words, group, source=5 if n == 78 else 12 if n in TRIAL_SLOTS else n,
                     board=words.split('。')[0])
        row = rows[n]
        row['voiceKey'] = hashlib.md5((ROOT/row['file']).read_bytes()+words.encode()).hexdigest()[:10]
        assert len(row['times']) == len(words) and row['times'] == sorted(row['times'])
        assert row['times'][-1] <= row['d']+.001
    return changed

def navigation(s):
    # 保留结论和第二道小题的相邻关系，验算示范 19、20、60 后接结论 21、小题 56，再进入 69（负责人改回原顺序）。
    s = once(s, 'const list17=Array.from({length:17},(_,i)=>61+i);\n', '')
    s = once(s, '52,19,20,60,21,56,...list17,22', '52,19,20,60,21,56,69,70,71,72,73,74,75,76,77,22')
    s = once(s, "[61,'从头看一遍'],", '')
    s = once(s, "[22,'小结']", "[77,'小结']")
    s = once(s, " [61,68,['36÷2＝18','从头看一遍'],{}],\n", '')
    s = once(s, 'function save(){', 'if(memo.last>=61&&memo.last<=68)memo.last=69;\nfunction save(){')
    aligned = json.JSONDecoder().raw_decode(s.split('const aligned=')[1])[0]
    return once(s, 'const aligned='+dumps(aligned), 'const aligned='+dumps(
        {i:v for i,v in aligned.items() if int(i) not in REPEAT}))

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
    s = region(s, "sequences:{'-1':", ',56:[[', """sequences:{'-1':[1,2,3,4,5,78,6,7,8,9,10,11,12,13,14,15,52,19,20,60,21,56,...list17,22]},
 ordered:[52],q:{52:[['① 第一条横线下的1','② 屋顶上的1','③ 最下面的0'],'① 第一条横线下的1',54,53,55]""")
    s = once(s, "row.className='quizrow';", "row.className=n===52?'quizrow numbered':'quizrow';")
    s = region(s, "[52,55,['36", '\n [56,59,', "[52,55,['还剩1捆没分，竖式里哪个数写的是它？'],{}],")
    s = once(s, "[2,21,['36名", """[12,15,['36÷2，如果从个位算起，方便吗？'],{}],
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
    page = navigation(pauses(page))
    final = readrows(page)[0]
    before = readrows(original)[0]
    previous = readrows(PREVIOUS.read_text())[0]
    last_page = LAST.read_text()
    last = readrows(last_page)[0]
    baseline = FOURTH_BASE.read_text()
    prior = readrows(baseline)[0]
    fifth_base = FIFTH_BASE.read_text()
    fourth = readrows(fifth_base)[0]
    sixth_base = SIXTH_BASE.read_text()
    fifth = readrows(sixth_base)[0]
    assert len(prior) == len(fourth) == len(fifth) == len(final)
    assert sum(map(bool,fifth)) == 72 and all(fifth[i] is None for i in (13,14,15))
    seventh_base = SEVENTH_BASE.read_text()
    sixth_rows = readrows(seventh_base)[0]
    assert len(sixth_rows) == len(final) and sum(map(bool,sixth_rows)) == 75
    assert len(changed) == 48 and sum(map(bool,final)) == 67
    assert "[77,'小结']" in page and '从头看一遍' not in page
    assert '20,60,21,56,69,70,71,72,73,74,75,76,77,22' in page
    seventh = base.lines('统一1七改')
    for i,old in enumerate(sixth_rows):
        r = final[i]
        if i not in SEVENTH | REPEAT:
            assert r == old,i
            continue
        assert old['file'] not in page and old['s'] not in page,i
        if i in REPEAT:
            assert r is None and i not in changed
            continue
        key = voice_key(i)
        assert i in changed and r['id'] == key and r['s'] == seventh[key]
        assert r['file'] == f'录音_统一1七改/{key}.mp3' and page.count(r['file']) == 1
        assert all(r[k] != old[k] for k in ('d','times','lip','m','voiceKey')),i
    for i,r in enumerate(final):
        if r:
            words = r['s'].replace('屋顶上的数乘屋外的数','') if i == 77 else r['s']
            assert '乘屋外的' not in words and not re.search('分掉[^，。]+，写在下面',words),i
    def previous_layout(s):
        s = once(s, '11,12,13,14,15,52,19', '11,12,52,19')
        return once(s, "[12,15,['36÷2，如果", "[12,12,['如果")
    layout = previous_layout(seventh_base)
    sixth = base.lines('统一1六改')
    for i,old in enumerate(fifth):
        if i not in SIXTH | TRIAL_SLOTS:
            assert sixth_rows[i] == old,i
            continue
        r = sixth_rows[i]
        key = voice_key(next((k for k,v in TRIAL.items() if v == i), i))
        assert i in changed and r['id'] == key and r['s'] == sixth[key]
        assert r['file'] == f'录音_统一1六改/{key}.mp3' and page.count(r['file']) == 1
        assert len(r['times']) == len(r['s']) and abs(len(r['m'])/25-r['d']) < .041
        if old:
            assert old['file'] not in page and old['s'] not in page,i
            assert all(r[k] != old[k] for k in ('d','times','lip','m','voiceKey')),i
    # 用六改前的行核对历次改动，仍逐项排查旧录音和旧文。
    # 五改只替换三行数据与本课分镜。题卡、播放顺序、判分和播放器均须逐字相同。
    def unchanged(s):
        s = once(s, readrows(s)[1], '[]')
        return region(s, '// 本页独用。', 'function frame(n,t,state){', '')
    assert unchanged(page) == unchanged(navigation(seventh_base))
    assert page[page.index('function save()'):] == seventh_base[seventh_base.index('function save()'):]
    assert 'if(memo.last>=61&&memo.last<=68)memo.last=69;' in page
    assert unchanged(layout) == unchanged(sixth_base) == unchanged(fifth_base) == unchanged(baseline)
    assert len(last) == len(final) and '再来一遍' not in page
    assert layout[layout.index('function tasks(n)'):] == last_page[last_page.index('function tasks(n)'):]
    assert layout[layout.index('const list17='):layout.index('const aligned=')] == last_page[last_page.index('const list17='):last_page.index('const aligned=')]
    assert len(previous) == len(before) == 78 and len(final) == 79
    assert sum(map(bool, final)) == 67 and '[1,2,3,4,5,78,6,7,' in page
    for n,r in enumerate(fifth):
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
            # 七改已移除 63、67 并换掉 77，不再保留旧句式。
            assert prior[n]['s'] not in page,n
            assert r['m'] != prior[n]['m'] and r['times'] != prior[n]['times'],n
        else:
            assert r == prior[n],n
        if n in THIRD:
            assert r['file'] == f'录音_统一1三改/U1_{n}.mp3'
            assert last[n]['s'] not in page and last[n]['file'] not in page,n
            assert '屋顶上的' in r['s'] and '乘屋外的' in r['s']
            if n in SIXTH:
                assert all(w in final[n]['s'] for w in ('屋顶上的','屋外的','写在','就是分掉的'))
                assert '乘屋外的' not in final[n]['s']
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
        elif n in TRIAL_SLOTS and before[n] is None:
            assert n == 15 and final[n]['id'] == 'U1_124'
        elif n in changed or n in REMOVED or n in REPEAT:
            assert dumps(before[n]['s']) not in page and before[n]['file'] not in page,n
        else:
            assert r == before[n],n
        r = final[n]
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
    print(NAME, '已生成，统一讲法 48 句（含七改 7 句）录音已核对，全课共 67 句')

if __name__ == '__main__':
    build()
