# 单词卡：Part A、Part B、单词本在同一页。图和草莓从 ../英语_PartX单词.html 里取，单音和整词用 录音_连读定稿/剪开/（同一口气读的标准英式，做页面/剪连读音.py 剪），句子用 录音_单词卡句子/。python3 -B 做页面/单词卡片.py   写 ../英语_单词.html（入口、单词卡、听力测试、拼写测试；测试在 单词测试.js，记录在 单词记录.js）
import sys,os,re,json,urllib.parse
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'; sys.path.insert(0,H+'../../检查工具')
from chrome import Page
W=[];defs={}
for P in "AB":
    p=Page('http://localhost:18765/'+urllib.parse.quote(f'施工方案/第二单元/英语/英语_Part{P}单词.html'))
    w1=p.js("WORDS.map(w=>({w:w.w,cn:w.cn,py:w.py,pyus:w.pyus||w.py,snd:w.snd,sndus:w.sndus||w.snd,svg:art(w.pic[0],w.pic[1],[0,0,520,290])}))")
    # 图里引用的零件（art-xx、渐变）一起带上
    d1=p.js('''(()=>{const got=new Map,scan=h=>{for(const m of h.matchAll(/url\\(["']?#([^"')]+)|href="#([^"]+)"/g))add(m[1]||m[2])},add=i=>{if(got.has(i))return;const e=document.getElementById(i);if(!e){got.set(i,null);return}got.set(i,e.outerHTML);scan(e.outerHTML)};
WORDS.forEach(w=>scan(art(w.pic[0],w.pic[1],[0,0,520,290])));const miss=[...got].filter(x=>!x[1]).map(x=>x[0]);
const keep=[...got.keys()].filter(i=>got.get(i)&&!document.getElementById(i).parentElement.closest([...got.keys()].filter(j=>j!==i&&got.get(j)).map(j=>'#'+CSS.escape(j)).join(',')||'nope'));return [Object.fromEntries(keep.map(i=>[i,got.get(i)])),miss,document.querySelector('.ty')?1:0]})()''')
    print('图缺零件',d1[1])
    cm=p.js("document.querySelector('.vty .cm').outerHTML"); p.close()
    # 两课的图里有重名的零件，名字前面加上 A、B 分开
    own=lambda h:re.sub(r'(\bid="|href="#|url\(["\']?#)',lambda m:m[1]+P+'-',h)
    for k,v in d1[0].items(): defs[P+k]=own(v)
    for w in w1: w['svg']=own(w['svg'])
    for w in w1: w['part']=P
    W+=w1
# 点哪个字母就读哪个音。写法：字母[:用哪个单音]/英式音标[/美式音标[/美式用的单音]]；音标连起来就是课本上的整个音标
SP={'has':'h/h a/æ s:z/z','long':'l/l o/ɒ/ɔː/aw ng/ŋ','body':'b/ˈb o/ɒ/ɑː/ar d/d y/i','short':'sh/ʃ or/ɔː/ɔːr t/t','leg':'l/l e/e g/g','right':'r/r igh/aɪ t/t','fat':'f/f a/æ t/t','thin':'th/θ i/ɪ n/n','slow':'s/s l/l ow/əʊ/oʊ','love':'l/l o:u/ʌ ve:v/v','tail':'t/t ai/eɪ l/l',
'her':'h/h er/ɜː(r)/ɜːr','gift':'g/g i/ɪ f/f t/t','picture':'p/ˈp i/ɪ c:k/k ture/tʃə(r)/tʃər','card':'c:k/k ar/ɑː/ɑːr d/d','sing':'s/s i/ɪ ng/ŋ','dance':'d/d a:ar/ɑː/æ/a n/n ce:s/s','face':'f/f a:ai/eɪ ce:s/s','all':'a:aw/ɔː ll:l/l','so':'s/s o:ow/əʊ/oʊ','talk':'t/t al:aw/ɔː k/k','song':'s/s o/ɒ/ɔː/aw ng/ŋ','or':'or/ɔː(r)/ɔːr','much':'m/m u/ʌ ch/tʃ'}
def snd(x):   # t 不在 34 个定稿里，先用 fat 样音的 t
    x='参考发音_fat对比/草莓t.wav' if x=='t' else f'录音_单音定稿/{x}.wav'; assert os.path.exists(H+x),x; return x
# 词性：课本单词表没有，按课文里的用法标（kevin 2026-12-28 同意）。意思照课本第 80～81 页，括号里的说明也写全
POS={'n.':'body leg tail gift picture card face song','v.':'has love sing dance talk','adj.':'long short right fat thin slow','adv.':'so','conj.':'or','pron.':'her all much'}
FULL={'has':'（have 的第三人称单数形式）具有（某种外表、特性或特征）','long':'（长度或距离）长的','right':'（意见或判断）准确，确切，恰当','sing':'唱（歌）；演唱','so':'（表示大小或数量）这么，那么','talk':'（用某种语言）讲，说；说话'}
for w in W:
    w['pos'],=[p for p,x in POS.items() if w['w'] in x.split()]
    x=FULL.get(w['w'],w['cn']).replace('（歌）','〔歌〕'); m=re.match(r'(（.+?）)?([^（）]+)(（.+?）)?$',x); assert m,x   # 字、括号、先后都照课本单词表：主要意思一行大字，课本写在前面的括号说明放上面一行小字，写在后面的放下面一行
    w['full']=w['cn']=m[2].replace('〔歌〕','（歌）'); w['pre'],w['note']=[f'<small>{n}</small>' if n else '' for n in (m[1],m[3])]
