"""python3 -B 做页面/统一讲法3.py。只生成笔算 3 预览，复用笔算 2 的口型和四步板书。"""
import audioop
import hashlib
import json
import re
from pathlib import Path
import 本地解码
from 统一讲法2 import explain, align, mouth, pauses, supplement, unified, measure, once, readrows, root

PAGE=root/'数学_笔算除法3.html'
BASE=root.parents[2]/'备份/20261228_四步练习改前'/PAGE.name
ART=Path(__file__).parent/'统一'
SLOTS=dict(zip(range(130,138),(30,31,32,33,38,39,40,41)))
SKIP={34,35,36,42,128}


def section(s,start,end):
    i=s.index(start)
    return s[i:s.index(end,i)]


def decode_cbr(path):
    # 本次补录为无 Xing/Info 的 24 kHz 单声道 MP3，第一帧就是音频，保留全部采样。
    import ctypes as c
    from 本地解码 import ptr, codec, p
    data=path.read_bytes()
    start=data.index(b'\xff\xf3\x84')
    assert (len(data)-start)%192==0 and data[start+13:start+17] not in (b'Info',b'Xing')
    dec=ptr(codec.avcodec_find_decoder_by_name,b'mp3')
    ctx=ptr(codec.avcodec_alloc_context3,dec)
    pkt=ptr(codec.av_packet_alloc)
    frame=ptr(codec.av_frame_alloc)
    out=[]
    try:
        assert codec.avcodec_open2(ctx,dec,None)==0
        for i in range(start,len(data),192):
            assert data[i:i+4]==b'\xff\xf3\x84\xc4',path
            assert codec.av_new_packet(pkt,192)==0
            c.memmove(p.from_address(pkt.value+24).value,data[i:i+192],192)
            assert codec.avcodec_send_packet(ctx,pkt)==0 and codec.avcodec_receive_frame(ctx,frame)==0
            assert c.c_int.from_address(frame.value+116).value in (1,6)
            out.append(c.string_at(p.from_address(frame.value).value,1152))
            codec.av_packet_unref(pkt)
            codec.av_frame_unref(frame)
    finally:
        codec.av_frame_free(c.byref(frame))
        codec.av_packet_free(c.byref(pkt))
        codec.avcodec_free_context(c.byref(ctx))
    return b''.join(out)


TEXTBOOK={'U1_177','U2_184','U3_189','U3_190','UL_122','UL_123','UL_124'}


def flashcards(page,name):
    # 词卡函数放在本课分镜之前，四课共用一份。
    return once(page,f'const {name}=(()=>'+'{',(ART/'名字闪卡.js').read_text()+f'const {name}=(()=>'+'{')


def colloquial(page,course,changes):
    for n,(old,num) in changes.items():
        key=f'U{course}_{num}'
        group='课本词2' if key in TEXTBOOK else '落零2' if key=='U3_178' else '落零' if course=='3' and num<178 else '通俗'
        assert key!='U3_174'
        page=write_zero(page,n,old,key,group)
    return page


