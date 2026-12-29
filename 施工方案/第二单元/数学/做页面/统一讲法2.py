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
BASE = root.parents[2] / '备份/20261228_笔算除法2改开头前' / PAGE.name
FILM = Path(__file__).parent / '统一/笔算除法2_新画面.js'
# 复用原有空位，保留其他句号、练习入口和作答记录。
SLOTS = dict(zip(range(141,149), (1,3,8,9,17,18,19,20)))
# 按本次 8 段原声的停顿分组。顿号隔开的“分、乘、减、落”各有独立起点。
SPANS = {
    141: [(.02,2.33),(2.95,4.91),(5.45,7.18)],
    142: [(0,2.54),(3.34,5.02),(5.70,6.42),(7.21,9.04),(9.65,11.26),
          (12.06,14.01),(14.33,15.46),(16.20,17.62),(17.88,18.86)],
    143: [(0,3.11),(3.52,4.36),(4.79,6.59),(6.93,7.73),(8.41,9.73),
          (10.07,11.04),(11.50,13.49),(13.75,14.77),(15.44,16.68),(17.06,18.84)],
    144: [(.01,1.05),(1.62,3.59),(3.83,4.52),(5.45,6.38),(6.92,7.48),
          (7.80,9.15),(10.29,11.60),(11.86,13.03)],
    145: [(0,1.87),(2.38,3.62),(3.87,4.55),(5.07,5.83),(6.40,6.74),(7.03,7.53),
          (7.79,8.08),(8.50,8.77),(9.41,10.68),(11.36,12.82),(13.23,14.76),
          (15.19,16.30),(16.62,17.16)],
    146: [(.06,.49),(1.39,3.12),(3.64,5.14),(5.81,7.48),(8.70,9.21),(10.10,12.11),
          (12.45,13.25),(13.74,14.68),(15.76,16.27),(17.01,19.19),(19.65,20.64),
          (21.45,22.52),(22.87,23.63)],
    147: [(.16,.47),(1.56,3.09),(3.42,5.07),(5.44,5.93)],
    148: [(.03,.36),(1.14,2.83),(3.25,4.76),(5.25,6.98),(8.19,8.65),(9.21,11.09),
          (11.45,12.26),(12.72,13.58),(14.94,15.39),(16.13,18.23),(18.75,19.73),
          (19.99,20.73),(21.09,21.86)]
}


def align(words, spans):
    parts = re.findall(r'[^，。！？、：]+[，。！？、：]', words)
    assert ''.join(parts)==words and len(parts)==len(spans)
    return [round(a+(b-a)*j/(len(part)-1),3)
            for part,(a,b) in zip(parts,spans) for j in range(len(part))]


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


def pauses(words,amp):
    # 以 10 ms 为一格。先合并静音里的极短杂音，再把停顿与文本标点整体配对。
    parts=re.findall(r'[^，。！？、：]+[，。！？、：]',words)
    mask=''.join('1' if a>115 else '0' for a in amp)
    mask=re.sub('(?<!1)1{1,3}(?!1)',lambda m:'0'*len(m[0]),mask)
    first,last=mask.index('1'),mask.rindex('1')+1
    gaps=[(m.start(),m.end()) for m in re.finditer('0{5,}',mask) if first<m.start()<last]
    # 连读处没有停顿时允许按语速分割，避免把下一处长停顿错配给前一句。
    candidates=sorted(gaps+[(i,i) for i in range(first+12,last,8) if mask[i]=='1'])
    choices={first:(0,[])}
    for j,part in enumerate(parts):
        following={}
        count=len(part)-1
        for a,b in ([(last,last)] if j==len(parts)-1 else candidates):
            gap=b-a
            penalty=0 if a==last else max(0,1-gap/(50 if part[-1] in '。！？' else 31))**2*5
            for x,(score,path) in choices.items():
                if not 10*count<=a-x<=53*count+32:continue
                cost=score+penalty+((a-x-23*count-8)/(10+3*count))**2
                if b not in following or cost<following[b][0]:
                    following[b]=(cost,path+[(x/100,a/100)])
        choices=following
    return choices[last][1]


