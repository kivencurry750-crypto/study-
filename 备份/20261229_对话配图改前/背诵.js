// 两页背诵共用模块（第一页“看对话” + 第二页“背诵”，一、二单元共用）
(() => {
  const RECITE_WHO = {
    '1At': ['张鹏', 'Amy', '张鹏', '张鹏', 'Amy', '张鹏'],
    '1Bt': ['Amy', '邻居妈妈', 'Amy', '邻居妈妈', '邻居爸爸'],
    '2At': ['绿衣男孩', '绿衣男孩', '紫衣男孩', '紫衣男孩', '绿衣男孩', '绿衣男孩', '绿衣男孩'],
    '2Bt': ['John', '吴斌斌', '吴斌斌', 'John', '吴斌斌', 'John']
  };

  const RECITE_PICS = {
    '1Bt': [
      '做页面/打卡/对话图/1b1.jpg',
      '做页面/打卡/对话图/1b1.jpg',
      '做页面/打卡/对话图/1b1.jpg',
      '做页面/打卡/对话图/1b2.jpg',
      '做页面/打卡/对话图/1b2.jpg'
    ],
    '2Bt': [
      '做页面/打卡/对话图/2b1.jpg',
      '做页面/打卡/对话图/2b1.jpg',
      '做页面/打卡/对话图/2b2.jpg',
      '做页面/打卡/对话图/2b2.jpg',
      '做页面/打卡/对话图/2b3.jpg',
      '做页面/打卡/对话图/2b3.jpg'
    ]
  };

  function reciteStartHint(en) {
    const ws = String(en || '').trim().split(/\s+/).filter(Boolean);
    if (ws.length <= 1) return '';
    if (ws.length === 2) return ws[0] + ' ...';
    return ws.slice(0, 2).join(' ') + ' ...';
  }

  function hasGlossWord(el) {
    if (!el) return false;
    const raw = el.textContent.replace(/[’‘]/g, "'").match(/[A-Za-z][A-Za-z']*/)?.[0];
    const key = raw?.toLowerCase();
    return !!(key && typeof GLOSS !== 'undefined' && GLOSS[key]);
  }

  function openReciteTwoPage(ctx) {
    const {
      app, st, list, S, RECITE_REC, scoreRecite,
      topBarHTML, strawberryHTML, wrapWords, linePicHTML, imgHTML,
      resetScene, getRun, hush, playFile, tone, MIC, ensureAC, closeGloss,
      setStepItem, addReciteMiss, finishReciteStage, lastBtnLabelFor, showHome,
      isMicUnavailable, setMicUnavailable, setActiveHandlers
    } = ctx;

    const total = list.length;
    const mode = st.mode || 'cn';
    const whoList = RECITE_WHO[st.seg] || [];
    const whoOf = i => whoList[i] || `第 ${i + 1} 句`;
    const dueSet = new Set(RECITE_REC.getDueIndices(st.seg, total));
    const fails = new Array(total).fill(0);

    const isDone = i => !!S.step[st.key]?.[i]?.done;
    const isMiss = i => !!S.step[st.key]?.[i]?.done && !!S.step[st.key]?.[i]?.miss;
    const isOk = i => !!S.step[st.key]?.[i]?.done && !S.step[st.key]?.[i]?.miss;
    const doneCount = () => {
      let n = 0;
      for (let i = 0; i < total; i++) if (isDone(i)) n++;
      return n;
    };

    const getPicHTML = i => {
      const line = list[i];
      if (!line) return '';
      if (line.recitePic) return imgHTML(line.recitePic);
      const mapped = RECITE_PICS[st.seg]?.[i];
      if (mapped) return imgHTML(mapped);
      return linePicHTML(st.src, line);
    };

    const findNextUndone = afterIdx => {
      for (let i = 0; i < total; i++) {
        if (!isDone(i) && dueSet.has(i)) return i;
      }
      for (let i = afterIdx + 1; i < total; i++) {
        if (!isDone(i)) return i;
      }
      for (let i = 0; i <= afterIdx && i < total; i++) {
        if (!isDone(i)) return i;
      }
      return -1;
    };

    // ==================== 第一页：看对话 ====================
    function renderReadPage() {
      resetScene(st.key + '-read');
      const myRun = getRun();
      const live = () => getRun() === myRun;
      const done = doneCount();
      let shownPic = null;
      let playingAll = false;
      let playTok = 0;

      app.innerHTML = `<div class="page stage-page rd-page">
        ${topBarHTML({ title: st.title, countText: `${done} / ${total}`, showAuto: false })}
        <main class="stage-main recite-main">
          <div class="cm-side">${strawberryHTML()}</div>
          <div class="focus-card recite-card">
            <div class="pic-box rd-pic" id="recite-pic"></div>
            <div class="rd-list" id="rd-list">
              ${list.map((line, i) => `
                <div class="rd-line" data-i="${i}">
                  <span class="rd-who">${whoOf(i)}</span>
                  <div class="rd-body">
                    <div class="rd-en">${wrapWords(line.en)}</div>
                    <div class="rd-zh">${line.zh}</div>
                  </div>
                  <span class="rd-spk" aria-hidden="true">${ART.I.spk}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </main>
        <footer class="ctrl-bar recite-bar">
          <div class="btn-row">
            <button type="button" class="act-btn" id="rd-all">${ART.I.spk}<span>整段听一遍</span></button>
            <button type="button" class="go-btn" id="rd-start">${done > 0 && done < total ? '接着背诵' : '开始背诵'}</button>
          </div>
        </footer>
      </div>`;

      const showPicFor = i => {
        const box = app.querySelector('#recite-pic');
        if (!box) return;
        const html = getPicHTML(i);
        if (html === shownPic) return;
        shownPic = html;
        box.classList.remove('pic-miss');
        if (!html) {
          box.classList.add('pic-miss');
          box.innerHTML = '';
        } else {
          box.innerHTML = html;
        }
      };

      const setPlayingLine = idx => {
        app.querySelectorAll('.rd-line').forEach(el => {
          el.classList.toggle('playing', +el.dataset.i === idx);
        });
      };

      const updateAllBtn = on => {
        const b = app.querySelector('#rd-all');
        if (!b) return;
        b.classList.toggle('playing', !!on);
        const sp = b.querySelector('span');
        if (sp) sp.textContent = on ? '停下' : '整段听一遍';
      };

      const stopAll = () => {
        playingAll = false;
        playTok++;
        hush();
        updateAllBtn(false);
        setPlayingLine(-1);
      };

      app.querySelector('#btn-home').onclick = () => showHome();
      app.querySelector('#rd-start').onclick = () => {
        ensureAC();
        stopAll();
        renderRecitePage();
      };

      app.querySelector('#rd-all').onclick = async () => {
        ensureAC();
        closeGloss();
        if (playingAll) {
          stopAll();
          return;
        }
        playingAll = true;
        const myTok = ++playTok;
        updateAllBtn(true);
        for (let i = 0; i < total; i++) {
          if (!live() || myTok !== playTok || !playingAll) break;
          setPlayingLine(i);
          showPicFor(i);
          app.querySelector(`.rd-line[data-i="${i}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          const r = await playFile(list[i].snd);
          if (!live() || myTok !== playTok || !playingAll || r === 'cut') break;
          if (i < total - 1) {
            await new Promise(res => setTimeout(res, 350));
          }
        }
        if (live() && myTok === playTok) {
          playingAll = false;
          updateAllBtn(false);
          setPlayingLine(-1);
        }
      };

      app.querySelectorAll('.rd-line').forEach(el => {
        el.onclick = async ev => {
          const tw = ev.target.closest('.tap-w');
          if (tw && hasGlossWord(tw)) return;
          ensureAC();
          closeGloss();
          const i = +el.dataset.i;
          playingAll = false;
          updateAllBtn(false);
          const myTok = ++playTok;
          setPlayingLine(i);
          showPicFor(i);
          const r = await playFile(list[i].snd);
          if (live() && myTok === playTok && r !== 'cut') {
            setPlayingLine(-1);
          }
        };
      });

      showPicFor(0);
    }

    // ==================== 第二页：背诵 ====================
    function renderRecitePage() {
      resetScene(st.key);
      const myRun = getRun();
      const live = () => getRun() === myRun;
      let shownPic = null;
      let recIdx = -1;
      let selIdx = -1;
      let playingIdx = -1;
      let lastIdx = -1;
      let micFailed = false;
      let nextHintIdx = findNextUndone(-1);

      app.innerHTML = `<div class="page stage-page rc-page">
        ${topBarHTML({ title: st.title, countText: `${doneCount()} / ${total}`, showAuto: false })}
        <main class="stage-main recite-main">
          <div class="cm-side">${strawberryHTML()}</div>
          <div class="focus-card recite-card">
            <div class="pic-box rc-pic" id="recite-pic"></div>
            <div class="rc-list" id="rc-list"></div>
          </div>
        </main>
        <footer class="ctrl-bar recite-bar">
          <p class="status-msg" id="rc-msg"></p>
          <div class="btn-row">
            <button type="button" class="act-btn" id="rc-back">回去看对话</button>
            <button type="button" class="next-btn" id="rc-done" hidden>${lastBtnLabelFor(st.key)}</button>
          </div>
        </footer>
      </div>`;

      const showPicFor = i => {
        const box = app.querySelector('#recite-pic');
        if (!box) return;
        const html = getPicHTML(i);
        if (html === shownPic) return;
        shownPic = html;
        box.classList.remove('pic-miss');
        if (!html) {
          box.classList.add('pic-miss');
          box.innerHTML = '';
        } else {
          box.innerHTML = html;
        }
      };

      const setMsg = txt => {
        const el = app.querySelector('#rc-msg');
        if (el) el.textContent = txt;
      };

      const updateHeaderAndDone = () => {
        const n = doneCount();
        const cnt = app.querySelector('.step-cnt');
        if (cnt) cnt.textContent = `${n} / ${total}`;
        const doneBtn = app.querySelector('#rc-done');
        if (doneBtn) {
          doneBtn.hidden = n < total;
          doneBtn.textContent = lastBtnLabelFor(st.key);
        }
      };

      const renderLines = (scrollIdx = -1) => {
        const listEl = app.querySelector('#rc-list');
        if (!listEl) return;
        const noMic = isMicUnavailable() || micFailed;
        listEl.innerHTML = list.map((line, i) => {
          const ok = isOk(i);
          const miss = isMiss(i);
          const done = ok || miss;
          const isDue = !done && dueSet.has(i);
          const cls = [
            'rc-line',
            ok ? 'ok' : '',
            miss ? 'miss' : '',
            recIdx === i ? 'rec active' : (selIdx === i ? 'active' : ''),
            playingIdx === i ? 'playing' : '',
            !done && recIdx !== i && selIdx !== i && i === nextHintIdx ? 'next-hint' : '',
            isDue ? 'due' : ''
          ].filter(Boolean).join(' ');

          let blankHTML = '&nbsp;';
          if (ok) {
            blankHTML = `<span class="rc-en">${wrapWords(line.en)}</span><span class="rc-chk" aria-label="背对了">✓</span>`;
          } else if (miss) {
            blankHTML = `<span class="rc-en">${wrapWords(line.en)}</span>`;
          } else if (recIdx === i) {
            blankHTML = '<span class="rc-listening">正在听你背…</span>';
          }

          let hintHTML = '';
          if (!done) {
            if (mode === 'cn') {
              const startW = reciteStartHint(line.en);
              hintHTML = `<div class="rc-hint"><span class="rc-zh">${line.zh}</span>${startW ? `<span class="rc-start-hint">${startW}</span>` : ''}</div>`;
            } else if (mode === 'pic') {
              hintHTML = `<div class="rc-hint"><span class="rc-zh">${line.zh}</span></div>`;
            }
          }

          let actsHTML = '';
          if (!done) {
            if (noMic && selIdx === i) {
              actsHTML = `<div class="rc-acts">
                <button type="button" class="rc-btn rc-self" data-self="${i}">我背出来了</button>
                <button type="button" class="rc-btn rc-idk" data-idk="${i}">不会</button>
              </div>`;
            } else if (fails[i] >= 2) {
              actsHTML = `<div class="rc-acts">
                <button type="button" class="rc-btn rc-idk" data-idk="${i}">不会</button>
              </div>`;
            }
            if (!noMic) actsHTML = `<span class="rc-mic${recIdx === i ? ' on' : ''}" aria-hidden="true">${ART.I.mic}</span>` + actsHTML;
          } else {
            actsHTML = `<div class="rc-acts">
              <button type="button" class="rc-spk" data-spk="${i}" aria-label="听这一句">${ART.I.spk}</button>
            </div>`;
          }

          return `<div class="${cls}" data-i="${i}">
            <div class="rc-head">
              ${isDue ? '<span class="rc-due">先练这句</span>' : ''}
              <span class="rc-who">${whoOf(i)}</span>
            </div>
            <div class="rc-mid">
              <div class="rc-blank${done ? ' revealed' : ''}">${blankHTML}</div>
              ${hintHTML}
            </div>
            ${actsHTML}
          </div>`;
        }).join('');

        // 绑定事件
        listEl.querySelectorAll('.rc-self').forEach(btn => {
          btn.onclick = ev => {
            ev.stopPropagation();
            ensureAC();
            markLineOk(+btn.dataset.self, null);
          };
        });

        listEl.querySelectorAll('.rc-idk').forEach(btn => {
          btn.onclick = ev => {
            ev.stopPropagation();
            doIdk(+btn.dataset.idk);
          };
        });

        listEl.querySelectorAll('.rc-spk').forEach(btn => {
          btn.onclick = ev => {
            ev.stopPropagation();
            playRevealedLine(+btn.dataset.spk);
          };
        });

        listEl.querySelectorAll('.rc-line').forEach(el => {
          el.onclick = ev => {
            if (ev.target.closest('.rc-self') || ev.target.closest('.rc-idk') || ev.target.closest('.rc-spk')) return;
            const tw = ev.target.closest('.tap-w');
            if (tw && hasGlossWord(tw)) return;
            const i = +el.dataset.i;
            if (isDone(i)) {
              playRevealedLine(i);
              return;
            }
            onTapBlankLine(i);
          };
        });

        if (scrollIdx >= 0) {
          listEl.querySelector(`.rc-line[data-i="${scrollIdx}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
        updateHeaderAndDone();
      };

      const playRevealedLine = async i => {
        ensureAC();
        closeGloss();
        MIC.kill();
        recIdx = -1;
        selIdx = -1;
        playingIdx = i;
        showPicFor(i);
        renderLines();
        const r = await playFile(list[i].snd);
        if (live() && r !== 'cut') {
          playingIdx = -1;
          renderLines();
        }
      };

      const markLineOk = (i, stars) => {
        if (i < 0 || i >= total) return;
        MIC.kill();
        hush();
        recIdx = -1;
        selIdx = -1;
        playingIdx = -1;
        RECITE_REC.clearIfDue(st.seg, i);
        dueSet.delete(i);
        const prev = S.step[st.key]?.[i]?.stars ?? 0;
        setStepItem(st.key, i, {
          done: true,
          miss: false,
          stars: stars == null ? (S.step[st.key]?.[i]?.stars ?? null) : Math.max(prev, stars)
        });
        tone('ok');
        nextHintIdx = findNextUndone(i);
        if (nextHintIdx >= 0) {
          showPicFor(nextHintIdx);
          setMsg('背出来啦！点下一条横线继续背');
        } else {
          showPicFor(i);
          setMsg('整段都背完啦！真棒！');
        }
        renderLines(nextHintIdx >= 0 ? nextHintIdx : i);
      };

      const doIdk = async i => {
        if (i < 0 || i >= total || isDone(i)) return;
        ensureAC();
        closeGloss();
        MIC.kill();
        hush();
        recIdx = -1;
        selIdx = -1;
        RECITE_REC.markBad(st.seg, i);
        addReciteMiss(st.key, i);
        setStepItem(st.key, i, { done: true, miss: true, stars: null });
        nextHintIdx = findNextUndone(i);
        playingIdx = i;
        showPicFor(i);
        setMsg('没关系，听草莓读一遍');
        renderLines(i);
        const r = await playFile(list[i].snd);
        if (!live() || r === 'cut') return;
        playingIdx = -1;
        if (nextHintIdx >= 0) {
          showPicFor(nextHintIdx);
          setMsg('这句先过啦，点下一条横线继续背');
        } else {
          setMsg('整段都背完啦！可以点下面继续');
        }
        renderLines(nextHintIdx >= 0 ? nextHintIdx : -1);
      };

      const handleRecResult = (i, res) => {
        if (!live()) return;
        if (res.dead) return;
        recIdx = -1;

        if (res.err) {
          micFailed = true;
          setMicUnavailable(true);
          selIdx = i;
          setMsg('话筒现在不能用，背完点“我背出来了”或“不会”');
          renderLines(i);
          return;
        }
        micFailed = false;
        setMicUnavailable(false);

        if (res.quiet) {
          setMsg('没听到声音，点这条横线再背一次');
          renderLines(i);
          return;
        }

        if (!res.alts) {
          markLineOk(i, null);
          return;
        }

        const scored = scoreRecite(list[i].en, res.alts);
        if (scored.ok) {
          markLineOk(i, scored.star);
          return;
        }

        fails[i] = (fails[i] || 0) + 1;
        setMsg(
          fails[i] >= 2
            ? '还没背完整，点横线再试，或点右边“不会”'
            : '还没背完整，点这条横线再试一次'
        );
        renderLines(i);
      };

      const startLineRec = async i => {
        if (!live()) return;
        ensureAC();
        closeGloss();
        hush();
        playingIdx = -1;
        selIdx = -1;
        lastIdx = i;
        recIdx = i;
        showPicFor(i);
        setMsg('轮到你背这一句啦（说完自动停，也可再点这一行）');
        renderLines(i);

        const res = await MIC.hear({
          mode: 'sentence',
          target: list[i].en,
          auto: true,
          onBusy: () => {
            if (!live() || recIdx !== i) return;
            setMsg('正在听你背的…');
          },
          good: alts => scoreRecite(list[i].en, alts).p >= 0.85
        });
        handleRecResult(i, res);
      };

      const onTapBlankLine = i => {
        if (recIdx === i) {
          MIC.stop();
          return;
        }
        MIC.kill();
        hush();
        playingIdx = -1;
        lastIdx = i;
        showPicFor(i);

        if (isMicUnavailable() || micFailed) {
          recIdx = -1;
          selIdx = i;
          setMsg('话筒现在不能用，背完点“我背出来了”或“不会”');
          renderLines(i);
          return;
        }

        startLineRec(i);
      };

      const pickMockTarget = () => {
        if (recIdx >= 0 && !isDone(recIdx)) return recIdx;
        if (selIdx >= 0 && !isDone(selIdx)) return selIdx;
        if (lastIdx >= 0 && !isDone(lastIdx)) return lastIdx;
        if (nextHintIdx >= 0 && !isDone(nextHintIdx)) return nextHintIdx;
        return findNextUndone(-1);
      };

      setActiveHandlers({
        mockHear: text => {
          const t = pickMockTarget();
          if (t < 0) return;
          MIC.kill(); hush();
          handleRecResult(t, { url: null, quiet: false, alts: [text] });
        },
        mockQuiet: () => {
          const t = pickMockTarget();
          if (t < 0) return;
          MIC.kill(); hush();
          handleRecResult(t, { url: null, quiet: true, alts: [] });
        },
        mockMicFail: () => {
          const t = pickMockTarget();
          if (t < 0) return;
          MIC.kill(); hush();
          handleRecResult(t, { err: 'no-mic' });
        },
        mockReciteOk: () => {
          const t = pickMockTarget();
          if (t < 0) return;
          MIC.kill(); hush();
          handleRecResult(t, { url: null, quiet: false, alts: [list[t].en] });
        },
        mockReciteFail: () => {
          const t = pickMockTarget();
          if (t < 0) return;
          MIC.kill(); hush();
          handleRecResult(t, { url: null, quiet: false, alts: ['zzz'] });
        }
      });

      app.querySelector('#btn-home').onclick = () => showHome();
      app.querySelector('#rc-back').onclick = () => {
        ensureAC();
        MIC.kill();
        hush();
        renderReadPage();
      };
      app.querySelector('#rc-done').onclick = () => {
        ensureAC();
        MIC.kill();
        hush();
        finishReciteStage(st);
      };

      const initIdx = nextHintIdx >= 0 ? nextHintIdx : 0;
      showPicFor(initIdx);
      setMsg(
        nextHintIdx >= 0
          ? '点哪条横线就背哪一句，不按顺序也行'
          : '整段都背完啦！可以点下面继续'
      );
      renderLines(initIdx);
    }

    renderReadPage();
  }

  // 宽屏：图放左边、对话放右边，整段一屏看全
  const css = document.createElement('style');
  css.textContent = `.rc-mic{flex:none;width:36px;height:36px;border-radius:50%;background:#7440c4;color:#fff;display:grid;place-items:center}
  .rc-mic svg{width:20px;height:20px}.rc-mic.on{background:#e0452b}
  @media (min-width:900px) and (min-height:520px){
    .recite-main .cm-side{display:none}
    .recite-main .recite-card{display:grid!important;grid-template-columns:minmax(0,38%) minmax(0,1fr);gap:20px;align-items:center;width:min(1180px,94vw)!important;max-width:none!important}
    .recite-main .recite-card .pic-box{width:100%!important;height:auto!important;max-height:none!important;aspect-ratio:1040/578;margin:0!important}
    .recite-main .recite-card .rd-list,.recite-main .recite-card .rc-list{max-height:100%;overflow:auto;align-self:center;width:100%;gap:5px}
    .recite-main .rc-line{padding-top:4px!important;padding-bottom:4px!important;min-height:0!important}
    .recite-main .rc-blank{min-height:28px!important}
  }
  @media not all and (min-width:900px) and (min-height:520px){
    .recite-main .recite-card .pic-box{width:auto!important;max-width:100%!important;height:min(30vh,56vw)!important;max-height:none!important;aspect-ratio:1040/578!important;margin:0 auto!important}
  }`;
  document.head.appendChild(css);

  window.openReciteTwoPage = openReciteTwoPage;
})();
