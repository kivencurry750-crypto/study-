set -e
python3 构建.py
python3 - <<'PY' |node
s=open('../语文荷花_Codex.html').read().split('<script>')[1].split('const $=')[0]
print(s)
print("""const gap=n=>.35;
for(let n=1;n<=57;n++)if(![29,30,48,49].includes(n))for(let t=0;t<D[n].d+1;t+=.08){
 const v=frame(n,t);if(/NaN|undefined/.test(v))throw Error(n+' '+t)
}
const ids=[...(assets+masks).matchAll(/id="(.+?)"/g)].map(x=>x[1]);
console.log('重复',ids.filter((x,i)=>ids.indexOf(x)!==i));""")
PY
cat 淡彩.js 分镜.js 分镜下.js 播放.js |node --check
