"""首次从原讲稿按列摘录，已有台词文件不覆盖。"""
from pathlib import Path
import re,sys
base=Path(__file__).resolve().parent
name,prefix=sys.argv[1:]
lines=(base.parent/(name+'_讲稿.md')).read_text().splitlines()
with (base/(name+'_台词.py')).open('x') as out:
    print('# 编号: (台词, 画面, 板书)\n稿 = {',file=out)
    for line in lines:
        if re.match(r"^##+ *附",line):break
        if not re.match(r'^\|\s*'+prefix+r'\d+\s*\|',line):continue
        if line.count("|")<6:continue
        key,s,v,b,*_=map(str.strip,line.strip('|').split('|'))
        s=s.replace("<br>"," ")
        print(f'    {int(key[1:])}: {(s,v,b.replace("<br>",chr(10)))!r},',file=out)
    print('}',file=out)
