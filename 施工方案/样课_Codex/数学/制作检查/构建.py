from pathlib import Path
import re,json
write=lambda name,src:Path('..',name).write_text(src)
folder=Path('../../../数学下一课')
draft=(folder/'口算除法_第1课_定稿.md').read_text()
course=(folder/'录音清单_给Gemini.txt').read_text()
voices=re.findall(r'^A(\d+)（(.*?)）：(.+)$',course,re.M)
audio=json.loads(Path('实测.json').read_text())
lines={int(i):s for i,s in re.findall(r'^\| A(\d+) \| .*? \| (.*?) \|',draft,re.M)}
lines.update({int(i):s for i,s in re.findall(r'（A(4[2-9])）[：*]+(.+)$',draft,re.M)})
ex=[]
for expr,ans,i,s in re.findall(r'^\| \d+ \| `(.*?)` \| \*\*(\d+)\*\* .*?（A(\d+)）(.*?) \|$',draft,re.M):
 a,b=map(int,re.findall(r'\d+',expr));assert a==int(ans)*b and a/b==int(ans) and int(i)==50+len(ex)
 ex.append([expr,ans]); lines[int(i)]=s
questions=[]
for q,o in re.findall(r'题干\*\*：(.+)\n.*\n> - \*\*选项\*\*：(.+)',draft):
 a,b=map(int,re.findall(r'\d+',q));opts=o.replace('**','').split(' ／ '); key=re.search(r'\*\*(\d+)\*\*',o)[1]
 assert int(key)*b==a and opts.count(key)==1
 questions.append([q,opts,key])
assert len(lines)==len(voices)==len(audio)==63 and len(ex)==14 and len(questions)==2
bad={34:'约 1.5 秒，“一道”听成“一刀”，量词应读 dào。',43:'约 4.2 秒，后半句“四除以二”的“四”听成 sī，“二”也不够清楚。',47:'约 5.6 秒，末尾“七十”的“七”听似“亲”，和前面的“七个十”不一致。',48:'约 8.3 秒，“看成”听成“看重（chóng）”，应读 kàn chéng。'}
doubt={1:'“汤圆”的“圆”听感偏去声，请复听名字。',8:'4.99 秒附近“就是六捆”的“就”起音含混，像“又”或“丢”。六捆、六个十清楚。',10:'“一捆一捆”的“一”听似平调，需确认变调 yì。',19:'“整捆”的“整”听似 zhǒng，难以确定。零散听作 sǎn。',28:'第一处“一块”有儿化音，第二处没有，是否接受请复听。'}
good=[n for n in range(1,64) if n not in bad and n not in doubt]
names=lambda ids:'、'.join('A%02d'%n for n in ids)
doc=['# 《口算除法》第 1 课录音核对','63 个 MP3 均已逐条听过并与录音清单对照。另把各句尾部连同静音复听，未听出明确的截头、断尾或整句遗漏。下表是听辨意见，音色只按老师和女孩角色区分，不能由声音确认生成时的模型设置。','## 合格（%d 句）'%len(good),names(good)]
for hdr,issues in [('要重录',bad),('听不准',doubt)]:
 doc+=['## %s（%d 句）'%(hdr,len(issues)),'\n'.join('- A%02d　%s'%p for p in issues.items())]
doc+=['## 逐句记录','每 10 毫秒测一次均方能量，超过 −46 dBFS 计作有声。首尾是首、末有声窗口外的时间，含解码填充，不能单凭它判断吞字。时长为本机解码长度。音量列为有声段 RMS 和全句峰值（dBFS）。A01～A63 有声段 −16.2 至 −14.8，邻近样板数学新录 s01～s05 的 −15.1 至 −14.0。最高峰 −0.56，没有数字削顶，未改原音。完整的句内停顿见 制作检查/实测.json，gaps 为低于阈值至少 0.10 秒的起止时间。','|编号|应读原文及角色|秒|音量 / 峰值|首 / 尾（毫秒）|听辨|\n|---|---|---:|---:|---:|---|']
data=[None]
for i,role,s in voices:
 t=audio['A'+i];n=int(i);assert n==len(data)
 assert ('饺子' in role)==(n in (7,18,28))
 doc[-1]+=f"\n|A{i}|{role}　{s}|{t['d']:.3f}|{t['r']} / {t['pk']}|{t['head']} / {t['tail']}|"+('要重录' if n in bad else '听不准' if n in doubt else '合格')+'|'
 data.append(dict(s=lines[n],d=t['d'],lip=t['lip'],j='饺子' in role))
