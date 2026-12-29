def 练习(rep,rx):
    # 算式：不标汉字，先亮前一个数，再亮后一个数，写出得数只亮得数
    rep("lit=hot&&(done?i===4:i===0||i===2);","lit=hot&&(done?i===4:i===(t<T(begin)+(T(end)-T(begin))*.45?0:2));")
    rep("(lit?oval(mid,y,w[i]/2,z*.66,gold,color,3):'')","(lit?box(mid-w[i]/2,y-z*.64,w[i],z*1.28,'#ffe58a','none',10):'')")
    rx(r"if\(c\[i/2\]&&i<=2&&hot\)body\+=line\(.*?\);","")
    rep("box(left-5,b-z*.63,w+10,z*1.26,gold)","box(left-5,b-z*.63,w+10,z*1.26,'#ffe58a')")
    rx(r"\(hot&&i<2\?\[\.\.\.part\.matchAll.*?\.join\(''\):''\)","''")
    rep("box(450-w/2,y+i*h-z*.62,w,z*1.24,gold)","box(450-w/2,y+i*h-z*.62,w,z*1.24,'#ffe58a')")
    # 线段图：好几段一起时用浅蓝，只讲一段时才用黄
    rep("box(x+dx*i+3,y-58,dx-6,57,gold,'none',8)","box(x+dx*i+3,y-58,dx-6,57,typeof lit==='number'&&lit>1?'#dcebff':gold,'none',8)")
    rep("(hot&&s!==''?oval(m,b,Math.min(w*.48,units(s)*z*.5+12),h*.43,'none',red,3):'')+","")
