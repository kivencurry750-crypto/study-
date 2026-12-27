# -*- coding: utf-8 -*-
# 第 22～25 页的画，照课本的人物、水果和颜色重画
from 画B import *
import 画A as A_, 画B as B_
from 画人C import monsters
miU=lambda x,y,k,d=1,m=1: half(x,y,k,curlH(m),grad(PUR,'#74579c'),d,front=catm)          # Mike：棕色卷发、紫衣服
def pets(): return bg('#fdf6e2','#fffaf0')+E(520,500,460,34,'#eadcb6')+rabbit(210,390,.9)+sausage(500,330,1)+G(890,430,.74,A_.turtle(0,0,1))
def turt(): return bg('#eef6e6','#fbfdf4')+E(520,440,330,30,'#cfe0b4')+A_.turtle(520,300,1.7)
def longdog(): return bg('#fdf6e2','#fffaf0')+E(560,486,360,26,'#eadcb6')+sausage(480,320,1.45)
def chat(): return bg('#e6f1f6','#f8f6ea')+zpU(290,300,1.08)+miU(750,300,1.08,-1)
umb=lambda x,y,k:G(x,y,k,P('M0 -10V330Q0 366 -30 366','none','#7a6a70',9)+P('M-230 20Q-210 -150 0 -160Q210 -150 230 20Q190 -10 154 18Q116 -10 78 18Q40 -10 0 18Q-40 -10 -78 18Q-116 -10 -154 18Q-190 -10 -230 20Z',grad('#f3a4bc','#e07f9d'),'#c96584',4)+P('M0 -160Q-80 -70 -78 18M0 -160Q80 -70 78 18','none','#c96584',4))
cake=lambda x,y,k:G(x,y,k,R_(-60,0,120,50,'#fff','rx="8"')+R_(-60,22,120,10,'#f3a4bc')+P('M0 0V-30','none','#7fb4d8',9)+E(0,-42,7,11,'#f6a83a'))
def bcard(x,y,k): return G(x,y,k,P('M-250 -130L0 -90V170L-250 130Z','#ee8fa9','#c96584',5)+P('M0 -90L250 -130V130L0 170Z','#f7b9ca','#c96584',5)+cake(-124,20,1.2)+T(28,0,'Happy',0,58,1,'#b5315a')+T(28,66,'Birthday!',0,48,1,'#b5315a'))
def note_(x,y,c,z=60): return T(x,y,'♫',0,z,1,c)
def sj(x,y,k,h,c,p,d=1): return fig(x,y,k,h,c,p,'M-100 160L-150 100L-150 10','M104 160L150 110L160 20',('M-40 330V500','M44 330V500',[(-34,528),(54,528)]),d,'','#5a4638')
st_=lambda x,y,k,h,c,p,d=1: fig(x,y,k,h,c,p,'M-100 160L-116 240L-90 320','M104 160L150 230L190 200',('M-40 330V500','M44 330V500',[(-34,528),(54,528)]),d,'','#5a4638')
def good():
    s=bg('#fdeef3','#fff8f6')+R_(0,476,1040,84,'#f6d9e1')
    s+=sj(190,190,.58,boyH(),'#4a8fd0','#5d6a8a')+sj(400,196,.58,bunH(),'#e89ab0','#8d5fa8',-1)+note_(60,120,'#e8476a')+note_(280,90,'#7440c4')
    s+=umb(790,160,.84)+st_(690,216,.54,wuH(),'#7fa8c6','#5d6a8a')+st_(896,222,.54,amyH(),'#f0c050','#7a8ab0',-1)
    return s+bcard(520,96,.28)
