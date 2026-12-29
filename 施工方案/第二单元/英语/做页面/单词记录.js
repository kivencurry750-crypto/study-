// 每个词的练习记录：单词入口和每日打卡共用，只存在这台设备的浏览器里。
// 练习种类：read 跟读、see 看词选中文、hear 听音选中文、sp1 按音拼、sp2 点字母、sp3 自己打
// 每种记：d 最近哪天做、ok 最近一次对没对、bad 还是错词、bd 哪天错的、good 有没有对过、n 有几天一次拼对（一天只算一次）、nd 最近算进去的那天
const REC=(()=>{const K='en-rec-u2',day=(t=new Date)=>t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');
 const load=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch{return {}}},save=r=>{try{localStorage.setItem(K,JSON.stringify(r))}catch{}};
 const get=(w,k)=>load().w?.[w]?.[k]||{},gone=d=>d?Math.round((new Date(day()+'T12:00')-new Date(d+'T12:00'))/864e5):-1;
 return {day,get,
  put(w,part,k,ok,clean=true){const r=load(),t=day();r.start??={};r.start[part]??=t;const x=((r.w??={})[w]??={}),o=x[k]??={};
   if(ok){if(!(o.bad&&o.bd===t))o.bad=0;o.good=1;if(clean&&o.nd!==t){o.n=(o.n||0)+1;o.nd=t}}else{o.bad=1;o.bd=t;if(k==='sp2'&&x.sp1)x.sp1.n=Math.min(x.sp1.n||0,1);if(k==='sp3'&&x.sp2)x.sp2.n=0}   // 拼错，退回上一关再对一次
   o.d=t;o.ok=ok?1:0;save(r)},
  today:(w,k)=>{const o=get(w,k);return o.d===day()&&!!o.ok},          // 今天做过也答对了：打卡里可以跳过
  bad:w=>Object.values(load().w?.[w]||{}).some(o=>o.bad),               // 错词
  dayNo:part=>gone(load().start?.[part])+1,                              // 这一组学到第几天，没开始是 0
  open:()=>!!load().open,setOpen(){const r=load();r.open=1;save(r)},      // 家长打开后面两关
  can(w,k){if(k<2||this.open())return true;const a=get(w,'sp1'),b=get(w,'sp2');return k===2?(a.n||0)>=2:(b.n||0)>=1&&b.nd!==day()}}})();
