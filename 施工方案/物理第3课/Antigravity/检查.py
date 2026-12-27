# 交工前自查：不许改的文件有没有动过，还剩几幅没画。用法：python3 检查.py
import os,re,sys
H=os.path.dirname(os.path.abspath(__file__))+'/'; M=os.path.dirname(H.rstrip('/'))+'/模板/'; bad=[]; left=[]
rd=lambda p:open(p,encoding='utf-8').read(); MY=['src/场景3.js','src/实验3.js','src/配图3.js']
for d,_,fs in os.walk(M):
    for f in fs:
        p=os.path.relpath(os.path.join(d,f),M)
        if '__pycache__' in p or p in MY or f.startswith('.'): continue
        if not os.path.exists(H+p) or open(H+p,'rb').read()!=open(M+p,'rb').read(): bad.append('不许改的文件被动过：'+p)
for f in MY: left+=sorted(set(re.findall(r"(?:TODO|picTodo)\('(\w+)'\)",rd(H+f)))|set(re.findall(r"labTodo\(A, '(\S+?)'\)",rd(H+f))))
left+=['图标 '+k for k in re.findall(r"(\w+): H => H\.txt\(60, 50, '？'",rd(H+MY[2]))]
if re.search(r'https?://(?!www\.w3\.org)|<image|<img',''.join(rd(H+f) for f in MY)): bad.append('用了外面的图片或网址')
print('没做完的',len(left),'个：',' '.join(left) or '没有'); print('有问题',len(bad),'处'); [print(' -',x) for x in bad]
sys.exit(1 if bad or left else 0)
