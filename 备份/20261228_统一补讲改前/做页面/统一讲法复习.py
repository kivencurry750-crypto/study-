"""python3 -B 做页面/统一讲法复习.py。仅生成复习预览。"""
import hashlib
from pathlib import Path
from 统一讲法2 import root, unified, once, readrows
from 统一讲法3 import section

PAGE = root/'数学_整理和复习.html'
BASE = root.parents[2]/'备份/20261228_统一验算改前'/PAGE.name
ART = Path(__file__).parent/'统一'


def build():
    current = PAGE.read_text()
    page = unified(BASE.read_text(),'L',{105:5,107:7,108:8,110:10,112:12})
    film = (ART/'整理和复习_新画面.js').read_text()
    common = (ART/'笔算除法2_新画面.js').read_text()
    film = once(film,'// 插入大竖式',section(common,'function largeColumn(','// 沿用笔算除法 1'))
    # 原有三组小棒轨道均已换句，停止使用旧时长和句中停顿。
    page = once(page,section(page,'const divisionTracks=', 'function frame(n,t,state)'),film+'\n')
    page = once(page,'function infoBar(n,t,preview){',
                     "function infoBar(n,t,preview){\n if(divisionFilm.has(n))return '';")
    page = once(page,'const top=INFO.some','const top=n===10||INFO.some')
    for a,b in [(5,6),(7,9),(10,11),(12,13)]:
        page = once(page,section(page,f' case {a}:',f' case {b}:'),'')
    page = once(page,'vertical(312,4,-1)',"vertical(312,4,-1,{hot:divisorBeat(n,t)?'div':''})")
    page = once(page,"box(-6,-21,46,42,'#ffe58a',green,5)+box(46,-21,46,42,'#ffe58a',green,5)",
                     "box(-6,-21,98,42,'#ffe58a',green,5)")
    page = once(page,r'x(Math.max(0,s.search(/\d/)-1))-25,j*50+25,x(width-1)+26',
                     'x(0)-27,j*50+25,x(width-1)+31')
    assert 'aria-label="草莓老师"' in page and 'class="grade">看完啦！' in page
    assert all((root/r['file']).is_file() for r in readrows(page)[0] if r)
    assert PAGE.read_text()==current, '预览页被其他人改动，未写入'
    if current!=page:
        PAGE.write_text(page)
    print('整理和复习',hashlib.sha256(page.encode()).hexdigest())


if __name__=='__main__':
    build()
