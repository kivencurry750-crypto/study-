const paintK=grad('sky','c8e8ef eaf6ef fdf1d6')+grad('hill','699e8a 90c1a1 e3e8a9')+grad('leaves','b2d576 64a565 307a5b',true)+grad('river','f5fcf7 8dccd5')+grad('field','bcdb9f f9edbe');
const stroke=(d,c,w=2)=>p(d,'none',c,w);
const bloom=(x,y,r,c)=>put(rep(6,i=>put(e(0,-5,3,5,c),0,0,1,i*60))+e(0,0,3,3,'#e48f34'),x,y,r);
function creek(line=0,flowers=true){
 return box(-195,-125,390,250,pigment('sky'),'#97b8b8',6)+e(-89,-68,32,32,'#fffef6','none',1,.82)+p('M-194 -17Q-110 -65 -28 -13Q80 -76 194 -75V124H-194Z',pigment('hill'))+rep(23,i=>e(-185+i*16,5+18*Math.sin(i*.22)-i*1.6,5+i%4,12+i%7,'#497f72','none',0,.67))+p('M-193 72Q-53 11 18 11Q17 27 194 -3V123H-193Z',pigment('field'))+p('M-147 124C-86 35 174 45 20 8C198 44 -24 58 -52 124Z',pigment('river'),'#fff',2)+stroke('M194 -56Q144 -67 103 -83L65 -112M133 -72L159 -109M90 -96L57 -91','#825544',6)+[[70,-109],[92,-92],[137,-74],[161,-106],[108,-82],[54,-91]].map(([x,y])=>bloom(x,y,.86,'#ffddd1')).join('')+e(-57,89,12,7,'#aba69a')+e(-35,96,9,5,'#b9aa98')+(flowers?rep(19,i=>{let x=34+(i*39)%147,y=103-(i*13)%Math.min(74,x*.47);return stroke('M'+x+' '+y+'l-5 16','#709d55')+bloom(x,y,.7+i%4*.14,'#ffe784')}):'')+(line?'<path d="M20 8C186 40 -48 55 -107 121" fill="none" pathLength="1" stroke-dasharray="'+line+' 1" stroke="#348cb5" stroke-width="4"/>':'')
}
function tree(i=0){
 let crown=i===0?rep(11,j=>stroke('M0 -92Q'+(j-5)*19+' -102 '+(j-5)*12+' '+(-18-j%4*14),'#75a951',7)):rep(7,j=>e(42*Math.cos(j*1.9),-72+30*Math.sin(j*1.9),39,32,pigment('leaves'),'none',0,.94));
 return e(0,78,56,10,'#97ae79','none',0,.45)+p('M-15 79Q-3 0 -11 -80H9Q6 48 17 79Z','#906447')+stroke('M0 -24L-44 -78M0 -44L39 -75','#79503b',6)+crown
}
function sign(name=''){return stroke('M0 0V44','#806045',6)+box(-43,-20,86,40,'#ffefc6','#9e7145',4,2)+tx(name,0,0,25,'#76512f')}
function child(color,cam=false,talk=false){
 return stroke('M-9 3L-11 38H-18M9 3L10 38H18','#4b5571',9)+box(-19,-37,38,51,color,'none',10)+e(0,-52,22,23,'#ffd4ae')+p('M-18 -36Q-37 -74 0 -78Q23 -80 24 -54Q8 -56 1 -64Q-4 -39 -18 -36','#493634')+e(12,-50,2,3,ink)+(cam?stroke('M-11 -28L8 -9L28 -42M14 -27L35 -40','#ffd4ae',8)+box(18,-57,36,22,'#293f4a','none',4)+e(44,-46,10,10,'#a9d8e7','#283648',4):stroke(talk?'M-14 -29L-23 0':'M-14 -29L-23 0M14 -29L25 0','#ffdab1',7))
}
function garden(){
 return box(-195,-125,390,250,pigment('field'),'#94b49c',6)+put(tree(0),117,-37,.65)+put(tree(1),-138,-55,.55)+put(sign(),68,-14,.67)+put(child('#c65b45'),143,28,.78)+put(tree(2),-2,2,.96)+put(child('#4b86a1',true),-110,29,.89)+put(sign(),34,68,.85)+put(child('#e78d81'),-58,82,.76)
}
function note(n,t){
 const {on,paper}=cues(n,t);
 let [a,h]=paper(D[n].s,n===12?[['说清楚','说清楚']]:[['讲完','讲完'],['尽量','尽量不打断']]);
 const clip=put(stroke('M0 39V6Q0 -16 18 -16Q36 -16 36 4V48Q23 71 14 47V6','#99603b',5),897,44,.87,18);
 const speaker=put(child('#dc7454',false,true)+stroke('M14 -26L33 -17L47 -35','#ffd4ae',8)+stroke('M29 -56L40 -61M31 -47H45M29 -39L40 -34',green,2.6),-114,40,1.36);
 const listener=g(child('#4e8eac')+e(0,-47,5,6,'#ffdfba','#bc8367',1.4),xy(118,40,-1.36,0,1.36));
 const scene=n===12?put(garden(),56,-2,.95):listener+stroke('M77 -35Q61 -23 77 -11M66 -43Q42 -24 66 -4','#5f9e86',4);
 return put(a,0,46)+clip+put(wash(0,98,214,25)+put(speaker,n===12?-87:0,0)+scene,500,335,1.47)
}
function frame(n,t){return '<defs>'+paintK+'</defs>'+spring(n,t)}
function spring(n,t){
 const {s,b,on,show,f,paper,rows,layout}=cues(n,t);
 const hd=(i,links=[])=>paper((i===4?'① ':'② ')+D[i].s,links);
 const pics=put(creek(),278,325,1,-5)+put(garden(),724,352,1,6),empty=['',12];
 const center=(a,y=42,h=470)=>rows(a,45,y,910,h,60,'block');
 switch(n){
 case 1:return tx(b[0],500,138,53,green)+show('第十一页',tx('11',902,485,35,green))+show('春游',tx(b[1],500,293,78,red));
 case 2:return [-1,1].map(i=>put(box(-192,-103,384,206,'#e0f0e8','#9ac7b8')+tx('？',0,0,87,green),500+i*222,237,1,i*5)).join('')+show('特别',tx('特别'+(on('好玩')?'<tspan fill="'+red+'">好玩</tspan>！':''),500,62,52))+show('想问',tx(b[1],500,468,50,green));
 case 3:return on('第一段')?layout(hd(4),put(creek(),0,-64,.48)+put(garden(),0,68,.48),[0,0]):pics+center([0,'有什么'],5,157);
 case 4:return hd(4,['选一个地方','为什么推荐','开展哪些活动'].map(k=>[k,k]))[0]+put(creek(),277,366,1.04)+put(garden(),723,366,1.04);
 case 5:return layout(hd(4,[['推荐','推荐']]),'', [0,0,'可以做']);
 case 6:return put(creek(f('小溪',2)),500,224,1.61)+show('花',ring(674,345,131,64))+show('你想',tx(b[0],500,491,49,green));
 case 7:return put(creek(f('弯弯',1.2),on('黄花')),on('画，就')?268:500,225,1.11)+show('画，就',put(box(-208,-135,416,270,'white','#b79666',4,4)+creek(1,true),730,222,1.05,3))+center([[['小溪','小溪、'],['黄花','黄花'],['写生',' → 到溪边写生',red]]],415,99);
 case 8:return put(garden()+show('牌子',ring(34,68,43,24))+show('相机',ring(-76,-12,23)),500,222,1.61)+show('这些牌子',tx(b[0],500,492,47,green));
 case 9:return put(tree(1),407,244,1.62)+put(sign(on('再看')?'樟树':'？'),605,294,1.95)+center([[[0,'猜树名'],['再看',' → 看牌子',green]]],434,105);
 case 10:case 11:{
  let text=D[10].b.split('\n'),a=on(n===10?'那里的树':'第二句'),last=n===11||t>D[n].d-.5;
  return tx(n===11&&on('好玩')?'那里特别<tspan fill="'+red+'">好玩</tspan>。':text[0],72,97,48,ink,'start')+stroke('M72 158H931','#ecdfcb',3)+(a?rows([[[0,text[1].slice(0,11)],[0,'写着树名，',last?red:ink]],[[0,'咱们可以先'],[0,'猜树名',last?red:ink],[0,'，再看牌子。']]],72,183,872,166,47):'')+(n===11?show('第二句',tx(b[0],500,411,41,green))+show('第一条',tx(D[12].s,500,498,38,red)):'')
 }
 case 12:case 17:return note(n,t);
 case 13:return rows([0,'玩什么'],145,42,370,470,60)+stroke('M521 214H842','#92bba7',3)+show('玩什么',stroke('M521 331H842','#92bba7',3));
 case 14:{
  const [a,h]=paper(s);
  return a+show('嫩叶',put(stroke('M-90 61L87 -49','#967453',4)+rep(7,i=>put(e(0,37,8,43,pigment('leaves')),i*22-62,36-i*14,1,14)),185,348))+show('圆圆',put(stroke('M0 68V-65','#976439',5)+rep(4,i=>e(i%2?33:-33,i*27-62,36,34,pigment('leaves'))),486,394))+show('小牌子',put(sign('柳树'),782,371,2.1))
 }
 case 15:return center([0,'还有什么']);
 case 16:return center([[[0,'植物园'],['叶子',' → 看嫩叶，'],['猜树名','猜树名',red]],'什么时候']);
 case 18:return rows([[[0,'先说听到了什么'],['看叶子',' → 看叶子猜树名',green]],[['可我','再问'],['能先',' → 能先带我认几棵吗？',red]]],84,40,850,462,47);
 case 19:return show(0,['柳树','樟树','桂花树'].map((v,i)=>put(tree(i)+put(sign(on('回头')?'？':v),0,84,1.37),193+i*307,166,1.04)).join(''))+center([[['先认','先认三棵'],['回头',' → 回头猜',green]],[['别处','想法不同'],['对方',' → 听完再说理由',red]]],329,198);
 case 20:return layout(hd(21),'',['怎么定']);
 case 21:{
  const [a,h]=hd(21,[['先','先'],['再','再'],['然后','然后']]);
  const icons=[e(0,0,53,23,'#efcd96')+rep(4,j=>e((j%2?1:-1)*32,j<2?-25:25,12,12,'#548b83')),rep(3,j=>put(box(-25,-32,50,64,['#d9ece6','#ffe8bc','#fcd8c7'][j],'#aa9574',4),j*35-35,0,1,20*j-20)),box(-38,-9,76,46,'#df7455','none',6)+stroke('M-22 0H22',ink,4)+put(box(-13,-36,26,36,'white','#b3ad93',2),0,0,1,12)];
  return a+['先','再','然后'].map((k,i)=>show(k,put(icons[i],197,h+60+i*112,1.06)+tx(b[i],319,h+60+i*112,41,ink,'start'))).join('')
 }
 case 22:return center([0,'有什么','能做']);
 case 23:return center([0,'再问']);
 }
}
