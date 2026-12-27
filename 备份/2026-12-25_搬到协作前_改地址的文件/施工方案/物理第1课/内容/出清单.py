# 从 after1.py 生成录音清单和课后内容预览
import html,after1 as A
D='/Users/yulan/测试/三下预习/施工方案/物理第1课/'; R=A.REC; N=len(R); J=[r for r in R if r[2]=='j']
t=f'''物理第 1 课《水分子的变身》录音清单（视频和课后合在一起，共 {N} 句）

【录音要求】
1. 只有两个声音。每句括号里写了用哪个：
   汤圆 Zephyr（{N-len(J)} 句）：明亮温柔的老师声音。
   饺子 Leda（{len(J)} 句）：年轻活泼的小女孩声音。
2. 每句单独存一个 mp3，文件名就是编号，例如 a01.mp3、a100.mp3，全部放进这个文件夹：
   {D}录音/
3. 只念冒号后面的句子。不念编号，不念括号里的字，不改字，不加字，不漏字。开头不要多出“诶、嗯、啊”这样的声音。
4. {R[0][0]} 到 {R[-1][0]} 一次录完，中间不用停下来等。中途断了，就从还没有的编号接着录。
5. 所有句子一样响。短句也要正常大声，不能变成很轻的声音。
6. 语速稍慢，像给三年级孩子讲课。读题时，A、B、C 前面都停一下。带问号的用提问语气。“答对啦”高兴一点。提示做错的句子要温和，不要责怪。
7. 只录音。不要改任何网页、清单和其他文件，不要动“物理第1课新录”和“物理第2课新录”。

【容易读错的字】
还没 hái méi　几度 jǐ dù　沸腾 fèi téng　水蒸气 shuǐ zhēng qì　倒进 dào jìn　晾 liàng　哈一口气 hā　散开 sàn kāi　重要：a11、a53 的“倒进”读 dào。
“为什么”的为读 wèi。“空杯子”的空读 kōng。“少掉的水”的少读 shǎo。“弄清、种样子”的种读 zhǒng。“挨着”的挨读 āi。

【录完请自己检查】
- 文件夹里正好 {N} 个 mp3，编号没有缺、没有重复。
- 每个文件都能播放，没有空的，没有声音特别小的。

【句子】
'''.replace('“弄清、种样子”的种','“几种、一种”的种')
g=''
for i,k,w,_,s in R:
    if k!=g: g=k; t+=f'\n{k}\n'
    t+=f"{i}（{'汤圆 Zephyr' if w=='t' else '饺子 Leda'}）：{s}\n"
open(D+'2_录音清单_给Gemini.txt','w',encoding='utf-8').write(t)
e=html.escape; S=A.SAYS; L='ABC'; hi=lambda s:e(s).replace('【','<mark>').replace('】','</mark>')
P=dict(three='桌上并排：一整块冰，一杯水，一个盖着盖子、看起来空空的透明瓶子（里面是水蒸气）',pour='方杯子里的水往圆杯子里倒，圆杯子上一个问号',mols='三个圆镜并排，标 1 号、2 号、3 号：到处乱飞、挤在一起、手拉手排整齐',less='透明水壶，虚线标“原来的水”，水只剩一半，壶嘴冒白气，问号',boil='水咕嘟咕嘟翻滚，温度计的读数用问号挡住',breath='汤圆对着冷玻璃窗哈气，玻璃上白白的一片')
C=dict(ice='冰块，点开答案后圆镜里出现手拉手的水分子',water='杯子歪一歪，水面跟着动，点开后圆镜里出现滑来滑去的水分子',gas='盖着盖子的透明瓶子，点开后小圆点到处乱飞',same='冰、水、空瓶子并排，点开后三样上面都出现同样的水分子',temp='大温度计，两处用问号挡住，点开后标出 0℃ 和 100℃',fog='壶嘴放大，点开后标出“水蒸气，看不见”和“小水滴，看得见”')
h=f'<p>三个实验、6 道小测、6 张知识卡和 1 张总结。全部由汤圆念，共 {sum(r[1] not in ("视频","视频里的小题") for r in R)} 句。</p>'
def lab(n,name,q,steps,keys,lq):
    o=f'<h2>实验{n}　{name}</h2><p><b>要弄明白的事：</b>{q}</p><ol>'+''.join(f'<li>{x}</li>' for x in steps)+'</ol><p><b>汤圆说的话</b></p><ul>'+''.join(f'<li>{e(v)}</li>' for k,v in S.items() if k[0]==keys)+'</ul>'
    for k,op,a,y,w in A.LABQ[lq]: o+=f'<div class="q"><b>做完后问：{e(S[k])}</b><p>'+'　'.join(('✓ ' if i==a else '')+e(x) for i,x in enumerate(op))+f'</p><p>答错提示：{e(S[w])}</p><p>答对讲解：{e(S[y])}</p></div>'
    return o
