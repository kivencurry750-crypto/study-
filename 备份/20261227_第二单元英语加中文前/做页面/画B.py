# -*- coding: utf-8 -*-
# 第 19～21 页的画，照课本的人物、位置和颜色重画。人物画具用 画A.py
from 画A import *
import 画A as A_
DSK='#7a4e36'; MSK='#8a5a3e'
half=lambda x,y,k,h_,c,d=1,neck='#f0bd9b',front='': G(x,y,k,NECK(2,66,52,56).replace('#f0bd9b',neck)+P('M-44 104Q-120 114 -134 200L-142 420H142L134 200Q120 114 48 104Q0 138 -44 104Z',c)+front+h_,d)
col_=P('M-46 100L-60 136L-12 130L2 146L18 130L64 136L50 102Q2 134 -46 100Z','#6a93b4')
strap=lambda c:P('M-92 118Q-118 200 -104 300M92 118Q118 200 104 300','none',c,20)
wuH=lambda m=1: FACE+EAR+P(SH,BK)+gl()+feat('#2a2326',m)      # 短发、露额头
zpU=lambda x,y,k,d=1,m=1: half(x,y,k,wuH(m),grad('#c6dcea','#a5c3d8'),d,front=strap('#3d4f7c')+col_+scarf)      # 吴斌斌：校服、红领巾、书包
joU=lambda x,y,k,d=1,m=1: half(x,y,k,johnH(m),yel(),d,DSK,strap('#5a68a8')+polo('#f7d768','#d9a520'))            # John：黄衣服、书包
def mumJ(m=1): return P('M60 -60Q150 -50 140 60Q130 130 90 150Q70 100 84 40Z','#3a2218')+FACE.replace(SK,MSK)+E(-70,6,15,22,'#7a4e36')+P('M-84 6Q-104 -118 4 -124Q104 -118 92 0L74 -30Q30 -86 -40 -66Q-66 -40 -84 6Z',hh('#5a3626','#2c1a12'))+E(74,-40,24,24,'#e2a03a')+feat('#2a1a14',m,'#2c1a12')
def dadZ(m=1): return manH(m,BK,'#2a2326')+P('M-56 -8H-14V22H-56ZM14 -8H56V22H14ZM-14 4H14','none','#4a4a50',6)
fence=lambda x0,x1,y0=120,y1=470: P(''.join(f'M{x} {y0}V{y1}' for x in range(x0,x1,26)),'none','#5a6f9a',7)+P(f'M{x0-6} {y0+30}H{x1}M{x0-6} {y1-30}H{x1}','none','#5a6f9a',9)
def bricks(x0,y0,x1,y1): return R_(x0,y0,x1-x0,y1-y0,grad('#fbe3ae','#f3d392'))+P(''.join(f'M{x0} {y}H{x1}' for y in range(y0+34,y1,34))+''.join(f'M{x} {y}v34' for j,y in enumerate(range(y0,y1-20,34)) for x in range(x0+30+(j%2)*36,x1,72)),'none','#dcb878',3)
def b1():   # 校门口：John 抱妈妈，吴斌斌和爸爸挥手
    s=bg('#cfe3ee','#f4f1e4')+R_(0,150,330,240,'#d5dbe2')+R_(40,180,250,150,'#b9c7d6')+bushes(400,x1=330)+R_(0,440,1040,120,grad('#f3e6c6','#e6d3a8'))
    s+=fence(330,560)+R_(596,120,60,350,'#eec88a')+bricks(656,130,1040,470)
    # 妈妈和 John
    s+=G(250,230,.62,P('M-60 100Q-140 140 -140 260L-130 540H120L130 240Q124 130 56 100Z',grad('#a5402f','#7f2c20'))+mumJ(),-1)
    s+=joU(160,340,.56)+P('M70 470Q90 440 84 410L130 400Q150 450 140 540H70Z','#4a63a8')
    s+=arm('M300 330Q330 430 250 456Q190 470 110 450',MSK,30)+arm('M306 320Q322 350 322 380','#8a3326',42)
    s+=arm('M212 430Q260 420 300 450',DSK,24)
    s+=arm('M396 400Q360 350 372 290','#fad2b8',24)+palm(372,300,.13,1,-8)+zpU(470,280,.6)
    s+=arm('M770 330Q720 300 726 210','#fad2b8',32)+palm(726,220,.18,1,-10)+G(860,190,.86,NECK(2,66,56,60)+P('M-46 106Q-140 124 -150 230L-150 500H150L144 210Q128 120 50 106Q0 140 -46 106Z',grad('#ffffff','#dfe8ec'),'#c6d0d6',4)+dadZ(),-1)
    return s+P('M762 330Q790 290 800 290','none','#f3f7f8',46)
