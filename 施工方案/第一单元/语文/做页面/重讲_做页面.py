# 用法：python3 -B 重讲_做页面.py
# 用精简前的页面作模板，照搬原音的字幕时间和口形。沿用六段 WAV 切片，不创建临时文件。
import array
import json
import re
import wave
from pathlib import Path
from 重讲_讲稿 import NEW, OVR, SEQ, CH, HINT, V3, RETAKES, CUTS, write_script

HERE = Path(__file__).resolve().parent
NAME = '语文荷花_Codex.html'
BASE = HERE.parents[2] / '备份/2026-12-26_荷花照燕子精简前' / NAME
REMOVED = {70:118, 59:118, 13:72, 77:19, 21:79, 105:83, 61:108, 90:62, 104:92,
           63:112, 3:112, 4:112, 5:112, 6:112, 71:118, 100:113, 101:114, 102:115, 46:47}

# 每个分句在原音上的起止点。排除换气，儿化与前字同时显示。
CUES = {
    106: [(6,8.79),(9.53,11.64),(11.96,14.97)],
    107: [(20.80,23.71),(24.51,27.28),(27.78,30.27),(31.47,33.55),(34.02,37.92)],
    108: [(.03,1.56)],
    109: [(4.08,7.75),(8.23,10),(10.22,11.40)],
    110: [(12.42,13.92),(14.21,15.95),(16.08,19.10),(20.10,21.66),
          (21.84,24.58),(25.65,26.48),(26.83,28.18),(28.53,29.87)],
    111: [(31.03,32.44),(32.56,34.90),(35.14,37.29),(37.78,40.85)],
}

# H112–H118 的 MP3 去掉编码延迟和尾部填充后的秒数、每 80 毫秒的口形。
TAKES = {
    112: (19.04,'4444444444444310024444444434444344444324433444444400000010100444444444443441444420000444344444443310000000000000444434424444310000443444444420000001000000344443444434430000033433344444444200010000001444434444402420344000003434444444444400'),
    113: (11.05,'2444444434441444444410013330444434444444433310122332443434443330000000101444444424344442444443344000000344444444344400014434344344444444400'),
    114: (19.2,'444344444434444444434444434434430001333144444443134444443224443443441000000100044444444014443444444442000012100444443344441224444444442344443444444444444001444443444000012310444444444440111244444444444432044343344440444444444344444444444441'),
    115: (21.86,'4444434444443444443000000004444444434443344444444344443111044444344444444432444334331344444410000000000024444444444231244444344434444444000244444444410344000000103444433444444104434344400000044444444232444433344444440443444434410000000000344444444444430344444304444323444100'),
    116: (4.48,'44444444343444000000334444344444344444344344444434444000'),
    117: (22.33,'4444444444444444443444440000000444444440444444431444344444444444000000100444444434444434442100000034432444410001044444444444300000000444434444200211443444434334443344443444444444444433344344444100000000444444344400001110444444434444443244433333434443444300013434444443444444443430'),
    118: (17.96,'444444434440444444444444000000001444424440144444443433443000044444444432443440001102444344444244443000000000044444343010034444344420000000024444344301003444334344324444244424444300000000344442342000004443334444444444334442440'),
}

# 以清单标点分句，在每个语音区间内按音节分配字幕时间。
TAKE_CUES = {
    112: [(0,1.09),(1.39,4.03),(4.88,6.49),(6.85,7.91),(8.96,10.05),
          (10.45,11.27),(12.35,13.43),(13.87,15.01),(15.88,17.39),(17.77,18.88)],
    113: [(0,1.65),(1.88,5.05),(5.56,7.74),(8.31,9.30),(9.58,10.96)],
    114: [(0,2.56),(2.84,5.49),(6.31,8.15),(8.93,13.24),(13.57,14.82),(15.02,19.16)],
    115: [(0,1.53),(2.21,4.36),(4.67,7.41),(8.34,9.18),(9.38,10.89),(11.12,12.33),
          (12.91,13.55),(13.70,14.82),(15.29,18.21),(19.02,20.15),(20.30,21.71)],
    116: [(0,1.09),(1.62,4.24)],
    117: [(0,1.96),(2.51,5.10),(5.57,7.31),(7.86,8.61),(9.05,10.00),(10.61,11.41),
          (11.80,12.85),(12.93,15.47),(16.14,16.96),(17.62,20.29),(20.57,22.29)],
    118: [(0,1.91),(2.65,4.60),(4.96,6.21),(6.59,7.93),(8.75,9.35),(9.73,10.45),
          (11.12,11.80),(12.15,14.25),(14.86,15.59),(16.00,17.94)],
}

