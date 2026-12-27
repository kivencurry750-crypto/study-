import AppKit
// tr page x y w h out mode K dark sigma  : mode=color|mono ; 输出单位=课本坐标
let a=CommandLine.arguments
let pg=a[1];let rx=Double(a[2])!,ry=Double(a[3])!,rw=Double(a[4])!,rh=Double(a[5])!;let out=a[6],mode=a[7];let K=Int(a[8])!;let dark=Float(a[9])!;let sg=Float(a[10])!
let S=6.0;let W=Int(rw*S),H=Int(rh*S)
let img=NSImage(contentsOfFile:"P\(pg).png")!.cgImage(forProposedRect:nil,context:nil,hints:nil)!
let crop=img.cropping(to:CGRect(x:(rx*2.4).rounded(),y:(ry*2.4).rounded(),width:(rw*2.4).rounded(),height:(rh*2.4).rounded()))!
var px=[UInt8](repeating:255,count:W*H*4)
let c=CGContext(data:&px,width:W,height:H,bitsPerComponent:8,bytesPerRow:W*4,space:CGColorSpace(name:CGColorSpace.sRGB)!,bitmapInfo:CGImageAlphaInfo.premultipliedLast.rawValue)!
c.interpolationQuality = .high;c.draw(crop,in:CGRect(x:0,y:0,width:W,height:H))
typealias F=[Float]
var ch=[F](repeating:F(repeating:0,count:W*H),count:3)
for i in 0..<W*H{for k in 0..<3{ch[k][i]=Float(px[i*4+k])}}
func blur(_ s:F,_ sig:Float)->F{ if sig<=0{return s};let r=Int(ceil(sig*2.6));var g=(0...2*r).map{exp(-Float(($0-r)*($0-r))/(2*sig*sig))};let t=g.reduce(0,+);g=g.map{$0/t}
 var m=F(repeating:0,count:W*H),o=m
 s.withUnsafeBufferPointer{s in m.withUnsafeMutableBufferPointer{m in for y in 0..<H{for x in 0..<W{var v:Float=0;for k in 0...2*r{v+=g[k]*s[y*W+min(W-1,max(0,x+k-r))]};m[y*W+x]=v}}}}
 m.withUnsafeBufferPointer{m in o.withUnsafeMutableBufferPointer{o in for y in 0..<H{for x in 0..<W{var v:Float=0;for k in 0...2*r{v+=g[k]*m[min(H-1,max(0,y+k-r))*W+x]};o[y*W+x]=v}}}}
 return o}
// 等值线 -> 平滑路径
func trace(_ f:F,_ lv:Float,_ minA:Double,_ eps:Double)->String{
 // 外面补一圈低值
 let w=W+2,h=H+2;var g=F(repeating:lv-1e3,count:w*h);for y in 0..<H{for x in 0..<W{g[(y+1)*w+x+1]=f[y*W+x]}}
 func mn(_ v:Float)->Float{v<lv-500 ? lv-abs(1):v}
 var next=[Int:[(Int)]]();var pt=[Int:(Double,Double)]()
 func ev(_ x:Int,_ y:Int,_ hz:Bool)->Int{let id=(y*w+x)*2+(hz ? 0:1);if pt[id]==nil{let p=g[y*w+x],q=hz ? g[y*w+x+1]:g[(y+1)*w+x];var t=Double((lv-p)/(q-p));if p < lv-500||q < lv-500{t = p < lv-500 ? 0.99:0.01};pt[id]=hz ? (Double(x)+t-1,Double(y)-1):(Double(x)-1,Double(y)+t-1)};return id}
 for y in 0..<h-1{for x in 0..<w-1{let A=g[y*w+x]>lv,B=g[y*w+x+1]>lv,C=g[(y+1)*w+x+1]>lv,D=g[(y+1)*w+x]>lv
  let n=(A ? 8:0)|(B ? 4:0)|(C ? 2:0)|(D ? 1:0);if n==0||n==15{continue}
  let T={ev(x,y,true)},R={ev(x+1,y,false)},Bt={ev(x,y+1,true)},L={ev(x,y,false)}
  func s(_ a:Int,_ b:Int){next[a,default:[]].append(b)}
  switch n{case 1:s(Bt(),L());case 2:s(R(),Bt());case 3:s(R(),L());case 4:s(T(),R());case 5:s(T(),L());s(Bt(),R());case 6:s(T(),Bt());case 7:s(T(),L());case 8:s(L(),T());case 9:s(Bt(),T());case 10:s(L(),Bt());s(R(),T());case 11:s(R(),T());case 12:s(L(),R());case 13:s(Bt(),R());case 14:s(L(),Bt());default:break}}}
 var d="";let ks=next.keys.sorted()
 for k0 in ks{while let l=next[k0],!l.isEmpty{var loop=[(Double,Double)]();var k=k0
   while let l=next[k],!l.isEmpty{loop.append(pt[k]!);next[k]!.removeFirst();k=l[0];if k==k0{break}}
   if loop.count<6{continue};var A=0.0;for i in 0..<loop.count{let p=loop[i],q=loop[(i+1)%loop.count];A+=p.0*q.1-q.0*p.1};if abs(A)/2<minA*S*S{continue}
   d+=smooth(loop,eps*S)}}
 return d}