def b2():   # 吴斌斌问 John
    s=bg('#bfe0ef','#e8f3ee')+bricks(0,200,560,560)+R_(560,150,60,410,'#eec88a')+fence(640,1040,150,540)+bushes(500,x1=1040)
    s+=zpU(300,310,.96)+joU(680,300,.98,-1)
    return s+arm('M390 520Q450 500 470 440','#fad2b8',34)+palm(470,452,.18,1,14)+arm('M810 530Q880 480 868 400',DSK,34)+P('M868 404L866 350','none',DSK,17)
def tray(x,y,k):   # 桌上的早餐和贺卡
    t=P('M-250 60L-60 -40L300 0L170 120Z',grad('#a87a48','#8a5f34'))+P('M-250 60L170 120V150L-250 88Z','#6f4a28')+P('M170 120L300 0V30L170 150Z','#7d5630')
    t+=P('M-210 54L-70 -20L90 0L-30 84Z','#e8c6bc','#c99a90',3)
    t+=E(-80,30,84,30,'#fff','stroke="#cfd4d8" stroke-width="3"')+P('M-136 20Q-140 -34 -96 -32Q-54 -34 -58 20Z','#f0c56a','#c48f3a',4)+P('M-118 14V-22M-98 16V-28M-78 14V-22','none','#fbe6b0',8)+E(-40,34,17,14,'#d98a5a')+E(-14,30,17,14,'#c87848')
    t+=P('M12 -50L18 14H54L60 -50Z','#fff','#b9c9d2',4)+E(36,-50,24,7,'#eef6fa','stroke="#b9c9d2" stroke-width="3"')+P('M-120 60Q-90 74 -40 66','none','#8d98a4',5)
    t+=P('M84 -10L84 -130L206 -140V-4Z','#fffdf4','#7fb85a',8)+P('M206 -140L270 -116V12L206 -4Z','#fdf6e0','#e8a0b8',6)
    t+=T(94,-82,'Mum,',0,34,1,'#d8457a')+T(94,-44,'we love you!',0,18,1,'#d8457a')+E(238,-74,15,17,'#f5cba8')+P('M222 -78Q222 -100 240 -98Q256 -96 254 -74L248 -84L228 -86Z','#4a3324')+P('M224 -50L238 -58L252 -48L250 -10L226 -16Z','#f2c94a')
    return G(x,y,k,t)
def cloud(x,y,k): return G(x,y,k,''.join(E(a,b,c,d,'#fff') for a,b,c,d in((0,0,210,110),(-170,30,120,84),(180,20,130,90),(-60,-70,120,70),(100,-66,120,70),(-40,70,170,70))))
def b3(cl=1):   # 吴斌斌想到给妈妈的早餐和贺卡
    s=bg('#bfe0ef','#e4f2ee')+bushes(330)+bushes(390,('#a7cf6a','#83b550'))+fence(830,1040,230,400)+R_(0,470,1040,90,'#ece4d4')
    if cl: s+=cloud(480,140,1.02)+E(330,262,20,14,'#fff')+E(312,292,12,9,'#fff')+tray(470,150,.94)
    s+=zpU(270,370,.78)+joU(800,360,.8,-1)
    return s+arm('M360 540Q440 520 470 470','#fad2b8',28)+palm(470,480,.15,1,20)+arm('M730 540Q700 500 706 460',DSK,28)+palm(706,468,.14,-1,6).replace(SK,DSK).replace('#fad2b8',DSK)
