"""去掉单独念的“分。乘。减。落。”。只在原录音的停顿处剪开，不重录、不变调。
画面仍用原句找时间：os 是原句，ot 是原句每个字在剪后录音里的时间。"""
import audioop
import difflib
import hashlib
import json
import re
import 本地解码
from 统一讲法2 import align, pauses, mouth, once, readrows, root

OUT=root/'录音_去口诀'
CHANT=re.compile(r'记住四步：分、乘、减、落。|(?:(?<=[。？！])|^)[分乘减落]。')
FRAME=576


def parts(path):
    data=path.read_bytes()
    start=data.index(b'\xff\xf3\x84')
    info=data[start+13:start+17] in (b'Info',b'Xing')
    first=start+192 if info else start
    assert (len(data)-first)%192==0,path
    return data[:start],data[start:first],[data[i:i+192] for i in range(first,len(data),192)]


def pack(head,info,frames):
    if info:
        # 原样保留编码延迟，只改帧数和字节数，播放时长才对。
        flags=int.from_bytes(info[17:21],'big')
        assert flags&3==3
        info=info[:21]+len(frames).to_bytes(4,'big')+((len(frames)+1)*192).to_bytes(4,'big')+info[29:]
    return head+info+b''.join(frames)


def decode(data,name='x'):
    from 统一讲法3 import decode_cbr
    class Memory:
        def read_bytes(self): return data
    i=data.index(b'\xff\xf3\x84')
    return 本地解码.read(Memory()) if data[i+13:i+17] in (b'Info',b'Xing') else decode_cbr(Memory())


def envelope(raw,size):
    return [audioop.rms(raw[i:i+size],2) for i in range(0,len(raw),size)]


def islands(raw):
    mask=''.join('1' if a>115 else '0' for a in envelope(raw,480))
    mask=re.sub('(?<!1)1{1,3}(?!1)',lambda m:'0'*len(m[0]),mask)
    mask=re.sub('(?<!0)0{1,6}(?!0)',lambda m:'1'*len(m[0]),mask)
    return [(m.start()/100,m.end()/100) for m in re.finditer('1+',mask)]


def cut(row):
    words,times=row['s'],row['times']
    path=root/row['file']
    head,info,frames=parts(path)
    raw=decode(path.read_bytes())
    lead=((int.from_bytes(info[154:157],'big')>>12)+529) if info else 0
    speech=islands(raw)
    drop=set()
    removed=[]
    for m in CHANT.finditer(words):
        # 口诀落在哪几段声音里。单字只许占一段，整串从“记”到“落”。
        a,b=times[m.start()],times[m.end()-2]
        own=[i for i,(x,y) in enumerate(speech) if y>a+.06 and x<b+.12]
        assert own,(row['id'],m[0],a,b,speech)
        x,y=speech[own[0]][0],speech[own[-1]][1]
        limit=.85 if len(m[0])==2 else 4.6
        assert .08<y-x<limit,(row['id'],m[0],m.start(),x,y,speech)
        before=speech[own[0]-1][1] if own[0] else 0
        last=own[-1]+1==len(speech)
        after=len(raw)/48000 if last else speech[own[-1]+1][0]
        lo=before+(.16 if own[0] else 0)
        hi=after-(.05 if last else .24 if own[0] else .1)
        assert lo<=x and (last or y<=hi+.02),(row['id'],m[0],before,x,y,after)
        fa=max(0,round((lo*24000+lead)/FRAME)) if own[0] else 0
        fb=len(frames) if last else int((hi*24000+lead)/FRAME)
        removed.append([fa,fb,m.start(),m.end(),before,after])
    # 帧之间共用少量数据。挑一对接口听不出杂音的帧。
    result=list(removed)
    last=False
    for k,(fa,fb,s,e,before,after) in enumerate(removed):
        last=e==len(words)
        best=None
        for da in range(0,4):
            for db in range(1 if last else 5):
                a,b=fa+(da if s else 0),fb-db
                kept=frames[:a]+frames[b:]
                pcm=decode(pack(head,info,kept))
                j=(a*FRAME-lead)*2
                # 接口后 5 帧必须仍是静音；更后面的字与原声一致。
                q=max(0,j-FRAME*2)
                noise=0 if last else audioop.max(pcm[q:max(q+2,j+int((after*24000-(b*FRAME-lead)))*2-960)],2)
                shift=(b-a)*FRAME*2
                x=int(after*24000)*2
                same=0 if last else audioop.max(audioop.add(raw[x:x+24000],audioop.mul(pcm[x-shift:x-shift+24000],2,-1),2),2)
                score=(same>400,noise,da+db)
                if best is None or score<best[0]:best=(score,a,b)
            if best[0][1]<260 and not best[0][0]:break
        assert not best[0][0] and best[0][1]<700,(row['id'],words[s:e],best)
        result[k]=(best[1],best[2],s,e)
    kept,p=[],0
    for a,b,*_ in result:
        kept+=frames[p:a];p=b
    kept+=frames[p:]
    data=pack(head,info,kept)
    pcm=decode(data)
    d=round(len(pcm)/48000,3)
    ot=[]
    gone=[False]*len(words)
    for i,t in enumerate(times):
        off=sum((b-a)*FRAME/24000 for a,b,s,e in result if i>=e)
        ot.append(round(t-off,3))
    for a,b,s,e in result:
        for i in range(s,e):
            gone[i]=True
            ot[i]=round((ot[e] if e<len(words) else d)-(e-i)*.001,3)
    new=''.join(w for w,g in zip(words,gone) if not g)
    keep=[max(0,t) for t,g in zip(ot,gone) if not g]
    ot=[max(0,t) for t in ot]
    assert keep==sorted(keep) and keep[-1]<=d,row['id']
    OUT.mkdir(exist_ok=True)
    file=OUT/path.name
    if not file.exists() or file.read_bytes()!=data:
        file.write_bytes(data)
    amp=envelope(pcm,480)
    board=CHANT.sub('',row['board']+'。').rstrip('。') if CHANT.search(row['board']+'。') else row['board']
    return {**row,'s':new,'board':board or new.split('。')[0],'file':f'{OUT.name}/{path.name}','d':d,'times':keep,
            'lip':''.join(str(sum(x>v for v in (60,160,460,1100))) for x in envelope(pcm,3840)),
            'm':mouth(new,keep,amp,d),'os':words,'ot':ot,
            'voiceKey':hashlib.md5(data+new.encode()).hexdigest()[:10]}


