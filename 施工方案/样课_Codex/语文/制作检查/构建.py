from pathlib import Path
import re,json
folder=Path('../../../样课_配音')
draft=(folder/'荷花_讲稿定稿.md').read_text()
script=re.findall(r'^\| (H\d+) \| (?:\*\*.*?\*\* )?(.*?) \|',draft,re.M)
assert script==re.findall(r'^(H\d+)：(.+)$',(folder/'荷花录音清单.txt').read_text(),re.M)[-57:] and len(script)==57
audio=json.loads(Path('实测.json').read_text())
lines=Path('节拍.txt').read_text().splitlines()
data=[None]
for n,(id,s) in enumerate(script,1):
 a=audio[id]
 cues={0:a['head']/1000}
 m=lines[n-1].split()
 assert int(m[0])==n
 start=0
 for item in m[1:]:
  key,t=re.match('([^0-9.]+)([0-9.]+)',item).groups()
  start=s.index(key,start)
  cues[start]=float(t)
  start+=1
 cues[len(s)]=a['d']-a['tail']/1000
 c=[]
 for (i,t),(j,end) in zip(list(cues.items()),list(cues.items())[1:]):
  assert end>t,(id,t,end)
  v=next((x for x,y in a['gaps'] if abs(y-end)<.025 and x>t),end)
  count=sum(x.isalnum() for x in s[i:j]);k=0
  for x in s[i:j]:
   c.append(round(t+(v-t)*min(k,max(0,count-.5))/max(1,count),3))
   k+=int(x.isalnum())
 data.append(dict(s=s,d=a['d'],lip=a['lip'],c=c))
ref=Path('../../../../新界面预览/index.html').read_text().splitlines()
def take(a,b=None):return '\n'.join(ref[a-1:b or a])
css='\n'.join(take(*p) for p in [(14,19),(215,234),(297,300),(303,307),(578,580),(682,710),(723,726)])
css=css.replace(' .vbot{padding-inline:14px}', '@media(max-width:600px){ .vbot{padding-inline:14px}')
icons='const I={'+take(6399,6400)+take(6403)+'};'
ty=take(2671,2692).split('`',1)[1].split('`')[0]
def teacher(id,face):
 return ty.replace('${id}',id).replace('${face}',face).replace('<ellipse cx="180"','<g class="wave"><ellipse cx="180"').replace('<ellipse cx="20"','</g><ellipse cx="20"')
html=take(9789,9793).split('`',1)[1].replace("${st.src === 'kx1-l2' ? 'yw ph2' : u.subj}",'yw')
html=html.replace("${F.ty('v' + Date.now())}",teacher('v','smile')).replace("${F.ty('c' + Date.now(), 'happy')}",teacher('c','happy'))
html=html.replace('${esc(st.name || l.title)}','荷花').replace('${esc(st.name || stTitle(l, st))}','荷花').replace('${mins}','12')
html=re.sub(r"\$\{\[\.\.\.new Set.*?\}",'会认字 · 读课文 · 形近字 · 小结',html)
for key in ['play','back']:html=html.replace('${I.'+key+'}',re.search(key+": '(.*?)'",icons)[1])
assert '${' not in html and 'vstage' in html
payload='const D='+json.dumps(data,ensure_ascii=False)+';'
src=Path('外壳.html').read_text().replace('<!--player-->',html+'</div>').replace('/*base*/',css).replace('/*app*/','\n'.join([icons,take(9716),payload]+[Path(x+'.js').read_text() for x in ['淡彩','分镜','分镜下','播放']]))
Path('../语文荷花_Codex.html').write_text(src)
print(len(src))