def gifts(): return bg('#fdf1e6','#fffaf2')+E(520,300,460,240,'#fff')+tray(480,310,1.6)
# ---- 调查表：四个小图 160x120，粉色
PK='#d88a98'
def ic0(): return P('M14 24L78 14V96L14 108ZM82 14L146 24V108L82 96Z',PK)+f'<path transform="translate(46 62) scale(.42)" d="M0 30C-60 -10 -40 -60 0 -30C40 -60 60 -10 0 30Z" fill="#fff"/>'+T(94,46,'I',0,17,1,'#fff')+T(94,66,'love',0,17,1,'#fff')+T(94,86,'you!',0,17,1,'#fff')
def ic1(): return E(96,26,17,18,PK)+E(110,10,9,9,PK)+P('M70 120Q66 50 100 48Q136 50 132 120Z',PK)+E(54,52,15,16,PK)+P('M32 120Q30 74 56 70Q80 70 82 120Z',PK)+P('M46 90Q76 70 112 82','none','#fff',5)+P('M124 74Q80 112 40 96','none','#fff',5)
def ic2(): return P('M50 60L76 118H92L112 60Z',PK)+''.join(E(a,b,17,16,PK,'stroke="#fff" stroke-width="3"')+P(f'M{a-7} {b}q7 -10 14 0q-7 8 -10 2','none','#fff',3) for a,b in((50,42),(80,28),(110,42),(64,60),(96,62)))+P('M66 96H102L112 112H56Z',PK,'#fff',3)
def ic3(): return E(80,100,70,14,PK)+P('M26 92V66L84 52V92Z',PK,'#fff',3)+P('M28 78L82 68','none','#fff',4)+P('M100 34L104 94H132L136 34Z',PK,'#fff',3)+P('M103 52H133','none','#fff',4)
def surv(): return bg('#fdf3f4','#fffaf6')+half(330,330,1.05,bunH(),grad('#cfe3f0','#a9c6da'),1,front=col_+scarf)+joU(730,340,1.05,-1)+arm('M250 540Q330 560 440 520','#fad2b8',34)+G(500,470,1,R_(-86,-66,172,132,'#fff','stroke="#e2b8c0" stroke-width="5"')+G(-80,-60,1,ic3()))
# ---- 第 20 页四幅图
def desk(c1='#f0c48a',c2='#dca868'): return P('M0 400L1040 340V560H0Z',grad(c1,c2))
mumpic=lambda x,y,k:G(x,y,k,P('M-150 -70L130 -90L160 60L-130 84Z','#fffdf6','#e2b8a0',4)+''.join(E(a,b,9,9,c)+E(a,b,4,4,'#fff') for a,b,c in((-120,-50,'#e8476a'),(-90,50,'#f0a020'),(-116,10,'#4aa0d0'),(110,-60,'#f0a020'),(126,30,'#e8476a'),(80,54,'#59a84a'),(-60,-60,'#59a84a'),(60,-72,'#8d6ac8')))+P('M-28 -40Q-50 10 -40 30Q-10 40 6 30Q24 40 48 28Q56 6 38 -40Z','#4a3324')+P('M-44 60Q-40 6 0 4Q44 6 50 52Z','#f2c94a')+E(4,-24,30,30,'#f8d2b0')+P('M-30 -20Q-40 -66 4 -66Q50 -66 40 -16L30 -36Q4 -48 -20 -36Z','#4a3324')+P('M-8 -16Q4 -6 16 -16','none','#c8443a',4)+E(-6,-26,3,4,'#222')+E(16,-26,3,4,'#222'))
girlY=lambda x,y,k,d=1,m=1: half(x,y,k,G(0,0,1,P(BOB,BK)+FACE+P(FR,BK)+feat('#2a2326',m)),grad('#fbe08a','#f0c95a'),d,front=P('M-84 150L-60 116L-40 190H46L62 116L90 150L104 420H-104Z',grad('#7ea6cc','#5c86b0')))
boyP=lambda x,y,k,d=1,m=1: half(x,y,k,boyH(m),grad('#a9c8d8','#84aabd'),d,front=polo('#4f7f98','#5f88a6'))
def l1(): return bg('#fffdf6','#fff6e6')+girlY(480,190,1.1)+desk()+mumpic(520,460,1)+arm('M370 380Q350 460 440 470','#fad2b8',36)+arm('M610 380Q680 420 610 456','#fad2b8',36)+P('M596 452L650 360','none','#3f62b0',12)
card_=lambda x,y,k:G(x,y,k,P('M-260 -60L-10 -80L0 74L-250 96Z','#fffdf6','#e2b8a0',4)+G(-130,8,.8,mumpic(0,0,1))+P('M-10 -80L240 -60L260 84L0 74Z','#fffdf6','#7fb85a',9)+T(40,-6,'Mum,',0,46,1,'#d8457a')+T(24,44,'we love you!',0,34,1,'#d8457a'))
def l2(): return bg('#fffdf6','#fff6e6')+boyP(520,170,1.1)+desk('#b8805a','#96603e')+card_(510,462,.94)+arm('M410 370Q380 440 460 470','#fad2b8',36)+arm('M640 370Q730 410 700 450','#fad2b8',36)+P('M690 446L740 350','none','#e0603a',14)
def l3():   # 一家人唱歌跳舞
    s=bg('#fffaf0','#fff2ee')+R_(0,470,1040,90,'#f0d8c4')
    s+=G(190,190,.86,NECK(4,70,50,56)+P('M-46 104Q-120 116 -132 210L-140 440H140L132 210Q120 116 50 104Q0 140 -46 104Z',grad('#f0c86a','#dba842'))+mumH(1))+arm('M130 360Q200 420 300 360','#fad2b8',30)+G(330,310,.62,card_(0,0,.6))
    s+=G(720,140,.92,NECK(2,66,54,58)+P('M-46 104Q-130 120 -144 220L-140 470H140L144 220Q130 120 50 104Q0 140 -46 104Z',grad('#f4f9fb','#cfdfe6'),'#c0ced6',3)+dadZ())
    s+=G(720,390,1,P('M-150 20Q-170 -60 -90 -60Q-50 -50 -20 -44Q20 -66 60 -40Q80 0 50 44Q10 70 -30 50Q-70 90 -130 70Q-160 50 -150 20Z',grad('#e0a452','#b87630'),'#8a5520',5)+E(-30,2,24,24,'#5a3418')+P('M40 -10L260 -110L268 -92L50 16Z','#6b4022')+P('M-90 14L250 -100','none','#f3e6c8',3))+arm('M610 330Q600 420 690 400','#f7fbfc',44)+arm('M830 320Q900 340 900 310','#f7fbfc',44)+E(690,398,22,18,'#fad2b8')+E(902,304,20,18,'#fad2b8')
    s+=arm('M462 400Q400 330 460 250','#fad2b8',26)+arm('M566 400Q620 330 556 250','#fad2b8',26)+girlY(510,310,.66)+boyP(900,370,.6,-1)
    return s+''.join(T(a,b,c,0,60,1,d) for a,b,c,d in((560,110,'♪','#e8476a'),(400,150,'♫','#7440c4'),(960,190,'♫','#0c7785'),(860,90,'♪','#f08a24')))
