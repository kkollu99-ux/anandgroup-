(() => {
  const projects = [
    { id: 'infra', name: 'Anand Infra.', lane: 'core', field: 'Built environment', stage: 'Corporate profile', summary: 'Infrastructure planned to serve communities for generations.', brief: 'The corporate profile positions Anand Infra around large public and private works, from early planning through execution, with an emphasis on durable engineering and materials.', details: ['Large-scale township planning', 'Roads, bridges, utilities, and heavy civil engineering', 'Public and private sector infrastructure', 'Sustainable urban development'] },
    { id: 'realty', name: 'Anand Realtyy', lane: 'core', field: 'Built environment', stage: 'Corporate profile', summary: 'Document-led development and future-ready spaces.', brief: 'Anand Realtyy combines construction standards with careful document scrutiny. Its profile describes residential, commercial, industrial, and warehousing work alongside modern architecture and Scientific Vastu principles.', details: ['Seven-stage legal scrutiny process', 'Residential and commercial development', 'Industrial structures and warehousing', 'Vastu-informed architectural planning'] },
    { id: 'cinemaz', name: 'Anand Cinemaz', lane: 'core', field: 'Culture', stage: 'Corporate profile', summary: 'Cinema that balances entertainment with social meaning.', brief: 'The production-house brief focuses on stories for theatrical and OTT audiences, with high production values and narratives that connect with the public.', details: ['Feature-film production', 'OTT content creation', 'Talent management', 'Global distribution ambitions'] },
    { id: 'daiiryz', name: 'Anand Daiiryz', lane: 'core', field: 'Food & care', stage: 'Corporate profile', summary: 'A farm-to-home dairy model centered on freshness.', brief: 'The profile describes a daily home-delivery system connecting rural dairy farms with urban households, supported by hygiene standards and cold-chain logistics.', details: ['Farm-to-home delivery', 'Cold-chain logistics', 'Milk and dairy products', 'Daily subscription model'] },
    { id: 'pharmax', name: 'Anand Pharmax', lane: 'core', field: 'Food & care', stage: 'Corporate profile', summary: 'A pharmaceutical manufacturing direction.', brief: 'The corporate profile presents generic medicines, bulk drugs, and active pharmaceutical ingredients as the focus of this vertical, with quality and scalable supply as central goals.', details: ['Generic medicine and bulk-drug production', 'Chemical synthesis and APIs', 'Purity and yield quality', 'Global pharmaceutical supply-chain ambitions'] },
    { id: 'food', name: 'Anand Food', lane: 'core', field: 'Food & care', stage: 'Corporate profile', summary: 'Bringing heritage flavors to the modern table.', brief: 'Anand Food is described as a home for regional delicacies and traditional Indian flavors, sourcing them with attention to origin and authenticity.', details: ['Regional delicacy sourcing', 'Traditional food consolidation', 'Heritage culinary curation', 'Flavor preservation'] },
    { id: 'elitiest', name: 'Anand Elitiest Services', lane: 'core', field: 'Movement & service', stage: 'Corporate profile', summary: 'Coordinated travel, hospitality, and security.', brief: 'The profile describes bespoke support for public figures travelling away from home, bringing itinerary planning, hospitality, privacy, and security coordination together.', details: ['VIP protocol and security coordination', 'Luxury concierge services', 'Travel itinerary management', 'Privacy and confidentiality'] },
    { id: 'tech', name: 'Anand Tech', lane: 'core', field: 'Technology', stage: 'Corporate profile', summary: 'Tools designed to solve practical problems.', brief: 'Anand Tech is the Group’s technology vertical in the original profile, spanning software and hardware integration for businesses and consumers.', details: ['AI and automation ideas', 'Software engineering', 'Product development', 'Technology consultancy'] },
    { id: 'impex', name: "Anand Impex's", lane: 'core', field: 'Trade', stage: 'Corporate profile', summary: 'Connecting Indian products and global markets.', brief: 'The profile describes import and export management and the logistics of cross-border trade. A later brief adds national distribution, sourcing, customs, and supply-chain coordination.', details: ['Imports and exports', 'Customs and compliance', 'Global sourcing and supply chains', 'Domestic distribution across India'] },
    { id: 'capital', name: 'Anand Capital.', lane: 'core', field: 'Finance', stage: 'Corporate profile', summary: 'Long-term allocation and venture funding.', brief: 'The original profile positions Anand Capital as the Group’s investment and finance direction, with portfolios, strategic investment, and capital allocation for long-term growth.', details: ['Investment management', 'Corporate finance', 'Asset allocation', 'Strategic funding'] },

    { id: 'events', name: 'Anand Events', lane: 'culture', field: 'Culture & experience', stage: 'Project brief', summary: 'Film launches and public experiences with production detail.', brief: 'The events brief describes curated entertainment and media events designed to connect films, artists, brands, and audiences through memorable live moments.', details: ['Audio, trailer, pre-release, and post-release film launches', 'Film release shows and fan-engaging promotions', 'Corporate shows, product launches, and cultural festivals', 'New Year celebrations and celebrity nights'] },
    { id: 'media', name: 'Anand Media', lane: 'culture', field: 'Culture & experience', stage: 'Project brief', summary: 'Stories and conversations intended to inspire.', brief: 'Anand Media is framed as a digital-content direction built around informative programming, cultural stories, podcasts, and social impact.', details: ['Satellite-channel concept for infotainment and culture', 'Podcasts with renowned people and unsung heroes', 'Talk shows and real-life stories', 'Motivational and social-impact content'] },
    { id: 'awards', name: 'Anand Awards', lane: 'culture', field: 'Culture & experience', stage: 'Project brief', summary: 'A platform for recognizing work that makes an impact.', brief: 'The awards initiative aims to celebrate achievement across sectors and encourage excellence through thoughtful recognition events.', details: ['Business and entrepreneurship', 'Pharma and healthcare', 'Film and entertainment', 'Other change-makers and organizations'] },
    { id: 'devocation', name: 'Anand Devocation', lane: 'culture', field: 'Culture & experience', stage: 'Project brief', summary: 'Pilgrimages informed by place, history, and ritual.', brief: 'The Devocation concept combines travel planning with guidance about sacred destinations, temple history, rituals, and local culture.', details: ['Curated journeys to sacred destinations', 'Temple history, rituals, and traditions', 'Themed experiences reflecting each site', 'Stay information and culturally inspired amenities'] },

    { id: 'amruthdhan', name: 'AmruthDhan', lane: 'food', field: 'Food & care', stage: 'Project brief', summary: 'A buffalo-milk concept built around freshness and source.', brief: 'The Anand Foods brief presents AmruthDhan as a milk division focused on genuine buffalo milk, trusted farms, quality checks, and a careful farm-to-home supply chain.', details: ['Buffalo milk sourced from trusted dairy farms', 'Quality checks at each stage', 'A no-additives product vision', 'Freshness from farm to household'] },
    { id: 'famadda', name: 'FamAdda', lane: 'food', field: 'Food & care', stage: 'Project brief', summary: 'Regional foods brought together through their makers.', brief: 'FamAdda is a pan-India food concept that seeks out sweets, namkeens, snacks, and other specialties from the places and shops where they are known.', details: ['Direct sourcing from original shops and cities', 'Packaging designed to preserve taste and aroma', 'Sweets from Bengal and namkeens from Rajasthan', 'Snacks and specialties from Andhra, Telangana, Maharashtra, Tamil Nadu, Kerala, and beyond'] },
    { id: 'pharma', name: 'Anand Pharma', lane: 'food', field: 'Food & care', stage: 'Vision concept', summary: 'A vision for faster, clearer medicine access.', brief: 'The Pharma brief proposes a technology-led medicine platform. Its 15-minute doorstep goal is an aspiration in the document, not a current delivery guarantee.', details: ['Vision for timely doorstep access to genuine medicines', 'Equivalent medicines across trusted brands', 'Transparent pricing and informed choice', 'Licensed-pharmacy expertise and logistics in the proposed model'] },

    { id: 'shipping', name: 'Anand Shipping', lane: 'movement', field: 'Movement & service', stage: 'Project brief', summary: 'A high-care logistics experience for important parcels.', brief: 'The shipping brief centers on privacy, protection, and concierge-style coordination for personal, confidential, fragile, or high-value shipments.', details: ['Priority domestic and international delivery', 'Protective packaging and white-glove handling', 'Discreet logistics for confidential items', 'Real-time tracking and personalized updates'] },
    { id: 'yatra', name: 'Anand Yatra', lane: 'movement', field: 'Movement & service', stage: 'Project brief', summary: 'One coordinated plan for the entire journey.', brief: 'Anand Yatra is described as an end-to-end travel planning service that brings transport, accommodation, routes, timings, and local experiences into one itinerary.', details: ['Flight booking and hotel or homestay arrangements', 'Single- and multi-destination itineraries', 'Routes, timings, and local highlights', 'A trip designed for clarity and comfort'] },
    { id: 'celebrity', name: 'Anand Celebrity Service', lane: 'movement', field: 'Movement & service', stage: 'Project brief', summary: 'Discreet, coordinated travel support for public figures.', brief: 'This service brief proposes an integrated support team for celebrities, influencers, and other high-profile travellers, with privacy, safety, and reliable movement at its center.', details: ['Secure cars with trained chauffeurs', 'Professional security coordination', 'Private, well-maintained hotel arrangements', 'Backend support across destinations'] },
    { id: 'lockers', name: 'Anand Lockers', lane: 'movement', field: 'Movement & service', stage: 'Concept brief', summary: 'Private storage for valuables and important documents.', brief: 'The lockers brief describes an alternative for people who need a secure place for jewelry, documents, heirlooms, or other valuables.', details: ['Lockers in different sizes', 'Continuous surveillance concept', 'Private and convenient access', 'Confidential handling'] },
    { id: 'technology-safety', name: 'Anand Technology & Safety', lane: 'movement', field: 'Movement & service', stage: 'Concept brief', summary: 'Connected ideas for safer, more comfortable travel.', brief: 'Across several drafts, the technology and safety brief explores alert systems, monitoring, emergency response, and passenger convenience in buses and other vehicles.', details: ['Driver-fatigue, overspeed, collision-risk, and lane alerts', 'Cameras and live vehicle tracking', 'Emergency notifications and predictive prevention concepts', 'Pre-ordered meal system for passengers'] },

    { id: 'wealth', name: 'Anand Wealth Consultancy', lane: 'finance', field: 'Financial pathways', stage: 'Concept brief', summary: 'Planning shaped around goals and risk capacity.', brief: 'The wealth consultancy briefs describe personalized planning for individuals, families, and businesses, considering responsibilities, risk appetite, and opportunities in India and abroad.', details: ['Domestic and international investment guidance', 'Wealth management and protection planning', 'Risk-aware strategies aligned to client goals', 'Ongoing monitoring and strategy refinement'] },
    { id: 'nbfc', name: 'Anand Bank NBFC', lane: 'finance', field: 'Financial pathways', stage: 'Concept brief', summary: 'A proposed lending and financial-support model.', brief: 'The supplied brief sketches a customer-focused NBFC direction. The website presents its proposed scope without asserting a current license or active financial product.', details: ['Personal-loan concept for education, home, medical, and other needs', 'Business-loan concept for entrepreneurs and SMEs', 'Flexible repayment structures', 'Investment, savings, and advisory ideas'] },
    { id: 'broking', name: 'Anand Share Broking', lane: 'finance', field: 'Financial pathways', stage: 'Concept brief', summary: 'A proposed market-access and investor-support platform.', brief: 'The share-broking brief outlines trading tools and guidance for both new and experienced investors. These are proposed services, not an assertion of live trading operations.', details: ['Equity and derivatives trading concept', 'Market data, research, and insights', 'Portfolio monitoring and rebalancing support', 'Personalized investor assistance'] },

    { id: 'youth', name: 'Anand Youth', lane: 'community', field: 'Service & society', stage: 'Community brief', summary: 'Youth-led work for people, animals, and the environment.', brief: 'The Anand Youth brief describes practical community programs, from planting trees to helping people during emergencies and disasters.', details: ['Tree planting and free plant distribution', 'Drinking-water and meal support', 'Clothing collection, restoration, and basic medical aid', 'Dignified last rites, reflective belts for stray animals, and calamity relief'] },
    { id: 'seva', name: 'Anand Seva Trust', lane: 'community', field: 'Service & society', stage: 'Community brief', summary: 'Education, care, and steady guidance for vulnerable families.', brief: 'The Seva Trust brief focuses on children, young adults, and families who need stability, learning opportunities, emotional support, and a safer path forward.', details: ['Academic and quality-education support', 'Skill and value-based learning', 'Counselling and moral guidance', 'Care for families facing difficult circumstances'] },
    { id: 'maa-sena', name: 'MAA SENA', lane: 'community', field: 'Service & society', stage: 'Community brief', summary: 'Sharing Vedic knowledge and spiritual tradition.', brief: 'The Anand Religious Trust brief describes MAA SENA as a way to preserve Sanatan Dharma teachings and guide devotees through traditional practices.', details: ['Vedic knowledge and heritage education', 'Havan and pooja guided by birth-chart traditions', 'Rituals performed in a devotee’s name and Gotram', 'Remote participation links described in the brief'] },

    { id: 'safety-system', name: 'Bus Safety Ecosystem', lane: 'safety', field: 'Safety blueprint', stage: 'Storyboard concept', summary: 'Seven connected layers around a safer bus journey.', brief: 'The safety PDF is a storyboard, not evidence of a live operating system. It connects vehicle and driver checks, passenger information, fire readiness, emergency response, compliance, and a control-room concept.', details: ['Designed around recurring accident risks identified in the storyboard', 'Readiness checks before each trip', 'Passenger guidance during a journey', 'Coordinated support if an incident occurs'] }
  ];

  const safetySteps = [
    { name: 'Bus fitness', problem: 'Mechanical or electrical faults can go unnoticed.', response: 'A pre-trip check of brakes, tyres, wiring, engine, and structural condition.' },
    { name: 'Driver fitness', problem: 'Fatigue, distraction, and impaired driving raise risk.', response: 'The storyboard proposes alcohol checks, alertness screening, and training.' },
    { name: 'Passenger safety', problem: 'Passengers may not know exits or response procedures.', response: 'Onboard safety instructions, seatbelt reminders, and evacuation guidance.' },
    { name: 'Fire safety', problem: 'A small spark can escalate without early action.', response: 'Sensors, cut-off mechanisms, and accessible firefighting equipment in the concept.' },
    { name: 'Emergency response', problem: 'Delayed rescue can worsen an incident.', response: 'An SOS signal with location shared to a control room and emergency responders.' },
    { name: 'Compliance & cover', problem: 'Missing documentation can leave passengers exposed.', response: 'Insurance verification and safety-compliance checks before operation.' },
    { name: 'Control room', problem: 'Disconnected alerts can slow a coordinated response.', response: 'A proposed command center links tracking, alerts, and operator action.' }
  ];

  const filters = [
    ['featured', 'Featured'], ['all', 'All projects'], ['core', 'Core verticals'], ['culture', 'Culture'],
    ['food', 'Food & care'], ['movement', 'Movement'], ['finance', 'Finance'], ['community', 'Community'], ['safety', 'Safety']
  ];
  const featured = new Set(['realty', 'cinemaz', 'events', 'amruthdhan', 'shipping', 'technology-safety', 'youth', 'safety-system']);
  const byId = new Map(projects.map(project => [project.id, project]));
  const byName = new Map(projects.map(project => [project.name.toLowerCase(), project.id]));
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const dialog = make('div', 'project-dialog');
  dialog.hidden = true;
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-labelledby', 'project-dialog-title');
  dialog.innerHTML = '<div class="pd-shell"><button class="pd-close" type="button" aria-label="Close project brief">×</button><div class="pd-top"><span class="pd-index"></span><span class="pd-stage"></span></div><div class="pd-main"><div><span class="pd-field"></span><h2 id="project-dialog-title"></h2><p class="pd-summary"></p></div><div class="pd-copy"><span class="pd-label">THE PROJECT BRIEF</span><p class="pd-brief"></p></div></div><div class="pd-details"><span class="pd-label">IN FOCUS</span><ul></ul></div><div class="pd-safety" hidden><span class="pd-label">SEVEN CONNECTED SAFETY LAYERS</span><div class="pd-step-buttons" role="tablist" aria-label="Safety blueprint steps"></div><div class="pd-step-panel" id="pd-step-panel" role="tabpanel"></div></div><p class="pd-foot">Content adapted from the supplied Anand Group profile and project briefs. Concept descriptions do not confirm operating status.</p></div>';
  document.body.append(dialog);
  const closeButton = dialog.querySelector('.pd-close');
  let returnFocus;
  function closeProject() {
    dialog.hidden = true;
    document.body.classList.remove('project-modal-open');
    returnFocus?.focus();
  }
  closeButton.addEventListener('click', closeProject);
  dialog.addEventListener('click', event => { if (event.target === dialog) closeProject(); });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape') { event.preventDefault(); closeProject(); return; }
    if (event.key !== 'Tab') return;
    const focusable = [...dialog.querySelectorAll('button:not([disabled])')].filter(button => button.offsetParent !== null);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });

  function showSafetyStep(index) {
    const step = safetySteps[index];
    const panel = dialog.querySelector('.pd-step-panel');
    panel.replaceChildren();
    panel.append(make('span', 'pd-step-number', String(index + 1).padStart(2, '0')), make('h3', '', step.name));
    const problem = make('p', '', step.problem);
    const response = make('p', '', step.response);
    panel.append(make('span', 'pd-step-caption', 'RISK IDENTIFIED'), problem, make('span', 'pd-step-caption', 'PROPOSED RESPONSE'), response);
    [...dialog.querySelectorAll('.pd-step-buttons button')].forEach((button, i) => {
      button.setAttribute('aria-selected', String(i === index));
      button.tabIndex = i === index ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', `pd-step-${index}`);
  }

  dialog.querySelector('.pd-step-buttons').addEventListener('keydown', event => {
    const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const buttons = [...dialog.querySelectorAll('.pd-step-buttons button')];
    const current = buttons.indexOf(document.activeElement);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1
      : (current + (event.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length;
    showSafetyStep(next);
    buttons[next].focus();
  });

  function openProject(id, theme = '') {
    const project = byId.get(id);
    if (!project) return;
    returnFocus = document.activeElement;
    dialog.className = 'project-dialog' + (theme ? ` project-dialog-${theme}` : '');
    dialog.querySelector('.pd-index').textContent = `${String(projects.indexOf(project) + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`;
    dialog.querySelector('.pd-stage').textContent = project.stage;
    dialog.querySelector('.pd-field').textContent = project.field;
    dialog.querySelector('h2').textContent = project.name;
    dialog.querySelector('.pd-summary').textContent = project.summary;
    dialog.querySelector('.pd-brief').textContent = project.brief;
    dialog.querySelector('.pd-details ul').replaceChildren(...project.details.map(item => make('li', '', item)));
    const safety = dialog.querySelector('.pd-safety');
    safety.hidden = id !== 'safety-system';
    if (id === 'safety-system') {
      const buttons = dialog.querySelector('.pd-step-buttons');
      buttons.replaceChildren(...safetySteps.map((step, i) => {
        const button = make('button', '', String(i + 1).padStart(2, '0'));
        button.type = 'button';
        button.id = `pd-step-${i}`;
        button.setAttribute('role', 'tab');
        button.setAttribute('aria-controls', 'pd-step-panel');
        button.setAttribute('aria-label', `${i + 1}: ${step.name}`);
        button.addEventListener('click', () => showSafetyStep(i));
        return button;
      }));
      showSafetyStep(0);
    }
    dialog.hidden = false;
    document.body.classList.add('project-modal-open');
    closeButton.focus();
  }

  function buildAtlas(section) {
    const theme = [...section.classList].find(name => name.startsWith('agx-v'))?.slice(4) || '';
    const atlas = make('div', 'project-atlas');
    const top = make('div', 'atlas-top');
    const titleBlock = make('div', 'atlas-title-block');
    titleBlock.append(make('span', 'atlas-eyebrow', 'PROJECT ATLAS / EXPLORE THE BRIEFS'), make('h3', '', 'Open a project. See the idea.'));
    const intro = make('p', '', 'Browse the core ventures and new briefs. Select any project for its vision, specific work, and source context.');
    top.append(titleBlock, intro);
    const filterBar = make('div', 'atlas-filters');
    filterBar.setAttribute('role', 'group');
    filterBar.setAttribute('aria-label', 'Filter projects');
    const count = make('p', 'atlas-count');
    count.setAttribute('aria-live', 'polite');
    const grid = make('div', 'atlas-grid');
    const controls = make('div', 'atlas-controls');
    const previous = make('button', '', '← PREVIOUS');
    const next = make('button', '', 'NEXT →');
    previous.type = next.type = 'button';
    previous.addEventListener('click', () => grid.scrollBy({ left: -grid.clientWidth * .78, behavior: 'smooth' }));
    next.addEventListener('click', () => grid.scrollBy({ left: grid.clientWidth * .78, behavior: 'smooth' }));
    controls.append(previous, next);
    let selected = 'featured';
    function render() {
      const shown = projects.filter(project => selected === 'featured' ? featured.has(project.id) : selected === 'all' || selected === project.lane);
      count.textContent = `${String(shown.length).padStart(2, '0')} PROJECT BRIEFS · SELECT ONE TO EXPLORE`;
      filterBar.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === selected)));
      grid.replaceChildren(...shown.map((project, i) => {
        const button = make('button', 'atlas-card');
        button.type = 'button';
        button.setAttribute('aria-label', `Open ${project.name} project brief`);
        button.dataset.lane = project.lane;
        button.append(make('span', 'atlas-card-no', String(i + 1).padStart(2, '0')),
          make('span', 'atlas-card-field', project.field), make('strong', 'atlas-card-name', project.name),
          make('span', 'atlas-card-summary', project.summary), make('span', 'atlas-card-open', 'OPEN BRIEF ↗'));
        button.addEventListener('click', () => openProject(project.id, theme));
        return button;
      }));
      grid.scrollLeft = 0;
    }
    filters.forEach(([id, label]) => {
      const button = make('button', '', label);
      button.type = 'button';
      button.dataset.filter = id;
      button.addEventListener('click', () => { selected = id; render(); });
      filterBar.append(button);
    });
    atlas.append(top, filterBar, count, grid, controls);
    section.querySelector('.agx-heading').after(atlas);
    section.classList.add('is-interactive');
    render();
  }

  document.querySelectorAll('.agx').forEach(buildAtlas);

  document.querySelectorAll('.venture').forEach(article => {
    const title = article.querySelector('h3, strong');
    const id = byName.get(title?.textContent.trim().toLowerCase());
    if (!id) return;
    const button = make('button', 'core-project-open', 'OPEN PROJECT BRIEF ↗');
    button.type = 'button';
    button.setAttribute('aria-label', `Open ${title.textContent.trim()} project brief`);
    button.addEventListener('click', () => openProject(id, 'v' + (document.querySelector('.agx')?.className.match(/agx-v(\d)/)?.[1] || '1')));
    article.append(button);
  });

  const panel = document.querySelector('.venture-panel .panel-body');
  if (panel) {
    const button = make('button', 'core-project-open', 'OPEN PROJECT BRIEF ↗');
    button.type = 'button';
    button.addEventListener('click', () => {
      const title = document.querySelector('.venture-tab[aria-selected="true"] strong')?.textContent.trim().toLowerCase();
      openProject(byName.get(title), 'v6');
    });
    panel.append(button);
  }

  document.querySelectorAll('.horizon-list li').forEach(item => {
    const title = item.querySelector('strong')?.textContent.trim();
    const id = byName.get(title?.toLowerCase());
    if (!id) return;
    const button = make('button', 'horizon-project-open');
    button.type = 'button';
    button.setAttribute('aria-label', `Open ${title} project brief`);
    while (item.firstChild) button.append(item.firstChild);
    button.append(make('span', 'horizon-project-arrow', '↗'));
    button.addEventListener('click', () => openProject(id, 'v6'));
    item.append(button);
  });
  document.querySelectorAll('.community-card').forEach(card => {
    const title = card.querySelector('h3')?.textContent.trim();
    const id = byName.get(title?.toLowerCase());
    if (!id) return;
    const button = make('button', 'community-project-open', 'OPEN COMMUNITY BRIEF ↗');
    button.type = 'button';
    button.addEventListener('click', () => openProject(id, 'v6'));
    card.append(button);
  });
  const safetyEnd = document.querySelector('.safety-end');
  if (safetyEnd) {
    const button = make('button', 'safety-project-open', 'EXPLORE ALL SEVEN LAYERS ↗');
    button.type = 'button';
    button.addEventListener('click', () => openProject('safety-system', 'v6'));
    safetyEnd.append(button);
  }
})();
