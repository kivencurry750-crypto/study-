import re
s=open('装进正式版.py',encoding='utf-8').read().split("if __name__")[0]; exec(s)
h,_=build(open(SRC[0],encoding='utf-8',newline='').read()); open('/private/tmp/claude-501/s/795398056732/scratchpad/m1.html','w').write(h)
L=h.split('\n')
for n,l in enumerate(L):
    if re.search(r"PH2\.(labPage|quiz2|cards2|qpic|mount|fx|openLab|labs)|kx1-l2'|\.id === 'l2'|\?\.ph\b|\.ph\b",l) and len(l)<200000:
        for m in re.finditer(r"PH2\.(labPage|quiz2|cards2|qpic|mount|fx|openLab)|kx1-l2'|\?\.ph\b",l): print(n+1,'|',l[max(0,m.start()-130):m.start()+110].strip())
for n,k in [('物理第1课_Claude','// ===== 物理第 1 课'),('物理第3课_Claude','// ===== 物理第 3 课')]:
    b=block('新界面预览/'+n+'.html',k); print('=====',n,b[:1500])
    for m in re.finditer(r"PH2\.mount|UNITS|KX_AUD\b|KX_UNITS|const A = |addStyle|<style|createElement\('style'\)|localStorage|location\.|setInterval|kx1-l\d|window\.[A-Z]\w+ ?=|录音/|施工方案",b): print('  ',b[max(0,m.start()-90):m.start()+170].replace('\n','⏎'))