# ---- 六件事
def a2(): return bg('#e6f3ec','#fbfaf0')+half(300,300,1.05,boyH(),grad('#8fc47a','#6fa85c'))+half(740,300,1.05,bunH(0),grad('#f2a8b8','#e0859a'),-1)+arm('M880 500Q920 420 850 330','#fad2b8',36)+palm(846,330,.2,-1,-20)+P('M470 270q26 30 0 60M510 250q44 50 0 100M550 230q62 70 0 140','none','#f08a24',10)
def a3(): return bg('#fff4e4','#fffaf2')+desk()+bcard(520,300,1.35)
ball=lambda x,y,k:G(x,y,k,E(0,0,60,60,'#fff','stroke="#3a3a40" stroke-width="6"')+P('M0 -26L25 -8L15 21H-15L-25 -8Z','#3a3a40')+P('M0 -26V-58M25 -8L56 -18M15 21L34 48M-15 21L-34 48M-25 -8L-56 -18','none','#3a3a40',6))
def a4(): return bg('#cfe9f3','#eef7f4')+R_(0,410,1040,150,'#a9d27e')+fig(260,130,.7,boyH(),'#cf4034','#4a5a7a','M-90 160L-160 190L-170 120','M104 160L160 210L210 160',('M-20 330L-80 420L-110 500','M44 330L110 400L170 450',[(-116,520),(186,456)]),1,'','#e8e8ea')+fig(780,130,.7,bunH(),'#f0c050','#8d5fa8','M-90 160L-150 210L-170 140','M104 160L150 110L170 50',('M-40 330V500','M44 330V500',[(-34,528),(54,528)]),-1,'','#e8e8ea')+ball(520,440,.8)
bear=lambda x,y,k:G(x,y,k,E(-50,-62,26,26,'#a8703c')+E(50,-62,26,26,'#a8703c')+E(0,100,70,80,'#b9803f')+E(0,104,42,52,'#e6c08a')+E(-72,70,24,40,'#a8703c')+E(72,70,24,40,'#a8703c')+E(-44,172,32,24,'#a8703c')+E(44,172,32,24,'#a8703c')+E(0,-10,74,66,'#b9803f')+E(0,14,34,26,'#e6c08a')+eye(-26,-20,8)+eye(26,-20,8)+E(0,4,10,7,'#3a2418'))
tcar=lambda x,y,k:G(x,y,k,P('M-100 20V-10Q-60 -20 -46 -56H36Q56 -24 100 -10V20Z','#e8503a','#9a2f20',5)+P('M-30 -16Q-24 -40 -16 -42H0V-16ZM12 -16V-42H28L44 -16Z','#cfeaf6')+E(-54,24,24,24,'#3a3a40')+E(54,24,24,24,'#3a3a40')+E(-54,24,10,10,'#cfd4d8')+E(54,24,10,10,'#cfd4d8'))
def a5(): return bg('#fdf0dc','#fffaf0')+half(230,250,1.05,boyH(),grad('#8fc0de','#6a9cc4'))+half(810,250,1.05,amyH(),grad('#f6c0d4','#e79ab8'),-1)+bear(440,390,.72)+tcar(630,450,.76)+arm('M330 500Q380 520 392 470','#fad2b8',38)+arm('M730 520Q700 540 690 480','#fad2b8',38)
# ---- 水果动物
SEED='#1d3a1f'
def snake(x,y,k):
    s=''; n=22
    for i in range(n):
        u=i/(n-1); a=-330+560*u; b=-90*math.sin(u*3.0)+130*u*u; r=20+26*min(1,u*3); t=math.degrees(math.atan2(-270*math.cos(u*3)+260*u,560))
        s+=f'<g transform="translate({a:.0f} {b:.0f}) rotate({t:.0f})">'+E(0,0,17,r,'#e23b2e' if i%2 else '#fdeeb4','stroke="#b9382a" stroke-width="2"' if i%2 else 'stroke="#d9c078" stroke-width="2"')+(E(0,0,6,r*.5,'#f6d98a') if i%2==0 else E(0,-r*.4,3,4,'#f9d36a')+E(0,r*.4,3,4,'#f9d36a'))+'</g>'
    h=P('M-46 -30Q-60 30 0 74Q60 30 46 -30Q0 -56 -46 -30Z',grad('#ee4a3a','#c42a22'))+''.join(E(a,b,3,5,'#f9d36a') for a,b in((-24,14),(0,30),(24,14),(-10,48),(12,50)))+P('M0 -40L-54 -56L-30 -30L-44 -12L-10 -26L0 -4L12 -26L44 -12L32 -30L56 -56Z','#4f9a3c')
    h+=E(-22,-4,17,18,'#fff','stroke="#555" stroke-width="2"')+E(22,-4,17,18,'#fff','stroke="#555" stroke-width="2"')+E(-18,0,8,9,'#1d1716')+E(26,0,8,9,'#1d1716')+P('M0 70L6 96M6 96L-4 108M6 96L16 106','none','#c9803f',6)
    return G(x,y,k,s+f'<g transform="translate(262 146) rotate(-34)">{h}</g>')
