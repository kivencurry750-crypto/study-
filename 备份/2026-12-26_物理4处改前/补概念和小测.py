# 物理第 2 课：视频补一句“温度是什么”，小测补 3 题（熔化、凝固的名字，熔化吸热）。kevin 2026-12-26 同意
# 用法：python3 -B 补概念和小测.py 改前.html 输出.html    （改前文件在 备份/2026-12-26_物理第1和2课补概念前/）
import sys,re,json,os,hashlib,subprocess
H=os.path.dirname(os.path.abspath(__file__))+'/'; V=H+'录音/'
s=open(sys.argv[1],encoding='utf-8').read(); J=lambda o:json.dumps(o,ensure_ascii=False)
def sub(a,b):
    global s; assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
T=dict(re.findall(r'^(k\d\d)：(.*)$',open(H+'录音清单_物理第1和2课补概念.txt',encoding='utf-8').read(),re.M)); assert len(T)==10; T.update(re.findall(r'^([kq]\d\d)：(.*)$',open(H+'录音清单_第二次.txt',encoding='utf-8').read(),re.M))
# 视频
k='{"c": "温度计", "f": "smile", "v": {"t": "ph2", "sc": "read30"}'; sub(k,J({"c":"温度计","f":"smile","v":{"t":"ph2","sc":"temp"},"sp":T['k01'],"s":'汤圆：'+T['k01']})+', '+k)
sub("    read30() { top = ","""    temp() { top = title('什么是温度？', ORANGE);
      return room() + glass(380, 540, 230, 210, 0.72, '#7dd3fc', iceBlock(318, 410, 48, 42, 6, -8) + iceBlock(400, 414, 42, 38, 6, 10)) + glass(900, 540, 230, 210, 0.72, '#fdba74') + steam(900, 330) + op(R(0.1, 0.18), tag(380, 220, '有多冷', BLUE, '#f0f9ff', 42)) + op(R(0.25, 0.34), tag(900, 220, '有多热', RED, '#fef2f2', 42)) + op(R(0.43, 0.51), tag(640, 330, '温度', ORANGE, '#fff7ed', 64)) + op(R(0.64, 0.74), tag(640, 568, '单位：摄氏度 ℃', GREEN, '#f0fdf4', 38)); },
    read30() { top = """)
# 小测
sub("const mixOpts = q => {\n    if (!Array.isArray(q.o) || q.a == null) return q;" if s.count("const mixOpts = q => {\n    if (!Array.isArray(q.o) || q.a == null) return q;") else "if (!Array.isArray(q.o) || q.a == null) return q;","const mixOpts = q => {\n    if (!Array.isArray(q.o) || q.a == null || /A，/.test(q.rd || '')) return q;   // 读题念了 A、B、C 的不打乱" if s.count("const mixOpts = q => {\n    if (!Array.isArray(q.o) || q.a == null) return q;") else "if (!Array.isArray(q.o) || q.a == null || /A，/.test(q.rd || '')) return q;")
QS=[dict(q='冰变成水，这个过程叫什么？',o=['沸腾','凝固','熔化'],a=2,ex=T['k04'],h=T['k03'],ph='rname',k='choice',rd=T['k02']),
 dict(q='下面哪一个是凝固？',o=['水冻成冰','巧克力变软','湿衣服晾干'],a=0,ex=T['k07'],h=T['k06'],ph='nwhich',k='choice',rd=T['k05']),
 dict(q='冰熔化的时候，是吸热还是放热？',o=['放热','吸热','不吸热，也不放热'],a=1,ex=T['k10'],h=T['k09'],ph='rheat',k='choice',rd=T['k08'])]
