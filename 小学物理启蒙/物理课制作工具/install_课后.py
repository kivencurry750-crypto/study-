# 把物理第 2 课课后（实验、小测、知识卡、错题本）放进两个正式网页：先备份，只改和预览页不同的几处
import difflib,os,re,shutil
B='/Users/yulan/协作/三下预习/'; F=['新界面预览/index.html','三下预习课_双击有声音.html']; P=B+'小学物理启蒙/第2课_新配图预览/'; N=B+'小学物理启蒙/第2课_正式素材/'
bk=B+'备份/2026-12-25_物理第2课课后上线前/'; assert not os.path.exists(bk),'已经放过了'
rd=lambda p:open(p,encoding='utf-8',newline='').read()
a,b=[rd(B+x).split('\n') for x in (F[0],'新界面预览/物理第2课_课后预览.html')]
E=[]
for t,i,j,k,l in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
    if t=='equal': continue
    o,n='\n'.join(a[i:j]),'\n'.join(b[k:l])
    if 'ph2pv-' in n or 'yuxi-kx1l2-v2' in o or 'const BASE =' in o: continue   # 预览专用的隔离、素材位置、已有的一次性清理都不带
    E.append(('\n'.join(a[i-1:j+1]),'\n'.join([a[i-1]]+b[k:l]+[a[j]]).replace('小学物理启蒙/第2课_新配图预览/','小学物理启蒙/第2课_正式素材/')))
out={}
for f in F:
    h=rd(B+f)
    for o,n in E: assert h.count(o)==1,(f,h.count(o),o[:120]); h=h.replace(o,n)
    m=re.search(r"\n  if \(st\.src === 'kx1-l2'\) \{\n.*?\n    return;\n  \}(?=\n  const key = )",h,re.S)   # 双击版里残留的旧视频入口
    if m: assert '第2课_温度计与熔化凝固.html' in m[0] and len(m[0])<4000; h=h[:m.start()]+h[m.end():]; print('去掉旧视频入口',f)
    assert 'ph2pv-' not in h and '第2课_新配图预览' not in h and '第2课_温度计与熔化凝固.html' not in h
    out[f]=h
need=sorted(set(re.findall(r'"(l2n_[\w]+\.(?:mp3|wav|m4a))"',out[F[0]])))
for x in need: assert os.path.exists(P+'voice/'+x),x
os.makedirs(bk+'新界面预览')
for f in F: shutil.copy2(B+f,bk+f)
for x in need: shutil.copy2(P+'voice/'+x,N+'voice/'+x)
for f in F: open(B+f+'.new','w',encoding='utf-8',newline='').write(out[f]); os.replace(B+f+'.new',B+f)
print('改了',len(E),'处，声音',len(need),[os.path.getsize(B+f) for f in F])
