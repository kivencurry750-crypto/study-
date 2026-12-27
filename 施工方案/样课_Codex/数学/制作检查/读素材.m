#import <AVFoundation/AVFoundation.h>
#import <PDFKit/PDFKit.h>
int main(int argc,char**argv){ @autoreleasepool{
 for(int i=1;i<argc;i++){@autoreleasepool{
 NSURL *url=[NSURL fileURLWithPath:@(argv[i])];
 if([url.pathExtension isEqual:@"pdf"]){
 PDFDocument *doc=[[PDFDocument alloc]initWithURL:url];
 for(int j=8;j<21;j++){PDFPage *p=[doc pageAtIndex:j];
 NSString *s=p.string;
 printf("%d %.120s\n",j,s.UTF8String);
 if(j>11 && j<19){
 NSImage *im=[p thumbnailOfSize:NSMakeSize(680,910) forBox:kPDFDisplayBoxCropBox];
 [[[NSBitmapImageRep imageRepWithData:im.TIFFRepresentation] representationUsingType:NSBitmapImageFileTypeJPEG properties:@{}] writeToFile:[NSString stringWithFormat:@"课本%d.jpg",j] atomically:NO];
 }} continue;}
 NSError *err=nil;
 AVAudioFile *f=[[AVAudioFile alloc]initForReading:url error:&err];
 if(!f){NSLog(@"%@",err);return 1;}
 AVAudioPCMBuffer *buf=[[AVAudioPCMBuffer alloc]initWithPCMFormat:f.processingFormat frameCapacity:f.length+4096];
 if(![f readIntoBuffer:buf error:&err]){NSLog(@"%@",err);return 2;}
 unsigned n=buf.frameLength,rate=f.processingFormat.sampleRate;
 fwrite(&rate,4,1,stdout);fwrite(&n,4,1,stdout);fwrite(buf.floatChannelData[0],4,n,stdout);
 }}
}return 0;}
