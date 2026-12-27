# 生成 老师_半身样片.html：Q 版和真人版半身，嘴型跟着录音。嘴型图到齐（嘴型_Q版、嘴型_真人）就用图，没到就先用画的嘴（只有 Q 版）
import sys,os,json; sys.dont_write_bytecode=True; import 口型
R='/Users/yulan/协作/三下预习/施工方案/'; H=os.path.dirname(os.path.abspath(__file__))+'/'
L=[('y19','有！做题的时候，只问两句。第一句，原来是什么？第二句，变成了什么？'),('y20','气体变成液体，是液化。固体变成气体，是升华。气体变成固体，是凝华。'),('y21','再送你一首小口诀。气变水，是液化。带华字，不变水。')]
D=[dict(s=x,a=f'../物理第4课/录音/{i}.mp3',m=口型.mouth(R+f'物理第4课/录音/{i}.mp3',x)) for i,x in L]
N=['闭嘴','小张','大张','圆嘴','眨眼']; has={k:all(os.path.exists(H+f'嘴型_{k}/{n}.jpg') for n in N) for k in ('Q版','真人')}
t=open(H+'样片模板.html',encoding='utf-8').read().replace('@@D@@',json.dumps(D,ensure_ascii=False)).replace('@@HAS@@',json.dumps(has,ensure_ascii=False))
open(H+'老师_半身样片.html','w',encoding='utf-8').write(t); print(has,[len(d['m']) for d in D])
