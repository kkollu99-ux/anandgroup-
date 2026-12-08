(() => {
  const TAU = Math.PI * 2;

  // Simplified coastlines remain available if the detailed map cannot load.
  const landmasses = [
    [[72,-168],[70,-145],[62,-135],[57,-126],[48,-124],[39,-117],[28,-110],[20,-98],[23,-87],[31,-82],[44,-75],[52,-62],[61,-66],[69,-84],[73,-104]],
    [[12,-81],[5,-77],[-4,-80],[-15,-75],[-26,-70],[-40,-73],[-55,-67],[-50,-55],[-35,-52],[-16,-45],[-1,-50],[10,-61]],
    [[83,-50],[77,-29],[68,-22],[60,-45],[70,-66]],
    [[38,-11],[45,-2],[52,9],[59,18],[67,28],[72,48],[69,70],[64,92],[56,108],[49,128],[42,145],[31,140],[23,123],[8,105],[7,87],[18,72],[25,55],[34,42],[36,28],[39,13]],
    [[37,-17],[35,-2],[32,13],[24,27],[13,43],[1,50],[-15,44],[-27,36],[-35,24],[-33,12],[-20,4],[-5,-6],[10,-11],[20,-16]],
    [[30,75],[25,80],[20,88],[8,78],[10,72],[20,68]],
    [[-10,113],[-12,130],[-20,145],[-34,151],[-44,145],[-39,130],[-25,115]],
    [[35,129],[41,135],[45,141],[42,146],[36,141]],
    [[-35,17],[-42,20],[-47,28],[-45,37],[-39,35]]
  ];
  document.querySelectorAll('.globe-stage').forEach(initGlobe);

  function initGlobe(stage) {
  const canvas = stage.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  let worldRings = [];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const state = { rotY: -0.5, rotX: -0.11, zoom: 1, drag: false, lastX: 0, lastY: 0, targetX: null, targetY: null, velocity: 0.0012 };
  let dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));

  function resize() {
    dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
    const size = Math.min(660, stage.clientWidth * 0.95);
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    canvas.width = Math.floor(size * dpr);
    canvas.height = Math.floor(size * dpr);
  }
  window.addEventListener('resize', resize);
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(stage);
  resize();

  function project(lat, lon, radius, rotY, rotX) {
    const la = lat * Math.PI / 180;
    const lo = lon * Math.PI / 180 + rotY;
    let x = Math.cos(la) * Math.sin(lo);
    let y = Math.sin(la);
    let z = Math.cos(la) * Math.cos(lo);
    const cy = Math.cos(rotX), sy = Math.sin(rotX);
    const yy = y * cy - z * sy;
    const zz = y * sy + z * cy;
    return { x: x * radius, y: -yy * radius, z: zz };
  }

  function draw() {
    const w = canvas.width, h = canvas.height;
    const cx = w / 2, cy = h / 2, radius = Math.min(w, h) * 0.39 * state.zoom;
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(cx, cy);
    const globeGradient = ctx.createRadialGradient(-radius * .45, -radius * .55, radius * .05, 0, 0, radius * 1.2);
    globeGradient.addColorStop(0, '#f2efe7');
    globeGradient.addColorStop(.6, '#c9d2d9');
    globeGradient.addColorStop(1, '#8497aa');
    ctx.beginPath(); ctx.arc(0, 0, radius, 0, TAU); ctx.fillStyle = globeGradient; ctx.fill();
    ctx.save(); ctx.clip();
    (worldRings.length ? worldRings : landmasses).forEach((landmass) => drawLandmass(landmass, radius));
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(20, 34, 58, .15)'; ctx.lineWidth = Math.max(1, dpr * .7);
    for (let lat = -60; lat <= 60; lat += 20) drawLine(Array.from({ length: 61 }, (_, i) => project(lat, -180 + i * 6, radius, state.rotY, state.rotX)));
    for (let lon = -160; lon <= 180; lon += 20) drawLine(Array.from({ length: 61 }, (_, i) => project(-90 + i * 3, lon, radius, state.rotY, state.rotX)));
    const hyderabad = project(17.385, 78.4867, radius, state.rotY, state.rotX);
    if (hyderabad.z > 0) {
      ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.arc(hyderabad.x, hyderabad.y, 8 * dpr, 0, TAU); ctx.fillStyle = 'rgba(217, 115, 22, .28)'; ctx.fill();
      ctx.beginPath(); ctx.arc(hyderabad.x, hyderabad.y, 3.2 * dpr, 0, TAU); ctx.fillStyle = '#d97316'; ctx.fill();
    }
    ctx.restore();
    ctx.beginPath(); ctx.arc(0, 0, radius, 0, TAU); ctx.strokeStyle = 'rgba(20, 34, 58, .3)'; ctx.lineWidth = 1.5 * dpr; ctx.stroke();
    ctx.restore();

    if (!state.drag && !reducedMotion.matches) state.rotY += state.velocity;
    if (state.targetX !== null) { state.rotY += (state.targetX - state.rotY) * .035; state.rotX += (state.targetY - state.rotX) * .035; }
    requestAnimationFrame(draw);
  }
  function drawLine(points) { ctx.beginPath(); points.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke(); }
  function drawLandmass(landmass, radius) {
    const points = landmass.map(([lat, lon]) => project(lat, lon, radius, state.rotY, state.rotX));
    const visibility = points.reduce((sum, point) => sum + point.z, 0) / points.length;
    if (visibility < -.3) return;
    ctx.beginPath();
    points.forEach((point, index) => index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y));
    ctx.closePath();
    ctx.fillStyle = '#344860';
    ctx.globalAlpha = visibility > 0 ? .78 : .22;
    ctx.fill();
    ctx.strokeStyle = 'rgba(20, 34, 58, .28)';
    ctx.lineWidth = Math.max(1, dpr * .75);
    ctx.globalAlpha = visibility > 0 ? .48 : .12;
    ctx.stroke();
  }
  function pointerPos(e) { const point = e.touches ? e.touches[0] : e; return { x: point.clientX, y: point.clientY }; }
  function start(e) { const p = pointerPos(e); state.drag = true; state.lastX = p.x; state.lastY = p.y; state.targetX = null; state.targetY = null; }
  function move(e) { if (!state.drag) return; const p = pointerPos(e); state.rotY += (p.x - state.lastX) * .006; state.rotX = Math.max(-.8, Math.min(.8, state.rotX + (p.y - state.lastY) * .004)); state.velocity = Math.max(-.002, Math.min(.002, (p.x - state.lastX) * .0007)); state.lastX = p.x; state.lastY = p.y; e.preventDefault(); }
  function end() { state.drag = false; }
  stage.addEventListener('pointerdown', start); window.addEventListener('pointermove', move, { passive: false }); window.addEventListener('pointerup', end);
  stage.addEventListener('wheel', e => { state.zoom = Math.max(.78, Math.min(1.22, state.zoom - e.deltaY * .0005)); e.preventDefault(); }, { passive: false });
  stage.addEventListener('pointermove', e => { if (!state.drag) { const r = stage.getBoundingClientRect(); state.targetX = state.rotY + ((e.clientX - (r.left + r.width / 2)) / r.width) * .16; state.targetY = state.rotX + ((e.clientY - (r.top + r.height / 2)) / r.height) * .1; } });
  stage.addEventListener('pointerleave', () => { state.targetX = null; state.targetY = null; });
  loadWorldMap();
  requestAnimationFrame(draw);

  async function loadWorldMap() {
    try {
      const response = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json');
      const topology = await response.json();
      const features = topojson.feature(topology, topology.objects.countries).features;
      features.forEach(({ geometry }) => {
        const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
        polygons.forEach((polygon) => polygon.forEach((ring) => worldRings.push(ring.map(([lon, lat]) => [lat, lon]))));
      });
    } catch (error) {
      // The local fallback remains visible if the map dataset is unavailable offline.
    }
  }
  }
})();
