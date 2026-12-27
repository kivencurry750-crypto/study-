# 把 mp3 解成采样，算长短、口型、每个字大概在第几秒；单音取段调音量
import array,subprocess,os,math,json,wave,hashlib,re
R='/Users/yulan/协作/三下预习/'; Q=R+'施工方案/样课_配音/英语拼读补录/'; SR=24000
TMP='/private/tmp/claude-501/s/795398056732/scratchpad/enwav/'; os.makedirs(TMP,exist_ok=True)
def pcm(f):
    o=TMP+hashlib.md5((f+str(os.path.getmtime(f))).encode()).hexdigest()+'.wav'
    if not os.path.exists(o): subprocess.run(['afconvert','-f','WAVE','-d',f'LEI16@{SR}','-c','1',f,o],check=True)
    b=open(o,'rb').read(); i=12
    while b[i:i+4]!=b'data': n=int.from_bytes(b[i+4:i+8],'little'); i+=8+n+n%2
    n=int.from_bytes(b[i+4:i+8],'little')//2*2; return array.array('h',b[i+8:i+8+n])
rms=lambda x:math.sqrt(sum(v*v for v in x)/max(1,len(x)))
def env(a,h=.01): k=int(SR*h); return [rms(a[i:i+k]) for i in range(0,len(a),k)]
def info(f,text):
    a=pcm(f); e=env(a); top=sorted(e)[int(len(e)*.95)] or 1; v=[x>top*.06 for x in e]; d=len(a)/SR
    lip=''.join(str(min(9,int(max(e[i:i+8] or [0])/top*9))) for i in range(0,len(e),8))
    w=[0 if re.match(r'[\s，。！？、：,.!?“”…]',c) else 1 if '\u4e00'<=c<='\u9fff' else .4 for c in text]; tot=sum(w) or 1; vo=[i for i,x in enumerate(v) if x] or [0]
    t=[];s=0
    for x in w: t.append(round(vo[min(len(vo)-1,int(s/tot*len(vo)))]*.01,2)); s+=x
    return round(d,2),lip,t
def parts(f,n):   # n 段的开始时间：找最长的 n-1 个停顿
    a=pcm(f); e=env(a); top=sorted(e)[int(len(e)*.95)] or 1; v=[x>top*.05 for x in e]; on=[i for i,x in enumerate(v) if x]; g=[(b-a_,b) for a_,b in zip(on,on[1:]) if b-a_>8]
    g=sorted(sorted(g,reverse=True)[:n-1],key=lambda x:x[1]); return [round(x*.01,2) for x in [on[0]]+[b for _,b in g]], len(g)==n-1
PICK=json.load(open(R+'备份/英语打卡生成脚本/视频补充预览/拼读取段.json',encoding='utf-8'))
def save(x,o):
    w=wave.open(TMP+'x%d.wav'%os.getpid(),'wb'); w.setparams((1,2,SR,0,'NONE','')); w.writeframes(array.array('h',[int(v) for v in x]).tobytes()); w.close(); subprocess.run(['afconvert','-f','m4af','-d','aac','-b','64000',TMP+'x%d.wav'%os.getpid(),o],check=True)
def level(x,quiet):
    g=min(32768*10**((-20 if quiet else -16)/20)/(rms(x) or 1),32768*.8/max(1,max(map(abs,x)))); x=[v*g for v in x]
    for q in range(min(120,len(x))): x[q]*=q/120
    for q in range(min(720,len(x))): x[-1-q]*=q/720
    return x
OLD={'æ':'S-ae','f':'S-f','t':'S-t','ər':'S-er','uː':'S-oo','n':'S-n','eɪ':'S-ei','b':'S-b','m':'S-m','w':'S-w','ə':'S-uh','ə(r)':'S-uh','k':'S-k','s':'S-s','iː':'S-ee','er':'S-air','i':'S-ee','d':'S-d','r':'S-r'}
NEW={'h':'s_h','g':'s_g','ɜːr':'s_ir','ɜː':'s_er3','ɑː':'s_ah','ɫ':'s_l1','l':'s_l2','ɔɪ':'s_oy','ʊ':'s_oo','ɪ':'s_ih','ŋ':'s_ng','ʃ':'s_sh','v':'s_v'}
QUIET={'t','k','f','s','h','ʃ'}
def sound(p,here,rec):   # 返回 (文件, 长短) 或 None
    os.makedirs(here+'单音',exist_ok=True)
    if p in OLD:
        k=OLD[p]; b,e,*o=PICK[k]; src=R+o[0] if o else Q+k+'.mp3'; e=min(e,b+.36) if p=='i' else e; name='单音/'+k+('_短' if p=='i' else '')+'.m4a'
        if not os.path.exists(here+name): a=pcm(src); save(level(list(a[max(0,int((b-.02)*SR)):int((e+.05)*SR)]),p in QUIET),here+name)
    else:
        src=next((d+NEW[p]+'.mp3' for d in (rec,here+'录音_英式/',R+'施工方案/第二单元/英语/录音/') if os.path.exists(d+NEW[p]+'.mp3')),rec+NEW[p]+'.mp3'); name='单音/'+NEW[p]+'.m4a'
        if not os.path.exists(src): return None
        if not os.path.exists(here+name) or os.path.getmtime(here+name)<os.path.getmtime(src):
            a=pcm(src); en=env(a); top=max(en); on=[i for i,x in enumerate(en) if x>top*.05]; save(level(list(a[max(0,on[0]*240-480):(on[-1]+3)*240]),p in QUIET),here+name)
    return name,round(len(pcm(here+name))/SR,2)