# 重录的句子：第一道例题带“就是商几”，还有几句停顿太短剪不干净的。
NEW={'1':{70:178,74:179,77:180},'2':{10:185,11:186,21:187,54:188},
     '3':{3:200,4:201,7:202,8:199,16:203,17:204,19:205,20:206,21:207,24:208,28:209,125:210,40:211,27:192,126:193,127:194,65:195,81:196,111:197},'L':{5:125}}


EX5={f'U3_{k}' for k in range(203,212)}
GONE=(14,15,25,26)   # 例 5 用钱讲的几句，不再播放
def spoken(row,key):
    group='余数' if key=='U3_211' else '例5竖式' if key in EX5 else '空盘子' if key in ('U3_200','U3_201','U3_202') else '乘法倒过来' if key=='U3_199' else '商几'
    words,=re.findall(rf'^{key}：(.+)$',(root/f'录音清单_{group}.txt').read_text(),re.M)
    path=root/f'录音_{group}/{key}.mp3'
    data=path.read_bytes()
    raw=decode(data)
    d=round(len(raw)/48000,3)
    amp=envelope(raw,480)
    times=align(words,pauses(words,amp))
    assert times==sorted(times) and times[-1]<=d,key
    new={**row,'id':key,'s':words,'board':words.split('。')[0],'who':'草莓','j':False,'file':f'录音_{group}/{key}.mp3',
         'd':d,'times':times,'lip':''.join(str(sum(x>v for v in (60,160,460,1100))) for x in envelope(raw,3840)),
         'm':mouth(words,times,amp,d),'voiceKey':hashlib.md5(data+words.encode()).hexdigest()[:10]}
    if key not in EX5 and key not in ('U1_180','U3_199','U3_200','U3_201','U3_202'):
        # 原句的字对到新录音。口诀等没有念的字，跟着它后面的字走。
        old=row['s'];ot=[None]*len(old)
        for a,b,n in difflib.SequenceMatcher(None,old,words,False).get_matching_blocks():
            for k in range(n):ot[a+k]=times[b+k]
        after=d
        for k in range(len(old)-1,-1,-1):
            if ot[k] is None:ot[k]=round(max(0,after-.001),3)
            after=ot[k]
        new.update(os=old,ot=ot)
    return new


def plain(page,course,film):
    rows,source=readrows(page)
    n=0
    for i,row in enumerate(rows):
        if i in NEW[course]:
            num=NEW[course][i];rows[i]=spoken(row,f'U{course}_{num}');n+=1
        elif row and CHANT.search(row['s']):
            rows[i]=cut(row);n+=1
    if course=='3':
        for i in GONE:rows[i]=None
        line=next(x for x in page.splitlines() if x.startswith('const divisionTracks='))
        tracks=json.loads(line.split('=',1)[1].rstrip(';'))
        for i in (*GONE,24,125):tracks.pop(str(i))
        page=once(page,line,'const divisionTracks='+json.dumps(tracks,ensure_ascii=False)+';')
        page=once(page,'n=({34:33,','n=({14:13,15:16,25:24,26:27,34:33,')
    page=once(page,source,json.dumps(rows,ensure_ascii=False))
    page=once(page,'const clamp=x=>',"// 板书按原句定位，去掉的口诀不再显示和播放。\nconst FD=D.map(r=>r&&r.os?{...r,s:r.os,times:r.ot}:r);\nconst clamp=x=>")
    page=once(page,' const r=D[n],s=r.s,d=r.d;',' const r=FD[n],s=r.s,d=r.d;')
    if 'function columnCue(n){' in page:
        page=once(page,'function columnCue(n){\n const {s,times}=D[n];','function columnCue(n){\n const {s,times}=FD[n];')
    a=page.index(f'const {film}=(()=>'+'{')
    b=page.index('\n})();',a)
    body=page[a:b].replace('aligned[n]','(FD[n].os?FD[n].times:aligned[n])')
    body=re.sub(r'(?<![A-Za-z])D\[','FD[',body)
    page=page[:a]+body+page[b:]
    for x,y in (("[17,'分、乘、减、落']","[17,'自己算一遍']"),("'256÷2 · 四步'","'256÷2 · 自己算'"),("'216÷2 · 分乘减落'","'216÷2 · 写竖式'")):
        page=page.replace(x,y)
    for r in rows:
        assert not r or not CHANT.search(r['s']) and (root/r['file']).is_file(),r['id']
    print('去口诀',n,'句')
    return page


if __name__=='__main__':
    for name in ('笔算除法1','笔算除法2','笔算除法3','整理和复习'):
        rows=readrows((root/f'数学_{name}.html').read_text())[0]
        bad=0;k=0
        for r in rows:
            if r and CHANT.search(r['s']):
                try:
                    q=cut(r);k+=1
                    print(r['id'],r['d'],'→',q['d'])
                except AssertionError as e:
                    bad+=1;print('!!',str(e)[:420])
        print(name,k,bad)
