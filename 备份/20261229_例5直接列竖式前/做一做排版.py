"""只重排五页主课的做题卡。先核对原件，五页均通过再写入。"""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BACKUP = ROOT.parents[2] / '备份' / '20261227_做一做排版前'
NAMES = ('笔算除法1', '笔算除法2', '笔算除法3', '整理和复习', '解决问题1')

# 沿用练习三的题号、听题、答题框、操作和翻题栏样式。
CSS = r"""
#work.tasks{display:block;padding:14px clamp(9px,2vw,24px);color:#23486f}
#work.tasks button{min-width:44px;min-height:44px;touch-action:manipulation}
#work.tasks .tabs{display:flex;gap:5px;flex-wrap:wrap;margin:10px auto;color:var(--ink)}
#work.tasks .tabs button{padding:5px 9px}
#work.tasks .tabs small{font-size:16px;margin:0 3px}
#work.tasks .tabs .on{color:white}
#work.tasks .spread{gap:6px}
#work.tasks #page{margin-left:auto}
#work.tasks .series{font-size:15px;min-height:32px;padding:4px 11px;color:#496786}
#work.tasks #question{margin:8px auto;font-size:clamp(19px,2.4vw,25px);font-weight:600;line-height:1.45;text-wrap:pretty}
#work.tasks #explain,#work.tasks #act{display:inline;font:inherit;margin:0;vertical-align:middle}
#work.tasks #act button{margin-left:10px;font-size:16px;padding:5px 12px;color:#1766d6;vertical-align:middle}
#work.tasks #sheet{font:500 28px/1.35 var(--ui);color:#23486f;max-width:966px;margin:10px auto 14px}
#work.tasks .answers{gap:12px;align-items:center}
#work.tasks .response,#work.tasks .written{min-width:0;padding:8px 10px;border-radius:16px}
#work.tasks .response{gap:7px}
#work.tasks .response label{max-width:100%;overflow-wrap:anywhere}
#work.tasks #sheet input{font-size:26px;width:3.05em;margin:0 4px;padding:4px 2px;vertical-align:middle;border-radius:10px}
#work.tasks #sheet textarea{font-size:21px;line-height:1.4;border-radius:12px;padding:7px 12px}
#work.tasks .response.wide label{font-size:21px}
#work.tasks #sheet button{font-size:21px;border-radius:13px;padding:5px 12px}
#work.tasks .solution:not(:empty){font-size:17px;line-height:1.35;overflow-wrap:anywhere}
#work.tasks .result{font-size:18px;margin:8px auto;color:#35526b}
#work.tasks #controls{color:var(--ink);gap:8px}
#work.tasks #controls button{padding:9px clamp(10px,2vw,24px);font-size:clamp(16px,2.3vw,20px)}
#controls .check{color:#0759bd;background:#e9f3ff;border-color:#99c7fa}
#work.tasks footer{color:var(--ink)}
#work.tasks .places{display:grid;grid-template-columns:1fr 1fr;gap:4px;width:100%;max-width:177px}
#work.tasks .places .choices{display:grid;grid-template-columns:1fr 1fr;grid-column:1/-1}
#work.tasks .places .choices button:first-child{order:2}
#work.tasks .places .digitsRow{display:flex;grid-column:1/-1;align-items:center;justify-content:center;font-size:28px}
#work.tasks .digitsRow strong{border-left:2px solid;border-top:2px solid;border-bottom-left-radius:10px;display:flex;margin-left:5px;font-weight:500}
#work.tasks .digitsRow span{min-width:1.35em;padding:3px 0}
#work.tasks .digitsRow .pointed{color:#0759bd;background:#d5eafe;border-radius:7px}
#work.tasks .written span{font-size:26px;width:39px;height:39px}
#work.tasks #sheet .written input{width:35px;height:35px;padding:0;margin:0;border-radius:7px}
#work.tasks .written .solution{max-width:190px}
@media(max-width:640px){
 body:has(#work.tasks:not([hidden])) main{width:calc(100% - 16px)}
 #work.tasks{padding:10px 8px}
 #work.tasks h2{font-size:19px}
 #work.tasks #page,#work.tasks .tabs small{font-size:14px}
 #work.tasks .tabs{gap:4px}
 #work.tasks .tabs button{min-width:38px;min-height:40px;font-size:17px;padding:4px 6px}
 #work.tasks .tabs:has(button:nth-child(5)) button{font-size:15px;padding-inline:4px}
 #work.tasks .series{min-height:32px;font-size:13px;padding:4px 7px}
 #work.tasks #sheet{font-size:20px}
 #work.tasks .response,#work.tasks .written{padding:6px 3px}
 #work.tasks #sheet input{font-size:20px;width:2.86em;margin:0 2px}
 #work.tasks #sheet button{font-size:18px;min-width:38px;padding:5px 8px}
 #work.tasks .written span{width:31px;height:35px;font-size:22px}
 #work.tasks #sheet .written input{width:29px;height:32px}
 #work.tasks .response.wide label,#work.tasks #sheet textarea{font-size:18px}
 #work.tasks #controls button{padding:8px 12px}
 #work.tasks #sheet .places button{font-size:17px;padding:4px}
 #work.tasks .places .digitsRow{font-size:23px}
 #work.tasks .spread:first-child{flex-wrap:wrap}
}
#work.tasks .columns{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));align-items:start}
#work.tasks .columns .response{font-size:26px;padding-inline:4px}
#work.tasks .stack{display:grid;gap:6px;min-width:0}
#work.tasks .division{display:grid;grid-template-columns:auto auto;align-items:center;justify-content:center;gap:4px}
#work.tasks .division label{grid-column:2}
#work.tasks .division strong{font-weight:500;letter-spacing:.23em;padding-left:.2em;border-top:2px solid #284465}
#work.tasks #sheet .clips{font-size:18px;gap:6px}
#work.tasks #sheet .clips button{min-height:38px;font-size:17px;padding:4px 10px}
#work.tasks .addition{grid-column:1/-1}
#work.tasks .art{display:block;width:96%;height:auto;margin:0 auto 10px;pointer-events:none;font-family:"Kaiti SC",STKaiti,KaiTi,system-ui}
#work.tasks .story{display:grid;grid-template-columns:auto 1fr}
#work.tasks .story .wide label{display:flex;align-items:center;justify-content:center;gap:10px}
#work.tasks #sheet .story textarea{flex:1;min-width:0;margin:0;height:64px;font-size:26px}
#work.tasks .horizontal{display:block;border-radius:14px;background:#f1f7ff;padding:12px 4px}
#work.tasks #sheet .switch{font-size:17px;margin:0 auto 8px;min-height:38px;color:#1766d6}
@media(max-width:1000px){
 #work.tasks .answers{gap:7px}
 #work.tasks .columns .response{font-size:21px}
 #work.tasks #sheet .columns:has(.addition) input{width:2.2em;font-size:21px;margin-inline:2px}
 #work.tasks .written{padding-inline:3px}
 #work.tasks .written span{width:32px;height:35px;font-size:22px}
 #work.tasks #sheet .written input{width:30px;height:32px}
 #work.tasks .choices{gap:4px}
 #work.tasks #sheet .places button{padding-inline:3px;font-size:17px}
 #work.tasks .story{grid-template-columns:1fr;justify-items:center}
 #work.tasks .story .wide label{flex-wrap:wrap}
 #work.tasks #sheet .story textarea{font-size:21px}
 #work.tasks .art{width:100%}
}
@media(max-width:780px){
 #work.tasks .columns{grid-template-columns:repeat(2,minmax(0,1fr))}
 #work.tasks .horizontal{font-size:21px}
 #work.tasks .story .wide label{display:block}
 #work.tasks #sheet .story textarea{margin-top:4px}
 #work.tasks .columns .response{font-size:19px}
 #work.tasks .addition .choices{display:grid;grid-template-columns:1fr 1fr}
}
@media(max-width:335px){
 #work.tasks .columns{grid-template-columns:1fr}
}
@media(min-width:1001px) and (max-height:820px){
 #work.tasks{padding-block:10px;margin-bottom:0}
 #work.tasks .tabs{margin:6px auto}
 #work.tasks #question{margin:5px auto}
 #work.tasks #sheet{margin:7px auto 10px}
 #work.tasks footer{margin-top:9px;padding-top:8px}
 #work.tasks footer button{padding-block:8px}
 #work.tasks #sheet:has(.art):has(.result:not(:empty)){display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:6px}
 #work.tasks .art{max-height:313px;grid-column:1/-1;margin-bottom:4px}
 #work.tasks .art+.answers .solution{flex-basis:auto}
 #work.tasks .art+.answers .response{padding-block:5px}
 #work.tasks .art+.story .response:not(.wide){max-width:320px}
 #work.tasks .art~.result{max-width:180px;font-size:16px;margin:0}
 #work.tasks .art+.story .wide{gap:1px}
 #work.tasks .art+.story .wide .solution{font-size:16px}
 #work.tasks #sheet .story:has(.solution:not(:empty)) textarea{height:48px;padding-block:3px}
 #work.tasks #sheet .story textarea::placeholder{font-size:19px}
 #work.tasks .written span{height:37px}
 #work.tasks #sheet .written input{height:33px}
}
@media(min-width:810px) and (max-height:500px) and (orientation:landscape){
 #work.tasks #question{font-size:20px;margin:5px auto}
 #work.tasks .tabs button{min-width:36px;min-height:38px;font-size:17px}
 #work.tasks>.spread:first-child{justify-content:space-between}
}
"""

