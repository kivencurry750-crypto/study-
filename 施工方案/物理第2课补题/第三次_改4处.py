# 物理 4 处（kevin 2026-12-26 同意）：第1课把水烧开；第2课手摸水、倒水、冻一冻。  用法：python3 -B 第三次_改4处.py    从备份底稿生成两个预览页
import re,json,os,hashlib,subprocess
H=os.path.dirname(os.path.abspath(__file__))+'/'; R=H+'../../'; B=R+'备份/2026-12-26_物理4处改前/'; V=H+'录音第三次/'; J=lambda o:json.dumps(o,ensure_ascii=False); rd=lambda f:open(H+f,encoding='utf-8').read()
T=dict(re.findall(r'^([nmc]\d\d)：(.*)$',rd('录音清单_第三次.txt'),re.M)); assert len(T)==30
def sub(a,b,n=1):
    global s; assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
def aud(ks):
    a={};m={}
    for k in ks:
        f=V+k+'.mp3'
        if not os.path.exists(f): lack.append(k); continue
        n=k+'.mp3?v='+hashlib.md5(open(f,'rb').read()).hexdigest()[:6]; a[T[k]]='录音第三次/'+n; m[n]=int(float(re.search(r'estimated duration: ([\d.]+)',subprocess.run(['afinfo',f],capture_output=True,text=True).stdout)[1])*1000)
    return "  for (const [k, n] of Object.entries("+J(a)+")) window.KX_AUD[k] = (/\\/(?:新界面预览|%E6%96%B0%E7%95%8C%E9%9D%A2%E9%A2%84%E8%A7%88)\\//.test(location.pathname) ? '../' : '') + '施工方案/物理第2课补题/' + n;\n  Object.assign(window.KX_AUD_MS, "+J(m)+");\n"
shot=lambda c,k,f='smile':J({"c":c,"f":f,"v":{"t":"ph2","sc":k},"sp":T[k],"s":'汤圆：'+T[k]})
def cut(sc):                       # 找到这一句的整条数据
    m=re.findall(r'\{"c": "[^"]+", "f": "\w+", "v": \{"t": "ph2", "sc": "'+sc+r'"\}[^{}]*\}',s); assert len(m)==1,(sc,len(m)); return m[0]
lack=[]
# ---- 第 1 课 ----
s=open(B+'物理第1课_Claude.html',encoding='utf-8').read(); c='把水烧开'
sub("  // 还没画的场景：显示编号",rd('第三次_第1课画面.js')+"\n  // 还没画的场景：显示编号")
sub("wob = o.boil ? 5 * Math.sin(t / 90) : 0;","wob = o.boil ? 5 * Math.sin(t / 90) : o.fire ? 5 + 9 * Math.sin(t / 230) : 0;")   # 火一开，水壶里的水面也轻轻晃
a=cut('a23'); sub(a,shot(c,'n35')+', '+a); sub(cut('n24'),', '.join(shot(c,k) for k in('n36','n37','n38')))
sub(cut('n25'),shot(c,'n39')+', '+shot(c,'n40','wow'))
k="  window.VIDEOS['kx1-l1'] = "; i=s.rindex(k); s=s[:i]+aud(['n35','n36','n37','n38','n39','n40'])+s[i:]
open(R+'新界面预览/物理第1课_Claude.html','w',encoding='utf-8').write(s); print('第1课',len(s))
# ---- 第 2 课 ----
s=open(B+'物理第2课_新样式预览.html',encoding='utf-8').read(); c='温度计'
sub("    liquid() { top","    liquid_旧() { top"); sub("    hands1() { top",rd('第三次_第2课画面.js')+"    hands1() { top")
sub(cut('hands1'),', '.join(shot(c,k,'think' if k in('m01','m03') else 'smile') for k in('m01','m02','m03'))); sub(cut('hands2'),shot(c,'m04')+', '+shot(c,'m05'))
i=s.index("    cold: { name: '冻一冻'"); e=s.index("  const n = v => Number(v).toFixed(1);",i); s=s[:i]+rd('第三次_冻一冻.js')+s[e:]
i=s.index('const SAYS = {"r_first"')+13; e=s.index('}',i)+1; Y=json.loads(s[i:e]); keep={'c_early','c_open','c_door'}
Y={k:v for k,v in Y.items() if not k.startswith('c_') or k in keep}; Y.update({k:T[k] for k in T if k[0]=='c'}); Y.update(q_zero=T['c12'],q_zero_y=T['c13'],q_zero_h=T['c14'],q_out=T['c15'],q_out_y=T['c16'],q_out_h=T['c17'])
s=s[:i]+J(Y)+s[e:]
k="  for (const [k, n] of Object.entries(aud)) window.KX_AUD[k] = A(n);\n"; sub(k,k+aud([k for k in T if k[0] in 'mc']))
open(R+'新界面预览/物理第2课_新样式预览.html','w',encoding='utf-8').write(s); print('第2课',len(s),'缺录音',lack,'还提冰淇淋水',len(re.findall('冰淇淋水',s)),'两杯',re.findall(r'.{12}两杯.{12}',s)[:4])
