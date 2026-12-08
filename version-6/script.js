(() => {
  const sectors = [
    {
      name: 'Anand Infra.',
      quote: '“Building The Nation\'s Backbone”',
      description: "Anand Infra is the cornerstone of the Group's physical development initiatives, focused on large-scale infrastructure for public and private sectors.",
      specialties: ['Large-scale township planning', 'Public and private sector utilities', 'Heavy civil engineering', 'Sustainable urban development']
    },
    {
      name: 'Anand Realtyy',
      quote: '“The Steel and Soul of Building”',
      description: 'Anand Realtyy combines document scrutiny, construction standards, modern design, and Scientific Vastu principles to create balanced, future-ready spaces.',
      specialties: ['Residential and commercial projects', 'Industrial structures and warehousing', 'Seven-stage legal scrutiny', 'Vastu-compliant architecture']
    },
    {
      name: 'Anand Cinemaz',
      quote: '“Stories That Shape Society”',
      description: 'A production house focused on cinema and content that pairs entertainment with social messages for theatrical audiences and streaming platforms.',
      specialties: ['Feature film production', 'OTT content creation', 'Talent management', 'Global distribution networks']
    },
    {
      name: 'Anand Daiiryz',
      quote: '“Purity Delivered Home”',
      description: 'A dairy home delivery initiative connecting rural farms with urban households through fresh products, hygiene standards, and cold-chain logistics.',
      specialties: ['Farm-to-home delivery', 'Cold-chain logistics', 'Organic milk products', 'Daily subscription models']
    },
    {
      name: 'Anand Pharmax',
      quote: '“The Backbone of Global Healthcare”',
      description: 'The original profile outlines medicines, APIs, and pharmaceutical supply chains. A later Anand Pharma brief adds a vision for faster, more transparent access to medicines.',
      specialties: ['Generic medicines and APIs', 'Quality-focused supply chains', 'Transparent medicine choices (concept)', 'Timely doorstep access (vision)']
    },
    {
      name: 'Anand Food',
      quote: '“The Taste of Tradition”',
      description: 'Anand Food explores Indian culinary heritage. The newer food brief introduces AmruthDhan for sourced buffalo milk and FamAdda for regional specialties from their places of origin.',
      specialties: ['AmruthDhan: buffalo milk', 'FamAdda: regional food curation', 'Source-led authenticity', 'Freshness and quality']
    },
    {
      name: 'Anand Elitiest Services',
      quote: '“Exclusive Service for the Elite”',
      description: 'The core profile describes bespoke hospitality and security. Additional service briefs explore Anand Yatra, Anand Celebrity Service, and Anand Lockers as adjacent ideas.',
      specialties: ['Travel planning and itineraries', 'Discreet celebrity travel support', 'Private storage concept', 'Concierge coordination']
    },
    {
      name: 'Anand Tech',
      quote: '“Innovating the Future”',
      description: 'Software and automation interests now sit alongside an Anand Technology & Safety concept for safer travel through sensing, readiness checks, alerts, and coordinated response.',
      specialties: ['AI and automation', 'Vehicle safety monitoring concept', 'Driver readiness and alerts', 'Emergency response coordination']
    },
    {
      name: "Anand Impex's",
      quote: '“Connecting Global Markets”',
      description: 'The newer imports and exports brief expands the original trade interest with global sourcing, cross-border movement, and national distribution.',
      specialties: ['International exports', 'Global imports and sourcing', 'National distribution', 'Trade documentation and logistics']
    },
    {
      name: 'Anand Capital.',
      quote: '“Fueling Growth & Prosperity Globally”',
      description: 'The original Capital vertical centers on long-term investment. Later notes outline possible wealth consultancy, lending, and share broking services.',
      specialties: ['Strategic capital allocation', 'Wealth consultancy concept', 'NBFC lending concept', 'Share broking concept']
    }
  ];

  const tabs = [...document.querySelectorAll('.venture-tab')];
  const panel = document.querySelector('#sector-panel');
  const list = document.querySelector('#panel-specialties');
  function selectSector(index) {
    const sector = sectors[index];
    if (!sector) return;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tabs[index].id);
    document.querySelector('#panel-watermark').textContent = String(index + 1).padStart(2, '0');
    document.querySelector('#panel-count').textContent = `${String(index + 1).padStart(2, '0')} / 10`;
    document.querySelector('#panel-title').textContent = sector.name;
    document.querySelector('#panel-quote').textContent = sector.quote;
    document.querySelector('#panel-description').textContent = sector.description;
    list.replaceChildren(...sector.specialties.map(item => {
      const li = document.createElement('li');
      li.textContent = item;
      return li;
    }));
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectSector(index));
    tab.addEventListener('keydown', event => {
      let next = index;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      selectSector(next);
      tabs[next].focus();
    });
  });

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
        color: { value: ['#f9a33b', '#f8ead4', '#99b9c4'] },
        shape: { type: 'circle' },
        opacity: { value: .48, random: true },
        size: { value: 2.4, random: true },
        line_linked: { enable: true, distance: 115, color: '#f9ba6b', opacity: .19, width: 1 },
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