def write_zero(page,n,old,key,group):
    # 等前几轮的旧稿比对通过，再用新录音替换原位置，保留章节和题卡的句号。
    rows,source=readrows(page)
    assert rows[n]['id']==old
    words,=re.findall(rf'^{key}：(.+)$',(root/f'录音清单_{group}.txt').read_text(),re.M)
    file=f'录音_{group}/{key}.mp3'
    path=root/file
    raw=decode_cbr(path) if group in ('落零','落零2','通俗') else 本地解码.read(path)
    d=round(len(raw)/48000,3)
    def envelope(size):
        return [audioop.rms(raw[i:i+size],2) for i in range(0,len(raw),size)]
    amp=envelope(480)
    times=align(words,pauses(words,amp))
    lip=''.join(str(sum(x>v for v in (60,160,460,1100))) for x in envelope(3840))
    m=mouth(words,times,amp,d)
    assert len(times)==len(words) and times==sorted(times) and times[-1]<=d
    assert abs(len(m)/25-d)<.041 and len(set(m))>=2
    board=rows[n]['board'] if key=='U3_183' else words.split('。')[0]
    rows[n]=dict(page=rows[n]['page'],id=key,s=words,board=board,
                  who='草莓',j=False,file=file,d=d,times=times,lip=lip,m=m,
                  voiceKey=hashlib.md5(path.read_bytes()+words.encode()).hexdigest()[:10])
    return once(page,source,json.dumps(rows,ensure_ascii=False))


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
    # 钱和竖式同时指向同一数时，把唯一的黄底留在竖式。单独数钱的动画保留。
    page=once(page,' return top+put(48,65,g(left,',""" if(right.includes('#ffe58a'))left=left.replaceAll('#ffe58a','#d9edff').replaceAll('#efa525','#8bb8e7');
 return top+put(48,65,g(left,""")
    page=supplement(page,'3',{140:13,141:24,126:126,127:127,132:32,136:40,138:22,139:43})
    # 13 和 28 由新分镜接管。24 后半继续用原来的点钱画面。
    page=once(page,section(page,'cmp:()=>','return {S,ask,set,n10,n100,c1}'),'};\n')
    page=once(page,",23:'cmp'",'')
    page=once(page,'return {S,ask,set,n10,n100,c1}', 'return {S,ask,set,n10,n100,c1,div}')
    page=write_zero(page,19,'U3_19','U3_142','写零')
    page=write_zero(page,126,'U3_126','U3_144','写零2')
    page=write_zero(page,40,'U3_136','U3_145','写零2')
    changes={13:('U3_140',146),24:('U3_141',147),27:('U3_27',169),127:('U3_127',170),
             28:('E23',150),44:('F44',151),45:('F45',152),33:('U3_133',153)}
    for key,n in enumerate([52,56,60,64,69,74,78,82,88,92,96,100,105,109,115],154):
        changes[n]=(f'U3_{n}',key)
    page=explain(page,'3',changes)
    page=colloquial(page,'3',{
        17:('U3_17',171),18:('U3_18',172),19:('U3_142',173),20:('U3_20',178),
        21:('U3_21',175),32:('U3_132',176),39:('U3_135',177),
        6:('F06',179),8:('F08',180),9:('F09',190),45:('U3_152',189),38:('U3_134',182),
        102:('F102',183),121:('F121',184),123:('F123',185),124:('F124',186),125:('E19',187)})
    page=flashcards(page,'fourFilm')
    source=next(x for x in page.splitlines() if x.startswith('const divisionTracks='))
    tracks=json.loads(source.split('=',1)[1].rstrip(';'))
    for n in ('13','28'):
        tracks.pop(n)
    for n in (24,125):
        tracks[str(n)]['duration']=readrows(page)[0][n]['d']
    page=once(page,source,'const divisionTracks='+json.dumps(tracks,ensure_ascii=False)+';')
    page=once(page,"[16,'208÷2 · 写竖式']","[13,'208÷2 怎么列式'],[16,'208÷2 · 写竖式']")
    page=once(page,"[27,'216÷2 · 分乘减落']","[24,'216÷2 怎么列式'],[27,'216÷2 · 分乘减落']")
    page=once(page,'if(fourFilm.has(n))','if(fourFilm.has(n,t))')
    page=once(page,'const mark=(j,v,c=navy)=>label(817,y(j),v,25,c,147);',
              'const mark=(j,v,c=navy)=>g(label(817,y(j),v,31,c,147),j===2*k+1?1:.48);')
    page=once(page,"mark(row,'要分'+qty(part),blue)","mark(row,'要分的',blue)")
    page=once(page,"mark(row+1,'分掉'+qty(prod))","mark(row+1,'分掉的')")
    page=once(page,"mark(row+2,r?'还剩'+qty(r):'分完了',green)",
              "mark(row+2,final?r?'余数':'分完了':'还剩的',green)")
    page=once(page,'if(D[n].id.match(', 'if(n===24||n===125||D[n].id.match(')
    # 数钱时同一排纸币或硬币只用一块底色。
    page=once(page,'  const draw=(power,pos,lit=false,fly=false)=>{',"""  if(p.places){
   const chosen=src.map((v,i)=>[v,...A[i]]).filter(([i])=>t>=p.places[2-i]&&(i===0||t<p.places[3-i]));
   if(chosen.length){
    const [v,x,y,z]=chosen[0],u=chosen.at(-1)[1];
    out+=pulse((x+u)/2,y,u-x+z*(v?68:42),z*58,t)
   }
  }
  const draw=(power,pos,lit=false,fly=false)=>{""")
    page=once(page,'(lit?pulse(0,0,money?', '(lit&&!p.places?pulse(0,0,money?')
    page=once(page,"if(n===48)a+=W(370,", "if(n===48)a+=checkTitle()+W(370,")
    page=once(page,"if(n>122)a+=S(n===123?", "if(n>122)a+=checkTitle()+S(n===123?")
    page=once(page,"'验　0×3＝0　0×9＝0'", "'0×3＝0　0×9＝0'")
    page=once(page,"'验　105×4＝420'", "'105×4＝420'")
    page=once(page,'hot=Math.floor(p)===a;', 'hot=p===a;')
    # 一次只标一处。三张题卡依次强调，口算等式同时报出两个零时合并黄底。
    page=once(page,",247,n===5,39)",",247,n===5&&i===Math.min(2,Math.floor(t*3/d)),39)")
    page=once(page,"W(370,['0÷3', ['都得零','＝0'],'　0÷9',['都得零','＝0']])",
              """(Y('都得零')&&!Y('乘三')?box(157,337,586,66,'#ffe58a','none',12):'')
  +line(370,Y('都得零')?'0÷3＝0　　0÷9＝0':'0÷3　　　0÷9',42,blue)""")
    page=once(page,"+W(407,['420÷4＝',...[n>122?['一百零五','105']:'？']]);",
              """+line(407,'420÷4＝'+(n>122&&Y('一百零五')?'105':'？'),43,blue);""")
    # 小结与 312 的两行方框改用带行注的简式。
    page=once(page,section(page,' else if(n>=44)a=title(', ' }else if(n===46)a='),'')
    page=once(page,"n===72?trays(312,3,2,1,1)+put(715,85,simple(312,3,Y('下面')?10:8))+line(449,'12－12＝0'):",'')
    page=once(page,'别忘了看一看，商的第1位写在哪儿。','先看一看，得数的第一个数，写在哪一位上面。')
    page=once(page,"[1,'0'],[1,'0'],[2,'8'],[2,'8']","[2,'8'],[2,'8']")
    page=once(page,section(page," let step=n>122&&Y('换成');"," }\n return svg(a,n)"),""" let step=n>122&&Y('换成');
 const move=n===121?0:step?P('二十','五个一'):P(0,n===122?'再看':'每份');
 const result=n>122&&Y('一百零五');
 a=put(167,10,trays(420,4,step?2:0,move,step?P('换成','二十'):1,result));
 a+=line(407,n===121?'420÷4 等于多少？':'420÷4＝'+(result?'105':'？'),43,blue);
 if(n===123&&Y('一百零五乘四'))a+=checkTitle()+line(466,'105×4'+(Y('正好')?'＝420':''),33,green)
""")
    from 去口诀 import plain
    page=plain(page,'3','fourFilm')
    assert current==PAGE.read_text(),'页面被其他人改动，未写入'
    if page!=current:
        PAGE.write_text(page)
    print('笔算除法 3',
          sum(map(bool,rows)),'句合计',hashlib.sha256(page.encode()).hexdigest())


if __name__=='__main__':
    build()
