(() => {
  const projects = [
    { id: 'infra', name: 'Anand Infra.', lane: 'core', field: 'Built environment', stage: 'Corporate profile', summary: 'Infrastructure planned with lasting quality in mind.', brief: 'Anand Infra plans commercial complexes, townships, industrial structures, warehouses and public utilities through scientific planning and strict quality control.', details: ['Commercial complexes and residential townships', 'Industrial structures and warehouses', 'Public utilities and community infrastructure', 'Scientific planning and quality control'] },
    { id: 'realty', name: 'Anand Realtyy', lane: 'core', field: 'Built environment', stage: 'Corporate profile', summary: 'Property development rooted in trust and transparency.', brief: 'Anand Realtyy combines meticulous property-document scrutiny, ethical practice, modern design and Vastu-informed planning to create balanced spaces with lasting value.', details: ['Meticulous document scrutiny', 'Modern and Vastu-informed design', 'Balanced, future-ready spaces', 'Accessible quality and long-term value'] },
    { id: 'cinemaz', name: 'Anand Cinemaz', lane: 'core', field: 'Culture', stage: 'Corporate profile', summary: 'Films with creativity and social purpose.', brief: 'Anand Cinemaz develops meaningful films that aim to entertain and inspire, pairing artistic integrity and modern storytelling with social messages.', details: ['Meaningful film production', 'Modern storytelling', 'Artistic integrity', 'Stories with social purpose'] },
    { id: 'daiiryz', name: 'Anand Daiiryz', lane: 'core', field: 'Food & care', stage: 'Corporate profile', summary: 'A farm-to-home dairy model centered on freshness.', brief: 'Anand Daiiryz connects rural dairy farms with urban households through a daily home-delivery model built around freshness, hygiene and cold-chain care.', details: ['Farm-to-home delivery', 'Cold-chain logistics', 'Milk and dairy products', 'Daily subscription model'] },
    { id: 'pharmax', name: 'Anand Pharmax', lane: 'core', field: 'Food & care', stage: 'Corporate profile', summary: 'Precision in medicines and pharmaceutical ingredients.', brief: 'Anand Pharmax focuses on generic medicines, bulk drugs and active pharmaceutical ingredients, with precision, purity and scalable production at the centre of its manufacturing vision.', details: ['Generic medicine and bulk-drug production', 'Chemical synthesis and APIs', 'Purity and yield quality', 'Global pharmaceutical supply-chain ambitions'] },
    { id: 'food', name: 'Anand Food', lane: 'core', field: 'Food & care', stage: 'Corporate profile', summary: 'Bringing heritage flavors to the modern table.', brief: 'Anand Food brings regional delicacies and traditional Indian flavours together, protecting their origin and authenticity for the modern table.', details: ['Regional delicacy sourcing', 'Traditional food consolidation', 'Heritage culinary curation', 'Flavor preservation'] },
    { id: 'elitiest', name: 'Anand Elitiest Services', lane: 'core', field: 'Movement & service', stage: 'Corporate profile', summary: 'Coordinated travel, hospitality, and security.', brief: 'Anand Elitiest Services brings itinerary planning, hospitality, security and privacy into one experience for public figures travelling away from home.', details: ['VIP protocol and security coordination', 'Luxury concierge services', 'Travel itinerary management', 'Privacy and confidentiality'] },
    { id: 'tech', name: 'Anand Tech', lane: 'core', field: 'Technology', stage: 'Corporate profile', summary: 'Tools designed to solve practical problems.', brief: 'Anand Tech develops software, automation and integrated technology products designed to solve practical problems for businesses and consumers.', details: ['AI and automation ideas', 'Software engineering', 'Product development', 'Technology consultancy'] },
    { id: 'impex', name: "Anand Impex's", lane: 'core', field: 'Trade', stage: 'Corporate profile', summary: 'Connecting Indian products and global markets.', brief: 'Anand Impex’s connects Indian and international markets through import and export management, sourcing, customs and cross-border logistics.', details: ['Imports and exports', 'Customs and compliance', 'Global sourcing and supply chains', 'Domestic distribution across India'] },
    { id: 'capital', name: 'Anand Capital.', lane: 'core', field: 'Finance', stage: 'Corporate profile', summary: 'Long-term allocation and venture funding.', brief: 'Anand Capital focuses on investment management, corporate finance, asset allocation and strategic funding for sustainable long-term growth.', details: ['Investment management', 'Corporate finance', 'Asset allocation', 'Strategic funding'] },

    { id: 'events', name: 'Anand Events', lane: 'culture', field: 'Culture & experience', stage: 'Project brief', summary: 'Film launches and public experiences with production detail.', brief: 'Anand Events brings films, artists, brands and audiences together through launches, release celebrations, cultural festivals and live corporate experiences.', details: ['Audio, trailer, pre-release, and post-release film launches', 'Film release shows and fan-engaging promotions', 'Corporate shows, product launches, and cultural festivals', 'New Year celebrations and celebrity nights'] },
    { id: 'media', name: 'Anand Media', lane: 'culture', field: 'Culture & experience', stage: 'Project brief', summary: 'Stories and conversations intended to inspire.', brief: 'Anand Media develops informative and inspirational content through podcasts, cultural programming, talk shows and a satellite-channel vision.', details: ['Satellite-channel concept for infotainment and culture', 'Podcasts with renowned people and unsung heroes', 'Talk shows and real-life stories', 'Motivational and social-impact content'] },
    { id: 'awards', name: 'Anand Awards', lane: 'culture', field: 'Culture & experience', stage: 'Project brief', summary: 'A platform for recognizing work that makes an impact.', brief: 'Anand Awards celebrates achievement in business, healthcare, entertainment and other fields, giving people who create impact a platform for recognition.', details: ['Business and entrepreneurship', 'Pharma and healthcare', 'Film and entertainment', 'Other change-makers and organizations'] },
    { id: 'devocation', name: 'Anand Devocation', lane: 'culture', field: 'Culture & experience', stage: 'Project brief', summary: 'Pilgrimages informed by place, history, and ritual.', brief: 'Anand Devocation designs pilgrimages around sacred destinations, temple history, rituals and local culture to make each journey more meaningful.', details: ['Curated journeys to sacred destinations', 'Temple history, rituals, and traditions', 'Themed experiences reflecting each site', 'Stay information and culturally inspired amenities'] },

    { id: 'amruthdhan', name: 'AmruthDhan', lane: 'food', field: 'Food & care', stage: 'Food brief', summary: 'Pure buffalo milk, cared for from farm to home.', brief: 'AmruthDhan is the buffalo-milk division of Anand Foods, centred on trusted farms, quality checks and a fresh farm-to-home supply chain.', details: ['Buffalo milk sourced from trusted dairy farms', 'Quality checks at each stage', 'A no-additives product vision', 'Freshness from farm to household'] },
    { id: 'famadda', name: 'FamAdda', lane: 'food', field: 'Food & care', stage: 'Project brief', summary: 'Regional foods brought together through their makers.', brief: 'FamAdda brings sweets, snacks and regional specialities from their places of origin together in a pan-India food experience.', details: ['Direct sourcing from original shops and cities', 'Packaging designed to preserve taste and aroma', 'Sweets from Bengal and namkeens from Rajasthan', 'Snacks and specialties from Andhra, Telangana, Maharashtra, Tamil Nadu, Kerala, and beyond'] },
    { id: 'pharma', name: 'Anand Pharma', lane: 'food', field: 'Food & care', stage: 'Vision concept', summary: 'A vision for faster, clearer medicine access.', brief: 'Anand Pharma envisions faster access to genuine medicines, with a 15-minute doorstep goal, equivalent options across trusted brands and transparent pricing.', details: ['Vision for timely doorstep access to genuine medicines', 'Equivalent medicines across trusted brands', 'Transparent pricing and informed choice', 'Planned coordination between licensed pharmacies and delivery logistics'] },

    { id: 'shipping', name: 'Anand Shipping', lane: 'movement', field: 'Movement & service', stage: 'Project brief', summary: 'Secure logistics for parcels that matter.', brief: 'Anand Shipping is designed for parcels that demand exceptional care: protective packaging, discreet handling, tracking and support across domestic and international routes.', details: ['Priority domestic and international delivery', 'Protective packaging and white-glove handling', 'Discreet logistics for confidential items', 'Real-time tracking and personalized updates'] },
    { id: 'yatra', name: 'Anand Yatra', lane: 'movement', field: 'Movement & service', stage: 'Project brief', summary: 'One coordinated plan for the entire journey.', brief: 'Anand Yatra brings flights, accommodation, routes and local experiences into one considered itinerary, making complex journeys easier to plan.', details: ['Flight booking and hotel or homestay arrangements', 'Single- and multi-destination itineraries', 'Routes, timings, and local highlights', 'A trip designed for clarity and comfort'] },
    { id: 'celebrity', name: 'Anand Celebrity Service', lane: 'movement', field: 'Movement & service', stage: 'Project brief', summary: 'Discreet, coordinated travel support for public figures.', brief: 'Anand Celebrity Service combines secure transport, professional security, private stays and on-the-ground coordination for high-profile travellers.', details: ['Secure cars with trained chauffeurs', 'Professional security coordination', 'Private, well-maintained hotel arrangements', 'Backend support across destinations'] },
    { id: 'lockers', name: 'Anand Lockers', lane: 'movement', field: 'Movement & service', stage: 'Concept brief', summary: 'A secure space for valuable belongings.', brief: 'Anand Lockers envisions private storage for jewellery, documents and other valuables, with varied locker sizes, continuous surveillance and discreet access.', details: ['Lockers in different sizes', 'Continuous surveillance concept', 'Private and convenient access', 'Confidential handling'] },
    { id: 'technology-safety', name: 'Anand Technology & Safety', lane: 'movement', field: 'Movement & service', stage: 'Concept brief', summary: 'Intelligent systems for safer journeys.', brief: 'Anand Technology & Safety explores driver alerts, live vehicle monitoring, emergency response and passenger conveniences to make travel safer and more comfortable.', details: ['Driver-fatigue, overspeed, collision-risk, and lane alerts', 'Cameras and live vehicle tracking', 'Emergency notifications and predictive prevention concepts', 'Pre-ordered meal system for passengers'] },

    { id: 'wealth', name: 'Anand Wealth Consultancy', lane: 'finance', field: 'Financial pathways', stage: 'Concept brief', summary: 'Planning shaped around goals and risk capacity.', brief: 'Anand Wealth Consultancy shapes plans around individual goals, responsibilities and risk capacity, with guidance across domestic and international opportunities.', details: ['Domestic and international investment guidance', 'Wealth management and protection planning', 'Risk-aware strategies aligned to client goals', 'Ongoing monitoring and strategy refinement'] },
    { id: 'nbfc', name: 'Anand Bank NBFC', lane: 'finance', field: 'Financial pathways', stage: 'Concept brief', summary: 'A vision for accessible lending and financial support.', brief: 'Anand Bank NBFC is a planned financial-services direction covering personal and business loans, flexible repayment, savings and advisory support.', details: ['Personal-loan concept for education, home, medical, and other needs', 'Business-loan concept for entrepreneurs and SMEs', 'Flexible repayment structures', 'Investment, savings, and advisory ideas'] },
    { id: 'broking', name: 'Anand Share Broking', lane: 'finance', field: 'Financial pathways', stage: 'Concept brief', summary: 'A vision for informed access to financial markets.', brief: 'Anand Share Broking is a proposed trading and investor-support platform with equity and derivatives tools, research, portfolio insights and personalised assistance.', details: ['Equity and derivatives trading concept', 'Market data, research, and insights', 'Portfolio monitoring and rebalancing support', 'Personalized investor assistance'] },

    { id: 'youth', name: 'Anand Youth', lane: 'community', field: 'Service & society', stage: 'Community brief', summary: 'Youth-led work for people, animals, and the environment.', brief: 'Anand Youth brings young people into service through environmental work, food and water support, clothing and medical aid, animal safety, dignified last rites and disaster relief.', details: ['Tree planting and free plant distribution', 'Drinking-water and meal support', 'Clothing collection, restoration, and basic medical aid', 'Dignified last rites, reflective belts for stray animals, and calamity relief'] },
    { id: 'seva', name: 'Anand Seva Trust', lane: 'community', field: 'Service & society', stage: 'Community brief', summary: 'Education, care, and steady guidance for vulnerable families.', brief: 'Anand Seva Trust focuses on education, counselling, skill-building and care for children and families facing difficult circumstances.', details: ['Academic and quality-education support', 'Skill and value-based learning', 'Counselling and moral guidance', 'Care for families facing difficult circumstances'] },
    { id: 'maa-sena', name: 'Anand Religious Trust (MAA SENA)', lane: 'community', field: 'Service & society', stage: 'Community brief', summary: 'Sharing Vedic knowledge and spiritual tradition.', brief: 'Anand Religious Trust (MAA SENA) shares Vedic knowledge and offers guidance in rituals and spiritual practice, with options for remote participation.', details: ['Vedic knowledge and heritage education', 'Havan and pooja guided by birth-chart traditions', 'Rituals performed in a devotee’s name and Gotram', 'Live participation links for devotees joining from afar'] },

    { id: 'safety-system', name: 'Bus Safety Ecosystem', lane: 'safety', field: 'Safety blueprint', stage: 'Storyboard concept', summary: 'Seven connected layers around a safer bus journey.', brief: 'The Bus Safety Ecosystem envisions connected safeguards for vehicles, drivers and passengers, from readiness checks to fire protection and emergency coordination.', details: ['Connected checks and alerts for recurring travel risks', 'Readiness checks before each trip', 'Passenger guidance during a journey', 'Coordinated support if an incident occurs'] }
  ];

  // Navigation groups describe subject matter, not legal ownership or operating status.
  // Anand Imports & Exports is folded into the Impex brief; repeated draft names appear once.
  const contentGroups = [
    { title: 'Built environment', description: 'Places shaped by careful planning, trusted documentation and lasting construction.', core: ['infra', 'realty'], related: [] },
    { title: 'Film & media', description: 'Stories, live experiences and recognition that bring people together.', core: ['cinemaz'], related: ['events', 'media', 'awards'] },
    { title: 'Food & dairy', description: 'Fresh daily essentials and the authentic flavours of India.', core: ['daiiryz', 'food'], related: ['amruthdhan', 'famadda'] },
    { title: 'Healthcare', description: 'Precision in medicines and a vision for faster access to care.', core: ['pharmax'], related: ['pharma'] },
    { title: 'Technology & safety', description: 'Practical innovation and connected thinking for safer journeys.', core: ['tech'], related: ['technology-safety', 'safety-system'] },
    { title: 'Trade & logistics', description: 'International commerce and careful parcel movement.', core: ['impex'], related: ['shipping'] },
    { title: 'Finance', description: 'Capital, planning, lending and market access.', core: ['capital'], related: ['wealth', 'nbfc', 'broking'] },
    { title: 'Travel & services', description: 'Journeys, private support and secure storage.', core: ['elitiest'], related: ['celebrity', 'yatra', 'devocation', 'lockers'] },
    { title: 'Community', description: 'Youth service, family support and spiritual tradition.', core: [], related: ['youth', 'seva', 'maa-sena'] }
  ];

  const brandIds = new Set(['amruthdhan', 'famadda']);
  const initiativeIds = new Set(['awards', 'youth', 'seva', 'maa-sena']);
  const kindOf = project => project.lane === 'core' ? 'vertical' : brandIds.has(project.id) ? 'brand'
    : initiativeIds.has(project.id) ? 'initiative' : project.id === 'safety-system' ? 'blueprint' : 'service';
  const kindLabels = { vertical: 'Business vertical', service: 'Emerging service', brand: 'Food venture', initiative: 'Initiative', blueprint: 'Safety vision' };
  const typeLabelOf = project => project.id === 'amruthdhan' ? 'Milk division' : project.id === 'famadda' ? 'Food concept' : kindLabels[kindOf(project)];
  const safetySteps = [
    { name: 'Bus fitness', problem: 'Mechanical or electrical faults can go unnoticed.', response: 'A pre-trip check of brakes, tyres, wiring, engine, and structural condition.' },
    { name: 'Driver fitness', problem: 'Fatigue, distraction, and impaired driving raise risk.', response: 'A plan for alcohol checks, alertness screening and driver training.' },
    { name: 'Passenger safety', problem: 'Passengers may not know exits or response procedures.', response: 'Onboard safety instructions, seatbelt reminders, and evacuation guidance.' },
    { name: 'Fire safety', problem: 'A small spark can escalate without early action.', response: 'Sensors, cut-off mechanisms, and accessible firefighting equipment in the concept.' },
    { name: 'Emergency response', problem: 'Delayed rescue can worsen an incident.', response: 'An SOS signal with location shared to a control room and emergency responders.' },
    { name: 'Compliance & cover', problem: 'Missing documentation can leave passengers exposed.', response: 'Insurance verification and safety-compliance checks before operation.' },
    { name: 'Control room', problem: 'Disconnected alerts can slow a coordinated response.', response: 'A proposed command center links tracking, alerts, and operator action.' }
  ];

  const filters = [
    ['featured', 'Featured'], ['all', 'All directions'], ['vertical', 'Businesses'], ['service', 'Services'],
    ['brand', 'Food ventures'], ['initiative', 'Initiatives'], ['blueprint', 'Safety vision']
  ];
  const featured = new Set(['realty', 'cinemaz', 'events', 'amruthdhan', 'shipping', 'technology-safety', 'youth', 'safety-system']);
  const byId = new Map(projects.map(project => [project.id, project]));
  const byName = new Map(projects.map(project => [project.name.toLowerCase(), project.id]));
  const areaOf = id => contentGroups.find(group => [...group.core, ...group.related].includes(id))?.title || 'Group brief';
  byName.set('maa sena', 'maa-sena');
  byName.set('anand religious trust', 'maa-sena');
  byName.set('anand imports & exports', 'impex');
  byName.set('anand foods', 'food');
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
  dialog.innerHTML = '<div class="pd-shell"><button class="pd-close" type="button" aria-label="Close details">×</button><div class="pd-top"><span class="pd-index"></span><span class="pd-stage"></span></div><div class="pd-main"><div><span class="pd-field"></span><h2 id="project-dialog-title"></h2><p class="pd-summary"></p></div><div class="pd-copy"><p class="pd-brief"></p></div></div><div class="pd-details"><span class="pd-label">IN FOCUS</span><ul></ul></div><div class="pd-safety" hidden><span class="pd-label">SEVEN CONNECTED SAFETY LAYERS</span><div class="pd-step-buttons" role="tablist" aria-label="Safety blueprint steps"></div><div class="pd-step-panel" id="pd-step-panel" role="tabpanel"></div></div><div class="pd-related" hidden><span class="pd-label">MORE IN THIS AREA</span><div class="pd-related-links"></div></div></div>';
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
    if (dialog.hidden) returnFocus = document.activeElement;
    dialog.className = 'project-dialog' + (theme ? ` project-dialog-${theme}` : '');
    dialog.querySelector('.pd-index').textContent = `${String(projects.indexOf(project) + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`;
    dialog.querySelector('.pd-stage').textContent = typeLabelOf(project);
    dialog.querySelector('.pd-field').textContent = areaOf(id);
    dialog.querySelector('h2').textContent = project.name;
    dialog.querySelector('.pd-summary').textContent = project.summary;
    dialog.querySelector('.pd-brief').textContent = project.brief;
    dialog.querySelector('.pd-details ul').replaceChildren(...project.details.map(item => make('li', '', item)));
    const group = contentGroups.find(item => [...item.core, ...item.related].includes(id));
    const related = dialog.querySelector('.pd-related');
    const siblings = group ? [...group.core, ...group.related].filter(otherId => otherId !== id) : [];
    related.hidden = siblings.length === 0;
    related.querySelector('.pd-related-links').replaceChildren(...siblings.map(otherId => {
      const other = byId.get(otherId);
      const button = make('button', '', `${other.name} ↗`);
      button.type = 'button';
      button.addEventListener('click', () => openProject(otherId, theme));
      return button;
    }));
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

  function buildContentMap(theme = '') {
    const map = make('section', 'portfolio-map');
    map.id = 'content-map';
    map.setAttribute('aria-labelledby', 'portfolio-map-title');

    const head = make('div', 'pm-head');
    const intro = make('div', 'pm-intro');
    intro.append(make('span', 'pm-kicker', 'ANAND GROUP / THE ENTERPRISE'));
    const title = make('h3', '', 'One group.');
    title.id = 'portfolio-map-title';
    title.append(document.createElement('br'), make('em', '', 'Connected directions.'));
    intro.append(title, make('p', '', 'From the places we build to the stories we tell and the communities we serve, Anand Group brings a long-term view to every new direction.'),
      make('p', 'pm-origins', 'ROOTED IN REALTY · INFRASTRUCTURE · CINEMA'));
    const parent = make('div', 'pm-parent');
    parent.append(make('span', '', 'ONE GROUP · ONE STANDARD'), make('strong', '', 'Anand Group INTL PVT. LTD.'),
      make('p', '', 'Led by Lankalapalli Anand Kumar, the Group connects enterprise and community purpose through integrity, quality and lasting value.'));
    head.append(intro, parent);

    const counts = make('div', 'pm-counts');
    [
      ['10', 'Business verticals'], ['12', 'Service directions'], ['02', 'Food ventures'],
      ['04', 'Initiatives'], ['01', 'Safety vision']
    ].forEach(([value, label]) => {
      const item = make('div', 'pm-count');
      item.append(make('strong', '', value), make('span', '', label));
      counts.append(item);
    });

    const groups = make('div', 'pm-groups');
    contentGroups.forEach((group, index) => {
      const card = make('article', 'pm-group');
      const top = make('div', 'pm-group-top');
      top.append(make('span', '', String(index + 1).padStart(2, '0') + ' / 09'),
        make('span', '', group.core.length ? `${group.core.length} CORE · ${group.related.length} MORE` : `${group.related.length} INITIATIVES`));
      card.append(top, make('h4', '', group.title), make('p', 'pm-group-description', group.description));
      [
        ['GROUP VERTICALS', group.core],
        [group.title === 'Community' ? 'COMMUNITY INITIATIVES' : 'MORE TO EXPLORE', group.related]
      ].forEach(([label, ids]) => {
        if (!ids.length) return;
        const block = make('div', 'pm-block');
        block.append(make('span', 'pm-block-label', label));
        const entries = make('div', 'pm-entries');
        ids.forEach(id => {
          const project = byId.get(id);
          const button = make('button', 'pm-entry');
          button.type = 'button';
          button.setAttribute('aria-label', `Explore ${project.name}`);
          button.append(make('span', 'pm-entry-name', project.name), make('span', 'pm-entry-type', typeLabelOf(project)), make('span', 'pm-entry-arrow', '↗'));
          button.addEventListener('click', () => openProject(id, theme));
          entries.append(button);
        });
        block.append(entries);
        card.append(block);
      });
      groups.append(card);
    });
    const foot = make('p', 'pm-foot', 'Some services and initiatives are still evolving as the Group grows.');
    map.append(head, counts, groups, foot);
    return map;
  }

  function buildAtlas(section) {
    const theme = [...section.classList].find(name => name.startsWith('agx-v'))?.slice(4) || '';
    const atlas = make('div', 'project-atlas');
    const top = make('div', 'atlas-top');
    const titleBlock = make('div', 'atlas-title-block');
    titleBlock.append(make('span', 'atlas-eyebrow', 'THE PORTFOLIO / EXPLORE EVERY DIRECTION'), make('h3', '', 'The work behind the vision.'));
    const intro = make('p', '', 'From infrastructure and cinema to everyday essentials and community care, discover the ideas shaping Anand Group.');
    top.append(titleBlock, intro);
    const filterBar = make('div', 'atlas-filters');
    filterBar.setAttribute('role', 'group');
    filterBar.setAttribute('aria-label', 'Filter portfolio areas');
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
      const shown = projects.filter(project => selected === 'featured' ? featured.has(project.id) : selected === 'all' || selected === kindOf(project));
      count.textContent = `${String(shown.length).padStart(2, '0')} DIRECTIONS TO EXPLORE`;
      filterBar.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === selected)));
      grid.replaceChildren(...shown.map((project, i) => {
        const button = make('button', 'atlas-card');
        button.type = 'button';
        button.setAttribute('aria-label', `Explore ${project.name}`);
        button.dataset.lane = project.lane;
        button.append(make('span', 'atlas-card-no', String(i + 1).padStart(2, '0')),
          make('span', 'atlas-card-field', `${typeLabelOf(project)} · ${areaOf(project.id)}`), make('strong', 'atlas-card-name', project.name),
          make('span', 'atlas-card-summary', project.summary), make('span', 'atlas-card-open', 'EXPLORE ↗'));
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
    section.querySelector('.agx-heading').after(buildContentMap(theme), atlas);
    section.classList.add('is-interactive');
    render();
  }

  document.querySelectorAll('.agx').forEach(buildAtlas);

  document.querySelectorAll('.cs-detail').forEach(button => {
    button.addEventListener('click', () => {
      const version = [...button.closest('.company-story').classList]
        .find(name => name.startsWith('company-story-'))?.split('-').pop() || '';
      openProject(button.dataset.project, version ? `v${version}` : '');
    });
  });

  const horizonHeading = document.querySelector('#horizons .horizon-heading');
  if (horizonHeading) {
    horizonHeading.after(buildContentMap('v6'));
    horizonHeading.closest('#horizons').classList.add('is-mapped');
  }

  document.querySelectorAll('.venture').forEach(article => {
    const title = article.querySelector('h3, strong');
    const id = byName.get(title?.textContent.trim().toLowerCase());
    if (!id) return;
    const button = make('button', 'core-project-open', 'EXPLORE VERTICAL ↗');
    button.type = 'button';
    button.setAttribute('aria-label', `Explore ${title.textContent.trim()}`);
    button.addEventListener('click', () => openProject(id, 'v' + (document.querySelector('.agx')?.className.match(/agx-v(\d)/)?.[1] || '1')));
    article.append(button);
  });

  const panel = document.querySelector('.venture-panel .panel-body');
  if (panel) {
    const button = make('button', 'core-project-open', 'EXPLORE VERTICAL ↗');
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
    button.setAttribute('aria-label', `Explore ${title}`);
    while (item.firstChild) button.append(item.firstChild);
    button.append(make('span', 'horizon-project-arrow', '↗'));
    button.addEventListener('click', () => openProject(id, 'v6'));
    item.append(button);
  });
  document.querySelectorAll('.community-card').forEach(card => {
    const title = card.querySelector('h3')?.textContent.trim();
    const id = byName.get(title?.toLowerCase());
    if (!id) return;
    const button = make('button', 'community-project-open', 'EXPLORE INITIATIVE ↗');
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