# 顺序：先考名字，再用名字；读题不念“第几题”，再做错题时题号才对得上（Antigravity 2026-12-26 查出）
i=s.index('{"q": "', s.index("kind: 'l2'")-9000); a0=s.rindex('[',0,i)+1; e=s.index("]},\n          { id: 'sum', type: 'kxsum', kind: 'l2'",i); old=json.loads('['+s[a0:e].strip()+']'); assert len(old)==6,len(old)
o=old; L=[o[0],o[1],o[2],QS[0],QS[2],o[3],o[4],QS[1],o[5]]
for n,q in enumerate(L,1): q['rd']=T[f'q{n:02d}']
s=s[:a0]+'\n            '+',\n            '.join(J(q) for q in L)+'\n          '+s[e:]
k="H.txt(640, 330, '热往哪跑？', 40, VIO)\n  };"
sub(k,k[:-5]+""",
    // 补的三题：图里不写“熔化、凝固、吸热”
    rname: H => H.room() + H.iceBlock(400, 420, 170, 156, 12) + H.tag(400, 580, '冰', '#0369a1', '#f0f9ff', 40) + H.arrow(540, 430, 740, 430, VIO, 13) + H.glass(880, 530, 210, 220, 0.62, '#7dd3fc') + H.tag(880, 588, '水', '#0369a1', '#f0f9ff', 40) + H.txt(640, 330, '？', 110, VIO),
    nwhich: H => H.room() + [['A', 335], ['B', 640], ['C', 945]].map(([t, x]) => `<rect x="${x - 140}" y="150" width="280" height="440" rx="26" fill="#fffefb" stroke="#d6c4a8" stroke-width="5"/>` + H.txt(x, 200, t, 52, VIO)).join('') +
      H.glass(335, 370, 110, 120, 0.62, '#7dd3fc') + H.arrow(335, 392, 335, 432, VIO, 8) + H.iceBlock(335, 500, 96, 88, 9) +
      H.choc(640, 312, 1.35, 0) + H.arrow(640, 392, 640, 432, VIO, 8) + H.choc(640, 505, 1.35, 0.5) +
      `<path d="M905 268L870 300L892 326L908 314V${n(378)}H982V314L998 326L1020 300L985 268Q945 292 905 268Z" fill="#93c5fd" stroke="${H.INK}" stroke-width="5" stroke-linejoin="round"/><path d="M922 388v10M945 388v14M968 388v10" stroke="#0284c7" stroke-width="7" stroke-linecap="round"/>` + H.arrow(945, 412, 945, 446, VIO, 8) + `<path d="M905 458L870 490L892 516L908 504V568H982V504L998 516L1020 490L985 458Q945 482 905 458Z" fill="#dbeafe" stroke="${H.INK}" stroke-width="5" stroke-linejoin="round"/>`,
    rheat: H => H.room() + H.puddle(430, 548, 150, '#7dd3fc') + H.iceBlock(430, 450, 170, 156, 10) + H.tag(900, 440, '热', '#b91c1c', '#fef2f2', 64) + H.arrow(700, 440, 580, 440, '#94a3b8', 11) + H.arrow(700, 440, 820, 440, '#94a3b8', 11) + H.txt(700, 320, '？', 110, VIO)
  };""")
# 录音
aud={};ms={};lack=[]
T={k:v for k,v in T.items() if k not in('k02','k05','k08')}
for k,x in T.items():
    f=V+k+'.mp3'; g=H+'录音第二次/'+k+'.mp3'; b='录音/'
    if k in('k03','k06') or k[0]=='q': f=g; b='录音第二次/'
    if not os.path.exists(f): lack.append(k); continue
    n=b+f'{k}.mp3?v='+hashlib.md5(open(f,'rb').read()).hexdigest()[:6]; aud[x]=n
    ms[n.split('/')[-1]]=int(float(re.search(r'estimated duration: ([\d.]+)',subprocess.run(['afinfo',f],capture_output=True,text=True).stdout)[1])*1000)
k="  for (const [k, n] of Object.entries(aud)) window.KX_AUD[k] = A(n);\n"
sub(k,k+"  for (const [k, n] of Object.entries("+J(aud)+")) window.KX_AUD[k] = (/\\/(?:新界面预览|%E6%96%B0%E7%95%8C%E9%9D%A2%E9%A2%84%E8%A7%88)\\//.test(location.pathname) ? '../' : '') + '施工方案/物理第2课补题/' + n;\n  Object.assign(window.KX_AUD_MS, "+J(ms)+");\n")
open(sys.argv[2],'w',encoding='utf-8').write(s); print('写好',len(s),'缺录音',lack)
