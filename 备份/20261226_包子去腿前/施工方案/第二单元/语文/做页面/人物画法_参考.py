# 把页面里的人物换成“汤圆甲＋包子一”，饺子改名包子。kevin 2026-12-26 定。正式版由 `施工方案/正式版更新/装进正式版.py` 最后一步调用这里来换；单独运行只生成预览。
# 用法：python3 换人物.py  →  新界面预览/人物预览.html，和两个单独页的预览副本
import re,os,json,subprocess
R='/Users/yulan/协作/三下预习/'
K,D='#5a3d28','#3d2a1e'
P=lambda d,f='none',s='none',w=0:f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
O=lambda x,y,a,b,f,s='none',w=0:f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="{f}" stroke="{s}" stroke-width="{w}"/>'
def body(d,f,sh,shade,i): return f'<clipPath id="{i}"><path d="{d}"/></clipPath>'+P(d,f)+f'<g clip-path="url(#{i})">{P(shade,sh)}</g>'+P(d,'none',K,5)
def eye(x,y,a=7,b=8.8): return O(x,y,a,b,D)+O(x+2.2,y-3.2,2.4,2.8,'#fff')
def arc(x,y): return P(f'M{x-9} {y+2}Q{x} {y-9} {x+9} {y+2}','none',D,4.4)
RED,TON='#c4453c','#f39a90'
def ty_new(i):
    y=118; l,r=71,129
    s=''
    s+=body('M100 48C152 48 184 86 184 128C184 170 146 188 100 188C54 188 16 170 16 128C16 86 48 48 100 48Z','#fffaf0','#f3e2c8','M4 146Q96 200 190 104V210H4Z',i)
    s+='<g class="wave" style="transform-origin:178px 146px">'+P('M184 136L201 100','none',K,6.5)+P('M184 136L201 100','none','#d99b52',2.8)+O(201,99,4,4,'#e4574c',K,2)+O(183,140,11,9.5,'#fffaf0',K,4.2)+'</g>'+O(17,144,11,9.5,'#fffaf0',K,4.2)
    s+='<g transform="translate(100 43) scale(1.08)">'+P('M-23 4V19Q0 30 23 19V4L0 14Z','#2f467a',K,3.7)+P('M-46 -3L0 -21L46 -3L0 15Z','#3f5c9a',K,4.2)+P('M0 -3Q24 0 38 5V21','none','#f0a92e',3.6)+O(38,24,4.2,5.2,'#ffc84a',K,2.2)+'</g>'
    s+=O(53,131,10.5,6.8,'#f6a595')+O(147,131,10.5,6.8,'#f6a595')
    big=lambda x:O(x,y-1,12.5,13,'#fff',D,3.4)+O(x,y,5.6,6.4,D)
    s+=f'<g class="e-n">{eye(l,y)}{eye(r,y)}</g><g class="e-h">{arc(l,y)}{arc(r,y)}</g><g class="e-w">{big(l)}{big(r)}</g><g class="e-k">{eye(l,y)}{arc(r,y)}</g>'
    s+=f'<g class="e-t">{eye(l+3,y-4)}{eye(r+3,y-4)}'+P('M62 100L80 97M120 97L138 100','none',D,3.4)+'</g>'
    a=lambda d,x='':P(d,RED,D,3.5)+x
    s+='<g class="mouth"><g class="mth m-rest">'+P('M90 133Q100 143 110 133','none',D,4.4)+'</g><g class="mth m-M">'+P('M91 137Q100 139.5 109 137','none',D,4.4)+'</g>'
    s+='<g class="mth m-H">'+a('M90 134Q100 132.500 110 134Q106 142 100 142Q94 142 90 134Z')+'</g><g class="mth m-A">'+a('M87 131Q100 128 113 131Q112 153 100 154Q88 153 87 131Z',O(100,148,6.5,3.6,TON))+'</g>'
    s+='<g class="mth m-E">'+a('M87 132Q100 130 113 132Q110 146 100 147Q90 146 87 132Z')+'</g><g class="mth m-I">'+a('M86 133Q100 131 114 133Q108 141 100 141Q92 141 86 133Z',P('M90 133.8Q100 132.200 110 133.8L109 136Q100 135 91 136Z','#fff'))+'</g>'
    s+='<g class="mth m-O">'+O(100,139,7.5,9.5,RED,D,3.5)+'</g><g class="mth m-U">'+O(100,138,5.2,6,RED,D,3.5)+'</g></g>'
    return '<g class="tyb">'+s+'</g></svg>'
