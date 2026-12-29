#!/bin/zsh
# 双击用 Chrome 打开主页预览版（全部课程）：用固定网址 http://localhost:18765 打开，Chrome 才能记住麦克风权限。
# 端口不要改：换了端口，权限和学习记录都要重新来。
cd "${0:A:h}" || exit 1
PORT=18765
URL="http://localhost:$PORT/%E6%96%B0%E7%95%8C%E9%9D%A2%E9%A2%84%E8%A7%88/%E4%B8%BB%E9%A1%B5_%E5%85%A8%E9%83%A8%E8%AF%BE%E7%A8%8B.html"
up() { curl -s -o /dev/null -D - -m 2 -I "http://127.0.0.1:$PORT/" 2>/dev/null | grep -qi '^X-Yuxi:'; }
stop() { echo; echo "$1"; echo; read -k 1 "?按任意键关闭……"; exit 1; }

if ! up; then
  lsof -nP -iTCP:$PORT -sTCP:LISTEN >/dev/null 2>&1 && stop "打不开：端口 $PORT 被别的程序占用了。重启电脑后再双击试试。"
  /usr/bin/python3 -c 'pass' 2>/dev/null || stop "打不开：这台电脑缺少 python3。"
  # 只有本机能访问；连续 12 小时没人用就自己退出
  nohup /usr/bin/python3 -I - "$PORT" "$PWD" >/dev/null 2>&1 <<'PY' &!
import functools, http.server, os, sys, threading, time, urllib.parse
port, root = int(sys.argv[1]), sys.argv[2]
os.setsid() if os.getpid() != os.getpgrp() else None
last = [time.time()]
HOME = "/" + urllib.parse.quote("三下预习课_双击有声音.html")
class H(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/": return self.home()
        super().do_GET()
    def do_HEAD(self):
        if self.path == "/": return self.home()
        super().do_HEAD()
    def home(self):
        self.send_response(302); self.send_header("Location", HOME)
        self.send_header("Content-Length", "0"); self.end_headers()
    def end_headers(self):
        last[0] = time.time()
        self.send_header("X-Yuxi", "1"); self.send_header("Cache-Control", "no-cache")
        super().end_headers()
    def log_message(self, *a): pass
s = http.server.ThreadingHTTPServer(("127.0.0.1", port), functools.partial(H, directory=root))
threading.Thread(target=s.serve_forever, daemon=True).start()
while time.time() - last[0] < 12 * 3600: time.sleep(60)
PY
  for i in {1..50}; do up && break; sleep 0.1; done
  up || stop "打不开：课件没有启动成功。"
fi

open -na "Google Chrome" --args "$URL" 2>/dev/null || open "$URL"   # -n：后台有检查用的 Chrome 时，也能开出真正的窗口
echo "预习课已在浏览器里打开，这个窗口可以关掉。"