def l4(): return bg('#fdeef0','#fff7f4')+arm('M250 520Q180 470 200 360','#fad2b8',34)+P('M200 370L198 304','none','#fad2b8',17)+boyP(370,330,1.08)+girlY(700,370,.98,-1)+arm('M640 556Q670 530 704 510M780 556Q740 530 712 510','#fad2b8',30)
# ---- 第 21 页四张照片 300x300
def ph1(): return R_(0,0,300,300,grad('#b8a660','#7f8f45'))+P(''.join(f'M{x} 304q4 -40 {(x%3-1)*10} -60' for x in range(4,300,14)),'none','#94993f',5)+G(66,96,.42,P('M-40 100Q-110 130 -100 260L-110 440H120Q150 380 60 330L70 180Q70 110 40 100Z','#2a2a30')+bunH(1))+arm('M84 160Q120 170 150 146','#fad2b8',14)+palm(150,152,.09,1,8)+G(226,176,.62,P('M-20 -20Q-60 60 -30 160H90Q120 60 60 -30Z',grad('#f0ece2','#b9b3a6'))+P('M70 130Q130 100 110 40Q90 60 60 90Z','#d8d2c4')+E(0,-60,58,54,grad('#e4ded2','#a8a296'))+P('M-40 -96L-46 -150L-6 -112ZM20 -112L48 -146L52 -90Z','#8f897c')+P('M-60 -60Q-104 -52 -100 -34Q-70 -20 -30 -30Z','#f3efe6')+E(-98,-46,10,8,'#222')+eye(-32,-72,7)+P('M-20 20Q-80 0 -96 -10','none','#e4ded2',28))
def ph2():
    k=lambda x,h_,c:G(x,150,.36,NECK(2,66,50,56)+P('M-44 104Q-110 114 -120 196L-130 300H130L120 196Q110 114 48 104Q0 138 -44 104Z',c)+P('M-130 290Q-150 360 -40 350H60Q160 350 130 290Z','#5f7fa8')+h_)
    return R_(0,0,300,300,grad('#cfe4d8','#e8f0dc'))+''.join(E(a,40,60,40,'#8fb58a') for a in(20,110,200,290))+R_(50,20,12,120,'#6f7a5a')+R_(226,10,14,130,'#6f7a5a')+R_(0,190,300,110,grad('#9ccb5c','#6fa83c'))+k(44,boyH(1,MK),'#e8eef2')+k(116,wavH(1),'#9fbfe0')+k(188,bunH(1),'#d98a9a')+k(258,manH(1,hh('#e2a85c','#b87a34')),'#8fb8d8')
