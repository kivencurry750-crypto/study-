import vol,json,re
P='/Users/yulan/测试/三下预习/'
B=P+'新界面预览/'
def strip(b):
    if b[:3]==b'ID3': b=b[10+(b[6]<<21|b[7]<<14|b[8]<<7|b[9]):]
    return b
if __name__=='__main__':
    y=json.load(open(B+'voice/sx.json'))
    for fn in (15,17):
        b=strip(open(B+y['files'][fn],'rb').read()); v=[vol.lev(b[a:a+n])[:2] for t,(f,a,n,ms) in y['ix'].items() if f==fn]; print(y['files'][fn],b[:4].hex(),len(v),min(v),max(v),sorted(v)[len(v)//2])
    for i in range(1,62):
        b=strip(open(P+f'数学新录/s{i:02}.mp3','rb').read()); h=b[:200]; x=b[192:] if b[2]==0x84 else b
        print(f's{i:02}',h[:4].hex(),len(x)%144,x[:4].hex(),vol.lev(x),round(len(x)/144*24))
