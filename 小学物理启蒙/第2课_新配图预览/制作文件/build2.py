import re,os,subprocess,array,struct,wave,json,sys
S='/private/tmp/claude-501/s/723213812361/scratchpad/'; sys.path.insert(0,S+'src')
from script import SL,WR
W=S+'work/'; T=S+'tts/'; os.makedirs(T,exist_ok=True); REC=os.environ.get('REC','')   # 真录音文件夹
SR=24000
def pcm(p):
    o=T+'x.wav'; subprocess.run(['afconvert','-f','WAVE','-d','LEI16@%d'%SR,'-c','1',p,o],check=True)
    b=open(o,'rb').read(); a=array.array('h',b[b.find(b'data')+8:])
    # 去掉头尾空白
    n=240; e=[max(map(abs,a[i:i+n]),default=0)>260 for i in range(0,len(a),n)]
    i=e.index(True)*n; j=(len(e)-e[::-1].index(True))*n
    return a[max(0,i-n*3):j+n*3]
def clip(i,spk,x):
    if REC:
        for ext in('mp3','m4a','wav'):
            p=f'{REC}/{i}.{ext}'
            if os.path.exists(p): return pcm(p)
    import hashlib; p=T+hashlib.md5((spk+x).encode()).hexdigest()+'.aiff'
    if not os.path.exists(p): subprocess.run(['say','-v','Tingting' if spk=='t' else 'Shelley (中文（中国大陆）)','-r','175' if spk=='t' else '185','-o',p,x],check=True)
    return pcm(p)