# 只移动原有节点，输入、选项、草稿、参考答案与检查函数仍用原题的闭包。
COLUMNS = r"""
 const items=[...list.children];
 list.classList.add('columns');
"""

MIXED = r"""
 // 前两道填完整竖式，后两道把原来的得数框放在商的位置。
 list.replaceChildren(items[0],items[1]);
 for(let j=2;j<data.length;){
  const box=make(list,'div','stack'),item=items[j];
  const [num,div]=data[j++][0].split('＝')[0].split('÷');
  const label=item.querySelector('label'),calc=make(item,'div','division');
  label.replaceChildren(label.querySelector('input'));calc.append(label);
  make(calc,'span','',div);make(calc,'strong','',num);
  box.append(item);
  if(data[j]?.[0].endsWith(' 的余数')){
   items[j].querySelector('label').firstChild.textContent='余数';
   box.append(items[j++])
  }
 }
"""

PLACES = r"""
 list.replaceChildren();
 for(let j=0;j<data.length;){
  const box=make(list,'div','stack'),choice=items[j],opts=choice.querySelector('.choices');
  const [num,div]=data[j++][0].split(' ')[0].split('÷');
  choice.querySelector('span').remove();
  const places=make(choice,'div','places');places.append(opts);
  const row=make(places,'div','digitsRow',div),digits=make(row,'strong');
  for(const d of num)make(digits,'span','',d);
  function point(){
   [...digits.children].forEach((el,k)=>el.classList.toggle('pointed',k<2&&opts.children[1-k].getAttribute('aria-pressed')==='true'))
  }
  opts.addEventListener('click',point);point();
  items[j].querySelector('label').firstChild.textContent='商';
  box.append(choice,items[j++]);
  if(data[j]?.[0].endsWith(' 的余数')){
   items[j].querySelector('label').firstChild.textContent='余数';
   box.append(items[j++])
  }
 }
"""