mel=lambda:grad('#4f9a46','#1f5a2a')
def shark(x,y,k):
    s=E(0,190,190,26,'#d9d4c8','stroke="#a9a498" stroke-width="4"')+P('M-120 110Q-190 60 -270 40Q-230 100 -190 130Q-150 160 -110 160Z',mel(),'#1d4a24',4)
    s+=P('M-140 150Q-190 -90 0 -190Q70 -216 110 -170L60 -20L170 60Q170 150 130 186H-120Z',mel(),'#1d4a24',5)
    s+=P('M-110 120Q-130 -40 -10 -160M-60 170Q-90 0 30 -176M0 178Q-20 90 30 40M70 180Q70 130 110 90','none','#8fc86a',11,'opacity=".75"')
    s+=P('M110 -170L30 -6L170 60Q176 30 170 0L84 -20L136 -126Q128 -150 110 -170Z','#f3f7dc')+P('M122 -124L58 -8L166 36L160 0L90 -30L130 -104Z','#e8443a')
    s+=P(''.join(f'M{112-i*15:.0f} {-132+i*28:.0f}l22 8l-10 20Z' for i in range(4))+''.join(f'M{66+i*24:.0f} {8+i*10:.0f}l6 -24l16 32Z' for i in range(4)),'#fffef4')
    return G(x,y,k,s+E(-10,-94,34,36,'#fff','stroke="#555" stroke-width="3"')+E(0,-90,15,17,'#1d1716'))
def wturt(x,y,k):
    s=''.join(E(a,b,20,19,c) for a,b,c in [(-120+i*27,96+(i%2)*18,('#c8323a','#2a2434','#d9484a')[i%3]) for i in range(10)])
    s+=''.join(P(f'M{a} 40Q{a+d*70} 60 {a+d*76} 120L{a+d*56} 124L{a+d*50} 112L{a+d*38} 126L{a+d*30} 108Q{a+d*20} 80 {a} 80Z','#7cb85a','#3f7a34',4) for a,d in((-110,-1),(100,1)))+P('M-70 90Q-84 150 -60 170L-46 158L-36 172L-26 156Q-26 120 -30 90Z','#7cb85a','#3f7a34',4)+P('M50 90Q50 140 64 170L78 156L88 170L98 152Q90 120 90 90Z','#7cb85a','#3f7a34',4)
    s+=P('M-150 80Q-150 -110 0 -116Q150 -110 150 80Q0 118 -150 80Z',mel(),'#1d4a24',5)+P('M-146 40Q0 80 146 40M-130 -20Q0 20 130 -20M-90 -80Q0 -50 90 -80M-90 92Q-100 0 -50 -108M0 104V-116M90 92Q100 0 50 -108','none','#c9e6a0',9)
    s+=P('M110 30Q190 10 226 60Q236 110 190 120Q140 116 110 80Z','#7cb85a','#3f7a34',4)
    return G(x,y,k,s+E(176,54,19,20,'#fff','stroke="#555" stroke-width="2"')+E(212,64,17,18,'#fff','stroke="#555" stroke-width="2"')+E(182,58,8,9,'#1d1716')+E(216,68,8,9,'#1d1716')+P('M180 98Q198 106 214 98','none','#2f5a28',5))
FB=lambda:bg('#eaf3fb','#fffdf6')
def snk(): return FB()+snake(530,250,1.35)
def shk(): return FB()+shark(560,280,1.12)
def wtt(): return FB()+E(520,470,300,26,'#dfe6ea')+wturt(490,280,1.35)
def f1(): return FB()+snake(720,130,.78)+shark(230,290,.98)+E(720,512,200,18,'#dfe6ea')+wturt(700,400,.84)
def bandance(x,y,k):   # 两张香蕉皮手拉手跳舞：皮剥开成几条，里面是浅色
    Y=grad('#ffe06a','#eebc2c'); IN='#fdf3c8'; e='#b98f1c'
    def strip(q,w=44): return P(q,'none',e,w+8)+P(q,'none','#f7cf45',w)+P(q,'none',IN,w*.45)
    def one(d):
        s=strip('M-10 -10Q-60 90 -86 226')+strip('M14 -10Q50 100 96 220')+strip('M-20 -40Q-90 -30 -120 -110',36)
        s+=P('M-54 6Q-50 -90 -16 -136L-14 -172H12L16 -136Q52 -90 56 6Q30 34 2 12Q-26 34 -54 6Z',Y,e,5)+P('M-14 -172H12L12 -156H-13Z','#5a4020')
        return G(d*132,0,1,s+eye(-16,-52,9)+eye(20,-52,9)+P('M-16 -22Q2 0 20 -22','none','#8a4a1c',7),d,d*8)
    return G(x,y,k,P('M-96 -10Q0 74 96 -10','none',e,38)+P('M-96 -10Q0 74 96 -10','none','#f7cf45',30)+P('M-96 -10Q0 74 96 -10','none',IN,12)+one(-1)+one(1))
