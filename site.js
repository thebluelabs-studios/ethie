(function () {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ---------- pixel star sky ---------- */
  const sky = $('.sky');
  for (let i = 0; i < 90; i++) {
    const s = document.createElement('span');
    const r = Math.random();
    s.className = 'star' + (r > 0.92 ? ' big' : '') + (r < 0.15 ? ' c' : r < 0.35 ? ' v' : '');
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.setProperty('--t', 3 + Math.random() * 5 + 's');
    s.style.setProperty('--d', -Math.random() * 6 + 's');
    sky.appendChild(s);
  }

  /* ---------- eyes follow the cursor ---------- */
  let mx = innerWidth / 2, my = innerHeight / 2;
  addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
  function trackEyes() {
    $$('.ethie').forEach((el) => {
      const g = el.querySelector('.glints');
      if (!g) return;
      const b = el.getBoundingClientRect();
      if (b.bottom < 0 || b.top > innerHeight) return;
      const dx = mx - (b.left + b.width / 2), dy = my - (b.top + b.height * 0.4);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 160);
      const tx = Math.round(1 + (dx / d) * k), ty = Math.round(1 + (dy / d) * k);
      g.setAttribute('transform', `translate(${tx} ${ty})`);
    });
    requestAnimationFrame(trackEyes);
  }
  requestAnimationFrame(trackEyes);

  /* ---------- blinking ---------- */
  function blinkLoop() {
    setTimeout(() => {
      $$('.ethie[data-face="normal"]').forEach((el) => {
        el.dataset.face = 'sleep';
        setTimeout(() => { if (el.dataset.face === 'sleep') el.dataset.face = 'normal'; }, 140);
      });
      blinkLoop();
    }, 2600 + Math.random() * 3200);
  }
  if (!reduced) blinkLoop();

  /* ---------- hero: musings + typewriter, like the app ---------- */
  const LINES = [
    { face: 'side', text: "you've switched tabs 14 times in two minutes. looking for something, or avoiding something?" },
    { face: 'deadpan', text: "it's 2am. the code will still be broken tomorrow. go to sleep." },
    { face: 'happy', text: "this song again? good choice. i'm not judging. okay, a little." },
    { face: 'wide', text: "wait. you finished the whole chapter? i'm genuinely proud of you." },
    { face: 'normal', text: "you told me your exam is friday. so... why are we on youtube?" },
    { face: 'squint', text: "you left me alone for three hours. i counted. i'm fine. totally fine." },
  ];
  const MUSINGS = ['pondering', 'peeking at your screen', 'remembering last tuesday', 'choosing words carefully', 'being dramatic', 'consulting the stardust'];
  const GLYPHS = ['✢', '✳', '✶', '✻', '✽'];
  const musing = $('#musing'), said = $('#said'), caret = $('#caret');
  const hero = $('[data-ethie="hero"]');

  async function speakLoop() {
    let i = 0;
    for (;;) {
      const line = LINES[i % LINES.length];
      said.textContent = '';
      caret.classList.add('off');
      hero.dataset.face = 'normal';
      musing.innerHTML = `<span class="glyph">${GLYPHS[i % GLYPHS.length]}</span>${MUSINGS[i % MUSINGS.length]}…`;
      await wait(reduced ? 300 : 1800);
      musing.innerHTML = '';
      hero.dataset.face = line.face;
      caret.classList.remove('off');
      if (reduced) said.textContent = line.text;
      else for (const ch of line.text) { said.textContent += ch; await wait(ch === ' ' ? 18 : 32 + Math.random() * 30); }
      await wait(3600);
      caret.classList.add('off');
      i++;
    }
  }

  /* ---------- poke ---------- */
  const POKES = ['happy', 'wide', 'squint', 'side'];
  $$('.ethie.big').forEach((el) => {
    el.addEventListener('click', () => {
      el.classList.remove('boop'); void el.offsetWidth; el.classList.add('boop');
      const prev = el.dataset.face;
      el.dataset.face = POKES[Math.floor(Math.random() * POKES.length)];
      setTimeout(() => { el.dataset.face = prev === 'sleep' ? 'normal' : prev; }, 900);
    });
  });

  /* ---------- mood chips ---------- */
  const MOOD_LINES = {
    normal: '"oh? what are we doing today?"',
    happy: '"you came back! i wasn\'t waiting. i was absolutely waiting."',
    wide: '"you\'ve been coding for four hours straight?? drink water. now."',
    side: '"that\'s the third \'quick break\' this hour."',
    deadpan: '"yes, i can see your screen. no, i won\'t tell anyone about the tabs."',
    squint: '"betrayal. you closed me for a whole DAY."',
    sleep: '"…zz. five more minutes. you too, honestly."',
  };
  const moodEthie = $('[data-ethie="mood"]'), moodLine = $('#moodLine');
  $$('#moods .chip').forEach((b) => b.addEventListener('click', () => {
    $$('#moods .chip').forEach((c) => c.classList.toggle('on', c === b));
    moodEthie.dataset.face = b.dataset.face;
    moodEthie.classList.remove('boop'); void moodEthie.offsetWidth; moodEthie.classList.add('boop');
    moodLine.textContent = MOOD_LINES[b.dataset.face];
  }));

  /* ---------- entrances ---------- */
  const TIMING = { drop: [1100, 1900], portal: [500, 1700], comet: [800, 1600], glitch: [50, 1100], peek: [50, 2100] };
  const KINDS = Object.keys(TIMING).map((k) => 'p-' + k);
  function playEntrance(stage, kind) {
    if (reduced) return Promise.resolve();
    clearTimeout(stage._reveal); clearTimeout(stage._end);
    stage.classList.remove('playing', 'reveal', ...KINDS);
    void stage.offsetWidth;
    stage.classList.add('playing', 'p-' + kind);
    const [revealAt, end] = TIMING[kind];
    return new Promise((done) => {
      stage._reveal = setTimeout(() => stage.classList.add('reveal'), revealAt);
      stage._end = setTimeout(() => { stage.classList.remove('playing', 'reveal', ...KINDS); done(); }, end);
    });
  }
  const eStage = $('#entranceStage');
  $$('[data-entrance]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-entrance]').forEach((c) => c.classList.toggle('on', c === b));
    playEntrance(eStage, b.dataset.entrance);
  }));

  /* ---------- scroll reveal ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
  $$('.section > *, .card, .promise').forEach((el) => { el.classList.add('rv'); io.observe(el); });

  /* ---------- arrive, then talk ---------- */
  const heroWrap = $('#heroEthieWrap');
  if (heroWrap && hero) playEntrance(heroWrap, 'drop').then(() => { hero.dataset.face = 'happy'; return wait(700); }).then(speakLoop);
})();
