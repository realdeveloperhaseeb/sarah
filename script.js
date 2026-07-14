/* ============================================================
   Nimble Penguin — interactions
   ============================================================ */
(function () {
  'use strict';

  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- year ---------- */
  $('#year').textContent = new Date().getFullYear();

  /* ---------- nav: scrolled state + progress + cursor glow ---------- */
  const nav = $('#nav');
  const progress = $('#scrollProgress');
  const glow = $('#cursorGlow');

  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 40);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (!prefersReduced && window.matchMedia('(pointer:fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      glow.style.opacity = '1';
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
  }

  /* ---------- mobile menu ---------- */
  const toggle = $('#navToggle');
  const links = $('#navLinks');
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
  });
  $$('#navLinks a').forEach((a) =>
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );
  $$('.reveal').forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 80 + 'ms';
    io.observe(el);
  });

  /* ---------- animated counters ---------- */
  const counters = $$('.stat__num');
  const cio = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const target = +el.dataset.count;
        const suffix = el.dataset.suffix || '';
        const dur = 1500;
        const start = performance.now();
        function tick(now) {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        cio.unobserve(el);
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((c) => cio.observe(c));

  /* ---------- tabs ---------- */
  $$('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const id = tab.dataset.tab;
      $$('.tab').forEach((t) => t.classList.toggle('is-active', t === tab));
      $$('.tab-panel').forEach((p) =>
        p.classList.toggle('is-active', p.dataset.panel === id)
      );
    });
  });

  /* ---------- 3D tilt on cards ---------- */
  if (!prefersReduced && window.matchMedia('(pointer:fine)').matches) {
    $$('.tilt').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `translateY(-8px) rotateX(${-py * 6}deg) rotateY(${px * 6}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ---------- testimonial carousel ---------- */
  const track = $('#carouselTrack');
  const slides = $$('.quote', track);
  const dotsWrap = $('#carouselDots');
  const prevBtn = $('.carousel__arrow--prev');
  const nextBtn = $('.carousel__arrow--next');

  let perView = getPerView();
  let index = 0;
  let autoplay;

  function getPerView() {
    if (window.innerWidth <= 720) return 1;
    if (window.innerWidth <= 940) return 2;
    return 3;
  }
  function maxIndex() {
    return Math.max(0, slides.length - perView);
  }
  function buildDots() {
    dotsWrap.innerHTML = '';
    for (let i = 0; i <= maxIndex(); i++) {
      const b = document.createElement('button');
      b.addEventListener('click', () => go(i));
      dotsWrap.appendChild(b);
    }
  }
  function update() {
    const slideW = 100 / perView;
    track.style.transform = `translateX(-${index * slideW}%)`;
    $$('button', dotsWrap).forEach((d, i) => d.classList.toggle('active', i === index));
  }
  function go(i) {
    index = Math.max(0, Math.min(i, maxIndex()));
    update();
  }
  function next() {
    index = index >= maxIndex() ? 0 : index + 1;
    update();
  }
  function prev() {
    index = index <= 0 ? maxIndex() : index - 1;
    update();
  }

  nextBtn.addEventListener('click', () => { next(); restart(); });
  prevBtn.addEventListener('click', () => { prev(); restart(); });

  function start() {
    if (prefersReduced) return;
    autoplay = setInterval(next, 4500);
  }
  function restart() { clearInterval(autoplay); start(); }

  const carousel = $('#carousel');
  carousel.addEventListener('mouseenter', () => clearInterval(autoplay));
  carousel.addEventListener('mouseleave', start);

  // touch swipe
  let startX = 0;
  carousel.addEventListener('touchstart', (e) => (startX = e.touches[0].clientX), { passive: true });
  carousel.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 45) { dx < 0 ? next() : prev(); restart(); }
  }, { passive: true });

  window.addEventListener('resize', () => {
    const pv = getPerView();
    if (pv !== perView) {
      perView = pv;
      index = 0;
      buildDots();
      update();
    }
  });

  buildDots();
  update();
  start();
})();
