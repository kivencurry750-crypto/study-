from pathlib import Path
with open('补录画面.txt','w') as f:
 print(Path('补录画面.js').read_text().replace('\n',' '),'true',file=f)
 for w,h in [(1050,630),(390,844),(844,390),(1470,923),(1440,780)]:
  print(f'size {w} {h}\ntestVideo()',file=f)
 for i,t in [(1,7.3),(8,7.4),(10,4.6),(19,5.5),(22,5.9),(23,5.6),(34,6.7),(36,5.6)]:
  print(f'pose({i},{t})\npic 复听A{i:02d}.jpg',file=f)
 print("""aud.muted=true;window.choose=x=>{$('.o button[value="'+x+'"]').click();$('.submit').click();return clip};start(42,true);true
until phase==='idle'||phase==='failed'
choose('42')
wait .8
testOne(43);JSON.stringify([aud.duration,clip,checks,issues,errors])
pic 复听A43.jpg
play(46);true
until phase==='idle'||phase==='failed'
choose('7')
wait .8
testOne(48);JSON.stringify([aud.duration,clip,checks,issues,errors])
pic 复听A48.jpg
until phase==='idle'||phase==='failed'
choose('70')
wait .8
testOne(47);JSON.stringify([aud.duration,clip,checks,issues,errors])
pic 复听A47.jpg
stop();JSON.stringify([checks,issues,errors])""",file=f)