# 补录只覆盖通过复听的八条。原录音核对表保留首轮记录。
retakes=json.loads(Path('补录实测.json').read_text())
for n in (1,8,10,19,34,43,47,48):
 t=retakes[f'A{n:02d}']
 data[n].update(d=t['d'],lip=t['lip'],retake=True)
write('录音核对.md','\n\n'.join(doc)+'\n')
write('补录清单_给Gemini.txt','''数学《口算除法》第 1 课补录（4 句，待 Claude 审核）
【角色和声音】
汤圆老师 Zephyr，明亮温柔，给三年级孩子讲课。参考项目内 数学新录/s02.mp3。
【录音要求】
每句单独一个 mp3，文件名就是编号。请在本清单所在目录的“补录”子目录存放，不覆盖原件。
只念冒号后面的原文，不念编号和角色名，不增减文字，不加开场声。慢一点，数字清楚，音量一致，保留句首句尾。
先录 A34 一句给 kevin 试听，同意后再录其余。补录目录已有的编号跳过，中断从缺的继续。只录音，不改其他文件。
【容易读错的字】
一道 yí dào。四 sì，二 èr。七十 qī shí。看成 kàn chéng，两个百 liǎng gè bǎi，二百八十 èr bǎi bā shí。
【句子】
'''+''.join('A%s（%s）：%s\n'%(i,r,s) for i,r,s in voices if int(i) in bad))
ref=Path('../../../../shikan-shuxue-shipin.html').read_text().splitlines()
def take(a,b=None):return '\n'.join(ref[a-1:b or a])
assert 'const ty =' in take(2674) and 'vtopb' in take(9801)
css='\n'.join(take(*p) for p in [(17,19),(218,239),(300,310),(315,),(468,),(581,582),(685,714),(725,729)])
icons='const I={'+take(6408,6409)+take(6412)+'};'
ty=take(2674,2695).split('`',1)[1].split('`')[0]
def teacher(id,face):
 return ty.replace('${id}',id).replace('${face}',face).replace('<ellipse cx="180"','<g class="wave"><ellipse cx="180"').replace('<ellipse cx="20"','</g><ellipse cx="20"')
jiao=take(8851).split('`')[1].replace('${n}','1').replace('<g class="jz-m">','<path class="rest" d="M89 146Q100 154 111 146" stroke="#2b2622" stroke-width="4" fill="none" stroke-linecap="round"/><g class="jz-m">').replace('<ellipse cx="183"','<ellipse class="point" cx="183"')
jiao=jiao.replace('<g class="e-n">','<g class="brows" fill="none" stroke="#382921" stroke-width="3.4" stroke-linecap="round"><path d="M65 103l15-6M120 97l15 6"/></g><g class="e-n">').replace('<ellipse cx="17"','<ellipse class="left-hand" cx="17"')
html=take(9799,9803).split('`',1)[1].replace("${st.src === 'kx1-l2' ? 'yw ph2' : u.subj}",'sx')
html=html.replace("${F.ty('v' + Date.now())}",teacher('v','smile')+'</div><div class="girl">'+jiao).replace("${F.ty('c' + Date.now(), 'happy')}",teacher('c','happy'))
html=html.replace('${esc(st.name || l.title)}','口算除法').replace('${esc(st.name || stTitle(l, st))}','口算除法').replace('${mins}','5')
html=re.sub(r"\$\{\[\.\.\.new Set.*?\}",'例 1 · 例 2 · 例 3 · 小结',html)
for key in ['play','back']:html=html.replace('${I.'+key+'}',re.search(key+": '(.*?)'",icons)[1])
assert '${' not in html
html+='</div>'
payload='const D='+json.dumps(data,ensure_ascii=False)+',EX='+json.dumps(ex,ensure_ascii=False)+',Q='+json.dumps(questions,ensure_ascii=False)+';'
src=Path('外壳.html').read_text().replace('<!--player-->',html).replace('/*base*/',css).replace('/*data*/',icons+take(9726)+payload).replace('/*draw*/',Path('分镜.js').read_text()).replace('/*player*/',Path('播放.js').read_text())
write('数学口算除法第1课_Codex.html',src)
print(len(src),sum(t['d'] for t in data[1:42]))
