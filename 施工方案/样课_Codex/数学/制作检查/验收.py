from pathlib import Path
with open('验收.txt','w') as f:
 print(Path('画面检查.js').read_text().replace('\n',' '),';true',file=f)
 print("pic 封面复验.jpg",file=f)
 print("""window.checkOther=()=>{const mistakes=[];let checks=0;for(let i=42;i<=63;i++){for(let t of [0,D[i].d/2,D[i].d-.01]){let s=caption(i,t,i>49);if(!s||/NaN|undefined/.test(s))mistakes.push(i);checks++}if(pieces[i].join('')!==D[i].s||cuts[i].length!==pieces[i].length-1)mistakes.push(i)}for(let [n,c] of Object.entries(reveal)){for(let k=0;k<c.length;k+=2)if(caption(+n,c[k]-.01).replace(/<[^>]+>/g,'').includes(c[k+1]))mistakes.push([n,c[k+1]])}return JSON.stringify({checks,mistakes})};checkOther()""",file=f)
 print("""window.checkWork=()=>{let max=0,issues=[];for(let i=0;i<EX.length;i++){work(i);if($('#expr b')||$('#expr').textContent.trim()!==EX[i][0]||!$('#act').innerText.includes('我做好了，看讲解'))issues.push(i);$('#act button').click();if($('#expr b').innerText!==EX[i][1]||$('#explain').textContent!==D[50+i].s)issues.push(i);max=Math.max(max,document.documentElement.scrollHeight);stop()}return JSON.stringify([innerWidth,innerHeight,issues,max])};aud.muted=true;true""",file=f)
 for w,h in [(1440,780),(1050,630),(390,844),(844,390),(1470,923)]:
  print(f'size {w} {h}\ninspectFrames()\ncheckWork()',file=f)
  if w==390: print("pic 做一做复验.jpg",file=f)
 print("""size 1440 780
enter('video');clip=shot=7;elapsed=2.8;lastPaint=-1;paint(7,2.8,true);true
pic 皱眉.jpg
window.finding=[];window.showMarks=()=>JSON.stringify([mode,clip,quiz?.tries,$('.o')?.innerText,memo.marks,errors]);window.pick=x=>{$('.o button[value="'+x+'"]').click();$('.submit').click();return showMarks()};start(42,true);rate=2;aud.playbackRate=rate;true
until phase==='idle'||phase==='failed'
pick('24')
until phase==='idle'||phase==='failed'
showMarks()
pick('42')
until shot===25||phase==='failed'
play(46);true
until phase==='idle'||phase==='failed'
pick('7')
until phase==='idle'||phase==='failed'
showMarks()
pick('700')
until shot===37||phase==='failed'
home(true);$('#actions button:nth-child(2)').click();showMarks()
until phase==='idle'||phase==='failed'
pick('42')
until clip===46&&phase==='idle'||phase==='failed'
pick('70')
until mode==='home'||phase==='failed'
JSON.stringify([mode,errors,$('#score').innerText])
$('#actions button').click();showMarks()
$('#vx').click();$('#actions button:last-child').click();showMarks()
$('#return').click();showMarks()
history.back();true
wait .7
showMarks()""",file=f)
