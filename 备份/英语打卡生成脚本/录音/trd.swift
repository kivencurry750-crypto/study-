import Speech
import AVFoundation
@main struct A{static func main() async throws{
 for p in CommandLine.arguments.dropFirst(2){
  let t=DictationTranscriber(locale:Locale(identifier:CommandLine.arguments[1]),contentHints:[],transcriptionOptions:[],reportingOptions:[],attributeOptions:[.audioTimeRange])
  let an=SpeechAnalyzer(modules:[t]); let f=try AVAudioFile(forReading:URL(fileURLWithPath:p))
  let r=Task{ () -> (String,[String]) in var s="";var w:[String]=[]; for try await x in t.results{ s+=String(x.text.characters); for run in x.text.runs{ if let a=run.audioTimeRange{ w.append("\(String(x.text[run.range].characters))@\(String(format:"%.2f",a.start.seconds))") } } }; return (s,w)}
  if let e=try await an.analyzeSequence(from:f){ try await an.finalizeAndFinish(through:e)} else {await an.cancelAndFinishNow()}
  let (s,w)=try await r.value; print("## \(URL(fileURLWithPath:p).lastPathComponent)\n\(s)\n\(w.joined(separator:" "))")
 }
}}