def retake(n):
    text=NEW[n][0]
    duration,lip=TAKES[n]
    parts=re.split(r'(?<=[，。？])(?=.)|(?<=”)(?=“)',text)
    assert len(parts)==len(TAKE_CUES[n]),n
    times=[]
    for part,(start,end) in zip(parts,TAKE_CUES[n]):
        count=len(re.sub('[“”，。？儿]','',part))
        pos=0
        for ch in part:
            if ch in '，。？':
                times.append(end)
            elif ch in '儿”':
                times.append(times[-1])
            else:
                times.append(round(start+(end-start)*pos/count,3))
                pos+=ch!='“'
    return dict(s=text,d=duration,c=times,lip=lip)

def sliced_reading(n, path, source):
    src, start, end, pad = CUTS[n]
    para = src - 57
    # 从原字幕截取连续原文。H110 的“一”前有换气，原标记偏早。
    first = next(i for i,t in enumerate(source['c']) if t >= start)
    if n == 110:
        first = source['s'].index('一阵微风')
    last = sum(t < end for t in source['c'])
    text = source['s'][first:last]
    if n == 108:
        assert text == '来看第四自然段，'
        text = text[:-1] + '。'
    parts = re.findall(r'[^，。…]+[，。…]+', text)
    assert ''.join(parts) == text and len(parts) == len(CUES[n]), n
    times = []
    for part,(a,b) in zip(parts,CUES[n]):
        syllables = part.rstrip('，。…').replace('儿','')
        pos = 0
        for ch in part:
            k = pos - 1 if ch == '儿' else pos
            times.append(round(a - start + pad + (b-a)*k/len(syllables),3))
            pos += ch not in '儿，。…'
    with wave.open(str(path),'rb') as f:
        assert f.getparams()[:3] == (1,2,24000)
        samples = array.array('h',f.readframes(f.getnframes()))
    assert len(samples) == round((end-start+pad)*24000)
    assert samples[0] == samples[-1] == 0
    lip = ''.join(str(min(4,round(max(map(abs,samples[i:i+1920]))/2600)))
                  for i in range(0,len(samples),1920))
    return dict(s=text,d=len(samples)/24000,c=times,lip=lip,para=para,a=len(text) if n==108 else 0)

def recording(n, data):
    if n in CUTS:
        return f'../../样课_配音/荷花照燕子分段/H{n}.wav'
    if n in RETAKES: folder = '荷花精简补录'
    elif n in V3: folder = '荷花第三版补录'
    elif n in NEW or n in OVR: folder = '荷花重讲补录'
    elif n > 57: folder = '荷花课文朗读'
    elif data.get('retake'): folder = '第二次补录'
    else: folder = '荷花录音'
    return f'../../样课_配音/{folder}/H{n:02d}.mp3'

def js(obj):
    return json.dumps(obj,ensure_ascii=False)

