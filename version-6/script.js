(() => {
  const menu = document.querySelector('.menu-button');
  const nav = document.querySelector('.main-nav');
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('open', open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open menu');
    nav.classList.remove('open');
  }));

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 760px)').matches;
  if (!reduceMotion.matches && typeof window.particlesJS === 'function') {
    window.particlesJS('particles-field', {
      particles: {
        number: { value: mobile ? 25 : 55, density: { enable: true, value_area: 680 } },
        color: { value: ['#deb356', '#f3ebd9', '#9cacc1'] },
        shape: { type: 'circle' },
        opacity: { value: .48, random: true },
        size: { value: 2.4, random: true },
        line_linked: { enable: true, distance: 115, color: '#e5c57f', opacity: .19, width: 1 },
        move: { enable: true, speed: .8, direction: 'none', random: true, straight: false, out_mode: 'out', bounce: false }
      },
      interactivity: {
        detect_on: 'canvas',
        events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: true, mode: 'push' }, resize: true },
        modes: { grab: { distance: 150, line_linked: { opacity: .65 } }, push: { particles_nb: 3 } }
      },
      retina_detect: true
    });
  }
})();
