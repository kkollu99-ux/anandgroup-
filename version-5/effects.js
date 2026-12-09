(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 760px)').matches;
  if (typeof window.particlesJS === 'function' && !reduceMotion.matches) {
    window.particlesJS('particles-field', {
      particles: {
        number: { value: mobile ? 34 : 88, density: { enable: true, value_area: 700 } },
        color: { value: ['#d8bf89', '#f4efe3', '#a9b6c7'] },
        shape: { type: 'circle' },
        opacity: { value: .55, random: true },
        size: { value: 2.6, random: true },
        line_linked: { enable: true, distance: 120, color: '#c6ced9', opacity: .3, width: 1 },
        move: { enable: true, speed: 1, direction: 'none', random: true, straight: false, out_mode: 'out', bounce: false }
      },
      interactivity: {
        detect_on: 'canvas',
        events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: true, mode: 'push' }, resize: true },
        modes: { grab: { distance: 150, line_linked: { opacity: .8 } }, push: { particles_nb: 4 } }
      },
      retina_detect: true
    });
  }

  const ventures = Array.from(document.querySelectorAll('.venture'));
  ventures.forEach(venture => venture.addEventListener('toggle', () => {
    if (venture.open) ventures.forEach(other => { if (other !== venture) other.open = false; });
  }));
})();
