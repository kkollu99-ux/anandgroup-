(() => {
  const sectors = [
    {
      name: 'Anand Infra.',
      quote: '“Building The Nation\'s Backbone”',
      description: 'Anand Infra plans commercial complexes, townships, industrial structures, warehouses and public utilities with quality control and long-term durability in mind.',
      specialties: ['Commercial complexes and townships', 'Industrial structures and warehouses', 'Public utilities and community infrastructure', 'Scientific planning and quality control']
    },
    {
      name: 'Anand Realtyy',
      quote: '“The Steel and Soul of Building”',
      description: 'Anand Realtyy pairs careful property-document scrutiny with ethical practice, modern design and Vastu-informed planning to create lasting quality within reach.',
      specialties: ['Meticulous document scrutiny', 'Modern and Vastu-informed design', 'Residential and commercial spaces', 'Accessible quality and long-term value']
    },
    {
      name: 'Anand Cinemaz',
      quote: '“Stories That Shape Society”',
      description: 'Anand Cinemaz develops films that aim to entertain and inspire, bringing artistic integrity, modern storytelling and meaningful social messages to the screen.',
      specialties: ['Meaningful film production', 'Modern storytelling', 'Artistic integrity', 'Stories with social purpose']
    },
    {
      name: 'Anand Daiiryz',
      quote: '“Purity Delivered Home”',
      description: 'Anand Daiiryz connects rural dairy farms with urban households through a home-delivery model built around freshness, hygiene and cold-chain care.',
      specialties: ['Farm-to-home delivery', 'Cold-chain logistics', 'Organic milk products', 'Daily subscription models']
    },
    {
      name: 'Anand Pharmax',
      quote: '“The Backbone of Global Healthcare”',
      description: 'Anand Pharmax focuses on generic medicines, bulk drugs and active pharmaceutical ingredients, with precision and purity at the centre of its manufacturing vision.',
      specialties: ['Generic medicine and bulk-drug production', 'Chemical synthesis and APIs', 'Yield quality and API purity', 'Pharmaceutical manufacturing and supply chains']
    },
    {
      name: 'Anand Food',
      quote: '“The Taste of Tradition”',
      description: 'Anand Food brings traditional flavours and regional delicacies together, with careful sourcing that protects the character of each place of origin.',
      specialties: ['Traditional food consolidation', 'Regional delicacy sourcing', 'Heritage culinary curation', 'Authentic flavour preservation']
    },
    {
      name: 'Anand Elitiest Services',
      quote: '“Exclusive Service for the Elite”',
      description: 'Anand Elitiest Services brings travel planning, hospitality, security and privacy together for celebrities, influencers and political figures travelling away from home.',
      specialties: ['VIP security and protocol', 'Luxury concierge services', 'Event management', 'Privacy and confidentiality']
    },
    {
      name: 'Anand Tech',
      quote: '“Innovating the Future”',
      description: 'Anand Tech develops software, automation and integrated technology products designed to solve practical problems for businesses and consumers.',
      specialties: ['AI and automation solutions', 'Software engineering', 'Product development', 'Technology consultancy']
    },
    {
      name: "Anand Impex's",
      quote: '“Connecting Global Markets”',
      description: "Anand Impex's connects Indian and international markets through import and export management, customs, supply chains and cross-border logistics.",
      specialties: ['Import and export management', 'Customs and compliance', 'Global supply chains', 'International trade logistics']
    },
    {
      name: 'Anand Capital.',
      quote: '“Fueling Growth & Prosperity Globally”',
      description: 'Anand Capital centres on investment management, corporate finance and strategic capital allocation, with long-term value creation guiding its approach.',
      specialties: ['Investment management', 'Corporate finance', 'Asset allocation', 'Strategic funding']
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

  function selectLinkedSector() {
    const match = window.location.hash.match(/^#sector-tab-(\d)$/);
    if (match) selectSector(Number(match[1]));
  }
  selectLinkedSector();
  window.addEventListener('hashchange', selectLinkedSector);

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
