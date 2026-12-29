# 做题卡里竖式的除号：左边那一笔往左下弯（原来画反了）。python3 -B 做页面/除号.py 课名… ；换草莓.py 会自动调用，练习排版.py 跑完要再跑一次本脚本
import sys,os,re
CSS='''/*除号*/
.written .dividend span:nth-child(2),#work.tasks .digitsRow strong,.tasks .division strong{border-left:0!important;border-bottom-left-radius:0!important;position:relative}
.written .dividend span:nth-child(2)::before,#work.tasks .digitsRow strong::before,.tasks .division strong::before{content:"";position:absolute;left:-13px;top:-2px;width:15px;height:calc(100% + 8px);pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 15 44' preserveAspectRatio='none'%3E%3Cpath d='M14 0C14 18 11 32 1 43' fill='none' stroke='%23284465' stroke-width='2' vector-effect='non-scaling-stroke' stroke-linecap='round'/%3E%3C/svg%3E") 0 0/100% 100% no-repeat}
#work.tasks .digitsRow strong,.tasks .division strong{margin-left:12px!important}
/*除号完*/'''
def fix(s):
    s=re.sub(r'\n?/\*除号\*/.*?/\*除号完\*/','',s,flags=re.S);k=s.index('</style>',s.rfind('<style',0,s.index('<body')));return s[:k]+'\n'+CSS+s[k:]
if __name__=='__main__':
    H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    for n in sys.argv[1:]:
        f=f'{H}/数学_{n}.html';s=open(f,encoding='utf-8').read();open(f,'w',encoding='utf-8').write(fix(s));print(n,'好')
