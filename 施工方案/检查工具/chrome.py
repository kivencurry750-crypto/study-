# 在后台开一个看不见的 Chrome（独立的临时资料夹，不碰平时用的 Chrome），给检查脚本用。只用自带的 Python
import atexit,subprocess,tempfile,socket,json,base64,os,time,struct,urllib.request,shutil
class Page:
    def __init__(s,url,w=1280,h=800):
        s.dir=tempfile.mkdtemp(prefix='fangpian_'); s.p=subprocess.Popen(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','--headless=new','--remote-debugging-port=0','--user-data-dir='+s.dir,'--mute-audio','--disable-audio-output','--autoplay-policy=no-user-gesture-required','--no-first-run','--disable-extensions',f'--window-size={w},{h}','about:blank'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        atexit.register(lambda p=s.p:p.poll() is None and p.terminate())   # 脚本中途出错也要关掉，不然家长的 Chrome 会打不开
        f=s.dir+'/DevToolsActivePort'
        for _ in range(150):
            if os.path.exists(f) and open(f).read().count('\n'): break
            time.sleep(.1)
        port=int(open(f).read().split('\n')[0]); t=[x for x in json.load(urllib.request.urlopen(f'http://127.0.0.1:{port}/json')) if x['type']=='page'][0]
        s.k=socket.create_connection(('127.0.0.1',port)); s.k.sendall(f"GET {t['webSocketDebuggerUrl'].split(str(port),1)[1]} HTTP/1.1\r\nHost: 127.0.0.1:{port}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: {base64.b64encode(os.urandom(16)).decode()}\r\nSec-WebSocket-Version: 13\r\n\r\n".encode())
        b=b''
        while b'\r\n\r\n' not in b: b+=s.k.recv(1)
        s.n=0; s.err=[]; s.cmd('Runtime.enable'); s.cmd('Page.enable'); s.cmd('Emulation.setDeviceMetricsOverride',width=w,height=h,deviceScaleFactor=1,mobile=False); s.cmd('Page.navigate',url=url); time.sleep(2.5)
    def _r(s,n):
        b=b''
        while len(b)<n:
            c=s.k.recv(n-len(b)); assert c,'Chrome 断开了'; b+=c
        return b
    def _msg(s):
        out=b''
        while 1:
            a,l=s._r(2); l&=127
            if l==126: l=struct.unpack('>H',s._r(2))[0]
            elif l==127: l=struct.unpack('>Q',s._r(8))[0]
            out+=s._r(l)
            if a&128: return out
    def cmd(s,m,**p):
        s.n+=1; d=json.dumps(dict(id=s.n,method=m,params=p)).encode(); k=os.urandom(4); l=len(d)
        s.k.sendall(b'\x81'+(bytes([128|l]) if l<126 else b'\xfe'+struct.pack('>H',l) if l<65536 else b'\xff'+struct.pack('>Q',l))+k+bytes(c^k[i%4] for i,c in enumerate(d)))
        while 1:
            r=json.loads(s._msg())
            if r.get('method')=='Runtime.exceptionThrown': e=r['params']['exceptionDetails']; s.err.append((e.get('exception',{}).get('description') or e['text'])[:200])
            if r.get('id')==s.n:
                if 'error' in r: raise RuntimeError(r['error'])
                return r['result']
    def js(s,x):
        r=s.cmd('Runtime.evaluate',expression=x,returnByValue=True,awaitPromise=True,userGesture=True)
        if 'exceptionDetails' in r: raise RuntimeError(r['exceptionDetails'].get('exception',{}).get('description','出错')[:300])
        return r['result'].get('value')
    def shot(s,f,q=80): open(f,'wb').write(base64.b64decode(s.cmd('Page.captureScreenshot',format='jpeg',quality=q)['data']))
    def close(s):
        s.k.close(); s.p.terminate(); s.p.wait(10); shutil.rmtree(s.dir,ignore_errors=True)
