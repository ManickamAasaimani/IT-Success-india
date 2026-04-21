/* =============================================
   IT Success India — main.js
   Slider · Nav · Scroll Reveal · Interactions
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ── HERO SLIDER ── */
  const slides     = document.querySelectorAll('.slide');
  const dots       = document.querySelectorAll('.slider-dot');
  const counterEl  = document.querySelector('.slide-counter .current');
  let   current    = 0;
  let   timer      = null;
  const DURATION   = 5000;

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
    if (counterEl) counterEl.textContent = String(current + 1).padStart(2, '0');

    // Restart progress bar
    const bar = document.querySelector('.slider-progress');
    if (bar) {
      bar.style.animation = 'none';
      bar.offsetHeight; // reflow
      bar.style.animation = `slideProgress ${DURATION}ms linear`;
    }
  }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), DURATION);
  }

  // Dots
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goTo(i); startAuto(); });
  });

  // Arrows
  document.querySelector('.slider-prev')?.addEventListener('click', () => { goTo(current - 1); startAuto(); });
  document.querySelector('.slider-next')?.addEventListener('click', () => { goTo(current + 1); startAuto(); });

  // Touch / swipe
  let touchStartX = 0;
  const sliderEl = document.querySelector('.hero-slider');
  if (sliderEl) {
    sliderEl.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    sliderEl.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) { goTo(diff > 0 ? current + 1 : current - 1); startAuto(); }
    });
    // Pause on hover
    sliderEl.addEventListener('mouseenter', () => clearInterval(timer));
    sliderEl.addEventListener('mouseleave', startAuto);
  }

  // Keyboard
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft')  { goTo(current - 1); startAuto(); }
    if (e.key === 'ArrowRight') { goTo(current + 1); startAuto(); }
  });

  // Init
  goTo(0);
  startAuto();


  /* ── STICKY NAV SHADOW ── */
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    if (nav) {
      nav.style.boxShadow = window.scrollY > 10
        ? '0 2px 20px rgba(255, 227, 16, 0.1)'
        : 'none';
    }
  }, { passive: true });


  /* ── MOBILE MENU ── */
  const hamburger   = document.querySelector('.hamburger');
  const mobileMenu  = document.querySelector('.mobile-menu');
  const mobileClose = document.querySelector('.mobile-close');

  hamburger?.addEventListener('click', () => mobileMenu?.classList.add('open'));
  mobileClose?.addEventListener('click', () => mobileMenu?.classList.remove('open'));
  mobileMenu?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });


  /* ── ACTIVE NAV LINK ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));


  /* ── SCROLL REVEAL ── */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    revealObserver.observe(el);
  });


  /* ── HOW-WE-WORK STEPS ── */
  document.querySelectorAll('.step').forEach(step => {
    step.addEventListener('click', () => {
      document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
      step.classList.add('active');
    });
  });


  /* ── CONTACT FORM ── */
  const form = document.querySelector('.contact-form form');
  const formBtn = document.querySelector('.form-btn');

  form?.addEventListener('submit', e => {
    e.preventDefault();
    if (formBtn) {
      formBtn.textContent = 'Sending…';
      formBtn.disabled = true;
      setTimeout(() => {
        formBtn.textContent = '✓ Message Sent!';
        formBtn.style.background = 'var(--success)';
        setTimeout(() => {
          formBtn.textContent = 'Send Project Brief →';
          formBtn.disabled = false;
          formBtn.style.background = '';
          form.reset();
        }, 3000);
      }, 1200);
    }
  });


  /* ── NUMBER COUNT-UP ANIMATION ── */
  function animateCount(el) {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const isDecimal = String(target).includes('.');
    const duration = 1600;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target * eased;
      el.textContent = (isDecimal ? val.toFixed(1) : Math.floor(val)) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('[data-target]').forEach(animateCount);
        countObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.about-num-grid').forEach(g => countObserver.observe(g));

});