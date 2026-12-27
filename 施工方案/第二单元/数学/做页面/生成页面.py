"""运行 python3 -B 做页面/生成页面.py 一次重建五页，也可加 A B C E D 中任一编号。台词由同目录 JSON 读取。"""
from pathlib import Path
import json,subprocess,sys
here=Path(__file__).resolve().parent

# 保留原教材的题号。合并的句子在播放序列中跳过，插句另排。
changes={
    'A':{1:1,8:2,9:None,14:3,17:4,18:5,19:6},
    'C':{**dict.fromkeys(range(5,17)),**dict(zip(range(5,12),range(11,18))),20:18,60:19},
    'E':{1:21,**dict.fromkeys(range(3,13)),**dict(zip(range(3,7),range(22,26))),12:26,
         **dict.fromkeys(range(17,29)),17:27,18:28,19:29,44:31,46:32,47:33,53:34,90:35},
    'D':{34:36,51:37,112:38},
    'F':dict(zip([12,13,28,30,50,60,122],range(41,48))),
    'G':{10:51,85:52,121:53,144:54},
    'H':{38:55}
}
def voice_rows(code,data):
    root=here.parent
    fresh=dict(s.split('：',1) for s in (root/'录音清单_新讲法.txt').read_text().splitlines() if s.startswith('M') and s[1:3].isdigit())
    for i,num in changes.get(code,{}).items():
        if num is None:
            data[i]=None
            continue
        key=f'M{num:02}'
        s=fresh[key]
        file=f'录音_新讲法/{key}.mp3'
        if i==len(data):
            data.append(data[20].copy())
        row=data[i]
        row.update(id=key,s=s,file=file)
        path=root/file
        if path.is_file() and path.stat().st_size:
            import 取台词
            try:
                timing=取台词.measure(path,s)
            except (AssertionError,ValueError):
                import 本地解码
                timing=本地解码.t.measure(path,s)
            row.update(timing)
            row.pop('silent',None)
        else:
            print('缺录音',key)
            ticks=0
            times=[]
            for ch in s:
                times.append(ticks/100)
                ticks+=24+50*(ch=='。')
            row.update(d=ticks/100,times=times,lip='',silent=True)

# 缺音时用等长静音，保留原播放器暂停、拖动和答题逻辑。
preview="""
function voicePath(n){
 const row=D[n];
 if(!row.silent)return row.file;
 if(row.silenceURL)return row.silenceURL;
 const len=Math.round(row.d*8000),buf=new Uint8Array(44+len),view=new DataView(buf.buffer);
 const ascii=(pos,s)=>[...s].forEach((c,j)=>buf[pos+j]=c.charCodeAt(0));
 ascii(0,'RIFF');ascii(8,'WAVEfmt ');ascii(36,'data');
 for(const [i,x] of [[4,36+len],[16,16],[24,8000],[28,8000],[40,len]])view.setUint32(i,x,true);
 for(const [i,x] of [[20,1],[22,1],[32,1],[34,8]])view.setUint16(i,x,true);
 buf.fill(128,44);
 return row.silenceURL=URL.createObjectURL(new Blob([buf],{type:'audio/wav'}))
}
"""
def frame_gaps(script):
    from 补停顿 import gaps_for
    return gaps_for(script+"""
const drawActive=frame;
frame=(n,t)=>D[n].id?drawActive(n,t):'';
for(let i=1;i<D.length;i++)if(!D[i])D[i]={d:0};
""")

def build(name,code,total,unit,summary):
    root=here.parent
    lines=(here/'样板_口算除法.html').read_text().splitlines(True)
    def part(a,b):return ''.join(lines[a-1:b])
    def read(n):return (here/n).read_text()
    data=json.loads(read(name+'_台词.json'))
    assert len(data)==total+1
    for i,row in enumerate(data[1:],1):
        row.pop('scene',None)  # 旧分镜的停顿说明不带入网页
        f='录音/C34.mp3' if code=='D' and i==23 else f'录音/{code}{i:02}.mp3'
        assert f==row['file'] and (root/f).stat().st_size
    voice_rows(code,data)
    html=part(1,164).replace("media-src 'self' file:;", "media-src 'self' file: blob:;").replace('口算除法 · 第 1 课','口算除法').replace('口算除法',name).replace('第二单元 · 第 1 课','第二单元 · '+unit).replace('例 1 · 例 2 · 例 3 · 小结',summary)
    html=html.replace('</style>',read('图形课.css')+'</style>',1).replace('<div class="vtip"', '<div id="hold" hidden></div><div class="vtip"')
    html=html.replace('<div id="act"', '<div id="sheet"></div><div id="act"')
    script=part(165,167).split('const D=')[0]+'const D='+json.dumps(data,ensure_ascii=False)+';\n'
    script+=part(174,175)+part(179,187)+read('图形教具.js')+read('计算.js')+(read('新画法.js') if code in 'AC' else '')+(read('竖式.js') if code in 'CED' else '')+read(name+'_分镜.js')
    script+=frame_gaps(script)+preview
    script+=part(411,411)+"const aud=new Audio(),path=voicePath,keys='yuxi-pg-'+lesson.key;\n"+part(414,421)
    script+=read('屏幕答题.js')+read('图形播放.js')
    script+=part(428,429)+part(431,432)+part(434,455)+part(548,553)+part(565,567)+part(605,609)
    script+=part(663,684).replace('retry=null;play(seq','if(waiting&&d>0)return resumeHold();retry=null;play(seq')
    script+=part(693,709).replace("if(mode==='video'&&e.pointerType","if(mode==='video'&&!waiting&&!quiz&&e.pointerType").replace("else if(!full())home()","else if(!full())leave()").replace("for(let b of document.querySelectorAll('[data-m]'))","for(let b of document.querySelectorAll('button[data-m]'))")
    script+="\ninit();\n"
    js='/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc'
    subprocess.run([js,'-e','new Function(JSON.parse(readline()))'],input=(json.dumps(script)+'\n').encode(),cwd=here,check=True)
    html+=script+part(718,718)
    dest=root/('数学_'+name+'.html')
    dest.write_text(html)
    print(dest.name,sum(bool(r) for r in data),'句，已生成')
config={'A':('口算除法2',39,'第 12 页','例 4 · 估算'),
'B':('练习二',58,'第 13～14 页','第 1～11 题'),
'C':('笔算除法1',59,'第 15 页','例 1 · 两位数除以一位数'),
'E':('笔算除法2',96,'第 16～18 页','三位数除以一位数'),
'D':('练习三',133,'第 19～21 页','第 1～16 题')}
if __name__=='__main__':
    for code in sys.argv[1:] or list('ABCED'):
        name,total,unit,summary=config[code]
        if not (here/(name+'_台词.json')).exists():
            import 本地解码 as local
            local.t.make(name,code,total)
        build(name,code,total,unit,summary)
