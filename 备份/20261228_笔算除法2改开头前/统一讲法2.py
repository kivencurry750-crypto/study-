"""python3 -B 做页面/统一讲法2.py。仅从本课备份、清单、录音和分镜生成预览，不写缓存。"""
import audioop
import ctypes as c
import hashlib
import json
import re
from pathlib import Path
import 本地解码
from 取台词 import cf, root

PAGE = root / '数学_笔算除法2.html'
BASE = root.parents[2] / '备份/20261228_笔算除法2统一前' / PAGE.name
FILM = Path(__file__).parent / '统一/笔算除法2_新画面.js'
SCRIPT = root / '录音清单_统一2新.txt'
FIRST = (4,17,40,45,49,54,59,62,65,69,74,77,81,86)


def align(words, amp):
    # 每 10 ms 一格。把停顿和标点配对，连读的边界允许落在词内，
    # 避免少一次停顿就把后半句全部错开。句号比逗号更偏好长停顿。
    parts = re.findall(r'[^，。？！；：]+[，。？！；：]', words)
    assert ''.join(parts) == words
    on = [i for i,x in enumerate(amp) if x > max(100,max(amp)*.024)]
    gaps = [(i+1,j) for i,j in zip(on,on[1:]) if j-i >= 8]
    span = on[-1]+1-on[0]-sum(b-a for a,b in gaps)
    pace = span / (len(words)-len(parts))
    # 对于没有间隙的短语，加入代价较高的候选切点。
    cuts = sorted(gaps + [(i,i) for i in on[6::6]])
    states = [(0,on[0],[])]
    for k,part in enumerate(parts):
        last = k+1 == len(parts)
        options = [(on[-1]+1,)*2] if last else cuts
        new = []
        count = len(part)-1
        for a,b in options:
            cost = 1e10
            for prev,start,trail in states:
                if not count*8 <= a-start <= 50*count+30:
                    continue
                inner = sum(y-x for x,y in gaps if start<=x and y<=a)
                value = prev + ((a-start-inner-count*pace)/(6+count*1.5))**2 + inner*.07
                if value < cost:
                    cost,best = value,trail+[(start,a)]
            if cost < 1e10:
                if not last:
                    goal = 48 if part[-1] in '。？！：' else 23
                    cost += min(6,((b-a-goal)/20)**2) if b>a else 4.5
                new.append((cost,b,best))
        states = sorted(new)[:40]
    times = []
    for part,(a,b) in zip(parts,states[0][2]):
        times.extend(round((a+(b-a)*j/(len(part)-1))*.01,3) for j in range(len(part)))
    return times


def syllables(words):
    # 与草莓口型脚本相同的系统拼音转换，直接在内存里调用。
    ptr = c.c_void_p
    cf.CFStringCreateMutable.restype = ptr
    string = ptr(cf.CFStringCreateMutable(None,0))
    def append(s,txt):
        cf.CFStringAppendCString(s,txt.encode(),0x08000100)
    transform = ptr(cf.CFStringCreateMutable(None,0))
    try:
        append(string,' '.join(ch if ch.isalpha() else '|' for ch in words))
        append(transform,'Any-Latin; Latin-ASCII')
        assert cf.CFStringTransform(string,None,transform,False)
        out = c.create_string_buffer(len(words)*16)
        assert cf.CFStringGetCString(string,out,len(out),0x08000100)
        result = out.value.decode().lower().split()
        assert len(result)==len(words)
        return result
    finally:
        cf.CFRelease(string)
        cf.CFRelease(transform)


def mouth(words,times,amp,d):
    top = sorted(amp)[int(len(amp)*.95)]
    cues = [(a,s) for a,s in zip(times,syllables(words)) if s!='|']
    frames = []
    i = -1
    for k in range(int(d*25)+1):
        t = k*.04
        while i+1<len(cues) and cues[i+1][0]<=t+.02:
            i += 1
        v = max(amp[4*k:4*k+4] or [0])/top
        a,s = cues[i]
        vowel = re.sub(r'^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])','',s)
        if i<0 or v<.1 or (s[0] in 'bpm' and t-a<.07):
            shape = 0
        elif 'a' in vowel:
            shape = 1 if v<.32 or t-a<.05 else 2
        elif vowel.startswith(('o','u','v')) or s.startswith(('wu','yu','ju','qu','xu','wo')):
            shape = 3
        else:
            shape = 1
        frames.append(str(shape))
    return ''.join(frames)


