INFO="""const INFO=[
 [2,21,['36名志愿者','去2个社区','平均每个社区多少名？'],{2:[[0,'三十六名'],[1,'两个社区'],[2,'平均']]}],
 [24,25,['68÷2＝？'],{}],[26,28,['42÷3＝？'],{}],[30,31,['78÷2＝？'],{}],[32,33,['96÷4＝？'],{}],
 [35,37,['84÷6＝？','做完要验算'],{}],[38,40,['75÷3＝？','做完要验算'],{}],[41,43,['95÷5＝？','做完要验算'],{}],[44,46,['76÷4＝？','做完要验算'],{}],
 [47,47,['96棵树苗','种成4行','种成6行','每行种多少棵？'],{47:[[0,'九十六'],[1,'四行'],[3,'每行种'],[2,'六行'],[3,'~每行种']]}],
 [48,49,['96棵树苗','种成4行','每行种多少棵？'],{}],[50,51,['96棵树苗','种成6行','每行种多少棵？'],{}],
 [52,55,['36÷2＝18','剩下的1捆，记在哪里？'],{52:[[0,'三十六'],[1,'哪里']]}],
 [56,59,['45根小棒','平均分成3份','每份15根','选哪道算式验算？'],{56:[[0,'四十五'],[1,'平分'],[2,'每份'],[3,'选哪']]}],
 [60,60,['36÷2＝18','用 18×2 验算'],{}],[61,68,['36÷2＝18','从头看一遍'],{}],
 [69,76,['52根小棒','平均分成2份','每份多少根？'],{69:[[0,'五十二'],[1,'平均'],[2,'每份']]}]];"""
