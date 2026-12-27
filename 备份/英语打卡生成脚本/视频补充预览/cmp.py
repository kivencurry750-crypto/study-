import sys
exec(open('ses.py').read())
import subprocess
def cut(f,a,b,o):
    x=rdw(f)[int(a*24000):int(b*24000)]; w=wave.open(o,'wb'); w.setparams((1,2,24000,0,'NONE','')); w.writeframes(x.tobytes()); w.close()
def sh(f,a,b,step=.02):
    print('##',f,a,b); cut(f,a,b,'nw/_c.wav'); show('nw/_c.wav',step)
