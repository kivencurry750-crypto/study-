# 用法：python3 -B 重讲_做页面.py    改前的页面在 备份/2026-12-26_荷花按燕子重讲前/ ，生成 语文荷花_Codex.html。没录的句子先按字数估时间
import re,json,os,sys
H=os.path.dirname(os.path.abspath(__file__))+'/'; sys.path.insert(0,H); from 重讲_讲稿 import NEW,SEQ,CH,OVR,V3,V4
V=H+'../../样课_配音/荷花重讲补录/'; s=open(H+'../../../备份/2026-12-26_荷花按燕子重讲前/语文荷花_Codex.html',encoding='utf-8').read()
src=open(H+'加整段课文.py',encoding='utf-8').read(); ns={}; exec('import sys,json,re,os,wave,array,subprocess,tempfile\n'+src[src.index('def timing'):src.index('new=[]')],ns)
def sub(a,b,c=1):
    global s; assert s.count(a)==c,(s.count(a),a[:90]); s=s.replace(a,b)
def cutsub(a,z,b):
    global s; i=s.index(a); j=s.index(z,i); s=s[:i]+b+s[j:]
new=[];lack=[];rough=[]
for n in sorted(NEW)+sorted(OVR):
    x=OVR.get(n) or NEW[n][0]; f=(V.replace('荷花重讲补录','荷花活的画补录') if n in V4 else V.replace('荷花重讲补录','荷花第三版补录') if n in V3 else V)+f'H{n:02d}.mp3'
    if not os.path.exists(f): lack.append(n); new.append(dict(s=x,d=round(len(x)*.235+.4,2),lip='0',c=[round(.1+k*.235,2) for k in range(len(x))])); continue
    try: new.append(ns['timing'](f,x))
    except AssertionError:                       # 有逗号没停顿：把逗号先当成连着念
        y=x; ok=None
        for a in ['，','：','；']:
            y=y.replace(a,'、')
            try: ok=ns['timing'](f,y); break
            except AssertionError: pass
        assert ok,(n,'对不上时间'); ok['s']=x; new.append(ok); rough.append(n)
J=lambda o:json.dumps(o,ensure_ascii=False); rd=lambda p:open(H+p,encoding='utf-8').read()
cutsub('function frame(n,t){',"const $=q=>",'D.push(...'+J(new[:len(NEW)])+');\nObject.assign(D,'+J(dict(zip(sorted(OVR),new[len(NEW):])))+');\n'+rd('重讲_画面.js')+'\n')
sub("path=n=>(n>57?","path=n=>("+str(V4)+".includes(n)?'../../样课_配音/荷花活的画补录/H':"+str(V3)+".includes(n)?'../../样课_配音/荷花第三版补录/H':n>62||"+str(sorted(OVR))+".includes(n)?'../../样课_配音/荷花重讲补录/H':n>57?"); sub("lesson3.v2'","lesson3.v4'")
cutsub('const seq=Array.from','const gap=n','const seq='+J(SEQ)+';\nconst chapters='+J(CH)+';\n')
sub('57:1.4,58:1.2','57:1.4,63:.3,64:.8,93:.8,94:.8,95:1,96:.9,97:.9,98:1,99:2.2,100:.9,101:.9,102:2.4,103:.9,104:1,105:.9,65:1.4,68:1,70:.8,71:.8,72:.7,73:.9,74:.8,75:.8,76:.8,77:1,80:1,81:.9,84:.9,85:.8,86:.8,87:.8,90:.9,91:.9,58:1.2')
cutsub('function ask(n){','function paint(n,t,live=false)',rd('重讲_小题.js')); sub('}else quizPaint(n,t);','}')
sub('const qa=i=>i===29||i===48;','const qa=i=>i===83||i===88;')
sub('if((n===31||n===50)&&!(n-2 in memo.marks)){n-=2;offset=0}','const Q={31:83,50:88}[n];if(Q&&!(Q in memo.marks)){n=Q;offset=0}')
sub('[29,48]','[83,88]',2); sub('n===1||n===57','n===1||n===92')
sub('</style>','.v-q.q2 p{height:auto;font-size:min(4.4cqw,8.4cqh);margin:2.4cqh 0 3cqh;line-height:1.35}.v-q.q2 .o button{width:25cqw;height:36cqh}.v-q.q2 .o button svg{width:100%;height:100%}.v-q.q2 .o button em{position:absolute;left:1cqw;top:.8cqh;font:700 3.4cqw/1 var(--ui);font-style:normal;color:#8b6a3c}.v-q.q2 .o button:has(>span){width:30cqw;height:18cqh;font-size:min(5cqw,9.5cqh)}.v-q.q2 .fb{min-height:7cqh;margin-top:2cqh;font-weight:700;color:#d2452d;font-size:min(4cqw,7.6cqh)}</style>')
sub("word('想象','想象',737","word('作者想象','想象',737")
# 保险：声音停住 2.5 秒没往前走，就从停的地方重新接上；连着 3 次接不上才提示重试
sub("function speak(n,end,delay=0,offset=0){\n stop();","let stuck=0;\nfunction speak(n,end,delay=0,offset=0){\n stop();")
sub(" function loop(){\n   if(id!==token||phase==='failed')return;\n   const now=performance.now();"," let seenAt=performance.now(),seen=-1;\n function loop(){\n   if(id!==token||phase==='failed')return;\n   const now=performance.now();\n   if(!run||phase!=='voice'||document.hidden)seenAt=now;\n   else if(aud.currentTime!==seen){if(seen>=0&&aud.currentTime>offset+.5)stuck=0;seen=aud.currentTime;seenAt=now}\n   else if(now-seenAt>2500&&!aud.ended){if(++stuck>3){stuck=0;aud.pause();fail();return}speak(n,end,delay,Math.max(elapsed,.01));return}")
# 视频不显示分数，也不要“再做错题”
cutsub("$('#score').innerHTML=","\n const area=","$('#score').innerHTML=finished?'<div class=\"grade\">看完啦！</div>':'<small>第 6～7 页 · 学习视频 '+clock(total)+'</small>';")
cutsub(" if((finished||memo.done)&&(left.length||missed.length))","\n}\n$('#v0')","")
# 字幕最后不要只剩一两个字
sub("while(b+22<=i){","while(b+22<=i&&a.s.length-b>25){")
# 两朵花一朵仰起、一朵低下，要看得出来
sub("'open',-19*l)","'open',-34*l)"); sub("'open',36*r)","'open',58*r)")
open(H+'语文荷花_Codex.html','w',encoding='utf-8').write(s); print('写好',len(s),'没录',lack,'逗号没停',rough)
