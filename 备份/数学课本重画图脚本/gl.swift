import AppKit
// stdin {"font":"chars"} -> {"font|c":[adv,x0,y0,x1,y1,d]} em=100
let q=try! JSONSerialization.jsonObject(with:FileHandle.standardInput.readDataToEndOfFile()) as! [String:String]
var r=[String:[Any]]();func n(_ v:CGFloat)->String{let s=String(format:"%.1f",v);return s.hasSuffix(".0") ? String(s.dropLast(2)):s}
for (fn,cs) in q{let f=NSFont(name:fn,size:100)! as CTFont;for c in cs{let u=Array(String(c).utf16);var g=[CGGlyph](repeating:0,count:u.count);if !CTFontGetGlyphsForCharacters(f,u,&g,u.count){fputs("无 \(fn) \(c)\n",stderr);continue};var ad=CGSize.zero;CTFontGetAdvancesForGlyphs(f,.horizontal,&g,&ad,1);guard let p=CTFontCreatePathForGlyph(f,g[0],nil) else{r[fn+"|"+String(c)]=[ad.width,0,0,0,0,""];continue};let b=p.boundingBoxOfPath;var d=""
 p.applyWithBlock{e in let t=e.pointee.points;switch e.pointee.type{case .moveToPoint:d+="M\(n(t[0].x)) \(n(-t[0].y))";case .addLineToPoint:d+="L\(n(t[0].x)) \(n(-t[0].y))";case .addQuadCurveToPoint:d+="Q\(n(t[0].x)) \(n(-t[0].y)) \(n(t[1].x)) \(n(-t[1].y))";case .addCurveToPoint:d+="C\(n(t[0].x)) \(n(-t[0].y)) \(n(t[1].x)) \(n(-t[1].y)) \(n(t[2].x)) \(n(-t[2].y))";case .closeSubpath:d+="Z";@unknown default:break}}
 r[fn+"|"+String(c)]=[ad.width,b.minX,-b.maxY,b.maxX,-b.minY,d]}}
FileHandle.standardOutput.write(try! JSONSerialization.data(withJSONObject:r))