def measure(key,words,group):
    if group in ('除法讲清','零的道理'):
        file = f'录音_{group}/{key}.mp3'
    elif group in ('验算','补讲'):
        file = f'录音_统一{group}/{key}.mp3'
    else:
        file = f'录音_统一{key[1]}{group}/{key}.mp3'
    path = root/file
    raw = 本地解码.read(path)
    d = round(len(raw)/48000,3)
    def envelope(size):
        return [audioop.rms(raw[i:i+size],2) for i in range(0,len(raw),size)]
    amp = envelope(480)
    spans = SPANS[int(key[3:])] if group in ('开头','例三') else pauses(words,amp)
    if key=='U2_173':
        # “乘”后有连读，自动对齐会把独念的“减”提前一段。按本句波形逐段校正。
        spans=[(0,.83),(1.21,2.39),(2.55,3.35),(3.91,5.32),(6.08,6.44),
               (7.36,8.70),(9.07,10.17),(10.56,12.10),(13.13,13.68),
               (14.42,16.32),(16.67,17.39),(17.62,18.43),(19.34,19.95),
               (21.20,22.67),(23.03,24.36),(24.45,25.54),(25.67,26.77),(26.98,28)]
    times = align(words,spans)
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


def unified(page, course, slots):
    """按本次清单替换音轨，原句号保留。空位沿用指定来源页码。"""
    rows, source = readrows(page)
    old = readrows((root.parents[2]/'备份/20261228_统一验算改前'/
                    ('数学_整理和复习.html' if course=='L' else f'数学_笔算除法{course}.html')).read_text())[0]
    assert rows == old
    items = re.findall(rf'^U{course}_(\d+)：(.+)$', (root/'录音清单_统一验算.txt').read_text(), re.M)
    assert {int(i) for i,_ in items} == set(slots)
    for i,words in items:
        n = slots[int(i)]
        ref = old[n] or old[7 if int(i)<155 else 33]
        rows[n] = dict(page=ref['page'], **measure(f'U{course}_{i}',words,'验算'))
    page = once(page,source,json.dumps(rows,ensure_ascii=False))
    for n in slots.values():
        assert page.count(rows[n]['file'])==1 and (not old[n] or old[n]['file'] not in page)
    page = once(page,'x(Math.min(i-String(arr[k].part).length+1,k?i:0))-26,y(j)+25,x(len-1)+27',
                     'x(0)-27,y(j)+25,x(len-1)+31')
    if course!='1':
        film = (FILM.parent/'笔算除法1_新画面.js').read_text()
        common = film[film.index('// 共用板书。'):film.index('// 共用板书结束')]
        page = once(page,'function steps(num,div){',common+'function steps(num,div){')
    print('统一验算',course,len(items),'段',round(sum(rows[n]['d'] for n in slots.values()),3),'秒')
    return page


def supplement(page,course,slots):
    """固定旧句号和音轨。仅为新增的补讲使用空位置。"""
    rows,source=readrows(page)
    name='整理和复习' if course=='L' else '笔算除法'+course
    baseline=root.parents[2]/'备份/20261228_统一补讲改前'/f'数学_{name}.html'
    old=readrows(baseline.read_text())[0]
    assert rows==old
    items=re.findall(rf'^U{course}_(\d+)：(.+)$',(root/'录音清单_统一补讲.txt').read_text(),re.M)
    assert set(slots)=={int(i) for i,_ in items} and len(set(slots.values()))==len(items)
    for i,words in items:
        n=slots[int(i)]
        ref=old[n] or old[{23:2,24:16,25:38}[n]]
        rows[n]=dict(page=ref['page'],**measure(f'U{course}_{i}',words,'补讲'))
    page=once(page,source,json.dumps(rows,ensure_ascii=False))
    for n,r in enumerate(rows):
        if n not in slots.values():
            assert r==old[n]
        else:
            assert page.count(r['file'])==1 and (not old[n] or old[n]['file'] not in page)
    print('统一补讲',course,len(items),'段',round(sum(rows[n]['d'] for n in slots.values()),3),'秒')
    return page


