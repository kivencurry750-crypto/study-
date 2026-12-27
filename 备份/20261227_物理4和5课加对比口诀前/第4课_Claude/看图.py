# 用法：python3 看图.py 输出前缀 f01 f02 …（每幅排开头、中间、结尾）
import sys; sys.path.insert(0,'/Users/yulan/协作/三下预习/施工方案/检查工具'); sys.dont_write_bytecode=True
from chrome import Page; import urllib.parse,json,time
p=Page('http://localhost:18765/'+urllib.parse.quote('新界面预览/物理第4课_Claude.html')+'#kx1',1500,1130)
try:
    for _ in range(30):
        if p.js('!!(window.PH4&&PH4.check&&document.readyState==="complete")'): break
        time.sleep(.5)
    print(p.js('JSON.stringify(window.PH4?PH4.check():"没有PH4")')[:1500]); print('报错',p.err[:5])
    L=sys.argv[2:]; n=4
    for i in range(0,len(L),n):
        p.js('PH4.sheet(...%s)'%json.dumps(L[i:i+n])); time.sleep(.3); p.shot(f'{sys.argv[1]}{i//n}.jpg',72)
finally: p.close()
