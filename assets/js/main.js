document.documentElement.classList.add('js-loaded');

let lenis = null;

function initSmoothScroll() {
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  try {
    if (typeof Lenis !== 'undefined') {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.5,
        infinite: false
      });

      const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  } catch (err) {
    console.warn('Lenis:', err);
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -24, duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

function revealAll() {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('active'));
}

function initScrollReveal() {
  try {
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        el.classList.add('active');
      } else {
        observer.observe(el);
      }
    });
  } catch (err) {
    console.warn('Reveal:', err);
    revealAll();
  }
}

window.addEventListener('beforeprint', revealAll);

function initWhatsappFloat() {
  const whatsappBtn = document.querySelector('.whatsapp-float');
  const ctaSection = document.querySelector('#cta-final');
  if (!whatsappBtn || !ctaSection || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        whatsappBtn.classList.toggle('whatsapp-hidden', entry.isIntersecting);
      });
    },
    { threshold: 0.1 }
  );

  observer.observe(ctaSection);
}

function initExpandableTexts() {
  document.querySelectorAll('.expandable-text').forEach((block) => {
    const extra = block.querySelector('.expandable-extra');
    const btn = block.querySelector('.btn-toggle-text');
    const label = btn ? btn.querySelector('.btn-toggle-label') : null;
    if (!extra || !btn || !label) return;

    btn.addEventListener('click', () => {
      const expanded = block.classList.toggle('is-expanded');
      btn.setAttribute('aria-expanded', String(expanded));
      extra.setAttribute('aria-hidden', String(!expanded));
      label.textContent = expanded ? 'Mostrar menos' : 'Mostrar mais';
    });
  });
}

function updateFooterYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

function init() {
  initSmoothScroll();
  initScrollReveal();
  initWhatsappFloat();
  initExpandableTexts();
  updateFooterYear();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
