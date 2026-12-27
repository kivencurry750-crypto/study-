#import <Cocoa/Cocoa.h>
#import <WebKit/WebKit.h>
static WKWebView *web;
static BOOL loaded,finished;
@interface Local:NSObject<WKNavigationDelegate>
@end
@implementation Local
-(void)webView:(WKWebView*)w didFinishNavigation:(WKNavigation*)n{loaded=YES;}
-(void)webView:(WKWebView*)w didFailProvisionalNavigation:(WKNavigation*)n withError:(NSError*)e{NSLog(@"%@",e);exit(2);}
@end
static void spin(double t){[[NSRunLoop currentRunLoop]runUntilDate:[NSDate dateWithTimeIntervalSinceNow:t]];}
int main(int argc,char**argv){@autoreleasepool{
 [NSApplication sharedApplication];
 WKWebViewConfiguration *cfg=[WKWebViewConfiguration new];
 cfg.websiteDataStore=WKWebsiteDataStore.nonPersistentDataStore;
 cfg.mediaTypesRequiringUserActionForPlayback=WKAudiovisualMediaTypeNone;
 if(@available(macOS 12.3,*)){cfg.preferences.elementFullscreenEnabled=YES;}
 if(@available(macOS 14.0,*)){cfg.preferences.inactiveSchedulingPolicy=WKInactiveSchedulingPolicyNone;}
 [cfg.userContentController addUserScript:[[WKUserScript alloc]initWithSource:@"window.errors=[];window.onerror=(m,u,l,c)=>errors.push([m,l,c]);window.onunhandledrejection=e=>errors.push(String(e.reason));" injectionTime:WKUserScriptInjectionTimeAtDocumentStart forMainFrameOnly:YES]];
 web=[[WKWebView alloc]initWithFrame:NSMakeRect(0,0,1440,780) configuration:cfg];
 NSWindow *win=[[NSWindow alloc]initWithContentRect:NSMakeRect(0,0,1440,780) styleMask:NSWindowStyleMaskBorderless backing:NSBackingStoreBuffered defer:NO];
 win.ignoresMouseEvents=YES;win.alphaValue=.02;win.contentView=web;[win orderFrontRegardless];
 [NSApp finishLaunching];
 Local * __attribute__((objc_precise_lifetime)) nav=[Local new];web.navigationDelegate=nav;
 NSURL *url=[NSURL fileURLWithPath:@(argv[1])].URLByStandardizingPath;
 [web loadFileURL:url allowingReadAccessToURL:url.URLByDeletingLastPathComponent.URLByDeletingLastPathComponent.URLByDeletingLastPathComponent.URLByDeletingLastPathComponent];
 for(int i=0;i<300&&!loaded;i++)spin(.05);
 if(!loaded)return 4;
 char *buf=NULL;size_t n=0;
 while(getline(&buf,&n,stdin)>0){@autoreleasepool{
 NSString *s=[@(buf) stringByTrimmingCharactersInSet:NSCharacterSet.whitespaceAndNewlineCharacterSet];
 finished=NO;
 if([s hasPrefix:@"size "]){NSArray *a=[s componentsSeparatedByString:@" "];[win setContentSize:NSMakeSize([a[1] intValue],[a[2] intValue])];spin(.12);finished=YES;}
 else if([s hasPrefix:@"wait "]){spin([s substringFromIndex:5].doubleValue);finished=YES;}
 else if([s hasPrefix:@"until "]){NSString *test=[s substringFromIndex:6];for(int i=0;i<1100&&!finished;i++){[web evaluateJavaScript:test completionHandler:^(id v,NSError* e){if([v boolValue])finished=YES;}];spin(.5);}}
 else if([s hasPrefix:@"pic "]){spin(.09);WKSnapshotConfiguration *snap=[WKSnapshotConfiguration new];snap.snapshotWidth=@(MIN(web.frame.size.width,430));[web takeSnapshotWithConfiguration:snap completionHandler:^(NSImage *im,NSError *e){if(e)NSLog(@"%@",e);[[[NSBitmapImageRep imageRepWithData:im.TIFFRepresentation] representationUsingType:NSBitmapImageFileTypeJPEG properties:@{NSImageCompressionFactor:@.85}] writeToFile:[s substringFromIndex:4] atomically:NO];finished=YES;}];}
 else [web evaluateJavaScript:s completionHandler:^(id r,NSError *err){if(err)NSLog(@"%@",err);else printf("%s\n",[[r description] UTF8String]?:"");finished=YES;}];
 for(int j=0;j<800&&!finished;j++)spin(.01);
 fflush(stdout);
 }}
}return 0;}
