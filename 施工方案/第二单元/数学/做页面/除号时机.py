# 除号时机已并入统一分镜，旧的补丁入口只核对源文件和页面，不重复改写。
from pathlib import Path

root = Path(__file__).resolve().parent.parent
for n in '123':
    page = (root/f'数学_笔算除法{n}.html').read_text()
    art = (root/f'做页面/统一/笔算除法{n}_新画面.js').read_text()
    assert "if(!Y('用除法'))return '';" in page
    assert 'function divisionMeaning(' in page
    if n=='1':
        assert 'divisionMeaning(c,339' in art and 'divisionMeaning(c,339' in page
    if n=='3':
        cue = "if(Y('除以'))h+=line(345,"
        assert cue in art and cue in page
    print('笔算除法',n,'已从分镜生成除号时机')
