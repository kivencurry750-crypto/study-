# 冒烟检查：python3 正式版冒烟.py 页面地址（相对项目根，或 file: 开头） 截图文件夹
import sys,os,time,json,urllib.parse
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from chrome import Page
u,out=sys.argv[1:3]; part=(sys.argv[3:] or ['目录独立页视频课后打卡'])[0]; os.makedirs(out,exist_ok=True); base=u if u.startswith('file:') else 'http://localhost:18765/'+urllib.parse.quote(u)
P=Page(base+'#sx'); time.sleep(3); n=[0]
def shot(k): n[0]+=1; P.shot(f'{out}/{n[0]:02d}_{k}.jpg',60)
def go(h,w=1.2): P.js(f"location.hash='{h}'"); time.sleep(w)
IN='''(x=>{const f=document.querySelector('.walk iframe,.vpw iframe'),d=f.contentDocument,s=d.createElement('script');s.textContent='try{window.__r=('+x+')}catch(e){window.__r="✗ "+e.message}';d.head.append(s);return f.contentWindow.__r})'''
def inn(k,x): return t(k,IN+'('+json.dumps(x)+')')
READ="(id=>{for(let i=0;i<localStorage.length;i++){try{const v=JSON.parse(localStorage.getItem(localStorage.key(i)));if(v&&v[id])return v[id]}catch(e){}}return null})"
def t(k,x):
    try: r=P.js(x)
    except Exception as e: r='✗ '+str(e)[:200]
    print(k,'|',json.dumps(r,ensure_ascii=False)[:700]); return r
t('单元','UNITS.map(u=>u.id+":"+u.lessons.length).join(" ")')
if '目录' in part:
  for h in ['sx','sx1','sx2','yw','yw1','en1','kx1','sx1-l1','sx2-l1','yw1-l3','kx1-l1','kx1-l2','kx1-l3']:
      go(h); t(h,"(document.querySelector('#app')||document.body).innerText.replace(/\\s+/g,' ').slice(0,170)")
      if h in('sx1','sx2','yw1','en1','kx1'): shot(h)
# 每个视频打开看一眼
for uid,l,sid in [x for x in [('yw1','l3','talk'),('sx2','l1','talk'),('sx1','l1','talk'),('en1','l1','vw'),('en1','l1','v'),('kx1','l1','talk'),('kx1','l2','talk'),('kx1','l3','talk')] if ('独立页' in part and x[:2] in(('yw1','l3'),('sx2','l1'))) or ('视频' in part and x[:2] not in(('yw1','l3'),('sx2','l1')))]:
    go(uid); P.js(f"(()=>{{const u=UNITS.find(x=>x.id==='{uid}'),l=u.lessons.find(x=>x.id==='{l}');watch(u,l,l.steps.find(s=>s.id==='{sid}'))}})()"); time.sleep(4)
    if f'{uid}-{l}' in('yw1-l3','sx2-l1'):
        t(f'{uid}-{l} 内页',"(()=>{const d=document.querySelector('.vpw iframe').contentDocument;return [d.title,d.querySelector('.vct')?.innerText,!!d.querySelector('#v0')]})()")
        if P.js("!!document.querySelector('.vpw iframe').contentDocument"):
            P.js("document.querySelector('.vpw iframe').contentDocument.querySelector('#v0').click()"); time.sleep(5); shot(f'{uid}-{l}')
            inn('  在放','[phase,run,aud.currentTime,decodeURI(aud.src).slice(-24),shot]'); inn('  放到结尾','(stop(),memo.done=true,save(),home(true),tell("done"),1)'); time.sleep(.8); shot(f'{uid}-{l}_结尾')
            t('  结尾按钮',"[...document.querySelector('.vpw iframe').contentDocument.querySelectorAll('#actions button')].map(b=>b.textContent)")
            t('  记成学完',READ+f"('s_{uid}-{l}-{sid}')"); P.js("document.querySelector('.vpw iframe').contentDocument.querySelector('.goout').click()"); time.sleep(.8); t('  返回后',"[location.hash,!!document.querySelector('.vpw')]")
    else: shot(f'{uid}-{l}-{sid}'); t(f'{uid}-{l}-{sid}',"[document.querySelector('#vsub')?.innerText,document.querySelector('#vtm')?.innerText,document.querySelector('#vtip')?.innerText]"); P.js("document.querySelector('#vx')?.click()"); time.sleep(.6)
# 物理课后
for l in ('123' if '课后' in part else ''):
    for s in P.js(f"UNITS.find(u=>u.id==='kx1').lessons.find(l=>l.id==='l{l}').steps.map(s=>s.id)")[1:]: go(f'kx1-l{l}-{s}',1.5); shot(f'物理{l}_{s}'); t(f'物理{l} {s}',"document.body.innerText.replace(/\\s+/g,' ').slice(0,140)")
if '课后' in part:
  t('物理画面自查',"['PH1','PH3'].map(k=>[k,window[k].check().有问题.length])")
  L=P.js("[...new Set(Object.values(KX_AUD))]"); R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
  miss=[x for x in L if not x.startswith('data:') and not os.path.exists(os.path.join(R,x.split('?')[0].replace('../','')))]; print('物理录音',len(L),'缺',len(miss),miss[:5])
# 打卡
if '打卡' in part:
  go('en1-map',3.5); shot('打卡'); inn('打卡','[!!HOST,S.stamp,must()]'); inn('存一道',"(S.save('wd0',3,{n:3},'where'),S.save('bk0',2,{n:2},'x'),1)"); t('存进去',READ+"('ck_en1-1')"); inn('出去','(out(),1)'); time.sleep(1); t('出去后',"[location.hash,!!document.querySelector('.ckf')]")
print('脚本报错',len(P.err),P.err[:8]); P.close()