def orange(x,y,k,o=1):   # 橙子切开一个大口子，张着嘴唱歌
    s=E(0,0,110,106,grad('#f9a53a','#dd7413'))+E(0,-94,12,6,'#5f8a34')
    s+=P('M-96 6Q0 -36 96 6Q84 86 0 92Q-84 86 -96 6Z','#fbe3b4','#c9660f',5)+P('M-80 14Q0 -18 80 14Q70 72 0 78Q-70 72 -80 14Z','#f08a24')+P('M0 0L-62 10M0 0L-54 56M0 0L-18 76M0 0L18 76M0 0L54 56M0 0L62 10','none','#fbd08a',5)+P('M-60 14Q0 -8 60 14Q46 40 0 42Q-46 40 -60 14Z','#a8380f')
    return G(x,y,k,s+E(-34,-46,17,18,'#fff')+E(34,-46,17,18,'#fff')+E(-30,-44,8,9,'#1d1716')+E(38,-44,8,9,'#1d1716'))
def cherry(x,y,k): 
    c=lambda a,d:G(a,120,1,P('M0 -58Q-30 -84 -66 -58Q-96 -10 -50 46Q0 84 50 46Q96 -10 66 -58Q30 -84 0 -58Z',grad('#a8203a','#5a0f24'))+E(-34,-30,14,20,'#fff','opacity=".35"')+E(-18,-10,17,18,'#fff')+E(26,-10,17,18,'#fff')+E(-10,-8,8,9,'#1d1716')+E(34,-8,8,9,'#1d1716')+E(10,34,16,12,'#ff8f8f'),d)
    return G(x,y,k,P('M-90 60Q-70 -60 0 -130Q70 -60 90 60','none','#6fa03a',9)+P('M0 -130Q50 -190 110 -160Q70 -120 0 -130Z','#7cb85a','#3f7a34',3)+c(-90,1)+c(90,-1))
