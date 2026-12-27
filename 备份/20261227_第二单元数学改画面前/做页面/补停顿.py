"""生成时从每句末帧倒推，按最后一次板书变化补足阅读时间。"""
import json,subprocess
jsc='/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc'
def gaps_for(script):
    # 延伸到末字的黄底消退之后。倒查时向上取整，留出一次播放刷新时间。
    js=script[script.index('const D='):]+"""
const result={};
for(let n=1;n<D.length;n++){
 const d=D[n].d, last=frame(n,d+.5);
 let back=-5;
 while(back<14 && d>back/10 && frame(n,d-back/10)===last)back++;
 const need=(17-back)/10;
 if(need>(lesson.gaps?.[n]??.38))result[n]=need;
}
print(JSON.stringify(result));
"""
    out=subprocess.check_output([jsc,'-e','eval(JSON.parse(readline()))'],input=json.dumps(js)+'\n',text=True)
    return 'const gaps='+out.strip()+';\n'
