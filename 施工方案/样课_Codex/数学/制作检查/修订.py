from pathlib import Path
f=Path("播放.js")
s=f.read_text().replace('function caption',Path('字幕.txt').read_text()+'function caption').replace("return pieces[n].map((s,i)=>i===a?'<mark>'+s+'</mark>':all||i<a?s:'').join('');", """let lim=D[n].s.length,steps=reveal[n]||[];
 for(let k=0;k<steps.length;k+=2)if(t<steps[k])lim=Math.min(lim,D[n].s.lastIndexOf(steps[k+1]));
 let pos=0;
 return pieces[n].map((s,i)=>{let shown=s.slice(0,Math.max(0,lim-pos));pos+=s.length;return i===a?'<mark>'+shown+'</mark>':all||i<a?shown:''}).join('');""").replace("sub.innerHTML=caption(n,t);","sub.innerHTML='<span>'+caption(n,t)+'</span>';").replace("if(n!==clip||lastPaint", "if(reveal[n]||n!==clip||lastPaint")
s=s.replace("if(phase==='failed')","if(phase==='failed')").replace("if(mode==='video'){$('#vtip')","if(mode==='video'){$('#vtip')").replace("if(id!==token)return;\n   const now", "if(id!==token||phase==='failed')return;\n   const now")
f.write_text(s)
f=Path("分镜.js")
s=f.read_text().replace("p(2,.38)","1").replace("p(14,1.38)","1").replace("p(17,.45)","1").replace("p(25,.32)","1").replace("p(34,1.93)","1").replace("p(37,.45)","1").replace("p(41,.44)","1")
s=s.replace("let a=p(12,1.07)","let a=p(12,1.07)").replace("n===3?1-p(3,2.40):0","n===3?1-p(3,2.40):0").replace('p(10,4.47)','p(10,4.62)').replace('let u=p(11,1.14)','let u=p(11,1.66)')
s=s.replace("p(13,2.2));","p(13,4.14));\n     s+=label(450,187,'6 ÷ 3 = ?',52,blue,p(13,2.2)*(1-p(13,4.14)));")
s=s.replace("g(box(181,278,538,120,'#eef5ff','#80a9dc')+text(450,338,'60 ÷ 3 = 20',56,blue),0)","''").replace("s+=g(box(286,138,72,69,'#ffe98a','none',10),0);","")
f.write_text(s)
f=Path("外壳.html")
s=f.read_text().replace('</style>','.vp.ctl .vsub mark{color:transparent}.vsub span{display:block}.vp .vsub{background:#373737}.vcty{pointer-events:none}</style>')
f.write_text(s)
f=Path('构建.py')
s=f.read_text().replace("round(t['d']-.06,3)","t['d']")
f.write_text(s)