def arm(x,y,s,up): return P(f'M{x} {y+9}Q{x+s*17} {y+4} {x+s*20} {y-14}Q{x+s*18} {y-24} {x+s*9} {y-19}Q{x+s*6} {y-9} {x-s*3} {y-7}Z' if up else f'M{x-s*3} {y-7}Q{x+s*15} {y-6} {x+s*18} {y+9}Q{x+s*16} {y+19} {x+s*7} {y+14}Q{x+s*4} {y+8} {x-s*3} {y+9}Z','#fff1d8',K,4.2)
BZCSS='.girl .jz-m{display:inline!important}.jz .jo,.ty .jo{display:none}.wb.say .jo,.duo.jzt .vjz .jo,.girl.speak .jo,.ph2-lay .ty[data-m]:not([data-m=rest]) .jo{display:inline}.wb.say .jr,.duo.jzt .vjz .jr,.girl.speak .jr,.ph2-lay .ty[data-m]:not([data-m=rest]) .jr{display:none}.duo.jzt .vjz .jo,.girl.speak .jo{animation:bzt .24s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 0}@keyframes bzt{from{transform:scaleY(.4)}}'
def bz_new(i):
    y=124; l,r=71,129
    s=''.join(P(f'M{100+q*24-14} 188Q{100+q*24-15} 173 {100+q*24} 173Q{100+q*24+15} 173 {100+q*24+14} 188Z','#ee6f8e',K,4.2) for q in(-1,1))+'<g class="point">'+arm(178,136,1,1)+'</g><g class="left-hand">'+arm(22,138,-1,0)+'</g>'
    s+=body('M100 46C116 46 124 56 138 66C168 82 186 106 186 134C186 168 148 184 100 184C52 184 14 168 14 134C14 106 32 82 62 66C76 56 84 46 100 46Z','#fff1d8','#f3d6a8','M4 146Q94 198 192 112V210H4Z',i)
    s+=P('M100 50Q72 62 44 92M100 50Q82 66 70 88M100 50Q103 68 100 86M100 50Q118 66 130 88M100 50Q128 62 156 92','none',K,3.6)
    s+=P('M84 52C80 38 90 30 100 34C110 28 122 38 116 52C110 58 90 58 84 52Z','#fff1d8',K,4.2)+P('M100 36Q94 44 99 52','none',K,3.6)
    s+='<g transform="translate(146 60) rotate(20) scale(.92)">'+P('M0 0C-8 -17 -27 -19 -28 -5C-29 11 -11 13 0 0Z','#ee6f8e',K,4)+P('M0 0C8 -17 27 -19 28 -5C29 11 11 13 0 0Z','#ee6f8e',K,4)+O(0,-1,6.5,7,'#ee6f8e',K,4)+'</g>'
    s+=O(53,137,10,6.5,'#f6a595')+O(147,137,10,6.5,'#f6a595')
    s+=f'<g class="e-n">{eye(l,y)}{eye(r,y)}'+P('M65 117L59 112M63.500 121.500L57.500 119.500M135 117L141 112M136.500 121.500L142.500 119.500','none',D,3)+'</g>'
    s+='<g class="brows" style="display:none">'+P('M62 107L77 102M123 102L138 107','none',D,3.4)+'</g>'
    s+='<g class="jz-m"><g class="jr">'+P('M91 138Q100 147 109 138','none',D,4.4)+'</g><g class="jo">'+P('M89 137Q100 134 111 137Q110 153 100 153Q90 153 89 137Z',RED,D,3.5)+O(100,149,5,2.8,TON)+'</g></g>'
    return f'<g class="tyb"><style>{BZCSS}</style>'+s+'</g></svg>'