def ph3(): return R_(0,0,300,300,'#e9e2d4')+R_(20,14,260,110,'#4c6556','stroke="#b98a5a" stroke-width="7"')+half(238,110,.34,bunH(1),'#eef4f8',front=scarf)+G(236,206,.3,R_(-110,-80,220,160,'#8fd0ea','rx="6"')+''.join(E(a,b,26,26,c)+E(a,b,10,10,'#fff3a0') for a,b,c in((-50,-20,'#f0a020'),(30,-30,'#e8476a'),(-10,40,'#f2d24a'),(70,30,'#fff'))))+half(110,118,.5,boyH(1),'#eef4f8',front=scarf)+R_(0,262,300,40,'#7fb4d8')+G(112,226,.5,R_(-140,-80,280,150,'#fffdf6','stroke="#c9b49a" stroke-width="5"')+R_(-120,20,240,40,'#9ccb5c')+P('M-100 20V-30L-60 -64L-20 -30V20Z','#e8644a')+E(40,-10,18,18,'#f8d2b0')+P('M18 40L40 6L64 40Z','#4a90d0')+E(100,-50,18,18,'#f7c948')+P('M90 20V-10','none','#6b4022',9)+E(90,-14,20,20,'#59a84a'))+E(42,226,13,12,'#fad2b8')+E(182,226,13,12,'#fad2b8')
def ph4():
    o=P('M-50 118L-60 300H64L54 118Q0 150 -50 118Z','#7f2433')+scarf
    k=lambda x,y,h_:half(x,y,.4,h_+E(4,56,13,15,'#8c2f2a'),'#f4f4f6',front=o)
    return R_(0,0,300,300,grad('#a8323c','#7c1f2a'))+k(60,60,bunH(0))+k(150,50,boyH(0))+k(244,62,wavH(0))+k(104,150,bobH(0).replace('#927758','#4a464c').replace('#64492f','#1d1b1f'))+k(200,146,boyH(0))
def corgi():
    o=grad('#e8a860','#c98238')
    return R_(0,0,400,300,'#fbf7ee')+E(210,266,170,14,'#e6dccb')+''.join(P(f'M{a} 200V262H{a-22}','none',c,22) for a,c in((130,'#fff'),(168,'#efe6da'),(296,'#efe6da'),(330,'#fff')))+P('M346 160Q376 150 372 176Q364 190 340 184Z','#fff')+P('M100 150Q120 120 180 124H310Q360 130 354 190Q350 220 300 220H140Q92 214 100 150Z',o)+P('M96 140Q90 210 130 226Q168 224 160 150Z','#fff')+P('M60 70L48 12L92 48ZM114 46L150 6L146 72Z',o)+P('M64 58L58 28L82 48ZM124 48L142 22L140 62Z','#f3c9b8')+E(100,92,54,48,o)+P('M100 50Q88 90 60 104Q70 138 100 140Q134 138 138 108Q112 92 100 50Z','#fff')+eye(80,88,8)+eye(122,88,8)+E(96,108,11,8,'#222')+P('M80 120Q97 136 116 120','none','#5a3a26',4)+P('M90 126Q97 146 106 126Z','#e8788a')
