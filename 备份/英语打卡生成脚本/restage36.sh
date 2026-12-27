S=${0:A:h}; W=${CK_W:-/tmp/yingyu-daka}; mkdir -p $W/www; ln -sfn /Users/yulan/测试/三下预习/新界面预览/voice $W/www/voice; ln -sfn /Users/yulan/测试/三下预习/新界面预览/content $W/www/content; cp $S/{boot,t2}.js $W/www/; P=/Users/yulan/测试/三下预习; rm -rf $W/stage; mkdir -p $W/stage/新界面预览; cp $P/新界面预览/index.html $W/stage/新界面预览/; cp $P/三下预习课_双击有声音.html $W/stage/; cd $W/stage
X=(); grep -q "let jzN" "$P/新界面预览/index.html" || X=("r37 饺子换新样子前")
for r in $X "r36 打卡画面重画前"; do set -- ${=r}; python3 $S/gen36.py || exit 1; python3 $S/mkp.py $1.py $2 && python3 -I $S/e_$1.py || exit 1; done; (mkdir -p $W/rec/{g,l2,w,old}; cd $W/rec && OUT=$W/stage python3 $S/录音/ckv.py > ck.log; tail -1 ck.log); python3 $S/smk.py; python3 $S/smk2.py

cd $W/www; python3 - <<'X'
for f in ['index.html','off.html']:
    s=open(f,encoding='utf8').read()
    a="r.isFinal=true;this.onresult?.({results:[r],resultIndex:0});setTimeout(()=>this.stop(),50)},150)}"
    assert s.count(a)==1
    s=s.replace(a,a.replace("},150)}","},window.__dl||150)}")); open(f,'w',encoding='utf8').write(s)
X