func dp(_ p:[(Double,Double)],_ e:Double)->[Int]{var keep=[Bool](repeating:false,count:p.count);keep[0]=true;keep[p.count-1]=true;var st=[(0,p.count-1)]
 while let (i,j)=st.popLast(){if j<=i+1{continue};let (ax,ay)=p[i],(bx,by)=p[j];let L=hypot(bx-ax,by-ay);var m=0.0,mi=i;for k in i+1..<j{let q=p[k];let v=L<1e-9 ? hypot(q.0-ax,q.1-ay):abs((bx-ax)*(ay-q.1)-(ax-q.0)*(by-ay))/L;if v>m{m=v;mi=k}};if m>e{keep[mi]=true;st.append((i,mi));st.append((mi,j))}};return keep.indices.filter{keep[$0]}}
func N(_ v:Double,_ o:Double)->String{let s=String(format:"%.1f",v/S+o);return s.hasSuffix(".0") ? String(s.dropLast(2)):s}
func smooth(_ l:[(Double,Double)],_ e:Double)->String{
 // 从最远点对切开
 var far=0,m=0.0;for i in l.indices{let v=hypot(l[i].0-l[0].0,l[i].1-l[0].1);if v>m{m=v;far=i}}
 let a=Array(l[0...far]),b=Array(l[far...])+[l[0]];let p=dp(a,e).map{a[$0]}+dp(b,e).dropFirst().dropLast().map{b[$0]};let n=p.count;if n<3{return ""}
 func corner(_ i:Int)->Bool{let p0=p[(i+n-1)%n],p1=p[i],p2=p[(i+1)%n];let ux=p1.0-p0.0,uy=p1.1-p0.1,vx=p2.0-p1.0,vy=p2.1-p1.1;let c=(ux*vx+uy*vy)/max(1e-9,hypot(ux,uy)*hypot(vx,vy));return c<0.55}
 func tan(_ i:Int)->(Double,Double){let p0=p[(i+n-1)%n],p2=p[(i+1)%n];let t=hypot(p2.0-p0.0,p2.1-p0.1);return t<1e-9 ? (0,0):((p2.0-p0.0)/t,(p2.1-p0.1)/t)}
 var d="M\(N(p[0].0,rx)) \(N(p[0].1,ry))"
 for i in 0..<n{let q=p[i],r=p[(i+1)%n],L=hypot(r.0-q.0,r.1-q.1)/3;let c1=corner(i),c2=corner((i+1)%n);if c1&&c2{d+="L\(N(r.0,rx)) \(N(r.1,ry))";continue}
  let t1=tan(i),t2=tan((i+1)%n);let x1=c1 ? q:(q.0+t1.0*L,q.1+t1.1*L),x2=c2 ? r:(r.0-t2.0*L,r.1-t2.1*L)
  d+="C\(N(x1.0,rx)) \(N(x1.1,ry)) \(N(x2.0,rx)) \(N(x2.1,ry)) \(N(r.0,rx)) \(N(r.1,ry))"}
 return d+"Z"}

