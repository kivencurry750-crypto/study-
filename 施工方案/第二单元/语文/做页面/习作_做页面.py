from 三页生成 import build,revised,root,first,js
from 习作_台词 import 稿
import re

图名='习作_放风筝2' if (root/'配图/习作_放风筝2.jpg').is_file() else '习作_放风筝'
问题=['在哪儿？天气怎么样？','近处有谁？','他们在做什么？怎么做的？','他们可能在说什么、想什么？','远处有什么？','你有什么感受？']
正文=(root/'改版顺序_三课.md').read_text().split('作文纸上的字')[1].split('作文纸一开始')[0]
句=[re.sub(r'^\d+\. ','',v.strip()) for v in 正文.splitlines()[1:] if v.strip()]
assert len(句)==7
段=[句[0]+句[1],句[2]+句[3],句[4],句[5]+句[6]]
顺序=[1,101,3,102,103,5,10,104,36,105,106,47,*range(107,125),215,216,*range(126,131),125]
build('习作','X',revised(稿,'P',顺序),'第 28 页','看图画，写一写 · 六个问题 · 四段话',
{1:'看图画，写一写',101:'读习作要求',5:'观察图画',36:'看到的和想到的',47:'写完以后',107:'把一句话写清楚',112:'六个问题',113:'在哪儿？天气怎么样？',114:'近处有谁？',115:'他们怎么放风筝？',118:'可能说什么、想什么？',120:'远处有什么？',121:'有什么感受？',122:'连成四段',123:'标点和题目',215:'写不出来怎么办',126:'六步记一记',125:'轮到你了'},
{}, {},images=[图名],extra=dict(kite=图名,asks=问题,essay=段))

# 沿用第一单元的本机草稿和抄写功能，分组预览按本课的四段排列。
s=(first/'语文_习作写作页.html').read_text()
s=s.replace('我的植物朋友','放风筝').replace('yw1.Z.','yw2.X.').replace('看小葱怎么回答','看例子').replace('收起小葱的回答','收起例子').replace('小葱的例文','放风筝的例文').replace('小葱：','例如：')
s=s[:s.index('<header>')]+'''<div class="picture"><button id="enlarge" aria-label="放大看图"><img src="配图/'''+图名+'''.jpg" alt="草地上放风筝的小朋友"><span>放大看图</span></button></div>
<dialog><button id="closePic">收起大图</button><img alt="放风筝大图"></dialog>
<header>
'''+s[s.index('<h1>'):]
s=s.replace('</style>','''header{padding-right:0}
.picture{position:sticky;top:0;background:#fdf4eb;padding:6px 0;z-index:1}
#enlarge{position:relative;display:block;margin:auto;padding:0;overflow:hidden}
#enlarge img{display:block;max-width:100%;max-height:32vh;max-height:32dvh}
#enlarge span{position:absolute;bottom:5px;right:6px;background:#fffefa;padding:2px 9px;font-size:15px;border-radius:12px}
dialog{padding:6px;border:0;border-radius:14px;text-align:right}
dialog::backdrop{background:#172720b5}
dialog img{display:block;max-width:92vw;max-height:80vh;object-fit:contain}
section,article,textarea{scroll-margin-top:36vh}
</style>''')
示例=[句[0],句[1],句[2]+句[4].split('她笑')[0],句[3]+'她笑'+句[4].split('她笑')[1],句[5],句[6]]
s=s[:s.index('const Q=')]+'const Q='+js(list(zip(问题,示例,[0,0,1,2,3,3])))+';\nconst model='+js(段)+''';
const big=document.querySelector('dialog');
document.querySelector('#enlarge').onclick=()=>{
 big.querySelector('img').src=document.querySelector('#enlarge img').src;
 big.showModal()
};
document.querySelector('#closePic').onclick=()=>big.close();
'''+s[s.index('const get='):]
s=s.replace('for(const s of parts)','for(const s of (preview?model:parts))')
(root/'语文_习作写作页.html').write_text(s)
print('写作页及视频使用',图名)
