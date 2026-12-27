import AppKit
// stdin: [[页,x0,y0,x1,y1],...] -> 深色像素外框
let q=try! JSONSerialization.jsonObject(with:FileHandle.standardInput.readDataToEndOfFile()) as! [[Double]]
var C=[Int:([UInt8],Int,Int)]()
var r=[[Double]]()
for b in q{let p=Int(b[0]);if C[p]==nil{let i=NSImage(contentsOfFile:"P\(p).png")!.cgImage(forProposedRect:nil,context:nil,hints:nil)!;let W=i.width,H=i.height;var d=[UInt8](repeating:255,count:W*H*4);let c=CGContext(data:&d,width:W,height:H,bitsPerComponent:8,bytesPerRow:W*4,space:CGColorSpace(name:CGColorSpace.sRGB)!,bitmapInfo:CGImageAlphaInfo.premultipliedLast.rawValue)!;c.draw(i,in:CGRect(x:0,y:0,width:W,height:H));C[p]=(d,W,H)}
 let (d,W,H)=C[p]!;let k=Double(W)/1000;var x0=1e9,y0=1e9,x1 = -1.0,y1 = -1.0;let th=b.count>5 ? Int(b[5]):140
 func dk(_ x:Int,_ y:Int)->Bool{if x<0||y<0||x>=W||y>=H{return false};let i=(y*W+x)*4;return min(Int(d[i]),Int(d[i+1]),Int(d[i+2]))<th}
 for y in Int(b[2]*k)...Int(b[4]*k){for x in Int(b[1]*k)...Int(b[3]*k) where dk(x,y)&&(dk(x+1,y)||dk(x-1,y))&&(dk(x,y+1)||dk(x,y-1)){x0=min(x0,Double(x));x1=max(x1,Double(x+1));y0=min(y0,Double(y));y1=max(y1,Double(y+1))}}
 r.append(x1<0 ? []:[x0/k,y0/k,x1/k,y1/k])}
FileHandle.standardOutput.write(try! JSONSerialization.data(withJSONObject:r))