def go(rep,rx):
    rep("dist===1?0:-1","-1")
    rep("title(n===1?'第 15 页　2. 笔算除法':n===2?'36名　2个社区':B)","(n===1?title('第 15 页　2. 笔算除法'):'')")
    rep("221,n===2&&Y('两个社区')))","221))")
    rep("if(n===2)a+=S('平均',label(450,281,'平均',38,red,1,1))","")
    rep("+W(439,[['三捆','3个十'],['六根','和6个一']])","+S('三捆',word(c,'三捆',264,212,'3捆，3个十',32,red,'六根'))+S('六根',word(c,'六根',650,212,'6根，6个一',32,red))")
    rep("['五根','再分10根，每份5根']],36)","['五根','再分10根，每份5根']],34)")
    rep("i?'先分十位':'先分个位',327,!!i,36)","i?'先分十位':'先分个位',327,false,36)")
    rep("title('上面的计算正确吗？请验算一下。',62,46,red)","word(c,'上面的',450,62,'上面的计算正确吗？请验算一下。',44,red)")
    rep("+(n<=53?line(52,'哪里记着剩下的那一捆？',42,red,300,560):'')","")
    rep("(n<=57?title('45 根小棒平均分成 3 份，每份 15 根。',46,38,navy)+line(108,'45÷3＝15',40,blue)+line(400,'选哪道算式验算？',44,red):title('45÷3＝15'))","(n<=57?line(95,'45÷3＝15',46,blue):'')")
    rep("a=title('96棵树苗')+g(","a=g(")
    rep("list(6,i=>put(642+i*24,212,stick(false,blue),1.39))","list(6,i=>put(642+i*24,212,stick(false,blue),1.39))+text(358,126,'9捆',30,navy)+text(702,126,'6根',30,blue)")
    rep("tag(271,375,'4行',225,Y('四行')&&!Y('六行'))+tag(629,375,'6行',225,Y('六行'))","S('四行',tag(271,375,'4行',225))+S('六行',tag(629,375,'6行',225))")
    # 从头看一遍：写出数以后，只亮那个数
    rep("fill=\"${on?'#fff7d6':'#f1f8ff'}\" stroke=\"${on?'#f0b429':'#a6cbea'}\"","fill=\"${on?'#e3eeff':'#f1f8ff'}\" stroke=\"${on?'#2f62d0':'#a6cbea'}\"")

    import json, re, sys
    import 取台词 as Q
    root = Q.root
    sys.path.insert(0, str(root.parents[1] / '检查工具'))
    import 对字

    # 与统一要求.py 同一份底稿。只替换本课的 30 条，保留原声时钟供口型、跳转使用。
    src = (root.parents[2] / '备份/20261227_其余数学页统一要求前/数学_笔算除法1.html').read_text()
    start = src.index('[', src.index('const D='))
    rows, size = json.JSONDecoder().raw_decode(src[start:])
    script = (root / '录音清单_补录2.txt').read_text()
    lines = re.findall(r'^([MTC]\d\d)：(.+)$', script, re.M)
    assert len(lines) == len(dict(lines)) == 30
    for key, words in lines:
        row, = [r for r in rows if r and r['id'] == key]
        path = '录音_补录2/' + key + '.mp3'
        row.update(s=words, file=path, **Q.measure(root / path, words))
    rep(src[start:start+size], json.dumps(rows, ensure_ascii=False))

    # 对字与草莓口型共用小句边界。标点所在时间是上句收音，和下一字之间可停音。
    aligned = {}
    for n in [*range(5, 12), *range(24, 52), *range(61, 77)]:
        row = rows[n]
        a = 对字.at(str(root / row['file']), row['s'])
        aligned[n] = [round(f * a['d'] / 1000, 3) for f in a['f']]
        assert len(aligned[n]) == len(row['times'])
    js = (root / '做页面/统一/笔算除法1_新画面.js').read_text()
    rep("function frame(n,t,state){", "const aligned=" + json.dumps(aligned) + ";\n" + js + "\nfunction frame(n,t,state){")
    rep("let c={...cues(n,t),t},h=frame0(n,t,state,c)", "let c={...cues(n,t),t},h=divisionFilm.has(n)?svg(divisionFilm.draw(n,t),n):frame0(n,t,state,c)")
    # 原样图前七段、旧练习分镜及旧复习分镜已由新画面取代。M18/M19 和 T17 仍用原画法。
    rx(r"\['1 谁住哪儿'.*?(?=\['8 为什么用乘法验算')", "null,null,null,null,null,null,null,\n")
    rx(r'"split": \[\["先认认".*?(?=\["算得对")', '"split": [null,null,null,null,null,null,null,')
    rx(r" else if\(n===26\).*?(?= else if\(n===34\))", "")
    rx(r" \}else\{\n let table=\[\[24,68.*?(?=\n return svg\(a,n\))", " }")
    rx(r"const ten=\(x,y,o=1\).*?if\(i===16\)\{", "return (n,t)=>{\n const {yes}=cues(n,t);")
    rx(r"\n \}\n const p=i<8\?A:C,.*?(?=\n\}\n\}\)\(\);)", "")
    # 进度条和画面用含停顿的时间；字幕、嘴形和 audio.currentTime 用录音时间。
    rep("total+=D[k].d+gap(k)", "total+=filmLength(k)+gap(k)")
    rep("done?D[b].d:0", "done?filmLength(b):0")
    rep("Math.min(D[n].d-.1,time-at[n])", "Math.min(filmLength(n)-.1,time-at[n])")
    rep("Math.min(D[shot].d+gap(shot),clip===shot?elapsed:D[shot].d)", "Math.min(filmLength(shot)+gap(shot),clip===shot?elapsed:filmLength(shot))")
    rep("let {s,times}=D[n],j=0;", "let {s,times}=D[n],j=0;times=aligned[n]||times;t=audioPosition(n,t);")
    rep("let j=D[n].j,amp=", "t=audioPosition(n,t);let j=D[n].j,amp=")
    rep("elapsed=D[n].d;paint", "elapsed=filmLength(n);paint")
    rep("elapsed=D[n].d+delay", "elapsed=filmLength(n)+delay")
    rep("aud.src=path(n);", """const pauses=divisionFilm.pauses(n),seek=audioPosition(n,offset);
 let nextPause=0;
 while(nextPause<pauses.length&&offset>=pauses[nextPause].end)nextPause++;
 if(offset>=pauses[nextPause]?.start)phase='sticks';
 aud.src=path(n);""")
    rep("if(id===token&&offset)aud.currentTime=Math.min(offset,aud.duration-.03)",
        "if(id===token&&seek)aud.currentTime=Math.min(seek,aud.duration-.03)")
    rep("elapsed=offset&&aud.readyState<2?offset:aud.currentTime;checkHold();paint(n,elapsed,!aud.paused&&!aud.ended);",
        """const p=pauses[nextPause],raw=seek&&aud.readyState<2?seek:aud.currentTime;
     if(p&&raw>=p.audio){
       phase='sticks';aud.pause();aud.currentTime=p.audio;
       elapsed=p.start;paint(n,elapsed,false);
     }else{
       elapsed=raw+(nextPause?pauses[nextPause-1].shift:0);
       checkHold();paint(n,elapsed,!aud.paused&&!aud.ended);
     }
   }else if(run&&phase==='sticks'){
     const p=pauses[nextPause];
     elapsed=Math.min(p.end,elapsed+Math.max(0,now-tick)*rate/1000);
     paint(n,elapsed,false);
     if(elapsed>=p.end){
       nextPause++;phase='voice';
       aud.play().catch(()=>{if(id===token&&run)fail()});
     }""")
    rep("aud.play().catch(()=>{if(id===token&&run)fail()});loop();",
        "tick=performance.now();if(phase==='voice')aud.play().catch(()=>{if(id===token&&run)fail()});loop();")
    # 高倍速接近停音点时缩短轮询间隔，避免越过短停顿再回跳。
    rep("setTimeout(loop,38);", """const pending=pauses[nextPause];
   const until=run&&phase==='voice'&&pending?(pending.audio-aud.currentTime)*1000/rate:Infinity;
   setTimeout(loop,Math.max(5,Math.min(38,until)));""")
