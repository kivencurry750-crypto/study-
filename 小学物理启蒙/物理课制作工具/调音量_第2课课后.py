import wave,array,math,subprocess,os,struct
R='/Users/yulan/协作/三下预习/物理第2课新录/'; O=R+'音量调好/'; os.makedirs(O,exist_ok=True)
for i in (82,87,88,90,93,116):
    p=f'rec/g/w{i}f.wav'; subprocess.run(['afconvert','-f','WAVE','-d','LEF32','-c','1',R+f'w{i}.mp3',p],check=True)
    d=open(p,'rb').read(); k=d.index(b'data'); n=struct.unpack('<I',d[k+4:k+8])[0]; s=array.array('f',d[k+8:k+8+n]); r=24000; m=r//50
    e=[math.sqrt(sum(x*x for x in s[a:a+m])/m) for a in range(0,len(s)-m,m)]; th=max(e)*.08; v=[x for x in e if x>th]; rms=math.sqrt(sum(x*x for x in v)/len(v)); g=10**(-15/20)/rms; pk=max(map(abs,s))
    q=sorted(e)[:max(3,len(e)//12)]; noise=20*math.log10(sum(q)/len(q)*g+1e-9)
    out=array.array('h',[int(max(-1,min(1,(x*g if abs(x*g)<.8 else math.copysign(.8+.18*math.tanh((abs(x*g)-.8)/.18),x))))*32767) for x in s])
    w=wave.open(O+f'w{i}.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(r); w.writeframes(out.tobytes()); w.close(); print(i,'x%.0f'%g,'峰值前%.2f'%(pk*g),'静处噪声 %.0f dB'%noise)
# w96 开头多念了一声“诶”，剪掉
import json,hashlib
subprocess.run(['afconvert','-f','WAVE','-d','LEI16','-c','1',R+'w96.mp3','rec/g/w96.wav'],check=True)
w=wave.open('rec/g/w96.wav'); r=w.getframerate(); s=array.array('h',w.readframes(w.getnframes()))[int(.47*r):]
w=wave.open(O+'w96.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(r); w.writeframes(s.tobytes()); w.close()
json.dump({f'w{i}':hashlib.md5(open(R+f'w{i}.mp3','rb').read()).hexdigest() for i in (82,87,88,90,93,96,116)},open(O+'来源.json','w'),indent=1)
