import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
S=W+'www/'
b=open(W+'stage/三下预习课_双击有声音.html',encoding='utf8').read()
f='''<script>window.__bad=[];window.__heard=[];window.SpeechRecognition=class{start(){setTimeout(()=>this.onstart?.(),50);this.t=setTimeout(()=>{const w=[...document.querySelectorAll('.walk')].pop(),e=(window.__say?{textContent:window.__say()}:null)||w.querySelector('.tkn.on .tx')||w.querySelector('.we');let s=(e?.textContent||'').replace('...','Kevin').replace(/说出.*/,'');const i=__bad.indexOf(s.trim());if(i>=0){__bad.splice(i,1);s=s.split(' ').slice(0,2).join(' ');if(!/ /.test(s))s='banana'}__heard.push(s.trim());const r=[{transcript:s}];r.isFinal=true;this.onresult?.({results:[r],resultIndex:0});setTimeout(()=>this.stop(),50)},150)}stop(){if(this.d)return;this.d=1;clearTimeout(this.t);setTimeout(()=>this.onend?.(),20)}abort(){this.stop()}};window.webkitSpeechRecognition=window.SpeechRecognition;</script>'''
a='      t = nk(t);\n';assert b.count(a)==1;b=b.replace(a,a+'(window.__pl||=[]).push(t);\n');a='  return enSay(b, { voice, rate });';assert b.count(a)==1;b=b.replace(a,'(window.__pl||=[]).push("TTS "+t);'+a)
i=b.index('<head>')+6
open(S+'off.html','w',encoding='utf8').write(b[:i]+f+b[i:])
