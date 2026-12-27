# python3 -B 剪纯音.py ：从 录音_拉长音/ 的真单词里剪纯音，换 单音/；再把分块录音里不纯的那一块换掉，存 录音_换音/
import sys,os; ME=os.path.dirname(os.path.abspath(__file__)); H=os.path.dirname(ME)+'/'
sys.path.insert(0,'/Users/yulan/协作/三下预习/施工方案/第一单元/英语/做页面'); import 音频 as au
SR=24000
CUT={'s_l2':('e03',.05,.42,0),'s_l1':('e14',1.0,1.38,0),'s_th':('e04',.2,.72,1),'S-f':('e06',.1,.5,1),'S-r':('e09',.05,.25,0),'S-w':('e10',.04,.25,0),'S-ee_短':('e12',.3,.51,0),'s_p':('e15',.145,.22,1),'S-b':('e16',.02,.1,0),'S-d':('e17',.015,.095,0),'s_g':('e18',.02,.1,0)}
P={}
for k,(f,b,e,q) in CUT.items():
    a=au.pcm(H+'录音_拉长音/'+f+'.mp3'); x=au.level(list(a[int(b*SR):int(e*SR)]),q); P[k]=x
    pad=[0]*int(.03*SR); au.save(pad+x+pad,H+'单音/'+k+'.m4a')
_s=list(au.pcm(H+'单音/S-s.m4a')); P['sl']=_s[int(.02*SR):-int(.05*SR)]+P['s_l2'][int(.03*SR):]
# 录音编号:(换第几块, 纯音)
FIX={'a51':(0,'sl'),'a11':(0,'s_l2'),'a28':(0,'s_l2'),'a57':(0,'s_l2'),'a34':(0,'S-r'),'a40':(0,'S-f'),'a45':(0,'s_th'),'b34':(0,'S-d'),'b40':(0,'S-f'),'b46':(1,'s_l1')}
for r,(k,p) in FIX.items():
    src=next(H+d+r+'.mp3' for d in('录音_英式/','录音/') if os.path.exists(H+d+r+'.mp3')); a=list(au.pcm(src)); c,ok=au.parts(src,3); assert ok,r
    b=int(max(0,c[k]-.06)*SR); e=int((c[k+1]-.06)*SR); gap=[0]*int(.62*SR)
    au.save(a[:b]+[0]*int(.06*SR)+P[p]+gap+a[e:],H+'录音_换音/'+r+'.m4a'); print(r,c,'->',au.parts(H+'录音_换音/'+r+'.m4a',3))
