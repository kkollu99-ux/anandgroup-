(() => {
  document.documentElement.classList.add('effects-ready');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 760px)').matches;
  if (typeof window.particlesJS === 'function' && !reduceMotion.matches) {
    window.particlesJS('particles-field', {
      particles: {
        number: { value: mobile ? 26 : 68, density: { enable: true, value_area: 900 } },
        color: { value: ['#cdbc98', '#eae3d5', '#9ba9bc'] },
        shape: { type: 'circle' },
        opacity: { value: .42, random: true, anim: { enable: true, speed: .3, opacity_min: .12, sync: false } },
        size: { value: 2.4, random: true },
        line_linked: { enable: true, distance: 145, color: '#a2afc1', opacity: .17, width: 1 },
        move: { enable: true, speed: .85, direction: 'none', random: true, straight: false, out_mode: 'out', bounce: false }
      },
      interactivity: {
        detect_on: 'canvas',
        events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: true, mode: 'push' }, resize: true },
        modes: { grab: { distance: 165, line_linked: { opacity: .5 } }, push: { particles_nb: 3 } }
      },
      retina_detect: true
    });
  }

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('open', open);
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', 'Open menu');
  }));

  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const observer = new IntersectionObserver((entries, current) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          current.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
  } else {
    document.querySelectorAll('[data-reveal]').forEach(element => element.classList.add('is-visible'));
  }
})();
