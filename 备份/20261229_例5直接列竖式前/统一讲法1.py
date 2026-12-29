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
EIGHTH_BASE = BEFORE.parent.parent / '20261228_笔算除法1八改前' / PAGE.name
NINTH_BASE = BEFORE.parent.parent / '20261228_笔算除法1九改前' / PAGE.name
NINTH = dict(zip(range(141,148), (69,70,71,72,73,74,77)))
REPLACED = set(range(69,78))
REVIEW = {131:16,132:17,133:18}
FIRST_STEPS = {6,70,24,27,30,32,35,38,41,44,48,50}
EIGHTH = FIRST_STEPS | {25,77}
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

# 八改逐句测量的原声起止时间（秒），词内短停合并。
TIMING8 = {
    6: [(0.03,1.69),(2.12,3.56),(4.36,5.03),(5.42,6.72),(7.1,7.99),(8.57,9.93)],
    131: [(0.0,1.55),(2.03,3.51),(4.05,4.98),(5.65,6.57),(6.85,8.31),(8.95,9.23),(9.55,10.89),
          (11.51,12.7),(13.22,14.42),(14.75,16.23)],
    132: [(0.01,1.92),(2.35,4.28),(4.61,6.01),(6.51,7.02),(7.93,9.19),(9.87,10.99),(11.22,13.13),
          (13.84,14.89),(15.16,16.86),(17.54,18.73),(19.07,19.97)],
    133: [(0.02,0.63),(0.99,2.58),(3.13,4.88),(5.3,7.22),(7.75,8.24),(8.5,10.69)],
    70: [(0.01,1.43),(1.7,2.73),(3.4,4.63),(4.82,6.15),(6.97,7.86),(8.11,8.88),(10.17,11.61),
          (12.02,13.1),(13.46,14.39),(15.01,16.13)],
    24: [(0.01,1.14),(1.38,2.94),(3.56,4.28),(4.65,5.7),(6.15,7.44),(8.4,9.29),(9.55,10.86),
          (11.6,12.31),(12.55,13.52),(14.16,15.67),(16.03,17.16),(17.86,18.4),(18.67,20.15),(20.85,22.11),
          (22.47,23.42)],
    27: [(0.03,1.4),(1.73,3.28),(4.0,4.78),(5.13,6.3),(6.67,7.98),(8.76,9.68),(9.91,11.21),
          (11.73,12.51),(12.74,13.7),(14.59,17.01),(17.43,18.48),(19.27,19.8),(20.13,21.59),(22.38,24.42),
          (24.83,25.78)],
    30: [(0.02,1.19),(1.55,3.08),(3.7,4.37),(4.75,5.81),(6.16,7.4),(8.21,9.17),(9.3,10.88),
          (11.5,12.24),(12.51,13.83),(14.49,16.1),(16.45,17.72),(18.26,18.78),(19.06,20.53),(21.15,22.89),
          (23.33,24.18)],
    32: [(0.02,1.43),(1.63,3.23),(3.78,4.57),(4.99,6.19),(6.54,7.76),(8.64,9.57),(9.76,11.0),
          (11.54,12.39),(12.58,13.51),(14.2,15.67),(16.05,17.19),(18.01,18.59),(18.87,20.43),(21.33,22.66),
          (23.02,23.84)],
    35: [(0.02,1.07),(1.44,2.95),(3.38,4.17),(4.48,5.55),(5.99,7.2),(8.07,8.96),(9.13,10.37),
          (11.01,11.77),(11.95,12.9),(13.7,15.42),(15.81,17.0),(17.75,18.25),(18.53,20.18),(21.02,22.72),
          (23.17,24.23)],
    38: [(0.02,1.07),(1.31,2.74),(3.32,4.06),(4.31,5.27),(5.66,6.91),(7.87,8.72),(8.93,10.25),
          (10.82,11.52),(11.75,12.67),(13.65,15.55),(15.83,17.04),(17.74,18.25),(18.46,19.93),(20.85,22.86),
          (23.2,24.2)],
    41: [(0.01,1.28),(1.49,2.77),(3.35,4.02),(4.34,5.25),(5.61,6.94),(7.71,8.61),(8.75,9.9),
          (10.44,11.19),(11.32,12.12),(12.84,14.53),(14.76,15.88),(16.55,17.2),(17.36,18.74),(19.62,21.26),
          (21.62,22.55)],
    44: [(0.05,1.42),(1.7,3.27),(3.94,4.72),(5.21,6.15),(6.52,7.91),(8.73,9.68),(9.95,11.47),
          (12.23,13.14),(13.36,14.38),(15.32,17.26),(17.74,18.92),(19.72,20.37),(20.63,22.09),(23.03,24.5),
          (24.93,25.89)],
    48: [(0.01,1.76),(2.37,3.61),(3.82,5.14),(5.84,6.68),(7.04,8.11),(8.46,9.72),(10.69,11.62),
          (11.8,13.04),(13.54,14.29),(14.55,15.58),(16.36,17.91),(18.25,19.36),(20.1,20.6),(20.83,22.23),
          (23.24,24.82),(25.22,26.3)],
    50: [(0.01,1.18),(1.86,3.03),(3.31,4.84),(5.46,6.28),(6.57,7.52),(7.88,9.07),(9.96,10.95),
          (11.16,12.46),(13.08,13.92),(14.14,15.09),(15.92,17.61),(18.04,19.22),(19.99,20.55),(20.8,22.19),
          (23.08,25.03),(25.58,26.77)],
    25: [(0.01,1.08),(1.31,2.72),(3.35,4.06),(4.48,5.58),(6.14,7.32),(8.28,9.4),(9.61,11.06),
          (11.76,12.63),(12.86,14.02),(14.73,16.81),(17.15,17.88),(18.73,19.44),(19.57,21.14),(22.0,23.48),
          (23.93,24.89),(25.72,27.17),(27.53,28.89)],
    77: [(0.0,0.85),(1.22,2.12),(2.81,3.13),(3.75,5.08),(5.28,6.3),(6.95,7.36),(7.97,10.12),
          (10.4,11.4),(12.21,12.65),(13.19,13.85),(14.14,15.15),(15.48,16.59),(17.27,17.58),(18.11,19.21),
          (19.43,21.26),(21.62,22.44),(23.32,23.75),(24.31,24.68),(25.23,25.67),(26.13,26.63),(26.95,27.3)],
}