# 2026-12-28 家长让去掉句子，页面不放了；这里和录音留着，以后要加回来看 备份/20261228_单词卡去句子前/。句子都是课本原句：录音文件|英语（*要学的词*）|中文。录音是草莓，在 录音_单词卡句子/
ST={'has':'has|It *has* a long tail and big ears.|它有长长的尾巴和大大的耳朵。','long':'long|His tail is *long*.|它的尾巴很长。','body':'body|It has a long *body*.|它的身体长长的。','short':'short|His legs are *short*.|它的腿短短的。','leg':'leg|It has short *legs*.|它的腿短短的。','right':"right|Yes, that's *right*.|对，没错。",'fat':"fat|He's old and *fat*.|它又老又胖。",'thin':"thin|It's *thin*.|它很瘦。",'slow':"slow|It's *slow*.|它走得很慢。",'love':'love|I *love* my rabbit.|我爱我的兔子。','tail':'tail|It has long ears and a short *tail*.|它耳朵长，尾巴短。',
'her':'her|I often make *her* gifts.|我常常给她做礼物。','gift':'her|I often make her *gifts*.|我常常给她做礼物。','picture':"picture|Let's draw a *picture*.|我们来画一幅画吧。",'card':"card|Let's make a *card*.|我们来做一张贺卡吧。",'sing':"sing|Let's *sing* and dance.|我们来唱歌跳舞吧。",'dance':'dance|*Dance* together.|一起跳舞。','face':'face|Our mouth, *face* and body can all “talk”.|我们的嘴巴、脸和身体都会“说话”。','all':'all|We *all* like to smile.|我们都喜欢笑。','so':'so|A smile can say *so* much!|一个微笑能说出这么多！','talk':'talk|We *talk*.|我们说话。','song':'song|Sing a *song*.|唱一首歌。','or':'or|We sing songs *or* dance.|我们唱歌或者跳舞。','much':'so|A smile can say so *much*!|一个微笑能说出这么多！'}
# 句子里属于 24 个词的，可以点开它的卡片；复数写在 PL。正在学的词（带 *）不用跳
PL={'legs':'leg','gifts':'gift','songs':'song','pictures':'picture','cards':'card'}; ALL={w['w'] for w in W}
def link(e):
    f=lambda m:m[0] if m[0][0]=='*' or (k:=PL.get(m[0].lower(),m[0].lower())) not in ALL else f'<u data-w="{k}" role="button" tabindex="0">{m[0]}</u>'
    return re.sub(r"\*.+?\*|[A-Za-z']+",f,e)
for w in W:
    o=[]
    for x in SP[w['w']].split():
        x=x.split('/'); l,_,k=x[0].partition(':'); k=k or l; uk=x[1]; us=x[2] if len(x)>2 else uk; o.append([l,uk,snd(k),us,snd(x[3] if len(x)>3 else k)])
    g=lambda t:t.replace('ɡ','g')
    assert ''.join(x[0] for x in o)==w['w'] and ''.join(x[1] for x in o)==g(w['py']) and ''.join(x[3] for x in o)==g(w['pyus']),(w['w'],w['py'],w['pyus'],o)
    # 单音和整词同一次录，口音一致（家长 2026-12-28 选“新的 1”）。34 个旧单音留着，不在这里用
    N='录音_连读定稿/剪开/'+w['w']; w['sp']=[[x[0],x[1],('录音_连读定稿/剪开/all.wav' if w['w']=='tail' else '录音_词尾l/甲.wav') if x[1]=='l' and i and i==len(o)-1 else f'录音_连读定稿/剪开/{x[1]}_统一.wav' if x[1] in ('l','r') else N+'_3衣.wav' if w['w']=='body' and i==3 else f'{N}_{i}.wav'] for i,x in enumerate(o)]   # 词头的 l 用 love 里那条；词尾的 l（tail、all）tail 的 l 用整词 all 的录音，all 的 l 用甲（家长 12-28 选），不发“乐”；r 用定稿那条（家长 12-28 定：单音要和整词里的一样）
    w['snd']=N+'.wav'; w.pop('sndus',0)
    assert all(os.path.exists(H+x) for x in [w['snd']]+[y[2] for y in w['sp']]),w['w']
t=open(H+'做页面/单词卡片.html',encoding='utf-8').read()
t=t.replace('@REC@',open(H+'做页面/单词记录.js',encoding='utf-8').read()).replace('@TEST@',open(H+'做页面/单词测试.js',encoding='utf-8').read()).replace('@CM@',cm).replace('@DEFS@',''.join(defs.values())).replace('@WORDS@',json.dumps(W,ensure_ascii=False).replace('</','<\\/'))
open(H+'英语_单词.html','w',encoding='utf-8').write(t); print(len(W),'张',len(t)//1024,'KB')