JS=lambda s:json.dumps(s,ensure_ascii=False)[1:-1].replace('</','<\\/')
cnt={'ty':0,'jz':0,'feet':0}
def figs(h):
    for esc in(0,1):
        q='\\\\"' if esc else '"'; c='<\\\\/' if esc else '</'; f=JS if esc else (lambda s:s)
        def rep(m):
            t=re.search(r'url\(#(tyg-|jg)([^)]*)\)',m[0]); k='ty' if t[1]=='tyg-' else 'jz'; cnt[k]+=1; return f((ty_new if k=='ty' else bz_new)(t[1]+t[2]+'k'))
        h=re.sub(f'<g class={q}tyb{q}>.*?{c}g>{c}svg>',rep,h,flags=re.S)
        def ft(m): cnt['feet']+=1; return m[1]+f('<style>.hero2 .ty{inset:auto 0 0!important}</style></svg>')
        h=re.sub(f'(<svg class={q}feet{q}[^>]*>).*?{c}svg>',ft,h,flags=re.S)
    return h
def change(h):
    data=[]                                                  # 图和声音的内容先拿出来，免得误改
    h=re.sub(r'base64,[A-Za-z0-9+/=]{200,}',lambda m:(data.append(m[0]),f'@@{len(data)-1}@@')[1],h)
    h=figs(h).replace('饺子','包子')
    h=h.replace("ty.setAttribute('y', 0);","ty.setAttribute('y', 14);")
    return re.sub(r'@@(\d+)@@',lambda m:data[int(m[1])],h)
NEW=[('bz1','男孩是张鹏，包子来读女孩 Amy。先完整地听一遍，听听他们问了什么，答了什么。','\u200b'),('bz2','轮到你了！包子来问你。','\u200b'),('bz3','课本第三页，还有一首歌谣。我读一句，包子读一句，你也跟着拍拍手。','\u200b'),('bz4','大人在旁边看着火。包子，我们先出去玩一会儿，等一下再回来。','')]
VO='施工方案/人物新样/录音/'
def voice(h,to=None):                                        # to：录音在正式版里放哪个文件夹
    a,ms={},{}
    for k,t,z in NEW:
        f=R+VO+k+'.mp3'
        if not os.path.exists(f): print('还没录',k,t); continue
        d=float(re.search(r'estimated duration: ([\d.]+)',subprocess.run(['afinfo',f],capture_output=True,text=True).stdout)[1]); a[t+z]=k+'.mp3'; ms[k+'.mp3']=round(d*1000)
    if not a: return h
    m='// ---------- 汤圆老师连续讲：一段话一次交给声音，中间不换声音 ----------\n'; assert h.count(m)==1
    up="(/\\/(?:新界面预览|%E6%96%B0%E7%95%8C%E9%9D%A2%E9%A2%84%E8%A7%88)\\//.test(location.pathname) ? '../' : '')"
    k='if (ix[k]?.[3]) return ix[k][3];'; assert h.count(k)==1; h=h.replace(k,'if (ix[k]?.[3] && !window.KX_AUD?.[k]) return ix[k][3];')
    return h.replace(m,f"// 改名“包子”后重录的句子\nfor (const [t, f] of Object.entries({json.dumps(a,ensure_ascii=False)})) window.KX_AUD[t] = {up} + '{to or VO}' + f; Object.assign(window.KX_AUD_MS, {json.dumps(ms)});\n"+m)
ISO="<script>(()=>{const P='rwyl-',o=Storage.prototype,g=o.getItem,s=o.setItem,r=o.removeItem;o.getItem=function(k){return g.call(this,P+k)};o.setItem=function(k,v){return s.call(this,P+k,v)};o.removeItem=function(k){return r.call(this,P+k)}})();</script>\n"
def iso(h): i=re.search(r'<meta charset="?utf-8"?>',h,re.I).start(); return h[:i]+ISO+h[i:]
rd=lambda p:open(R+p,encoding='utf-8',newline='').read()
def wr(p,s): open(R+p,'w',encoding='utf-8',newline='').write(s); print('写好',p,len(s))
if __name__=='__main__':
    h=voice(change(rd('备份/2026-12-26_换包子上线前/新界面预览/index.html')))
    for n in('语文_荷花','数学_口算除法'):
        s=change(rd(f'备份/2026-12-26_换包子上线前/正式课程/{n}.html')).replace('录音/'+n+'/','../正式课程/录音/'+n+'/'); wr(f'新界面预览/人物预览_{n}.html',iso(s))
        a=f'"正式课程/{n}.html"'; assert h.count(a)==1; h=h.replace(a,f'"新界面预览/人物预览_{n}.html"')
    wr('新界面预览/人物预览.html',iso(h)); print(cnt,'还剩“饺子”',h.count('饺子'))
