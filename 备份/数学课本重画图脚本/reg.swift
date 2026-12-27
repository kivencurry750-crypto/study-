import AppKit
// 每张旧图 与 PDF页 的对应：旧坐标 = s*页坐标 + (tx,ty)
let J=try! JSONSerialization.jsonObject(with:Data(contentsOf:URL(fileURLWithPath:"tb.json"))) as! [String:[Any]]
func gray(_ f:String,_ W:Int,_ H:Int)->[Float]{let i=NSImage(contentsOfFile:f)!.cgImage(forProposedRect:nil,context:nil,hints:nil)!;var p=[UInt8](repeating:255,count:W*H);let c=CGContext(data:&p,width:W,height:H,bitsPerComponent:8,bytesPerRow:W,space:CGColorSpaceCreateDeviceGray(),bitmapInfo:0)!;c.interpolationQuality = .high;c.draw(i,in:CGRect(x:0,y:0,width:W,height:H));return p.map{255-Float($0)}}
func pgOf(_ k:String,_ v:[Any])->Int{if let n=Int(String(k.first!)){return n};return (v[0] as! NSNumber).intValue>=990 ? 3:2}
let keys=CommandLine.arguments.dropFirst()
var cache=[Int:[Float]]()
let PW=2000,PH=2827
var res=[String:[Double]]();let q=DispatchQueue(label:"r")
for k in keys{let v=J[k]!;let pg=pgOf(k,v);if cache[pg]==nil{cache[pg]=gray("P\(pg).png",PW,PH)}}
let cc=cache
DispatchQueue.concurrentPerform(iterations:keys.count){ki in let k=Array(keys)[ki];let v=J[k]!;let x=(v[0] as! NSNumber).doubleValue,y=(v[1] as! NSNumber).doubleValue,w=(v[2] as! NSNumber).intValue,h=(v[3] as! NSNumber).intValue,pg=pgOf(k,v)
 let g=gray("\(k).jpg",w,h),P=cc[pg]!
 var idx=[(Double,Double,Float)]();for j in stride(from:1,to:h-1,by:1){for i in stride(from:1,to:w-1,by:1){let q=g[j*w+i];if q>60||((i*7+j*13)%23==0){idx.append((Double(i),Double(j),q))}}}
 func smp(_ a:Double,_ b:Double)->Float{let X=a*2,Y=b*2;let i=Int(X),j=Int(Y);if i<0||j<0||i>=PW-1||j>=PH-1{return 0};let fx=Float(X-Double(i)),fy=Float(Y-Double(j));let r=j*PW+i;return (P[r]*(1-fx)+P[r+1]*fx)*(1-fy)+(P[r+PW]*(1-fx)+P[r+PW+1]*fx)*fy}
 // s: 页单位/旧单位 ; 页 = ox + i*s
 func sc(_ ox:Double,_ oy:Double,_ s:Double,_ st:Int)->Double{var a=0.0,b=0.0,c=0.0,ma=0.0,mb=0.0,n=0.0;var t=0;while t<idx.count{let p=idx[t];let u=Double(smp(ox+p.0*s,oy+p.1*s)),v=Double(p.2);a+=u*v;b+=u*u;c+=v*v;ma+=u;mb+=v;n+=1;t+=st};return (a-ma*mb/n)/max(1e-6,((b-ma*ma/n)*(c-mb*mb/n)).squareRoot())}
 var best=(-1.0,0.0,0.0,1.0);let x0=x>=990 ? x-1000:x
 let st=max(1,idx.count/700)
 for s in stride(from:0.90,through:1.02,by:0.01){for dy in stride(from:-60.0,through:60,by:2){for dx in stride(from:-60.0,through:60,by:2){let v=sc(x0+dx,y+dy,s,st);if v>best.0{best=(v,x0+dx,y+dy,s)}}}}
 best.0=sc(best.1,best.2,best.3,2);var d=1.0,e=0.004
 while d>0.03{var imp=false;for (a,b,c) in [(d,0,0),(-d,0,0),(0,d,0),(0,-d,0),(0,0,e),(0,0,-e),(-e*Double(w)/2,-e*Double(h)/2,e),(e*Double(w)/2,e*Double(h)/2,-e)] as [(Double,Double,Double)]{let v=sc(best.1+a,best.2+b,best.3+c,2);if v>best.0{best=(v,best.1+a,best.2+b,best.3+c);imp=true}};if !imp{d/=2;e/=2}}
 q.sync{let s=1/best.3;res[k]=[s,x-best.1*s,y-best.2*s,best.0];print(k,res[k]!.map{String(format:"%.4f",$0)})}}
try! JSONSerialization.data(withJSONObject:res).write(to:URL(fileURLWithPath:"reg.json"))