h+=lab('一','变一变','温度变了，水会怎么变？',['把冰块拖进杯子，右边圆镜里看到 12 个水分子手拉手','点炉子开火，温度升到 0℃ 停住，冰慢慢化，水分子松开','水越来越热，水分子越动越快','到 100℃，水翻滚，水分子一个一个飞走，水变少','点炉子关火'],'v','vary')
h+=lab('二','装一装','冰、水、水蒸气，谁有自己的形状？',['冰块先进方盒子，再进圆盒子，然后选“有”或“没有”','水也这样试一次，看水变方、变圆','水蒸气也这样试一次，小圆点散满整个盒子','三样的结果记在一张表里'],'z','fill')
h+=lab('三','找一找','水蒸气在哪里，白气在哪里？',['把超级放大镜拖到水里，看到挤在一起的水分子，选“水”','拖到紧挨壶嘴的地方，看到到处乱飞的水分子，选“水蒸气”','拖到外面白白的地方，看到一颗一颗的小水滴，选“小水滴”','点炉子关火，看白气慢慢不见'],'b','find')
h+='<h2>生活小测</h2>'
for i,q in enumerate(A.QS): h+=f'<div class="q"><b>{i+1}. {e(q["q"])}</b><p>'+'　'.join(('✓ ' if j==q['a'] else '')+L[j]+'. '+e(x) for j,x in enumerate(q['o']))+f'</p><p class="pic">图：{P[q["ph"]]}</p><p>答错提示：{e(q["h"])}</p><p>讲解：{e(q["ex"])}</p></div>'
h+='<h2>知识卡</h2>'
for i,c in enumerate(A.CARDS):
    if c.get('rows'): h+=f'<div class="q"><b>总结卡：{c["q"]}</b><ul>'+''.join(f'<li><b>{a}</b>：{b}。标签：{k.replace("|","、")}</li>' for _,a,b,k,_ in c['rows'])+'</ul></div>'
    else: h+=f'<div class="q"><b>{i+1}. {e(c["q"])}</b><p>答案：<b>{e(c["k"])}</b>。{hi(c["s"])}</p><p class="pic">图：{C[c["p"]]}</p></div>'
css='body{margin:0;background:#faf8f3;color:#3b2f26;font:18px/1.7 -apple-system,"PingFang SC","Microsoft YaHei",sans-serif}main{max-width:900px;margin:auto;padding:28px 20px 80px}h1{font-size:30px}h2{margin-top:40px;font-size:24px;color:#2f7d72}.q{background:#fff;border:1px solid #e3dccd;border-radius:14px;padding:14px 18px;margin:12px 0}.q p{margin:6px 0}.pic{color:#75685a}mark{background:#fde68a}'
open(D+'课后内容预览.html','w',encoding='utf-8').write(f'<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>物理第1课 课后内容</title><style>{css}</style><main><h1>物理第 1 课课后内容</h1>{h}</main></html>')
print(N,len(J))
