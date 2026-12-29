# python3 -B 做页面/长耳朵.py：Part A 课文“long ears / a short tail”那页加上兔子，中文改成“长长的耳朵”。只动这一步，可反复跑；生成A.py、换草莓.py 重跑后要再跑
import sys,os,json,shutil
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';sys.path[:0]=[H+'../../人物形象',H+'../../第一单元/英语/做页面']
import 口型,音频 as au
f=H+'英语_PartA课文.html';bak=H+'../../../备份/20261229_长耳朵改前/'
if not os.path.exists(bak): os.makedirs(bak);shutil.copy2(f,bak)
s=open(f,encoding='utf-8').read();i=s.index('const D=')+8;D,n=json.JSONDecoder().raw_decode(s[i:])
r=next(x for x in D if x and x['id'] in('t29','t29b'));q='录音_长耳朵/t29b.mp3'
T='长长的耳朵，long ears。耳朵不止一只，后面加 s。短短的尾巴，a short tail。尾巴只有一条，前面加 a。long 和 short，都放在前面。'
r.update(s=T,board=T,id='t29b',f={'k':'earsA'});r['d'],r['lip'],r['times']=au.info(H+q,T);r['file']=q+'?v=%d'%os.path.getmtime(H+q);r['m']=口型.mouth(H+q,T)
s=s[:i]+json.dumps(D,ensure_ascii=False,separators=(',',':'))+s[i+n:]
JS=r"""/*长耳朵*/Object.assign(K,{earsA(f,r,t){
 const at=c=>t>=o_at(r,c)-.05,P=['长长的耳朵','long ears','耳朵不止','后面加 s','短短的尾巴','a short tail','尾巴只有','前面加 a','long 和','short，'];
 let c=-1;P.forEach((p,i)=>{if(at(p))c=i});
 const EL=(x,y,a,b,g=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" transform="rotate('+g+' '+x+' '+y+')" fill="none" stroke="'+ORG+'" stroke-width="9"/>',N=(x,y,s)=>'<circle cx="'+x+'" cy="'+y+'" r="21" fill="'+ORG+'"/>'+en(x,y,s,30,{c:'#fff',w:800});
 const over=c<4&&c>=0?EL(745,152,31,90,-17)+EL(809,146,29,86)+(c>1?N(696,104,'1')+N(866,104,'2'):''):c<8&&c>=4?EL(590,418,46,46)+(c>5?N(590,346,'1'):''):'';
 const card=(Y,j,s,z,note,key,k,hw)=>{const on=j,Z=48,w=mw(s,Z,700),x=612-w/2,zz=29,L=(g,y,q,sz)=>{const b=q.indexOf(g),X=612-wid(q)*sz/2;return box(X+wid(q.slice(0,b))*sz-6,y-sz*.66,wid(g)*sz+12,sz*1.32,'#ffe48a','none',8)};
  return box(394,Y,436,176,on?'#fffbea':'#f4effd',on?ORG:'none',24,5)+hiWords(s,x,Y+42,Z,700,hw)+en(x,Y+42,s,Z,{a:'start',key,w:700,c:ink})+(k===0?L(z,Y+94,z,zz):'')+zhT(612,Y+94,z,zz)+(k===2?L(note.split('，')[0],Y+140,note,24):'')+zhT(612,Y+140,note,24)};
 return art('girlR',[532,50,366,440],[44,40,331,398],over)
  +card(40,c>=0&&c<4||c===8,'long ears','长长的耳朵','不止一只，后面加 s','ears',c,c===1?[{i:0,n:9}]:c===3?[{i:8,n:1}]:c===8?[{i:0,n:4}]:[])
  +card(246,c>=4&&c<8||c===9,'a short tail','短短的尾巴','只有一条，前面加 a','a',c-4,c===5?[{i:0,n:12}]:c===7?[{i:0,n:1}]:c===9?[{i:2,n:5}]:[])
}});/*长耳朵完*/
"""
if '/*长耳朵*/' in s: a=s.index('/*长耳朵*/');b=s.index('/*长耳朵完*/\n')+len('/*长耳朵完*/\n');s=s[:a]+s[b:]
k='function frame(n,t){';assert s.count(k)==1;s=s.replace(k,JS+k)
open(f,'w',encoding='utf-8').write(s);print('好了',r['d'],r['times'][:4],r['m'][:30])
