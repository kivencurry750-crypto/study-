# 从预览页里取三个视频没录音的句子
import re,json,subprocess
t=open('/Users/yulan/测试/三下预习/shikan-yingyu-shipin.html',encoding='utf-8').read()
aud=json.loads(re.search(r'window\.PV_AUD=(\{.*?\})</script>',t,re.S)[1])
def seg(a,b): i=t.index("'%s': ["%a); return t[i:t.index("'%s': ["%b,i)]
for a,b in (('en1-w1','en1-p5'),('en1-p4','en1-w1'),('en1-p6','en1-p7')):
    s=seg(a,b); out=[]
    for l in s.split('\n'):
        c=[]
        if 'EN1N(' in l or 'EN1M(' in l or r'\u200b\u200c' in l: c=[x.replace("\\'","'") for x in re.findall(r"'((?:\\'|[^'\\]|\\u\w{4})*)'",l)]
        out+= c
    print('==',a); print('\n'.join(x for x in out if re.search('[。？！.?!]$',x.replace('\\u200b','').replace('\\u200c','')) and re.sub('^(Amy|饺子)：','',x) not in aud))
