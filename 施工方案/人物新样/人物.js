// 汤圆、饺子三种新样子。画布 200×200，脚底在 y=190。R(样子, 't'|'j', 表情)；表情 smile 笑、talk 说话、think 想
const P=(d,f='none',s='none',w=0,x='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const O=(x,y,a,b,f,s='none',w=0,q='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}" ${q}/>`;
const LOOK={
 甲:{k:'#5a3d28',w:5,ty:'#fffaf0',sh:'#f3e2c8',jz:'#fff3dc',js:'#f4dbb4',ck:'#f6a595',cap:'#3f5c9a',cap2:'#2f467a',bow:'#ee6f8e',t1:'#e4574c',t2:'#ee6f8e'},
 乙:{k:'#5a3d28',w:5,ty:'#fffaf0',sh:'#f3e2c8',jz:'#ffeecb',js:'#f6d59f',ck:'#f6a595',cap:'#3f5c9a',cap2:'#2f467a',bow:'#ee6f8e',t1:'#e4574c',t2:'#ee6f8e'},
 丙:{k:'#a5795a',w:3.2,ty:'#fffcf5',sh:'#f6e7d3',jz:'#fff6e4',js:'#f7e0c0',ck:'#f9bcae',cap:'#6d84b4',cap2:'#566c9b',bow:'#f096a9',t1:'#e58d80',t2:'#f096a9'}};
