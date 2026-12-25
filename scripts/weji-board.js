    // General field (24 tiles → 8 x 3). Each: [emoji, name, polarity]
    // polarity: +1 favorable, 0 neutral / chaotic, -1 unfavorable
    const GENERAL = [
      ['\u{1F4A7}', 'droplets',            0],
      ['\u{1F346}', 'eggplant',            0],
      ['\u{1F351}', 'peach',              +1],
      ['\u{1F3B5}', 'musical note',       +1],
      ['❤️','heart',            +1],
      ['\u{1F382}', 'birthday cake',      +1],
      ['\u{1F525}', 'fire',               +1],
      ['✌️','victory',          +1],

      ['\u{1F355}', 'pizza',              +1],
      ['☠️','skull & crossbones',-1],
      ['\u{1F4AF}', 'one hundred',        +1],
      ['\u{1F425}', 'baby chick',         +1],
      ['\u{1F4B5}', 'money',              +1],
      ['\u{1F64F}', 'prayer',              0],
      ['\u{1F4A9}', 'pile of poo',        -1],
      ['\u{1F64C}', 'raising hands',      +1],   // ADDED (yellow)

      ['\u{1F44F}', 'clapping hands',     +1],   // ADDED (yellow)
      ['✨',    'sparkles',           +1],   // ADDED
      ['♻️','recycling',         0],   // ADDED
      ['\u{1F3B6}', 'multiple notes',     +1],   // ADDED
      ['\u{1F389}', 'party popper',       +1],   // ADDED
      ['\u{1F648}', 'see-no-evil monkey',  0],   // ADDED
      ['\u{1F481}', 'information desk',     0],   // ADDED
      ['\u{1F48B}', 'kiss mark',          +1],   // ADDED
    ];

    // Face section (8 tiles). Angel removed; flushed face added.
    const FACES = [
      ['\u{1F61C}', 'stuck-out tongue wink', 0],
      ['\u{1F60E}', 'sunglasses',           +1],
      ['\u{1F622}', 'crying',                -1],
      ['\u{1F602}', 'tears of joy',          +1],
      ['\u{1F621}', 'rage',                  -1],
      ['\u{1F631}', 'screaming',             -1],
      ['\u{1F60F}', 'smirking',               0],
      ['\u{1F633}', 'flushed',                0],   // ADDED — replaces angel face
    ];

    // Hand row (also selectable by the spirits)
    const HANDS = [
      ['\u{1F44E}', 'thumbs down', -1],
      ['\u{1F44D}', 'thumbs up',   +1],
    ];

    // ── Render the board ──
    const gridGeneral = document.getElementById('gridGeneral');
    const gridFaces   = document.getElementById('gridFaces');

    function makeCell(item) {
      const [emoji, name] = item;
      const el = document.createElement('div');
      el.className = 'cell';
      el.textContent = emoji;
      el.setAttribute('role', 'img');
      el.setAttribute('aria-label', name);
      el.dataset.emoji = emoji;
      return el;
    }
    GENERAL.forEach(it => gridGeneral.appendChild(makeCell(it)));
    FACES.forEach(it   => gridFaces.appendChild(makeCell(it)));

    // Flat list of every selectable tile (in DOM order) for the planchette.
    // Hand cells were placed in HTML; grab them too.
    const handCells = Array.from(document.querySelectorAll('.hands .cell'));
    const allCellEls = [
      ...Array.from(gridGeneral.children),
      ...Array.from(gridFaces.children),
      ...handCells
    ];
    const allItems = [
      ...GENERAL, ...FACES, ...HANDS
    ];

    // ── Deterministic hash → the board answers the SAME question the same way ──
    function hashString(str) {
      let h = 2166136261 >>> 0;               // FNV-1a
      for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619) >>> 0;
      }
      return h >>> 0;
    }
    // small seeded PRNG (mulberry32)
    function mulberry32(seed) {
      return function () {
        seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    function pickThree(question) {
      const norm = question.trim().toLowerCase().replace(/\s+/g, ' ');
      const rng = mulberry32(hashString(norm || 'silence'));
      const idx = new Set();
      while (idx.size < 3) {
        idx.add(Math.floor(rng() * allItems.length));
      }
      return [...idx];
    }

    // ── Reading generator: turn the 3 tiles + polarity into a verdict ──
    const OPENERS = [
      'The board spells it out:',
      'The planchette does not hesitate:',
      'Three signs surface from the wood:',
      'The spirits answer, plainly:',
      'From beyond, a whisper in emoji:'
    ];
    const POS = [
      'A favorable current runs through your question. Move toward it.',
      'The signs lean bright, fortune favors this one.',
      'Say yes. The board is practically celebrating.',
      'Good omens stack in your favor. Proceed.'
    ];
    const NEG = [
      'The board flinches. Tread carefully with this one.',
      'Dark signs cluster, the answer tilts toward no.',
      'Caution. What you asked carries a shadow.',
      'The spirits are uneasy. Reconsider before you act.'
    ];
    const NEU = [
      'The board stays coy, the future here is yours to bend.',
      'A mixed reading. The outcome depends on you, not the wood.',
      'Neither yes nor no, the board shrugs in three emoji.',
      'Chaotic energy. Anything could happen; that is the point.'
    ];

    function reading(items, question) {
      const norm = (question.trim().toLowerCase() || 'silence');
      const rng = mulberry32(hashString(norm) ^ 0x9E3779B9);
      const score = items.reduce((s, it) => s + it[2], 0);
      const opener = OPENERS[Math.floor(rng() * OPENERS.length)];
      let verdictPool = NEU;
      if (score > 0) verdictPool = POS;
      else if (score < 0) verdictPool = NEG;
      const verdict = verdictPool[Math.floor(rng() * verdictPool.length)];
      const names = items.map(it => it[1]).join(' · ');
      return { opener, verdict, names };
    }

    // ── Planchette motion ──
    const planchette = document.getElementById('planchette');
    const board = document.getElementById('board');

    function centerOfCellInBoard(cellEl) {
      const b = board.getBoundingClientRect();
      const c = cellEl.getBoundingClientRect();
      return {
        x: (c.left - b.left) + c.width / 2,
        y: (c.top - b.top) + c.height / 2
      };
    }

    function moveTo(cellEl) {
      const p = planchette.getBoundingClientRect();
      const target = centerOfCellInBoard(cellEl);
      // center the planchette's viewing-lens (~34% down the svg) over the cell
      const px = target.x - p.width / 2;
      const py = target.y - p.height * 0.34;
      planchette.style.transform = `translate(${px}px, ${py}px)`;
    }

    const sleep = ms => new Promise(r => setTimeout(r, ms));

    // ── Main sequence ──
    const form = document.getElementById('askForm');
    const askBtn = document.getElementById('askBtn');
    const input = document.getElementById('question');
    const statusEl = document.getElementById('status');
    const resultEl = document.getElementById('result');
    const resultEmojis = document.getElementById('resultEmojis');
    const resultQ = document.getElementById('resultQ');
    const resultReading = document.getElementById('resultReading');

    let busy = false;

    async function consult(question) {
      if (busy) return;
      busy = true;
      askBtn.disabled = true;
      resultEl.classList.remove('show');
      allCellEls.forEach(c => c.classList.remove('picked'));
      planchette.classList.remove('resting');

      const picks = pickThree(question);
      const chosenItems = picks.map(i => allItems[i]);
      const chosenEls = picks.map(i => allCellEls[i]);

      statusEl.textContent = 'The board stirs…';
      planchette.classList.add('visible');

      // glide to a neutral center first
      moveTo(allCellEls[Math.floor(allCellEls.length / 2)]);
      await sleep(650);

      const revealed = [];
      for (let k = 0; k < chosenEls.length; k++) {
        statusEl.textContent = `Divining sign ${k + 1} of 3…`;
        moveTo(chosenEls[k]);
        await sleep(1150);                 // travel time (matches CSS transition)
        chosenEls[k].classList.add('picked');
        revealed.push(chosenItems[k][0]);
        resultEmojis.textContent = revealed.join(' ');
        resultEl.classList.add('show');
        await sleep(450);
      }

      const r = reading(chosenItems, question);
      resultQ.textContent = question.trim() ? `“${question.trim()}”` : 'the unspoken question';
      resultReading.textContent = `${r.opener} ${r.verdict}`;
      resultEmojis.setAttribute('aria-label', chosenItems.map(it => it[1]).join(', '));
      statusEl.textContent = chosenItems.map(it => it[1]).join('  ·  ');

      planchette.classList.add('resting');
      askBtn.disabled = false;
      busy = false;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      consult(input.value);
    });

    // Re-seat planchette on resize so it stays glued to its cell
    let lastPicked = null;
    window.addEventListener('resize', () => {
      const picked = document.querySelector('.cell.picked:last-of-type');
      if (picked) moveTo(picked);
    });

    /* Service-worker registration lives in /scripts/weji-register-sw.js,
       loaded on every Weji page so the whole app is cached + offline-ready. */

    // ── Add-to-home-screen: one-click install (nav button + install card) ──
    const ua = navigator.userAgent || '';
    const isIOS = /iPhone|iPad|iPod/i.test(ua) && !window.MSStream;
    const isAndroid = /Android/i.test(ua);
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches
      || window.navigator.standalone === true;

    const navInstallBtn = document.getElementById('installBtn');
    const installCard   = document.getElementById('installCard');
    const installBtnMain = document.getElementById('installBtnMain');
    const installHint   = document.getElementById('installHint');
    let deferredPrompt = null;

    // Android/Chromium: the browser says we can install → offer a one-tap button.
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (isStandalone) return;
      navInstallBtn.classList.add('show');
      installBtnMain.hidden = false;
      installCard.hidden = false;
      installHint.textContent = 'One tap, works offline, no app store, about 1 MB.';
    });

    async function doInstall() {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      navInstallBtn.classList.remove('show');
    }
    navInstallBtn.addEventListener('click', doInstall);
    installBtnMain.addEventListener('click', doInstall);

    window.addEventListener('appinstalled', () => {
      deferredPrompt = null;
      navInstallBtn.classList.remove('show');
      installBtnMain.hidden = true;
      installCard.hidden = false;
      installHint.textContent = '👻 Installed, find Weji on your home screen.';
      setTimeout(() => { installCard.hidden = true; }, 6000);
    });

    // If no native prompt is available, show manual steps on mobile (iOS always;
    // Android as a fallback when the event doesn't fire).
    if (!isStandalone) {
      setTimeout(() => {
        if (deferredPrompt) return;                 // native button already shown
        if (isIOS) {
          installBtnMain.hidden = true; installCard.hidden = false;
          installHint.innerHTML = 'On iPhone/iPad: tap <b>Share</b> &#x2191; then <b>Add to Home Screen</b>.';
        } else if (isAndroid) {
          installBtnMain.hidden = true; installCard.hidden = false;
          installHint.innerHTML = 'In Chrome: tap the <b>&#8942; menu</b>, then <b>Install app</b> / <b>Add to Home screen</b>.';
        }
        // desktop without prompt: leave the card hidden
      }, 1400);
    }
