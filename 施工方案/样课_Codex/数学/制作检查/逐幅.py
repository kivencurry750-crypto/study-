from pathlib import Path
with open('逐幅.txt','w') as f:
 print(Path('画面检查.js').read_text().replace('\n',' '),';true',file=f)
 for w,h in [(1440,780),(1050,630),(390,844),(844,390),(1470,923)]:
  print(f'size {w} {h}\ninspectFrames()',file=f)
 print("size 940 1060",file=f)
 print("""window.page=(k,t)=>{enter('video');controls(false);stage.hidden=true;$('.vtopb').hidden=true;$('.vbot').hidden=true;vp.style.display='grid';vp.style.gridTemplateColumns='repeat(2,1fr)';vp.style.alignContent='start';vp.style.gap='4px';vp.style.padding='4px';vp.style.background='#e8effc';vp.querySelectorAll('.test').forEach(x=>x.remove());for(let i=k;i<k+8&&i<=41;i++){vp.insertAdjacentHTML('beforeend','<div class="test" style="background:white;width:100%;height:258px;position:relative"><span style="position:absolute;font:16px system-ui;color:#888">'+i+'</span>'+frame(i,t<0?D[i].d-.01:t>0?t:D[i].d/2)+'</div>')}return true};true""",file=f)
 for i in [1,9,17,25,33,41]:
  print(f'page({i},-1)\npic 末{i}.jpg',file=f)
 for i in [1,9,17,25,33]:
  print(f'page({i},0)\npic 中{i}.jpg',file=f)
 print("JSON.stringify(errors)",file=f)
