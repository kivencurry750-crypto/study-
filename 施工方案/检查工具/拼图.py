# python3 -B 拼图.py 输出前缀 图1 图2 …：每 12 张拼成一张大图
import sys,json,time,os,base64; from chrome import Page
def go(fs,o):
    q=Page('about:blank',1500,760)
    for i in range(0,len(fs),12):
        h='<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;font:13px sans-serif">'+''.join(f'<div><img style="width:100%" src="data:image/jpeg;base64,{base64.b64encode(open(f,"rb").read()).decode()}"><br>{os.path.basename(f)[:-4]}</div>' for f in fs[i:i+12])+'</div>'
        q.js('document.body.style.margin=0;document.body.innerHTML='+json.dumps(h)+';1'); time.sleep(.5); q.shot(f'{o}{i//12}.jpg',72)
    q.close()
if __name__=='__main__': go(sys.argv[2:],sys.argv[1])