def f2(): return bg('#fff6e2','#fffdf6')+bandance(210,220,.76)+orange(450,410,.72)+orange(610,430,.72)+orange(770,410,.72)+note_(480,300,'#f08a24',54)+note_(620,280,'#e8476a',54)+cherry(860,170,.72)
def ban(): return bg('#fff6e2','#fffdf6')+E(520,510,330,24,'#f3e2b8')+bandance(520,250,1.15)+note_(150,160,'#e8476a',70)+note_(840,150,'#7440c4',70)
def ora(): return bg('#fff6e2','#fffdf6')+E(520,470,400,28,'#f3e2b8')+orange(260,350,1.05)+orange(520,360,1.05)+orange(780,350,1.05)+note_(330,190,'#e8476a',80)+note_(640,180,'#7440c4',80)
def che(): return bg('#fff6e2','#fffdf6')+cherry(520,270,1.35)+P('M500 400q20 14 40 0M490 380q30 20 60 0','none','#f08a24',7)
# ---- 扮成水果
def cost(x,y,k,body,back,hat,h,m=1,ec='#2f5b45'): return G(x,y,k,P(f'M-34 {h-40}V{h+70}M34 {h-40}V{h+70}','none','#33302f',34)+E(-46,h+84,34,16,'#26262a')+E(46,h+84,34,16,'#26262a')+back+body+FACE+feat(ec,m,'#5a452e')+hat)
curls=lambda y,c='#3f8a4c':''.join(E(a,y+b,34,30,c if i%2 else '#57a85e') for i,(a,b) in enumerate(((-70,24),(-40,-10),(0,-26),(40,-12),(72,22),(-10,6),(30,8))))
broc=lambda x,y,k: cost(x,y,k,P('M-110 110Q-130 320 -100 400H100Q130 320 110 110Q0 90 -110 110Z',grad('#8fc0a0','#5f9478'))+curls(116),'',curls(-108),380)
bana=lambda x,y,k: cost(x,y,k,P('M-96 80Q-150 380 -40 560Q30 580 60 556Q130 340 100 80Q0 130 -96 80Z',grad('#ffe25e','#eebc2c'),'#c99a1c',4)+P('M-10 120Q-40 360 10 556','none','#d9ab24',6),P('M-104 90Q-120 -130 -10 -170L-60 -214L-34 -230L30 -180Q120 -120 106 90Z',grad('#ffe25e','#f3cc3c'),'#c99a1c',4)+P('M-60 -214L-34 -230L-20 -216L-44 -200Z','#4a3a20'),'',540)
carr=lambda x,y,k: cost(x,y,k,P('M-100 90Q-90 380 -40 560H40Q90 380 100 90Q0 130 -100 90Z',grad('#f99a3c','#dd6a13'),'#b9540c',4)+P('M-84 200H-20M10 260H76M-66 340H-10M4 430H52','none','#c95e10',7),'',P('M-60 -100Q-70 -180 -40 -210Q-20 -180 -20 -130Q-16 -210 10 -230Q30 -200 24 -130Q50 -200 74 -196Q80 -150 64 -96Q0 -130 -60 -100Z','#57a85e','#2f7a3a',4),520)
appl=lambda x,y,k: cost(x,y,k,P('M-60 100Q-230 90 -236 260Q-220 430 -60 440Q0 420 60 440Q220 430 236 260Q230 90 60 100Q0 140 -60 100Z',grad('#9cc654','#c84a3a'),'#6f8f34',4),P('M0 -90Q-10 -170 30 -200','none','#7a4a26',14),P('M20 -176Q70 -220 120 -184Q80 -140 20 -176Z','#57a85e','#2f7a3a',4)+P('M-86 -30Q-90 -110 0 -112Q90 -110 86 -30Q40 -80 0 -78Q-44 -80 -86 -30Z','#9cc654'),420)
stra=lambda x,y,k: cost(x,y,k,P('M-116 100Q-150 260 0 400Q150 260 116 100Q0 130 -116 100Z',grad('#ee4a3a','#c42a22'),'#9a1c18',4)+''.join(E(a,b,5,8,'#f9d36a') for a,b in((-70,170),(0,180),(70,170),(-40,240),(40,240),(0,310))),'',P('M0 -150L-20 -108L-96 -90L-70 -56L-88 -20L-30 -66L0 -40L30 -66L92 -20L72 -56L98 -90L22 -108Z','#57a85e','#2f7a3a',4),370)
def f3(): return bg('#fdf0e6','#fffaf4')+R_(0,500,1040,60,'#f0dcc8')+broc(110,264,.52)+bana(290,164,.56)+carr(470,176,.56)+appl(700,232,.56)+stra(930,264,.54)
# ---- 用水果拼的 EXPRESS
def pl(pts,step):   # 沿折线等距取点
    o=[pts[0]]; left=step
    for (a,b),(c,d) in zip(pts,pts[1:]):
        n=math.hypot(c-a,d-b); u=left
        while u<=n+.01: o.append((a+(c-a)*u/n,b+(d-b)*u/n)); u+=step
        left=u-n
    return o
def fr(c1,c2,leaf=1): return lambda i:E(0,0,22,21,c1 if i%2 else c2,'stroke="#00000033" stroke-width="2"')+E(-7,-8,6,5,'#fff','opacity=".5"')+(P('M0 -18Q8 -30 16 -28Q12 -18 0 -18Z','#57a85e') if leaf else '')
berry=lambda i:P('M-18 -12Q-22 12 0 24Q22 12 18 -12Q0 -22 -18 -12Z','#dc3a30')+P('M0 -20L-16 -22L-6 -10L0 -4L6 -10L16 -22Z','#57a85e')+E(-6,4,2,3,'#f9d36a')+E(6,6,2,3,'#f9d36a')
EE=[[(90,0),(0,0),(0,200),(90,200)],[(0,100),(76,100)]]; SS=[[(100,16),(50,-6),(6,26),(16,72),(60,98),(100,128),(96,176),(50,204),(0,182)]]
LET=[(EE,fr('#d8402f','#9cc654'),46),([[(0,0),(110,200)],[(110,0),(0,200)]],fr('#f9a53a','#f08a24'),40),(None,'P',0),([[(0,200),(0,0),(60,0),(94,46),(60,96),(0,100)],[(40,100),(96,200)]],berry,34),(EE,fr('#d6dc6a','#bcc94e'),42),(None,'S',0),(SS,fr('#7ab648','#9ccf5c',0),30)]
def express(x,y,k):
    s=''
    for j,(ls,f,sp) in enumerate(LET):
        c=''
        if f=='P': c=P('M10 -14V210','none','#c99a1c',46)+P('M10 -14V210','none','#ffdc4e',38)+P('M10 4Q110 -14 104 60Q96 116 14 108','none','#c99a1c',42)+P('M10 4Q110 -14 104 60Q96 116 14 108','none','#ffdc4e',34)+P('M10 -14V-26M14 108L4 109','none','#5a4020',14)
        elif f=='S': c=''.join(P('M104 14Q50 -26 10 20Q-6 70 50 98','none',a,b)+P('M50 98Q116 126 98 176Q50 226 -4 180','none',a,b) for a,b in(('#c99a1c',44),('#ffdc4e',36)))+P('M104 14L112 20M-4 180L-12 174','none','#5a4020',14)
        else: c=''.join(f'<g transform="translate({a:.0f} {b:.0f})">{f(i)}</g>' for q in ls for i,(a,b) in enumerate(pl(q,sp)))
        s+=f'<g transform="translate({j*147} {[0,-14,6,-8,10,-4,12][j]})">{c}</g>'
    return G(x,y,k,s)
