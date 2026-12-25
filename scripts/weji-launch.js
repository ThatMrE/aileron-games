    /* ── Kickstarter Halloween launch ──────────────────────────────
       LAUNCH_DATE  — when the campaign goes live (edit to your slot).
       KICKSTARTER_URL — set on launch day; hides countdown/form and
                         reveals the "Back Weji" button.
       PRELAUNCH_URL   — optional Kickstarter "coming soon" page; if set
                         before launch, shows a "Follow on Kickstarter" link. */
    const LAUNCH_DATE     = new Date('2027-08-10T13:00:00Z'); // 9:00am ET, Tue Aug 10, 2027 (23-day run, closes Sep 2)
    const KICKSTARTER_URL = '';
    const PRELAUNCH_URL    = '';

    const ksBtn      = document.getElementById('kickstarterBtn');
    const ctaNote    = document.getElementById('ctaNote');
    const notifyForm = document.getElementById('notifyForm');
    const countdownEl = document.getElementById('countdown');
    const cdWhen     = document.getElementById('cdWhen');
    const cdEls = { d: document.getElementById('cd-d'), h: document.getElementById('cd-h'),
                    m: document.getElementById('cd-m'), s: document.getElementById('cd-s') };
    const pad = (n) => String(n).padStart(2, '0');

    if (KICKSTARTER_URL) {
      // Campaign is LIVE — swap to the backing button.
      countdownEl.style.display = 'none';
      cdWhen.style.display = 'none';
      notifyForm.style.display = 'none';
      ksBtn.hidden = false;
      ksBtn.href = KICKSTARTER_URL; ksBtn.target = '_blank'; ksBtn.rel = 'noopener';
      ctaNote.textContent = 'The campaign is live, thank you for summoning us.';
    } else {
      // PRE-LAUNCH — run the countdown.
      cdWhen.textContent = 'Kickstarter goes live ' +
        LAUNCH_DATE.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' }) + '.';
      if (PRELAUNCH_URL) {
        ksBtn.hidden = false;
        ksBtn.textContent = 'Follow on Kickstarter →';
        ksBtn.href = PRELAUNCH_URL; ksBtn.target = '_blank'; ksBtn.rel = 'noopener';
      }
      function tick() {
        let diff = Math.max(0, LAUNCH_DATE.getTime() - Date.now());
        const dd = Math.floor(diff / 86400000); diff -= dd * 86400000;
        const hh = Math.floor(diff / 3600000);  diff -= hh * 3600000;
        const mm = Math.floor(diff / 60000);     diff -= mm * 60000;
        const ss = Math.floor(diff / 1000);
        cdEls.d.textContent = dd; cdEls.h.textContent = pad(hh);
        cdEls.m.textContent = pad(mm); cdEls.s.textContent = pad(ss);
        if (LAUNCH_DATE.getTime() - Date.now() <= 0) {
          cdWhen.textContent = 'The hour is here, join the list and we will send the Kickstarter link.';
        }
      }
      tick();
      setInterval(tick, 1000);

      // Email capture (Netlify Forms). AJAX submit with a graceful fallback.
      notifyForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const data = new FormData(notifyForm);
        if (!(data.get('email') || '').toString().trim()) return;
        try {
          await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(data).toString()
          });
        } catch (_) { /* preview without Netlify still confirms below */ }
        notifyForm.innerHTML = '';
        ctaNote.textContent = '🕯️ The spirits have your name. We will summon you at launch.';
        ctaNote.classList.add('flash');
      });
    }
