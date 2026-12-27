from PIL import Image,ImageDraw
from pathlib import Path
for j in range(1,58,7):
 xs=list(range(j,min(j+7,58)))
 out=Image.new('RGB',(1260,len(xs)*230),'#eee9e1')
 for k,i in enumerate(xs):
  for r in range(3):
   f=Path(f'H{i}-{r}.jpg')
   if f.exists():
    im=Image.open(f).crop((55,25,1128,651)).resize((390,228),Image.Resampling.LANCZOS)
    out.paste(im,(52+r*400,k*230))
  ImageDraw.Draw(out).text((3,105+k*230),'H%02d'%i,fill='#141414',font_size=19)
 out.save('审图%d.jpg'%j,quality=92)
