S=${0:A:h}; W=${CK_W:-/tmp/yingyu-daka}; mkdir -p $W/www; P=/Users/yulan/测试/三下预习; rm -rf $W/stage; mkdir -p $W/stage/新界面预览; cp $P/新界面预览/index.html $W/stage/新界面预览/; cp $P/三下预习课_双击有声音.html $W/stage/; cd $W/stage
for r in "r35 第1天每句读两遍前"; do set -- ${=r}; python3 $S/gen35.py || exit 1; python3 $S/mkp.py $1.py $2 && python3 -I $S/e_$1.py || exit 1; done; python3 $S/smk.py; python3 $S/smk2.py

cd $W/www; python3 - <<'X'
for f in ['index.html','off.html']:
    s=open(f,encoding='utf8').read()
    a="r.isFinal=true;this.onresult?.({results:[r],resultIndex:0});setTimeout(()=>this.stop(),50)},150)}"
    assert s.count(a)==1
    s=s.replace(a,a.replace("},150)}","},window.__dl||150)}")); open(f,'w',encoding='utf8').write(s)
X
