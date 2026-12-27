from pathlib import Path
p=Path('外壳.html')
s=p.read_text().replace('</style>','''
.vp.ctl .vsub span{visibility:hidden}
.vp .vsub::before{background:#373737}
.vp:not(.ctl) .vtopb,.vp:not(.ctl) .vbot{pointer-events:none}
.vp:has(.vcover:not([hidden])) #vx{pointer-events:auto}
.vp:not(.ctl) .vtopb:has(+ .vbot){transition:none}
.vstage:not(:has(.vcover[hidden])) .vboard,.vstage:not(:has(.vcover[hidden])) .vty,.vstage:not(:has(.vcover[hidden])) .vsub,.vstage:not(:has(.vcover[hidden])) .girl{visibility:hidden}
.vp .vcover{background:#fff}
.v-q .o button{font-family:"Kaiti SC",STKaiti,KaiTi,system-ui}
#work #explain{text-wrap:pretty}
@media(max-width:600px){
 main{padding:14px 0}header{margin-bottom:12px;gap:8px}section{padding:15px}
 .tabs{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin:14px 0}.tabs button{min-width:0;min-height:42px}
 #work footer{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:16px;padding-top:12px}
 #count{grid-row:1;grid-column:1/3}#expr{margin:10px 0}#explain{margin-bottom:14px}
 .v-q .answer{font-size:3.8cqw}.v-q .o strong{font-size:4.4cqw}
}
</style>''')
p.write_text(s)
p=Path("构建.py")
s=p.read_text().replace("html=take(9799,9803)",'''jiao=jiao.replace('<g class="e-n">','<g class="brows" fill="none" stroke="#382921" stroke-width="3.4" stroke-linecap="round"><path d="M65 103l15-6M120 97l15 6"/></g><g class="e-n">').replace('<ellipse cx="17"','<ellipse class="left-hand" cx="17"')
html=take(9799,9803)''')
p.write_text(s)
p=Path("播放.js")
s=p.read_text().replace("girl.querySelector('.point').style.transform=","""girl.querySelector('.brows').style.display=n===7?'inline':'none';
 girl.querySelector('.left-hand').style.transform=n===28?'translate(-5px,-18px)':'';
 girl.querySelector('.point').style.transform=""").replace('n===28?6:22','n===28?18:22')
s=s.replace("if(mode==='work'){\n   $('#explain').innerHTML=caption(n,t,true);", """if(mode==='work'){
   const words=caption(n,t,true);if($('#explain').innerHTML!==words)$('#explain').innerHTML=words;""")
s=s.replace('if(phase===\'idle\')return;',"""if(phase==='idle')return;""")
s=s.replace('if(!vp.requestFullscreen',"""document.addEventListener('fullscreenerror',()=>{
 if(mode!=='video'||phase==='failed')return;
 const tip=$('#vtip');tip.textContent='浏览器未允许全屏，已铺满窗口';tip.hidden=false;
 setTimeout(()=>{if(tip.textContent==='浏览器未允许全屏，已铺满窗口')tip.hidden=true},2200)
});
if(!vp.requestFullscreen""")
p.write_text(s)
