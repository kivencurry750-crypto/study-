from pathlib import Path
import subprocess,json
from 补停顿 import jsc
here=Path(__file__).resolve().parent
rows={'笔算除法3':[49,52,120,124],'练习四':[10,35,40,46,54,59,63,80,81,82,83,90,95,99,103,104,121,150],'解决问题1':[1,2,4,5,8,'9得四百','13得四百',17,19,36,52,53],'练习五':[50,59]}
html="""<!doctype html><meta charset="utf-8"><style>body{margin:0;display:grid;grid-template-columns:repeat(4,400px);font-family:"LXGW WenKai Screen","Kaiti SC",STKaiti,KaiTi,system-ui,sans-serif;background:#fffcf6}div{position:relative;width:400px;height:225px;outline:1px solid #ccc}small{position:absolute;top:0;left:2px;color:#777}svg{width:100%;height:100%}</style>"""
for name,nums in rows.items():
    page=(here.parent/('数学_'+name+'.html')).read_text()
    js=page[page.index('const D='):page.index('const gaps=')]+"""
for(let key of """+json.dumps(nums)+"""){
 let n=parseInt(key),cue=String(key).slice(String(n).length);
 let t=cue?cues(n,0).time(cue)+.1:D[n].d;
 print('<div><small>'+D[n].id+'</small>'+frame(n,t)+'</div>');
}
"""
    html+=subprocess.check_output([jsc,'-e','eval(JSON.parse(readline()))'],input=json.dumps(js)+'\n',text=True)
(here/'核对后四页.html').write_text(html)
