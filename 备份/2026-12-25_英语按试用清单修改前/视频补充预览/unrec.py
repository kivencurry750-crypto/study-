import re,json
t=open('/Users/yulan/测试/三下预习/shikan-yingyu-shipin.html',encoding='utf-8').read()
A=json.loads(re.search(r'window\.PV_AUD=(\{.*?\})</script>',t,re.S)[1]); print('AUD',len(A),[k for k,v in A.items() if v[1]<500 or v[1]>12000])
