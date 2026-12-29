# python3 -B 做页面/除号时机.py：÷、被除数、除数讲到“用除法”才出来（家长 12-29 要求）。页面和画面源文件一起改，可反复跑
import os
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
R=[# 笔算 2、3 共用的 whyDivide
("stage=rem?3:Y('用除法')?2:t>=T(partsCue)?1","ask=!rem&&Y('求每份')&&!Y('用除法'),stage=rem?3:Y('用除法')?2:ask?-1:t>=T(partsCue)?1"),
(" h+=text(737,fruit?25:52,books?"," if(ask)h+=box(books?632:602,fruit?1:24,books?210:270,fruit?46:56,'#ffe58a','none',12);\n h+=text(737,fruit?25:52,books?"),
(" if(b>0)h+=text(489,264,'÷',68,navy);"," if(stage>=2)h+=text(489,264,'÷',68,navy);"),
(" if(a)h+=g(text(360,350,'被除数',33,blue),a);\n if(b)h+=g(text(578,350,'除数',33,red),b);"," if(stage>=2)h+=text(360,350,'被除数',33,blue)+text(578,350,'除数',33,red);"),
# 笔算 1 的第 4 句
("formula=Y('求每份');\n","ask=Y('求每份'),formula=Y('用除法');\n"),
("red,parts&&!formula,b","red,parts&&!ask,b"),
("    +g(text(to,350,label,33,color),f)\n","    +(formula?text(to,350,label,33,color):'')\n"),
(" h+=text(720,52,'平均每个社区多少名？',31,navy);"," if(ask&&!formula)h+=box(568,24,304,56,'#ffe58a','none',12);\n h+=text(720,52,'平均每个社区多少名？',31,navy);"),
# 笔算 3 的 650÷5、245÷8：说到“除以”才出算式
("if(Y(equation))h+=line(345,p.num+'÷'+p.div,65,green);","if(Y('除以'))h+=line(345,p.num+'÷'+p.div,65,green);"),
]
for n in '123':
    for f in (f'数学_笔算除法{n}.html',f'做页面/统一/笔算除法{n}_新画面.js'):
        s=open(H+f,encoding='utf-8').read();c=[]
        for a,b in R:
            if b in s: c.append('已有');continue
            k=s.count(a);assert k<2,(f,k,a[:40]);s=s.replace(a,b);c.append(k)
        open(H+f,'w',encoding='utf-8').write(s);print(f,c)
