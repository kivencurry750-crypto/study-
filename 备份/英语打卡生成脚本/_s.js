
(() => {
  if (window.YUXI_RD_V5) return;
  window.YUXI_RD_V5 = true;
  let state = null, subs = null;
  const subCut = (text, R, est) => {
    subs = null; const el = document.querySelector('#vsub'); if (!R || !el || el.scrollHeight <= el.clientHeight + 2) return;
    const full = el.textContent, max = el.clientWidth < 420 ? 44 : 50, bits = full.split(/(?<=[。！？；：])/).flatMap(x => x.length > max ? x.split(/(?<=[，、])/) : [x]), out = [];
    bits.forEach(x => { if (out.length && (out[out.length - 1] + x).length <= max) out[out.length - 1] += x; else out.push(x); });
    if (out.length < 2) return; const n = clean(full).length; let c = 0;
    subs = { el, at: -1, parts: out.map(x => { const p = Math.round(c / n * R.t.length); c += clean(x).length; return [p ? R.t[Math.min(p, R.t.length - 1)] * 10 - 150 : 0, x]; }) };
  };
  const clean = s => (s || '').replace(/[\s“”"'‘’（）()《》、，。！？；：—…·→]/g, '');

  function markAdj() {
    document.querySelectorAll('.v-tx .tx-p .k').forEach(el => {
      if (el.querySelector('.adj-u')) return;
      const t = el.textContent || '';
      const m = t.match(/^([^，。！？]{0,12}的)([^，。！？的]{1,6})$/);
      if (m) {
        el.innerHTML = `${m[1].replace(/&/g,'&amp;').replace(/</g,'&lt;')}<u class="adj-u">${m[2].replace(/&/g,'&amp;').replace(/</g,'&lt;')}</u>`;
      }
    });
    // 读一读记一记：大字号 2x2 分组 + “的”字加粗变色 + 名词下划线
    document.querySelectorAll('.v-list').forEach(box => {
      const h4 = box.querySelector('h4');
      if (!h4 || !h4.textContent.includes('读一读，记一记')) return;
      if (box.classList.contains('yuxi-read')) return;
      box.classList.add('yuxi-read');
      h4.innerHTML = '读一读，记一记（特点 + <b class="de-hl">的</b> + <u class="noun-u">事物</u>）';
      const fmt = p => {
        const m = p.match(/^(.+?)(的)(.+)$/);
        if (!m) return p;
        return `${m[1]}<b class="de-hl">${m[2]}</b><u class="noun-u">${m[3]}</u>`;
      };
      box.querySelectorAll('ul li').forEach(li => {
        const raw = (li.textContent || '').trim();
        const idx = raw.indexOf('：');
        if (idx < 0) return;
        const tag = raw.slice(0, idx);
        const body = raw.slice(idx + 1).trim();
        if (tag === '规律') {
          li.innerHTML = `<span class="rd-tag">规律</span><div class="rd-rule"><span class="rd-item">前面写颜色 / 样子 / 感觉</span><i>+</i><span class="rd-item"><b class="de-hl">的</b></span><i>+</i><span class="rd-item"><u class="noun-u">后面写东西</u></span></div>`;
        } else {
          const parts = body.split('、').map(s => s.trim()).filter(Boolean);
          li.innerHTML = `<span class="rd-tag">${tag}</span><div class="rd-grid">${parts.map(p => `<span class="rd-item">${fmt(p)}</span>`).join('')}</div>`;
        }
      });
    });

    // 三步法答题卡片：大字号 + 左侧彩色步骤胶囊
    document.querySelectorAll('.v-list').forEach(box => {
      const h4 = box.querySelector('h4');
      if (!h4 || !h4.textContent.includes('三步法')) return;
      if (box.classList.contains('yuxi-steps')) return;
      box.classList.add('yuxi-steps');
      box.querySelectorAll('ul li').forEach(li => {
        const raw = (li.textContent || '').trim();
        const idx = raw.indexOf('：');
        if (idx < 0) return;
        const tag = raw.slice(0, idx).trim();
        const body = raw.slice(idx + 1).trim();
        li.innerHTML = `<span class="st-tag">${tag}</span><span class="st-body">${body}</span>`;
      });
    });

    // 感情找证据卡片：大字号 + 左段号胶囊 + 右感情徽章
    document.querySelectorAll('.v-list').forEach(box => {
      const h4 = box.querySelector('h4');
      if (!h4 || !h4.textContent.includes('找证据')) return;
      if (box.classList.contains('yuxi-evid')) return;
      box.classList.add('yuxi-evid');
      box.querySelectorAll('ul li').forEach(li => {
        const raw = (li.textContent || '').trim();
        const ci = raw.indexOf('：');
        const ai = raw.indexOf('→');
        if (ci < 0 || ai < 0) return;
        const tag = raw.slice(0, ci).trim();
        const quote = raw.slice(ci + 1, ai).trim();
        const emo = raw.slice(ai + 1).trim();
        li.innerHTML = `<span class="ev-tag">${tag}</span><span class="ev-quote">${quote}</span><span class="ev-arrow">→</span><span class="ev-emo">${emo}</span>`;
      });
    });

    // 《燕子》纯文字/字词/总结页挂淡雅水彩边缘底纹
    const bd = document.querySelector('.vboard');
    if (bd) {
      const isSwallow = (document.querySelector('.vstage')?.textContent || '').includes('燕子') || location.hash.includes('yw1');
      const hasBigPic = !!bd.querySelector('.tx-pics, .v-px, .v-pic, svg.v-svg');
      if (isSwallow && !hasBigPic && window.YUXI_YP?.spring_anim?.[2]) {
        if (!window.__ywWcUrl) {
          const mm = String(window.YUXI_YP.spring_anim[2]).match(/href="(data:image\/jpeg;base64,[^"]+)"/);
          window.__ywWcUrl = mm ? mm[1] : '';
        }
        if (window.__ywWcUrl) {
          bd.style.setProperty('--yw-wc-bg', `url("${window.__ywWcUrl}")`);
          bd.setAttribute('data-yw-wc', '1');
        }
      } else {
        bd.removeAttribute('data-yw-wc');
      }
    }
  }

  function clear() {
    subs = null;
    if (!state) return;
    state.vz?.forEach(o => o.el.classList.remove('vl-on', 'vk-wait'));
    state.segs?.forEach(el => el.classList.remove('rd-on'));
    state.ks?.forEach(o => { o.el.classList.remove('k-wait'); o.el.classList.remove('k-live'); });
    state.cds?.forEach(o => { o.el.classList.remove('cd-on'); o.el.classList.remove('cd-dim'); });
    state.lis?.forEach(o => { o.el.classList.remove('li-on'); o.el.querySelectorAll('.it-on').forEach(e => e.classList.remove('it-on')); });
    state.sums?.forEach(o => { o.el.classList.remove('sum-on'); });
    state = null;
  }

  function begin(text, totalMs) {
    clear();
    markAdj();
    if (!text) return;
    const est = totalMs || Math.max(2200, text.length * 230);
    const cText = clean(text);
    const totalLen = Math.max(1, cText.length);
    // 有录音时间表的句子按录音对，没有的照旧按字数估
    const R = totalMs ? window.YUXI_RDT?.[text] : null, at = p => R ? p >= R.t.length ? est : R.t[p] * 10 : (p / totalLen) * est;
    subCut(text, R, est);

    // 数学示意图：念到 data-k 的词才出现，念到 data-l 的词就亮，念到 data-m 的词就移动
    const vz = [...document.querySelectorAll('.v-vz [data-k],.v-vz [data-l],.v-vz [data-m]')];
    if (vz.length) {
      const tm = w => { const p = cText.indexOf(clean(w)); return p < 0 ? 0 : at(p); };
      vz.forEach(el => el.classList.toggle('vk-wait', !!(el.dataset.k || el.dataset.m)));
      state = { mode: 'vz', vz: vz.map(el => ({ el, l: el.dataset.l, t: tm(el.dataset.k || el.dataset.l || el.dataset.m) })) };
      return;
    }

    // A. 多音字 / 形近字 / 会写字卡片：优先按 .a 主字和正向出现顺序匹配
    const cardEls = [...document.querySelectorAll('.v-cards .cd')];
    if (cardEls.length >= 2) {
      const cds = cardEls.map((el, idx) => {
        const a = clean(el.querySelector('.a')?.textContent || '');
        const b = clean(el.querySelector('.b')?.textContent || '');
        const c = clean(el.querySelector('.c')?.textContent || '');
        // Search main term first, then first clause of b/c (avoids 反义词 jumping ahead!)
        let pos = -1;
        if (a && a.length >= 2) pos = cText.indexOf(a);
        if (pos < 0 && b) {
          const bp = b.replace(/^意思|^读/, '').split(/[，,；;：:]/)[0];
          if (bp && bp.length >= 1) pos = cText.indexOf(bp);
        }
        if (pos < 0 && a) {
          // For single-char cards like 偶尔/尔, search after previous card
          pos = cText.indexOf(a);
        }
        if (pos < 0) pos = Math.round((idx / cardEls.length) * totalLen);
        return { el, rawPos: pos, idx };
      });
      // Special fix for 偶尔 vs 尔 (ensure 尔 waits until after 偶尔)
      if (cds.length === 2 && (cardEls[0].querySelector('.a')?.textContent || '').trim() === '偶尔') {
        cds[0].rawPos = 0;
        const p2 = cText.indexOf('不是耳朵');
        cds[1].rawPos = p2 >= 0 ? p2 : Math.round(totalLen * 0.5);
      }
      cds.forEach(o => {
        o.t = at(o.rawPos);
      });
      state = { mode: 'cards', cds, seq: R?.i, activeIdx: -1 };
      return;
    }

    // B. 知识小结 .v-sum li：逐条加下划线，读完去掉
    const sumEls = [...document.querySelectorAll('.v-sum li')];
    if (sumEls.length >= 2) {
      const cues = [
        ['样子', '第一', '羽毛'],
        ['春天', '第二', '赶集'],
        ['动作', '第三', '斜飞'],
        ['停歇', '第四', '五线谱'],
        ['感情', '第五', '喜爱'],
      ];
      const sums = sumEls.map((el, idx) => {
        const label = clean((el.textContent || '').split(/[：:]/)[0]);
        let pos = -1;
        for (const k of (cues[idx] || [label])) {
          const p = cText.indexOf(k);
          if (p >= 0 && (pos < 0 || p < pos)) pos = p;
        }
        if (pos < 0 && label) pos = cText.indexOf(label);
        if (pos < 0) pos = Math.round((idx / sumEls.length) * totalLen);
        return { el, t: at(pos) };
      });
      state = { mode: 'sum', sums, seq: R?.i, activeIdx: -1 };
      return;
    }

    // C. 列表页（读一读记一记、感情找证据、三步法）：读到哪行高亮哪行
    const liEls = [...document.querySelectorAll('.v-list ul li')];
    if (liEls.length >= 2) {
      const lis = liEls.map((el, idx) => {
        const raw = el.textContent || '';
        let pos = -1;
        // Ordered cues for known multi-row slides
        if (raw.includes('乌黑的羽毛')) pos = cText.indexOf('第一组') >= 0 ? cText.indexOf('第一组') : cText.indexOf('乌黑');
        else if (raw.includes('光彩夺目的图画')) pos = cText.indexOf('第二组') >= 0 ? cText.indexOf('第二组') : cText.indexOf('光彩夺目');
        else if (raw.startsWith('规律：')) pos = cText.indexOf('规律');
        else if (raw.startsWith('第 1 段')) pos = cText.indexOf('第一段');
        else if (raw.startsWith('第 2 段')) pos = cText.indexOf('第二段');
        else if (raw.startsWith('第 5 段')) pos = cText.indexOf('最后还说');
        else if (raw.startsWith('①')) pos = cText.indexOf('第一步');
        else if (raw.startsWith('②')) pos = cText.indexOf('第二步');
        else if (raw.startsWith('③')) pos = cText.indexOf('第三步');
        if (pos < 0) {
          const kp = clean(raw.replace(/^.*：/, '')).slice(0, 4);
          if (kp) pos = cText.indexOf(kp);
        }
        if (pos < 0) pos = Math.round((idx / liEls.length) * totalLen);
        return { el, t: at(pos) };
      });
      state = { mode: 'list', lis, seq: R?.i, activeIdx: -1 };
      return;
    }

    // D. 课文页 TX：高亮词顺序显现 或 分句跟随下划线
    const p = document.querySelector('.v-tx .tx-p p');
    if (!p) return;
    const kEls = [...p.querySelectorAll('.k')];
    if (kEls.length >= 2) {
      const matches = kEls.map(el => {
        const w = clean(el.textContent);
        let pos = w ? cText.indexOf(w) : -1;
        if (pos < 0 && w.length >= 2) pos = cText.indexOf(w.slice(-2));
        return { el, pos };
      });
      const hitCount = matches.filter(m => m.pos >= 0).length;
      if (hitCount >= 2) {
        const ks = matches.map((m, idx) => {
          const pos = m.pos >= 0 ? m.pos : Math.round((idx / matches.length) * totalLen);
          m.el.classList.add('k-wait');
          return { el: m.el, t: at(pos) };
        });
        state = { mode: 'seq', ks, activeIdx: -1 };
      }
      return;
    }
    if (kEls.length === 0) {
      const raw = p.innerText || p.textContent || '';
      const parts = raw.match(/[^，。！？；：—]+[，。！？；：—]*/g) || [raw];
      // Match EACH clause independently in cText (fixes split-sentence reading like 千条万条！)
      const matched = parts.map(part => {
        const cp = clean(part);
        if (cp.length < 2) return null;
        const idx = cText.indexOf(cp);
        if (idx >= 0) return { start: idx, end: idx + cp.length };
        // Try first 4 chars fallback
        const p2 = cText.indexOf(cp.slice(0, Math.min(4, cp.length)));
        if (p2 >= 0) return { start: p2, end: p2 + cp.length };
        return null;
      });
      if (matched.some(x => x !== null)) {
        p.innerHTML = parts.map(x => `<span class="rd-seg">${x.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</span>`).join('');
        const segs = [...p.querySelectorAll('.rd-seg')];
        const times = matched.map(m => m ? [at(m.start), at(m.end)] : null);
        state = { mode: 'read', segs, times, activeIdx: -1 };
      }
    }
  }

  function pos(ms) {
    if (subs) { let k = 0; subs.parts.forEach((x, i) => { if (ms >= x[0]) k = i; }); if (k !== subs.at) { subs.at = k; subs.el.textContent = subs.parts[k][1]; } }
    if (!state) return;
    if (state.seq) {
      let k = -1; state.seq.forEach((x, i) => { if (ms >= x[0]) k = i; });
      if (k === state.activeIdx) return; state.activeIdx = k;
      const [cur, w] = k < 0 ? [-1] : [].concat(state.seq[k][1]);
      state.cds?.forEach((o, i) => { o.el.classList.toggle('cd-on', i === cur); o.el.classList.toggle('cd-dim', cur >= 0 && i !== cur); });
      state.sums?.forEach((o, i) => o.el.classList.toggle('sum-on', i === cur));
      state.lis?.forEach((o, i) => { o.el.classList.toggle('li-on', i === cur); o.el.querySelectorAll('.rd-item').forEach((e, j) => e.classList.toggle('it-on', i === cur && j === w)); });
      return;
    }
    if (state.mode === 'vz') {
      let cur = -1; state.vz.forEach((o, i) => { if (o.l && ms >= o.t && (cur < 0 || o.t >= state.vz[cur].t)) cur = i; });
      state.vz.forEach((o, i) => { if (o.l) o.el.classList.toggle('vl-on', i === cur); else o.el.classList.toggle('vk-wait', ms < o.t); });
      return;
    }
    if (state.mode === 'cards') {
      let cur = -1;
      for (let i = 0; i < state.cds.length; i++) if (ms >= state.cds[i].t && (cur < 0 || state.cds[i].t >= state.cds[cur].t)) cur = i;
      if (cur !== state.activeIdx) {
        state.cds.forEach((o, i) => {
          o.el.classList.toggle('cd-on', i === cur);
          o.el.classList.toggle('cd-dim', cur >= 0 && i !== cur);
        });
        state.activeIdx = cur;
      }
    } else if (state.mode === 'sum') {
      let cur = -1;
      for (let i = 0; i < state.sums.length; i++) if (ms >= state.sums[i].t) cur = i;
      if (cur !== state.activeIdx) {
        state.sums.forEach((o, i) => o.el.classList.toggle('sum-on', i === cur));
        state.activeIdx = cur;
      }
    } else if (state.mode === 'list') {
      let cur = -1;
      for (let i = 0; i < state.lis.length; i++) if (ms >= state.lis[i].t) cur = i;
      if (cur !== state.activeIdx) {
        state.lis.forEach((o, i) => o.el.classList.toggle('li-on', i === cur));
        state.activeIdx = cur;
      }
    } else if (state.mode === 'seq') {
      for (let i = 0; i < state.ks.length; i++) {
        if (ms >= state.ks[i].t) state.ks[i].el.classList.remove('k-wait');
      }
    } else if (state.mode === 'read') {
      let cur = -1;
      for (let i = 0; i < state.times.length; i++) {
        const tm = state.times[i];
        if (tm && ms >= tm[0] - 80 && ms <= tm[1] + 240) { cur = i; break; }
      }
      if (cur !== state.activeIdx) {
        state.segs.forEach((el, i) => el.classList.toggle('rd-on', i === cur));
        state.activeIdx = cur;
      }
    }
  }
  // 监听课件切页：不用等播放触发，切到该页或拖动进度条瞬间就应用排版与水彩底纹
  let _moTimer = null;
  const _mo = new MutationObserver(() => {
    if (_moTimer) return;
    _moTimer = requestAnimationFrame(() => { _moTimer = null; markAdj(); });
  });
  const _startMo = () => {
    const root = document.getElementById('app') || document.body;
    _mo.observe(root, { childList: true, subtree: true });
    markAdj();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', _startMo);
  else _startMo();
  window.YUXI_RD = { begin, pos, clear };
})();
