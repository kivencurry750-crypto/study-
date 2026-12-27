import shutil,os,re
F=['新界面预览/index.html','三下预习课_双击有声音.html']
B='备份/2026-12-23_about意思和配图改前/'
old=re.compile(r"  e_about: sv\('大约，关于', `.*?`\),\n")
new="""  e_about: sv('关于，你呢', `<path d="M66 8H134Q144 8 144 18V44Q144 54 134 54H88L70 68L74 54H66Q56 54 56 44V18Q56 8 66 8Z" fill="#fff" stroke="#7440c4" stroke-width="3" stroke-linejoin="round"/>${q(100, 44, '#7440c4', 36)}<path d="M82 100H112" fill="none" stroke="#7440c4" stroke-width="6" stroke-linecap="round"/><path d="M108 88L126 100L108 112Z" fill="#7440c4"/>${man({ x: 42, y: 56, s: .66, ...BOY })}${man({ x: 160, y: 56, s: .66, hair: 'long', hc: '#c98a3a', top: '#e0709a' })}`),\n"""
res=[]
for f in F:
    s=open(f,encoding='utf8').read(); c=[]
    s,n=old.subn(lambda m:new,s); c.append(n)
    for a,b in [('大约；关于（你呢）','关于；大约'),('大约；左右','关于；大约'),('大约；你呢（about）','关于；大约（about）'),('大约；你呢','关于；大约'),('about：大约；What about you?','about：关于；大约；What about you?'),('；also 在旧版单词表里没有，意思按课文写。','。')]:
        c.append(s.count(a)); s=s.replace(a,b)
    print(f,c); res.append((f,s,c))
assert res[0][2]==res[1][2] and min(res[0][2])>0 and res[0][2][0]==1
os.makedirs(B+'新界面预览',exist_ok=True)
for f,s,c in res: shutil.copy2(f,B+f)
for f,s,c in res: open(f,'w',encoding='utf8').write(s)