def explain(page, course, changes):
    # 按原下标和旧编号同时校验，先走完历次生成检查，再接入这次的两批录音。
    rows, source = readrows(page)
    for n,(old,num) in changes.items():
        key = f'U{course}_{num}'
        assert rows[n]['id']==old,(n,old)
        group = '零的道理' if key in ('U2_173','U2_174','U3_169','U3_170') else '除法讲清'
        words, = re.findall(rf'^{key}：(.+)$',(root/f'录音清单_{group}.txt').read_text(),re.M)
        rows[n] = dict(page=rows[n]['page'], **measure(key,words,group))
    return once(page,source,json.dumps(rows,ensure_ascii=False))


def build():
    original=BASE.read_text()
    current=PAGE.read_text()
    before,source=readrows(original)
    rows=before.copy()
    assert len(rows)==97 and sum(map(bool,rows))==83
    assert all(rows[i] is None for i in (8,9,20))
    for group,first in [('开头',141),('例三',145)]:
        script=(root/f'录音清单_统一2{group}.txt').read_text()
        items=re.findall(r'^(U2_\d+)：(.+)$',script,re.M)
        assert [k for k,_ in items]==[f'U2_{i}' for i in range(first,first+4)]
        for key,words in items:
            n=SLOTS[int(key[3:])]
            rows[n]=dict(page=before[3 if n<10 else 17]['page'],**measure(key,words,group))
    practice=readrows((root.parents[2]/'备份/20261228_四步练习改前'/PAGE.name).read_text())[0]
    assert rows==practice
    items=re.findall(r'^(U2_([0-9]+))：(.+)$',(root/'录音清单_统一2四步.txt').read_text(),re.M)
    changed={int(i) for _,i,_ in items}
    assert changed==set(range(40,89))-{44,53,58,72,73,80,85}
    for key,i,words in items:
        n=int(i)
        rows[n]=dict(page=before[n]['page'],**measure(key,words,'四步'))
    page=once(original,source,json.dumps(rows,ensure_ascii=False))
    page=once(page,"[4,'写竖式']", "[3,'一箱是一百'],[9,'写竖式'],[4,'分一分']")
    page=once(page,"[18,'商写在哪儿']", "[17,'分、乘、减、落']")
    page=once(page,"i>=8&&i<=11||i>=20&&i<=28?[]:i===19?[19,89]:",
                   "i===3?[3,8,9]:i>=8&&i<=11||i>=21&&i<=28?[]:i===29?[29,89]:")
    # “落”完接个位计算，保留原有其他句间隔。四步竖式顶部自带横式。
    page=once(page,'16:1.2,20:1.2,28:1.2','16:1.2,28:1.2')
    page=once(page,'function infoBar(n,t,preview){',
                   "function infoBar(n,t,preview){\n if(n>=17&&n<=20||n>=40&&n<=88&&D[n].file.startsWith('录音_统一2四步/'))return '';")
    # 本课所有画面（含旧分镜的展示架）都从 rodPiece 取同一种纸箱。
    old_crate=next(x for x in page.splitlines() if x.startswith(' const crate=box('))
    page=once(page,old_crate,' const crate=hundredBox(hot);')
    start=page.index('// 沿用笔算除法 1 的分区')
    end=page.index('function frame(n,t,state)',start)
    page=page[:start]+FILM.read_text()+'\n'+page[end:]
    final=readrows(page)[0]
    assert len(final)==len(before) and sum(map(bool,final))==86
    for i,r in enumerate(final):
        if i in changed:
            assert r==rows[i] and page.count(r['file'])==1 and before[i]['file'] not in page,i
        elif i not in SLOTS.values():
            assert r==before[i],i
        else:
            assert r==rows[i] and page.count(r['file'])==1 and r['who']=='草莓'
            if before[i]:
                assert before[i]['file'] not in page and before[i]['s'] not in page,i
                assert all(r[k]!=before[i].get(k) for k in ('d','times','lip','m','voiceKey')),i
        if r:
            assert (root/r['file']).is_file(),i
    for start,end in [('q:{89:', 'function infoBar('),('function frame(n,t,state)',None)]:
        def block(s):
            return s[s.index(start):s.index(end) if end else None]
        assert block(original)==block(page)
    assert 'aria-label="草莓老师"' in page and 'class="grade">看完啦！' in page
    page=unified(page,'2',dict(zip(range(149,161),(12,13,14,10,11,21,29,30,31,32,33,22))))
    page=once(page,'i===3?[3,8,9]:','i===3?[3,8,9]:i===7?[7,10,11,21]:')
    page=once(page,'i===33?[33,93]','i===33?[33,22,93]')
    page=once(page,"[7,'看竖式']", "[7,'看竖式'],[10,'256÷2 · 四步'],[12,'验算']")
    page=once(page,"[30,'有余数的验算']", "[29,'余数怎么写'],[30,'有余数的验算']")
    page=once(page,'if(n>=17&&n<=20||','if([10,11,21,22,29,30,31,32,33].includes(n)||n>=17&&n<=20||')
    page=once(page,'a=manyDiv([[327,4],[325,5]],0,1.4,185)',"""a=[[327,4],[325,5]].map(([v,b],j)=>
  divisionAt(237.5+j*425,185,v,b,0,{hot:divisorBeat(n,t)&&j===+Y('也比五')?'div':''},1.4)).join('')""")
    page=supplement(page,'2',{161:23,162:24,153:11,154:21,149:12,147:19,156:30,
                             163:34,164:35,165:36,166:37,167:25,168:38})
    page=once(page,'i===3?[3,8,9]:','i===2?[2,23]:i===16?[16,24]:i===37?[37,25]:i===3?[3,8,9]:')
    page=once(page,"[3,'一箱是一百']", "[23,'为什么用除法'],[3,'一箱是一百']")
    page=once(page,"[17,'分、乘、减、落']", "[24,'148÷6 怎么列式'],[17,'分、乘、减、落']")
    page=once(page,"[34,'小结']", "[34,'小结 · 三件事'],[38,'记住三句话']")
    page=once(page,'if([10,11,21,22,29,30,31,32,33].includes(n)',
              'if([10,11,21,22,23,24,25,29,30,31,32,33,34,35,36,37,38].includes(n)')
    a=page.index(' else if(n<=36){',page.index('function frame0('))
    page=page[:a]+page[page.index(' else if([39,58,72]',a):]
    page=explain(page,'2',{23:('U2_161',169),24:('U2_162',170),10:('U2_152',173),21:('U2_154',174)})
    from 统一讲法3 import colloquial, flashcards
    page=colloquial(page,'2',{
        4:('U2_04',175),5:('U2_05',176),6:('U2_06',177),34:('U2_163',178),
        72:('E72',179),73:('E73',180),80:('E80',181),85:('E85',182),38:('U2_168',184)})
    page=flashcards(page,'divisionFilm')
    # 听题时在题卡上也能看到这句提示。题卡之后直接从第 73 句开始讲解。
    page=once(page,'lesson.cards={',"""lesson.cards={
 72:'商＝得数。先看得数是几位数，写在每道题旁边。再动笔算，算完要验算。',""")
    page=once(page,"$('#explain').innerHTML=caption(n,t);",
              "$('#explain').innerHTML=n===72&&!cues(n,t).yes('先看')?'商＝得数':caption(n,t);")
    page=once(page,'if([10,11,21,22,23','if([73,80,85,10,11,21,22,23')
    page=page.replace(",'商是几位数？'],{}]",",'得数是几位数？'],{}]")
    from 去口诀 import plain
    page=plain(page,'2','divisionFilm')
    assert PAGE.read_text()==current,'预览页已被其他人改动，未写入'
    if current!=page:
        PAGE.write_text(page)
    print('全课93句，练习录音',round(sum(rows[n]['d'] for n in changed),3),
          '秒',hashlib.sha256(page.encode()).hexdigest())


if __name__=='__main__':
    build()
