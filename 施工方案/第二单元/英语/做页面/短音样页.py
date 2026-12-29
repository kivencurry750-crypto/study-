# python3 -B 短音样页.py ：量 录音_短音样音 每个音的起止，写出 拼读样音_短音版.html
import sys,os,json;H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';sys.path.insert(0,H+'../../第一单元/英语/做页面')
from 音频 import pcm,rms,SR
W=[('long','长的',[('l','l'),('o','ɒ'),('ng','ŋ')]),('body','身体',[('b','b'),('o','ɒ'),('d','d'),('y','i')]),('leg','腿',[('l','l'),('e','e'),('g','g')]),('thin','瘦的',[('th','θ'),('i','ɪ'),('n','n')]),('right','对的',[('r','r'),('igh','aɪ'),('t','t')])];L=[]
for i,(w,c,p) in enumerate(W,1):
    f=f'录音_短音样音/w0{i}.mp3';a=pcm(H+f);k=240;e=[rms(a[j:j+k]) for j in range(0,len(a)-k,k)];top=sorted(e)[int(len(e)*.95)];g=[];s=None;last=0
    for j,x in enumerate(e+[0]*40):
        if x>top*.05:
            if s is None:s=j
            last=j
        elif s is not None and j-last>34: g.append([s/100,(last+1)/100]);s=None
    assert len(g)==len(p)+2,(w,g);L.append(dict(w=w,c=c,p=p,f=f+'?v=%d'%os.path.getmtime(H+f),T=g))
open(H+'拼读样音_短音版.html','w',encoding='utf-8').write('''<!DOCTYPE html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>拼读样音 短音版</title>
<style>body{font-family:-apple-system,"PingFang SC",sans-serif;background:#f3effc;margin:0;padding:24px 16px;color:#33302c}main{max-width:900px;margin:auto}h1{font-size:28px;margin:0 0 6px}p{font-size:18px;line-height:1.6;margin:6px 0 18px}.c{background:#fff;border:3px solid #6b3fbd;border-radius:20px;padding:18px 20px;margin:0 0 18px;display:flex;flex-wrap:wrap;gap:12px 28px;align-items:center}.w{flex:1 1 300px;display:flex;justify-content:center;gap:6px}.w div{text-align:center;padding:4px 12px;border-radius:14px;color:#6b3fbd;font-size:68px;font-weight:800;line-height:1.15;transition:transform .12s}.w i{display:block;font:500 25px sans-serif;color:#7a6a52}.w .on{background:#ffe08a;color:#d23b2f;transform:scale(1.12)}.b{flex:1 1 260px;font-size:22px}button{font:600 22px inherit;padding:14px 22px;border-radius:14px;border:0;background:#6b3fbd;color:#fff;cursor:pointer;margin-top:8px}</style>
<main><h1>拼读样音　照您发的视频重做</h1><p>每个音短、干脆、一样响。先一个音一个音念，再连着慢读，最后正常读。</p><div id="o"></div></main><script>
const S='''+json.dumps(L,ensure_ascii=False)+''',o=document.getElementById('o'),A=new Audio(),C={};let run=0;
S.forEach((x,i)=>o.insertAdjacentHTML('beforeend','<div class="c" id="c'+i+'"><div class="w">'+x.p.map(p=>'<div>'+p[0]+'<i>/'+p[1]+'/</i></div>').join('')+'</div><div class="b">'+x.w+'　'+x.c+'<br><button data-i="'+i+'">听一听</button></div></div>'));
document.querySelectorAll('button').forEach(b=>b.onclick=async()=>{const id=++run,x=S[+b.dataset.i],el=[...document.querySelectorAll('#c'+b.dataset.i+' .w div')];document.querySelectorAll('.on').forEach(e=>e.classList.remove('on'));
 try{A.src=C[x.f]=C[x.f]||URL.createObjectURL(await(await fetch(x.f)).blob());await A.play();(function f(){if(id!==run)return;const t=A.currentTime,k=x.T.findIndex(([a,z])=>t>=a-.03&&t<=z+.12);el.forEach((e,j)=>e.classList.toggle('on',!A.ended&&k>=0&&(k>=el.length||k===j)));if(A.ended){window.OK=(window.OK||0)+1;return}requestAnimationFrame(f)})()}catch(e){window.ERR=String(e)}});
</script></html>''');print([x['T'] for x in L])
