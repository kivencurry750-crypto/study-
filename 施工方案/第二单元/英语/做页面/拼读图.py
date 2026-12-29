# Let's spell 打卡用的五个词和图：图取自课本第 18 页那幅（旧拼读底稿里的 art-happy），圈出说的是谁
import re
F=[0,0,1040,560]
WORDS=[dict(w='be',chunks=[['b','b'],['e','iː']],cn='是',pic=['happy',F],src='录音/p10.mp3'),dict(w='he',chunks=[['h','h'],['e','iː']],cn='他',pic=['sphe',F],src='录音/p11.mp3'),dict(w='me',chunks=[['m','m'],['e','iː']],cn='我',pic=['spme',F],src='录音/p12.mp3'),dict(w='she',chunks=[['sh','ʃ'],['e','iː']],cn='她',pic=['spshe',F],src='录音/p13.mp3'),dict(w='we',chunks=[['w','w'],['e','iː']],cn='我们',pic=['spwe',F],src='录音/p14.mp3')]
def put(s,H):
    o=open(H+'做页面/拼读底稿_旧.html',encoding='utf-8').read(); i=o.index('<g id="art-happy"'); d=0
    for m in re.finditer(r'<(/?)g\b[^>]*?(/?)>',o[i:]):
        d+=-1 if m.group(1) else 0 if m.group(2) else 1
        if not d: break
    a=o[i:i+m.end()]
    for g in sorted(set(re.findall(r'url\(#([^)]+)\)',a))):   # 渐变改名，不和底稿里的重名
        x=re.search(r'<(linearGradient|radialGradient)\b[^>]*id="'+g+r'".*?</\1>',o,re.S).group(0); a=x.replace(f'id="{g}"',f'id="sp-{g}"')+a.replace(f'url(#{g})',f'url(#sp-{g})')
    if '<g id="art-happy"' in s: a=''   # 底稿里已经有这幅图
    R=lambda x,y,w,h:f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="30" fill="none" stroke="#f08a1c" stroke-width="13"/>'
    V=lambda n,vb,over='':f'<g id="art-{n}"><svg x="0" y="0" width="1040" height="560" viewBox="{vb}" preserveAspectRatio="xMidYMid slice"><use href="#art-happy"/>{over}</svg></g>'
    a+=V('sphe','20 95 440 237',R(98,104,176,216))+V('spshe','440 80 600 323',R(824,84,192,364).replace('height="364"','height="300"'))+V('spwe','200 205 640 345',R(248,222,552,306))
    a+=V('spme','540 215 330 178','<g><path d="M790 232h64a12 12 0 0 1 12 12v44a12 12 0 0 1-12 12h-52l-26 22 6-24a12 12 0 0 1-4-10v-44a12 12 0 0 1 12-12Z" fill="#fff" stroke="#f08a1c" stroke-width="4"/><text x="822" y="278" text-anchor="middle" font-family="system-ui" font-weight="800" font-size="34" fill="#7440c4">Me!</text></g>')
    j=s.index('<g id="art-'); s=s[:j]+a+s[j:]
    s=s.replace('Part A · New words',"Part A · Let's spell").replace('第 16～17 页 · 11 个单词','第 18 页 · 5 个例词').replace('第 16～17 页','第 18 页')
    return s