ZERO = r"""
 let beforeCheck;
 // 原页面在 work 返回后追加分段讲解按钮，保留它的点击事件与片段范围。
 queueMicrotask(()=>{
  if(!list.isConnected)return;
  const panel=status.nextElementSibling;
  if(!panel)return;
  panel.classList.add('clips');
  panel.querySelectorAll('button').forEach((button,j)=>{
   button.setAttribute('aria-label','看讲解 '+button.textContent);
   button.textContent=n===47?(j?'第3、4道':'第1、2道'):'第'+(j+1)+'道'
  })
 });
 if(n===47){
  // 原选项的值仍为算式，只把可见文字换成所指题号。
  const choice=items[4],group=choice.querySelector('.choices');
  choice.classList.add('addition');
  const numberOptions=()=>[...group.children].forEach((button,i)=>{
   button.textContent='第'+(i+1)+'道';
   button.setAttribute('aria-label',button.textContent+' '+data[4][2][i])
  });
  group.addEventListener('click',numberOptions);numberOptions();
  items.slice(0,4).forEach((el,i)=>el.querySelector('label').prepend('①②③④'[i]+' '))
 }
 if(n===102){
  // 可以对照课本横式，切换时沿用原来的竖式和填写记录。
  const sums=sets[n].map(([v,d])=>make(list,'span','horizontal',v+'÷'+d));
  const switcher=btn('看横式',()=>show(!sums[0].hidden),'switch');
  function show(vertical){
   items.forEach(e=>e.hidden=!vertical);sums.forEach(e=>e.hidden=vertical);
   switcher.textContent=vertical?'看横式':'回到竖式'
  }
  list.before(switcher);show(true);
  beforeCheck=()=>show(true)
 }
"""