def measure(key,words):
    file = f'录音_统一2新/{key}.mp3'
    path = root/file
    raw = 本地解码.read(path)
    d = round(len(raw)/48000,3)
    def envelope(size):
        return [audioop.rms(raw[i:i+size],2) for i in range(0,len(raw),size)]
    amp = envelope(480)
    times = align(words,amp)
    lip = ''.join(str(sum(x>v for v in (60,160,460,1100))) for x in envelope(3840))
    m = mouth(words,times,amp,d)
    assert len(times)==len(words) and times==sorted(times) and times[-1]<=d
    assert abs(len(m)/25-d)<.041 and set(m)<=set('0123') and len(set(m))>=2
    return dict(id=key,s=words,board=words.split('。')[0],who='草莓',j=False,file=file,
                d=d,times=times,lip=lip,m=m,
                voiceKey=hashlib.md5(path.read_bytes()+words.encode()).hexdigest()[:10])


def readrows(s):
    i=s.index('[',s.index('const D='))
    rows,size=json.JSONDecoder().raw_decode(s[i:])
    return rows,s[i:i+size]


def once(s,a,b):
    assert s.count(a)==1,a[:50]
    return s.replace(a,b)


def build():
    original=BASE.read_text()
    current=PAGE.read_text()
    before,source=readrows(original)
    rows=before.copy()
    assert len(rows)==97 and rows[7] is None
    script=re.findall(r'^(U2_\d+)：(.+)$',SCRIPT.read_text(),re.M)
    assert len(script)==len(dict(script))==57
    assert set(dict(script))=={f.stem for f in (root/'录音_统一2新').glob('U2_*.mp3')}
    changed=set()
    for key,words in script:
        n=7 if key=='U2_131' else int(key[3:])
        assert n not in changed and (n==7 or before[n])
        changed.add(n)
        rows[n]=dict(page=before[6 if n==7 else n]['page'],**measure(key,words))
    assert rows[7]['id']=='U2_131' and all('是要分的' in rows[i]['s'] for i in FIRST)
    page=once(original,source,json.dumps(rows,ensure_ascii=False))
    page=once(page,"[4,'写竖式'],","[4,'写竖式'],[7,'看竖式'],")
    page=once(page,'i>=7&&i<=12||i>=20&&i<=28?[]:i===13?[13,12]:',
                   'i>=8&&i<=11||i>=20&&i<=28?[]:')
    start=page.index('const divisionTracks=')
    end=page.index('function frame(n,t,state)',start)
    page=page[:start]+FILM.read_text()+'\n'+page[end:]
    final=readrows(page)[0]
    assert len(final)==len(before) and sum(map(bool,final))==83
    for i,r in enumerate(final):
        if i not in changed:
            assert r==before[i],i
        else:
            assert r['s']==dict(script)[r['id']] and page.count(r['file'])==1
            if before[i]:
                assert before[i]['file'] not in page,i
                assert r['m']!=before[i]['m'] and r['times']!=before[i]['times'],i
        if r:
            assert (root/r['file']).is_file(),i
    # 题卡、反馈、答题记录、进度与播放函数均取自备份。
    for marker in ('function tasks(n)', 'q:{89:'):
        stop='const divisionTracks=' if marker.startswith('q:') else None
        a,b=[s[s.index(marker):] for s in (original,page)]
        assert (b.startswith(a.split(stop)[0]) if stop else a==b)
    assert 'aria-label="草莓老师"' in page
    assert PAGE.read_text()==current,'预览页已被其他人改动，未写入'
    if current!=page:
        PAGE.write_text(page)
    print('换56句，新增7，全课83句',round(sum(rows[n]['d'] for n in changed),3),
          '秒',hashlib.sha256(page.encode()).hexdigest())


if __name__=='__main__':
    build()
