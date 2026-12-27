# 交工前自查：不许改的文件有没有动过，样板画面有没有动过，还剩几幅没画。用法：python3 检查.py
import os,re,hashlib,sys
H=os.path.dirname(os.path.abspath(__file__))+'/'; M=os.path.dirname(H.rstrip('/'))+'/模板/'; bad=[]
rd=lambda p:open(p,encoding='utf-8').read()
LOCK=['build1.py','检查.py','底稿.html','v3.html','src/script1.py','src/after1.py','src/画具_第2课.js','src/画具_第1课.js','src/画面结尾.js','src/外壳_实验.js','src/外壳_小测和知识卡.js']
for f in LOCK:
    if not os.path.exists(H+f) or open(H+f,'rb').read()!=open(M+f,'rb').read(): bad.append('不许改的文件被动过：'+f)
def parts(s,pat):
    k=[(m.start(),m.group(1)) for m in re.finditer(pat,s,re.M)]; return {n:re.sub(r'\s*//[^\n]*$','',s[i:(k[j+1][0] if j+1<len(k) else len(s))].strip(),flags=re.M).rstrip(' \n,};') for j,(i,n) in enumerate(k)}
left=[]
for f,pat in [('src/场景.js',r'^    (a\d\d|sum)\('),('src/配图.js',r'^    (\w+): ')]:
    a,b=parts(rd(M+f),pat),parts(rd(H+f),pat)
    for n,c in a.items():
        todo='TODO(' in c or 'picTodo(' in c
        if n not in b: bad.append(f'{f} 里少了 {n}')
        elif not todo and b[n]!=c: bad.append(f'{f} 里的样板 {n} 被改了')
    left+=sorted(set(re.findall(r"(?:TODO|picTodo)\('(\w+)'\)",rd(H+f))))
i=lambda s:s[s.index('    vary: {'):s.index('    fill: {')]
if i(rd(M+'src/实验.js'))!=i(rd(H+'src/实验.js')): bad.append('实验一（样板）被改了')
left+=re.findall(r"labTodo\(A, '(\S+?)'\)",rd(H+'src/实验.js'))
print('没做完的',len(left),'个：',' '.join(left) or '没有'); print('有问题',len(bad),'处'); [print(' -',x) for x in bad]
sys.exit(1 if bad or left else 0)
