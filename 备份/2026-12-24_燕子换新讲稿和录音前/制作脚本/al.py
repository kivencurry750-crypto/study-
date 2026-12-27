import sys,json,os
W='/private/tmp/claude-501/s/495893865914/scratchpad/'; sys.path.insert(0,W); os.chdir(W)
from align import times
N=json.load(open('nr/new.json')); m={'files':[W+'nr/new.mp3'],'ix':{t:[0,*x] for t,x in N['ix'].items()}}
O={}
for n,t in N['K'].items():
    tt,r,T=times(m,t); O[t]=[round(x) for x in tt]; print(n,round(T),r); print('  ',' '.join('%s@%.1f'%(t[i:i+4],tt[i]/1000) for i,c in enumerate(t) if i==0 or t[i-1] in '。！？；：，、'))
json.dump(O,open('nr/t.json','w'),ensure_ascii=False)
