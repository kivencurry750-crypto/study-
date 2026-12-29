import sys,time,urllib.parse,os;sys.path.insert(0,'/Users/yulan/协作/三下预习/施工方案/检查工具');os.chdir(sys.path[0]);from chrome import Page;import 拼图
S='/private/tmp/claude-501/s/004896622624/scratchpad/';p=Page('http://localhost:18765/'+urllib.parse.quote('施工方案/第二单元/语文/三课新讲法_方案.html'),1000,900);time.sleep(1);p.js("document.getElementById('yg').classList.add('on');document.getElementById('yg').scrollIntoView();1");fs=[]
for t in map(float,sys.argv[1:]):
    p.js(f'ygShow({t});1');time.sleep(.25);f=f'{S}yt_{t:05.2f}.jpg';p.shot(f,75);fs.append(f)
print(p.err);p.close();拼图.go(fs,S+'yt')
