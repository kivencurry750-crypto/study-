import re,difflib
s=open('装进正式版.py',encoding='utf-8').read().split("if __name__")[0]; exec(s)
h=open('/private/tmp/claude-501/s/795398056732/scratchpad/m1.html',encoding='utf-8').read()
i=h.index('  window.PH2 = { vh, mount'); b2=h[h.rindex('\n(() => {',0,i):h.index('\n})();\n',i)+7]
b1=block('新界面预览/物理第1课_Claude.html','// ===== 物理第 1 课'); b3=block('新界面预览/物理第3课_Claude.html','// ===== 物理第 3 课')
G=lambda b,a,z:b[b.index(a):b.index(z,b.index(a))]
for n,b in (('1',b1),('2',b2),('3',b3)):
    print('==',n,len(b)); print(G(b,'const fsFit','\n  const labCss')[:900]) if 'const labCss' in b else print('无 labCss')
    print([m.group()[:200] for m in re.finditer(r'const f = e\.state[^\n]{0,120}',b)])
for k,z in (('labCss.textContent = `','`;'),('qzCss.textContent = `','`;')):
    P=[G(b,k,z).split('\n') if k in b else [] for b in (b1,b2,b3)]
    for x,y,n in ((0,1,'1→2'),(1,2,'2→3'),(0,2,'1→3')): print('--',k[:5],n); print('\n'.join(l[:500] for l in difflib.unified_diff(P[x],P[y],n=0,lineterm='')))
# 录音文字是否重复但文件不同
A=lambda b:{k:v for m in re.finditer(r'Object\.entries\((\{.*?\})\)\) window\.KX_AUD',b) for k,v in json.loads(m.group(1)).items()}
a1,a2,a3=A(b1),A(b2),A(b3); print(len(a1),len(a2),len(a3))
for x,y,n in ((a1,a3,'1-3'),(a2,a1,'2-1'),(a2,a3,'2-3')): print(n,[(k[:30],x[k],y[k]) for k in x if k in y and x[k]!=y[k]][:20])
M=lambda b:{k:v for m in re.finditer(r'KX_AUD_MS, (\{.*?\})\)',b) for k,v in json.loads(m.group(1)).items()}
m1,m2,m3=M(b1),M(b2),M(b3); print('ms 键冲突',[k for k in m1 if k in m3],[k for k in m1 if k in m2 and m1[k]!=m2[k]],list(m2)[:3])
