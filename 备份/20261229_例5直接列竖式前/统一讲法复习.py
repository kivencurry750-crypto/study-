"""python3 -B 做页面/统一讲法复习.py。仅生成复习预览。"""
import hashlib
from pathlib import Path
from 统一讲法2 import root, explain, unified, supplement, once, readrows
from 统一讲法3 import section, colloquial, flashcards

PAGE = root/'数学_整理和复习.html'
BASE = root.parents[2]/'备份/20261228_统一验算改前'/PAGE.name
ART = Path(__file__).parent/'统一'


def build():
    current = PAGE.read_text()
    page = unified(BASE.read_text(),'L',{105:5,107:7,108:8,110:10,112:12})
    page = supplement(page,'L',{105:5,107:7,112:12})
    page = once(page,"[7,'验算']", "[7,'乘法验算'],[8,'有余数的验算']")
    page = explain(page,'L',{10:('UL_110',113)})
    page = colloquial(page,'L',{5:('UL_105',114),7:('UL_107',122),8:('UL_108',123),10:('UL_113',124),12:('UL_112',116),
                                 22:('L22',117),24:('L24',118)})
    page = once(page,"['312÷4','商是几位数？']", "['312÷4','得数是几位数？']")
    page = once(page,"title('商是几位数？',364,52)", "title('得数是几位数？',364,52)")
    page = once(page,'从十位写起，商是两位数。','从十位写起，得数是两位数。')
    film = (ART/'整理和复习_新画面.js').read_text()
    common = (ART/'笔算除法2_新画面.js').read_text()
    film = once(film,'// 插入大竖式',section(common,'function largeColumn(','// 沿用笔算除法 1'))
    # 原有三组小棒轨道均已换句，停止使用旧时长和句中停顿。
    page = once(page,section(page,'const divisionTracks=', 'function frame(n,t,state)'),film+'\n')
    page = flashcards(page,'divisionFilm')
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
    page = once(page,"vertical(69,3,3,{hot:a?'':'q0'})","divisionFilm.compare(false,!a)")
    page = once(page,"vertical(69,3,7,{hot:a?'q1':''})","divisionFilm.compare(true,a)")
    page = once(page,"put(688,195,vertical(312,4,-1,{hot:divisorBeat(n,t)?'div':''})",
                     "put(655,195,vertical(312,4,-1,{hot:divisorBeat(n,t)?'div':''})+text(151,50,'要分的',27,blue)")
    page = once(page,"put(648,-46,vertical(69,3,Math.floor(P('笔算','解决问题')*8)),.48)",
                     "put(585,-78,divisionFilm.compare(true,a===1,Math.floor(P('笔算','解决问题')*8)),.65)")
    page = once(page,"tag(299,0,s,179,a===i,34)","tag(299,0,s,179,a===i&&!(last&&i===2),34)")
    assert 'aria-label="草莓老师"' in page and 'class="grade">看完啦！' in page
    assert all((root/r['file']).is_file() for r in readrows(page)[0] if r)
    from 去口诀 import plain
    page=plain(page,'L','divisionFilm')
    assert PAGE.read_text()==current, '预览页被其他人改动，未写入'
    if current!=page:
        PAGE.write_text(page)
    print('整理和复习',hashlib.sha256(page.encode()).hexdigest())


if __name__=='__main__':
    build()