# 只取题卡预览中的插图。去掉已在题干显示的文字，保留图上的数量、标签。
ART = r"""
 const preview=document.createElement('div');
 preview.innerHTML=frame(n,0,'preview');
 const art=preview.querySelector('svg');
 art.querySelectorAll(':scope>g[transform*=" -31)"]').forEach(e=>e.remove());
 art.classList.add('art');art.removeAttribute('width');art.removeAttribute('height');
 list.before(art);
"""

CROP = r"""
 const bounds=art.getBBox(),pad=9;
 art.setAttribute('viewBox',[bounds.x-pad,bounds.y-pad,bounds.width+2*pad,bounds.height+2*pad].join(' '));
"""

TREES = r"""
 art.setAttribute('aria-label','96棵树苗');
 [...art.firstElementChild.children].forEach((tree,i)=>{
  tree.setAttribute('transform','translate('+(i%12*101)+' '+(Math.floor(i/12)*48)+') scale(1.30)')
 });
"""

EGGS = r"""
 for(const e of [...art.children]){
  if(e.tagName==='text'&&/[，。？]$/.test(e.textContent))e.remove()
 }
 if(n===14){
  // 两盒并排，仍使用原图中每盒两行的鸡蛋。
  art.innerHTML=put(205,150,carton(),1.65)+put(655,150,carton(),1.65)
 }
 if(n===20){
  art.innerHTML=put(175,125,carton(3),1.25)+put(701,125,carton(),1.25)
   +tag(175,265,'小盒　40 盒',293,false)+tag(701,265,'大盒　？盒',293,false)
 }
 art.setAttribute('aria-label',({14:'两盒鸡蛋',16:'16个鸡蛋和两个空盒',18:'两盒鸡蛋和96个待装的鸡蛋',20:'小盒和大盒'})[n]);
"""

STORY = r"""
 list.classList.add('story');
 list.querySelector('textarea').placeholder='列式，也可以说一说';
 art.setAttribute('aria-label',n===33?'三个方阵，每个方阵5行，每行4人':'6个杯子装1盒，8盒装1箱');
"""


def branch(condition, yes, no=''):
    def indent(code):
        return '\n'.join(' '+line for line in code.strip('\n').splitlines())
    other = 'else{\n'+indent(no)+'\n }' if no else ''
    return '\n if('+condition+'){\n'+indent(yes)+'\n }'+other+'\n'


def layout(name):
    if name == '笔算除法1':
        return branch('n===47', ART+TREES+CROP, COLUMNS+branch('n===23', MIXED))
    if name == '笔算除法2':
        return COLUMNS+branch('n===72', PLACES, MIXED)
    if name == '笔算除法3':
        return COLUMNS+ZERO
    return ART+(EGGS if name == '整理和复习' else STORY)+CROP


CARD = r"""
 const card=$('#work'),expr=$('#expr'),act=$('#act'),explain=$('#explain');
 card.classList.toggle('tasks',!done);
 card.querySelector('.series')?.remove();
 let question=$('#question'),actions=$('#controls');
 if(!question){
  question=document.createElement('div');question.id='question';expr.after(question);
  actions=document.createElement('div');actions.id='controls';actions.className='row';$('#sheet').after(actions)
 }
 question.replaceChildren(explain,act);
 expr.hidden=!done;
 expr.innerHTML=done?frame(b,__duration__,'last'):'';
 if(done)actions.before(act);
"""

