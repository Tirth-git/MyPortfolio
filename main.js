(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-loaded')));

  const nav = document.getElementById('nav');
  const bar = document.querySelector('.progress');
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('is-scrolled', y > 12);
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
  };

  const links = [...document.querySelectorAll('.nav__links a')];
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((a) => { const s = document.querySelector(a.getAttribute('href')); if (s) io.observe(s); });

  const toggle = document.querySelector('.nav__toggle');
  const menu = document.getElementById('menu');
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add('is-open')); }
    else { menu.classList.remove('is-open'); setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 200); }
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (ev) => { if (ev.target.closest('a')) setMenu(false); });
  addEventListener('keydown', (kev) => { if (kev.code === 'Escape' && !menu.hidden) setMenu(false); });

  const term = document.getElementById('term');
  const PROMPT = '\u250c\u2500\u2500(tirth\u327fNerd)-[\u007e]\n\u2514\u2500$ ';
  const PS2 = '\u2514\u2500$ ';
  const script = [
    ['p', PROMPT], ['t', 'whoami'], ['o', '\ntirth\n'],
    ['p', PS2], ['t', 'cat about-me.txt'],
    ['o', '\nPentester & red teamer. Ex-Cyber Security Analyst @ MVLCO.\nVAPT \u00b7 Linux exploitation \u00b7 Python \u00b7 Java \u00b7 C++\n'],
    ['p', PS2], ['t', 'echo $STATUS'], ['o', '\n'], ['u', 'open to pentest & red team roles']
  ];
  const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const render = (parts) => parts.map(([k, s]) => (k === 'p' || k === 'u') ? `<span class="u">${esc(s)}</span>` : k === 'o' ? `<span class="c">${esc(s)}</span>` : esc(s)).join('');
  if (reduce) term.innerHTML = render(script);
  else {
    const done = [];
    let i = 0;
    const next = () => {
      if (i >= script.length) return;
      const [k, s] = script[i++];
      if (k !== 't') { done.push([k, s]); term.innerHTML = render(done); setTimeout(next, k === 'o' ? 380 : 120); return; }
      let n = 0;
      const tick = () => {
        n++;
        term.innerHTML = render(done) + esc(s.slice(0, n));
        if (n < s.length) setTimeout(tick, 38 + Math.random() * 50);
        else { done.push(['t', s]); setTimeout(next, 260); }
      };
      tick();
    };
    setTimeout(next, 1100);
  }

  const st = document.querySelector('[data-scrub]');
  const hl = new Set(['runs', 'breaks', 'secure']);
  st.innerHTML = st.textContent.trim().split(/\s+/).map((w) => `<span class="w${hl.has(w.replace(/[^a-z]/gi, '')) ? ' hl' : ''}">${esc(w)}</span>`).join(' ');
  const words = [...st.querySelectorAll('.w')];
  if (reduce) words.forEach((w) => w.classList.add('on'));
  else {
    const G = '01234567<>/{}[]#$%&*+=?~^';
    const rnd = () => G[(Math.random() * G.length) | 0];
    words.forEach((w) => { w.innerHTML = [...w.textContent].map((c) => `<i>${esc(c)}</i>`).join(''); });
    const cs = [...st.querySelectorAll('i')];
    const finals = cs.map((el) => el.textContent);
    let on = false, gen = 0;
    const lock = () => {
      cs.forEach((el, k) => { el.style.width = ''; el.textContent = finals[k]; });
      const ws = cs.map((el) => el.getBoundingClientRect().width);
      cs.forEach((el, k) => { el.style.width = ws[k] + 'px'; });
    };
    const hide = () => { gen++; cs.forEach((el) => { el.style.animation = ''; el.className = 's'; el.textContent = rnd(); }); };
    const show = () => { gen++; cs.forEach((el, k) => { el.className = 'd'; el.textContent = finals[k]; el.style.animation = 'none'; }); };
    const run = () => {
      const id = ++gen, t0 = performance.now();
      const step = (now) => {
        if (id !== gen) return;
        const t = now - t0;
        let left = 0;
        cs.forEach((el, k) => {
          if (t >= 200 + k * 9) {
            if (el.className !== 'd') { el.textContent = finals[k]; el.className = 'd'; }
          } else {
            left++;
            if (!el._n || now - el._n > 45) { el.textContent = rnd(); el._n = now; }
          }
        });
        if (left) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    lock(); hide();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { lock(); on ? show() : hide(); });
    let rt;
    addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { lock(); on ? show() : hide(); }, 150); });
    const dio = new IntersectionObserver(([en]) => {
      if (en.intersectionRatio >= 0.35) { on = true; run(); dio.disconnect(); }
    }, { threshold: [0.35] });
    dio.observe(st);
  }

  const io2 = new IntersectionObserver((entries) => entries.forEach((en) => en.target.classList.toggle('is-lit', en.isIntersecting)), { rootMargin: '-30% 0px -30% 0px' });
  document.querySelectorAll('.exp__list li').forEach((li) => io2.observe(li));

  if (!reduce) {
    const io3 = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io3.unobserve(en.target); } }), { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('section:not(.hero) .kicker, section:not(.hero) .h2, .contact__title').forEach((h) => { h.classList.add('reveal'); io3.observe(h); });
  }

  const logo = document.querySelector('.about__logo');
  const turn = () => {
    const r = logo.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const p = (innerHeight - r.top) / (innerHeight + r.height);
    logo.style.setProperty('--rot', ((p - 0.5) * 10).toFixed(2) + 'deg');
  };

  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { onScroll(); if (!reduce) turn(); ticking = false; });
  }, { passive: true });
  onScroll();

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('[data-spot]').forEach((el) => {
      el.addEventListener('pointermove', (pe) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', pe.clientX - r.left + 'px');
        el.style.setProperty('--my', pe.clientY - r.top + 'px');
      });
    });
  }

  const copy = document.querySelector('.copy');
  let copyTimer;
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(copy.dataset.copy); } catch (_) { return; }
    copy.classList.add('is-done');
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => copy.classList.remove('is-done'), 1800);
  });

  const cv = document.querySelector('.hero__field');
  const ctx = cv.getContext('2d');
  let W, H, pts = [], running = true, raf;
  const mouse = { x: -999, y: -999 };
  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(180, (W * H) / 16000));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25 }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    for (const p of pts) {
      if (!reduce) { p.x += p.vx; p.y += p.vy; }
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    }
    ctx.lineWidth = 1;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy;
        if (d < 14000) { ctx.strokeStyle = `rgba(46,230,214,${0.12 * (1 - d / 14000)})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      const mx = a.x - mouse.x, my = a.y - mouse.y, md = mx * mx + my * my, near = md < 26000;
      if (near) { ctx.strokeStyle = `rgba(46,230,214,${0.35 * (1 - md / 26000)})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      ctx.fillStyle = near ? 'rgba(46,230,214,.9)' : 'rgba(245,245,247,.35)';
      ctx.beginPath(); ctx.arc(a.x, a.y, near ? 1.8 : 1.2, 0, Math.PI * 2); ctx.fill();
    }
    if (running && !reduce) raf = requestAnimationFrame(draw);
  };
  size(); draw();
  addEventListener('resize', () => { cancelAnimationFrame(raf); size(); draw(); });
  const hero = document.querySelector('.stage');
  hero.addEventListener('pointermove', (pe) => { const r = cv.getBoundingClientRect(); mouse.x = pe.clientX - r.left; mouse.y = pe.clientY - r.top; });
  hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
  new IntersectionObserver(([en]) => { running = en.isIntersecting && !document.hidden; cancelAnimationFrame(raf); if (running) draw(); }).observe(hero);
  document.addEventListener('visibilitychange', () => { running = !document.hidden; cancelAnimationFrame(raf); if (running) draw(); });
})();