# 九改按七段原声的停顿划分。单念的四个字各占一段，留出念完后的静音。
TIMING9 = {
    141: [(0,1.59),(2.16,3.65),(3.94,4.60),(5.25,6.03),(6.53,7.08),(7.40,7.96),(8.32,8.79),(9.13,9.41)],
    142: [(0,.32),(1.35,2.49),(3.01,4.46),(5.11,6.61)],
    143: [(.02,.70),(1.70,3.44),(3.76,5.04),(5.44,6.82)],
    144: [(.02,.60),(1.46,3.12),(3.61,4.60),(5.26,6.24),(6.52,7.31)],
    145: [(.01,.33),(1.23,2.99),(3.44,5.05),(5.54,6.09)],
    146: [(.09,.37),(1.13,2.59),(2.90,3.51),(4.08,5.38),(6.32,6.73),(7.54,9.15),(9.53,10.27),
          (10.67,11.50),(12.38,12.75),(13.40,15.08),(15.43,16.24),(16.96,18.21),(18.43,19.47)],
    147: [(0,.89),(1.13,1.91),(2.59,2.93),(3.42,4.69),(4.95,5.73),(6.40,6.92),(7.34,8.52),
          (8.76,9.53),(10.28,10.72),(11.23,12.28),(13.06,13.33),(13.87,15.11),(15.50,16.72),
          (17.42,17.84),(18.60,19.02),(19.55,20.05),(20.53,20.92),(21.50,21.78)]
}

