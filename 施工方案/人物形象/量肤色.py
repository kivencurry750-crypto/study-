# 量图上几处的颜色。用法：python3 量肤色.py 图 x,y [x,y…]（原图像素，取 21×21 平均）
import sys,subprocess,struct,tempfile,os
f=tempfile.mktemp('.bmp'); subprocess.run(['sips','-s','format','bmp',sys.argv[1],'--out',f],check=True,capture_output=True)
b=open(f,'rb').read(); os.remove(f); o,=struct.unpack_from('<I',b,10); w,h=struct.unpack_from('<ii',b,18); n=struct.unpack_from('<H',b,28)[0]//8; r=(w*n+3)//4*4
for a in sys.argv[2:]:
    x,y=map(int,a.split(',')); P=[]
    for j in range(y-10,y+11):
        for i in range(x-10,x+11):
            k=o+((h-1-j) if h>0 else j)*r+i*n; P.append((b[k+2],b[k+1],b[k]))
    c=[round(sum(p[q] for p in P)/len(P)) for q in range(3)]; print(a,c,'#%02X%02X%02X'%tuple(c))