# ---- 单词用的画
def wface(): return bg('#fdf0c8','#fdf8e6')+G(520,250,1.9,NECK(2,66,50,56)+P('M-44 104Q-120 114 -134 200H134Q120 114 48 104Q0 138 -44 104Z','#5aa7c8')+boyH())
def body(): return bg('#e8f3ee','#fdf8e6')+E(520,526,120,14,'#cfe0cc')+fig(520,150,.72,boyH(),'#4aa3c8','#5d6a8a','M-100 160L-160 110L-170 20','M104 160L160 220L220 230',('M-40 330V500','M44 330V500',[(-34,520),(54,520)]),1,'','#e8604a')
def hearts(): return bg('#fdeef2','#fff8f4')+''.join(heart(150+i%7*124,130+i//7*110+(i%2)*18,.62+(i%3)*.12) for i in range(28))
def talk(): return bg('#e4f1f8','#f8f6ea')+half(300,330,1,boyH(),grad('#8fc47a','#6fa85c'))+half(740,330,1,bunH(),grad('#f2a8b8','#e0859a'),-1)+P('M150 40H440Q470 40 470 70V130Q470 160 440 160H360L330 200L326 160H150Q120 160 120 130V70Q120 40 150 40Z','#fff','#3a3a40',5)+P('M600 40H890Q920 40 920 70V130Q920 160 890 160H714L700 200L672 160H600Q570 160 570 130V70Q570 40 600 40Z','#fff','#3a3a40',5)+''.join(E(a,100,14,14,'#8d98a4') for a in(235,295,355,685,745,805))
def orr(): return f'<svg x="0" y="60" width="440" height="440" viewBox="40 0 340 300">{A_.sing()}</svg>'+f'<svg x="600" y="60" width="440" height="440" viewBox="240 110 560 440">{A_.kids()}</svg>'+T(484,300,'or',0,56,1,'#7440c4')
def mumc(): return bg('#fdf1e6','#fffaf2')+mumpic(512,290,2.7)
def much(): return bg('#eaf5fa','#fdf8e6')+R_(0,470,1040,90,'#e2bf92')+P('M400 110L430 490H610L640 110Z','#f4fbfe','#7f98a8',8)+P('M408 170L432 484H608L632 170Q520 190 408 170Z',grad('#a9dcf5','#6fb8e0'))+E(520,170,112,18,'#cdeefb')+P('M446 210L460 420','none','#fff',12,'opacity=".7"')
SC.clear(); SC.update(mumc=mumc,b1=b1,b2=b2,b3=b3,gifts=gifts,surv=surv,l1=l1,l2=l2,l3=l3,l4=l4,wface=wface,body=body,hearts=hearts,talk=talk,orr=orr,much=much,ph1=ph1,ph2=ph2,ph3=ph3,ph4=ph4,corgi=corgi,choir=A_.sing,kids=A_.kids,ic0=ic0,ic1=ic1,ic2=ic2,ic3=ic3)
SIZE={**{k:(300,300) for k in('ph1','ph2','ph3','ph4')},**{k:(400,300) for k in('corgi','choir')},**{f'ic{i}':(160,120) for i in range(4)}}
if __name__=='__main__':
    sys.path.insert(0,'/Users/yulan/协作/三下预习/施工方案/检查工具'); import base; from chrome import Page
    h='';W_=lambda k:SIZE.get(k,(1040,560))
    for k in SC:
        w,hh_=W_(k); H_=270 if w>900 else 230; h+=f'<div style="display:inline-block;margin:3px;border:1px solid #ccc">'+base.page(SC[k](),f'0 0 {w} {hh_}',f' height="{H_}" width="{H_*w/hh_:.0f}"',0)+'</div>'
    S='/private/tmp/claude-501/s/795398056732/scratchpad/kb2.html'; open(S,'w').write('<meta charset=utf-8><body style="margin:0">'+h); p=Page('file://'+S,1560,1950); p.shot(S[:-4]+'jpg',84); print(p.err); p.close()
