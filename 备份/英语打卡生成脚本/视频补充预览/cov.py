import re,json
P='/Users/yulan/测试/三下预习/'
t=open(P+'shikan-yingyu-shipin.html',encoding='utf-8').read()
w=t[t.index("'en1-w1': ["):t.index("'en1-p5': [")]; p=t[t.index("'en1-p4': ["):t.index("'en1-w1': [")]
U=lambda s:s.replace("\\'","'")
w,p=U(w),U(p)
for x in 'where from about UK China Canada USA today teacher student'.split():
    k=x if x not in('UK','USA') else 'the '+x; print(x,'单词',len(re.findall("'"+re.escape(k)+r"\.",w)))
S=["Hi! I'm Zhang Peng. What's your name?","My name's Amy Green. I'm new here.","Me too!","Where are you from?","I'm from the UK. What about you?","I'm from Shandong, China.","What's your name?","How old are you?","We have two new friends today.","Hi! I'm Amy. I'm from the UK.",'Say "Hello!" and be nice.','A new friend is here.','Give it a try!','Wave your hand and be nice.',"Don't be shy!"]
for x in S: print(x,'课文',p.count(x),'单词',w.count(x))
