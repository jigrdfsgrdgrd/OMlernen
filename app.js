/* ==========================================================================
   OM Lernen — App Engine
   4 Tabs (Üben · Videos · Kapitel · Spicker), 8 Interactive Formats
   (MC, Slider, Match, Order, Formel-Lücke, Table-Tap, Matrix-Tap, Blitz-Swipe),
   Probeklausur, Midnight Slate Evening Mode, Web-Audio, localStorage + Cookie
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'om_lernen_progress_v1';
  const COOKIE_KEY = 'om_prog_v1';
  const THEME_KEY = 'om_theme_v1';
  const SOUND_KEY = 'om_sound_v1';
  const LEVEL_KEY = 'om_level_v1';
  const ROUND_SIZE = 8;
  const BLITZ_SIZE = 10;
  const EXAM_SIZE = 15;
  const DAILY_GOAL = 8;
  const RING_CIRCUMFERENCE = 2 * Math.PI * 25;

  const TOPICS = window.OM_TOPICS || [];
  const VIDEOS = window.OM_VIDEOS || [];
  const CHEATSHEET = window.OM_CHEATSHEET || [];
  const QUESTIONS = window.OM_QUESTIONS || [];

  const HERO_POOL = [
    { img: './assets/compass-desk.jpg', caption: 'Die 4 V, Leistungsziele & Little’s Law im Überblick' },
    { img: './assets/drafting-curve.jpg', caption: 'Nachfrageprognosen — von Regression bis Tracking Signal' },
    { img: './assets/workshop-gears.jpg', caption: 'MünsterRad & Druckerei: Engpässe souverän erkennen' },
    { img: './assets/marble-queue.jpg', caption: 'M/M/1-Warteschlangen — warum 95 % Auslastung teuer wird' },
    { img: './assets/glass-bottles.jpg', caption: 'Hinnerk-Cola: Regelkarten, Six Sigma & Cp vs. Cpk' },
    { img: './assets/warehouse-crates.jpg', caption: 'EOQ, Sicherheitsbestand & Newsvendor entspannt üben' },
    { img: './assets/blueprint-blocks.jpg', caption: 'Chase, Level, MPS & RCCP klar strukturiert' }
  ];

  // -------------------- Gentle Acoustic Web Audio --------------------

  let audioCtx = null;
  let soundEnabled = true;

  try {
    const savedSound = localStorage.getItem(SOUND_KEY);
    if (savedSound === '0') soundEnabled = false;
  } catch (_) {}

  function ensureAudio() {
    if (!soundEnabled) return null;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    } catch (_) {
      return null;
    }
  }

  function playTone(freq, dur, vol, type, delay) {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime + (delay || 0);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_) {}
  }

  const sfx = {
    tap() { playTone(490, 0.05, 0.032, 'triangle', 0); },
    correct() {
      playTone(493.88, 0.13, 0.052, 'sine', 0);      // B4
      playTone(659.25, 0.21, 0.052, 'sine', 0.07);   // E5
    },
    wrong() {
      playTone(220, 0.15, 0.044, 'triangle', 0);
      playTone(185, 0.17, 0.034, 'triangle', 0.07);
    },
    finish() {
      playTone(493.88, 0.17, 0.044, 'sine', 0);
      playTone(659.25, 0.17, 0.044, 'sine', 0.085);
      playTone(739.99, 0.3, 0.048, 'sine', 0.17);
    }
  };

  // -------------------- Theme (Alabaster Paper / Midnight Slate) --------------------

  function isDarkTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function applyTheme(dark) {
    if (dark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    const meta = document.getElementById('meta-theme-color');
    if (meta) meta.setAttribute('content', dark ? '#12161C' : '#F3F4F0');
    try { localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light'); } catch (_) {}
    if (el.iconMoon && el.iconSun) {
      el.iconMoon.classList.toggle('hidden', dark);
      el.iconSun.classList.toggle('hidden', !dark);
    }
    if (el.chkDarkMode) el.chkDarkMode.checked = dark;
  }

  // -------------------- Persistence (localStorage + Cookie Backup) --------------------

  function defaultProgress() {
    return {
      mastered: [],
      missed: [],
      seen: [],
      watchedVideos: [],
      streak: 0,
      lastDate: null,
      todayDate: null,
      todayCount: 0,
      totalAnswered: 0
    };
  }

  function readCookie(name) {
    const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    return match ? decodeURIComponent(match[1]) : null;
  }

  function writeCookie(name, value, days) {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
  }

  function loadProgress() {
    let raw = null;
    try { raw = localStorage.getItem(STORAGE_KEY); } catch (_) {}
    if (!raw) raw = readCookie(COOKIE_KEY);
    if (!raw) return defaultProgress();

    try {
      const p = JSON.parse(raw);
      return {
        mastered: Array.isArray(p.mastered) ? p.mastered : [],
        missed: Array.isArray(p.missed) ? p.missed : [],
        seen: Array.isArray(p.seen) ? p.seen : [],
        watchedVideos: Array.isArray(p.watchedVideos) ? p.watchedVideos : [],
        streak: Number.isFinite(p.streak) ? p.streak : 0,
        lastDate: typeof p.lastDate === 'string' ? p.lastDate : null,
        todayDate: typeof p.todayDate === 'string' ? p.todayDate : null,
        todayCount: Number.isFinite(p.todayCount) ? p.todayCount : 0,
        totalAnswered: Number.isFinite(p.totalAnswered) ? p.totalAnswered : 0
      };
    } catch (_) {
      return defaultProgress();
    }
  }

  function saveProgress(prog) {
    const json = JSON.stringify(prog);
    try { localStorage.setItem(STORAGE_KEY, json); } catch (_) {}
    try {
      const compact = JSON.stringify({
        mastered: prog.mastered,
        missed: prog.missed,
        watchedVideos: prog.watchedVideos,
        streak: prog.streak,
        lastDate: prog.lastDate
      });
      if (compact.length < 3600) writeCookie(COOKIE_KEY, compact, 180);
    } catch (_) {}
  }

  function todayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function yesterdayIso() {
    const d = new Date(Date.now() - 864e5);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function bumpDailyActivity(prog) {
    const today = todayIso();
    if (prog.todayDate !== today) {
      prog.todayDate = today;
      prog.todayCount = 0;
    }
    prog.todayCount += 1;

    if (prog.lastDate !== today) {
      prog.streak = (prog.lastDate === yesterdayIso()) ? (prog.streak || 0) + 1 : 1;
      prog.lastDate = today;
    }
  }

  function getTodayCount(prog) {
    return prog.todayDate === todayIso() ? (prog.todayCount || 0) : 0;
  }

  function recordOutcome(q, isRight) {
    if (!progress.seen.includes(q.id)) progress.seen.push(q.id);
    progress.totalAnswered += 1;
    bumpDailyActivity(progress);
    if (isRight) {
      if (!progress.mastered.includes(q.id)) progress.mastered.push(q.id);
      progress.missed = progress.missed.filter((id) => id !== q.id);
    } else {
      if (!progress.missed.includes(q.id)) progress.missed.push(q.id);
      progress.mastered = progress.mastered.filter((id) => id !== q.id);
    }
    saveProgress(progress);
  }

  // -------------------- Shuffle & Deck Builders --------------------

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function getFormat(q) {
    return q.type || 'mc';
  }

  function buildRound(mode, topicId) {
    if (mode === 'blitz') {
      const tfPool = shuffle(QUESTIONS.filter((q) => getFormat(q) === 'tf'));
      const missedSet = new Set(progress.missed);
      const prioritized = [
        ...tfPool.filter((q) => missedSet.has(q.id)),
        ...tfPool.filter((q) => !missedSet.has(q.id))
      ];
      return shuffle(prioritized.slice(0, Math.min(BLITZ_SIZE, prioritized.length)));
    }

    if (mode === 'exam') {
      const examPool = QUESTIONS.filter((q) => {
        const f = getFormat(q);
        return f !== 'tf' && f !== 'match';
      });
      const picked = [];
      const used = new Set();
      const topicOrder = shuffle(TOPICS.map((t) => t.id));
      topicOrder.forEach((tid, idx) => {
        const quota = idx < 7 ? 2 : 1;
        const tPool = shuffle(examPool.filter((q) => q.topic === tid));
        for (const q of tPool.slice(0, quota)) {
          picked.push(q);
          used.add(q.id);
        }
      });
      if (picked.length < EXAM_SIZE) {
        for (const q of shuffle(examPool)) {
          if (picked.length >= EXAM_SIZE) break;
          if (!used.has(q.id)) {
            picked.push(q);
            used.add(q.id);
          }
        }
      }
      return shuffle(picked);
    }

    let pool = QUESTIONS.slice();
    if (mode === 'topic' && topicId) {
      pool = pool.filter((q) => q.topic === topicId);
    } else if (mode === 'review') {
      const missedSet = new Set(progress.missed);
      pool = pool.filter((q) => missedSet.has(q.id));
      if (pool.length === 0) pool = QUESTIONS.slice();
    }

    // Apply learning level filter for normal mix & topic rounds
    if (mode === 'mix' || mode === 'topic') {
      if (learningLevel === 'easy') {
        const easyOnly = pool.filter((q) => q.easy && getFormat(q) !== 'slider' && getFormat(q) !== 'code_fill');
        if (easyOnly.length >= 4) pool = easyOnly;
      } else if (learningLevel === 'mixed') {
        const nonHard = pool.filter((q) => q.easy || (getFormat(q) !== 'slider' && getFormat(q) !== 'code_fill'));
        if (nonHard.length >= ROUND_SIZE) pool = nonHard;
      }
    }

    const missedSet = new Set(progress.missed);
    const masteredSet = new Set(progress.mastered);
    const seenSet = new Set(progress.seen);

    const missedPool = shuffle(pool.filter((q) => missedSet.has(q.id)));
    const unseenPool = shuffle(pool.filter((q) => !seenSet.has(q.id) && !missedSet.has(q.id)));
    const masteredPool = shuffle(pool.filter((q) => masteredSet.has(q.id) && !missedSet.has(q.id)));

    const target = Math.min(ROUND_SIZE, pool.length);
    const picked = [];
    const pickedIds = new Set();

    function takeFrom(src, maxCount) {
      let taken = 0;
      for (const q of src) {
        if (picked.length >= target || taken >= maxCount) break;
        if (!pickedIds.has(q.id)) {
          picked.push(q);
          pickedIds.add(q.id);
          taken++;
        }
      }
    }

    if (mode === 'review') {
      takeFrom(missedPool, target);
      takeFrom(unseenPool, target);
      takeFrom(masteredPool, target);
    } else if (learningLevel === 'easy') {
      // Pure intuitive onboarding: prioritize unseen easy cards, mix in easy match/tf/mc
      takeFrom(missedPool, Math.min(2, Math.ceil(target / 4)));
      takeFrom(unseenPool, target);
      takeFrom(missedPool, target);
      takeFrom(masteredPool, target);
    } else {
      const richFormats = shuffle(['slider', 'match', 'order', 'table_tap', 'matrix_tap', 'code_fill']);
      const maxSpecials = mode === 'mix' ? 4 : 3;
      let specialsAdded = 0;
      const candidateOrder = [...missedPool, ...unseenPool, ...masteredPool];
      for (const fmt of richFormats) {
        if (specialsAdded >= maxSpecials || picked.length >= target) break;
        const matchCard = candidateOrder.find((q) => getFormat(q) === fmt && !pickedIds.has(q.id));
        if (matchCard) {
          picked.push(matchCard);
          pickedIds.add(matchCard.id);
          specialsAdded++;
        }
      }
      takeFrom(missedPool, Math.min(3, Math.ceil(target / 3)));
      takeFrom(unseenPool, target);
      takeFrom(missedPool, target);
      takeFrom(masteredPool, target);
    }

    const finalDeck = shuffle(picked);
    const firstEasyIdx = finalDeck.findIndex((q) => q.easy);
    if (firstEasyIdx > 0) {
      [finalDeck[0], finalDeck[firstEasyIdx]] = [finalDeck[firstEasyIdx], finalDeck[0]];
    }
    return finalDeck;
  }

  // -------------------- State --------------------

  let progress = loadProgress();
  let learningLevel = 'easy';
  try {
    const savedLvl = localStorage.getItem(LEVEL_KEY);
    if (savedLvl === 'easy' || savedLvl === 'mixed' || savedLvl === 'exam') {
      learningLevel = savedLvl;
    }
  } catch (_) {}
  let activeTab = 'home';
  let spickerMode = 'focus';
  let activeVideo = null;
  let playerReturnTab = 'videos';
  let examTimerHandle = null;
  let matrixSelected = new Set();
  let tableSelected = new Set();
  let orderPicked = [];

  let session = {
    mode: 'mix',
    topicId: null,
    deck: [],
    results: [],
    examLog: [],
    index: 0,
    correctCount: 0,
    answeredCurrent: false,
    startedAt: 0
  };

  // -------------------- DOM --------------------

  const el = {
    viewHome: document.getElementById('view-home'),
    viewVideos: document.getElementById('view-videos'),
    viewTopics: document.getElementById('view-topics'),
    viewSpicker: document.getElementById('view-spicker'),
    viewPlayer: document.getElementById('view-player'),
    viewQuiz: document.getElementById('view-quiz'),
    viewSummary: document.getElementById('view-summary'),
    tabBar: document.getElementById('tab-bar'),
    tabItems: document.querySelectorAll('.tab-item'),

    btnToggleTheme: document.getElementById('btn-toggle-theme'),
    iconMoon: document.getElementById('icon-moon'),
    iconSun: document.getElementById('icon-sun'),

    heroImg: document.getElementById('hero-img'),
    heroCaption: document.getElementById('hero-caption'),
    heroStreakPill: document.getElementById('hero-streak-pill'),
    homeRingFg: document.getElementById('home-ring-fg'),
    homeDailyRingVal: document.getElementById('home-daily-ring-val'),
    homeProgressPct: document.getElementById('home-progress-pct'),
    homeProgressBar: document.getElementById('home-progress-bar'),
    homeProgressText: document.getElementById('home-progress-text'),
    homeDailyText: document.getElementById('home-daily-text'),
    btnStartMix: document.getElementById('btn-start-mix'),
    btnStartBlitz: document.getElementById('btn-start-blitz'),
    btnStartExam: document.getElementById('btn-start-exam'),
    btnStartReview: document.getElementById('btn-start-review'),
    reviewBtnLabel: document.getElementById('review-btn-label'),
    levelButtons: document.querySelectorAll('.level-btn'),
    levelHint: document.getElementById('level-hint'),

    btnSeeAllVideos: document.getElementById('btn-see-all-videos'),
    btnSeeAllTopics: document.getElementById('btn-see-all-topics'),
    homeVideoSpotlight: document.getElementById('home-video-spotlight'),
    spotlightImg: document.getElementById('spotlight-img'),
    spotlightDur: document.getElementById('spotlight-dur'),
    spotlightTitle: document.getElementById('spotlight-title'),
    spotlightSub: document.getElementById('spotlight-sub'),
    homeTopicsPreview: document.getElementById('home-topics-preview'),

    videosWatchedBadge: document.getElementById('videos-watched-badge'),
    videosList: document.getElementById('videos-list'),

    topicsTotalBadge: document.getElementById('topics-total-badge'),
    topicsCatalog: document.getElementById('topics-catalog'),

    spickerFocusBadge: document.getElementById('spicker-focus-badge'),
    segSpickerFocus: document.getElementById('seg-spicker-focus'),
    segSpickerOrder: document.getElementById('seg-spicker-order'),
    spickerIntro: document.getElementById('spicker-intro'),
    spickerList: document.getElementById('spicker-list'),

    btnPlayerBack: document.getElementById('btn-player-back'),
    playerTopicLabel: document.getElementById('player-topic-label'),
    playerDuration: document.getElementById('player-duration'),
    videoEl: document.getElementById('video-el'),
    playerTitle: document.getElementById('player-title'),
    playerSub: document.getElementById('player-sub'),
    playerTakeaway: document.getElementById('player-takeaway'),
    btnPracticeFromVideo: document.getElementById('btn-practice-from-video'),

    btnQuizBack: document.getElementById('btn-quiz-back'),
    quizDots: document.getElementById('quiz-dots'),
    quizCounter: document.getElementById('quiz-counter'),
    examBanner: document.getElementById('exam-banner'),
    examTimer: document.getElementById('exam-timer'),
    questionCard: document.getElementById('question-card'),
    swipeStampYes: document.getElementById('swipe-stamp-yes'),
    swipeStampNo: document.getElementById('swipe-stamp-no'),
    cardImg: document.getElementById('card-img'),
    cardTopicPill: document.getElementById('card-topic-pill'),
    cardFormatPill: document.getElementById('card-format-pill'),
    cardScenario: document.getElementById('card-scenario'),
    cardQuestion: document.getElementById('card-question'),
    cardVisual: document.getElementById('card-visual'),
    optionsContainer: document.getElementById('options-container'),
    btnCheckMatrix: document.getElementById('btn-check-matrix'),
    feedbackBox: document.getElementById('feedback-box'),
    feedbackHeadline: document.getElementById('feedback-headline'),
    feedbackText: document.getElementById('feedback-text'),
    btnFeedbackVideo: document.getElementById('btn-feedback-video'),
    btnNext: document.getElementById('btn-next'),

    summaryImg: document.getElementById('summary-img'),
    summaryKicker: document.getElementById('summary-kicker'),
    summaryTitle: document.getElementById('summary-title'),
    summaryScoreLine: document.getElementById('summary-score-line'),
    summaryNote: document.getElementById('summary-note'),
    examBreakdown: document.getElementById('exam-breakdown'),
    examMistakes: document.getElementById('exam-mistakes'),
    btnAnotherRound: document.getElementById('btn-another-round'),
    btnSummarySpicker: document.getElementById('btn-summary-spicker'),
    btnSummaryHome: document.getElementById('btn-summary-home'),

    btnOpenInfo: document.getElementById('btn-open-info'),
    btnCloseInfo: document.getElementById('btn-close-info'),
    modalInfo: document.getElementById('modal-info'),
    chkDarkMode: document.getElementById('chk-dark-mode'),
    chkAnimBg: document.getElementById('chk-anim-bg'),
    chkSound: document.getElementById('chk-sound'),
    statMastered: document.getElementById('stat-mastered'),
    statVideos: document.getElementById('stat-videos'),
    statStreak: document.getElementById('stat-streak'),
    btnResetProgress: document.getElementById('btn-reset-progress')
  };

  // -------------------- Navigation --------------------

  function stopVideoPlayback() {
    try { el.videoEl.pause(); } catch (_) {}
  }

  function stopExamTimer() {
    if (examTimerHandle) {
      clearInterval(examTimerHandle);
      examTimerHandle = null;
    }
  }

  function showView(viewEl, showTabs) {
    stopVideoPlayback();
    if (viewEl !== el.viewQuiz) stopExamTimer();
    [el.viewHome, el.viewVideos, el.viewTopics, el.viewSpicker, el.viewPlayer, el.viewQuiz, el.viewSummary]
      .forEach((v) => v.classList.remove('view-active'));
    viewEl.classList.add('view-active');
    el.tabBar.classList.toggle('hidden', !showTabs);
    if (window.OM_LIVING) window.OM_LIVING.refreshActive();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function switchTab(tabName) {
    activeTab = tabName;
    el.tabItems.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    if (tabName === 'home') {
      renderHome();
      showView(el.viewHome, true);
    } else if (tabName === 'videos') {
      renderVideosList();
      showView(el.viewVideos, true);
    } else if (tabName === 'topics') {
      renderTopicsCatalog();
      showView(el.viewTopics, true);
    } else if (tabName === 'spicker') {
      renderSpicker();
      showView(el.viewSpicker, true);
    }
  }

  // -------------------- Render: Home --------------------

  function syncLevelUI() {
    const hints = {
      easy: 'Sanfter Start: Verstehen & Alltag ohne schwere Rechnungen',
      mixed: 'Aufbau-Modus: Verständnis, Begriffe, Zuordnungen & Abläufe',
      exam: 'Klausur-Modus: Alle 248 Karten inkl. Formeln & Rechenaufgaben'
    };
    el.levelButtons.forEach((btn) => {
      const isAct = btn.dataset.level === learningLevel;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-checked', isAct ? 'true' : 'false');
    });
    if (el.levelHint) el.levelHint.textContent = hints[learningLevel] || hints.easy;
  }

  function renderHome() {
    syncLevelUI();
    const hero = HERO_POOL[Math.floor(Math.random() * HERO_POOL.length)];
    el.heroImg.src = hero.img;
    el.heroCaption.textContent = hero.caption;

    const total = QUESTIONS.length;
    const masteredCount = progress.mastered.length;
    const pct = total > 0 ? Math.round((masteredCount / total) * 100) : 0;

    el.homeProgressText.textContent = `${masteredCount} von ${total} Karten sicher`;
    el.homeProgressPct.textContent = `${pct}%`;
    if (el.homeProgressBar) el.homeProgressBar.style.width = `${pct}%`;

    const todayDone = getTodayCount(progress);
    const dailyRatio = Math.min(1, todayDone / DAILY_GOAL);
    const offset = RING_CIRCUMFERENCE * (1 - dailyRatio);
    el.homeRingFg.style.strokeDasharray = String(RING_CIRCUMFERENCE);
    el.homeRingFg.style.strokeDashoffset = String(offset);
    if (el.homeDailyRingVal) {
      el.homeDailyRingVal.textContent = todayDone >= DAILY_GOAL ? '✓' : `${todayDone}/${DAILY_GOAL}`;
    }

    el.homeDailyText.textContent = todayDone >= DAILY_GOAL
      ? `Tagesziel erreicht (${todayDone} Karten heute)`
      : `Tagesziel: ${todayDone} von ${DAILY_GOAL} Karten · ca. 3 Min.`;

    if (progress.streak > 0) {
      el.heroStreakPill.textContent = `${progress.streak} ${progress.streak === 1 ? 'Tag' : 'Tage'} am Stück`;
    } else {
      el.heroStreakPill.textContent = 'Jede Runde frisch gemischt';
    }

    if (progress.missed.length > 0) {
      el.btnStartReview.classList.remove('hidden');
      el.reviewBtnLabel.textContent = `Unsichere Karten üben (${progress.missed.length})`;
    } else {
      el.btnStartReview.classList.add('hidden');
    }

    const watchedSet = new Set(progress.watchedVideos);
    const nextVideo = VIDEOS.find((v) => !watchedSet.has(v.id)) || VIDEOS[Math.floor(Math.random() * VIDEOS.length)];
    if (nextVideo) {
      el.spotlightImg.src = nextVideo.poster;
      el.spotlightDur.textContent = nextVideo.duration;
      el.spotlightTitle.textContent = nextVideo.title;
      el.spotlightSub.textContent = watchedSet.has(nextVideo.id)
        ? 'Bereits angesehen · Nochmal abspielen'
        : 'Mit deutscher Erklärung & Untertiteln';
      el.homeVideoSpotlight.onclick = () => openVideoPlayer(nextVideo, 'home');
    }

    const masteredSet = new Set(progress.mastered);
    el.homeTopicsPreview.innerHTML = '';
    TOPICS.slice(0, 4).forEach((topic) => {
      const qs = QUESTIONS.filter((q) => q.topic === topic.id);
      const done = qs.filter((q) => masteredSet.has(q.id)).length;
      const ratio = qs.length > 0 ? Math.round((done / qs.length) * 100) : 0;

      const btn = document.createElement('button');
      btn.className = 'topic-card';
      btn.type = 'button';
      btn.innerHTML = `
        <div class="topic-thumb"><img src="${topic.image}" alt="" loading="lazy" /></div>
        <div class="topic-info">
          <span class="topic-name">${topic.title}</span>
          <div class="topic-meta-row"><span>${done} / ${qs.length}</span><span>${ratio}%</span></div>
          <div class="topic-mini-bar"><div class="topic-mini-fill" style="width:${ratio}%;background:${topic.accent || '#1F456E'}"></div></div>
        </div>
      `;
      btn.addEventListener('click', () => startSession('topic', topic.id));
      el.homeTopicsPreview.appendChild(btn);
    });
  }

  // -------------------- Render: Videos Tab & Player --------------------

  function renderVideosList() {
    const watchedSet = new Set(progress.watchedVideos);
    el.videosWatchedBadge.textContent = `${watchedSet.size} / ${VIDEOS.length} gesehen`;
    el.videosList.innerHTML = '';

    VIDEOS.forEach((vid) => {
      const watched = watchedSet.has(vid.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'video-card';
      btn.innerHTML = `
        <div class="video-card-media">
          <img src="${vid.poster}" alt="" loading="lazy" />
          <div class="media-scrim"></div>
          ${vid.badge ? `<span class="short-pill">${vid.badge}</span>` : ''}
          <span class="topic-pill">${topicLabel(vid.topic)}</span>
          ${watched ? '<span class="watched-pill">Gesehen ✓</span>' : ''}
          <div class="play-badge" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><polygon points="7 4 20 12 7 20 7 4"></polygon></svg>
          </div>
          <span class="dur-pill">${vid.duration}</span>
        </div>
        <div class="video-card-body">
          <h2 class="video-card-title">${vid.title}</h2>
          <p class="video-card-sub">${vid.subtitle}</p>
        </div>
      `;
      btn.addEventListener('click', () => openVideoPlayer(vid, 'videos'));
      el.videosList.appendChild(btn);
    });
  }

  function openVideoPlayer(vid, returnTo) {
    activeVideo = vid;
    playerReturnTab = returnTo || 'videos';

    el.playerTopicLabel.textContent = topicLabel(vid.topic);
    el.playerDuration.textContent = vid.duration;
    el.playerTitle.textContent = vid.title;
    el.playerSub.textContent = vid.subtitle;
    el.playerTakeaway.textContent = vid.takeaway;

    el.videoEl.poster = vid.poster;
    el.videoEl.src = vid.src;
    el.videoEl.load();
    if (window.OM_LIVING) window.OM_LIVING.setAmbient(vid.poster);

    showView(el.viewPlayer, false);
  }

  function markVideoWatched(vid) {
    if (vid && !progress.watchedVideos.includes(vid.id)) {
      progress.watchedVideos.push(vid.id);
      saveProgress(progress);
    }
  }

  el.videoEl.addEventListener('ended', () => markVideoWatched(activeVideo));
  el.videoEl.addEventListener('timeupdate', () => {
    if (activeVideo && el.videoEl.duration > 0 && el.videoEl.currentTime / el.videoEl.duration >= 0.45) {
      markVideoWatched(activeVideo);
    }
  });

  // -------------------- Render: Topics Catalog --------------------

  function renderTopicsCatalog() {
    el.topicsTotalBadge.textContent = `${QUESTIONS.length} Karten`;
    const masteredSet = new Set(progress.mastered);
    el.topicsCatalog.innerHTML = '';

    TOPICS.forEach((topic) => {
      const qs = QUESTIONS.filter((q) => q.topic === topic.id);
      const done = qs.filter((q) => masteredSet.has(q.id)).length;
      const ratio = qs.length > 0 ? Math.round((done / qs.length) * 100) : 0;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'catalog-card';
      btn.innerHTML = `
        <div class="catalog-thumb"><img src="${topic.image}" alt="" loading="lazy" /></div>
        <div class="catalog-body">
          <h2 class="catalog-title">${topic.title}</h2>
          <p class="catalog-caption">${topic.caption}</p>
          <div class="topic-meta-row" style="margin-bottom:5px;"><span>${done} von ${qs.length} sicher</span><span>${ratio}%</span></div>
          <div class="topic-mini-bar"><div class="topic-mini-fill" style="width:${ratio}%;background:${topic.accent || '#1F456E'}"></div></div>
        </div>
      `;
      btn.addEventListener('click', () => startSession('topic', topic.id));
      el.topicsCatalog.appendChild(btn);
    });
  }

  // -------------------- Render: Personal Spickzettel --------------------

  function topicWeaknessScore(topicId) {
    const qs = QUESTIONS.filter((q) => q.topic === topicId);
    const missedSet = new Set(progress.missed);
    const masteredSet = new Set(progress.mastered);
    const missedCnt = qs.filter((q) => missedSet.has(q.id)).length;
    const masteredRatio = qs.length > 0 ? qs.filter((q) => masteredSet.has(q.id)).length / qs.length : 0;
    return missedCnt * 3 + (1 - masteredRatio);
  }

  function renderSpicker() {
    el.segSpickerFocus.classList.toggle('active', spickerMode === 'focus');
    el.segSpickerOrder.classList.toggle('active', spickerMode === 'order');
    el.segSpickerFocus.setAttribute('aria-selected', spickerMode === 'focus' ? 'true' : 'false');
    el.segSpickerOrder.setAttribute('aria-selected', spickerMode === 'order' ? 'true' : 'false');

    const missedTopics = new Set(
      QUESTIONS.filter((q) => progress.missed.includes(q.id)).map((q) => q.topic)
    );

    const cards = CHEATSHEET.slice();
    if (spickerMode === 'focus') {
      cards.sort((a, b) => topicWeaknessScore(b.topic) - topicWeaknessScore(a.topic));
      el.spickerIntro.textContent = missedTopics.size > 0
        ? 'Kapitel, bei denen du zuletzt unsicher warst, stehen automatisch ganz oben.'
        : 'Alle OM-Kernformeln & Entscheidungsregeln – sobald du übst, sortieren sich deine Schwächen nach oben.';
    } else {
      el.spickerIntro.textContent = `Alle ${CHEATSHEET.length} wichtigsten Formeln geordnet nach den ${TOPICS.length} OM-Kapiteln.`;
    }

    el.spickerFocusBadge.textContent = missedTopics.size > 0
      ? `${missedTopics.size} Fokus-${missedTopics.size === 1 ? 'Kapitel' : 'Kapitel'}`
      : `${CHEATSHEET.length} Formeln`;

    el.spickerList.innerHTML = '';
    cards.forEach((item) => {
      const isFocus = missedTopics.has(item.topic);
      const vid = VIDEOS.find((v) => v.id === item.videoId);
      const card = document.createElement('article');
      card.className = `spicker-card${isFocus ? ' is-focus' : ''}`;
      card.innerHTML = `
        <div class="spicker-top">
          <span class="spicker-topic">${topicLabel(item.topic)}</span>
          ${isFocus ? '<span class="focus-pill">Fokus für dich</span>' : ''}
        </div>
        <h2 class="spicker-title">${item.title}</h2>
        <div class="spicker-formula"></div>
        <p class="spicker-note">${item.note}</p>
        <div class="spicker-footer">
          <button class="spicker-link js-practice" type="button">Kapitel üben →</button>
          ${vid ? '<button class="spicker-link js-video" type="button">Kurzvideo ansehen</button>' : ''}
        </div>
      `;
      card.querySelector('.spicker-formula').textContent = item.formula;
      card.querySelector('.js-practice').addEventListener('click', () => startSession('topic', item.topic));
      const vBtn = card.querySelector('.js-video');
      if (vBtn && vid) {
        vBtn.addEventListener('click', () => openVideoPlayer(vid, 'spicker'));
      }
      el.spickerList.appendChild(card);
    });
  }

  // -------------------- Quiz / Blitz / Probeklausur Flow --------------------

  function topicLabel(topicId) {
    const found = TOPICS.find((t) => t.id === topicId);
    return found ? found.shortTitle : 'OM';
  }

  function findVideoForTopic(topicId) {
    return VIDEOS.find((v) => v.topic === topicId) || null;
  }

  function formatElapsed(ms) {
    const secs = Math.max(0, Math.floor(ms / 1000));
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function startSession(mode, topicId) {
    const deck = buildRound(mode, topicId);
    session = {
      mode,
      topicId: topicId || null,
      deck,
      results: new Array(deck.length).fill(null),
      examLog: [],
      index: 0,
      correctCount: 0,
      answeredCurrent: false,
      startedAt: Date.now()
    };

    showView(el.viewQuiz, false);

    if (mode === 'exam') {
      el.examBanner.classList.remove('hidden');
      el.examTimer.textContent = '00:00';
      stopExamTimer();
      examTimerHandle = setInterval(() => {
        el.examTimer.textContent = formatElapsed(Date.now() - session.startedAt);
      }, 1000);
    } else {
      el.examBanner.classList.add('hidden');
      stopExamTimer();
    }

    renderQuestion();
  }

  function renderDots() {
    el.quizDots.innerHTML = '';
    session.deck.forEach((_, idx) => {
      const dot = document.createElement('span');
      dot.className = 'quiz-dot';
      if (session.mode === 'exam') {
        if (session.results[idx] !== null) dot.classList.add('is-answered');
        else if (idx === session.index) dot.classList.add('is-current');
      } else {
        if (session.results[idx] === 'right') dot.classList.add('is-right');
        else if (session.results[idx] === 'wrong') dot.classList.add('is-wrong');
        else if (idx === session.index) dot.classList.add('is-current');
      }
      el.quizDots.appendChild(dot);
    });
  }

  function renderVisual(q) {
    const fmt = getFormat(q);

    if (fmt === 'code_fill') {
      el.cardVisual.classList.remove('hidden');
      const pre = document.createElement('pre');
      pre.className = 'visual-code';
      pre.appendChild(document.createTextNode(q.codeBefore));
      const blank = document.createElement('span');
      blank.id = 'active-code-blank';
      blank.className = 'code-blank';
      blank.textContent = '___';
      pre.appendChild(blank);
      pre.appendChild(document.createTextNode(q.codeAfter));
      el.cardVisual.innerHTML = '';
      el.cardVisual.appendChild(pre);
      return;
    }

    if (fmt === 'matrix_tap') {
      el.cardVisual.classList.remove('hidden');
      matrixSelected = new Set();
      const colLabels = q.colHeaders || ['Sp. 1', 'Sp. 2', 'Sp. 3'];
      const rowLabels = q.rowHeaders || ['Z. 1', 'Z. 2', 'Z. 3'];
      let html = `
        <div class="matrix-wrap">
          <div class="matrix-col-hdrs"><span></span><span>${colLabels[0]}</span><span>${colLabels[1]}</span><span>${colLabels[2]}</span></div>
          <div class="matrix-tap-grid">
      `;
      for (let r = 0; r < 3; r++) {
        html += `<span class="matrix-row-lbl">${rowLabels[r]}</span>`;
        for (let c = 0; c < 3; c++) {
          const idx = r * 3 + c;
          html += `<button type="button" class="matrix-cell is-tappable" data-idx="${idx}">${q.values[idx]}</button>`;
        }
      }
      html += '</div></div>';
      el.cardVisual.innerHTML = html;

      el.cardVisual.querySelectorAll('.matrix-cell.is-tappable').forEach((cell) => {
        cell.addEventListener('click', () => {
          if (session.answeredCurrent) return;
          sfx.tap();
          const idx = Number(cell.dataset.idx);
          if (matrixSelected.has(idx)) {
            matrixSelected.delete(idx);
            cell.classList.remove('is-selected');
          } else {
            matrixSelected.add(idx);
            cell.classList.add('is-selected');
          }
          el.btnCheckMatrix.disabled = matrixSelected.size === 0;
        });
      });
      return;
    }

    if (fmt === 'table_tap') {
      el.cardVisual.classList.remove('hidden');
      tableSelected = new Set();
      const headers = q.headers.map((h) => `<th>${h}</th>`).join('');
      const rowsHtml = q.rows.map((row, rIdx) => {
        const cells = row.map((cell, cIdx) => {
          if (cIdx === 0) return `<td>${cell}</td>`;
          return `<td><button type="button" class="table-tap-btn" data-cell="${rIdx}-${cIdx}">${cell}</button></td>`;
        }).join('');
        return `<tr>${cells}</tr>`;
      }).join('');
      el.cardVisual.innerHTML = `<table class="mini-table is-interactive"><thead><tr>${headers}</tr></thead><tbody>${rowsHtml}</tbody></table>`;

      el.cardVisual.querySelectorAll('.table-tap-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (session.answeredCurrent) return;
          sfx.tap();
          const key = btn.dataset.cell;
          if (tableSelected.has(key)) {
            tableSelected.delete(key);
            btn.classList.remove('is-selected');
          } else {
            tableSelected.add(key);
            btn.classList.add('is-selected');
          }
          el.btnCheckMatrix.disabled = tableSelected.size === 0;
        });
      });
      return;
    }

    if (fmt === 'slider' || fmt === 'match' || fmt === 'order') {
      if (!q.visual) {
        el.cardVisual.classList.add('hidden');
        el.cardVisual.innerHTML = '';
        return;
      }
    }

    const visual = q.visual;
    if (!visual) {
      el.cardVisual.classList.add('hidden');
      el.cardVisual.innerHTML = '';
      return;
    }

    el.cardVisual.classList.remove('hidden');
    if (visual.type === 'code') {
      const pre = document.createElement('pre');
      pre.className = 'visual-code';
      pre.textContent = visual.code;
      el.cardVisual.innerHTML = '';
      el.cardVisual.appendChild(pre);
    } else if (visual.type === 'table') {
      const headers = visual.headers.map((h) => `<th>${h}</th>`).join('');
      const rows = visual.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('');
      el.cardVisual.innerHTML = `<table class="mini-table"><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table>`;
    } else if (visual.type === 'matrix') {
      const hiSet = new Set(visual.highlight || []);
      const cells = visual.values.map((v, i) => `<div class="matrix-cell${hiSet.has(i) ? ' hi' : ''}">${v}</div>`).join('');
      el.cardVisual.innerHTML = `<div class="matrix-grid">${cells}</div>`;
    }
  }

  function renderQuestion() {
    const q = session.deck[session.index];
    if (!q) {
      renderSummary();
      return;
    }

    session.answeredCurrent = false;
    el.quizCounter.textContent = `${session.index + 1} / ${session.deck.length}`;
    renderDots();

    el.questionCard.style.transform = '';
    el.questionCard.style.transition = '';
    el.swipeStampYes.style.opacity = '0';
    el.swipeStampNo.style.opacity = '0';

    el.questionCard.style.animation = 'none';
    void el.questionCard.offsetWidth;
    el.questionCard.style.animation = '';

    const fmt = getFormat(q);
    el.cardImg.src = q.image;
    el.cardTopicPill.textContent = topicLabel(q.topic);

    const fmtLabels = {
      matrix_tap: 'Matrix antippen',
      table_tap: 'Tabelle antippen',
      code_fill: 'Formel-Lücke',
      slider: 'Zahlen-Regler',
      match: 'Paare zuordnen',
      order: 'Reihenfolge',
      tf: 'Blitz-Swipe'
    };
    if (fmtLabels[fmt]) {
      el.cardFormatPill.textContent = fmtLabels[fmt];
      el.cardFormatPill.classList.remove('hidden');
    } else {
      el.cardFormatPill.classList.add('hidden');
    }

    el.cardScenario.textContent = q.scenario;
    el.cardQuestion.textContent = q.question;

    renderVisual(q);

    el.optionsContainer.innerHTML = '';
    el.optionsContainer.className = 'options-list';
    el.btnCheckMatrix.classList.add('hidden');
    el.feedbackBox.classList.add('hidden');
    el.feedbackBox.classList.remove('is-wrong');
    el.btnFeedbackVideo.classList.add('hidden');
    el.btnNext.classList.add('hidden');

    if (fmt === 'matrix_tap') {
      el.btnCheckMatrix.classList.remove('hidden');
      el.btnCheckMatrix.disabled = true;
      el.btnCheckMatrix.textContent = session.mode === 'exam' ? 'Auswahl bestätigen' : 'Auswahl prüfen';
      el.btnCheckMatrix.onclick = () => handleMatrixSubmit(q);
      return;
    }

    if (fmt === 'table_tap') {
      el.btnCheckMatrix.classList.remove('hidden');
      el.btnCheckMatrix.disabled = true;
      el.btnCheckMatrix.textContent = session.mode === 'exam' ? 'Zelle bestätigen' : 'Auswahl prüfen';
      el.btnCheckMatrix.onclick = () => handleTableSubmit(q);
      return;
    }

    if (fmt === 'slider') {
      renderSliderQuestion(q);
      return;
    }

    if (fmt === 'match') {
      renderMatchQuestion(q);
      return;
    }

    if (fmt === 'order') {
      renderOrderQuestion(q);
      return;
    }

    if (fmt === 'tf') {
      el.optionsContainer.classList.add('tf-grid');
      [
        { label: 'Falsch', val: false },
        { label: 'Richtig', val: true }
      ].forEach((item) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option-btn tf-btn';
        btn.dataset.val = item.val ? '1' : '0';
        btn.dataset.correct = (item.val === q.correctBool) ? '1' : '0';
        btn.innerHTML = `<span>${item.label}</span><span class="option-mark" aria-hidden="true"></span>`;
        btn.addEventListener('click', () => handleChoiceAnswer(btn, q));
        el.optionsContainer.appendChild(btn);
      });
      const hint = document.createElement('p');
      hint.className = 'swipe-hint';
      hint.textContent = 'Tippen oder Karte wischen (links = Falsch · rechts = Richtig)';
      el.optionsContainer.appendChild(hint);
      return;
    }

    if (fmt === 'code_fill') {
      el.optionsContainer.classList.add('chips-grid');
    }

    const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correct }));
    shuffle(indexed).forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = fmt === 'code_fill' ? 'option-btn chip-btn' : 'option-btn';
      btn.dataset.correct = opt.isCorrect ? '1' : '0';

      const textSpan = document.createElement('span');
      textSpan.textContent = opt.text;
      const markSpan = document.createElement('span');
      markSpan.className = 'option-mark';
      markSpan.setAttribute('aria-hidden', 'true');

      btn.appendChild(textSpan);
      if (fmt !== 'code_fill') btn.appendChild(markSpan);
      btn.addEventListener('click', () => handleChoiceAnswer(btn, q));
      el.optionsContainer.appendChild(btn);
    });
  }

  function finishQuestionStep(q, isRight) {
    session.results[session.index] = isRight ? 'right' : 'wrong';
    if (isRight) session.correctCount += 1;
    recordOutcome(q, isRight);
    renderDots();

    if (session.mode === 'exam') {
      sfx.tap();
      session.examLog.push({ q, isRight });
      setTimeout(() => advanceQuestion(), 220);
      return;
    }

    if (isRight) sfx.correct();
    else sfx.wrong();

    el.feedbackBox.classList.remove('hidden');
    if (isRight) {
      el.feedbackBox.classList.remove('is-wrong');
      el.feedbackHeadline.textContent = 'Genau richtig';
      el.btnFeedbackVideo.classList.add('hidden');
    } else {
      el.feedbackBox.classList.add('is-wrong');
      el.feedbackHeadline.textContent = 'Gut zu wissen';
      const relVid = findVideoForTopic(q.topic);
      if (relVid) {
        el.btnFeedbackVideo.classList.remove('hidden');
        el.btnFeedbackVideo.onclick = () => openVideoPlayer(relVid, 'videos');
      } else {
        el.btnFeedbackVideo.classList.add('hidden');
      }
    }
    el.feedbackText.textContent = q.explanation;

    const isLast = session.index >= session.deck.length - 1;
    el.btnNext.textContent = isLast ? 'Ergebnis ansehen' : 'Weiter';
    el.btnNext.classList.remove('hidden');
  }

  function handleChoiceAnswer(selectedBtn, q) {
    if (session.answeredCurrent) return;
    session.answeredCurrent = true;

    const isRight = selectedBtn.dataset.correct === '1';
    const fmt = getFormat(q);
    const buttons = el.optionsContainer.querySelectorAll('.option-btn');

    if (fmt === 'code_fill') {
      const blank = document.getElementById('active-code-blank');
      if (blank) {
        blank.textContent = selectedBtn.textContent.trim();
        if (session.mode !== 'exam') {
          blank.classList.add(isRight ? 'is-correct' : 'is-wrong');
        }
      }
    }

    if (session.mode === 'exam') {
      buttons.forEach((btn) => { btn.disabled = true; });
      selectedBtn.classList.add('is-exam-picked');
    } else {
      buttons.forEach((btn) => {
        btn.disabled = true;
        const btnCorrect = btn.dataset.correct === '1';
        const mark = btn.querySelector('.option-mark');
        if (btnCorrect) {
          btn.classList.add('is-correct');
          if (mark) mark.textContent = '✓';
        } else if (btn === selectedBtn && !isRight) {
          btn.classList.add('is-wrong');
          if (mark) mark.textContent = '×';
        } else {
          btn.classList.add('is-dimmed');
        }
      });
    }

    finishQuestionStep(q, isRight);
  }

  function handleMatrixSubmit(q) {
    if (session.answeredCurrent || matrixSelected.size === 0) return;
    session.answeredCurrent = true;
    el.btnCheckMatrix.classList.add('hidden');

    const targetSet = new Set(q.targetIndices);
    const isRight =
      matrixSelected.size === targetSet.size &&
      [...targetSet].every((i) => matrixSelected.has(i));

    if (session.mode !== 'exam') {
      el.cardVisual.querySelectorAll('.matrix-cell.is-tappable').forEach((cell) => {
        const idx = Number(cell.dataset.idx);
        cell.classList.remove('is-selected');
        if (targetSet.has(idx) && matrixSelected.has(idx)) cell.classList.add('is-correct');
        else if (!targetSet.has(idx) && matrixSelected.has(idx)) cell.classList.add('is-wrong');
        else if (targetSet.has(idx) && !matrixSelected.has(idx)) cell.classList.add('is-missed');
      });
    }

    finishQuestionStep(q, isRight);
  }

  function handleTableSubmit(q) {
    if (session.answeredCurrent || tableSelected.size === 0) return;
    session.answeredCurrent = true;
    el.btnCheckMatrix.classList.add('hidden');

    const targetSet = new Set(q.targetCells);
    const isRight =
      tableSelected.size === targetSet.size &&
      [...targetSet].every((k) => tableSelected.has(k));

    if (session.mode !== 'exam') {
      el.cardVisual.querySelectorAll('.table-tap-btn').forEach((btn) => {
        btn.disabled = true;
        const k = btn.dataset.cell;
        btn.classList.remove('is-selected');
        if (targetSet.has(k) && tableSelected.has(k)) btn.classList.add('is-correct');
        else if (!targetSet.has(k) && tableSelected.has(k)) btn.classList.add('is-wrong');
        else if (targetSet.has(k) && !tableSelected.has(k)) btn.classList.add('is-missed');
      });
    }

    finishQuestionStep(q, isRight);
  }

  function formatSliderVal(val, unit) {
    const str = Number.isInteger(val) ? String(val) : String(val).replace('.', ',');
    return `${str}${unit || ''}`;
  }

  function renderSliderQuestion(q) {
    const box = document.createElement('div');
    box.className = 'slider-box';

    const readout = document.createElement('div');
    readout.className = 'slider-readout';
    readout.textContent = formatSliderVal(q.start, q.unit);

    const targetPill = document.createElement('div');
    targetPill.className = 'slider-target-pill hidden';

    const input = document.createElement('input');
    input.type = 'range';
    input.className = 'editorial-range';
    input.min = String(q.min);
    input.max = String(q.max);
    input.step = String(q.step);
    input.value = String(q.start);
    input.setAttribute('aria-label', q.question);

    const bounds = document.createElement('div');
    bounds.className = 'slider-bounds';
    bounds.innerHTML = `<span>${formatSliderVal(q.min, q.unit)}</span><span>${formatSliderVal(q.max, q.unit)}</span>`;

    input.addEventListener('input', () => {
      readout.textContent = formatSliderVal(parseFloat(input.value), q.unit);
    });

    box.appendChild(readout);
    box.appendChild(targetPill);
    box.appendChild(input);
    box.appendChild(bounds);
    el.optionsContainer.appendChild(box);

    el.btnCheckMatrix.classList.remove('hidden');
    el.btnCheckMatrix.disabled = false;
    el.btnCheckMatrix.textContent = session.mode === 'exam' ? 'Wert bestätigen' : 'Wert prüfen';
    el.btnCheckMatrix.onclick = () => {
      if (session.answeredCurrent) return;
      session.answeredCurrent = true;
      input.disabled = true;
      el.btnCheckMatrix.classList.add('hidden');

      const pickedVal = parseFloat(input.value);
      const tol = q.tolerance || 0;
      const isRight = Math.abs(pickedVal - q.answer) <= tol + 1e-9;

      if (session.mode !== 'exam' && !isRight) {
        readout.classList.add('is-wrong');
        targetPill.textContent = `Richtig: ${formatSliderVal(q.answer, q.unit)}`;
        targetPill.classList.remove('hidden');
      }
      finishQuestionStep(q, isRight);
    };
  }

  function renderMatchQuestion(q) {
    const grid = document.createElement('div');
    grid.className = 'match-grid';
    const leftCol = document.createElement('div');
    leftCol.className = 'match-col';
    const rightCol = document.createElement('div');
    rightCol.className = 'match-col';

    const leftItems = shuffle(q.pairs.map((p, idx) => ({ text: p[0], idx })));
    const rightItems = shuffle(q.pairs.map((p, idx) => ({ text: p[1], idx })));

    let selLeft = null;
    let selRight = null;
    let matchedCount = 0;
    let mistakes = 0;

    function tryResolvePair() {
      if (!selLeft || !selRight) return;
      const lBtn = selLeft;
      const rBtn = selRight;
      selLeft = null;
      selRight = null;

      if (lBtn.dataset.idx === rBtn.dataset.idx) {
        sfx.tap();
        lBtn.classList.remove('is-selected');
        rBtn.classList.remove('is-selected');
        lBtn.classList.add('is-matched');
        rBtn.classList.add('is-matched');
        lBtn.disabled = true;
        rBtn.disabled = true;
        matchedCount += 1;

        if (matchedCount === q.pairs.length) {
          session.answeredCurrent = true;
          finishQuestionStep(q, mistakes === 0);
        }
      } else {
        mistakes += 1;
        sfx.wrong();
        lBtn.classList.remove('is-selected');
        rBtn.classList.remove('is-selected');
        lBtn.classList.add('is-flash-wrong');
        rBtn.classList.add('is-flash-wrong');
        setTimeout(() => {
          lBtn.classList.remove('is-flash-wrong');
          rBtn.classList.remove('is-flash-wrong');
        }, 320);
      }
    }

    leftItems.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'match-btn';
      btn.dataset.idx = String(item.idx);
      btn.textContent = item.text;
      btn.addEventListener('click', () => {
        if (session.answeredCurrent || btn.disabled) return;
        sfx.tap();
        if (selLeft) selLeft.classList.remove('is-selected');
        if (selLeft === btn) {
          selLeft = null;
        } else {
          selLeft = btn;
          btn.classList.add('is-selected');
          tryResolvePair();
        }
      });
      leftCol.appendChild(btn);
    });

    rightItems.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'match-btn';
      btn.dataset.idx = String(item.idx);
      btn.textContent = item.text;
      btn.addEventListener('click', () => {
        if (session.answeredCurrent || btn.disabled) return;
        sfx.tap();
        if (selRight) selRight.classList.remove('is-selected');
        if (selRight === btn) {
          selRight = null;
        } else {
          selRight = btn;
          btn.classList.add('is-selected');
          tryResolvePair();
        }
      });
      rightCol.appendChild(btn);
    });

    grid.appendChild(leftCol);
    grid.appendChild(rightCol);
    el.optionsContainer.appendChild(grid);
  }

  function renderOrderQuestion(q) {
    orderPicked = [];
    let indexed = q.items.map((text, origIdx) => ({ text, origIdx }));
    for (let attempt = 0; attempt < 6; attempt++) {
      indexed = shuffle(indexed);
      if (!indexed.every((it, i) => it.origIdx === i)) break;
    }

    const list = document.createElement('div');
    list.className = 'order-list';
    const btnMap = new Map();

    function syncOrderBadges() {
      btnMap.forEach((btn, origIdx) => {
        const pos = orderPicked.indexOf(origIdx);
        const badge = btn.querySelector('.order-badge');
        if (pos >= 0) {
          btn.classList.add('is-picked');
          badge.textContent = String(pos + 1);
        } else {
          btn.classList.remove('is-picked');
          badge.textContent = '';
        }
      });
      el.btnCheckMatrix.disabled = orderPicked.length !== q.items.length;
    }

    indexed.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'order-btn';
      btn.innerHTML = `<span class="order-badge"></span><span class="order-txt"></span>`;
      btn.querySelector('.order-txt').textContent = item.text;
      btn.addEventListener('click', () => {
        if (session.answeredCurrent) return;
        sfx.tap();
        const existing = orderPicked.indexOf(item.origIdx);
        if (existing >= 0) orderPicked.splice(existing, 1);
        else orderPicked.push(item.origIdx);
        syncOrderBadges();
      });
      btnMap.set(item.origIdx, btn);
      list.appendChild(btn);
    });

    el.optionsContainer.appendChild(list);

    el.btnCheckMatrix.classList.remove('hidden');
    el.btnCheckMatrix.disabled = true;
    el.btnCheckMatrix.textContent = session.mode === 'exam' ? 'Reihenfolge bestätigen' : 'Reihenfolge prüfen';
    el.btnCheckMatrix.onclick = () => {
      if (session.answeredCurrent || orderPicked.length !== q.items.length) return;
      session.answeredCurrent = true;
      el.btnCheckMatrix.classList.add('hidden');

      const isRight = orderPicked.every((origIdx, pos) => origIdx === pos);

      if (session.mode !== 'exam') {
        btnMap.forEach((btn, origIdx) => {
          btn.disabled = true;
          btn.classList.remove('is-picked');
          const pos = orderPicked.indexOf(origIdx);
          if (pos === origIdx) {
            btn.classList.add('is-correct');
          } else {
            btn.classList.add('is-wrong');
            const fix = document.createElement('span');
            fix.className = 'order-fix';
            fix.textContent = `→ #${origIdx + 1}`;
            btn.appendChild(fix);
          }
        });
      }

      finishQuestionStep(q, isRight);
    };
  }

  function advanceQuestion() {
    if (!session.answeredCurrent) return;
    session.index += 1;
    if (session.index >= session.deck.length) {
      renderSummary();
    } else {
      renderQuestion();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // -------------------- Summary & Exam Report --------------------

  function renderSummary() {
    stopExamTimer();
    sfx.finish();

    const total = session.deck.length;
    const right = session.correctCount;
    const ratio = total > 0 ? right / total : 0;
    const pct = Math.round(ratio * 100);

    const isExam = session.mode === 'exam';
    el.summaryImg.src = isExam ? './assets/blueprint-blocks.jpg' : './assets/compass-desk.jpg';
    el.summaryKicker.textContent = isExam
      ? `Probeklausur · ${formatElapsed(Date.now() - session.startedAt)}`
      : (session.mode === 'blitz' ? 'Blitz-Swipe beendet' : 'Runde abgeschlossen');

    if (ratio >= 0.9) {
      el.summaryTitle.textContent = isExam ? 'Prüfungsreif!' : 'Perfekte Runde';
      el.summaryNote.textContent = 'Starkes Ergebnis – du beherrschst die OM-Konzepte richtig souverän.';
    } else if (ratio >= 0.7) {
      el.summaryTitle.textContent = 'Richtig gut gemacht';
      el.summaryNote.textContent = 'Die meisten Modelle sitzen schon fest. Offene Themen wandern automatisch nach oben in deinen Spickzettel.';
    } else {
      el.summaryTitle.textContent = 'Guter Überblick';
      el.summaryNote.textContent = 'Genau dafür ist die Übung da: Deine unsicheren Kapitel sind jetzt im Spickzettel hervorgehoben.';
    }

    el.summaryScoreLine.textContent = `${right} von ${total} richtig (${pct} %)`;

    if (isExam) {
      el.examBreakdown.classList.remove('hidden');
      el.examBreakdown.innerHTML = '';
      TOPICS.forEach((t) => {
        const items = session.examLog.filter((x) => x.q.topic === t.id);
        if (!items.length) return;
        const ok = items.filter((x) => x.isRight).length;
        const tPct = Math.round((ok / items.length) * 100);
        const row = document.createElement('div');
        row.className = 'exam-bd-row';
        row.innerHTML = `
          <div class="exam-bd-head"><span>${t.title}</span><span>${ok} / ${items.length}</span></div>
          <div class="topic-mini-bar"><div class="topic-mini-fill" style="width:${tPct}%;background:${tPct >= 65 ? 'var(--success)' : 'var(--copper)'}"></div></div>
        `;
        el.examBreakdown.appendChild(row);
      });

      const wrongItems = session.examLog.filter((x) => !x.isRight);
      if (wrongItems.length > 0) {
        el.examMistakes.classList.remove('hidden');
        el.examMistakes.innerHTML = '<h3 class="exam-mistakes-title">Kurz nachlesen</h3>';
        wrongItems.forEach(({ q }) => {
          const box = document.createElement('div');
          box.className = 'mistake-item';
          box.innerHTML = `<p class="mistake-q">${q.question}</p><p class="mistake-exp">${q.explanation}</p>`;
          el.examMistakes.appendChild(box);
        });
      } else {
        el.examMistakes.classList.add('hidden');
      }

      el.btnSummarySpicker.classList.remove('hidden');
      el.btnAnotherRound.textContent = 'Neue Probeklausur starten';
    } else {
      el.examBreakdown.classList.add('hidden');
      el.examMistakes.classList.add('hidden');
      el.btnSummarySpicker.classList.toggle('hidden', progress.missed.length === 0);
      el.btnAnotherRound.textContent = 'Neue Runde starten';
    }

    showView(el.viewSummary, false);
  }

  // -------------------- Touch Swipe Gestures --------------------

  let touchStartX = 0;
  let touchStartY = 0;
  let isDraggingTF = false;

  el.questionCard.addEventListener('touchstart', (e) => {
    if (!e.touches.length) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    const q = session.deck[session.index];
    isDraggingTF = Boolean(q && getFormat(q) === 'tf' && !session.answeredCurrent);
    if (isDraggingTF) el.questionCard.style.transition = 'none';
  }, { passive: true });

  el.questionCard.addEventListener('touchmove', (e) => {
    if (!isDraggingTF || !e.touches.length) return;
    const dx = e.touches[0].clientX - touchStartX;
    const dy = e.touches[0].clientY - touchStartY;
    if (Math.abs(dy) > Math.abs(dx) && Math.abs(dx) < 20) return;

    const rot = Math.max(-10, Math.min(10, dx * 0.05));
    el.questionCard.style.transform = `translateX(${dx * 0.72}px) rotate(${rot}deg)`;
    const ratio = Math.min(1, Math.abs(dx) / 95);
    el.swipeStampYes.style.opacity = dx > 16 ? String(ratio) : '0';
    el.swipeStampNo.style.opacity = dx < -16 ? String(ratio) : '0';
  }, { passive: true });

  el.questionCard.addEventListener('touchend', (e) => {
    if (!e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;

    if (isDraggingTF) {
      isDraggingTF = false;
      el.questionCard.style.transition = 'transform 0.22s ease';
      el.questionCard.style.transform = '';
      el.swipeStampYes.style.opacity = '0';
      el.swipeStampNo.style.opacity = '0';

      if (Math.abs(dx) > 85 && Math.abs(dy) < 70) {
        const wantTrue = dx > 0;
        const targetBtn = el.optionsContainer.querySelector(`.tf-btn[data-val="${wantTrue ? '1' : '0'}"]`);
        if (targetBtn) targetBtn.click();
      }
      return;
    }

    if (session.answeredCurrent && session.mode !== 'exam' && dx < -65 && Math.abs(dy) < 55) {
      advanceQuestion();
    }
  }, { passive: true });

  // -------------------- Settings Modal --------------------

  function openModal() {
    el.chkDarkMode.checked = isDarkTheme();
    if (el.chkAnimBg && window.OM_LIVING) el.chkAnimBg.checked = window.OM_LIVING.isEnabled();
    el.chkSound.checked = soundEnabled;
    el.statMastered.textContent = String(progress.mastered.length);
    el.statVideos.textContent = `${progress.watchedVideos.length}/${VIDEOS.length}`;
    el.statStreak.textContent = String(progress.streak || 0);
    el.modalInfo.classList.remove('hidden');
  }

  function closeModal() {
    el.modalInfo.classList.add('hidden');
  }

  // -------------------- Event Bindings --------------------

  el.tabItems.forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx.tap();
      switchTab(btn.dataset.tab);
    });
  });

  el.btnToggleTheme.addEventListener('click', () => {
    sfx.tap();
    applyTheme(!isDarkTheme());
  });

  el.chkDarkMode.addEventListener('change', () => {
    sfx.tap();
    applyTheme(el.chkDarkMode.checked);
  });

  if (el.chkAnimBg) {
    el.chkAnimBg.addEventListener('change', () => {
      sfx.tap();
      if (window.OM_LIVING) window.OM_LIVING.setEnabled(el.chkAnimBg.checked);
    });
  }

  el.chkSound.addEventListener('change', () => {
    soundEnabled = el.chkSound.checked;
    try { localStorage.setItem(SOUND_KEY, soundEnabled ? '1' : '0'); } catch (_) {}
    if (soundEnabled) sfx.tap();
  });

  el.btnSeeAllVideos.addEventListener('click', () => switchTab('videos'));
  el.btnSeeAllTopics.addEventListener('click', () => switchTab('topics'));

  el.segSpickerFocus.addEventListener('click', () => { spickerMode = 'focus'; renderSpicker(); });
  el.segSpickerOrder.addEventListener('click', () => { spickerMode = 'order'; renderSpicker(); });

  el.levelButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx.tap();
      learningLevel = btn.dataset.level || 'easy';
      try { localStorage.setItem(LEVEL_KEY, learningLevel); } catch (_) {}
      syncLevelUI();
    });
  });

  el.btnStartMix.addEventListener('click', () => startSession('mix', null));
  el.btnStartBlitz.addEventListener('click', () => startSession('blitz', null));
  el.btnStartExam.addEventListener('click', () => startSession('exam', null));
  el.btnStartReview.addEventListener('click', () => startSession('review', null));

  el.btnPlayerBack.addEventListener('click', () => switchTab(playerReturnTab));
  el.btnPracticeFromVideo.addEventListener('click', () => {
    if (activeVideo) startSession('topic', activeVideo.topic);
  });

  el.btnQuizBack.addEventListener('click', () => switchTab(activeTab));
  el.btnNext.addEventListener('click', advanceQuestion);

  el.btnAnotherRound.addEventListener('click', () => startSession(session.mode, session.topicId));
  el.btnSummarySpicker.addEventListener('click', () => switchTab('spicker'));
  el.btnSummaryHome.addEventListener('click', () => switchTab('home'));

  el.btnOpenInfo.addEventListener('click', openModal);
  el.btnCloseInfo.addEventListener('click', closeModal);
  el.modalInfo.addEventListener('click', (e) => {
    if (e.target === el.modalInfo) closeModal();
  });

  el.btnResetProgress.addEventListener('click', () => {
    if (window.confirm('Möchtest du deinen gesamten OM-Lernstand wirklich zurücksetzen?')) {
      progress = defaultProgress();
      saveProgress(progress);
      closeModal();
      switchTab(activeTab);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && el.viewQuiz.classList.contains('view-active') && session.answeredCurrent && session.mode !== 'exam') {
      advanceQuestion();
    }
  });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  applyTheme(isDarkTheme());
  switchTab('home');
})();
