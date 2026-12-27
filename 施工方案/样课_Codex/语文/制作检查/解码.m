#import <AVFoundation/AVFoundation.h>
int main(int argc,char**argv){ @autoreleasepool{
 for(int i=1;i<argc;i++){@autoreleasepool{
 NSURL *url=[NSURL fileURLWithPath:@(argv[i])];
 NSError *err=nil;
 AVAudioFile *f=[[AVAudioFile alloc]initForReading:url error:&err];
 if(!f){NSLog(@"%@",err);return 1;}
 AVAudioPCMBuffer *buf=[[AVAudioPCMBuffer alloc]initWithPCMFormat:f.processingFormat frameCapacity:f.length+4096];
 if(![f readIntoBuffer:buf error:&err]){NSLog(@"%@",err);return 2;}
 unsigned n=buf.frameLength,rate=f.processingFormat.sampleRate;
 fwrite(&rate,4,1,stdout);fwrite(&n,4,1,stdout);fwrite(buf.floatChannelData[0],4,n,stdout);
 }}
}return 0;}
