# 生成试看页：正式网页的副本，只换 29 张数学课本图；学习记录只放在内存里
import json,base64,os,re
P='/Users/yulan/测试/三下预习/'; O=P+'shikan-shuxue-shipin.html'
h=open(P+'三下预习课_双击有声音.html',encoding='utf-8').read()
i=h.index('window.YUXI_TB={'); o,n=json.JSONDecoder().raw_decode(h[i+15:]); raw=h[i+15:i+15+n]; c=0
for f in sorted(os.listdir(P+'数学课本重画图')):
    if not f.endswith('.svg'): continue
    k=f[:-4]; s=open(P+'数学课本重画图/'+f,encoding='utf-8').read(); vb=[float(x) for x in re.search('viewBox="([^"]+)"',s)[1].split()]
    assert vb==[float(x) for x in o[k][:4]],k
    old=o[k][4]; assert raw.count(old)==1,k; raw=raw.replace(old,'data:image/svg+xml;base64,'+base64.b64encode(s.encode()).decode()); c+=1
h=h[:i+15]+raw+h[i+15+n:]
iso="""<script>/* 试看页：学习记录只放在内存里，关掉就没了，不碰孩子的真记录 */
(()=>{const m=new Map([['yuxi-sub','sx']]),api={getItem:k=>m.has(k+'')?m.get(k+''):null,setItem:(k,v)=>{m.set(k+'',v+'')},removeItem:k=>{m.delete(k+'')},clear:()=>m.clear(),key:i=>[...m.keys()][i]??null,get length(){return m.size}};
for(const n of ['localStorage','sessionStorage'])Object.defineProperty(window,n,{configurable:true,value:api});if(window.localStorage!==api)throw new Error('试看页没有隔离好');})();</script>
"""
h=h.replace('<head>\n','<head>\n'+iso,1); a='<title>三下预习课新界面预览</title>'; assert h.count(a)==1; h=h.replace(a,'<title>数学课本图清楚版试看</title>')
open(O+'.tmp','w',encoding='utf-8').write(h); os.replace(O+'.tmp',O); print(c,len(h))
