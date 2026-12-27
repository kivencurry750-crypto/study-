import AVFoundation
// 答对、答错两段短音乐：马林巴、拨弦、铝片琴同一套乐器
struct N{let p:UInt8,n:UInt8,v:UInt8,t:Double,d:Double}
func render(_ ns:[N],_ len:Double,_ out:String) throws{
 let e=AVAudioEngine(); let f=AVAudioFormat(standardFormatWithSampleRate:44100,channels:2)!
 try e.enableManualRenderingMode(.offline,format:f,maximumFrameCount:64)
 let rv=AVAudioUnitReverb(); rv.loadFactoryPreset(.smallRoom); rv.wetDryMix=16; e.attach(rv)
 let mx=AVAudioMixerNode(); e.attach(mx); e.connect(mx,to:rv,format:f); e.connect(rv,to:e.mainMixerNode,format:f)
 var s:[UInt8:AVAudioUnitSampler]=[:]
 let bank=URL(fileURLWithPath:"/System/Library/Components/CoreAudio.component/Contents/Resources/gs_instruments.dls")
 for p in Set(ns.map{$0.p}){ let u=AVAudioUnitSampler(); e.attach(u); e.connect(u,to:mx,format:f); s[p]=u}
 try e.start()
 for (p,u) in s{ try u.loadSoundBankInstrument(at:bank,program:p,bankMSB:0x79,bankLSB:0)}
 var ev:[(Double,Bool,N)]=[]; for n in ns{ev.append((n.t,true,n));ev.append((n.t+n.d,false,n))}; ev.sort{$0.0<$1.0}
 try? FileManager.default.removeItem(atPath:out)
 let file=try AVAudioFile(forWriting:URL(fileURLWithPath:out),settings:[AVFormatIDKey:kAudioFormatLinearPCM,AVSampleRateKey:44100,AVNumberOfChannelsKey:2,AVLinearPCMBitDepthKey:16])
 let b=AVAudioPCMBuffer(pcmFormat:e.manualRenderingFormat,frameCapacity:64)!; var t=0.0; var i=0
 while t<len{ while i<ev.count && ev[i].0<=t{ let (_,on,n)=ev[i]; if on{s[n.p]!.startNote(n.n,withVelocity:n.v,onChannel:0)}else{s[n.p]!.stopNote(n.n,onChannel:0)}; i+=1}
  _=try e.renderOffline(64,to:b); try file.write(from:b); t+=64/44100.0 }
}
@main struct A{static func main() throws{
 var r:[N]=[]; for (i,n) in [67,72,76].enumerated(){ let t=Double(i)*0.1; r+=[N(p:12,n:UInt8(n),v:105,t:t,d:0.3),N(p:45,n:UInt8(n-12),v:90,t:t,d:0.2),N(p:9,n:UInt8(n+12),v:55,t:t,d:0.3)] }
 for n in [48,60,64,67]{ r.append(N(p:45,n:UInt8(n),v:95,t:0.32,d:0.5)) }; for n in [72,79]{ r.append(N(p:12,n:UInt8(n),v:112,t:0.32,d:0.6)) }; r.append(N(p:9,n:91,v:75,t:0.32,d:0.7)); for n in [60,64,67,72]{ r.append(N(p:48,n:UInt8(n),v:62,t:0.30,d:0.42)) }
 try render(r,1.35,"right.wav")
 var w:[N]=[]; for (n,t,d) in [(67,0.0,0.2),(66,0.22,0.2),(65,0.44,0.5)]{ w+=[N(p:12,n:UInt8(n),v:95,t:t,d:0.3),N(p:45,n:UInt8(n-12),v:92,t:t,d:0.25),N(p:71,n:UInt8(n-12),v:78,t:t,d:d)] }
 for n in [41,56,60]{ w.append(N(p:45,n:UInt8(n),v:85,t:0.44,d:0.4)) }
 try render(w,1.3,"wrong.wav")
}}