def save(a,name):
    w=wave.open(T+'o.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(a.tobytes());w.close()
    subprocess.run(['afconvert','-f','m4af','-d','aac','-b','64000',T+'o.wav',W+'audio_l2/'+name+'.m4a'],check=True)
THINK={'look':1.2,'snowthink':3.0,'howhot':.5}
import time; VER=time.strftime('%m%d%H%M%S')
n=0; out=[]; lst=[]
for si,s in enumerate(SL):
    buf=array.array('h',[0]*int(SR*.25)); at=[]; ls=[]
    for li,(sp,sc,x) in enumerate(s['L']):
        n+=1; i='w%02d'%n; lst.append((i,sp,x)); at.append(0 if li==0 else round(len(buf)/SR,2))
        buf+=clip(i,sp,x)+array.array('h',[0]*int(SR*(THINK.get(sc,.45))))
        ls.append(dict(spk=sp,sc=sc,txt=x,mood='smile'))
    save(buf,'n%d'%si)
    d=dict(chap=s['chap'],mode=s['mode'],dur=round(len(buf)/SR,2),at=at,lines=ls)
    if 'ask' in s: d['ask']=s['ask']
    out.append(d)
for k,(i,x) in enumerate(WR): 
    lst.append(('w%02d'%(n+1+k),'t',x)); save(clip('w%02d'%(n+1+k),'t',x),i)
json.dump(lst,open(S+'list.json','w'),ensure_ascii=False)
h=open(S+'v3.html').read()
def sub(a,b,n=1):
    global h
    c=h.count(a); assert c==n,(c,a[:70]); h=h.replace(a,b)
i=h.index('function buildSceneFX('); j=h.index('  // =====================================================================\n  // 第 1 幕',i); k=h.index("const TALK_SEQ",j)
h=h[:j]+open(S+'src/scenes2.js').read()+'\n'+h[k:]
i=h.index('const SLIDES = ['); j=h.index('\n];',i)+3
h=h[:i]+'const SLIDES = '+json.dumps(out,ensure_ascii=False,indent=1)+';'+h[j:]
a=h.index('function getTurnInfo('); b=h.index('function getProg(',a)
h=h[:a]+'''function getTurnInfo(S, p) {
  const sec = clamp(p) * S.dur, at = S.at;
  let i = at.length - 1;
  while (i > 0 && sec < at[i]) i--;
  const end = i + 1 < at.length ? at[i + 1] : S.dur;
  return { idx: i, lp: clamp((sec - at[i]) / (end - at[i]), 0, 1) };
}

'''+h[b:]
sub('下雪（水汽直接变冰晶，叫<b>凝华</b>）往外<b>放热</b>','下雪（水汽变成雪花）往外<b>放热</b>')
sub("融成巧克力酱","熔成巧克力酱")
sub("标准大气压下，正在熔化的冰水混合物的温度是多少？","杯子里的冰正在熔化，有冰也有水，这时温度是多少？")
sub("为什么雪融化（熔化）时会感觉更冷","为什么雪熔化时会感觉更冷")
sub("const melt = clamp((labHeat - 20) / 55);","const melt = clamp((labHeat - 25) / 45);")
sub("const sz = Math.max(0.18, 1 - melt * 0.8);","const sz = labMat === 'ice' ? 1 - melt : Math.max(0.18, 1 - melt * 0.8);")
sub("speak(fb, null, null);","speak(fb, null, ask.wrongClip || null);")
sub("}, 's' + vi);","}, 'n' + vi);")
a=h.index("$('#bubbleLayer').innerHTML ="); b=h.index(": '';",a)+5
h=h[:a]+"$('#bubbleLayer').innerHTML = '';"+h[b:]
sub('<g id="topPill" transform="translate(640, 108)"></g>','<g id="topPill" transform="translate(640, 56)"></g>')
sub('.stage-bg3d.paper-hide {','.cinema-box.vp-box.ctl #topPill, .cinema-box.vp-box:hover #topPill { opacity: 0; }\n.stage-bg3d.paper-hide {')
sub("Math.sin(t / 95) * 14","Math.sin(t / 190) * 6",2)

sub('标准大气压下，冰正在熔化的时候，冰水混合物的温度会稳稳保持在零度，直到冰全化完才继续升温。',WR[2][1])
sub("speak(Q.ex, null, 'q' + qi);","speak(Q.ex, null, qi === 2 ? 'w3' : 'q' + qi);")
# ---- 播放器 ----
a=h.index('function getProg(t) {'); z=h.index('\n}\n',a)+3
h=h[:a]+"""function getProg(t) {
  const S = SLIDES[vi];
  if (!$('#popQ').hidden) return 1;                         // 答题时画面停在最后一句
  if (player.src.includes('/n' + vi + '.m4a')) {
    if (player.ended) return 1;
    return clamp(player.currentTime / S.dur, 0, 1);         // 画面只跟着声音走
  }
  return askedSet.has(vi) ? 1 : 0;
}
"""+h[z:]
sub("if (!voiceOn) { onEnd?.(); return; }","if (!voiceOn && !clipId) { onEnd?.(); return; }")
sub("  if (!voiceOn) stopVoice();\n","  player.muted = !voiceOn;\n  if (!voiceOn && 'speechSynthesis' in window) speechSynthesis.cancel();\n")
sub("    if (voiceOn) {\n","    {\n")
h=re.sub(r"\.cinema-box\.vp-box\.ctl ([^,{\n]+),\s*\.cinema-box\.vp-box:hover \1 \{",r".cinema-box.vp-box.ctl \1 {",h)
h=h.replace(".cinema-box.vp-box:hover .vp-topb,\n.cinema-box.vp-box:hover .vp-bot {",".cinema-box.vp-box.ctl .vp-bot {")
assert 'vp-box:hover' not in h
sub("  if (box && !autoPlay) box.classList.add('ctl');","  if (box && !autoPlay) box.classList.add('ctl');\n  if (autoPlay && typeof wakeCtl === 'function') setTimeout(wakeCtl, 0);")

a=h.index("      pausedClip = null; if (changed) renderSlide(autoPlay);"); z=h.index("      if (curTab === 'vid') drawVidFrame(performance.now());",a)
h=h[:a]+"""      const goTo = () => { player.currentTime = localT; };
      $('#popQ').hidden = true;
      if (autoPlay) { pausedClip = null; renderSlide(true); }
      else {
        renderSlide(false); stopVoice();
        player.src = `audio_l2/n${vi}.m4a?v=%s`; player.load();
        pausedClip = { vi, time: Math.max(0.06, localT), elapsedMs: localT * 1000 };
      }
      if (player.readyState >= 1) goTo(); else player.addEventListener('loadedmetadata', goTo, { once: true });
      sceneT0 = performance.now() - localT * 1000;
""" % VER + h[z:]
sub("      const changed = (targetIdx !== vi);\n",""); sub("      const lp = SLIDES[vi].dur > 0 ? localT / SLIDES[vi].dur : 0;\n","")
sub("?v=humor1","?v="+VER)

# 声音先整段取回来，拖进度条才准（本机服务器不支持从中间取）
sub("function speak(text, onEnd, clipId) {","""const clipBlob = {};
const clipSrc = id => clipBlob[id] || `audio_l2/${id}.m4a?v=%s`;
if (location.protocol.startsWith('http')) (async () => {
  for (const id of ['n0','n1','n2','n3','n4','n5','n6','n7']) {
    try { const r = await fetch(clipSrc(id)); if (r.ok) clipBlob[id] = URL.createObjectURL(await r.blob()); } catch (e) {}
  }
})();
let curClip = '';
function speak(text, onEnd, clipId) {""" % VER)
sub("    player.src = `audio_l2/${clipId}.m4a?v=%s`;" % VER,"    player.src = clipSrc(clipId); curClip = clipId;")
sub("        player.src = `audio_l2/n${vi}.m4a?v=%s`; player.load();" % VER,"        player.src = clipSrc('n' + vi); curClip = 'n' + vi; player.load();")
sub("player.src.includes('/n' + vi + '.m4a')","curClip === 'n' + vi")
sub('.stage-bg3d.paper-hide {','.cinema-box.vp-box .vsub .spk-t, .cinema-box.vp-box .vsub .spk-j { display: inline; margin: 0; }\n.cinema-box.vp-box:not(.ctl) .vsub { font-size: clamp(13px, 2.12cqw, 34px); line-height: 1.3; padding: 4px 26px; display: block; align-content: center; text-align: center; }\n.stage-bg3d.paper-hide {')
m=re.search(r'\n\s*<g id="topPill"[^\n]*</g>',h); pill=m.group(0); h=h.replace(pill,''); m=re.search(r'\n\s*<g id="propLayer"[^\n]*</g>',h); h=h[:m.end()]+pill+h[m.end():]
sub('.stage-bg3d.paper-hide {','.canvas-box canvas { object-fit: contain; }\n.stage-bg3d.paper-hide {')
PV=not REC
if PV: sub('<h1>温度计与熔化凝固</h1>','<h1>温度计与熔化凝固（预览 · 临时声音）</h1>') if '<h1>温度计与熔化凝固</h1>' in h else print('no h1')
open(W+'v5.html','w').write(h); print(len(lst),[d['dur'] for d in out],sum(d['dur'] for d in out))
