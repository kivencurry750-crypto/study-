// 第二单元打卡第 2～7 天通用逻辑（按 DAYS[DAY].steps 走，沿用第 1 天界面、草莓老师与共用 REC）
(() => {
  const $ = (s, e = document) => e.querySelector(s);
  const $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const app = $('#app');

  const DAY = Number(window.DAY) || 2;
  const DAY_IDX = Math.max(0, Math.min(STOPS.length - 1, DAY - 1));
  const CFG = DAYS[String(DAY)];
  const STORE_KEY = 'en-daka-u2-' + DAY;
  const U1B_REC_KEY = 'en-rec-u1b';
  const RECITE_REC_KEY = 'en-rec-recite';
  const U1A_LIST = typeof U1A_WORDS !== 'undefined' ? U1A_WORDS : [];
  const U1A_WORD_MAP = Object.fromEntries(U1A_LIST.map(w => [w.w, w]));
  const U1_WORD_MAP = Object.fromEntries([...U1_WORDS, ...U1A_LIST].map(w => [w.w, w]));
  const isU1WordSrc = src => src === 'U1A' || src === 'U1B';
  const hasWordPic = w => !!(w && typeof WPIC !== 'undefined' && WPIC[w.w]);
  const ALL_WORDS = [...U2_WORDS.map(x => x.w), ...SPELL_WORDS.map(x => x.w)];
  const PAD_URL = '整词_打卡/_垫.wav';

  const imgHTML = src =>
    `<img class="scene-svg" style="object-fit:cover" src="${src}" alt="" onerror="this.hidden=true;this.parentElement&&this.parentElement.classList.add('pic-miss')">`;

  // 第一单元 A/B 错词记录（不写进 REC，另存 en-rec-u1b，保留大小写；旧记录无 k 按 sp2）
  const U1B_REC = {
    load() {
      try {
        const d = JSON.parse(localStorage.getItem(U1B_REC_KEY) || '{}');
        return d && typeof d === 'object' ? d : {};
      } catch { return {}; }
    },
    save(d) {
      try { localStorage.setItem(U1B_REC_KEY, JSON.stringify(d)); } catch {}
    },
    markBad(word, k = 'sp2') {
      const d = this.load();
      d[word] = { bad: 1, bd: REC.day(), k };
      this.save(d);
    },
    clearIfDue(word) {
      const d = this.load();
      const o = d[word];
      if (o && o.bad && o.bd !== REC.day()) {
        o.bad = 0;
        this.save(d);
      }
    }
  };

  // 背诵还不会的句子记录（en-rec-recite：{文段:{句号:日期}}，跨天背出才清掉）
  const RECITE_REC = {
    load() {
      try {
        const d = JSON.parse(localStorage.getItem(RECITE_REC_KEY) || '{}');
        return d && typeof d === 'object' ? d : {};
      } catch { return {}; }
    },
    save(d) {
      try { localStorage.setItem(RECITE_REC_KEY, JSON.stringify(d)); } catch {}
    },
    markBad(seg, idx) {
      if (!seg) return;
      const d = this.load();
      if (!d[seg] || typeof d[seg] !== 'object') d[seg] = {};
      d[seg][String(idx)] = REC.day();
      this.save(d);
    },
    clearIfDue(seg, idx) {
      if (!seg) return;
      const d = this.load();
      const s = d[seg];
      if (s && s[String(idx)] && s[String(idx)] !== REC.day()) {
        delete s[String(idx)];
        if (!Object.keys(s).length) delete d[seg];
        this.save(d);
      }
    },
    getDueIndices(seg, total) {
      if (!seg) return [];
      const s = this.load()[seg];
      if (!s || typeof s !== 'object') return [];
      const today = REC.day();
      return Object.keys(s)
        .filter(k => s[k] && s[k] !== today)
        .map(k => +k)
        .filter(i => Number.isInteger(i) && i >= 0 && i < total)
        .sort((a, b) => a - b);
    }
  };

  // 背诵判分：人名、地名不计入，认出 60% 以上算背出来
  const RECITE_SKIP = new Set([
    'zhang', 'peng', 'amy', 'green', 'shandong', 'china', 'uk', 'usa',
    'canada', 'thailand', 'russia', 'henan', 'john', 'linlin', 'mary',
    'malee', 'mike', 'jake', 'dave', 'lin', 'white', 'beaver', 'zoom', 'zip', 'ra'
  ]);
  function stripProperNouns(sentence) {
    const kept = String(sentence || '').trim().split(/\s+/).filter(w => {
      const ts = toks(w);
      return ts.length > 0 && !ts.every(t => RECITE_SKIP.has(t));
    });
    return kept.length ? kept.join(' ') : String(sentence || '');
  }
  function scoreRecite(target, alts) {
    const sc = scoreEn(stripProperNouns(target), alts);
    return { ...sc, ok: sc.p >= 0.6 };
  }
  function firstTwoWords(en) {
    const ws = String(en || '').trim().split(/\s+/).filter(Boolean);
    return ws.length <= 2 ? ws.join(' ') : ws.slice(0, 2).join(' ') + ' ...';
  }

  const REC_KIND = { wread: 'read', wsee: 'see', whear: 'hear', sp1: 'sp1', sp2: 'sp2' };

  const CHAT_PICS = {
    2: '<svg class="pic-svg" viewBox="360 270 460 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="#art-d1"/></svg>',
    3: imgHTML('做页面/打卡/课文图/btalk05.jpg'),
    4: imgHTML('做页面/打卡/课文图/cmap08.jpg'),
    5: imgHTML('做页面/打卡/课文图/btalk01.jpg'),
    6: imgHTML('做页面/打卡/课文图/cmap01.jpg'),
    7: imgHTML('做页面/打卡/课文图/cmap06.jpg')
  };

  // 额外步骤图标（与 ART.step 同风格）
  const EXTRA_ICON = {
    hear: '<svg viewBox="0 0 46 46" aria-hidden="true">' +
      ART.o('M7 18h8L26 9v28L15 28H7Z', '#7db6d6', 3) +
      ART.l('M32 16q6 7 0 14M37 11q9 12 0 24', 3.5) + '</svg>',
    sp: '<svg viewBox="0 0 46 46" aria-hidden="true">' +
      ART.o('M5 10H22V27H5Z', '#fff1cf', 3) +
      ART.o('M24 19H41V36H24Z', '#f7b3cc', 3) +
      '<text x="13.5" y="23" text-anchor="middle" font-family="Avenir Next,Arial,sans-serif" font-weight="800" font-size="13" fill="#5a3d28">A</text>' +
      '<text x="32.5" y="32" text-anchor="middle" font-family="Avenir Next,Arial,sans-serif" font-weight="800" font-size="13" fill="#5a3d28">B</text></svg>'
  };

  function stepIcon(st) {
    if (st.kind === 'err') return ART.step.rev;
    if (st.kind === 'wread') return ART.step.read;
    if (st.kind === 'wsee') return ART.step.see;
    if (st.kind === 'whear') return EXTRA_ICON.hear;
    if (st.kind === 'sp1' || st.kind === 'sp2') return EXTRA_ICON.sp;
    if (st.kind === 'spell') return ART.step.chant;
    if (st.kind === 'recite') return ART.step.talk;
    if (st.kind === 'follow') {
      if (st.src === 'REVIEW' || st.src === 'c1b' || st.src === 'c1c') return ART.step.rev;
      if (st.src === 'bsong' || st.src === 'CHANT' || st.src === 'ls1') return ART.step.chant;
      return ART.step.talk;
    }
    return ART.step.chat;
  }

  // ---------- 本地进度存储（独立 key en-daka-u2-N） ----------
  const S = (() => {
    let d = {};
    try { d = JSON.parse(localStorage.getItem(STORE_KEY) || '{}') || {}; } catch {}
    const state = {
      step: d.step && typeof d.step === 'object' ? d.step : {},
      err: d.err && typeof d.err === 'object' ? d.err : {},
      errItems: Array.isArray(d.errItems) ? d.errItems : [],
      miss: d.miss && typeof d.miss === 'object' ? d.miss : {},
      chat: !!d.chat,
      stamp: !!d.stamp,
      auto: d.auto !== false
    };
    state.save = () => {
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify({
          step: state.step,
          err: state.err,
          errItems: state.errItems,
          miss: state.miss,
          chat: state.chat,
          stamp: state.stamp,
          auto: state.auto
        }));
      } catch {}
    };
    state.reset = () => {
      state.step = {};
      state.err = {};
      state.errItems = [];
      state.miss = {};
      state.chat = false;
      state.stamp = false;
      state.save();
    };
    return state;
  })();

  function setStepItem(stepKey, itemKey, val) {
    if (!S.step[stepKey] || typeof S.step[stepKey] !== 'object') S.step[stepKey] = {};
    S.step[stepKey][itemKey] = val;
    S.save();
  }

  function addStepMiss(stepKey, word) {
    if (!word) return;
    const arr = Array.isArray(S.miss[stepKey]) ? S.miss[stepKey] : (S.miss[stepKey] = []);
    if (!arr.includes(word)) {
      arr.push(word);
      S.save();
    }
  }

  function getStepMiss(st) {
    const arr = Array.isArray(S.miss[st.key]) ? S.miss[st.key] : [];
    if (!arr.length) return [];
    const list = getWordList(st.src);
    const byW = new Map(list.map(w => [w.w, w]));
    return arr.map(w => byW.get(w)).filter(Boolean);
  }

  function addReciteMiss(stepKey, lineIdx) {
    if (!Number.isInteger(lineIdx)) return;
    const arr = Array.isArray(S.miss[stepKey]) ? S.miss[stepKey] : (S.miss[stepKey] = []);
    if (!arr.includes(lineIdx)) {
      arr.push(lineIdx);
      S.save();
    }
  }

  function getReciteMiss(st) {
    const arr = Array.isArray(S.miss[st.key]) ? S.miss[st.key] : [];
    if (!arr.length) return [];
    const list = getStepLines(st);
    return arr
      .filter(i => Number.isInteger(i) && i >= 0 && i < list.length)
      .map(i => ({ i, line: list[i] }));
  }

  // ---------- 错词再考：REC.bad(词) 与一单元 A/B 错词，bd 不是今天，合计最多 3 个（二单元优先） ----------
  function findDueBadWords() {
    const today = REC.day();
    const out = [];
    const kinds = ['sp2', 'sp1', 'hear', 'see', 'read', 'sp3'];
    for (const w of U2_WORDS) {
      if (!REC.bad(w.w)) continue;
      let foundK = null, origK = null;
      for (const k of kinds) {
        const o = REC.get(w.w, k);
        if (o && o.bad && o.bd !== today) {
          origK = k;
          foundK = k === 'sp3' ? 'sp2' : k;
          break;
        }
      }
      if (foundK) {
        out.push({ w: w.w, k: foundK, origK });
        if (out.length >= 3) break;
      }
    }
    if (out.length < 3) {
      const u1b = U1B_REC.load();
      for (const [list, src] of [[U1_WORDS, 'U1B'], [U1A_LIST, 'U1A']]) {
        for (const w of list) {
          const o = u1b[w.w];
          if (o && o.bad && o.bd !== today) {
            const k = o.k === 'hear' ? 'hear' : 'sp2';
            out.push({ w: w.w, k, origK: k, src });
            if (out.length >= 3) break;
          }
        }
        if (out.length >= 3) break;
      }
    }
    return out;
  }

  function getErrItems() {
    if (S.errItems.length) return S.errItems;
    return findDueBadWords();
  }

  const errKeyOf = it => (it.src === 'U1B' || it.src === 'U1A' ? it.src.toLowerCase() + ':' : '') + it.w + ':' + it.k;
  const errDoneCount = () => {
    const items = getErrItems();
    return items.filter(it => !!S.err[errKeyOf(it)]?.done).length;
  };

  // ---------- 数据与进度查询 ----------
  function getWordList(src) {
    if (src === 'A') return U2_WORDS_A;
    if (src === 'B') return U2_WORDS_B;
    if (src === 'U1B') return U1_WORDS;
    if (src === 'U1A') return U1A_LIST;
    return [];
  }

  function getFollowList(src) {
    if (src === 'TALK') return TALK_LINES;
    if (src === 'CHANT') return CHANT_LINES;
    if (src === 'REVIEW') return REVIEW_LINES;
    if (typeof S1 !== 'undefined' && S1[src]) return S1[src];
    return SENTS[src] || [];
  }

  function getStepLines(st) {
    const list = getFollowList(st.src);
    return st.limit ? list.slice(0, st.limit) : list;
  }

  function linePicHTML(src, line) {
    if (src === 'TALK') return scenePicSVG(line.art, line.ring);
    if (src === 'CHANT') return scenePicSVG('art-kids', null);
    if (src === 'REVIEW') return imgHTML(`做页面/打卡/复习图/${line.pic}.jpg`);
    return line.pic ? imgHTML(line.pic) : '';
  }

  function stepTotal(st) {
    if (st.kind === 'wread' || st.kind === 'wsee' || st.kind === 'whear' || st.kind === 'sp1' || st.kind === 'sp2') {
      return getWordList(st.src).length;
    }
    if (st.kind === 'follow' || st.kind === 'recite') return getStepLines(st).length;
    if (st.kind === 'spell') return SPELL_WORDS.length + (SENTS.spell ? SENTS.spell.length : 0);
    return 1;
  }

  function stepUnit(st) {
    if (st.kind === 'follow' || st.kind === 'recite') return '句';
    if (st.kind === 'spell') return '项';
    if (st.kind === 'chat') return '题';
    return '词';
  }

  function isWordDone(st, w) {
    const rk = REC_KIND[st.kind];
    const doneToday = !isU1WordSrc(st.src) && rk && REC.today(w.w, rk);
    return !!S.step[st.key]?.[w.w]?.done || !!doneToday;
  }

  function stepDoneCount(st) {
    if (st.kind === 'wread' || st.kind === 'wsee' || st.kind === 'whear' || st.kind === 'sp1' || st.kind === 'sp2') {
      return getWordList(st.src).filter(w => isWordDone(st, w)).length;
    }
    const tot = stepTotal(st);
    let n = 0;
    for (let i = 0; i < tot; i++) {
      if (S.step[st.key]?.[i]?.done) n++;
    }
    return n;
  }

  function todayStepKeys() {
    const keys = [];
    if (getErrItems().length) keys.push('err');
    for (const st of CFG.steps) keys.push(st.key);
    keys.push('chat');
    return keys;
  }

  function findStep(key) {
    return CFG.steps.find(s => s.key === key) || null;
  }

  function nextStepKey(curKey) {
    const keys = todayStepKeys();
    const i = keys.indexOf(curKey);
    if (i >= 0 && i + 1 < keys.length) return keys[i + 1];
    if (curKey === 'chat') return allDone() ? 'pass' : 'home';
    return 'home';
  }

  function prevStepKey(curKey) {
    const keys = todayStepKeys();
    const i = keys.indexOf(curKey);
    return i > 0 ? keys[i - 1] : 'home';
  }

  function lastBtnLabelFor(curKey) {
    const nk = nextStepKey(curKey);
    if (nk === 'pass') return '去盖章';
    if (nk === 'chat') return '去说一说';
    if (nk === 'home') return '回首页';
    return '下一关';
  }

  function allDone() {
    const errItems = getErrItems();
    if (errItems.length && errDoneCount() < errItems.length) return false;
    for (const st of CFG.steps) {
      if (stepDoneCount(st) < stepTotal(st)) return false;
    }
    return !!S.chat;
  }

  function firstUndoneStage() {
    const errItems = getErrItems();
    if (errItems.length && errDoneCount() < errItems.length) return 'err';
    for (const st of CFG.steps) {
      if (stepDoneCount(st) < stepTotal(st)) return st.key;
    }
    if (!S.chat) return 'chat';
    return 'pass';
  }

  const shuffle = a => {
    const b = [...a];
    for (let i = b.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [b[i], b[j]] = [b[j], b[i]];
    }
    return b;
  };

  // ---------- 声音播放与轻提示音 ----------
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
        resolve(mySeq === playSeq ? ok : 'cut');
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
  let activeHandlers = null;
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

  addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') $('#arr-prev')?.click();
    if (e.key === 'ArrowRight') $('#arr-next')?.click();
  });

  const cnHTML = w => `${w.pre || ''}${w.pos ? `<em>${w.pos}</em>` : ''}${w.full}${w.note || ''}`;

  // ---------- 0. 首页：环球旅行地图 ----------
  function showHome(toastMsg) {
    resetScene('home');
    const R = 520, CY = 780, D = 22;
    let selectedStop = DAY_IDX;

    const errItems = getErrItems();
    const errC = errDoneCount();
    const doneAll = allDone();

    let totalProgress = errC + (S.chat ? 1 : 0);
    for (const st of CFG.steps) totalProgress += stepDoneCount(st);
    const anyProgress = totalProgress > 0;

    // 前几天的站打勾；今天盖完章也打勾
    const stopsSVG = STOPS.map((s, i) => {
      const checked = i < DAY_IDX || (S.stamp && i === DAY_IDX);
      const active = i <= DAY_IDX;
      return `
      <g class="g-stop${active ? ' on' : ''}" data-i="${i}" transform="rotate(${i * D} 640 ${CY})">
        <g class="g-art" transform="translate(640 ${CY - R + 6}) scale(${i === DAY_IDX ? 1.05 : 0.85})">
          ${ART.M[s[0]]()}
        </g>
        ${checked ? `<g transform="translate(722 ${CY - R - 110})"><circle r="24" fill="#4aa35a" stroke="#fffdf6" stroke-width="4.5"/>${ART.l('M-10 1L-2 9L11-8', 6, '#fff')}</g>` : ''}
      </g>`;
    }).join('');

    const badge = (n, tot, unit) =>
      n === tot ? '<small class="ok">做完了</small>'
        : n > 0 ? `<small>做到 ${n}/${tot}</small>`
          : `<small>${tot} ${unit}</small>`;

    const tagHTML = tag => {
      if (!tag) return '';
      const cls = tag === '今天新学' ? 'new' : tag === '错词' ? 'err' : 'rev';
      return `<em class="step-tag ${cls}">${tag}</em>`;
    };

    const cards = [];
    if (errItems.length) {
      cards.push(`<button type="button" data-go="err">${tagHTML('错词')}${ART.step.rev}<span><b>错词再考</b>${badge(errC, errItems.length, '词')}</span></button>`);
    }
    for (const st of CFG.steps) {
      const n = stepDoneCount(st), tot = stepTotal(st);
      cards.push(`<button type="button" data-go="${st.key}">${tagHTML(st.tag)}${stepIcon(st)}<span><b>${st.title}</b>${badge(n, tot, stepUnit(st))}</span></button>`);
    }
    cards.push(`<button type="button" data-go="chat">${ART.step.chat}<span><b>说一说</b>${badge(S.chat ? 1 : 0, 1, '题')}</span></button>`);

    const colsCls = cards.length >= 9 ? ' cols5' : (cards.length === 4 || cards.length >= 7 ? ' cols4' : '');

    app.innerHTML = `<div class="page home-page">
      <header class="topbar home-top">
        <button type="button" class="icon-btn" id="btn-main" aria-label="回到主界面">${ART.I.bk}</button>
        <div class="stage-pill">英语<span>每日打卡</span></div>
        <div class="top-right">${anyProgress || S.stamp ? `<button type="button" class="reset-btn" id="btn-reset">重新打卡</button>` : ''}<button type="button" class="reset-btn full" id="btn-full" aria-label="全屏"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg><u>全屏</u></button></div>
      </header>
      <h1 class="day-h">Unit 2　第 ${DAY} 天</h1>
      <div class="globe-wrap">
        <svg class="globe-svg" viewBox="180 60 920 350" aria-hidden="true">
          ${ART.cloud(290, 140, 0.72)}${ART.cloud(980, 130, 0.78)}${ART.cloud(860, 210, 0.45)}
          <path d="M230 250Q380 85 560 155" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round"/>
          <circle cx="640" cy="${CY}" r="${R}" fill="#8ccbe8" stroke="${K}" stroke-width="5"/>
          <g id="globe-rot" style="transform:rotate(${-DAY_IDX * D}deg)">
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
        <div class="station-pill" id="station-nm"><b>${STOPS[DAY_IDX][1]}</b>　${STOPS[DAY_IDX][2]}</div>
      </div>

      <div class="ticket${colsCls}" id="ticket">
        ${cards.join('')}
      </div>

      <div class="home-actions">
        <button type="button" class="go-btn" id="btn-go">${S.stamp ? '看看印章' : doneAll ? '去盖章' : anyProgress ? '接着走' : '出发'}</button>
      </div>
    </div>`;

    const turn = idx => {
      selectedStop = idx;
      $('#globe-rot').style.transform = `rotate(${-idx * D}deg)`;
      $$('.g-stop').forEach(g => {
        const gi = +g.dataset.i;
        g.classList.toggle('on', gi === idx || gi < DAY_IDX || (S.stamp && gi === DAY_IDX));
      });
      $('#station-nm').innerHTML = `<b>${STOPS[idx][1]}</b>　${STOPS[idx][2]}`;
      const open = idx === DAY_IDX;
      const b = $('#btn-go');
      b.textContent = !open
        ? (idx < DAY_IDX ? '已经走过啦' : idx === DAY_IDX + 1 && S.stamp ? '明天出发' : '还没到这一站')
        : S.stamp ? '看看印章' : doneAll ? '去盖章' : anyProgress ? '接着走' : '出发';
      b.classList.toggle('muted-stop', !open);
      $('#ticket').classList.toggle('hide-tk', !open);
    };

    $$('.g-stop').forEach(g => { g.onclick = () => turn(+g.dataset.i); });
    $$('#ticket button').forEach(b => {
      b.onclick = () => { ensureAC(); openStage(b.dataset.go); };
    });
    $('#btn-go').onclick = () => {
      if (selectedStop !== DAY_IDX) return;
      ensureAC();
      openStage(S.stamp ? 'pass' : firstUndoneStage());
    };
    $('#btn-main').onclick = () => { location.href = '../../../新界面预览/主页_全部课程.html#en'; };
    const FE = document.documentElement, fs = FE.requestFullscreen || FE.webkitRequestFullscreen;
    $('#btn-full').hidden = !fs;
    $('#btn-full').onclick = () => document.fullscreenElement || document.webkitFullscreenElement
      ? (document.exitFullscreen || document.webkitExitFullscreen).call(document)
      : fs.call(FE);
    $('#btn-reset')?.addEventListener('click', () => {
      S.reset();
      showHome(`已重置第 ${DAY} 天打卡进度`);
    });

    if (toastMsg) showToast(toastMsg);
  }

  // ---------- 进关检查 REC.today：已完成的词可跳过 ----------
  function showSkipGate(st) {
    resetScene(st.key + '-gate');
    const rk = REC_KIND[st.kind];
    const list = getWordList(st.src);
    const todayDone = list.map((w, i) => ({ w, i })).filter(x => REC.today(x.w.w, rk));
    const todo = list.map((w, i) => ({ w, i })).filter(x => !REC.today(x.w.w, rk));

    app.innerHTML = `<div class="page stage-page">
      ${topBarHTML({ title: st.title, countText: `今日已完成 ${todayDone.length}/${list.length}` })}
      <main class="stage-main">
        <div class="cm-side">${strawberryHTML()}</div>
        <div class="gate-card pop0">
          <h2>${todo.length ? `有 ${todayDone.length} 个词今天已经完成了！` : `今天 ${list.length} 个词都已完成！`}</h2>
          <p class="gate-sub">今天在单词练习里答对的词可以直接跳过，没做或答错的照常练习。</p>
          <div class="gate-chips">
            ${list.map(w => {
              const ok = REC.today(w.w, rk);
              return `<span class="chip ${ok ? 'done' : 'todo'}">${ok ? '✓ ' : ''}${w.w}<small>${ok ? '已完成' : '待做'}</small></span>`;
            }).join('')}
          </div>
          <div class="gate-btns">
            ${todo.length
              ? `<button type="button" class="go-btn" id="btn-skip">跳过已完成，做剩下 ${todo.length} 个</button>
                 <button type="button" class="act-btn" id="btn-all">${list.length} 个全部再做一遍</button>`
              : `<button type="button" class="go-btn" id="btn-skip">直接去下一关</button>
                 <button type="button" class="act-btn" id="btn-all">再练一遍</button>`}
          </div>
        </div>
      </main>
    </div>`;

    const launch = indices => {
      if (st.kind === 'wread') startWordRead(st, indices, 0);
      else if (st.kind === 'wsee') startWordChoose(st, indices, 'see');
      else if (st.kind === 'whear') startWordChoose(st, indices, 'hear');
      else if (st.kind === 'sp1') startWordSpell(st, indices, 1);
      else if (st.kind === 'sp2') startWordSpell(st, indices, 2);
    };

    $('#btn-home').onclick = () => showHome();
    $('#btn-skip').onclick = () => {
      ensureAC();
      if (!todo.length) openStage(nextStepKey(st.key));
      else launch(todo.map(x => x.i));
    };
    $('#btn-all').onclick = () => {
      ensureAC();
      launch(list.map((_, i) => i));
    };
  }

  // ---------- 关末“今天要再练的词”小卡 ----------
  function showStepReview(st) {
    const missed = getStepMiss(st);
    if (!missed.length) {
      openStage(nextStepKey(st.key));
      return;
    }
    resetScene(st.key + '-review');
    const myRun = run;
    const live = () => myRun === run;

    app.innerHTML = `<div class="page stage-page">
      ${topBarHTML({ title: st.title })}
      ${sideArrowsHTML({ prev: true, next: false, prevLabel: '回到这一关' })}
      <main class="stage-main">
        <div class="cm-side">${strawberryHTML()}</div>
        <div class="gate-card pop0">
          <h2>今天要再练的词</h2>
          <p class="gate-sub">下次打卡开头会再考</p>
          <div class="gate-chips">
            ${missed.map((w, i) => `<button type="button" class="chip tap-chip" data-i="${i}" aria-label="听 ${w.w} 读音">${ART.I.spk}<b>${w.w}</b><small>${w.full}</small></button>`).join('')}
          </div>
          <div class="gate-btns">
            <button type="button" class="go-btn" id="btn-next-stage">${lastBtnLabelFor(st.key)}</button>
          </div>
        </div>
      </main>
    </div>`;

    $('#btn-home').onclick = () => showHome();
    $('#arr-prev').onclick = () => {
      hush();
      const list = getWordList(st.src);
      openStage(st.key, st.kind === 'wread' ? Math.max(0, list.length - 1) : 0);
    };
    $('#btn-next-stage').onclick = () => {
      ensureAC();
      hush();
      openStage(nextStepKey(st.key));
    };
    $$('.tap-chip').forEach(btn => {
      btn.onclick = async () => {
        const w = missed[+btn.dataset.i];
        if (!w || !w.snd) return;
        ensureAC();
        $$('.tap-chip').forEach(x => x.classList.remove('lit'));
        btn.classList.add('lit');
        const r = await playFile(w.snd);
        if (live() && r !== 'cut') btn.classList.remove('lit');
      };
    });
  }

  function finishWordStage(st) {
    if (stepDoneCount(st) >= stepTotal(st) && getStepMiss(st).length) {
      showStepReview(st);
    } else {
      openStage(nextStepKey(st.key));
    }
  }

  // ---------- 通用跟读关引擎（wread / follow / spell / err-read） ----------
  function runFollowStage({ stageName, title, mode, items, idx, getItem, onPass, onMiss, onNextStage, onPrevStage }) {
    resetScene(stageName);
    const myRun = run;
    const live = () => myRun === run;
    const item = getItem(items[idx]);
    const itemMode = item.mode || mode;
    const total = items.length;

    let phase = 'idle';
    let curStars = item.prevStars ?? null;
    let ownUrl = null;
    let micFailed = false;
    let autoTimer = 0;

    const clearTimer = () => { clearTimeout(autoTimer); autoTimer = 0; };

    app.innerHTML = `<div class="page stage-page">
      ${topBarHTML({ title, countText: item.countText || `${idx + 1} / ${total}`, showAuto: true })}
      ${sideArrowsHTML({ prev: true, next: true, prevLabel: '上一个', nextLabel: '下一个' })}
      <main class="stage-main">
        <div class="cm-side">${strawberryHTML()}</div>
        <div class="focus-card ${itemMode === 'word' ? 'word-card' : 'sent-card'}">
          ${item.todayDone ? '<div class="done-badge">✓ 今日已完成</div>' : ''}
          ${item.picHTML ? `<div class="pic-box" id="pic-box">${item.picHTML}</div>` : ''}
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
        if (phase === 'quiet' && !micFailed && !micUnavailable && !item.todayDone && !(item.prevStars >= 1)) {
          onMiss?.(items[idx]);
        }
        onPass(items[idx], null, false);
      }
      if (idx + 1 < total) {
        runFollowStage({ stageName, title, mode, items, idx: idx + 1, getItem, onPass, onMiss, onNextStage, onPrevStage });
      } else {
        onNextStage();
      }
    };

    const goPrev = () => {
      clearTimer();
      hush();
      MIC.kill();
      if (idx > 0) {
        runFollowStage({ stageName, title, mode, items, idx: idx - 1, getItem, onPass, onMiss, onNextStage, onPrevStage });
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
        setStatus('没听到声音，点话筒再读，或点“下一个”', null);
        setMicUI('ready');
        return;
      }

      if (!res.alts) {
        phase = 'done';
        onPass(items[idx], null, true);
        tone('ok');
        setStatus('录好啦！可以听自己读的', null);
        if (S.auto) autoTimer = setTimeout(() => { if (live()) goNext(false); }, 1500);
        return;
      }

      const scored = itemMode === 'word'
        ? scoreSingleWord(item.target, res.alts, ALL_WORDS)
        : scoreEn(item.target, res.alts);

      paintMissed(itemMode === 'sentence' ? scored.words : null);

      if (scored.star >= 1) {
        phase = 'done';
        onPass(items[idx], scored.star, true);
        tone('ok');
        const msg = itemMode === 'word'
          ? (scored.star === 3 ? '听出了这个词，真棒！' : scored.star === 2 ? '听出了这个词！' : '读完啦！想再读点“重读”')
          : `听出了 ${scored.heardCount}/${scored.totalCount} 个词${scored.star === 3 ? '，真棒！' : '！'}`;
        setStatus(msg, scored.star);
        if (S.auto) autoTimer = setTimeout(() => { if (live()) goNext(false); }, 1500);
      } else {
        phase = 'quiet';
        if (itemMode === 'word' && item.recPart) REC.put(item.target, item.recPart, 'read', false);
        onMiss?.(items[idx]);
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
        mode: itemMode,
        target: item.target,
        auto: S.auto,
        onLevel: v => { $('#btn-mic')?.style.setProperty('--lvl', v.toFixed(2)); },
        onBusy: () => {
          if (!live()) return;
          phase = 'busy';
          setMicUI('busy');
          setStatus('正在听你读的…', null);
        },
        good: alts => itemMode === 'word'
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

    activeHandlers = {
      mockHear: text => { clearTimer(); MIC.kill(); hush(); handleResult({ url: null, quiet: false, alts: [text] }); },
      mockQuiet: () => { clearTimer(); MIC.kill(); hush(); handleResult({ url: null, quiet: true, alts: [] }); },
      mockMicFail: () => { clearTimer(); MIC.kill(); hush(); handleResult({ err: 'no-mic' }); }
    };

    setTimeout(() => { if (live()) playTwiceThenRec(2, true); }, 250);
  }

  // ---------- wread 单词跟读 ----------
  function startWordRead(st, indices, pos = 0) {
    const list = getWordList(st.src);
    const isU1 = isU1WordSrc(st.src);
    runFollowStage({
      stageName: st.key,
      title: st.title,
      mode: 'word',
      items: indices,
      idx: pos,
      getItem: wi => {
        const w = list[wi];
        return {
          target: w.w,
          snd: w.snd,
          recPart: !isU1 ? w.part : null,
          todayDone: !isU1 && REC.today(w.w, 'read'),
          prevStars: S.step[st.key]?.[w.w]?.stars ?? null,
          lastBtnLabel: lastBtnLabelFor(st.key),
          picHTML: hasWordPic(w) ? wordPicSVG(w) : '',
          textHTML: `<div class="big-word">${w.w}</div>
            <div class="ipa-txt">/${w.py}/</div>
            <div class="cn-txt">${cnHTML(w)}</div>`
        };
      },
      onPass: (wi, stars, recordRec) => {
        const w = list[wi];
        const prev = S.step[st.key]?.[w.w]?.stars ?? 0;
        setStepItem(st.key, w.w, {
          done: true,
          stars: stars == null ? (S.step[st.key]?.[w.w]?.stars ?? null) : Math.max(prev, stars)
        });
        if (recordRec && !isU1) REC.put(w.w, w.part, 'read', true);
      },
      onMiss: wi => addStepMiss(st.key, list[wi].w),
      onNextStage: () => finishWordStage(st),
      onPrevStage: () => openStage(prevStepKey(st.key))
    });
  }

  // ---------- follow 句子跟读 ----------
  function startFollow(st, pos = 0) {
    const list = getStepLines(st);
    runFollowStage({
      stageName: st.key,
      title: st.title,
      mode: 'sentence',
      items: list.map((_, i) => i),
      idx: pos,
      getItem: i => {
        const line = list[i];
        return {
          target: line.en,
          snd: line.snd,
          todayDone: false,
          prevStars: S.step[st.key]?.[i]?.stars ?? null,
          lastBtnLabel: lastBtnLabelFor(st.key),
          picHTML: linePicHTML(st.src, line),
          textHTML: `<div class="sent-en">${wrapWords(line.en)}</div>
            <div class="sent-zh">${line.zh}</div>`
        };
      },
      onPass: (i, stars) => {
        const prev = S.step[st.key]?.[i]?.stars ?? 0;
        setStepItem(st.key, i, {
          done: true,
          stars: stars == null ? (S.step[st.key]?.[i]?.stars ?? null) : Math.max(prev, stars)
        });
      },
      onNextStage: () => openStage(nextStepKey(st.key)),
      onPrevStage: () => openStage(prevStepKey(st.key))
    });
  }

  // ---------- spell（Let's spell：先 5 个词末尾 e 标红，再 4 个句子） ----------
  function startSpellStep(st, pos = 0) {
    const sentList = SENTS.spell || [];
    const total = SPELL_WORDS.length + sentList.length;
    runFollowStage({
      stageName: st.key,
      title: st.title,
      mode: 'word',
      items: Array.from({ length: total }, (_, i) => i),
      idx: pos,
      getItem: i => {
        if (i < SPELL_WORDS.length) {
          const w = SPELL_WORDS[i];
          const stem = w.w.slice(0, -1);
          const tail = w.w.slice(-1);
          return {
            mode: 'word',
            target: w.w,
            snd: w.snd,
            recPart: null,
            todayDone: false,
            prevStars: S.step[st.key]?.[i]?.stars ?? null,
            lastBtnLabel: lastBtnLabelFor(st.key),
            picHTML: '',
            textHTML: `<div class="ask-tag">末尾的 e 读 /iː/</div>
              <div class="big-word spell-big">${stem}<span class="e-red">${tail}</span></div>
              <div class="ipa-txt">/${w.py}/</div>
              <div class="cn-txt">${w.full}</div>`
          };
        }
        const line = sentList[i - SPELL_WORDS.length];
        return {
          mode: 'sentence',
          target: line.en,
          snd: line.snd,
          recPart: null,
          todayDone: false,
          prevStars: S.step[st.key]?.[i]?.stars ?? null,
          lastBtnLabel: lastBtnLabelFor(st.key),
          picHTML: line.pic ? imgHTML(line.pic) : '',
          textHTML: `<div class="sent-en">${wrapWords(line.en)}</div>
            <div class="sent-zh">${line.zh}</div>`
        };
      },
      onPass: (i, stars) => {
        const prev = S.step[st.key]?.[i]?.stars ?? 0;
        setStepItem(st.key, i, {
          done: true,
          stars: stars == null ? (S.step[st.key]?.[i]?.stars ?? null) : Math.max(prev, stars)
        });
      },
      onNextStage: () => openStage(nextStepKey(st.key)),
      onPrevStage: () => openStage(prevStepKey(st.key))
    });
  }

  // ---------- recite 背诵关末“今天要再练”小卡 ----------
  function showReciteReview(st) {
    const missed = getReciteMiss(st);
    if (!missed.length) {
      openStage(nextStepKey(st.key));
      return;
    }
    resetScene(st.key + '-review');
    const myRun = run;
    const live = () => myRun === run;

    app.innerHTML = `<div class="page stage-page">
      ${topBarHTML({ title: st.title })}
      ${sideArrowsHTML({ prev: true, next: false, prevLabel: '回到这一关' })}
      <main class="stage-main">
        <div class="cm-side">${strawberryHTML()}</div>
        <div class="gate-card pop0">
          <h2>今天要再练的句子</h2>
          <p class="gate-sub">下次背这段会先练</p>
          <div class="gate-chips recite-miss-list">
            ${missed.map((m, i) => `<button type="button" class="chip tap-chip recite-miss-chip" data-i="${i}" aria-label="听这一句">${ART.I.spk}<span><b>${m.line.en}</b><small>${m.line.zh}</small></span></button>`).join('')}
          </div>
          <div class="gate-btns">
            <button type="button" class="go-btn" id="btn-next-stage">${lastBtnLabelFor(st.key)}</button>
          </div>
        </div>
      </main>
    </div>`;

    $('#btn-home').onclick = () => showHome();
    $('#arr-prev').onclick = () => {
      hush();
      openStage(st.key, 0);
    };
    $('#btn-next-stage').onclick = () => {
      ensureAC();
      hush();
      openStage(nextStepKey(st.key));
    };
    $$('.tap-chip').forEach(btn => {
      btn.onclick = async () => {
        const m = missed[+btn.dataset.i];
        if (!m || !m.line?.snd) return;
        ensureAC();
        $$('.tap-chip').forEach(x => x.classList.remove('lit'));
        btn.classList.add('lit');
        const r = await playFile(m.line.snd);
        if (live() && r !== 'cut') btn.classList.remove('lit');
      };
    });
  }

  function finishReciteStage(st) {
    if (getReciteMiss(st).length) {
      showReciteReview(st);
    } else {
      openStage(nextStepKey(st.key));
    }
  }

  // ---------- recite 单句背诵（cn 看中文说英文 / pic 只看图背 / 上次不会先练） ----------
  function runReciteSingle({ st, list, items, idx, mode, isWarmup, onFinish, onPrevStart }) {
    resetScene(st.key);
    const myRun = run;
    const live = () => myRun === run;
    const lineIdx = items[idx];
    const line = list[lineIdx];
    const total = items.length;
    const maxHint = mode === 'pic' ? 2 : 1;

    let phase = 'idle'; // 'idle' | 'rec' | 'busy' | 'done' | 'quiet' | 'err' | 'idk-play' | 'idk-rec' | 'idk-done'
    let hintLevel = 0;
    let revealed = false;
    let idkMode = false;
    let curStars = isWarmup ? null : (S.step[st.key]?.[lineIdx]?.stars ?? null);
    let ownUrl = null;
    let micFailed = false;
    let autoTimer = 0;

    const clearTimer = () => { clearTimeout(autoTimer); autoTimer = 0; };
    const picHTML = linePicHTML(st.src, line);
    const stageTitle = isWarmup ? `${st.title} · 先练上次不会的` : st.title;
    const nextLbl = idx < total - 1 ? '下一个' : (isWarmup ? '开始整段' : lastBtnLabelFor(st.key));

    app.innerHTML = `<div class="page stage-page">
      ${topBarHTML({ title: stageTitle, countText: `${idx + 1} / ${total}`, showAuto: true })}
      ${sideArrowsHTML({ prev: true, next: true, prevLabel: '上一个', nextLabel: '下一个' })}
      <main class="stage-main">
        <div class="cm-side">${strawberryHTML()}</div>
        <div class="focus-card sent-card">
          ${picHTML ? `<div class="pic-box" id="pic-box">${picHTML}</div>` : ''}
          <div class="txt-box" id="txt-box"></div>
        </div>
      </main>
      <footer class="ctrl-bar">
        <div class="status-row">
          <div id="stars-slot">${starsHTML(curStars)}</div>
          <p class="status-msg" id="status-msg"></p>
        </div>
        <div class="btn-row">
          <button type="button" class="act-btn" id="btn-hint">提示</button>
          <button type="button" class="act-btn" id="btn-listen" hidden>${ART.I.spk}<span>重听</span></button>
          <button type="button" class="mic-btn" id="btn-mic" aria-label="话筒录音">${ART.I.mic}</button>
          <button type="button" class="act-btn self-ok-btn" id="btn-self-ok" hidden>我背出来了</button>
          <button type="button" class="act-btn" id="btn-idk">不会</button>
          <button type="button" class="act-btn own-btn" id="btn-own" hidden>${ART.I.tri}<span>听自己</span></button>
          <button type="button" class="next-btn" id="btn-next">${nextLbl}</button>
        </div>
      </footer>
    </div>`;

    const setLit = on => {
      $('#pic-box')?.classList.toggle('lit', !!on);
      $('#txt-box')?.classList.toggle('lit', !!on);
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

    const renderText = () => {
      const tb = $('#txt-box');
      if (!tb) return;
      const tag = isWarmup ? '<div class="ask-tag">先练上次不会的</div>' : '';
      if (revealed) {
        tb.innerHTML = `${tag}<div class="sent-en">${wrapWords(line.en)}</div><div class="sent-zh">${line.zh}</div>`;
        return;
      }
      if (mode === 'cn') {
        const enPart = hintLevel >= 1
          ? `<div class="recite-hint-en">${firstTwoWords(line.en)}</div>`
          : '<div class="recite-cover">说出对应的英文</div>';
        tb.innerHTML = `${tag}${enPart}<div class="sent-zh recite-zh-main">${line.zh}</div>`;
        return;
      }
      // pic 只看图背：中英文都盖住；第一次点提示露中文，第二次露开头两个词
      if (hintLevel >= 2) {
        tb.innerHTML = `${tag}<div class="recite-hint-en">${firstTwoWords(line.en)}</div><div class="sent-zh recite-zh-main">${line.zh}</div>`;
      } else if (hintLevel === 1) {
        tb.innerHTML = `${tag}<div class="recite-cover">说出对应的英文</div><div class="sent-zh recite-zh-main">${line.zh}</div>`;
      } else {
        tb.innerHTML = `${tag}<div class="recite-cover">看图背出这一句</div>`;
      }
    };

    const updateBtns = () => {
      const noMic = micUnavailable || micFailed;
      const hintBtn = $('#btn-hint');
      const idkBtn = $('#btn-idk');
      const listenBtn = $('#btn-listen');
      const micBtn = $('#btn-mic');
      const selfOkBtn = $('#btn-self-ok');
      if (hintBtn) hintBtn.disabled = revealed || idkMode || hintLevel >= maxHint;
      if (idkBtn) idkBtn.disabled = revealed || idkMode;
      if (listenBtn) listenBtn.hidden = !revealed;
      if (micBtn) micBtn.hidden = noMic;
      if (selfOkBtn) selfOkBtn.hidden = !noMic || revealed || idkMode;
    };

    const goNext = (fromManualNext = false) => {
      clearTimer();
      hush();
      MIC.kill();
      if (fromManualNext && !isWarmup && (idkMode || micFailed || micUnavailable || phase === 'quiet' || revealed)) {
        setStepItem(st.key, lineIdx, {
          done: true,
          stars: S.step[st.key]?.[lineIdx]?.stars ?? null
        });
      }
      if (idx + 1 < total) {
        runReciteSingle({ st, list, items, idx: idx + 1, mode, isWarmup, onFinish, onPrevStart });
      } else {
        onFinish();
      }
    };

    const goPrev = () => {
      clearTimer();
      hush();
      MIC.kill();
      if (idx > 0) {
        runReciteSingle({ st, list, items, idx: idx - 1, mode, isWarmup, onFinish, onPrevStart });
      } else {
        onPrevStart();
      }
    };

    const onRecitePass = (stars, msg) => {
      phase = 'done';
      revealed = true;
      renderText();
      updateBtns();
      RECITE_REC.clearIfDue(st.seg, lineIdx);
      if (!isWarmup) {
        const prev = S.step[st.key]?.[lineIdx]?.stars ?? 0;
        setStepItem(st.key, lineIdx, {
          done: true,
          stars: stars == null ? (S.step[st.key]?.[lineIdx]?.stars ?? null) : Math.max(prev, stars)
        });
      }
      tone('ok');
      setStatus(msg || (stars === 3 ? '背出来啦！真棒！' : '背出来啦！'), stars);
      if (S.auto) autoTimer = setTimeout(() => { if (live()) goNext(false); }, 1400);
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
        updateBtns();
        setStatus(
          idkMode
            ? '话筒现在不能用，心里跟读一遍后点“下一个”'
            : '话筒现在不能用，背完点“我背出来了”或“不会”',
          null
        );
        return;
      }
      micUnavailable = false;
      micFailed = false;
      updateBtns();

      if (res.url) {
        if (ownUrl) { try { URL.revokeObjectURL(ownUrl); } catch {} }
        ownUrl = res.url;
        ownUrls.push(ownUrl);
        $('#btn-own').hidden = false;
      }

      if (res.quiet) {
        phase = 'quiet';
        setStatus(
          idkMode
            ? '没听到声音，点话筒再跟读，或点“下一个”'
            : '没听到声音，点话筒再背，或点“提示”／“不会”',
          null
        );
        setMicUI('ready');
        return;
      }

      // “不会”后的跟读一遍（不清除 en-rec-recite）
      if (idkMode) {
        const okFollow = !res.alts || scoreEn(line.en, res.alts).star >= 1;
        if (okFollow) {
          phase = 'idk-done';
          const star = res.alts ? scoreEn(line.en, res.alts).star : null;
          if (!isWarmup) {
            setStepItem(st.key, lineIdx, { done: true, stars: star });
          }
          tone('ok');
          setStatus('跟读完啦！下次背这段会先练这一句', star);
          if (S.auto) autoTimer = setTimeout(() => { if (live()) goNext(false); }, 1300);
        } else {
          phase = 'quiet';
          setStatus('再跟着读一遍，或点“下一个”继续', 0);
          setMicUI('ready');
        }
        return;
      }

      // 正常背诵判分：60% 以上算背出来
      if (!res.alts) {
        onRecitePass(null, '背好啦！可以听自己背的');
        return;
      }
      const scored = scoreRecite(line.en, res.alts);
      if (scored.ok) {
        onRecitePass(scored.star);
      } else {
        phase = 'quiet';
        setStatus('还没背完整，再试一次，或点“提示”／“不会”', 0);
        setMicUI('ready');
      }
    };

    const startRec = async () => {
      if (!live()) return;
      if (phase === 'rec') { MIC.stop(); return; }
      clearTimer();
      hush();
      closeGloss();
      phase = 'rec';
      setLit(true);
      setMicUI('rec');
      setStatus(
        idkMode
          ? (S.auto ? '跟着草莓读一遍吧' : '跟着读一遍（读完点话筒结束）')
          : (S.auto ? '轮到你背啦' : '轮到你背啦（背完点话筒结束）'),
        null
      );
      const res = await MIC.hear({
        mode: 'sentence',
        target: line.en,
        auto: S.auto,
        onLevel: v => { $('#btn-mic')?.style.setProperty('--lvl', v.toFixed(2)); },
        onBusy: () => {
          if (!live()) return;
          phase = 'busy';
          setMicUI('busy');
          setStatus('正在听你背的…', null);
        },
        good: alts => idkMode ? scoreEn(line.en, alts).star >= 3 : scoreRecite(line.en, alts).p >= 0.85
      });
      handleResult(res);
    };

    const doIdk = async () => {
      if (idkMode || revealed) return;
      ensureAC();
      clearTimer();
      hush();
      MIC.kill();
      idkMode = true;
      revealed = true;
      RECITE_REC.markBad(st.seg, lineIdx);
      addReciteMiss(st.key, lineIdx);
      renderText();
      updateBtns();
      phase = 'idk-play';
      setMicUI('idle');
      setStatus('没关系，先听草莓读一遍', null);
      setLit(true);
      const r = await playFile(line.snd);
      if (!live() || r === 'cut') return;
      setLit(false);
      if (micUnavailable || micFailed) {
        phase = 'idk-done';
        if (!isWarmup) {
          setStepItem(st.key, lineIdx, { done: true, stars: null });
        }
        setStatus('跟着小声读一遍，再点“下一个”继续', null);
        return;
      }
      phase = 'idk-rec';
      if (S.auto) {
        startRec();
      } else {
        setMicUI('ready');
        setStatus('跟着草莓读一遍吧', null);
      }
    };

    $('#btn-home').onclick = () => showHome();
    $('#arr-prev').onclick = () => goPrev();
    $('#arr-next').onclick = () => goNext(true);
    $('#btn-next').onclick = () => goNext(true);
    $('#btn-hint').onclick = () => {
      if (revealed || idkMode || hintLevel >= maxHint) return;
      ensureAC();
      hintLevel++;
      renderText();
      updateBtns();
      setStatus(
        mode === 'pic' && hintLevel === 1
          ? '给你中文提示，再点一次看开头两个词'
          : '给你开头两个词提示，试试背出来吧',
        curStars
      );
    };
    $('#btn-listen').onclick = async () => {
      if (!revealed) return;
      ensureAC();
      clearTimer();
      MIC.kill();
      setLit(true);
      const r = await playFile(line.snd);
      if (live() && r !== 'cut') setLit(false);
    };
    $('#btn-mic').onclick = () => { ensureAC(); startRec(); };
    $('#btn-self-ok').onclick = () => {
      if (revealed || idkMode) return;
      ensureAC();
      onRecitePass(null, '背出来啦！');
    };
    $('#btn-idk').onclick = () => doIdk();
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
      if (S.auto && phase === 'idle' && !micUnavailable && !micFailed) startRec();
    });

    activeHandlers = {
      mockHear: text => { clearTimer(); MIC.kill(); hush(); handleResult({ url: null, quiet: false, alts: [text] }); },
      mockQuiet: () => { clearTimer(); MIC.kill(); hush(); handleResult({ url: null, quiet: true, alts: [] }); },
      mockMicFail: () => { clearTimer(); MIC.kill(); hush(); handleResult({ err: 'no-mic' }); },
      mockReciteOk: () => { clearTimer(); MIC.kill(); hush(); handleResult({ url: null, quiet: false, alts: [line.en] }); },
      mockReciteFail: () => { clearTimer(); MIC.kill(); hush(); handleResult({ url: null, quiet: false, alts: ['zzz'] }); }
    };

    renderText();
    updateBtns();
    if (micUnavailable) {
      phase = 'err';
      setStatus('话筒现在不能用，背完点“我背出来了”或“不会”', curStars);
    } else {
      setMicUI('ready');
      setStatus(mode === 'pic' ? '看图背出这一句，点话筒开始' : '看中文说出英文，点话筒开始', curStars);
      if (S.auto) {
        autoTimer = setTimeout(() => { if (live() && phase === 'idle') startRec(); }, 350);
      }
    }
  }

  // ---------- recite 整段背（all：一屏列出全部句子，按一次话筒背一句，背出一句露出一句） ----------
  function runReciteAll({ st, list, startIdx = 0 }) {
    resetScene(st.key);
    const myRun = run;
    const live = () => myRun === run;
    const total = list.length;
    const allAlreadyDone = list.every((_, i) => !!S.step[st.key]?.[i]?.done);

    const rows = list.map((_, i) => ({
      revealed: !allAlreadyDone && !!S.step[st.key]?.[i]?.done,
      miss: false,
      hint: false,
      stars: S.step[st.key]?.[i]?.stars ?? null
    }));

    let curIdx = Math.max(0, Math.min(total - 1, startIdx));
    let phase = 'idle';
    let idkMode = false;
    let curStars = rows[curIdx]?.stars ?? null;
    let ownUrl = null;
    let micFailed = false;
    let autoTimer = 0;

    const clearTimer = () => { clearTimeout(autoTimer); autoTimer = 0; };

    app.innerHTML = `<div class="page stage-page">
      ${topBarHTML({ title: st.title, countText: `${curIdx + 1} / ${total}`, showAuto: true })}
      ${sideArrowsHTML({ prev: true, next: true, prevLabel: '上一句', nextLabel: '下一句' })}
      <main class="stage-main">
        <div class="cm-side">${strawberryHTML()}</div>
        <div class="focus-card recite-all-card">
          <div class="recite-list" id="recite-list"></div>
        </div>
      </main>
      <footer class="ctrl-bar">
        <div class="status-row">
          <div id="stars-slot">${starsHTML(curStars)}</div>
          <p class="status-msg" id="status-msg"></p>
        </div>
        <div class="btn-row">
          <button type="button" class="act-btn" id="btn-hint">提示</button>
          <button type="button" class="mic-btn" id="btn-mic" aria-label="话筒录音">${ART.I.mic}</button>
          <button type="button" class="act-btn self-ok-btn" id="btn-self-ok" hidden>我背出来了</button>
          <button type="button" class="act-btn" id="btn-idk">不会</button>
          <button type="button" class="act-btn own-btn" id="btn-own" hidden>${ART.I.tri}<span>听自己</span></button>
          <button type="button" class="next-btn" id="btn-next">${curIdx < total - 1 ? '下一个' : lastBtnLabelFor(st.key)}</button>
        </div>
      </footer>
    </div>`;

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

    const setRowLit = (ri, on) => {
      $$('.recite-row').forEach(el => {
        el.classList.toggle('lit', !!on && +el.dataset.ri === ri);
      });
    };

    const updateBtns = () => {
      const noMic = micUnavailable || micFailed;
      const r = rows[curIdx];
      const hintBtn = $('#btn-hint');
      const idkBtn = $('#btn-idk');
      const micBtn = $('#btn-mic');
      const selfOkBtn = $('#btn-self-ok');
      const nextBtn = $('#btn-next');
      const cntEl = $('.step-cnt');
      if (hintBtn) hintBtn.disabled = !r || r.revealed || idkMode || r.hint;
      if (idkBtn) idkBtn.disabled = !r || r.revealed || idkMode;
      if (micBtn) micBtn.hidden = noMic;
      if (selfOkBtn) selfOkBtn.hidden = !noMic || !r || r.revealed || idkMode;
      if (nextBtn) nextBtn.textContent = curIdx < total - 1 && !rows.every(x => x.revealed) ? '下一个' : lastBtnLabelFor(st.key);
      if (cntEl) cntEl.textContent = `${curIdx + 1} / ${total}`;
    };

    const renderList = (scrollCur = true) => {
      const listEl = $('#recite-list');
      if (!listEl) return;
      listEl.innerHTML = list.map((line, i) => {
        const r = rows[i];
        const cls = [
          'recite-row',
          i === curIdx ? 'cur' : '',
          r.revealed ? (r.miss ? 'miss' : 'done') : ''
        ].filter(Boolean).join(' ');
        const body = r.revealed
          ? `<div class="recite-en">${wrapWords(line.en)}</div><div class="recite-zh">${line.zh}</div>`
          : r.hint
            ? `<div class="recite-row-hint">${firstTwoWords(line.en)}</div>`
            : `<div class="recite-mask">${i === curIdx ? (micUnavailable || micFailed ? '背出这一句' : '按话筒背这一句') : '还没背到这一句'}</div>`;
        const spk = r.revealed
          ? `<button type="button" class="recite-row-spk" data-spk="${i}" aria-label="听第 ${i + 1} 句">${ART.I.spk}</button>`
          : '';
        return `<div class="${cls}" data-ri="${i}">
          <span class="recite-no">${i + 1}</span>
          <div class="recite-body">${body}</div>
          ${spk}
        </div>`;
      }).join('');

      $$('.recite-row', listEl).forEach(el => {
        el.onclick = ev => {
          if (ev.target.closest('.tap-w') || ev.target.closest('.recite-row-spk')) return;
          if (phase === 'rec' || phase === 'busy' || idkMode) return;
          const ri = +el.dataset.ri;
          if (ri === curIdx) return;
          clearTimer();
          hush();
          MIC.kill();
          curIdx = ri;
          phase = micUnavailable || micFailed ? 'err' : 'idle';
          renderList(true);
          updateBtns();
          if (!micUnavailable && !micFailed) {
            setMicUI('ready');
            setStatus(`按话筒背第 ${curIdx + 1} 句`, rows[curIdx].stars);
          }
        };
      });

      $$('.recite-row-spk', listEl).forEach(btn => {
        btn.onclick = async ev => {
          ev.stopPropagation();
          const ri = +btn.dataset.spk;
          const line = list[ri];
          if (!line?.snd) return;
          ensureAC();
          clearTimer();
          MIC.kill();
          setRowLit(ri, true);
          const res = await playFile(line.snd);
          if (live() && res !== 'cut') setRowLit(ri, false);
        };
      });

      if (scrollCur) {
        const curEl = $(`.recite-row[data-ri="${curIdx}"]`, listEl);
        curEl?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    };

    const nextUnrevealedAfter = from => {
      for (let i = from + 1; i < total; i++) {
        if (!rows[i].revealed) return i;
      }
      for (let i = 0; i < from; i++) {
        if (!rows[i].revealed) return i;
      }
      return -1;
    };

    const advanceAfterLine = autoFinish => {
      const nxt = nextUnrevealedAfter(curIdx);
      if (nxt >= 0) {
        curIdx = nxt;
        phase = micUnavailable || micFailed ? 'err' : 'idle';
        renderList(true);
        updateBtns();
        if (!micUnavailable && !micFailed) {
          setMicUI('ready');
          setStatus(`按话筒背第 ${curIdx + 1} 句`, rows[curIdx].stars);
        } else {
          setStatus(`背第 ${curIdx + 1} 句，背完点“我背出来了”或“不会”`, rows[curIdx].stars);
        }
        return;
      }
      phase = 'done';
      renderList(true);
      updateBtns();
      setStatus('整段都背完啦！真棒！', 3);
      if (autoFinish && S.auto) {
        autoTimer = setTimeout(() => { if (live()) finishReciteStage(st); }, 1400);
      }
    };

    const onLineRecited = (stars, msg) => {
      rows[curIdx].revealed = true;
      rows[curIdx].stars = stars;
      RECITE_REC.clearIfDue(st.seg, curIdx);
      const prev = S.step[st.key]?.[curIdx]?.stars ?? 0;
      setStepItem(st.key, curIdx, {
        done: true,
        stars: stars == null ? (S.step[st.key]?.[curIdx]?.stars ?? null) : Math.max(prev, stars)
      });
      tone('ok');
      const nxt = nextUnrevealedAfter(curIdx);
      if (nxt >= 0) {
        curIdx = nxt;
        phase = micUnavailable || micFailed ? 'err' : 'idle';
        renderList(true);
        updateBtns();
        if (!micUnavailable && !micFailed) {
          setMicUI('ready');
          setStatus((msg || (stars === 3 ? '背出来啦！真棒！' : '背出来啦！')) + `接着背第 ${curIdx + 1} 句`, stars);
        } else {
          setStatus((msg || '背出来啦！') + `接着背第 ${curIdx + 1} 句`, stars);
        }
        return;
      }
      phase = 'done';
      renderList(true);
      updateBtns();
      setStatus('整段都背完啦！真棒！', stars ?? 3);
      if (S.auto) autoTimer = setTimeout(() => { if (live()) finishReciteStage(st); }, 1400);
    };

    const handleResult = res => {
      if (!live()) return;
      setRowLit(curIdx, false);
      setMicUI('idle');
      if (res.dead) return;

      if (res.err) {
        phase = 'err';
        micFailed = true;
        micUnavailable = true;
        renderList(false);
        updateBtns();
        setStatus(
          idkMode
            ? '话筒现在不能用，心里跟读一遍后点“下一个”'
            : '话筒现在不能用，背完点“我背出来了”或“不会”',
          null
        );
        return;
      }
      micUnavailable = false;
      micFailed = false;
      updateBtns();

      if (res.url) {
        if (ownUrl) { try { URL.revokeObjectURL(ownUrl); } catch {} }
        ownUrl = res.url;
        ownUrls.push(ownUrl);
        $('#btn-own').hidden = false;
      }

      if (res.quiet) {
        phase = 'quiet';
        setStatus(
          idkMode
            ? '没听到声音，点话筒再跟读，或点“下一个”'
            : '没听到声音，点话筒再背，或点“提示”／“不会”',
          null
        );
        setMicUI('ready');
        return;
      }

      const line = list[curIdx];
      if (idkMode) {
        const okFollow = !res.alts || scoreEn(line.en, res.alts).star >= 1;
        if (okFollow) {
          const star = res.alts ? scoreEn(line.en, res.alts).star : null;
          setStepItem(st.key, curIdx, { done: true, stars: star });
          idkMode = false;
          tone('ok');
          setStatus('跟读完啦！下次背这段会先练这一句', star);
          autoTimer = setTimeout(() => { if (live()) advanceAfterLine(true); }, 900);
        } else {
          phase = 'quiet';
          setStatus('再跟着读一遍，或点“下一个”继续', 0);
          setMicUI('ready');
        }
        return;
      }

      if (!res.alts) {
        onLineRecited(null, '背好啦！可以听自己背的');
        return;
      }
      const scored = scoreRecite(line.en, res.alts);
      if (scored.ok) {
        onLineRecited(scored.star);
      } else {
        phase = 'quiet';
        setStatus('还没背完整，再试一次，或点“提示”／“不会”', 0);
        setMicUI('ready');
      }
    };

    const startRec = async () => {
      if (!live()) return;
      if (phase === 'rec') { MIC.stop(); return; }
      clearTimer();
      hush();
      closeGloss();
      const line = list[curIdx];
      phase = 'rec';
      setRowLit(curIdx, true);
      setMicUI('rec');
      setStatus(
        idkMode
          ? (S.auto ? '跟着草莓读一遍吧' : '跟着读一遍（读完点话筒结束）')
          : (S.auto ? `轮到你背第 ${curIdx + 1} 句` : `轮到你背第 ${curIdx + 1} 句（背完点话筒结束）`),
        null
      );
      const res = await MIC.hear({
        mode: 'sentence',
        target: line.en,
        auto: S.auto,
        onLevel: v => { $('#btn-mic')?.style.setProperty('--lvl', v.toFixed(2)); },
        onBusy: () => {
          if (!live()) return;
          phase = 'busy';
          setMicUI('busy');
          setStatus('正在听你背的…', null);
        },
        good: alts => idkMode ? scoreEn(line.en, alts).star >= 3 : scoreRecite(line.en, alts).p >= 0.85
      });
      handleResult(res);
    };

    const doIdk = async () => {
      const r = rows[curIdx];
      if (!r || r.revealed || idkMode) return;
      ensureAC();
      clearTimer();
      hush();
      MIC.kill();
      idkMode = true;
      r.miss = true;
      r.revealed = true;
      RECITE_REC.markBad(st.seg, curIdx);
      addReciteMiss(st.key, curIdx);
      renderList(true);
      updateBtns();
      phase = 'idk-play';
      setMicUI('idle');
      setStatus('没关系，先听草莓读一遍', null);
      setRowLit(curIdx, true);
      const res = await playFile(list[curIdx].snd);
      if (!live() || res === 'cut') return;
      setRowLit(curIdx, false);
      if (micUnavailable || micFailed) {
        setStepItem(st.key, curIdx, { done: true, stars: null });
        idkMode = false;
        phase = 'err';
        updateBtns();
        setStatus('跟着小声读一遍，再点“下一个”继续', null);
        return;
      }
      phase = 'idk-rec';
      if (S.auto) {
        startRec();
      } else {
        setMicUI('ready');
        setStatus('跟着草莓读一遍吧', null);
      }
    };

    const goNext = () => {
      clearTimer();
      hush();
      MIC.kill();
      if (idkMode || micFailed || micUnavailable || phase === 'quiet' || rows[curIdx]?.revealed) {
        setStepItem(st.key, curIdx, { done: true, stars: S.step[st.key]?.[curIdx]?.stars ?? null });
        idkMode = false;
      }
      if (rows.every(x => x.revealed) || curIdx >= total - 1) {
        finishReciteStage(st);
        return;
      }
      curIdx++;
      phase = micUnavailable || micFailed ? 'err' : 'idle';
      renderList(true);
      updateBtns();
      if (!micUnavailable && !micFailed) {
        setMicUI('ready');
        setStatus(`按话筒背第 ${curIdx + 1} 句`, rows[curIdx].stars);
      } else {
        setStatus(`背第 ${curIdx + 1} 句，背完点“我背出来了”或“不会”`, rows[curIdx].stars);
      }
    };

    const goPrev = () => {
      clearTimer();
      hush();
      MIC.kill();
      idkMode = false;
      if (curIdx > 0) {
        curIdx--;
        phase = micUnavailable || micFailed ? 'err' : 'idle';
        renderList(true);
        updateBtns();
        if (!micUnavailable && !micFailed) {
          setMicUI('ready');
          setStatus(`按话筒背第 ${curIdx + 1} 句`, rows[curIdx].stars);
        }
      } else {
        openStage(prevStepKey(st.key));
      }
    };

    $('#btn-home').onclick = () => showHome();
    $('#arr-prev').onclick = () => goPrev();
    $('#arr-next').onclick = () => goNext();
    $('#btn-next').onclick = () => goNext();
    $('#btn-hint').onclick = () => {
      const r = rows[curIdx];
      if (!r || r.revealed || idkMode || r.hint) return;
      ensureAC();
      r.hint = true;
      renderList(true);
      updateBtns();
      setStatus('给你开头两个词提示，试试背出来吧', curStars);
    };
    $('#btn-mic').onclick = () => { ensureAC(); startRec(); };
    $('#btn-self-ok').onclick = () => {
      const r = rows[curIdx];
      if (!r || r.revealed || idkMode) return;
      ensureAC();
      onLineRecited(null, '背出来啦！');
    };
    $('#btn-idk').onclick = () => doIdk();
    $('#btn-own').onclick = async () => {
      if (!ownUrl) return;
      clearTimer();
      MIC.kill();
      const b = $('#btn-own');
      b.classList.add('playing');
      await MIC.playOwn(ownUrl);
      if (live()) b.classList.remove('playing');
    };
    bindAutoSwitch(() => {});

    activeHandlers = {
      mockHear: text => { clearTimer(); MIC.kill(); hush(); handleResult({ url: null, quiet: false, alts: [text] }); },
      mockQuiet: () => { clearTimer(); MIC.kill(); hush(); handleResult({ url: null, quiet: true, alts: [] }); },
      mockMicFail: () => { clearTimer(); MIC.kill(); hush(); handleResult({ err: 'no-mic' }); },
      mockReciteOk: () => { clearTimer(); MIC.kill(); hush(); handleResult({ url: null, quiet: false, alts: [list[curIdx].en] }); },
      mockReciteFail: () => { clearTimer(); MIC.kill(); hush(); handleResult({ url: null, quiet: false, alts: ['zzz'] }); }
    };

    renderList(true);
    updateBtns();
    if (micUnavailable) {
      phase = 'err';
      setStatus(`话筒现在不能用，背第 ${curIdx + 1} 句后点“我背出来了”或“不会”`, curStars);
    } else {
      setMicUI('ready');
      setStatus(`按话筒背第 ${curIdx + 1} 句，背出一句露出一句`, curStars);
    }
  }

  // ---------- recite 背诵入口（先练上次不会的，再背整段） ----------
  function startRecite(st, idx) {
    const list = getStepLines(st);
    if (!list.length) {
      openStage(nextStepKey(st.key));
      return;
    }
    const due = idx === undefined ? RECITE_REC.getDueIndices(st.seg, list.length) : [];
    const launchMain = () => {
      const firstUndone = list.findIndex((_, i) => !S.step[st.key]?.[i]?.done);
      const pos = idx ?? (firstUndone >= 0 ? firstUndone : 0);
      if (st.mode === 'all') {
        runReciteAll({ st, list, startIdx: pos });
      } else {
        runReciteSingle({
          st,
          list,
          items: list.map((_, i) => i),
          idx: pos,
          mode: st.mode || 'cn',
          isWarmup: false,
          onFinish: () => finishReciteStage(st),
          onPrevStart: () => openStage(prevStepKey(st.key))
        });
      }
    };
    if (due.length) {
      runReciteSingle({
        st,
        list,
        items: due,
        idx: 0,
        mode: st.mode === 'pic' ? 'pic' : 'cn',
        isWarmup: true,
        onFinish: launchMain,
        onPrevStart: () => openStage(prevStepKey(st.key))
      });
      return;
    }
    launchMain();
  }

  // ---------- wsee 看词选中文 / whear 听音选中文 ----------
  function startWordChoose(st, indices, mode) {
    // mode: 'see' | 'hear'
    resetScene(st.key);
    const myRun = run;
    const live = () => myRun === run;
    const list = getWordList(st.src);
    const isU1 = isU1WordSrc(st.src);
    const pool = list.length >= 4 ? list : U2_WORDS;
    let queue = [...indices];
    const seenStack = [];
    const doneSet = new Set();
    const wrongSet = new Set();
    const totalTarget = indices.length;
    let curIdx = -1;
    let locked = false;
    let autoTimer = 0;

    function render(isBack = false) {
      clearTimeout(autoTimer);
      hush();
      if (!live()) return;
      if (!queue.length) {
        finishWordStage(st);
        return;
      }
      if (!isBack && curIdx >= 0) seenStack.push(curIdx);
      curIdx = queue[0];
      locked = false;
      const w = list[curIdx];
      const distractors = shuffle(
        pool.filter(x => x.w !== w.w && x.full !== w.full)
      ).slice(0, 3);
      const opts = shuffle([w, ...distractors]);

      const headHTML = mode === 'see'
        ? `<div class="see-head" id="see-head">
            ${hasWordPic(w) ? `<div class="see-pic" id="pic-box">${wordPicSVG(w)}</div>` : ''}
            <div class="see-word-box" id="txt-box">
              <div class="big-word">${w.w}</div>
              <div class="ipa-txt">/${w.py}/</div>
              <button type="button" class="mini-spk" id="btn-word-snd" aria-label="听这个词">${ART.I.spk}<span>听读音</span></button>
            </div>
          </div>`
        : `<div class="see-head hear-head" id="see-head">
            <div class="see-word-box hear-box" id="txt-box">
              <button type="button" class="hear-spk" id="btn-word-snd" aria-label="听这个词">${ART.I.spk}</button>
              <div class="hear-tip">点喇叭再听一遍</div>
            </div>
          </div>`;

      app.innerHTML = `<div class="page stage-page">
        ${topBarHTML({ title: st.title, countText: `${doneSet.size}/${totalTarget}` })}
        ${sideArrowsHTML({ prev: true, next: true, prevLabel: '上一题', nextLabel: '下一题' })}
        <main class="stage-main">
          <div class="cm-side">${strawberryHTML()}</div>
          <div class="see-card">
            ${!isU1 && REC.today(w.w, mode) ? '<div class="done-badge">✓ 今日已完成</div>' : ''}
            ${headHTML}
            <div class="opt-grid" role="group" aria-label="选出正确的中文意思">
              ${opts.map((ow, oi) => `<button type="button" class="opt-btn" data-o="${oi}" data-w="${ow.w}">${ow.full}</button>`).join('')}
            </div>
          </div>
        </main>
        <footer class="ctrl-bar see-bar">
          <p class="status-msg" id="see-msg">${mode === 'hear' ? '听声音，选出正确的中文意思' : '看看单词和图，选出正确的中文意思'}</p>
          <div class="btn-row">
            <button type="button" class="act-btn" id="btn-idk">不会</button>
            <button type="button" class="next-btn" id="btn-next">${queue.length <= 1 ? lastBtnLabelFor(st.key) : '下一个'}</button>
          </div>
        </footer>
      </div>`;

      const speakWord = async () => {
        $('#pic-box')?.classList.add('lit');
        $('#txt-box')?.classList.add('lit');
        $('#btn-word-snd')?.classList.add('lit');
        await playFile(w.snd);
        if (live()) {
          $('#pic-box')?.classList.remove('lit');
          $('#txt-box')?.classList.remove('lit');
          $('#btn-word-snd')?.classList.remove('lit');
        }
      };

      const revealHear = () => {
        if (mode !== 'hear') return;
        const sh = $('#see-head');
        if (!sh) return;
        sh.classList.remove('hear-head');
        sh.innerHTML = `${hasWordPic(w) ? `<div class="see-pic" id="pic-box">${wordPicSVG(w)}</div>` : ''}
          <div class="see-word-box" id="txt-box">
            <div class="big-word">${w.w}</div>
            <div class="ipa-txt">/${w.py}/</div>
            <button type="button" class="mini-spk" id="btn-word-snd" aria-label="听这个词">${ART.I.spk}<span>听读音</span></button>
          </div>`;
        $('#btn-word-snd').onclick = () => { ensureAC(); speakWord(); };
      };

      $('#btn-home').onclick = () => showHome();
      $('#btn-word-snd').onclick = () => { ensureAC(); speakWord(); };

      const moveForward = () => {
        clearTimeout(autoTimer);
        if (!locked) {
          const x = queue.shift();
          if (!isU1 && REC.today(list[x].w, mode)) {
            doneSet.add(x);
          } else {
            queue.push(x);
          }
        }
        render(false);
      };

      $('#arr-next').onclick = moveForward;
      $('#btn-next').onclick = moveForward;
      $('#arr-prev').onclick = () => {
        clearTimeout(autoTimer);
        if (!seenStack.length) { openStage(prevStepKey(st.key)); return; }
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
        const rightBtn = $$('.opt-btn').find(x => x.dataset.w === w.w);
        rightBtn?.classList.add('ok');
        $$('.opt-btn').forEach(x => { x.disabled = true; });

        revealHear();
        if (isU1) U1B_REC.markBad(w.w, mode);
        else REC.put(w.w, w.part, mode, false, !wrongSet.has(curIdx));
        addStepMiss(st.key, w.w);
        queue.shift();
        wrongSet.add(curIdx);
        queue.splice(Math.min(2, queue.length), 0, curIdx);
        tone('no');
        $('#see-msg').textContent = `正确答案是“${w.full}”，隔两个再考一次`;
        speakWord();
        $('.step-cnt').textContent = `${doneSet.size}/${totalTarget}`;
        $('#btn-next').textContent = queue.length ? '下一个' : lastBtnLabelFor(st.key);
      };

      $$('.opt-btn').forEach(btn => {
        btn.onclick = () => {
          if (locked) return;
          ensureAC();
          locked = true;
          idkBtn.disabled = true;
          const ok = btn.dataset.w === w.w;
          btn.classList.add(ok ? 'ok' : 'no');
          const rightBtn = $$('.opt-btn').find(x => x.dataset.w === w.w);
          rightBtn?.classList.add('ok');
          $$('.opt-btn').forEach(x => { x.disabled = true; });

          revealHear();
          if (isU1) {
            if (ok) U1B_REC.clearIfDue(w.w);
            else U1B_REC.markBad(w.w, mode);
          } else {
            REC.put(w.w, w.part, mode, ok, !wrongSet.has(curIdx));
          }
          queue.shift();
          if (ok) {
            doneSet.add(curIdx);
            setStepItem(st.key, w.w, { done: true });
            tone('ok');
            $('#see-msg').textContent = `答对啦！${w.w} 是“${w.full}”`;
            speakWord();
            autoTimer = setTimeout(() => { if (live()) render(false); }, 1500);
          } else {
            addStepMiss(st.key, w.w);
            wrongSet.add(curIdx);
            queue.splice(Math.min(2, queue.length), 0, curIdx);
            tone('no');
            $('#see-msg').textContent = `正确答案是“${w.full}”，隔两个再考一次`;
            speakWord();
          }
          $('.step-cnt').textContent = `${doneSet.size}/${totalTarget}`;
          $('#btn-next').textContent = queue.length ? '下一个' : lastBtnLabelFor(st.key);
        };
      });

      setTimeout(() => { if (live() && !locked) speakWord(); }, 220);
    }

    render(false);
  }

  // ---------- sp1 按音拼写 / sp2 字母拼写 ----------
  function startWordSpell(st, indices, stage) {
    // stage: 1 (按音拼写) | 2 (字母拼写)
    resetScene(st.key);
    const myRun = run;
    const live = () => myRun === run;
    const list = getWordList(st.src);
    const rk = stage === 1 ? 'sp1' : 'sp2';
    const isU1B = isU1WordSrc(st.src);
    let queue = [...indices];
    const seenStack = [];
    const doneSet = new Set();
    const wrongSet = new Set();
    const totalTarget = indices.length;
    let curIdx = -1;
    let locked = false;
    let answered = false;
    let tries = 0;
    let typed = [];
    let tile = [];
    let autoTimer = 0;
    let spSeq = 0;

    const unitOf = w => (stage === 1 && w.sp ? w.sp.map(x => x[0]) : [...w.w]);

    function render(isBack = false) {
      clearTimeout(autoTimer);
      spSeq++;
      hush();
      if (!live()) return;
      if (!queue.length) {
        finishWordStage(st);
        return;
      }
      if (!isBack && curIdx >= 0) seenStack.push(curIdx);
      curIdx = queue[0];
      locked = false;
      answered = false;
      tries = 0;
      const w = list[curIdx];
      const U = unitOf(w);
      typed = [];
      tile = [...U];
      if (new Set(tile).size > 1) {
        let guard = 0;
        do { tile = shuffle(tile); } while (tile.join('') === w.w && ++guard < 25);
      }

      const ipaHTML = w.sp
        ? `<div class="sp-ipa" id="sp-ipa"><i>/</i>${w.sp.map((x, i) => `<button type="button" class="p" data-p="${i}" aria-label="${x[0]} 的发音"><span>${x[1]}</span></button>`).join('')}<i>/</i></div>`
        : `<div class="ipa-txt">/${w.py}/</div>`;

      const headHTML = isU1B
        ? `<div class="sp-u1-head">
            <div class="cn-txt sp-u1-cn">${cnHTML(w)}</div>
            <div class="sp-u1-sub">
              ${ipaHTML}
              <button type="button" class="mini-spk" id="btn-word-snd" aria-label="听这个词">${ART.I.spk}<span>听读音</span></button>
            </div>
          </div>`
        : `<div class="sp-head">
            <div class="see-pic sp-pic" id="pic-box">${wordPicSVG(w)}</div>
            <div class="sp-info">
              <div class="cn-txt">${cnHTML(w)}</div>
              ${ipaHTML}
              <button type="button" class="mini-spk" id="btn-word-snd" aria-label="听这个词">${ART.I.spk}<span>听读音</span></button>
            </div>
          </div>`;

      app.innerHTML = `<div class="page stage-page">
        ${topBarHTML({ title: st.title, countText: `${doneSet.size}/${totalTarget}` })}
        ${sideArrowsHTML({ prev: true, next: true, prevLabel: '上一题', nextLabel: '下一题' })}
        <main class="stage-main">
          <div class="cm-side">${strawberryHTML()}</div>
          <div class="see-card sp-card ${stage === 1 ? 'blk' : 'chr'}">
            ${!isU1B && REC.today(w.w, rk) ? '<div class="done-badge">✓ 今日已完成</div>' : ''}
            ${headHTML}
            <div class="sp-box" id="txt-box">
              <div class="sp-slot" id="sp-slot" style="--cnt:${U.length}"></div>
              <div class="sp-key" id="sp-key"></div>
            </div>
          </div>
        </main>
        <footer class="ctrl-bar see-bar">
          <p class="status-msg" id="sp-msg">${stage === 1 ? '点下面的音块，按顺序拼出单词' : '点下面的字母，按顺序拼出单词'}</p>
          <div class="btn-row">
            <button type="button" class="act-btn" id="btn-idk">不会</button>
            <button type="button" class="next-btn" id="btn-next">${queue.length <= 1 ? lastBtnLabelFor(st.key) : '下一个'}</button>
          </div>
        </footer>
      </div>`;

      const hiPhoneme = pi => {
        $$('#sp-ipa .p').forEach(b => b.classList.toggle('hi', +b.dataset.p === pi));
        $$('.sp-bxs .bx').forEach(b => b.classList.toggle('hi', +b.dataset.p === pi));
      };

      const speakWord = async () => {
        hiPhoneme(-1);
        $('#pic-box')?.classList.add('lit');
        await playFile(w.snd);
        if (live()) $('#pic-box')?.classList.remove('lit');
      };

      const tapPhoneme = async pi => {
        if (!w.sp || !w.sp[pi]) return;
        hiPhoneme(pi);
        await playFile(w.sp[pi][2]);
        if (live()) hiPhoneme(-1);
      };

      $$('#sp-ipa .p').forEach(b => {
        b.onclick = () => { ensureAC(); tapPhoneme(+b.dataset.p); };
      });

      const draw = (cls = '') => {
        const slotEl = $('#sp-slot');
        const keyEl = $('#sp-key');
        if (!slotEl || !keyEl) return;
        slotEl.className = 'sp-slot' + (cls ? ' ' + cls : '');
        slotEl.innerHTML = U.map((x, i) => {
          const ti = typed[i];
          const filled = ti !== undefined;
          const isBad = cls === 'no' && filled && tile[ti] !== U[i];
          const len = filled ? tile[ti].length : x.length;
          return `<button type="button" style="--n:${len}" data-x="${i}" class="${filled ? 'fill' : ''}${isBad ? ' bad' : ''}" aria-label="第 ${i + 1} 格">${filled ? tile[ti] : ''}</button>`;
        }).join('');
        keyEl.innerHTML = tile.map((l, i) =>
          `<button type="button" style="--n:${l.length}" data-t="${i}"${typed.includes(i) ? ' disabled' : ''}>${l}</button>`
        ).join('');

        $$('[data-x]', slotEl).forEach(b => {
          b.onclick = () => {
            if (locked) return;
            const xi = +b.dataset.x;
            if (typed[xi] !== undefined) {
              typed[xi] = undefined;
              draw();
            }
          };
        });
        $$('[data-t]', keyEl).forEach(b => {
          b.onclick = () => {
            if (locked) return;
            ensureAC();
            let i = 0;
            while (typed[i] !== undefined) i++;
            if (i >= U.length) return;
            typed[i] = +b.dataset.t;
            draw();
            if (U.every((_, j) => typed[j] !== undefined)) {
              judge(U.map((_, j) => tile[typed[j]]).join(''));
            }
          };
        });
      };

      const markResult = ok => {
        answered = true;
        const idk = $('#btn-idk');
        if (idk) idk.disabled = true;
        if (isU1B) {
          if (ok) U1B_REC.clearIfDue(w.w);
          else U1B_REC.markBad(w.w, 'sp2');
        } else {
          REC.put(w.w, w.part, rk, ok, !wrongSet.has(curIdx));
        }
        queue.shift();
        if (ok) {
          doneSet.add(curIdx);
          setStepItem(st.key, w.w, { done: true });
        } else {
          addStepMiss(st.key, w.w);
          wrongSet.add(curIdx);
          queue.splice(Math.min(2, queue.length), 0, curIdx);
        }
        $('.step-cnt').textContent = `${doneSet.size}/${totalTarget}`;
        $('#btn-next').textContent = queue.length ? '下一个' : lastBtnLabelFor(st.key);
      };

      const fillCorrectTyped = () => {
        const used = new Set();
        typed = U.map(u => {
          const ti = tile.findIndex((t, idx) => t === u && !used.has(idx));
          if (ti >= 0) used.add(ti);
          return ti >= 0 ? ti : undefined;
        });
        draw();
      };

      // 写错过才按音读一遍再读整词；U1B 没有分音数据，只再读整词
      const readPhonemesThenWhole = async autoNext => {
        const mySp = ++spSeq;
        const alive = () => live() && mySp === spSeq;
        await wait(autoNext ? 500 : 200);
        if (!alive()) return;
        const slotEl = $('#sp-slot');
        const keyEl = $('#sp-key');
        if (!slotEl || !keyEl) return;
        keyEl.innerHTML = '';

        if (w.sp) {
          slotEl.outerHTML = `<div class="sp-bxs">${w.sp.map((x, i) =>
            `<div class="p bx good" data-p="${i}" style="--n:${x[0].length}"><b>${spellChunkHTML(w, i)}</b></div>`
          ).join('')}</div>`;
          for (let i = 0; i < w.sp.length; i++) {
            if (!alive()) return;
            hiPhoneme(i);
            const r = await playFile(w.sp[i][2]);
            if (!alive() || r === 'cut') return;
            hiPhoneme(-1);
            await wait(320);
          }
          if (!alive()) return;
          $$('.sp-bxs .bx').forEach(b => b.classList.add('full'));
          const r2 = await playFile(w.snd);
          if (!alive() || r2 === 'cut') return;
          $$('.sp-bxs .bx').forEach(b => b.classList.remove('full'));
        } else {
          slotEl.outerHTML = `<div class="sp-bxs"><div class="bx good full" style="--n:${Math.max(2, w.w.length)}"><b>${w.w}</b></div></div>`;
          const r2 = await playFile(w.snd);
          if (!alive() || r2 === 'cut') return;
          $$('.sp-bxs .bx').forEach(b => b.classList.remove('full'));
        }
        if (alive() && autoNext) {
          autoTimer = setTimeout(() => { if (alive()) render(false); }, 900);
        }
      };

      const judge = str => {
        const ok = str === w.w;
        locked = true;
        if (ok) {
          draw('ok');
          tone('ok');
          const clean = tries === 0;
          markResult(clean);
          if (clean) {
            // 一次写对：只读整词
            $('#sp-msg').textContent = `拼对啦！${w.w}`;
            speakWord();
            autoTimer = setTimeout(() => { if (live()) render(false); }, 1600);
          } else {
            // 写错过：按音读一遍再读整词（U1B 只读整词）
            $('#sp-msg').textContent = w.sp ? '写对啦！跟着音再读一遍，隔两个再考一次' : '写对啦！再听一遍，隔两个再考一次';
            readPhonemesThenWhole(true);
          }
          return;
        }
        if (tries++ === 0) {
          draw('no');
          tone('no');
          $('#sp-msg').textContent = '红框不对，再试一次';
          autoTimer = setTimeout(() => {
            if (!live()) return;
            locked = false;
            typed = typed.map((t, i) => (tile[t] === U[i] ? t : undefined));
            draw();
            $('#sp-msg').textContent = '把不对的位置重新拼好';
          }, 1300);
          return;
        }
        tone('no');
        markResult(false);
        $('#sp-msg').textContent = `正确写法是 ${w.w}，隔两个再考一次`;
        readPhonemesThenWhole(false);
      };

      $('#btn-home').onclick = () => showHome();
      $('#btn-word-snd').onclick = () => { ensureAC(); speakWord(); };
      $('#btn-idk').onclick = () => {
        if (answered) return;
        ensureAC();
        clearTimeout(autoTimer);
        autoTimer = 0;
        spSeq++;
        hush();
        locked = true;
        answered = true;
        $('#btn-idk').disabled = true;
        fillCorrectTyped();
        tone('no');
        markResult(false);
        $('#sp-msg').textContent = `正确写法是 ${w.w}，隔两个再考一次`;
        readPhonemesThenWhole(false);
      };

      const moveForward = () => {
        clearTimeout(autoTimer);
        spSeq++;
        hush();
        if (!answered) {
          const x = queue.shift();
          if (!isU1B && REC.today(list[x].w, rk)) {
            doneSet.add(x);
          } else {
            queue.push(x);
          }
        }
        render(false);
      };

      $('#arr-next').onclick = moveForward;
      $('#btn-next').onclick = moveForward;
      $('#arr-prev').onclick = () => {
        clearTimeout(autoTimer);
        spSeq++;
        hush();
        if (!seenStack.length) { openStage(prevStepKey(st.key)); return; }
        const prevIdx = seenStack.pop();
        queue = [prevIdx, ...queue.filter(x => x !== prevIdx)];
        doneSet.delete(prevIdx);
        curIdx = -1;
        render(true);
      };

      draw();
      setTimeout(() => { if (live() && !locked) speakWord(); }, 220);
    }

    render(false);
  }

  // ---------- 错词再考（逐个用做错的那种练习考一次） ----------
  function startErrStep(pos = 0) {
    const items = getErrItems();
    if (!items.length) {
      openStage(nextStepKey('err'));
      return;
    }
    if (!S.errItems.length) {
      S.errItems = items.map(x => ({
        w: x.w,
        k: x.k,
        origK: x.origK || x.k,
        ...(x.src ? { src: x.src } : {})
      }));
      S.save();
    }
    const idx = Math.max(0, Math.min(items.length - 1, pos));
    const it = items[idx];
    const isU1A = it.src === 'U1A' || (!U2_WORD_MAP[it.w] && !!U1A_WORD_MAP[it.w]);
    const isU1B = it.src === 'U1B' || (!U2_WORD_MAP[it.w] && !isU1A && !!U1_WORD_MAP[it.w]);
    const isU1 = isU1A || isU1B;
    const w = isU1 ? U1_WORD_MAP[it.w] : U2_WORD_MAP[it.w];
    if (!w) {
      S.err[errKeyOf(it)] = { done: true };
      S.save();
      if (idx + 1 < items.length) startErrStep(idx + 1);
      else openStage(nextStepKey('err'));
      return;
    }

    const total = items.length;
    const countText = `${idx + 1} / ${total}`;
    const finishItem = () => {
      S.err[errKeyOf(it)] = { done: true };
      S.save();
    };
    const advance = () => {
      if (idx + 1 < total) startErrStep(idx + 1);
      else openStage(nextStepKey('err'));
    };
    const retreat = () => {
      if (idx > 0) startErrStep(idx - 1);
      else showHome();
    };
    const lastLbl = idx + 1 < total ? '下一个' : lastBtnLabelFor('err');

    // 1) 跟读错词
    if (it.k === 'read') {
      runFollowStage({
        stageName: 'err',
        title: '错词再考',
        mode: 'word',
        items: [0],
        idx: 0,
        getItem: () => ({
          target: w.w,
          snd: w.snd,
          recPart: w.part,
          todayDone: false,
          prevStars: null,
          countText,
          lastBtnLabel: lastLbl,
          picHTML: wordPicSVG(w),
          textHTML: `<div class="big-word">${w.w}</div>
            <div class="ipa-txt">/${w.py}/</div>
            <div class="cn-txt">${cnHTML(w)}</div>`
        }),
        onPass: (_, __, recordRec) => {
          finishItem();
          if (recordRec) REC.put(w.w, w.part, 'read', true);
        },
        onNextStage: advance,
        onPrevStage: retreat
      });
      return;
    }

    // 2) 看词选中文 / 听音选中文 错词
    if (it.k === 'see' || it.k === 'hear') {
      resetScene('err');
      const myRun = run;
      const live = () => myRun === run;
      const mode = it.k;
      let locked = false;
      let autoTimer = 0;

      const pool = isU1A ? U1A_LIST : isU1B ? U1_WORDS : U2_WORDS;
      const distractors = shuffle(pool.filter(x => x.w !== w.w && x.full !== w.full)).slice(0, 3);
      const opts = shuffle([w, ...distractors]);

      const headHTML = mode === 'see'
        ? `<div class="see-head" id="see-head">
            ${hasWordPic(w) ? `<div class="see-pic" id="pic-box">${wordPicSVG(w)}</div>` : ''}
            <div class="see-word-box" id="txt-box">
              <div class="big-word">${w.w}</div>
              <div class="ipa-txt">/${w.py}/</div>
              <button type="button" class="mini-spk" id="btn-word-snd" aria-label="听这个词">${ART.I.spk}<span>听读音</span></button>
            </div>
          </div>`
        : `<div class="see-head hear-head" id="see-head">
            <div class="see-word-box hear-box" id="txt-box">
              <button type="button" class="hear-spk" id="btn-word-snd" aria-label="听这个词">${ART.I.spk}</button>
              <div class="hear-tip">点喇叭再听一遍</div>
            </div>
          </div>`;

      app.innerHTML = `<div class="page stage-page">
        ${topBarHTML({ title: '错词再考', countText })}
        ${sideArrowsHTML({ prev: true, next: true, prevLabel: '上一题', nextLabel: '下一题' })}
        <main class="stage-main">
          <div class="cm-side">${strawberryHTML()}</div>
          <div class="see-card">
            ${headHTML}
            <div class="opt-grid" role="group" aria-label="选出正确的中文意思">
              ${opts.map((ow, oi) => `<button type="button" class="opt-btn" data-o="${oi}" data-w="${ow.w}">${ow.full}</button>`).join('')}
            </div>
          </div>
        </main>
        <footer class="ctrl-bar see-bar">
          <p class="status-msg" id="see-msg">${mode === 'hear' ? '上次做错的词，再听音考一次' : '上次做错的词，再看词考一次'}</p>
          <div class="btn-row">
            <button type="button" class="act-btn" id="btn-idk">不会</button>
            <button type="button" class="next-btn" id="btn-next">${lastLbl}</button>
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

      const revealHear = () => {
        if (mode !== 'hear') return;
        const sh = $('#see-head');
        if (!sh) return;
        sh.classList.remove('hear-head');
        sh.innerHTML = `${hasWordPic(w) ? `<div class="see-pic" id="pic-box">${wordPicSVG(w)}</div>` : ''}
          <div class="see-word-box" id="txt-box">
            <div class="big-word">${w.w}</div>
            <div class="ipa-txt">/${w.py}/</div>
            <button type="button" class="mini-spk" id="btn-word-snd" aria-label="听这个词">${ART.I.spk}<span>听读音</span></button>
          </div>`;
        $('#btn-word-snd').onclick = () => { ensureAC(); speakWord(); };
      };

      $('#btn-home').onclick = () => showHome();
      $('#btn-word-snd').onclick = () => { ensureAC(); speakWord(); };
      $('#arr-prev').onclick = () => { clearTimeout(autoTimer); hush(); retreat(); };
      const goFwd = () => {
        clearTimeout(autoTimer);
        hush();
        finishItem();
        advance();
      };
      $('#arr-next').onclick = goFwd;
      $('#btn-next').onclick = goFwd;

      const idkBtn = $('#btn-idk');
      idkBtn.onclick = () => {
        if (locked) return;
        ensureAC();
        clearTimeout(autoTimer);
        autoTimer = 0;
        hush();
        locked = true;
        idkBtn.disabled = true;
        $$('.opt-btn').find(x => x.dataset.w === w.w)?.classList.add('ok');
        $$('.opt-btn').forEach(x => { x.disabled = true; });
        revealHear();
        if (isU1) U1B_REC.markBad(w.w, mode);
        else REC.put(w.w, w.part, mode, false, false);
        finishItem();
        tone('no');
        $('#see-msg').textContent = `正确答案是“${w.full}”，明天再考一次`;
        speakWord();
      };

      $$('.opt-btn').forEach(btn => {
        btn.onclick = () => {
          if (locked) return;
          ensureAC();
          locked = true;
          idkBtn.disabled = true;
          const ok = btn.dataset.w === w.w;
          btn.classList.add(ok ? 'ok' : 'no');
          $$('.opt-btn').find(x => x.dataset.w === w.w)?.classList.add('ok');
          $$('.opt-btn').forEach(x => { x.disabled = true; });
          revealHear();
          if (isU1) {
            if (ok) U1B_REC.clearIfDue(w.w);
            else U1B_REC.markBad(w.w, mode);
          } else {
            REC.put(w.w, w.part, mode, ok, ok);
          }
          finishItem();
          if (ok) {
            tone('ok');
            $('#see-msg').textContent = `答对啦！${w.w} 已经记牢了`;
            speakWord();
            autoTimer = setTimeout(() => { if (live()) advance(); }, 1500);
          } else {
            tone('no');
            $('#see-msg').textContent = `正确答案是“${w.full}”，明天再考一次`;
            speakWord();
          }
        };
      });

      setTimeout(() => { if (live() && !locked) speakWord(); }, 220);
      return;
    }

    // 3) 拼写错词（sp1 / sp2 / 一单元 A / B）
    resetScene('err');
    const myRun = run;
    const live = () => myRun === run;
    const stage = !isU1 && it.k === 'sp1' ? 1 : 2;
    const U = stage === 1 && w.sp ? w.sp.map(x => x[0]) : [...w.w];
    let tile = [...U];
    if (new Set(tile).size > 1) {
      let guard = 0;
      do { tile = shuffle(tile); } while (tile.join('') === w.w && ++guard < 25);
    }
    let typed = [];
    let locked = false;
    let answered = false;
    let tries = 0;
    let autoTimer = 0;
    let spSeq = 0;

    const ipaHTML = w.sp
      ? `<div class="sp-ipa" id="sp-ipa"><i>/</i>${w.sp.map((x, i) => `<button type="button" class="p" data-p="${i}" aria-label="${x[0]} 的发音"><span>${x[1]}</span></button>`).join('')}<i>/</i></div>`
      : `<div class="ipa-txt">/${w.py}/</div>`;

    const headHTML = isU1
      ? `<div class="sp-u1-head">
          <div class="cn-txt sp-u1-cn">${cnHTML(w)}</div>
          <div class="sp-u1-sub">
            ${ipaHTML}
            <button type="button" class="mini-spk" id="btn-word-snd" aria-label="听这个词">${ART.I.spk}<span>听读音</span></button>
          </div>
        </div>`
      : `<div class="sp-head">
          <div class="see-pic sp-pic" id="pic-box">${wordPicSVG(w)}</div>
          <div class="sp-info">
            <div class="cn-txt">${cnHTML(w)}</div>
            ${ipaHTML}
            <button type="button" class="mini-spk" id="btn-word-snd" aria-label="听这个词">${ART.I.spk}<span>听读音</span></button>
          </div>
        </div>`;

    app.innerHTML = `<div class="page stage-page">
      ${topBarHTML({ title: '错词再考', countText })}
      ${sideArrowsHTML({ prev: true, next: true, prevLabel: '上一题', nextLabel: '下一题' })}
      <main class="stage-main">
        <div class="cm-side">${strawberryHTML()}</div>
        <div class="see-card sp-card ${stage === 1 ? 'blk' : 'chr'}">
          ${headHTML}
          <div class="sp-box" id="txt-box">
            <div class="sp-slot" id="sp-slot" style="--cnt:${U.length}"></div>
            <div class="sp-key" id="sp-key"></div>
          </div>
        </div>
      </main>
      <footer class="ctrl-bar see-bar">
        <p class="status-msg" id="sp-msg">上次拼错的词，再来拼一次</p>
        <div class="btn-row">
          <button type="button" class="act-btn" id="btn-idk">不会</button>
          <button type="button" class="next-btn" id="btn-next">${lastLbl}</button>
        </div>
      </footer>
    </div>`;

    const hiPhoneme = pi => {
      $$('#sp-ipa .p').forEach(b => b.classList.toggle('hi', +b.dataset.p === pi));
      $$('.sp-bxs .bx').forEach(b => b.classList.toggle('hi', +b.dataset.p === pi));
    };
    const speakWord = async () => {
      hiPhoneme(-1);
      $('#pic-box')?.classList.add('lit');
      await playFile(w.snd);
      if (live()) $('#pic-box')?.classList.remove('lit');
    };
    $$('#sp-ipa .p').forEach(b => {
      b.onclick = async () => {
        if (!w.sp) return;
        ensureAC();
        const pi = +b.dataset.p;
        if (!w.sp[pi]) return;
        hiPhoneme(pi);
        await playFile(w.sp[pi][2]);
        if (live()) hiPhoneme(-1);
      };
    });

    const recordErrSpell = clean => {
      if (isU1) {
        if (clean) U1B_REC.clearIfDue(w.w);
        else U1B_REC.markBad(w.w, 'sp2');
      } else {
        REC.put(w.w, w.part, it.origK || it.k, clean, clean);
      }
    };

    const readPhonemesThenWhole = async autoNext => {
      const mySp = ++spSeq;
      const alive = () => live() && mySp === spSeq;
      await wait(autoNext ? 500 : 200);
      if (!alive()) return;
      const slotEl = $('#sp-slot');
      const keyEl = $('#sp-key');
      if (!slotEl || !keyEl) return;
      keyEl.innerHTML = '';
      if (w.sp) {
        slotEl.outerHTML = `<div class="sp-bxs">${w.sp.map((x, i) =>
          `<div class="p bx good" data-p="${i}" style="--n:${x[0].length}"><b>${spellChunkHTML(w, i)}</b></div>`
        ).join('')}</div>`;
        for (let i = 0; i < w.sp.length; i++) {
          if (!alive()) return;
          hiPhoneme(i);
          const r = await playFile(w.sp[i][2]);
          if (!alive() || r === 'cut') return;
          hiPhoneme(-1);
          await wait(320);
        }
        if (!alive()) return;
        $$('.sp-bxs .bx').forEach(b => b.classList.add('full'));
        const r2 = await playFile(w.snd);
        if (!alive() || r2 === 'cut') return;
        $$('.sp-bxs .bx').forEach(b => b.classList.remove('full'));
      } else {
        slotEl.outerHTML = `<div class="sp-bxs"><div class="bx good full" style="--n:${Math.max(2, w.w.length)}"><b>${w.w}</b></div></div>`;
        const r2 = await playFile(w.snd);
        if (!alive() || r2 === 'cut') return;
        $$('.sp-bxs .bx').forEach(b => b.classList.remove('full'));
      }
      if (alive() && autoNext) {
        autoTimer = setTimeout(() => { if (alive()) advance(); }, 900);
      }
    };

    const draw = (cls = '') => {
      const slotEl = $('#sp-slot');
      const keyEl = $('#sp-key');
      if (!slotEl || !keyEl) return;
      slotEl.className = 'sp-slot' + (cls ? ' ' + cls : '');
      slotEl.innerHTML = U.map((x, i) => {
        const ti = typed[i];
        const filled = ti !== undefined;
        const isBad = cls === 'no' && filled && tile[ti] !== U[i];
        const len = filled ? tile[ti].length : x.length;
        return `<button type="button" style="--n:${len}" data-x="${i}" class="${filled ? 'fill' : ''}${isBad ? ' bad' : ''}" aria-label="第 ${i + 1} 格">${filled ? tile[ti] : ''}</button>`;
      }).join('');
      keyEl.innerHTML = tile.map((l, i) =>
        `<button type="button" style="--n:${l.length}" data-t="${i}"${typed.includes(i) ? ' disabled' : ''}>${l}</button>`
      ).join('');
      $$('[data-x]', slotEl).forEach(b => {
        b.onclick = () => {
          if (locked) return;
          const xi = +b.dataset.x;
          if (typed[xi] !== undefined) { typed[xi] = undefined; draw(); }
        };
      });
      $$('[data-t]', keyEl).forEach(b => {
        b.onclick = () => {
          if (locked) return;
          ensureAC();
          let i = 0;
          while (typed[i] !== undefined) i++;
          if (i >= U.length) return;
          typed[i] = +b.dataset.t;
          draw();
          if (U.every((_, j) => typed[j] !== undefined)) {
            const s = U.map((_, j) => tile[typed[j]]).join('');
            const ok = s === w.w;
            locked = true;
            if (ok) {
              answered = true;
              const idk = $('#btn-idk');
              if (idk) idk.disabled = true;
              draw('ok');
              tone('ok');
              const clean = tries === 0;
              recordErrSpell(clean);
              finishItem();
              if (clean) {
                $('#sp-msg').textContent = `拼对啦！${w.w}`;
                speakWord();
                autoTimer = setTimeout(() => { if (live()) advance(); }, 1600);
              } else {
                $('#sp-msg').textContent = w.sp ? '写对啦！跟着音再读一遍' : '写对啦！再听一遍';
                readPhonemesThenWhole(true);
              }
              return;
            }
            if (tries++ === 0) {
              draw('no');
              tone('no');
              $('#sp-msg').textContent = '红框不对，再试一次';
              autoTimer = setTimeout(() => {
                if (!live()) return;
                locked = false;
                typed = typed.map((t, j) => (tile[t] === U[j] ? t : undefined));
                draw();
                $('#sp-msg').textContent = '把不对的位置重新拼好';
              }, 1300);
              return;
            }
            answered = true;
            const idk = $('#btn-idk');
            if (idk) idk.disabled = true;
            tone('no');
            recordErrSpell(false);
            finishItem();
            $('#sp-msg').textContent = `正确写法是 ${w.w}，明天再考一次`;
            readPhonemesThenWhole(false);
          }
        };
      });
    };

    const fillCorrectTyped = () => {
      const used = new Set();
      typed = U.map(u => {
        const ti = tile.findIndex((t, idx) => t === u && !used.has(idx));
        if (ti >= 0) used.add(ti);
        return ti >= 0 ? ti : undefined;
      });
      draw();
    };

    $('#btn-home').onclick = () => showHome();
    $('#btn-word-snd').onclick = () => { ensureAC(); speakWord(); };
    $('#btn-idk').onclick = () => {
      if (answered) return;
      ensureAC();
      clearTimeout(autoTimer);
      autoTimer = 0;
      spSeq++;
      hush();
      locked = true;
      answered = true;
      $('#btn-idk').disabled = true;
      fillCorrectTyped();
      tone('no');
      recordErrSpell(false);
      finishItem();
      $('#sp-msg').textContent = `正确写法是 ${w.w}，明天再考一次`;
      readPhonemesThenWhole(false);
    };
    $('#arr-prev').onclick = () => { clearTimeout(autoTimer); spSeq++; hush(); retreat(); };
    const goFwd = () => { clearTimeout(autoTimer); spSeq++; hush(); finishItem(); advance(); };
    $('#arr-next').onclick = goFwd;
    $('#btn-next').onclick = goFwd;

    draw();
    setTimeout(() => { if (live() && !locked) speakWord(); }, 220);
  }

  // ---------- 说一说（答什么都算完成） ----------
  function startChat() {
    resetScene('chat');
    const myRun = run;
    const live = () => myRun === run;
    const chat = CFG.chat;
    let phase = 'idle';
    let ownUrl = null;
    let autoTimer = 0;

    app.innerHTML = `<div class="page stage-page">
      ${topBarHTML({ title: '说一说', countText: '1 / 1', showAuto: true })}
      ${sideArrowsHTML({ prev: true, next: true, prevLabel: '回到上一关', nextLabel: '去盖章' })}
      <main class="stage-main">
        <div class="cm-side">${strawberryHTML()}</div>
        <div class="focus-card chat-card">
          <div class="pic-box" id="pic-box">${CHAT_PICS[DAY] || CHAT_PICS[2]}</div>
          <div class="txt-box" id="txt-box">
            <div class="ask-tag">草莓问你</div>
            <div class="sent-en">${wrapWords(chat.en)}</div>
            <div class="sent-zh">${chat.zh}</div>
          </div>
          <div class="hint-row" aria-label="回答提示">
            <span class="hint-label">可以这样答：</span>
            ${chat.hints.map((h, i) => `<button type="button" class="hint-chip" data-h="${i}"><b>${h[0]}</b><small>${h[1]}</small></button>`).join('')}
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
      $('#status-msg').textContent = '轮到你了，用英语回答吧';
      const res = await MIC.hear({
        mode: 'chat',
        target: chat.hints[0]?.[0] || 'Yes, I do.',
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
      const r = await playFile(chat.snd);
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
    $('#arr-prev').onclick = () => openStage(prevStepKey('chat'));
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

  // ---------- 护照盖章（全部完成才能盖，盖第 N 天的章，结尾写“看完啦！”，不显示分数） ----------
  function showPassport() {
    if (!S.stamp && !allDone()) {
      showHome('还没有全部做完，全部做完就能盖章！');
      return;
    }
    resetScene('pass');
    const had = S.stamp;
    const stop = STOPS[DAY_IDX];
    const enTitle = stop[1].toUpperCase();
    const enSize = enTitle.length > 10 ? 27 : enTitle.length > 8 ? 33 : 40;

    const miniStamps = STOPS.map((s, i) => {
      const prevDay = i < DAY_IDX;
      const curDay = i === DAY_IDX;
      const on = prevDay || curDay;
      const sealed = prevDay || (curDay && had);
      return `<div class="mini-st${on ? ' on' : ''}${curDay ? ' cur' : ''}${sealed ? ' sealed' : ''}">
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
                <small>Unit 2</small><b>Day ${DAY}</b>
              </div>
            </div>
            <div class="pass-note">一周 7 个章，每天一个</div>
            <div class="mini-grid">${miniStamps}</div>
          </div>
          <div class="pass-right">
            <div class="stamp-target" id="stamp-target">
              <div class="stamp-hint" id="stamp-hint"${had ? ' hidden' : ''}>今天的章<br>盖在这里</div>
              <svg class="stamp-mark${had ? ' on' : ''}" id="stamp-mark" viewBox="-130 -130 260 260" aria-label="${stop[2]}印章">
                <g transform="rotate(-12)" fill="none" stroke="#c0392b">
                  <circle r="114" stroke-width="8"/>
                  <circle r="100" stroke-width="3"/>
                  <path d="M-96 -34H96M-96 42H96" stroke-width="3"/>
                  <g stroke="none" fill="#c0392b" text-anchor="middle" font-weight="700">
                    <text y="-50" font-size="22" font-family="Andika,system-ui">Unit 2 · Day ${DAY}</text>
                    <text y="16" font-size="${enSize}" font-family="Andika,system-ui">${enTitle}</text>
                    <text y="76" font-size="25">${stop[2]}</text>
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
      $('.mini-st.cur')?.classList.add('sealed');
      $('.stage-pill').textContent = '今天的章盖好了';
      $('#finish-banner').hidden = false;
    };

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
    const endDrag = () => {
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
    if (name === 'chat') return startChat();
    if (name === 'pass') return showPassport();
    if (name === 'err') {
      const items = getErrItems();
      if (!items.length) return showHome();
      const firstUndone = items.findIndex(it => !S.err[errKeyOf(it)]?.done);
      return startErrStep(idx ?? (firstUndone >= 0 ? firstUndone : 0));
    }
    const st = findStep(name);
    if (!st) return showHome();

    const rk = REC_KIND[st.kind];
    if (rk) {
      const list = getWordList(st.src);
      const anyToday = !isU1WordSrc(st.src) && list.some(w => REC.today(w.w, rk));
      if (anyToday && idx === undefined) return showSkipGate(st);
      if (st.kind === 'wread') {
        const firstUndone = list.findIndex(w => !isWordDone(st, w));
        return startWordRead(st, list.map((_, i) => i), idx ?? (firstUndone >= 0 ? firstUndone : 0));
      }
      const undone = list.map((_, i) => i).filter(i => !isWordDone(st, list[i]));
      const q = undone.length ? undone : list.map((_, i) => i);
      if (st.kind === 'wsee') return startWordChoose(st, q, 'see');
      if (st.kind === 'whear') return startWordChoose(st, q, 'hear');
      if (st.kind === 'sp1') return startWordSpell(st, q, 1);
      if (st.kind === 'sp2') return startWordSpell(st, q, 2);
    }

    if (st.kind === 'follow') {
      const list = getStepLines(st);
      const firstUndone = list.findIndex((_, i) => !S.step[st.key]?.[i]?.done);
      return startFollow(st, idx ?? (firstUndone >= 0 ? firstUndone : 0));
    }
    if (st.kind === 'recite') {
      return startRecite(st, idx);
    }
    if (st.kind === 'spell') {
      const tot = stepTotal(st);
      let firstUndone = -1;
      for (let i = 0; i < tot; i++) {
        if (!S.step[st.key]?.[i]?.done) { firstUndone = i; break; }
      }
      return startSpellStep(st, idx ?? (firstUndone >= 0 ? firstUndone : 0));
    }
    showHome();
  }

  // 供负责人验收与自动化验证的辅助接口
  window.DAKA = {
    state: () => S,
    steps: todayStepKeys,
    allDone,
    open: openStage,
    mockHear: txt => activeHandlers?.mockHear?.(txt),
    mockQuiet: () => activeHandlers?.mockQuiet?.(),
    mockMicFail: () => activeHandlers?.mockMicFail?.(),
    mockReciteOk: () => activeHandlers?.mockReciteOk?.(),
    mockReciteFail: () => activeHandlers?.mockReciteFail?.()
  };

  // 初始化
  injectArtDefs();
  const q = new URLSearchParams(location.search);
  const s = q.get('s');
  const n = q.get('n');
  openStage(s || 'home', n !== null ? +n : undefined);
})();