if mode=="auto"{ // K补缝 dark sigma eps dg 线色 最小面积 白也填(0/1) 圆"cx,cy,r"|- 墙"x1,y1,x2,y2;.."|-
 var lum=F(repeating:0,count:W*H);for i in 0..<W*H{lum[i]=0.3*ch[0][i]+0.59*ch[1][i]+0.11*ch[2][i]}
 let eps=Double(a[11])!,dg=Float(a[12])!,lc=a[13],mA=Double(a[14])!,wh=a[15]=="1"
 let lb=blur(lum,sg);var f=lb.map{dark-$0};if dg>0{let bg=blur(lum.map{max($0,dark)},9);for i in 0..<W*H{f[i]=max(f[i],bg[i]-lb[i]-dg)}}
 var inC=[Bool](repeating:true,count:W*H);let cir=a[16] != "-";if cir{let c=a[16].split(separator:",").map{Double($0)!};for y in 0..<H{for x in 0..<W{let X=Double(x)/S+rx-c[0],Y=Double(y)/S+ry-c[1];if X*X+Y*Y>c[2]*c[2]{inC[y*W+x]=false;f[y*W+x] = -50}}}}
 func dil(_ m:[Bool],_ n:Int)->[Bool]{var m=m;for t in 0..<n{let o=m;for y in 1..<H-1{for x in 1..<W-1 where !o[y*W+x]{let i=y*W+x;if o[i-1]||o[i+1]||o[i-W]||o[i+W]||(t%2==1&&(o[i-W-1]||o[i-W+1]||o[i+W-1]||o[i+W+1])){m[i]=true}}}};return m}
 var bar=f.map{$0>0}
 if a[17] != "-"{for s in a[17].split(separator:";"){let q=s.split(separator:",").map{Double($0)!};let n=Int(hypot(q[2]-q[0],q[3]-q[1])*S)+1;for t in 0...n{let u=Double(t)/Double(n);let X=Int((q[0]+(q[2]-q[0])*u-rx)*S),Y=Int((q[1]+(q[3]-q[1])*u-ry)*S);for (dx,dy) in [(0,0),(1,0),(0,1),(1,1)]{if X+dx>=0&&Y+dy>=0&&X+dx<W&&Y+dy<H{bar[(Y+dy)*W+X+dx]=true}}}}}
 bar=dil(bar,K);for i in 0..<W*H where !inC[i]{bar[i]=true}
 var lab=[Int32](repeating:-1,count:W*H);var regs=[(Int,[Int])]()
 for i0 in 0..<W*H where !bar[i0]&&lab[i0]<0{var st=[i0];lab[i0]=1;var px=[Int]();var edge=false;while let i=st.popLast(){px.append(i);let x=i%W,y=i/W;if x==0||y==0||x==W-1||y==H-1{edge=true};for (dx,dy) in [(1,0),(-1,0),(0,1),(0,-1)]{let X=x+dx,Y=y+dy;if X<0||Y<0||X>=W||Y>=H{continue};let j=Y*W+X;if !bar[j]&&lab[j]<0{lab[j]=1;st.append(j)}}};if edge&&(!cir){continue};if Double(px.count)<mA*S*S{continue};regs.append((px.count,px))}
 regs.sort{$0.0>$1.0};var o=""
 for (n,p) in regs{var c=[Int]();for k in 0..<3{var h=[Int](repeating:0,count:256);for i in p{h[min(255,Int(ch[k][i]))]+=1};var t=0,v=0;while t<n/2{t+=h[v];v+=1};c.append(min(255,v))}
  if c.min()!>238 && !wh{continue}
  var m=[Bool](repeating:false,count:W*H);for i in p{m[i]=true};m=dil(m,K+5);for i in 0..<W*H where !inC[i]{m[i]=false};let t=blur(m.map{$0 ? 1:0},2);let h=String(format:"#%02x%02x%02x",c[0],c[1],c[2]);o+="<path fill=\"\(h)\" fill-rule=\"evenodd\" d=\"\(trace(t,0.5,0.2,eps*1.5))\"/>"}
 o+="<!--L--><path fill=\"\(lc)\" fill-rule=\"evenodd\" d=\"\(trace(f,0,0.3,eps))\"/>"
 try! o.write(toFile:"t/\(out).svgf",atomically:true,encoding:.utf8);print(out,o.count,regs.count);exit(0)}