def f4(): return bg('#f1ecfa','#fffdf8')+express(56,180,.93)
def f5():
    H_=[bunH(),boyH(),curlH(),wuH(),wavH(),manH(1,BK,'#2a2326')]; C=['#a98ad0','#d8403a','#e8c83a','#7cc268','#ee7fa8','#3a8fd0']; Q=['#7fb4c8','#3a4a8a','#4f7a9a','#c0a478','#9cc4d8','#c0a478']; s=bg('#e4f3ee','#fbfdf6')+P('M600 560L1040 200V560Z','#c6e2dd')
    for i in range(6): s+=E(120+i*160,528,46,8,'#cfdcd4')+fig(120+i*160,(170,140,120,150,130,160)[i],.6,H_[i],C[i],Q[i],'M-100 160L-130 70L-150 -40','M104 160L134 70L150 -40',(('M-40 330V500','M44 330V500',[(-34,528),(54,528)]) if i%2==0 else ('M-34 330L-70 420L-40 500','M40 330L80 420L56 500',[(-34,520),(62,520)])),1,'','#f3f3f5',front=palm(-150,-50,.3,1,-8)+palm(150,-50,.3,-1,-8))
    return s
def fdog():   # 香蕉身子、葡萄耳朵的小狗
    g=lambda a,b:E(a,b,24,24,grad('#8a5ab8','#5a2f8a'))+E(a-7,b-8,6,5,'#fff','opacity=".5"')
    s=P('M-190 -20Q0 70 190 -60','none','#c99a1c',104)+P('M-190 -20Q0 70 190 -60','none','#ffdc4e',94)+P('M190 -60L236 -110','none','#c99a1c',26)+''.join(g(a,b+c) for a,b in((-140,66),(-70,86),(70,76),(140,44)) for c in(0,42,84))
    return bg('#fff6e2','#fffdf6')+E(540,470,280,24,'#f3e2b8')+G(560,280,1.1,s+E(-210,-70,78,70,'#ffe57a','stroke="#c99a1c" stroke-width="5"')+g(-150,-130)+g(-136,-92)+g(-268,-130)+g(-284,-92)+eye(-232,-82,10)+eye(-188,-82,10)+E(-212,-54,14,11,'#5a2f8a')+P('M-230 -32Q-210 -14 -190 -32','none','#8a4a1c',6))
SC.update(pets=pets,turt=turt,longdog=longdog,chat=chat,good=good,a1=l1,a2=a2,a3=a3,a4=a4,a5=a5,a6=A_.kids,f1=f1,f2=f2,f3=f3,f4=f4,f5=f5,snk=snk,shk=shk,wtt=wtt,ban=ban,ora=ora,che=che,fdog=fdog,monsters=monsters)
if __name__=='__main__':
    sys.path.insert(0,'/Users/yulan/协作/三下预习/施工方案/检查工具'); import base; from chrome import Page
    ks=['pets','longdog','turt','chat','good','a2','a3','a4','a5','f1','snk','shk','wtt','f2','ban','ora','che','f3','f4','f5','fdog']
    h=''.join('<div style="display:inline-block;margin:3px;border:1px solid #ccc">'+base.page(SC[k](),'0 0 1040 560',' height="250" width="464"',0)+'</div>' for k in ks)
    S='/private/tmp/claude-501/s/795398056732/scratchpad/kc.html'; open(S,'w').write('<meta charset=utf-8><body style="margin:0">'+h); p=Page('file://'+S,1440,1820); p.shot(S[:-4]+'jpg',82); print(p.err); p.close()
