import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
import re
S=HERE+''
s=open(W+'stage/新界面预览/index.html',encoding='utf8').read()
D='/Users/yulan/测试/三下预习/英语打卡新录/'
G='Amy';T='汤圆'
have=set()
for f in [D+'录音清单.txt',D+'录音清单-第2批.txt','/Users/yulan/测试/三下预习/英语新录/录音清单.txt']:
    for m in re.finditer(r'^[ed]\d+［(.+?)］(?:（改词）)?：(.+)$',open(f,encoding='utf8').read(),re.M):
        have.add((('Amy' if m[1]=='饺子' else m[1]),m[2].rstrip('.').lower()))
Ba=["Let me help. After you!","You're welcome.","Let me help.","Thank you.","After you!","Who's that man?","Nice to see you.","Nice to see you too.","How are you today?","Let's go out and play!","Mike is my classmate. He is from Canada.","Zhang Peng is my classmate. He is also my neighbour.","Miss White is my English teacher. She is very nice.","Mum, I like my new school.","Mike is my classmate.","He is also my neighbour.","Miss White is my English teacher.","She is very nice.","He is from Canada."]
Bt=["Thank you.","After you.","You're welcome.","Who's that girl?","That's our new neighbour, Amy.","Hi, Zhang Peng!","That's my new neighbour, Mr Lin.","The man is my neighbour.","The boy is my neighbour.","The woman is my neighbour.","The girl is my neighbour.","Nice to see you too."]
Bw="who after neighbour Mr classmate he she also English very boy girl woman man let help thank you're welcome who's that that's our Lin see go out Mike miss White Mum school".split()
Ca=["Zoom, look! This book is so cool!","Hello! I'm Zip. What's your name?","Hi! I'm Ra. Nice to meet you.","Bear, who's that?","Look! Pandas! We're back in China!","What a trip!","This book is so cool!"]
Ct=["Wow!","Welcome to Russia! Where are you from?","We're from China.","Nice to meet you too.","That's my neighbour, Beaver.","East or west, home is best!","What fun!"]
Cw="look this book so cool Russia we're Zip Zoom Ra bear Beaver pandas back in east or west home best trip fun meet hello nice".split()
n=69
def mk(name,nm,a,t,w,hard,no):
    global n
    out=[];st=n
    for who,L in ((G,a),(T,t),(T,[x+'.' for x in w])):
        for x in L:
            k=(who,x.rstrip('.').lower())
            if k in have: print('have',k); continue
            have.add(k); out.append(f'd{n}［{who}］：{x}'); n+=1
    src=open(D+'录音清单-第2批.txt',encoding='utf8').read()
    req=src[src.index('【录音要求】'):src.index('【容易读错的地方】')].replace('d27.mp3',f'd{st}.mp3')
    who=src[src.index('【角色和声音】'):src.index('【录音要求】')]
    open(D+nm,'w',encoding='utf8').write(f"英语第一单元 {name}打卡录音清单，第 {no} 批（共 {n-st} 句，d{st} 到 d{n-1}）\n这一批只有汤圆和 Amy 两个声音，没有张鹏。\n\n{who}{req}【容易读错的地方】\n{hard}\n\n【句子】\n"+'\n'.join(out)+'\n')
    print(nm,n-st,st,n-1)
mk('B 部分（第 4、5、6 课）',"录音清单-第3批-B部分.txt",Ba,Bt,Bw,"neighbour 读 /ˈneɪbə(r)/，gh 不出声\nwoman 读 /ˈwʊmən/，man 读 /mæn/，要能听出不同\nMr 读 /ˈmɪstə(r)/，不要一个字母一个字母读\nEnglish 重音在最前面，结尾的 sh 要读出来\nthat's、who's：结尾的 s 要读出来　you're 连在一起读\nLin 是中文姓“林”，White 的 h 不用特别读",3)
mk('C 部分（第 7 课 Reading time 故事）',"录音清单-第4批-C部分.txt",Ca,Ct,Cw,"Russia 读 /ˈrʌʃə/\nBeaver 读 /ˈbiːvə(r)/，bear 读 /beə(r)/，要能听出不同\npandas：结尾的 s 要读出来　we're 连在一起读\nZip、Zoom、Ra 是故事里的名字，Ra 读 /rɑː/\nWow! 和 What a trip!、What fun! 要读出高兴的语气",4)