if mode=="bucket"{ // K=补缝半径(像素) dark sigma eps dg lc seeds:x,y,颜色;...
 var lum=F(repeating:0,count:W*H);for i in 0..<W*H{lum[i]=0.3*ch[0][i]+0.59*ch[1][i]+0.11*ch[2][i]}
 let eps=Double(a[11])!,dg=Float(a[12])!,lc=a[13],seeds=a.count>14 ? a[14]:""
 let lb=blur(lum,sg);var f=lb.map{dark-$0};if dg>0{let bg=blur(lum.map{max($0,dark)},9);for i in 0..<W*H{f[i]=max(f[i],bg[i]-lb[i]-dg)}}
 func dil(_ m:[Bool],_ n:Int)->[Bool]{var m=m;for t in 0..<n{let o=m;for y in 0..<H{for x in 0..<W where o[y*W+x]{for (dx,dy) in (t%2==0 ? [(1,0),(-1,0),(0,1),(0,-1)]:[(1,0),(-1,0),(0,1),(0,-1),(1,1),(-1,1),(1,-1),(-1,-1)]){let X=x+dx,Y=y+dy;if X>=0&&Y>=0&&X<W&&Y<H{m[Y*W+X]=true}}}}};return m}
 var o="";var bar=dil(f.map{$0>0},K)
 for s in seeds.split(separator:";"){let q=s.split(separator:",");let sx=Int((Double(q[0])!-rx)*S),sy=Int((Double(q[1])!-ry)*S);let i0=sy*W+sx;if sx<0||sy<0||sx>=W||sy>=H{print("OUT",s);continue};if bar[i0]{print("线上",out,s);continue}
  var m=[Bool](repeating:false,count:W*H);var st=[i0];m[i0]=true;var n=0
  while let i=st.popLast(){n+=1;let x=i%W,y=i/W;for (dx,dy) in [(1,0),(-1,0),(0,1),(0,-1)]{let X=x+dx,Y=y+dy;if X<0||Y<0||X>=W||Y>=H{continue};let j=Y*W+X;if !m[j] && !bar[j]{m[j]=true;st.append(j)}}}
  if n>W*H/2{print("漏",out,s,n)}
  let g=dil(m,K+(q.count>3 ? Int(q[3])!:4));let t=blur(g.map{$0 ? 1:0},2.5);o+="<path fill=\"#\(q[2])\" fill-rule=\"evenodd\" d=\"\(trace(t,0.5,0.2,eps*1.5))\"/>"}
 bar=[]
 if lc != "none"{o+="<path fill=\"\(lc)\" fill-rule=\"evenodd\" d=\"\(trace(f,0,0.3,eps))\"/>"}
 try! o.write(toFile:"t/\(out).svgf",atomically:true,encoding:.utf8);print(out,o.count);exit(0)}
