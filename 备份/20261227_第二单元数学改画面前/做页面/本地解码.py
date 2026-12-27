"""本机系统解码器不可用时，以本地 libavcodec 解码 24kHz 单声道 MP3。"""
import 取台词 as t
import ctypes as c,sys
d='/Applications/wpsoffice.app/Contents/Frameworks/office6/'
util,resample,codec=[c.CDLL(d+'lib'+x+'.dylib') for x in ('avutil','swresample','avcodec')]
util.av_log_set_level(-8)
p=c.c_void_p
def ptr(fn,*args):
    fn.restype=p
    return p(fn(*args))
def read(f):
    b=f.read_bytes()
    start=b.index(b'\xff\xf3\x84')
    assert b[start+13:start+17] in (b'Info',b'Xing')
    delay=int.from_bytes(b[start+154:start+157],'big')
    dec=ptr(codec.avcodec_find_decoder_by_name,b'mp3')
    ctx=ptr(codec.avcodec_alloc_context3,dec)
    assert codec.avcodec_open2(ctx,dec,None)==0
    pkt=ptr(codec.av_packet_alloc)
    frame=ptr(util.av_frame_alloc)
    out=[]
    for i in range(start+192,len(b),192):
        assert b[i:i+3]==b'\xff\xf3\x84',f
        assert codec.av_new_packet(pkt,192)==0
        c.memmove(p.from_address(pkt.value+24).value,b[i:i+192],192)
        assert codec.avcodec_send_packet(ctx,pkt)==0
        assert codec.avcodec_receive_frame(ctx,frame)==0
        assert c.c_int.from_address(frame.value+116).value in (1,6)
        out.append(c.string_at(p.from_address(frame.value).value,1152))
        codec.av_packet_unref(pkt)
        util.av_frame_unref(frame)
    util.av_frame_free(c.byref(frame))
    codec.av_packet_free(c.byref(pkt))
    codec.avcodec_free_context(c.byref(ctx))
    data=b''.join(out)
    return data[((delay>>12)+529)*2:len(data)-((delay&4095)-529)*2]
t.pcm=read
if __name__=='__main__':t.make(sys.argv[1],sys.argv[2],int(sys.argv[3]))