def build():
    s = BASE.read_text(encoding='utf-8')
    def replace(old,new):
        nonlocal s
        assert s.count(old)==1, old[:50]
        s = s.replace(old,new)
    def between(left,right,new):
        nonlocal s
        i=s.index(left)
        s=s[:i]+new+s[s.index(right,i):]
    def value(prefix):
        return json.JSONDecoder().raw_decode(s.split(prefix,1)[1])[0]

    old = value('const D=')
    for entries in re.findall(r'^D\.push\(\.\.\.(.*)\);$',s,re.M):
        old.extend(json.loads(entries))
    for key,entry in value('Object.assign(D,').items():
        old[int(key)]=entry
    assert [i for i in value('const seq=') if i not in REMOVED] == [i for i in SEQ if i not in CUTS and i not in RETAKES]
    assert len(set(SEQ))==len(SEQ) and not set(SEQ).intersection(REMOVED)
    assert set(HINT)<=set(SEQ) and set(REMOVED.values())<=set(SEQ)
    assert [i for i in SEQ if i in dict(CH)] == [i for i,_ in CH]
    data=[None]*(max(SEQ)+1)
    paths={}
    for n in SEQ+list(HINT.values()):
        paths[n]=recording(n,old[n] if n < len(old) else None)
        f=HERE/paths[n]
        if not f.is_file() or not f.stat().st_size:
            raise FileNotFoundError(f'缺录音 H{n}，{f}')
        if n in RETAKES:
            data[n]=retake(n)
        elif n in CUTS:
            data[n]=sliced_reading(n,f,old[CUTS[n][0]])
        else:
            data[n]=old[n]
            if n in NEW: assert data[n]['s']==NEW[n][0],n
            if n in OVR: assert data[n]['s']==OVR[n],n
        d=data[n]
        assert len(d['c'])==len(d['s']) and d['c']==sorted(d['c']) and 0<=d['c'][0]<=d['c'][-1]<=d['d'],n
    para=value('const PARA=')
    assert data[106]['s']+data[78]['s'].split('请看这一句，')[1]+data[107]['s']==para[1]
    assert ''.join(data[n]['s'] for n in (109,110,111))==para[3]

    # 保留旧编号，移出的台词不再装入播放器。
    between('const D=','// 白板按','const D='+js(data)+';\n')
    between('D.push(...','const PY=','')
    between('D.push(...','const $=q=>',(HERE/'重讲_画面.js').read_text(encoding='utf-8')+'\n')
    between('function ask(n){','function paint(n,t,live=false)',(HERE/'重讲_小题.js').read_text(encoding='utf-8'))
    between('const aud=new Audio()', 'const keys=', 'const aud=new Audio(),files='+js(paths)+',path=n=>files[n];\n')
    replace('先读一遍；讲解时留在上面','分段朗读，讲解时留在上面')
    # 在切片字幕中定位当前分句，再交给原来的 para 在完整自然段里标亮。
    replace('const k=n-57,d=D[n],P=PARA[k-1];','const d=D[n],k=d.para||n-57,P=d.para?d.s:PARA[k-1];')
    # 清掉原模板中 H13 的叠手和 H21 的冒花动画，保留 H12、H20。
    between('}else if(n===12||n===13){','}else if(n<=19){',""" }else if(n===12){
   let offset=-465+483*f('两只手',1.2)+92*f('再靠',1.3);
   o=g(hands(offset,0))+show(0,line('荷叶挨挨挤挤的',500,68,57,on('挨挨')?'挨挨挤挤':''));
 """)
    between('let rise=n===20?', 'let over=lotus(413,156+(1-rise)', 'let rise=n===20?0:1;\n   ')
    between("   if(n===21)o+=", "   if(n===22)o+=", "")
    replace(",13:[2,[0,'荷叶挨挨挤挤的，','挨挨挤挤']]",'')
    replace(",21:[2,[0,'白荷花在这些大圆盘之间冒出来。','冒出来']]",'')
    gaps={int(k):float(v) for k,v in re.findall(r'(\d+):([\d.]+)',s.split('const gap=n=>({')[1].split('}')[0]) if int(k) in SEQ}
    gaps.update({106:1.2,107:1.2,108:.35,109:1.2,110:1.2,111:1.2,
                 112:1.5,113:.9,114:.9,115:2.4,117:.9,118:.8})
    between('const seq=', 'const at={}', 'const seq='+js(SEQ)+';\nconst chapters='+js(CH)+';\n'
            'if(!seq.includes(memo.last))memo.last=('+js(REMOVED)+')[memo.last]||1;\n'
            'const gap=n=>('+js(gaps)+'[n]??.35);\n')
    voice=sum(data[n]['d'] for n in SEQ)
    total=voice+sum(gaps.get(n,.35) for n in SEQ)
    (HERE/NAME).write_text(s,encoding='utf-8')
    write_script(data,total)
    print(f'已生成页面和讲稿，主线 {len(SEQ)} 句，提示 {len(HINT)} 句，缺录音 0。原音 {voice:.3f} 秒，含停顿 {total:.3f} 秒。')

if __name__=='__main__':
    build()