var o=""
var lum=F(repeating:0,count:W*H);for i in 0..<W*H{lum[i]=0.3*ch[0][i]+0.59*ch[1][i]+0.11*ch[2][i]}
let eps=Double(a.count>11 ? a[11]:"0.12")!
if mode=="mono"{ // 单色（红剪纸）：离白色多远。dark=阈值(0..1)
 var f=F(repeating:0,count:W*H);for i in 0..<W*H{f[i]=255-min(ch[1][i],ch[2][i])};f=blur(f,sg);let mx=f.sorted()[Int(Double(f.count)*0.97)]
 o="<path fill=\"\(a[12])\" fill-rule=\"evenodd\" d=\"\(trace(f,mx*dark,1.0,eps))\"/>"
}else{
 let lb=blur(lum,sg*0.6)
 // 去掉深色线：用周围最亮附近的颜色填
 var col=ch
 let pal=a.count>12 ? a[12]:""  // 源色>成色,…  或 auto
 if dark>0{ let gap=Float(a.count>13 ? a[13]:"70")!;let ld=blur(lum,sg);var known=ld.map{$0>=dark+gap}
  // 线旁边的过渡色也不要：往外多扩 2 像素
  for _ in 0..<Int(a.count>14 ? a[14]:"1")!{let o=known;for y in 1..<H-1{for x in 1..<W-1 where !o[y*W+x]{for q in [y*W+x-1,y*W+x+1,(y-1)*W+x,(y+1)*W+x]{known[q]=false}}}}
  let orig=known
  // 大块深色（头发、裤子）保留原色由线层盖住；线的地方用最近的颜色一圈圈补
  var front=[Int]();for y in 1..<H-1{for x in 1..<W-1 where known[y*W+x]{for q in [y*W+x-1,y*W+x+1,(y-1)*W+x,(y+1)*W+x] where !known[q]{front.append(y*W+x);break}}}
  while !front.isEmpty{var nx=[Int]();for p in front{let x=p%W,y=p/W;for (dx,dy) in [(1,0),(-1,0),(0,1),(0,-1)]{let X=x+dx,Y=y+dy;if X<0||Y<0||X>=W||Y>=H{continue};let q=Y*W+X;if !known[q]{known[q]=true;for k in 0..<3{col[k][q]=col[k][p]};nx.append(q)}}};front=nx}
  _=orig }
 for k in 0..<3{col[k]=blur(col[k],sg*1.6)}
 // kmeans
 var cen=[[Float]]();var smp=[Int]();var sd:UInt64=7;func rnd()->Int{sd=sd &* 6364136223846793005 &+ 1442695040888963407;return Int(sd>>33)}
 for _ in 0..<9000{smp.append(rnd()%(W*H))}
 func ds(_ i:Int,_ c:[Float])->Float{let r=col[0][i]-c[0],g=col[1][i]-c[1],b=col[2][i]-c[2];return r*r*0.8+g*g*1.4+b*b*0.8}
 cen=[[255,255,255]];var dst=[String]();if pal != "" && pal != "auto"{func hx(_ q:Substring)->[Float]{let v=Int(q,radix:16)!;return [Float(v>>16),Float((v>>8)&255),Float(v&255)]};dst=["none"];for e in pal.split(separator:","){let p=e.split(separator:">");cen.append(hx(p[0]));dst.append(p.count>1 ? (p[1]=="none" ? "none":"#"+p[1]):"#"+p[0])}};let K=dst.isEmpty ? K:cen.count;while cen.count<K{var b:Float = -1,bi=0;for i in smp{let v=cen.map{ds(i,$0)}.min()!*Float(50+rnd()%50);if v>b{b=v;bi=i}};cen.append([col[0][bi],col[1][bi],col[2][bi]])}
 if dst.isEmpty{for _ in 0..<14{var s=[[Float]](repeating:[0,0,0,0],count:K);for i in smp{var b=Float.infinity,j=0;for k in 0..<K{let v=ds(i,cen[k]);if v<b{b=v;j=k}};for q in 0..<3{s[j][q]+=col[q][i]};s[j][3]+=1};for k in 1..<K where s[k][3]>0{cen[k]=[s[k][0]/s[k][3],s[k][1]/s[k][3],s[k][2]/s[k][3]]}}}
 var lab=[Int](repeating:0,count:W*H),cnt=[Int](repeating:0,count:K);for i in 0..<W*H{var b=Float.infinity,j=0;for k in 0..<K{let v=ds(i,cen[k]);if v<b{b=v;j=k}};lab[i]=j;cnt[j]+=1}
 for k in (1..<K).sorted(by:{cnt[$0]>cnt[$1]}){if dst.isEmpty ? (cen[k].min()!>205 && cen[k].max()!-cen[k].min()! < 16) : dst[k]=="none"{continue};var f=F(repeating:0,count:W*H);for i in 0..<W*H where lab[i]==k{f[i]=1};f=blur(f,sg*1.3);let d=trace(f,0.42,2.5,eps*1.6);if d.isEmpty{continue}
  let h=dst.isEmpty ? String(format:"#%02x%02x%02x",Int(cen[k][0]),Int(cen[k][1]),Int(cen[k][2])):dst[k];print(h,cnt[k],terminator:" ");o+="<path fill=\"\(h)\" stroke=\"\(h)\" stroke-width=\".5\" fill-rule=\"evenodd\" d=\"\(d)\"/>"}
 if dark>0{let dg=Float(a.count>15 ? a[15]:"0")!;let lc=a.count>16 ? a[16]:"#26262a";var f=lb.map{dark-$0};if dg>0{let bg=blur(lum.map{max($0,dark)},9);for i in 0..<W*H{f[i]=max(f[i],bg[i]-lb[i]-dg)}}
  o+="<path fill=\"\(lc)\" fill-rule=\"evenodd\" d=\"\(trace(f,0,0.35,eps))\"/>"}
}
try! o.write(toFile:"t/\(out).svgf",atomically:true,encoding:.utf8);print(out,o.count)