ACTIONS = r"""
 actions.replaceChildren();
 if(done){
  act.replaceChildren(btn('再听一遍',()=>launch(),'pri'),btn('再做一次',()=>{drafts.delete(a);work(i)}))
 }else{
  // 听题播放器仍以 #act 的第一个按钮为控制键，字幕和答题节点相互独立。
  act.replaceChildren(btn('听题',()=>{
   if(phase==='voice'||phase==='gap'){
    toggle();act.firstChild.textContent=run?'暂停听题':'继续听';return
   }
   stop();listen(a)
  }));
  actions.append(btn('对答案',check,'check'),btn('重做',()=>{drafts.delete(a);work(i)}),btn('看讲解',()=>launch(),'pri'));
  $('#page').after(btn(series?'结束连看':'从本题连看',()=>{series=!series;if(series)launch();else work(i)},'series'))
 }
"""

def replace_once(source, before, after):
    if source.count(before) != 1:
        raise ValueError('无法唯一定位 '+before[:50])
    return source.replace(before, after)


CSS_START = '/* 做一做排版 */'
CSS_END = '/* 做一做排版完 */'
LAYOUT_START = ' // 做一做布局开始'
LAYOUT_END = ' // 做一做布局结束'


def build(original, name):
    page = replace_once(original, '</style></head>',
                        CSS_START+CSS+CSS_END+'\n</style></head>')
    start, end = page.index('function worksheet('), page.index('let series=')
    sheet = page[start:end]
    hook = '  beforeCheck?.();\n' if name == '笔算除法3' else ''
    sheet = replace_once(sheet, ' return ()=>{\n  clear();',
                         LAYOUT_START+layout(name)+LAYOUT_END+'\n return ()=>{\n'+hook+'  clear();')
    page = page[:start]+sheet+page[end:]
    start, end = page.index('function work('), page.index('function init()')
    work = page[start:end]
    # 四课的原播放器播完后以 work(下一题,true) 回到题卡。连看时接着启动原讲解。
    # 整理和复习已经在播放器内自动接下一题。
    if name != '整理和复习':
        work = replace_once(work, ' stop();quiz=null;',
                            " const follow=series&&push&&mode==='video'&&i===practice+1;\n"
                            " if(!follow)series=false;\n stop();quiz=null;")
        work = replace_once(work, " if(push&&location.hash", " if(push&&!follow&&location.hash")
        work = replace_once(work, " $('#sheet').hidden=done;", " if(follow)return launch();\n $('#sheet').hidden=done;")
    work = replace_once(work, "h2').textContent=lesson.topic", "h2').textContent='课本上的题'")
    duration = 'filmLength(b)' if name == '笔算除法1' else 'D[b].d'
    work = replace_once(work, " $('#expr').innerHTML=frame(done?b:a,done?"+duration+":0,done?'last':'preview');",
                        CARD.replace('__duration__', duration).rstrip())
    work = work[:work.index(' const buttons=done?')]+ACTIONS+work[work.index(" $('#count').textContent="):]
    return page[:start]+work+page[end:]


def protected(page):
    if CSS_START in page:
        page = page[:page.index(CSS_START)]+page[page.index(CSS_END)+len(CSS_END)+1:]
        page = page[:page.index(LAYOUT_START)]+page[page.index(LAYOUT_END)+len(LAYOUT_END)+1:]
        page = page.replace('  beforeCheck?.();\n', '')
    return (page[:page.index('function work(')],
            page[page.index(' let words=lesson.cards'):page.index('\n', page.index(' const launch=(explain=true)'))],
            page[page.index(" $('#count').textContent='已看讲解"):])


def main():
    changes = {}
    for name in NAMES:
        path = ROOT / ('数学_'+name+'.html')
        original = (BACKUP / path.name).read_bytes().decode()
        current = path.read_bytes().decode()
        updated = build(original, name)
        if protected(updated) != protected(original):
            raise ValueError('超出题卡范围 '+path.name)
        if current == updated:
            continue
        if current != original and (CSS_START not in current or protected(current) != protected(original)):
            raise ValueError('页面有其他改动，先核对 '+path.name)
        changes[path] = (current,updated)
    for path,(current,updated) in changes.items():
        if path.read_bytes() != current.encode():
            raise ValueError('生成期间页面有其他改动 '+path.name)
        path.write_bytes(updated.encode())
    print('更新', len(changes), '页')


if __name__ == '__main__':
    main()
