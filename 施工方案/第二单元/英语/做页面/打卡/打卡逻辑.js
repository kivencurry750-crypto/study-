// 第二单元打卡第 1 天主逻辑（环球旅行界面 + 草莓老师 + 共用 REC）
(() => {
  const $ = (s, e = document) => e.querySelector(s);
  const $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const app = $('#app');

  const STORE_KEY = 'en-daka-u2-1';
  const ALL_WORDS = WORDS.map(x => x.w);
  const PAD_URL = '整词_打卡/_垫.wav';

  // ---------- 本地进度存储（独立 key en-daka-u2-1，不碰第一单元记录） ----------
  const S = (() => {
    let d = {};
    try { d = JSON.parse(localStorage.getItem(STORE_KEY) || '{}') || {}; } catch {}
    const state = {
      rev: d.rev && typeof d.rev === 'object' ? d.rev : {},
      read: d.read && typeof d.read === 'object' ? d.read : {},
      see: d.see && typeof d.see === 'object' ? d.see : {},
      talk: d.talk && typeof d.talk === 'object' ? d.talk : {},
      chant: d.chant && typeof d.chant === 'object' ? d.chant : {},
      chat: !!d.chat,
      stamp: !!d.stamp,
      auto: d.auto !== false
    };
    state.save = () => {
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify({
          rev: state.rev, read: state.read, see: state.see, talk: state.talk,
          chant: state.chant, chat: state.chat, stamp: state.stamp, auto: state.auto
        }));
      } catch {}
    };
    state.reset = () => {
      state.rev = {}; state.read = {}; state.see = {}; state.talk = {}; state.chant = {};
      state.chat = false; state.stamp = false;
      state.save();
    };
    return state;
  })();

  // 与单词入口共用 REC：今天在单词入口已做对的词也算已完成
  const isReadDone = w => !!S.read[w]?.done || REC.today(w, 'read');
  const isSeeDone = w => !!S.see[w]?.done || REC.today(w, 'see');
  const revCount = () => REVIEW_LINES.filter((_, i) => !!S.rev[i]?.done).length;
  const readCount = () => WORDS.filter(x => isReadDone(x.w)).length;
  const seeCount = () => WORDS.filter(x => isSeeDone(x.w)).length;
  const talkCount = () => TALK_LINES.filter((_, i) => !!S.talk[i]?.done).length;
  const chantCount = () => CHANT_LINES.filter((_, i) => !!S.chant[i]?.done).length;
  const allDone = () =>
    revCount() === REVIEW_LINES.length &&
    readCount() === WORDS.length &&
    seeCount() === WORDS.length &&
    talkCount() === TALK_LINES.length &&
    chantCount() === CHANT_LINES.length &&
    S.chat;

  // ---------- 声音播放与轻提示音（只用本机录音文件 + Web Audio 轻提示） ----------
  let AC = null, playSeq = 0, talking = false;
  const aud = new Audio();
  const ensureAC = () => {
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === 'suspended') AC.resume().catch(() => {});
    } catch {}
    return AC;
  };

  function hush() {
    playSeq++;
    talking = false;
    aud.onended = aud.onerror = null;
    try { aud.pause(); aud.currentTime = 0; } catch {}
  }

  function playFile(src, opts = {}) {
    hush();
    const mySeq = playSeq;
    return new Promise(resolve => {
      if (!src) return resolve(false);
      let settled = false;
      const done = ok => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (mySeq === playSeq) talking = false;
        opts.onTalk?.(false);
        aud.onended = aud.onerror = null;
        resolve(mySeq === playSeq ? ok : 'cut');   // cut：被别的声音或话筒打断
      };
      const timer = setTimeout(() => done(true), 12000);
      aud.onended = () => done(true);
      aud.onerror = () => done(false);
      aud.src = src;
      talking = true;
      opts.onTalk?.(true);
      const p = aud.play();
      if (p && p.catch) {
        p.catch(() => done('blocked'));
      }
    });
  }

  function tone(kind) {
    const cx = ensureAC();
    if (!cx) return;
    try {
      const now = cx.currentTime;
      const notes = kind === 'ok'
        ? [[523.25, 0, 0.11], [659.25, 0.09, 0.12], [783.99, 0.18, 0.2]]
        : kind === 'stamp'
          ? [[392, 0, 0.1], [523.25, 0.08, 0.12], [659.25, 0.16, 0.14], [783.99, 0.25, 0.28]]
          : [[330, 0, 0.12], [261.6, 0.12, 0.18]];
      for (const [freq, dt, dur] of notes) {
        const osc = cx.createOscillator();
        const g = cx.createGain();
        osc.type = kind === 'no' ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, now + dt);
        g.gain.setValueAtTime(0.001, now + dt);
        g.gain.exponentialRampToValueAtTime(0.14, now + dt + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, now + dt + dur);
        osc.connect(g).connect(cx.destination);
        osc.start(now + dt);
        osc.stop(now + dt + dur + 0.02);
      }
    } catch {}
  }

  // 草莓老师口型与眨眼动画
  setInterval(() => {
    const now = performance.now() / 1000;
    const blink = now % 4.1 < 0.14 ? 1 : 0;
    const m = talking ? [1, 2, 1, 3][Math.floor(now * 7) % 4] : 0;
    $$('.cm').forEach(el => {
      const tb = el.querySelector('.tb');
      if (tb) tb.setAttribute('opacity', blink);
      for (const k of [1, 2, 3]) {
        const tm = el.querySelector('.tm' + k);
        if (tm) tm.setAttribute('opacity', k === m ? 1 : 0);
      }
    });
  }, 85);

  // ---------- 话筒与本机识别（不保存、不上传，话筒不可用也能走通） ----------
  const getSR = () => window.SpeechRecognition || window.webkitSpeechRecognition;
  let srBad = false, srLocal = false, srNetErr = 0, padBuf = null;
  let micUnavailable = !navigator.mediaDevices?.getUserMedia;
  try {
    getSR()?.available?.({ langs: ['en-US'], processLocally: true })
      .then(v => { srLocal = v === 'available'; }, () => {});
  } catch {}

  const PAD_RE = /^(much|mutch|muchh|match|matched|mucha)$/;
  const cutPad = a => {
    const T = String(a).trim().toLowerCase().split(/\s+/);
    if (PAD_RE.test(T[0])) T.shift();
    return T.join(' ');
  };

  function trimVoice(cx, b) {
    const d = b.getChannelData(0), R = b.sampleRate, N = Math.round(R * 0.02), E = [];
    for (let i = 0; i + N <= d.length; i += N) {
      let e = 0;
      for (let j = i; j < i + N; j++) e += d[j] * d[j];
      E.push(Math.sqrt(e / N));
    }
    const mx = Math.max(...E, 0);
    const mid = [...E].sort((a, b) => a - b)[Math.floor(E.length * 0.3)] || 0;
    const th = Math.max(mx * 0.06, Math.min(mid * 2, mx * 0.3));
    const A = E.findIndex(e => e > th);
    let B = -1;
    for (let i = E.length - 1; i >= 0; i--) { if (E[i] > th) { B = i; break; } }
    if (A < 0 || B < A || mx < 0.002) return null;
    const x = Math.max(0, (A - 6) * N), y = Math.min(d.length, (B + 9) * N);
    const o = cx.createBuffer(1, y - x, R), q = o.getChannelData(0), k = Math.min(20, 0.16 / mx);
    for (let i = 0; i < q.length; i++) q[i] = Math.max(-1, Math.min(1, d[x + i] * k));
    return o;
  }

  async function retryWithPad(cx, buf, pad, m, good) {
    const SR = getSR();
    if (!SR) return null;
    const dest = cx.createMediaStreamDestination();
    const s = m.sr = new SR();
    let A = null, ok;
    const end = new Promise(r => { ok = r; });
    s.lang = 'en-US';
    if (srLocal) s.processLocally = true;
    s.interimResults = true;
    s.maxAlternatives = 6;
    s.onresult = e => {
      const R = [...e.results];
      A = [0, 1, 2, 3, 4, 5].map(k => R.map(x => x[Math.min(k, x.length - 1)].transcript).join(' '));
      if (pad) A = A.map(cutPad).filter(Boolean);
      if (good(A)) ok();
    };
    s.onend = s.onerror = () => ok();
    try { s.start(dest.stream.getAudioTracks()[0]); } catch { return null; }
    const nodes = [];
    let t = cx.currentTime + 0.3;
    for (const [b, gap] of [...(pad ? [[pad, -0.08]] : []), [buf, 0.12], [buf, 0]]) {
      const n = cx.createBufferSource();
      n.buffer = b; n.connect(dest); n.start(t); nodes.push(n);
      t += b.duration + gap;
    }
    const stopT = setTimeout(() => { try { s.stop(); } catch {} }, (t - cx.currentTime + 0.5) * 1000);
    await Promise.race([end, wait((t - cx.currentTime) * 1000 + 2600)]);
    clearTimeout(stopT);
    nodes.forEach(n => { try { n.stop(); } catch {} });
    try { s.abort(); } catch {}
    return A;
  }

  const MIC = (() => {
    let sm = null, live = null;
    const ownAu = new Audio();
    const release = () => {
      try { sm?.getTracks().forEach(t => t.stop()); } catch {}
      sm = null;
    };
    return {
      kill() {
        const m = live; live = null;
        if (m) {
          m.dead = true;
          clearInterval(m.iv);
          clearTimeout(m.cap);
          try { m.fin?.(); } catch {}
          try { m.sr?.abort(); } catch {}
        }
        ownAu.onended = ownAu.onerror = null;
        try { ownAu.pause(); } catch {}
        release();
      },
      stop() { live?.fin?.(); },
      playOwn(url) {
        hush();
        ownAu.src = url;
        return new Promise(r => {
          ownAu.onended = ownAu.onerror = () => r();
          ownAu.play().catch(() => r());
        });
      },
      async hear({ mode, target, auto, onLevel, onBusy, good }) {
        this.kill();
        const m = live = { alts: null, bits: [], dead: false };
        if (!navigator.mediaDevices?.getUserMedia) return { err: 'no-mic' };
        try {
          const s = await navigator.mediaDevices.getUserMedia({ audio: true });
          if (m.dead) { s.getTracks().forEach(t => t.stop()); return { dead: true }; }
          sm = s;
        } catch {
          return m.dead ? { dead: true } : { err: 'no-mic' };
        }

        const cx = ensureAC();
        let src = null, an = null, buf = null;
        try {
          if (cx) {
            an = cx.createAnalyser();
            src = cx.createMediaStreamSource(sm);
            an.fftSize = 1024;
            src.connect(an);
            buf = new Float32Array(1024);
          }
        } catch {}

        try {
          if (window.MediaRecorder) {
            m.rec = new MediaRecorder(sm);
            m.rec.ondataavailable = e => { if (e.data && e.data.size) m.bits.push(e.data); };
            m.rec.start();
          }
        } catch {}

        let heard = 0, last = 0, low = 0.006, t0 = performance.now(), srEnd = null;
        const done = new Promise(r => { m.fin = r; });

        m.iv = setInterval(() => {
          const n = performance.now();
          let v = 0;
          if (an && buf) {
            an.getFloatTimeDomainData(buf);
            let sum = 0;
            for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
            v = Math.sqrt(sum / buf.length);
            if (n - t0 < 260) low = Math.min(0.03, Math.max(low, v * 2.2));
            if (v > low) { heard++; last = n; }
          }
          onLevel?.(Math.min(1, v * 9));
          if (auto) {
            if ((heard > 2 ? n - last > 1200 : n - t0 > 6500) || n - t0 > 12000) m.fin();
          } else if (n - t0 > 25000) {
            m.fin();
          }
        }, 50);

        const SR = getSR();
        const useSR = !!SR && !srBad;
        if (useSR) {
          const s = m.sr = new SR();
          s.lang = 'en-US';
          if (srLocal) s.processLocally = true;
          s.interimResults = true;
          s.maxAlternatives = 6;
          let ok;
          srEnd = new Promise(r => { ok = r; });
          s.onresult = e => {
            const R = [...e.results];
            m.alts = [0, 1, 2, 3, 4, 5].map(k =>
              R.map(x => x[Math.min(k, x.length - 1)].transcript).join(' ')
            );
            const isFinal = R.length && R[R.length - 1].isFinal;
            if (auto && (good(m.alts) || isFinal)) {
              setTimeout(() => m.fin(), 300);
            }
          };
          s.onend = () => ok();
          s.onerror = e => {
            if (/not-allowed|service-not-allowed|language-not-supported/.test(e.error) ||
                (e.error === 'network' && ++srNetErr > 2)) {
              srBad = true; m.sr = null;
            }
            ok();
          };
          try {
            try { s.start(sm.getAudioTracks()[0]); } catch { s.start(); }
          } catch {
            srBad = true; m.sr = null; ok();
          }
        }

        await done;
        clearInterval(m.iv);
        try { src?.disconnect(); } catch {}
        if (m.rec && m.rec.state !== 'inactive') {
          await new Promise(r => { m.rec.onstop = r; try { m.rec.stop(); } catch { r(); } });
        }
        if (m.dead) return { dead: true };

        if (m.sr) {
          onBusy?.();
          try { m.sr.stop(); } catch {}
          if (!(m.alts && good(m.alts))) {
            await Promise.race([srEnd, wait(2800)]);
          }
          if (m.dead) return { dead: true };
        }

        // 短词再识别垫音：照 单词打卡.js（仅单字词、有录音、首轮未达标时尝试）
        if (mode === 'word' && !srBad && SR && cx && heard > 2 && m.bits.length && !(m.alts && good(m.alts))) {
          try {
            const arr = await new Blob(m.bits, { type: m.rec.mimeType }).arrayBuffer();
            const v = trimVoice(cx, await cx.decodeAudioData(arr));
            if (v) {
              if (!padBuf) {
                const res = await fetch(PAD_URL);
                if (res.ok) padBuf = await cx.decodeAudioData(await res.arrayBuffer());
              }
              const A = await retryWithPad(cx, v, padBuf, m, good);
              if (A?.length) m.alts = [...A, ...(m.alts || [])];
            }
          } catch {}
          if (m.dead) return { dead: true };
        }

        live = null;
        release();

        const hasText = !!(m.alts && m.alts.some(x => String(x).trim()));
        const quiet = !hasText && heard < 3;
        const url = !quiet && m.bits.length
          ? URL.createObjectURL(new Blob(m.bits, { type: m.rec.mimeType }))
          : null;
        return { url, quiet, alts: useSR && !srBad ? (m.alts || []) : null };
      }
    };
  })();

  // ---------- 辅助渲染 ----------
  let run = 0;
  let activeScreen = 'home';
  let activeHandlers = null; // 供键盘/模拟测试用
  const ownUrls = [];
  function clearOwnUrls() {
    while (ownUrls.length) {
      try { URL.revokeObjectURL(ownUrls.pop()); } catch {}
    }
  }

  function showToast(msg) {
    $('.toast')?.remove();
    const d = document.createElement('div');
    d.className = 'toast pop0';
    d.setAttribute('role', 'status');
    d.textContent = msg;
    app.append(d);
    setTimeout(() => d.remove(), 2800);
  }

  // 点词查义弹窗
  let glossEl = null, glossTimer = 0;
  function closeGloss() {
    clearTimeout(glossTimer);
    glossEl?.remove();
    glossEl = null;
    $$('.tap-w.sel').forEach(x => x.classList.remove('sel'));
  }

  function wrapWords(sentence) {
    return sentence.split(/\s+/).map((w, i) => `<span class="tap-w" data-wi="${i}">${w}</span>`).join(' ');
  }

  app.addEventListener('click', e => {
    if (e.target.closest('.gloss-pop')) return;
    const el = e.target.closest('.tap-w');
    if (!el) { closeGloss(); return; }
    const raw = el.textContent.replace(/[’‘]/g, "'").match(/[A-Za-z][A-Za-z']*/)?.[0];
    const key = raw?.toLowerCase();
    const info = key && GLOSS[key];
    const wasSel = el.classList.contains('sel');
    closeGloss();
    if (!info || wasSel) return;
    ensureAC();
    el.classList.add('sel');
    const pop = glossEl = document.createElement('div');
    pop.className = 'gloss-pop pop0';
    pop.innerHTML = `<b>${raw}</b>${info[1] ? `<i>/${info[1]}/</i>` : ''}<span>${info[0]}</span>${
      info[2] ? `<button type="button" class="gloss-spk" aria-label="听这个词">${ART.I.spk}</button>` : ''
    }`;
    app.append(pop);
    const r = el.getBoundingClientRect();
    const pr = pop.getBoundingClientRect();
    const left = Math.max(12, Math.min(window.innerWidth - pr.width - 12, r.left + r.width / 2 - pr.width / 2));
    const top = r.top - pr.height - 10 > 8 ? r.top - pr.height - 10 : r.bottom + 10;
    pop.style.left = left + 'px';
    pop.style.top = top + 'px';
    const say = async () => {
      clearTimeout(glossTimer);
      if (info[2]) await playFile(info[2]);
      if (glossEl === pop) glossTimer = setTimeout(closeGloss, 2800);
    };
    if (info[2]) $('.gloss-spk', pop).onclick = ev => { ev.stopPropagation(); say(); };
    say();
  });

  function starsHTML(n) {
    return `<div class="stars" aria-label="${n == null ? '未识别星星' : '听出 ' + n + ' 颗星'}">${
      [0, 1, 2].map(i => ART.star.replace('<svg', `<svg class="${n != null && i < n ? 'lit' : 'off'}"`)).join('')
    }</div>`;
  }

  function autoSwitchHTML() {
    return `<button type="button" class="auto-sw" id="auto-sw" role="switch" aria-checked="${S.auto}"><i></i><span>自动${S.auto ? '：开' : '：关'}</span></button>`;
  }

  function bindAutoSwitch(cb) {
    const b = $('#auto-sw');
    if (!b) return;
    b.onclick = () => {
      S.auto = !S.auto;
      S.save();
      b.setAttribute('aria-checked', S.auto);
      $('span', b).textContent = '自动' + (S.auto ? '：开' : '：关');
      cb?.();
    };
  }

  function topBarHTML({ title, countText, showAuto = false }) {
    return `<header class="topbar">
      <button type="button" class="icon-btn" id="btn-home" aria-label="返回">${ART.I.bk}</button>
      <div class="stage-pill">${title}</div>
      <div class="top-right">
        ${countText ? `<div class="step-cnt">${countText}</div>` : ''}
        ${showAuto ? autoSwitchHTML() : ''}
      </div>
    </header>`;
  }

  function sideArrowsHTML({ prev = true, next = true, prevLabel = '上一个', nextLabel = '下一个' } = {}) {
    return (prev ? `<button type="button" class="side-arr prev" id="arr-prev" aria-label="${prevLabel}">${ART.I.bk}</button>` : '') +
      (next ? `<button type="button" class="side-arr next" id="arr-next" aria-label="${nextLabel}">${ART.I.nx}</button>` : '');
  }

  function resetScene(name) {
    run++;
    hush();
    MIC.kill();
    closeGloss();
    clearOwnUrls();
    activeScreen = name;
    activeHandlers = null;
  }

  // 全局键盘支持
  addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') $('#arr-prev')?.click();
    if (e.key === 'ArrowRight') $('#arr-next')?.click();
  });

  // ---------- 0. 首页：环球旅行地图 ----------
  function showHome(toastMsg) {
    resetScene('home');
    const R = 520, CY = 780, D = 22;
    let selectedStop = 0;

    const vC = revCount(), rC = readCount(), sC = seeCount(), tC = talkCount(), cC = chantCount();
    const doneAll = allDone();
    const anyProgress = vC + rC + sC + tC + cC + (S.chat ? 1 : 0) > 0;

    const stopsSVG = STOPS.map((s, i) => `
      <g class="g-stop${i === 0 ? ' on' : ''}" data-i="${i}" transform="rotate(${i * D} 640 ${CY})">
        <g class="g-art" transform="translate(640 ${CY - R + 6}) scale(${i === 0 ? 1.05 : 0.85})">
          ${ART.M[s[0]]()}
        </g>
        ${S.stamp && i === 0 ? `<g transform="translate(722 ${CY - R - 110})"><circle r="24" fill="#4aa35a" stroke="#fffdf6" stroke-width="4.5"/>${ART.l('M-10 1L-2 9L11-8', 6, '#fff')}</g>` : ''}
      </g>`).join('');

    const badge = (n, tot) => n === tot ? '<small class="ok">做完了</small>' : n > 0 ? `<small>做到 ${n}/${tot}</small>` : `<small>${tot} ${tot === 1 ? '题' : tot === 11 ? '词' : '句'}</small>`;

    app.innerHTML = `<div class="page home-page">
      <header class="topbar home-top">
        <button type="button" class="icon-btn" id="btn-main" aria-label="回到主界面">${ART.I.bk}</button>
        <div class="stage-pill">英语<span>每日打卡</span></div>
        <div class="top-right">${anyProgress || S.stamp ? `<button type="button" class="reset-btn" id="btn-reset">重新打卡</button>` : ''}<button type="button" class="reset-btn full" id="btn-full" aria-label="全屏"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg><u>全屏</u></button></div>
      </header>
      <h1 class="day-h">Unit 2　第 1 天</h1>
      <div class="globe-wrap">
        <svg class="globe-svg" viewBox="180 60 920 350" aria-hidden="true">
          ${ART.cloud(290, 140, 0.72)}${ART.cloud(980, 130, 0.78)}${ART.cloud(860, 210, 0.45)}
          <path d="M230 250Q380 85 560 155" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round"/>
          <circle cx="640" cy="${CY}" r="${R}" fill="#8ccbe8" stroke="${K}" stroke-width="5"/>
          <g id="globe-rot">
            ${[0, 44, 88, 132, -44].map(a => `<g transform="rotate(${a} 640 ${CY})"><path d="M490 285Q570 268 640 268Q730 268 800 292Q825 340 760 360Q690 342 640 375Q570 420 515 365Q465 340 490 285Z" fill="#a9d98b" stroke="#7fb866" stroke-width="4"/></g>`).join('')}
            ${stopsSVG}
          </g>
        </svg>
        <div class="plane-box" aria-hidden="true">
          <div class="plane-bob">
            ${ART.planeB}
            <div class="plane-cm">${niangaoHTML()}</div>
            ${ART.planeF}
          </div>
        </div>
        <div class="station-pill" id="station-nm"><b>${STOPS[0][1]}</b>　${STOPS[0][2]}</div>
      </div>

      <div class="ticket" id="ticket">
        <button type="button" data-go="rev">${ART.step.rev}<span>复习一单元 C${badge(vC, REVIEW_LINES.length)}</span></button>
        <i></i>
        <button type="button" data-go="read">${ART.step.read}<span>单词跟读${badge(rC, WORDS.length)}</span></button>
        <i></i>
        <button type="button" data-go="see">${ART.step.see}<span>看词选中文${badge(sC, WORDS.length)}</span></button>
        <i></i>
        <button type="button" data-go="talk">${ART.step.talk}<span>Let's talk${badge(tC, TALK_LINES.length)}</span></button>
        <i></i>
        <button type="button" data-go="chant">${ART.step.chant}<span>歌谣${badge(cC, CHANT_LINES.length)}</span></button>
        <i></i>
        <button type="button" data-go="chat">${ART.step.chat}<span>说一说${badge(S.chat ? 1 : 0, 1)}</span></button>
      </div>

      <div class="home-actions">
        <button type="button" class="go-btn" id="btn-go">${S.stamp ? '看看印章' : doneAll ? '去盖章' : anyProgress ? '接着走' : '出发'}</button>
      </div>
    </div>`;

    const turn = idx => {
      selectedStop = idx;
      $('#globe-rot').style.transform = `rotate(${-idx * D}deg)`;
      $$('.g-stop').forEach(g => g.classList.toggle('on', +g.dataset.i === idx || (S.stamp && g.dataset.i === '0')));
      $('#station-nm').innerHTML = `<b>${STOPS[idx][1]}</b>　${STOPS[idx][2]}`;
      const open = idx === 0;
      const b = $('#btn-go');
      b.textContent = !open ? (idx === 1 && S.stamp ? '明天出发' : '还没到这一站')
        : S.stamp ? '看看印章' : doneAll ? '去盖章' : anyProgress ? '接着走' : '出发';
      b.classList.toggle('muted-stop', !open);
      $('#ticket').classList.toggle('hide-tk', !open);
    };

    $$('.g-stop').forEach(g => { g.onclick = () => turn(+g.dataset.i); });
    $$('#ticket button').forEach(b => {
      b.onclick = () => { ensureAC(); openStage(b.dataset.go); };
    });
    $('#btn-go').onclick = () => {
      if (selectedStop !== 0) return;
      ensureAC();
      if (vC < REVIEW_LINES.length) openStage('rev');
      else if (rC < WORDS.length) openStage('read');
      else if (sC < WORDS.length) openStage('see');
      else if (tC < TALK_LINES.length) openStage('talk');
      else if (cC < CHANT_LINES.length) openStage('chant');
      else if (!S.chat) openStage('chat');
      else openStage('pass');
    };
    $('#btn-main').onclick = () => { location.href = '../../../新界面预览/主页_全部课程.html#en'; };
    const FE = document.documentElement, fs = FE.requestFullscreen || FE.webkitRequestFullscreen;
    $('#btn-full').hidden = !fs;
    $('#btn-full').onclick = () => document.fullscreenElement || document.webkitFullscreenElement ? (document.exitFullscreen || document.webkitExitFullscreen).call(document) : fs.call(FE);
    $('#btn-reset')?.addEventListener('click', () => {
      S.reset();
      showHome('已重置第 1 天打卡进度');
    });

    if (toastMsg) showToast(toastMsg);
  }

  // ---------- 进关检查 REC.today：已完成的词可跳过 ----------
  function showSkipGate(kind) {
    resetScene(kind + '-gate');
    const isRead = kind === 'read';
    const title = isRead ? '单词跟读' : '看词选中文';
    const todayDone = WORDS.map((w, i) => ({ w, i })).filter(x => REC.today(x.w.w, kind));
    const todo = WORDS.map((w, i) => ({ w, i })).filter(x => !REC.today(x.w.w, kind));

    app.innerHTML = `<div class="page stage-page">
      ${topBarHTML({ title, countText: `今日已完成 ${todayDone.length}/${WORDS.length}` })}
      <main class="stage-main">
        <div class="cm-side">${strawberryHTML()}</div>
        <div class="gate-card pop0">
          <h2>${todo.length ? `有 ${todayDone.length} 个词今天已经完成了！` : '今天 11 个词都已完成！'}</h2>
          <p class="gate-sub">今天在单词练习里答对的词可以直接跳过，没做或答错的照常练习。</p>
          <div class="gate-chips">
            ${WORDS.map(w => {
              const ok = REC.today(w.w, kind);
              return `<span class="chip ${ok ? 'done' : 'todo'}">${ok ? '✓ ' : ''}${w.w}<small>${ok ? '已完成' : '待做'}</small></span>`;
            }).join('')}
          </div>
          <div class="gate-btns">
            ${todo.length
              ? `<button type="button" class="go-btn" id="btn-skip">跳过已完成，做剩下 ${todo.length} 个</button>
                 <button type="button" class="act-btn" id="btn-all">11 个全部再做一遍</button>`
              : `<button type="button" class="go-btn" id="btn-skip">直接去下一关</button>
                 <button type="button" class="act-btn" id="btn-all">再练一遍</button>`}
          </div>
        </div>
      </main>
    </div>`;

    $('#btn-home').onclick = () => showHome();
    $('#btn-skip').onclick = () => {
      ensureAC();
      if (!todo.length) {
        openStage(isRead ? 'see' : 'talk');
      } else if (isRead) {
        startWordRead(todo.map(x => x.i), 0);
      } else {
        startWordSee(todo.map(x => x.i));
      }
    };
    $('#btn-all').onclick = () => {
      ensureAC();
      const allIdx = WORDS.map((_, i) => i);
      if (isRead) startWordRead(allIdx, 0);
      else startWordSee(allIdx);
    };
  }

  // ---------- 通用跟读关引擎（第 1 关单词跟读 / 第 3 关 Let's talk / 第 4 关歌谣） ----------
  function runFollowStage({ stageName, title, mode, items, idx, getItem, onPass, onNextStage, onPrevStage }) {
    resetScene(stageName);
    const myRun = run;
    const live = () => myRun === run;
    const item = getItem(items[idx]);
    const total = items.length;

    let phase = 'idle'; // 'playing' | 'rec' | 'busy' | 'done' | 'quiet' | 'err'
    let curStars = item.prevStars ?? null;
    let curWords = null;
    let ownUrl = null;
    let micFailed = false;
    let autoTimer = 0;

    const clearTimer = () => { clearTimeout(autoTimer); autoTimer = 0; };

    app.innerHTML = `<div class="page stage-page">
      ${topBarHTML({ title, countText: `${idx + 1} / ${total}`, showAuto: true })}
      ${sideArrowsHTML({ prev: true, next: true, prevLabel: '上一个', nextLabel: '下一个' })}
      <main class="stage-main">
        <div class="cm-side">${strawberryHTML()}</div>
        <div class="focus-card ${mode === 'word' ? 'word-card' : 'sent-card'}">
          ${item.todayDone ? '<div class="done-badge">✓ 今日已完成</div>' : ''}
          <div class="pic-box" id="pic-box">${item.picHTML}</div>
          <div class="txt-box" id="txt-box">
            ${item.textHTML}
          </div>
        </div>
      </main>
      <footer class="ctrl-bar">
        <div class="status-row">
          <div id="stars-slot">${starsHTML(curStars)}</div>
          <p class="status-msg" id="status-msg">草莓老师先读两遍</p>
        </div>
        <div class="btn-row">
          <button type="button" class="act-btn" id="btn-listen">${ART.I.spk}<span>重听</span></button>
          <button type="button" class="act-btn" id="btn-redo">${ART.I.redo}<span>重读</span></button>
          <button type="button" class="mic-btn" id="btn-mic" aria-label="话筒录音">${ART.I.mic}</button>
          <button type="button" class="act-btn own-btn" id="btn-own" hidden>${ART.I.tri}<span>听自己</span></button>
          <button type="button" class="next-btn" id="btn-next">${idx < total - 1 ? '下一个' : item.lastBtnLabel}</button>
        </div>
      </footer>
    </div>`;

    const setLit = on => {
      $('#pic-box')?.classList.toggle('lit', !!on);
      $('#txt-box')?.classList.toggle('lit', !!on);
    };

    const paintMissed = ws => {
      curWords = ws || null;
      $$('#txt-box .tap-w').forEach((el, i) => {
        el.classList.toggle('missed', ws?.[i] === -1);
      });
    };

    const setStatus = (msg, stars = curStars) => {
      curStars = stars;
      const ss = $('#stars-slot');
      if (ss) ss.innerHTML = starsHTML(stars);
      const sm = $('#status-msg');
      if (sm) sm.textContent = msg;
    };

    const setMicUI = state => {
      const m = $('#btn-mic');
      if (!m) return;
      m.classList.toggle('rec', state === 'rec');
      m.classList.toggle('ready', state === 'ready');
      m.classList.toggle('busy', state === 'busy');
      m.setAttribute('aria-label', state === 'rec' ? '点一下停止录音' : '点一下开始录音');
      if (state !== 'rec') m.style.removeProperty('--lvl');
    };

    const goNext = (fromManualNext = false) => {
      clearTimer();
      hush();
      MIC.kill();
      if (fromManualNext && (micFailed || micUnavailable || item.todayDone || phase === 'quiet')) {
        onPass(items[idx], null, false);
      }
      if (idx + 1 < total) {
        runFollowStage({ stageName, title, mode, items, idx: idx + 1, getItem, onPass, onNextStage, onPrevStage });
      } else {
        onNextStage();
      }
    };

    const goPrev = () => {
      clearTimer();
      hush();
      MIC.kill();
      if (idx > 0) {
        runFollowStage({ stageName, title, mode, items, idx: idx - 1, getItem, onPass, onNextStage, onPrevStage });
      } else {
        onPrevStage();
      }
    };

    const handleResult = res => {
      if (!live()) return;
      setLit(false);
      setMicUI('idle');
      if (res.dead) return;

      if (res.err) {
        phase = 'err';
        micFailed = true;
        micUnavailable = true;
        setStatus('话筒现在不能用，可点“重听”，再点“下一个”继续', null);
        return;
      }
      micUnavailable = false;

      if (res.url) {
        if (ownUrl) { try { URL.revokeObjectURL(ownUrl); } catch {} }
        ownUrl = res.url;
        ownUrls.push(ownUrl);
        $('#btn-own').hidden = false;
      }

      if (res.quiet) {
        phase = 'quiet';
        // 没录到声音不自动往下走，但“下一个”可手动走
        setStatus('没听到声音，点话筒再读，或点“下一个”', null);
        setMicUI('ready');
        return;
      }

      if (!res.alts) {
        // 浏览器不支持识别但录到了声音：合格，停 1.5 秒自动下一个
        phase = 'done';
        onPass(items[idx], null, true);
        tone('ok');
        setStatus('录好啦！可以听自己读的', null);
        if (S.auto) autoTimer = setTimeout(() => { if (live()) goNext(false); }, 1500);
        return;
      }

      const scored = mode === 'word'
        ? scoreSingleWord(item.target, res.alts, ALL_WORDS)
        : scoreEn(item.target, res.alts);

      paintMissed(mode === 'sentence' ? scored.words : null);

      if (scored.star >= 1) {
        phase = 'done';
        onPass(items[idx], scored.star, true);
        tone('ok');
        const msg = mode === 'word'
          ? (scored.star === 3 ? '听出了这个词，真棒！' : scored.star === 2 ? '听出了这个词！' : '读完啦！想再读点“重读”')
          : `听出了 ${scored.heardCount}/${scored.totalCount} 个词${scored.star === 3 ? '，真棒！' : '！'}`;
        setStatus(msg, scored.star);
        if (S.auto) autoTimer = setTimeout(() => { if (live()) goNext(false); }, 1500);
      } else {
        phase = 'quiet';
        if (mode === 'word') REC.put(item.target, 'A', 'read', false);
        setStatus('没听清，靠近一点再读，或点“下一个”', 0);
        setMicUI('ready');
      }
    };

    const startRec = async () => {
      if (!live()) return;
      if (phase === 'rec') { MIC.stop(); return; }
      clearTimer();
      hush();
      closeGloss();
      paintMissed(null);
      phase = 'rec';
      setLit(true);
      setMicUI('rec');
      setStatus(S.auto ? '轮到你了' : '轮到你了（读完点话筒结束）', null);
      const res = await MIC.hear({
        mode,
        target: item.target,
        auto: S.auto,
        onLevel: v => { $('#btn-mic')?.style.setProperty('--lvl', v.toFixed(2)); },
        onBusy: () => {
          if (!live()) return;
          phase = 'busy';
          setMicUI('busy');
          setStatus('正在听你读的…', null);
        },
        good: alts => mode === 'word'
          ? scoreSingleWord(item.target, alts, ALL_WORDS).star >= 2
          : scoreEn(item.target, alts).star >= 3
      });
      handleResult(res);
    };

    const playTwiceThenRec = async (times = 2, autoOpen = true) => {
      clearTimer();
      MIC.kill();
      closeGloss();
      phase = 'playing';
      setMicUI('idle');
      setStatus(times === 2 ? '草莓老师读两遍' : '再听草莓老师读一遍', curStars);
      for (let k = 0; k < times; k++) {
        if (!live()) return;
        setLit(true);
        const r = await playFile(item.snd);
        if (!live() || r === 'cut') return;
        const sq = playSeq;
        setLit(false);
        if (r === 'blocked') {
          phase = 'idle';
          setMicUI('ready');
          setStatus('点“重听”听草莓读，或点话筒开始读', curStars);
          return;
        }
        if (r === false) break;
        if (k < times - 1) { await wait(550); if (sq !== playSeq) return; }
      }
      if (!live()) return;
      phase = 'idle';
      if (autoOpen && S.auto) {
        startRec();
      } else {
        setMicUI('ready');
        setStatus('轮到你了', curStars);
      }
    };

    // 绑定按钮
    $('#btn-home').onclick = () => showHome();
    $('#arr-prev').onclick = () => goPrev();
    $('#arr-next').onclick = () => goNext(true);
    $('#btn-next').onclick = () => goNext(true);
    $('#btn-listen').onclick = () => { ensureAC(); playTwiceThenRec(1, false); };
    $('#btn-redo').onclick = () => { ensureAC(); startRec(); };
    $('#btn-mic').onclick = () => { ensureAC(); startRec(); };
    $('#btn-own').onclick = async () => {
      if (!ownUrl) return;
      clearTimer();
      MIC.kill();
      const b = $('#btn-own');
      b.classList.add('playing');
      await MIC.playOwn(ownUrl);
      if (live()) b.classList.remove('playing');
    };
    bindAutoSwitch(() => {
      if (!live()) return;
      clearTimer();
      if (S.auto && phase === 'idle') startRec();
    });

    // 暴露给模拟测试用
    activeHandlers = {
      mockHear: text => { clearTimer(); MIC.kill(); hush(); handleResult({ url: null, quiet: false, alts: [text] }); },
      mockQuiet: () => { clearTimer(); MIC.kill(); hush(); handleResult({ url: null, quiet: true, alts: [] }); },
      mockMicFail: () => { clearTimer(); MIC.kill(); hush(); handleResult({ err: 'no-mic' }); }
    };

    // 进题后草莓自动读两遍，然后说“轮到你了”并开话筒
    setTimeout(() => { if (live()) playTwiceThenRec(2, true); }, 250);
  }

  // ---------- 先复习：第一单元 Part C（学后第 3 天），10 句跟读 ----------
  function startReview(pos = 0) {
    runFollowStage({
      stageName: 'rev',
      title: '复习一单元 C',
      mode: 'sentence',
      items: REVIEW_LINES.map((_, i) => i),
      idx: pos,
      getItem: i => {
        const line = REVIEW_LINES[i];
        return {
          target: line.en,
          snd: line.snd,
          todayDone: false,
          prevStars: S.rev[i]?.stars ?? null,
          lastBtnLabel: '去学新单词',
          picHTML: `<img class="scene-svg" style="object-fit:contain" src="做页面/打卡/复习图/${line.pic}.jpg" alt="">`,
          textHTML: `<div class="sent-en">${wrapWords(line.en)}</div>
            <div class="sent-zh">${line.zh}</div>`
        };
      },
      onPass: (i, stars) => {
        const prev = S.rev[i]?.stars ?? 0;
        S.rev[i] = { done: true, stars: stars == null ? (S.rev[i]?.stars ?? null) : Math.max(prev, stars) };
        S.save();
      },
      onNextStage: () => openStage('read'),
      onPrevStage: () => showHome()
    });
  }

  // ---------- 1. 单词跟读（11 词） ----------
  function startWordRead(indices, pos = 0) {
    runFollowStage({
      stageName: 'read',
      title: '单词跟读',
      mode: 'word',
      items: indices,
      idx: pos,
      getItem: wi => {
        const w = WORDS[wi];
        return {
          target: w.w,
          snd: w.snd,
          todayDone: REC.today(w.w, 'read'),
          prevStars: S.read[w.w]?.stars ?? null,
          lastBtnLabel: '去选中文',
          picHTML: wordPicSVG(w),
          textHTML: `<div class="big-word">${w.w}</div>
            <div class="ipa-txt">/${w.py}/</div>
            <div class="cn-txt">${w.pre}<em>${w.pos}</em>${w.full}${w.note}</div>`
        };
      },
      onPass: (wi, stars, recordRec) => {
        const w = WORDS[wi];
        const prev = S.read[w.w]?.stars ?? 0;
        S.read[w.w] = { done: true, stars: stars == null ? (S.read[w.w]?.stars ?? null) : Math.max(prev, stars) };
        S.save();
        if (recordRec) REC.put(w.w, 'A', 'read', true);
      },
      onNextStage: () => openStage('see'),
      onPrevStage: () => startReview(REVIEW_LINES.length - 1)
    });
  }

  // ---------- 2. 看单词选中文（配图 + 4 选项纯中文，答错标出正确的，隔两个再考一次） ----------
  function startWordSee(indices) {
    resetScene('see');
    const myRun = run;
    const live = () => myRun === run;
    let queue = [...indices];
    const seenStack = [];
    const doneSet = new Set();
    const wrongSet = new Set();
    const totalTarget = indices.length;
    let curIdx = -1;
    let locked = false;
    let autoTimer = 0;

    const shuffle = a => {
      const b = [...a];
      for (let i = b.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [b[i], b[j]] = [b[j], b[i]];
      }
      return b;
    };

    function render(isBack = false) {
      clearTimeout(autoTimer);
      hush();
      if (!live()) return;
      if (!queue.length) {
        openStage('talk');
        return;
      }
      if (!isBack && curIdx >= 0) seenStack.push(curIdx);
      curIdx = queue[0];
      locked = false;
      const w = WORDS[curIdx];
      const distractors = shuffle(
        WORDS.map((_, i) => i).filter(i => i !== curIdx && WORDS[i].full !== w.full)
      ).slice(0, 3);
      const opts = shuffle([curIdx, ...distractors]);

      app.innerHTML = `<div class="page stage-page">
        ${topBarHTML({ title: '看词选中文', countText: `${doneSet.size}/${totalTarget}` })}
        ${sideArrowsHTML({ prev: true, next: true, prevLabel: '上一题', nextLabel: '下一题' })}
        <main class="stage-main">
          <div class="cm-side">${strawberryHTML()}</div>
          <div class="see-card">
            ${REC.today(w.w, 'see') ? '<div class="done-badge">✓ 今日已完成</div>' : ''}
            <div class="see-head" id="see-head">
              <div class="see-pic" id="pic-box">${wordPicSVG(w)}</div>
              <div class="see-word-box" id="txt-box">
                <div class="big-word">${w.w}</div>
                <div class="ipa-txt">/${w.py}/</div>
                <button type="button" class="mini-spk" id="btn-word-snd" aria-label="听这个词">${ART.I.spk}<span>听读音</span></button>
              </div>
            </div>
            <div class="opt-grid" role="group" aria-label="选出正确的中文意思">
              ${opts.map(oi => `<button type="button" class="opt-btn" data-o="${oi}">${WORDS[oi].full}</button>`).join('')}
            </div>
          </div>
        </main>
        <footer class="ctrl-bar see-bar">
          <p class="status-msg" id="see-msg">看看单词和图，选出正确的中文意思</p>
          <div class="btn-row">
            <button type="button" class="act-btn" id="btn-idk">不会</button>
            <button type="button" class="next-btn" id="btn-see-next">${queue.length <= 1 ? '去读课文' : '下一个'}</button>
          </div>
        </footer>
      </div>`;

      const speakWord = async () => {
        $('#pic-box')?.classList.add('lit');
        $('#txt-box')?.classList.add('lit');
        await playFile(w.snd);
        if (live()) {
          $('#pic-box')?.classList.remove('lit');
          $('#txt-box')?.classList.remove('lit');
        }
      };

      $('#btn-home').onclick = () => showHome();
      $('#btn-word-snd').onclick = () => { ensureAC(); speakWord(); };

      const moveForward = () => {
        clearTimeout(autoTimer);
        if (!locked) {
          // 没答就点跳过：如果是今日已完成就直接移除，否则排到队尾过会儿再出
          const x = queue.shift();
          if (REC.today(WORDS[x].w, 'see')) {
            doneSet.add(x);
          } else {
            queue.push(x);
          }
        }
        render(false);
      };

      $('#arr-next').onclick = moveForward;
      $('#btn-see-next').onclick = moveForward;
      $('#arr-prev').onclick = () => {
        clearTimeout(autoTimer);
        if (!seenStack.length) { showHome(); return; }
        const prevIdx = seenStack.pop();
        queue = [prevIdx, ...queue.filter(x => x !== prevIdx)];
        doneSet.delete(prevIdx);
        curIdx = -1;
        render(true);
      };

      const idkBtn = $('#btn-idk');
      idkBtn.onclick = () => {
        if (locked) return;
        ensureAC();
        clearTimeout(autoTimer);
        autoTimer = 0;
        hush();
        locked = true;
        idkBtn.disabled = true;
        const rightBtn = $(`.opt-btn[data-o="${curIdx}"]`);
        rightBtn?.classList.add('ok');
        $$('.opt-btn').forEach(x => { x.disabled = true; });

        REC.put(w.w, 'A', 'see', false, !wrongSet.has(curIdx));
        queue.shift();
        wrongSet.add(curIdx);
        queue.splice(Math.min(2, queue.length), 0, curIdx);
        tone('no');
        $('#see-msg').textContent = `正确答案是“${w.full}”，隔两个再考一次`;
        speakWord();
        $('.step-cnt').textContent = `${doneSet.size}/${totalTarget}`;
        $('#btn-see-next').textContent = queue.length ? '下一个' : '去读课文';
      };

      $$('.opt-btn').forEach(btn => {
        btn.onclick = () => {
          if (locked) return;
          ensureAC();
          locked = true;
          idkBtn.disabled = true;
          const pick = +btn.dataset.o;
          const ok = pick === curIdx;
          btn.classList.add(ok ? 'ok' : 'no');
          const rightBtn = $(`.opt-btn[data-o="${curIdx}"]`);
          rightBtn?.classList.add('ok');
          $$('.opt-btn').forEach(x => { x.disabled = true; });

          REC.put(w.w, 'A', 'see', ok, !wrongSet.has(curIdx));
          queue.shift();
          if (ok) {
            doneSet.add(curIdx);
            S.see[w.w] = { done: true };
            S.save();
            tone('ok');
            $('#see-msg').textContent = `答对啦！${w.w} 是“${w.full}”`;
            speakWord();
            autoTimer = setTimeout(() => { if (live()) render(false); }, 1500);
          } else {
            wrongSet.add(curIdx);
            // 答错隔两个再考一次
            queue.splice(Math.min(2, queue.length), 0, curIdx);
            tone('no');
            $('#see-msg').textContent = `正确答案是“${w.full}”，隔两个再考一次`;
            speakWord();
          }
          $('.step-cnt').textContent = `${doneSet.size}/${totalTarget}`;
          $('#btn-see-next').textContent = queue.length ? '下一个' : '去读课文';
        };
      });

      // 进题自动读一遍词
      setTimeout(() => { if (live() && !locked) speakWord(); }, 220);
    }

    render(false);
  }

  // ---------- 3. 第 16 页 Let's talk（7 句，听一句读一句） ----------
  function startTalk(pos = 0) {
    const indices = TALK_LINES.map((_, i) => i);
    runFollowStage({
      stageName: 'talk',
      title: "Let's talk",
      mode: 'sentence',
      items: indices,
      idx: pos,
      getItem: i => {
        const line = TALK_LINES[i];
        return {
          target: line.en,
          snd: line.snd,
          todayDone: false,
          prevStars: S.talk[i]?.stars ?? null,
          lastBtnLabel: '去读歌谣',
          picHTML: scenePicSVG(line.art, line.ring),
          textHTML: `<div class="sent-en">${wrapWords(line.en)}</div>
            <div class="sent-zh">${line.zh}</div>`
        };
      },
      onPass: (i, stars) => {
        const prev = S.talk[i]?.stars ?? 0;
        S.talk[i] = { done: true, stars: stars == null ? (S.talk[i]?.stars ?? null) : Math.max(prev, stars) };
        S.save();
      },
      onNextStage: () => openStage('chant'),
      onPrevStage: () => openStage('see')
    });
  }

  // ---------- 4. 第 15 页歌谣（6 句，听一句读一句） ----------
  function startChant(pos = 0) {
    const indices = CHANT_LINES.map((_, i) => i);
    runFollowStage({
      stageName: 'chant',
      title: '歌谣 · 第 15 页',
      mode: 'sentence',
      items: indices,
      idx: pos,
      getItem: i => {
        const line = CHANT_LINES[i];
        return {
          target: line.en,
          snd: line.snd,
          todayDone: false,
          prevStars: S.chant[i]?.stars ?? null,
          lastBtnLabel: '去说一说',
          picHTML: scenePicSVG('art-kids', null),
          textHTML: `<div class="sent-en">${wrapWords(line.en)}</div>
            <div class="sent-zh">${line.zh}</div>`
        };
      },
      onPass: (i, stars) => {
        const prev = S.chant[i]?.stars ?? 0;
        S.chant[i] = { done: true, stars: stars == null ? (S.chant[i]?.stars ?? null) : Math.max(prev, stars) };
        S.save();
      },
      onNextStage: () => openStage('chat'),
      onPrevStage: () => startTalk(TALK_LINES.length - 1)
    });
  }

  // ---------- 5. 说一说（草莓问 Do you like dogs?，答什么都算完成） ----------
  function startChat() {
    resetScene('chat');
    const myRun = run;
    const live = () => myRun === run;
    let phase = 'idle';
    let ownUrl = null;
    let autoTimer = 0;

    app.innerHTML = `<div class="page stage-page">
      ${topBarHTML({ title: '说一说', countText: '1 / 1', showAuto: true })}
      ${sideArrowsHTML({ prev: true, next: true, prevLabel: '回到歌谣', nextLabel: '去盖章' })}
      <main class="stage-main">
        <div class="cm-side">${strawberryHTML()}</div>
        <div class="focus-card chat-card">
          <div class="pic-box" id="pic-box">
            <svg class="pic-svg" viewBox="360 270 460 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="#art-d1"/></svg>
          </div>
          <div class="txt-box" id="txt-box">
            <div class="ask-tag">草莓问你</div>
            <div class="sent-en">${wrapWords(CHAT_ITEM.en)}</div>
            <div class="sent-zh">${CHAT_ITEM.zh}</div>
          </div>
          <div class="hint-row" aria-label="回答提示">
            <span class="hint-label">可以这样答：</span>
            ${CHAT_ITEM.hints.map((h, i) => `<button type="button" class="hint-chip" data-h="${i}"><b>${h.en}</b><small>${h.zh}</small></button>`).join('')}
          </div>
        </div>
      </main>
      <footer class="ctrl-bar">
        <div class="status-row">
          <div id="stars-slot">${starsHTML(S.chat ? 3 : null)}</div>
          <p class="status-msg" id="status-msg">听草莓问你，用英语回答吧（答什么都算完成）</p>
        </div>
        <div class="btn-row">
          <button type="button" class="act-btn" id="btn-listen">${ART.I.spk}<span>重听</span></button>
          <button type="button" class="act-btn" id="btn-redo">${ART.I.redo}<span>重读</span></button>
          <button type="button" class="mic-btn" id="btn-mic" aria-label="话筒录音">${ART.I.mic}</button>
          <button type="button" class="act-btn own-btn" id="btn-own" hidden>${ART.I.tri}<span>听自己</span></button>
          <button type="button" class="next-btn" id="btn-next">${allDone() || S.chat ? '去盖章' : '回答好了'}</button>
        </div>
      </footer>
    </div>`;

    const setLit = on => {
      $('#pic-box')?.classList.toggle('lit', !!on);
      $('#txt-box')?.classList.toggle('lit', !!on);
    };
    const setMicUI = st => {
      const m = $('#btn-mic');
      if (!m) return;
      m.classList.toggle('rec', st === 'rec');
      m.classList.toggle('ready', st === 'ready');
      m.classList.toggle('busy', st === 'busy');
      if (st !== 'rec') m.style.removeProperty('--lvl');
    };
    const finishChat = (msg, autoGo) => {
      S.chat = true;
      S.save();
      $('#stars-slot').innerHTML = starsHTML(3);
      $('#status-msg').textContent = msg;
      $('#btn-next').textContent = allDone() ? '去盖章' : '回首页';
      tone('ok');
      if (autoGo && S.auto) {
        autoTimer = setTimeout(() => {
          if (live()) openStage(allDone() ? 'pass' : 'home');
        }, 1500);
      }
    };

    const handleRes = res => {
      if (!live()) return;
      setLit(false);
      setMicUI('idle');
      if (res.dead) return;
      if (res.err) {
        phase = 'err';
        $('#status-msg').textContent = '话筒现在不能用，心里回答后点“回答好了”就能继续';
        return;
      }
      if (res.url) {
        if (ownUrl) { try { URL.revokeObjectURL(ownUrl); } catch {} }
        ownUrl = res.url;
        ownUrls.push(ownUrl);
        $('#btn-own').hidden = false;
      }
      if (res.quiet) {
        phase = 'quiet';
        $('#status-msg').textContent = '没听到声音，点话筒再答，或点“回答好了”';
        setMicUI('ready');
        return;
      }
      phase = 'done';
      finishChat('说得真好！回答完成！', true);
    };

    const startRec = async () => {
      if (!live()) return;
      if (phase === 'rec') { MIC.stop(); return; }
      clearTimeout(autoTimer);
      hush();
      closeGloss();
      phase = 'rec';
      setLit(true);
      setMicUI('rec');
      $('#status-msg').textContent = '轮到你了，说说你喜不喜欢小狗吧';
      const res = await MIC.hear({
        mode: 'chat',
        target: 'Yes, I do.',
        auto: S.auto,
        onLevel: v => { $('#btn-mic')?.style.setProperty('--lvl', v.toFixed(2)); },
        onBusy: () => {
          if (!live()) return;
          phase = 'busy';
          setMicUI('busy');
          $('#status-msg').textContent = '正在听你回答…';
        },
        good: alts => alts.some(a => a.trim().length > 1)
      });
      handleRes(res);
    };

    const askQuestion = async (autoOpen = true) => {
      clearTimeout(autoTimer);
      MIC.kill();
      phase = 'playing';
      setMicUI('idle');
      setLit(true);
      const r = await playFile(CHAT_ITEM.snd);
      if (r === 'cut') return;
      if (!live()) return;
      setLit(false);
      phase = 'idle';
      if (r === 'blocked') {
        setMicUI('ready');
        $('#status-msg').textContent = '点“重听”听草莓提问，或点话筒直接回答';
        return;
      }
      if (autoOpen && S.auto) startRec();
      else {
        setMicUI('ready');
        $('#status-msg').textContent = '轮到你了';
      }
    };

    const goNext = () => {
      clearTimeout(autoTimer);
      hush();
      MIC.kill();
      S.chat = true;
      S.save();
      openStage(allDone() ? 'pass' : 'home');
    };

    $('#btn-home').onclick = () => showHome();
    $('#arr-prev').onclick = () => startChant(CHANT_LINES.length - 1);
    $('#arr-next').onclick = goNext;
    $('#btn-next').onclick = goNext;
    $('#btn-listen').onclick = () => { ensureAC(); askQuestion(false); };
    $('#btn-redo').onclick = () => { ensureAC(); startRec(); };
    $('#btn-mic').onclick = () => { ensureAC(); startRec(); };
    $('#btn-own').onclick = async () => {
      if (!ownUrl) return;
      clearTimeout(autoTimer);
      MIC.kill();
      await MIC.playOwn(ownUrl);
    };
    $$('.hint-chip').forEach(b => {
      b.onclick = () => {
        ensureAC();
        const h = CHAT_ITEM.hints[+b.dataset.h];
        if (h.snd) playFile(h.snd);
      };
    });
    bindAutoSwitch(() => {
      if (live() && S.auto && phase === 'idle') startRec();
    });

    activeHandlers = {
      mockHear: text => { clearTimeout(autoTimer); MIC.kill(); hush(); handleRes({ url: null, quiet: false, alts: [text] }); },
      mockQuiet: () => { clearTimeout(autoTimer); MIC.kill(); hush(); handleRes({ url: null, quiet: true, alts: [] }); },
      mockMicFail: () => { clearTimeout(autoTimer); MIC.kill(); hush(); handleRes({ err: 'no-mic' }); }
    };

    setTimeout(() => { if (live()) askQuestion(true); }, 250);
  }

  // ---------- 6. 护照盖章（全部完成才能盖，结尾写“看完啦！”，不显示分数） ----------
  function showPassport() {
    if (!S.stamp && !allDone()) {
      showHome('还没有全部做完，全部做完就能盖章！');
      return;
    }
    resetScene('pass');
    const had = S.stamp;

    const miniStamps = STOPS.map((s, i) => {
      const on = i === 0;
      return `<div class="mini-st${on ? ' on' : ''}${on && had ? ' sealed' : ''}">
        <span class="mini-no">${i + 1}</span>
        <svg viewBox="-110 -170 220 180" aria-hidden="true">${ART.M[s[0]]()}</svg>
      </div>`;
    }).join('');

    app.innerHTML = `<div class="page pass-page">
      ${topBarHTML({ title: had ? '今天的章盖好了' : '全部做完啦！点印章或拖到圆圈里盖章' })}
      ${sideArrowsHTML({ prev: true, next: false, prevLabel: '回到说一说' })}
      <main class="pass-main">
        <div class="passport-book">
          <div class="pass-left">
            <div class="pass-title">PASSPORT</div>
            <div class="pass-id">
              <div class="pass-photo">${strawberryHTML('238 60 372 415', 'cm')}</div>
              <div class="pass-meta">
                <small>Teacher</small><b>Caomei 草莓</b>
                <small>Unit 2</small><b>Day 1</b>
              </div>
            </div>
            <div class="pass-note">一周 7 个章，每天一个</div>
            <div class="mini-grid">${miniStamps}</div>
          </div>
          <div class="pass-right">
            <div class="stamp-target" id="stamp-target">
              <div class="stamp-hint" id="stamp-hint"${had ? ' hidden' : ''}>今天的章<br>盖在这里</div>
              <svg class="stamp-mark${had ? ' on' : ''}" id="stamp-mark" viewBox="-130 -130 260 260" aria-label="宠物公园印章">
                <g transform="rotate(-12)" fill="none" stroke="#c0392b">
                  <circle r="114" stroke-width="8"/>
                  <circle r="100" stroke-width="3"/>
                  <path d="M-96 -34H96M-96 42H96" stroke-width="3"/>
                  <g stroke="none" fill="#c0392b" text-anchor="middle" font-weight="700">
                    <text y="-50" font-size="22" font-family="Andika,system-ui">Unit 2 · Day 1</text>
                    <text y="18" font-size="40" font-family="Andika,system-ui">PET PARK</text>
                    <text y="76" font-size="25">宠物公园</text>
                  </g>
                </g>
              </svg>
            </div>
            <button type="button" class="stamp-handle${had ? ' done' : ' pls'}" id="stamp-btn" aria-label="盖章">
              <svg viewBox="0 0 170 220" aria-hidden="true">
                ${ART.o('M66 86H104V140H66Z', '#c98a4b')}
                ${ART.c(85, 50, 46, '#c98a4b', 5)}
                ${ART.l('M58 34Q68 20 86 20', 7, '#e8b57c')}
                ${ART.o('M22 140H148Q156 140 156 150V184H14V150Q14 140 22 140Z', '#e0704f', 5)}
                ${ART.o('M22 184H148V200H22Z', '#c0392b', 5)}
              </svg>
              <span>${had ? '已盖章' : '点我盖章'}</span>
            </button>
          </div>
        </div>
        <div class="finish-banner" id="finish-banner"${had ? '' : ' hidden'}>
          <div class="finish-txt">看完啦！</div>
          <button type="button" class="go-btn" id="btn-back-home">回到首页</button>
        </div>
      </main>
    </div>`;

    $('#btn-home').onclick = () => showHome();
    $('#arr-prev').onclick = () => openStage('chat');
    $('#btn-back-home').onclick = () => showHome();

    const stampBtn = $('#stamp-btn');
    const targetEl = $('#stamp-target');
    let stamped = had;

    const doStamp = () => {
      if (stamped) return;
      stamped = true;
      ensureAC();
      S.stamp = true;
      S.save();
      tone('stamp');
      $('#stamp-hint').hidden = true;
      $('#stamp-mark').classList.add('on');
      stampBtn.classList.remove('pls');
      stampBtn.classList.add('done');
      $('span', stampBtn).textContent = '已盖章';
      $('.mini-st.on')?.classList.add('sealed');
      $('.stage-pill').textContent = '今天的章盖好了';
      $('#finish-banner').hidden = false;
    };

    // 支持直接点击、键盘 Enter/Space，以及拖动印章到目标圆圈
    let drag = null;
    stampBtn.onpointerdown = e => {
      if (stamped) return;
      drag = { x: e.clientX, y: e.clientY, moved: 0 };
      stampBtn.setPointerCapture(e.pointerId);
      stampBtn.classList.remove('pls');
      stampBtn.style.transition = 'none';
    };
    stampBtn.onpointermove = e => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.moved = Math.max(drag.moved, Math.hypot(dx, dy));
      stampBtn.style.transform = `translate(${dx}px, ${dy}px)`;
    };
    const endDrag = e => {
      if (!drag) return;
      const moved = drag.moved;
      drag = null;
      stampBtn.style.transition = '';
      stampBtn.style.transform = '';
      if (moved < 10) { doStamp(); return; }
      const r1 = stampBtn.getBoundingClientRect();
      const r2 = targetEl.getBoundingClientRect();
      const cx1 = r1.left + r1.width / 2, cy1 = r1.top + r1.height / 2;
      const cx2 = r2.left + r2.width / 2, cy2 = r2.top + r2.height / 2;
      if (Math.hypot(cx1 - cx2, cy1 - cy2) < Math.max(r2.width, 160)) {
        doStamp();
      } else {
        stampBtn.classList.add('pls');
      }
    };
    stampBtn.onpointerup = endDrag;
    stampBtn.onpointercancel = endDrag;
    stampBtn.onkeydown = e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); doStamp(); }
    };
    targetEl.onclick = () => { if (!stamped) doStamp(); };
  }

  // ---------- 入口路由 ----------
  function openStage(name, idx) {
    if (name === 'home') return showHome();
    if (name === 'rev') {
      const firstUndone = REVIEW_LINES.findIndex((_, i) => !S.rev[i]?.done);
      return startReview(idx ?? (firstUndone >= 0 ? firstUndone : 0));
    }
    if (name === 'read') {
      const anyToday = WORDS.some(w => REC.today(w.w, 'read'));
      if (anyToday && idx === undefined) return showSkipGate('read');
      const firstUndone = WORDS.findIndex(w => !isReadDone(w.w));
      return startWordRead(WORDS.map((_, i) => i), idx ?? (firstUndone >= 0 ? firstUndone : 0));
    }
    if (name === 'see') {
      const anyToday = WORDS.some(w => REC.today(w.w, 'see'));
      if (anyToday && idx === undefined) return showSkipGate('see');
      const undone = WORDS.map((_, i) => i).filter(i => !isSeeDone(WORDS[i].w));
      return startWordSee(undone.length ? undone : WORDS.map((_, i) => i));
    }
    if (name === 'talk') {
      const firstUndone = TALK_LINES.findIndex((_, i) => !S.talk[i]?.done);
      return startTalk(idx ?? (firstUndone >= 0 ? firstUndone : 0));
    }
    if (name === 'chant') {
      const firstUndone = CHANT_LINES.findIndex((_, i) => !S.chant[i]?.done);
      return startChant(idx ?? (firstUndone >= 0 ? firstUndone : 0));
    }
    if (name === 'chat') return startChat();
    if (name === 'pass') return showPassport();
    showHome();
  }

  // 供负责人验收与自动化验证的辅助接口
  window.DAKA = {
    state: () => S,
    allDone,
    open: openStage,
    mockHear: txt => activeHandlers?.mockHear?.(txt),
    mockQuiet: () => activeHandlers?.mockQuiet?.(),
    mockMicFail: () => activeHandlers?.mockMicFail?.()
  };

  // 初始化
  injectArtDefs();
  const q = new URLSearchParams(location.search);
  const s = q.get('s');
  const n = q.get('n');
  openStage(s || 'home', n !== null ? +n : undefined);
})();