def align_voice(original, file, words):
    sync = original(file, words)
    path = Path(file)
    timing = {'录音_统一1六改':TIMING, '录音_统一1七改':TIMING7, '录音_统一1八改':TIMING8,
              '录音_统一1九改':TIMING9}.get(path.parent.name, {})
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
    eighth = base.lines('统一1八改')
    assert len(EIGHTH) == 14 and set(TIMING8) == EIGHTH | REVIEW.keys()
    assert set(eighth) == {voice_key(i) for i in TIMING8}
    assert {f.stem for f in (ROOT/'录音_统一1八改').glob('U1_*.mp3')} == set(eighth)
    assert script.keys() & eighth.keys() == {voice_key(i) for i in EIGHTH}
    assert all(rows[i] is None for i in REVIEW.values())
    script.update(eighth)
    ninth = base.lines('统一1九改')
    assert NINTH.keys() == TIMING9.keys() and set(ninth) == {voice_key(i) for i in NINTH}
    assert {f.stem for f in (ROOT/'录音_统一1九改').glob('U1_*.mp3')} == set(ninth)
    # 69 原来直接沿用 T09。其余八句由历次清单提供。
    assert rows[69]["id"] == "T09"
    for i in REPLACED - {69}:
        del script[voice_key(i)]
        if i not in NINTH.values():
            rows[i] = None
    script.update(ninth)
    changed = set()
    # 同一编号只用最新一版录音。重用空位时只借用原课的页码等元数据。
    versions = [('统一1九改', ninth), ('统一1八改', eighth), ('统一1七改', seventh), ('统一1六改', sixth),
                ('统一1五改', fifth), ('统一1四改', fourth), ('统一1三改', third),
                ('统一1再改', revised), ('统一1', script)]
    slots = {**TRIAL, **REVIEW, **NINTH}
    templates = {78:5, **dict.fromkeys(TRIAL_SLOTS,12), **dict.fromkeys(REVIEW.values(),11)}
    for key, words in script.items():
        recording = int(key.split('_')[1])
        n = slots.get(recording, recording)
        assert n not in changed
        changed.add(n)
        group = next(name for name, lines in versions if key in lines)
        base.replace(rows, n, key, words, group, source=templates.get(n,n),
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

def review_navigation(s):
    s = once(s, '10,11,12,13,14,15,52,19', '10,11,16,17,18,52,12,13,14,15,19')
    s = once(s, "[5,'写竖式'],[19,'验算']", "[5,'写竖式'],[16,'看竖式'],[19,'验算']")
    s = once(s, "const INFO=[", "const INFO=[\n [16,18,['36÷2＝18','看一看竖式'],{}],")
    # 空位原有的停顿属于旧版反例。三句回看沿用普通句间隔。
    return once(s, '"17":1.7,"18":1.6,', '')

def steps_navigation(s):
    # 保留原章首和小结的编号，旧书签 75、76 回到个位计算。题目由竖式画面直接呈现。
    s = once(s, '56,69,70,71,72,73,74,75,76,77,22', '56,69,70,71,72,73,74,77,22')
    s = once(s, 'function save(){', 'if(memo.last===75||memo.last===76)memo.last=74;\nfunction save(){')
    s = once(s, ',"74":0.4};', '};')
    s = once(s, 'const top=n===77||', 'const top=(n>=69&&n<=77)||')
    # 八改页还存有 T09 对字时间，九改必须使用 141 本身的时间点。
    aligned = json.JSONDecoder().raw_decode(s.split('const aligned=')[1])[0]
    if '69' in aligned:
        old = dumps(aligned)
        del aligned['69']
        s = once(s, 'const aligned='+old, 'const aligned='+dumps(aligned))
    return region(s, ",\n [69,76,['52根小棒'", '];\nconst aligned=', '')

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
    keep = {i:v for i,v in aligned.items() if int(i) not in changed | REPLACED}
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
    page = steps_navigation(review_navigation(navigation(pauses(page))))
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
    eighth_base = EIGHTH_BASE.read_text()
    seventh_rows = readrows(eighth_base)[0]
    assert len(seventh_rows) == len(final) and sum(map(bool,seventh_rows)) == 67
    ninth_base = NINTH_BASE.read_text()
    eighth_rows = readrows(ninth_base)[0]
    assert len(eighth_rows) == len(final) and sum(map(bool,eighth_rows)) == 70
    assert len(changed) == 50 and sum(map(bool,final)) == 68
    assert '56,69,70,71,72,73,74,77,22' in page and "[77,'小结']" in page
    assert '52根小棒' not in page and not re.search(r'U1_(69|7[0-7])\.mp3',page)
    ninth = base.lines('统一1九改')
    new_keys = {i:voice_key(k) for k,i in NINTH.items()}
    for i,old in enumerate(eighth_rows):
        r = final[i]
        if i not in REPLACED:
            assert r == old,i
            continue
        assert old['file'] not in page and old['s'] not in page,i
        if i not in new_keys:
            assert r is None and i not in changed
            continue
        key = new_keys[i]
        assert i in changed and r['id'] == key and r['s'] == ninth[key],i
        assert r['file'] == f'录音_统一1九改/{key}.mp3' and page.count(r['file']) == 1
        assert len(r['times']) == len(r['s']) and abs(len(r['m'])/25-r['d']) < .041
        assert all(r[k] != old.get(k) for k in ('d','times','lip','m','voiceKey')),i
    assert '10,11,16,17,18,52,12,13,14,15,19' in page and "[16,'看竖式']" in page
    eighth = base.lines('统一1八改')
    slots = {v:k for k,v in REVIEW.items()}
    for i,old in enumerate(seventh_rows):
        r = eighth_rows[i]
        if i not in EIGHTH and i not in slots:
            assert r == old,i
            continue
        key = voice_key(slots.get(i,i))
        assert i in changed and r['id'] == key and r['s'] == eighth[key],i
        assert r['file'] == f'录音_统一1八改/{key}.mp3' and ninth_base.count(r['file']) == 1
        assert len(r['times']) == len(r['s']) and abs(len(r['m'])/25-r['d']) < .041
        if i in slots:
            assert old is None and r['page'] == final[11]['page']
        else:
            assert old['file'] not in page and old['s'] not in page,i
            assert all(r[k] != old[k] for k in ('d','times','lip','m','voiceKey')),i
        if i in FIRST_STEPS:
            assert re.search(r'十位上?的(.)，是要分的\1捆。',r['s']),i
    assert final[25]['s'].startswith('落下来的八，是要分的八根。分两份')
    assert '要分的，减去分掉的，就是还剩下的' in eighth_rows[77]['s']
    assert "[77,'小结']" in page and '从头看一遍' not in page
    assert '20,60,21,56,69,70,71,72,73,74,75,76,77,22' in ninth_base
    seventh = base.lines('统一1七改')
    for i,old in enumerate(sixth_rows):
        r = seventh_rows[i]
        if i not in SEVENTH | REPEAT:
            assert r == old,i
            continue
        assert old['file'] not in page and old['s'] not in page,i
        if i in REPEAT:
            assert r is None and i not in changed
            continue
        key = voice_key(i)
        assert (i in changed or i in REPLACED) and r['id'] == key and r['s'] == seventh[key]
        assert r['file'] == f'录音_统一1七改/{key}.mp3' and eighth_base.count(r['file']) == 1
        assert all(r[k] != old[k] for k in ('d','times','lip','m','voiceKey')),i
    for i,r in enumerate(final):
        if r:
            if i in changed:
                assert page.count(r['file']) == 1,i
            words = r['s'].replace('一共分掉多少，写在下面','') if i == 77 else r['s']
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
        assert r['file'] == f'录音_统一1六改/{key}.mp3' and eighth_base.count(r['file']) == 1
        assert len(r['times']) == len(r['s']) and abs(len(r['m'])/25-r['d']) < .041
        if old:
            assert old['file'] not in page and old['s'] not in page,i
            assert all(r[k] != old[k] for k in ('d','times','lip','m','voiceKey')),i
    # 用六改前的行核对历次改动，仍逐项排查旧录音和旧文。
    # 五改只替换三行数据与本课分镜。题卡、播放顺序、判分和播放器均须逐字相同。
    def unchanged(s):
        s = once(s, readrows(s)[1], '[]')
        return region(s, '// 本页独用。', 'function frame(n,t,state){', '')
    assert unchanged(page) == unchanged(steps_navigation(ninth_base))
    assert unchanged(ninth_base) == unchanged(review_navigation(eighth_base))
    assert unchanged(eighth_base) == unchanged(navigation(seventh_base))
    assert page[page.index('function save()'):] == seventh_base[seventh_base.index('function save()'):]
    assert 'if(memo.last>=61&&memo.last<=68)memo.last=69;' in page
    assert unchanged(layout) == unchanged(sixth_base) == unchanged(fifth_base) == unchanged(baseline)
    assert len(last) == len(final) and '再来一遍' not in page
    assert layout[layout.index('function tasks(n)'):] == last_page[last_page.index('function tasks(n)'):]
    assert layout[layout.index('const list17='):layout.index('const aligned=')] == last_page[last_page.index('const list17='):last_page.index('const aligned=')]
    assert len(previous) == len(before) == 78 and len(final) == 79
    assert sum(map(bool, final)) == 68 and '[1,2,3,4,5,78,6,7,' in page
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
        elif n == 16:
            assert before[n] is None and final[n]['id'] == 'U1_131'
        elif n in changed or n in REMOVED or n in REPEAT or n in REPLACED:
            assert dumps(before[n]['s']) not in page and before[n]['file'] not in page,n
        else:
            assert r == before[n],n
        r = final[n]
        if r:
            assert (ROOT/r['file']).is_file() and r['m'] and (n not in changed or abs(len(r['m'])/25-r['d']) < .041),n
    assert '每份的数' not in dumps(final) and '笔算除法，从十位算起' not in page
    return page

def why_divide(page):
    import audioop
    import 本地解码
    from 统一讲法2 import align, pauses as voice_spans, mouth

    # 在验算、补讲的版本核对之后，只换掉第 4 句。按本课的解码方式读原声。
    rows, source = readrows(page)
    old = readrows((BEFORE.parent.parent/'20261229_为什么除改前'/PAGE.name).read_text())[0]
    assert rows == old and old[4]['id'] == 'C04'
    key = 'U1_170'
    words = base.lines('为什么除')[key]
    file = f'录音_为什么除/{key}.mp3'
    path = ROOT/file
    raw = 本地解码.read(path)
    d = round(len(raw)/48000, 3)
    def envelope(size):
        return [audioop.rms(raw[i:i+size], 2) for i in range(0,len(raw),size)]
    amp = envelope(480)
    times = align(words, voice_spans(words,amp))
    lip = ''.join(str(sum(x>v for v in (60,160,460,1100))) for x in envelope(3840))
    m = mouth(words,times,amp,d)
    assert len(times) == len(words) and times == sorted(times) and times[-1] <= d
    assert abs(len(m)/25-d) < .041 and set(m) == set('0123')
    rows[4] = dict(page=old[4]['page'], id=key, s=words, board='36÷2　总数 ÷ 份数 = 每份',
                   who='草莓', j=False, file=file, d=d, times=times, lip=lip, m=m,
                   voiceKey=hashlib.md5(path.read_bytes()+words.encode()).hexdigest()[:10])
    page = once(page, source, dumps(rows))
    page = once(page, "[4,'分小棒']", "[4,'为什么用除法']")
    # 前半段自带题目条。从“十根”起走原有的题目条、小棒和算式分镜。
    page = once(page, ',h=divisionFilm.has(n)?', """;
 if(n===4&&!c.yes('十根'))return svg(communityDivision(c),n);
 let h=divisionFilm.has(n)?""")
    assert page.count(file) == 1 and old[4]['file'] not in page and old[4]['s'] not in page
    final = readrows(page)[0]
    assert [i for i,r in enumerate(final) if r != old[i]] == [4]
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
        from 统一讲法2 import unified, supplement, explain
        page = unified(page,'1',{148:19,149:20})
        page = supplement(page,'1',{145:73,148:19})
        page = once(page,"a=(n<=57?line(95,", "a=checkTitle()+(n<=57?line(95,")
        # 149 已包含原 60 的整段竖式。保留原数据，旧书签回到 20。
        page = once(page,'19,20,60,21,56','19,20,21,56')
        page = once(page,'enterVideo(seq.includes(n)?n:1)','enterVideo(n===60?20:seq.includes(n)?n:1)')
        page = explain(why_divide(page),'1',{4:('U1_170',171)})
        from 统一讲法3 import colloquial, flashcards
        page = colloquial(page,'1',{9:('U1_09',172),11:('U1_11',173),29:('C29',174),74:('U1_146',175),20:('U1_149',177)})
        page = flashcards(page,'divisionFilm')
        # 旧版的独立对字表不能覆盖这四句新录音的时间。
        aligned = json.JSONDecoder().raw_decode(page.split('const aligned=')[1])[0]
        page = once(page,'const aligned='+dumps(aligned),'const aligned='+dumps(
            {k:v for k,v in aligned.items() if int(k) not in {9,11,20,29,74}|set(range(69,78))}))
        from 去口诀 import plain
        page = plain(page,'1','divisionFilm')
    finally:
        base.对字.at = original_at
        base.取台词.pcm, base.对字.Y.pcm = measure_pcm, align_pcm
    assert PAGE.read_text() == current, '生成期间页面已变更，保留现场'
    if current != page:
        PAGE.write_text(page)
    print(NAME, '已生成，主课 32 句', hashlib.sha256(page.encode()).hexdigest())

if __name__ == '__main__':
    build()
