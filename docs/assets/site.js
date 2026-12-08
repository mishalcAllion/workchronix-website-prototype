/* WorkChronix website prototype */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- header ---------- */
  const hdr = $('[data-hdr]');
  const onScroll = () => hdr && hdr.classList.toggle('is-scrolled', window.scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const megaBtn = $('.nav__btn');
  const mega = $('#mega');
  const setMega = (open) => {
    if (!megaBtn || !mega) return;
    megaBtn.setAttribute('aria-expanded', String(open));
    mega.hidden = !open;
    mega.classList.toggle('is-open', open);
  };
  if (megaBtn) {
    let hoverOpenedAt = 0;
    megaBtn.addEventListener('click', () => {
      const open = megaBtn.getAttribute('aria-expanded') === 'true';
      // A click that lands just after hover opened the menu should keep it open, not close it.
      if (open && Date.now() - hoverOpenedAt < 700) return;
      setMega(!open);
    });
    const item = megaBtn.closest('.nav__item--mega');
    if (window.matchMedia('(hover: hover)').matches) {
      let t;
      item.addEventListener('mouseenter', () => {
        clearTimeout(t);
        if (mega.hidden) { hoverOpenedAt = Date.now(); setMega(true); }
      });
      item.addEventListener('mouseleave', () => { t = setTimeout(() => setMega(false), 200); });
    }
    item.addEventListener('focusout', (e) => { if (!item.contains(e.relatedTarget)) setMega(false); });
  }

  const burger = $('.burger');
  const drawer = $('#drawer');
  const setDrawer = (open) => {
    if (!burger || !drawer) return;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    $('use', burger).setAttribute('href', open ? '#i-close' : '#i-menu');
    drawer.hidden = !open;
    document.body.classList.toggle('no-scroll', open);
  };
  if (burger) {
    burger.addEventListener('click', () => setDrawer(burger.getAttribute('aria-expanded') !== 'true'));
    $$('a', drawer).forEach((a) => a.addEventListener('click', () => setDrawer(false)));
  }

  document.addEventListener('click', (e) => {
    if (mega && !mega.hidden && !e.target.closest('.nav__item--mega')) setMega(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (mega && !mega.hidden) { setMega(false); megaBtn.focus(); }
    if (drawer && !drawer.hidden) { setDrawer(false); burger.focus(); }
  });

  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- reveals (lists, the closing mark, flow lines) ---------- */
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); revealIO.unobserve(en.target); }
    });
  }, { threshold: 0.2 });
  $$('[data-reveal]').forEach((el) => (reduced ? el.classList.add('is-in') : revealIO.observe(el)));

  /* ---------- vignette timelines ---------- */
  const fmt = (v, dec) => Number(v).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  const setCount = (el, v) => { el.textContent = (el.dataset.pre || '') + fmt(v, +el.dataset.countDec || 0) + (el.dataset.suf || ''); };
  const countUp = (el, instant) => {
    const from = +el.dataset.countFrom;
    const to = +el.dataset.countTo;
    const token = (el._count = (el._count || 0) + 1);
    if (instant) { setCount(el, to); return; }
    const t0 = performance.now();
    const dur = 900;
    const tick = (t) => {
      if (el._count !== token) return;
      const k = Math.min(1, (t - t0) / dur);
      setCount(el, from + (to - from) * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    // Frames can pause in background tabs; always land on the final number.
    setTimeout(() => { if (el._count === token) setCount(el, to); }, dur + 80);
  };

  const maxStep = (root) => {
    let m = 0;
    $$('[data-seq],[data-seq-off],[data-count-at],[data-rank-at]', root).forEach((el) => {
      ['seq', 'seqOff', 'countAt', 'rankAt'].forEach((k) => {
        const v = el.dataset[k];
        if (v !== undefined && v !== '') m = Math.max(m, +v);
      });
    });
    return m;
  };
  const apply = (root, n, instant) => {
    $$(`[data-seq="${n}"]`, root).forEach((el) => el.classList.add('is-on'));
    $$(`[data-seq-off="${n}"]`, root).forEach((el) => el.classList.remove('is-on'));
    $$(`[data-count-at="${n}"]`, root).forEach((el) => countUp(el, instant));
    $$(`[data-rank-at="${n}"]`, root).forEach((el) => el.style.setProperty('--i', el.dataset.rank));
  };
  const reset = (root) => {
    $$('[data-seq]', root).forEach((el) => el.classList.toggle('is-on', el.dataset.seq === '0'));
    $$('[data-count-at]', root).forEach((el) => { el._count = (el._count || 0) + 1; setCount(el, +el.dataset.countFrom); });
    $$('[data-rank-at]', root).forEach((el) => el.style.setProperty('--i', el.dataset.start));
  };
  const finish = (root) => {
    reset(root);
    for (let n = 0; n <= maxStep(root); n++) apply(root, n, true);
  };

  class Runner {
    constructor(root) {
      this.root = root;
      this.max = maxStep(root);
      this.tick = +root.dataset.tick || 600;
      this.hold = +root.dataset.hold || 2800;
      this.gaps = Object.fromEntries((root.dataset.gaps || '').split(',').filter(Boolean).map((p) => p.split(':').map(Number)));
      this.on = false;
      reset(root);
    }
    start() {
      if (this.on) return;
      this.on = true;
      reset(this.root);
      this.n = 0;
      this.t = setTimeout(() => this.step(), 450);
    }
    step() {
      if (!this.on) return;
      this.n += 1;
      if (this.n > this.max) {
        this.t = setTimeout(() => {
          if (!this.on) return;
          this.root.classList.add('is-resetting');
          this.t = setTimeout(() => {
            reset(this.root);
            this.root.classList.remove('is-resetting');
            this.n = 0;
            this.t = setTimeout(() => this.step(), 650);
          }, 320);
        }, this.hold);
        return;
      }
      apply(this.root, this.n, false);
      this.t = setTimeout(() => this.step(), this.gaps[this.n + 1] ?? this.tick);
    }
    stop() {
      this.on = false;
      clearTimeout(this.t);
      this.root.classList.remove('is-resetting');
    }
  }

  const desktopStory = window.matchMedia('(min-width: 981px)');
  const runners = new Map();
  $$('[data-vg]').forEach((root) => runners.set(root, new Runner(root)));

  const canRun = (root) => {
    if (!root._visible || document.hidden) return false;
    const slot = root.closest('.wvig');
    return !(slot && desktopStory.matches && !slot.classList.contains('is-active'));
  };
  const sync = (root) => {
    const r = runners.get(root);
    if (r) (canRun(root) ? r.start() : r.stop());
  };

  if (reduced) {
    runners.forEach((r, root) => finish(root));
  } else {
    const vgIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => { en.target._visible = en.isIntersecting; sync(en.target); });
    }, { threshold: 0.3 });
    runners.forEach((r, root) => vgIO.observe(root));
    document.addEventListener('visibilitychange', () => runners.forEach((r, root) => sync(root)));
  }

  /* ---------- the week story ---------- */
  const steps = $$('.wstep');
  const slots = $$('.wvig');
  const fill = $('.week__fill');
  if (steps.length) {
    const setActive = (i) => {
      steps.forEach((s, k) => s.classList.toggle('is-active', k === i));
      slots.forEach((v, k) => {
        const on = k === i;
        v.classList.toggle('is-active', on);
        if (desktopStory.matches) v.setAttribute('aria-hidden', String(!on)); else v.removeAttribute('aria-hidden');
        const root = $('[data-vg]', v);
        if (root && !reduced) sync(root);
      });
      if (fill) fill.style.setProperty('--p', (i + 1) / steps.length);
    };
    const storyIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) setActive(+en.target.dataset.i); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    steps.forEach((s) => storyIO.observe(s));
    setActive(0);
    desktopStory.addEventListener('change', () => setActive(Math.max(0, steps.findIndex((s) => s.classList.contains('is-active')))));
  }

  /* ---------- role tabs ---------- */
  $$('[role="tablist"]').forEach((list) => {
    const tabs = $$('[role="tab"]', list);
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (e) => {
        const keys = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 };
        if (!(e.key in keys)) return;
        e.preventDefault();
        select(tabs[(keys[e.key] + tabs.length) % tabs.length], true);
      });
    });
  });

  /* ---------- prototype forms: nothing is sent anywhere ---------- */
  $$('.pw__toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = $('input', btn.parentElement);
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.setAttribute('aria-pressed', String(show));
      btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    });
  });
  $$('[data-proto-link]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    const msg = $('.form__msg', a.closest('form'));
    if (msg) msg.textContent = 'In the real product, this sends a link to reset your password. The prototype does not send anything.';
  }));
  $$('[data-proto-sso]').forEach((b) => b.addEventListener('click', () => {
    const msg = $('.form__msg', b.closest('.sso'));
    if (msg) msg.textContent = 'In the real product, this opens the Microsoft sign-in page. The prototype does not connect to anything.';
  }));
  const problem = (input) => {
    if (!input.required) return '';
    const v = input.value.trim();
    if (!v) {
      const label = ($(`label[for="${input.id}"]`)?.textContent || 'details').toLowerCase().trim().replace(/^your\s+/, '');
      return `Enter your ${label}.`;
    }
    if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Enter an email address like name@company.com.';
    return '';
  };
  $$('form[data-proto]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let first = null;
      $$('input[required]', form).forEach((input) => {
        const field = input.closest('.field');
        const err = $('.field__err', field);
        const text = problem(input);
        field.classList.toggle('is-err', Boolean(text));
        input.setAttribute('aria-invalid', String(Boolean(text)));
        if (err) {
          if (!err.id) err.id = `${input.id}-err`;
          err.textContent = text;
          err.hidden = !text;
          if (text) input.setAttribute('aria-describedby', err.id); else input.removeAttribute('aria-describedby');
        }
        if (text && !first) first = input;
      });
      const msg = $('.form__msg', form);
      if (first) { msg.textContent = ''; first.focus(); return; }
      msg.textContent = 'Thanks. This is a prototype, so nothing was sent. On the live site, this is where the request would go through.';
    });
  });
})();
