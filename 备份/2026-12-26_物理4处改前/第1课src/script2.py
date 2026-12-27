# 新讲稿（kevin 2026-12-25 同意）。台词只在 ../内容/新讲稿_生成.py 里改；a 开头用原来的录音，n 开头是新录的。
import os,re
_p=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/内容/新讲稿_生成.py'
_s=open(_p,encoding='utf-8').read(); _ns={'__file__':_p}; exec(_s[:_s.index("QA={")],_ns)
SL=[dict(chap=t,L=[(r[0],r[1] or _ns['OLD'][r[0]][0],_ns['say'](r),r[3]) for r in l]) for t,l in _ns['C']]
NEW=[(l[0],l[2]) for c in SL for l in c['L'] if l[0][0]=='n']
