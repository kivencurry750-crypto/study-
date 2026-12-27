from pathlib import Path
s=Path('../语文荷花_Codex.html').read_text().split('<script>')[1].split('const $=')[0]
print(s)
print("""const gap=n=>.35;
for(let n=1;n<=57;n++)if(![29,30,48,49].includes(n)){
 let a=[],empty=0;
 for(let t=.1;t<D[n].d+.1;t+=.1){
   const v=frame(n,t);
   if(!v)empty+=.1;
   let matches=[...v.matchAll(/#ffe066.*?<text [^>]*>(.*?)<\\/text>/g)].map(x=>x[1]);
   if(matches.length>1&&a.at(-1)?.[1]!==matches.join('/'))a.push([t.toFixed(1),matches.join('/')])
 }
 if(a.length||empty>.1)console.log(n,JSON.stringify(a),empty.toFixed(1))
}
""")