function face(L,cx,cy,m,g=1,lash=0,e=1){ // 眼距、睫毛、眼睛大小
 const k='#3d2a1e',d=27*g,lw=L.w>4?4.4:3.6;
 const eye=(x,s)=>m==='smile2'?P(`M${x-8} ${cy+2}Q${x} ${cy-8} ${x+8} ${cy+2}`,'none',k,lw):`<g class="eye">${O(x+(m==='think'?2:0),cy-(m==='think'?3:0),6.4*e,8*e,k)}${O(x+2+(m==='think'?2:0),cy-3-(m==='think'?3:0),2.2*e,2.6*e,'#fff')}</g>${lash?P(`M${x+s*6} ${cy-7}L${x+s*12} ${cy-12}M${x+s*7.500} ${cy-2.500}L${x+s*13.500} ${cy-4.500}`,'none',k,lw*.7):''}`;
 const mo={smile:P(`M${cx-9} ${cy+14}Q${cx} ${cy+23} ${cx+9} ${cy+14}`,'none',k,lw),smile2:P(`M${cx-11} ${cy+13}Q${cx} ${cy+26} ${cx+11} ${cy+13}Z`,'#c4453c',k,lw*.8),talk:P(`M${cx-10} ${cy+13}Q${cx} ${cy+10} ${cx+10} ${cy+13}Q${cx+9} ${cy+29} ${cx} ${cy+29}Q${cx-9} ${cy+29} ${cx-10} ${cy+13}Z`,'#c4453c',k,lw*.8)+O(cx,cy+25,5,2.8,'#f39a90'),think:O(cx+3,cy+17,4,4.600,'#c4453c',k,lw*.75)}[m];
 return O(cx-d*1.62,cy+13,10,6.500,L.ck)+O(cx+d*1.62,cy+13,10,6.500,L.ck)+eye(cx-d,-1)+eye(cx+d,1)+`<g class="mo">${mo}</g>`;
}
const cap=(L,x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">`+P('M-23 4V19Q0 30 23 19V4L0 14Z',L.cap2,L.k,L.w*.8/s)+P('M-46 -3L0 -21L46 -3L0 15Z',L.cap,L.k,L.w*.9/s)+P('M0 -3Q24 0 38 5V21','none','#f0a92e',3.600)+O(38,24,4.200,5.200,'#ffc84a',L.k,L.w*.45)+'</g>';
const bow=(L,x,y,s=1,r=-14)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">`+P('M0 0C-8 -17 -27 -19 -28 -5C-29 11 -11 13 0 0Z',L.bow,L.k,L.w*.75/s)+P('M0 0C8 -17 27 -19 28 -5C29 11 11 13 0 0Z',L.bow,L.k,L.w*.75/s)+O(0,-1,6.500,7,L.bow,L.k,L.w*.75/s)+'</g>';
const feet=(L,c,g=24,x=100)=>[-1,1].map(s=>P(`M${x+s*g-14} 188Q${x+s*g-15} 173 ${x+s*g} 173Q${x+s*g+15} 173 ${x+s*g+14} 188Z`,c,L.k,L.w*.85)).join('');
const arm=(L,f,x,y,s,up,cls='')=>`<g class="${cls}" style="transform-origin:${x}px ${y}px">`+P(up?`M${x} ${y+9}Q${x+s*17} ${y+4} ${x+s*20} ${y-14}Q${x+s*18} ${y-24} ${x+s*9} ${y-19}Q${x+s*6} ${y-9} ${x-s*3} ${y-7}Z`:`M${x-s*3} ${y-7}Q${x+s*15} ${y-6} ${x+s*18} ${y+9}Q${x+s*16} ${y+19} ${x+s*7} ${y+14}Q${x+s*4} ${y+8} ${x-s*3} ${y+9}Z`,f,L.k,L.w*.85)+'</g>';
const stick=(L,x,y)=>P(`M${x} ${y}L${x+17} ${y-36}`,'none',L.k,L.w*1.300)+P(`M${x} ${y}L${x+17} ${y-36}`,'none','#d99b52',L.w*.55)+O(x+17,y-37,4,4,'#e4574c',L.k,L.w*.4);
// 身子：先描边，再把底下一弯浅色阴影裁在身子里
let n=0;const body=(L,d,f,sh,shade)=>{const i='b'+(++n);return `<clipPath id="${i}"><path d="${d}"/></clipPath>`+P(d,f)+`<g clip-path="url(#${i})">${P(shade,sh)}</g>`+P(d,'none',L.k,L.w);};
function R(v,who,m='smile'){const L=LOOK[v];let s='';
 if(who==='t'){
  if(v==='乙'){ // 小手小脚，身子高一点
   s=feet(L,L.t1,21)+(stick(L,177,118))+arm(L,L.ty,160,124,1,1,'wv')+arm(L,L.ty,40,128,-1,0)
    +body(L,'M100 50C144 50 168 84 168 122C168 160 140 180 100 180C60 180 32 160 32 122C32 84 56 50 100 50Z',L.ty,L.sh,'M20 140Q90 190 172 104V200H20Z')+cap(L,100,45,1)+face(L,100,112,m,.95,0,1.12);
  }else{ // 圆圆的一团，坐在桌上
   s=stick(L,184,136)+body(L,'M100 48C152 48 184 86 184 128C184 170 146 188 100 188C54 188 16 170 16 128C16 86 48 48 100 48Z',L.ty,L.sh,'M4 146Q96 200 190 104V210H4Z')
    +O(183,140,11,9.500,L.ty,L.k,L.w*.85)+O(17,144,11,9.500,L.ty,L.k,L.w*.85)+cap(L,100,43,1.080)+face(L,100,118,m,1.080,0,1.080);
  }
 }else{
  if(v==='甲'){ // 五道圆褶像刘海，身子圆鼓鼓
   s=feet(L,L.t2,24)+arm(L,L.jz,170,132,1,1,'wv')+arm(L,L.jz,30,134,-1,0)
    +body(L,'M24 126C22 98 36 82 48 82C48 62 68 54 80 63C88 46 112 46 120 63C132 54 152 62 152 82C164 82 178 98 176 126C176 162 142 180 100 180C58 180 24 162 24 126Z',L.jz,L.js,'M10 140Q92 194 182 108V200H10Z')
    +P('M48 82Q55 84 59 92M80 63Q84 70 83 80M120 63Q116 70 117 80M152 82Q145 84 141 92','none',L.k,L.w*.72)+bow(L,146,56,.92,16)+face(L,100,117,m,.98,1,1.100);
  }else if(v==='乙'){ // 元宝：两头翘，中间鼓，三道短褶
   s=feet(L,L.t2,22)+body(L,'M14 92C24 88 36 92 46 98C58 70 78 58 100 58C122 58 142 70 154 98C164 92 176 88 186 92C194 98 188 112 180 122C176 160 142 180 100 180C58 180 24 160 20 122C12 112 6 98 14 92Z',L.jz,L.js,'M10 144Q92 192 186 112V200H10Z')
    +P('M100 59V77M78 65Q82 73 83 82M122 65Q118 73 117 82','none',L.k,L.w*.72)+bow(L,140,66,.95,24)+face(L,100,120,m,.98,1,1.100);
  }else{ // 半月形，褶边是一圈软软的花边
   s=feet(L,L.t2,24)+body(L,'M18 134C14 120 20 110 30 108C26 94 38 82 50 84C50 70 66 60 78 67C84 55 116 55 122 67C134 60 150 70 150 84C162 82 174 94 170 108C180 110 186 120 182 134C176 166 142 182 100 182C58 182 24 166 18 134Z',L.jz,L.js,'M8 150Q96 196 190 118V210H8Z')
    +P('M38 128C40 100 68 84 100 84C132 84 160 100 162 128','none','#e3bd94',2.800)+bow(L,148,64,.92,20)+face(L,100,123,m,.96,1,1.050);
  }
 }
 return s;}
const CH=(v,who,m,st='')=>`<svg viewBox="0 0 200 200" style="${st}" role="img" aria-label="${who==='t'?'汤圆':'饺子'} ${v}">${R(v,who,m)}</svg>`;
