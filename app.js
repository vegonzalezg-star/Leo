// Respaldo SVG temático automático por si una imagen externa no carga
function createFallbackSVG(title, color = '#0B3D91') {
  const safeTitle = String(title || 'NASA Space Center').replace(/[<>&"']/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
    <defs>
      <radialGradient id="g" cx="50%" cy="45%" r="70%">
        <stop offset="0%" stop-color="${color}" stop-opacity="0.85"/>
        <stop offset="100%" stop-color="#0B0D17"/>
      </radialGradient>
    </defs>
    <rect width="800" height="500" fill="url(#g)"/>
    <circle cx="140" cy="110" r="2" fill="#fff" opacity="0.8"/>
    <circle cx="650" cy="90" r="2.5" fill="#00D4FF" opacity="0.9"/>
    <circle cx="520" cy="390" r="1.8" fill="#fff" opacity="0.7"/>
    <circle cx="240" cy="360" r="1.5" fill="#fff" opacity="0.6"/>
    <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#00D4FF" font-family="sans-serif" font-size="16" font-weight="bold" letter-spacing="3">NASA SPACE CENTER</text>
    <text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="24" font-weight="bold">${safeTitle}</text>
  </svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

function attachFallback(img, title, color) {
  img.addEventListener('error', function onErr() {
    img.removeEventListener('error', onErr);
    img.src = createFallbackSVG(title, color);
  });
}

// Datos: Galería Visual (cada imagen es única y acorde a su tema)
const galleryData = [
  {
    title: 'Pilares de la Creación',
    category: 'Galaxias',
    location: 'Nebulosa del Águila • James Webb',
    color: '#D97706',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg/1024px-Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg',
    desc: 'Gigantescas columnas de gas interestelar y polvo donde nacen nuevas estrellas, a 6.500 años luz de distancia.'
  },
  {
    title: 'Astronauta Bruce McCandless II',
    category: 'Astronautas',
    location: 'Órbita terrestre baja • STS-41-B',
    color: '#0B3D91',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Bruce_McCandless_II_during_EVA_in_1984.jpg/1024px-Bruce_McCandless_II_during_EVA_in_1984.jpg',
    desc: 'En 1984, McCandless se convirtió en el primer ser humano en flotar libremente en el espacio sin ataduras usando la unidad MMU.'
  },
  {
    title: 'Rover Perseverance en Marte',
    category: 'Misiones',
    location: 'Cráter Jezero, Marte',
    color: '#C2410C',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/PIA24420-MarsPerseveranceRover-Selfie-20210406.jpg/1024px-PIA24420-MarsPerseveranceRover-Selfie-20210406.jpg',
    desc: 'Autorretrato del rover Perseverance junto al helicóptero Ingenuity en la superficie marciana buscando signos de vida microbiana antigua.'
  },
  {
    title: 'Estación Espacial Internacional',
    category: 'Misiones',
    location: 'Órbita terrestre (~400 km)',
    color: '#0284C7',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/International_Space_Station_after_undocking_of_STS-132.jpg/1280px-International_Space_Station_after_undocking_of_STS-132.jpg',
    desc: 'El mayor laboratorio espacial jamás construido, habitado de forma continua desde noviembre del año 2000.'
  },
  {
    title: 'Galaxia de Andrómeda (M31)',
    category: 'Galaxias',
    location: 'Grupo Local • 2.5 millones de años luz',
    color: '#6366F1',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Andromeda_Galaxy_%28with_h-alpha%29.jpg/1280px-Andromeda_Galaxy_%28with_h-alpha%29.jpg',
    desc: 'La galaxia espiral más cercana a nuestra Vía Láctea, hogar de aproximadamente un billón de estrellas.'
  },
  {
    title: 'Saturno y sus anillos',
    category: 'Planetas',
    location: 'Sonda Cassini • Órbita de Saturno',
    color: '#B45309',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Saturn_during_Equinox.jpg/1280px-Saturn_during_Equinox.jpg',
    desc: 'Captada por la sonda Cassini durante el equinoccio de Saturno, revelando la estructura tridimensional de sus anillos de hielo y roca.'
  },
  {
    title: 'Lanzamiento del Artemis I (SLS)',
    category: 'Misiones',
    location: 'Complejo 39B, Centro Kennedy',
    color: '#FC3D21',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Artemis_I_Launch_%28NHQ202211160001%29.jpg/1024px-Artemis_I_Launch_%28NHQ202211160001%29.jpg',
    desc: 'El cohete más potente construido por la NASA despega en una misión nocturna rumbo a la Luna.'
  },
  {
    title: 'Buzz Aldrin en la Luna',
    category: 'Astronautas',
    location: 'Mar de la Tranquilidad • Apolo 11',
    color: '#475569',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Aldrin_Apollo_11_original.jpg/1024px-Aldrin_Apollo_11_original.jpg',
    desc: 'Fotografía histórica tomada por Neil Armstrong en julio de 1969 durante la primera caminata humana en la superficie lunar.'
  }
];

// Datos: Misiones
const missionsData = [
  {
    name: 'Telescopio Espacial James Webb',
    status: 'Activa',
    year: '2021',
    color: '#F59E0B',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/James_Webb_Primary_Mirror.jpg/1024px-James_Webb_Primary_Mirror.jpg',
    summary: 'El observatorio infrarrojo más avanzado de la historia, capaz de observar las primeras galaxias formadas tras el Big Bang.',
    objective: 'Estudiar la formación de estrellas, exoplanetas habitables y el universo primitivo desde el punto de Lagrange L2.',
    specs: { Lanzamiento: '25 Dic 2021', Ubicación: 'Punto L2 (1.5M km)', Espejo: '6.5 metros (berilio/oro)', Masa: '6,161 kg' }
  },
  {
    name: 'Rover Perseverance (Mars 2020)',
    status: 'Activa',
    year: '2020',
    color: '#EA580C',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Perseverance-Selfie-at-Rochette-Horizontal-V2.gif/1024px-Perseverance-Selfie-at-Rochette-Horizontal-V2.gif',
    summary: 'Laboratorio robótico que explora el cráter Jezero en Marte para buscar biofirmas antiguas y recolectar muestras.',
    objective: 'Buscar signos de vida microbiana pasada, producir oxígeno a partir de CO2 marciano (MOXIE) y preparar muestras para su retorno.',
    specs: { Lanzamiento: '30 Jul 2020', Aterrizaje: '18 Feb 2021', Masa: '1,025 kg', Energía: 'Generador MMRTG' }
  },
  {
    name: 'Programa Apolo (Apolo 11)',
    status: 'Completada',
    year: '1969',
    color: '#64748B',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Apollo_11_launch.jpg/1024px-Apollo_11_launch.jpg',
    summary: 'La hazaña espacial que llevó por primera vez a seres humanos a caminar sobre la Luna y regresar a salvo a la Tierra.',
    objective: 'Completar un alunizaje tripulado y realizar investigaciones científicas en la superficie lunar.',
    specs: { Lanzamiento: '16 Jul 1969', Cohete: 'Saturn V', Tripulación: 'Armstrong, Aldrin, Collins', Duración: '8 días, 3 horas' }
  },
  {
    name: 'Estación Espacial Internacional',
    status: 'Activa',
    year: '1998',
    color: '#0284C7',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/International_Space_Station_after_undocking_of_STS-132.jpg/1024px-International_Space_Station_after_undocking_of_STS-132.jpg',
    summary: 'Laboratorio orbital multinacional donde astronautas realizan experimentos de física, biología y medicina en microgravedad.',
    objective: 'Mantener una presencia humana continua en órbita terrestre baja y desarrollar tecnologías para viajes al espacio profundo.',
    specs: { Órbita: '~408 km de altitud', Velocidad: '27,600 km/h', Masa: '~420 toneladas', Agencias: 'NASA, ESA, JAXA, CSA, Roscosmos' }
  },
  {
    name: 'Sonda Voyager 1',
    status: 'Activa',
    year: '1977',
    color: '#6366F1',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Voyager_spacecraft_model.png/1024px-Voyager_spacecraft_model.png',
    summary: 'El objeto fabricado por el ser humano más lejano de la Tierra, actualmente viajando en el espacio interestelar.',
    objective: 'Estudiar Júpiter, Saturno y sus lunas antes de cruzar la heliopausa hacia el medio interestelar.',
    specs: { Lanzamiento: '5 Sep 1977', Distancia: '>24 mil millones km', Velocidad: '61,000 km/h', Estado: 'Espacio interestelar' }
  },
  {
    name: 'Programa Artemis II',
    status: 'Próxima',
    year: '2026',
    color: '#FC3D21',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Artemis_I_SLS_on_Pad_39B.jpg/1024px-Artemis_I_SLS_on_Pad_39B.jpg',
    summary: 'Primera misión tripulada del programa Artemis que enviará cuatro astronautas alrededor de la Luna.',
    objective: 'Validar los sistemas de soporte vital de la nave Orion en espacio profundo antes del próximo alunizaje tripulado.',
    specs: { Cohete: 'SLS Block 1', Nave: 'Orion', Tripulación: '4 astronautas', Duración: '~10 días' }
  }
];

// Datos: Sistema Solar
const planetsData = [
  {
    name: 'Sol',
    color: '#F59E0B',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg/1024px-The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg',
    distance: '149.6 millones km (1 UA)',
    temp: '5,500 °C (superficie)',
    gravity: '274 m/s²',
    missions: 'Parker Solar Probe, SDO, SOHO',
    desc: 'Estrella de tipo G2V que contiene el 99.86% de toda la masa del sistema solar y sustenta la vida en la Tierra mediante energía solar.'
  },
  {
    name: 'Tierra',
    color: '#0B3D91',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/The_Earth_seen_from_Apollo_17.jpg/1024px-The_Earth_seen_from_Apollo_17.jpg',
    distance: '0 km (nuestro hogar)',
    temp: '15 °C (promedio)',
    gravity: '9.81 m/s²',
    missions: 'Landsat, Aqua, Terra, ISS',
    desc: 'Nuestro planeta oceánico, protegido por un campo magnético y una atmósfera rica en nitrógeno y oxígeno que alberga millones de especies.'
  },
  {
    name: 'Luna',
    color: '#94A3B8',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/FullMoon2010.jpg/1024px-FullMoon2010.jpg',
    distance: '384,400 km',
    temp: '-173 °C a 127 °C',
    gravity: '1.62 m/s²',
    missions: 'Programa Apolo, LRO, Artemis',
    desc: 'El único satélite natural de la Tierra y el único mundo fuera de nuestro planeta que han pisado seres humanos.'
  },
  {
    name: 'Marte',
    color: '#DC2626',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/OSIRIS_Mars_true_color.jpg/1024px-OSIRIS_Mars_true_color.jpg',
    distance: '225 millones km (prom.)',
    temp: '-63 °C (promedio)',
    gravity: '3.72 m/s²',
    missions: 'Perseverance, Curiosity, InSight',
    desc: 'Conocido como el planeta rojo por el óxido de hierro de su superficie. Alberga el volcán más alto del sistema solar: el Monte Olimpo.'
  },
  {
    name: 'Júpiter',
    color: '#B45309',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Jupiter_and_its_shrunken_Great_Red_Spot.jpg/1024px-Jupiter_and_its_shrunken_Great_Red_Spot.jpg',
    distance: '778 millones km',
    temp: '-110 °C (nubes)',
    gravity: '24.79 m/s²',
    missions: 'Juno, Galileo, Voyager 1 y 2',
    desc: 'El planeta más grande del sistema solar. Su Gran Mancha Roja es una tormenta anticiclónica gigante más grande que la Tierra.'
  },
  {
    name: 'Saturno',
    color: '#D97706',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Saturn_during_Equinox.jpg/1024px-Saturn_during_Equinox.jpg',
    distance: '1,430 millones km',
    temp: '-140 °C (nubes)',
    gravity: '10.44 m/s²',
    missions: 'Cassini-Huygens, Voyager 1 y 2',
    desc: 'Famoso por su espectacular sistema de anillos compuestos de miles de millones de partículas de hielo y roca.'
  }
];

// Datos: Centro Espacial Kennedy
const kennedyData = [
  {
    name: 'Edificio de Ensamblaje de Vehículos (VAB)',
    role: 'Integración de cohetes',
    color: '#0B3D91',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/VAB_with_flags.jpg/1024px-VAB_with_flags.jpg',
    summary: 'Uno de los edificios de una sola planta más grandes del mundo, donde se ensamblan los cohetes gigantes como el Saturn V y el SLS.',
    details: 'Con 160 metros de altura, el VAB tiene su propio clima interior controlado para evitar la formación de nubes de lluvia en su interior. Sus puertas tardan unos 45 minutos en abrirse por completo.',
    specs: { Altura: '160 metros', Volumen: '3.66 millones m³', Inauguración: '1966', Uso: 'SLS, Orion y ex-Transbordadores' }
  },
  {
    name: 'Complejo de Lanzamiento 39A',
    role: 'Plataforma histórica de despegue',
    color: '#FC3D21',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Artemis_I_SLS_on_Pad_39B.jpg/1024px-Artemis_I_SLS_on_Pad_39B.jpg',
    summary: 'Desde aquí despegaron el Apolo 11, los transbordadores espaciales y hoy operan misiones tripuladas comerciales.',
    details: 'Es la plataforma más icónica de la historia espacial. Actualmente es utilizada por SpaceX para lanzamientos del Falcon 9 y Falcon Heavy hacia la Estación Espacial Internacional.',
    specs: { Ubicación: 'Merritt Island, Florida', Primer_lanzamiento: 'Apolo 4 (1967)', Misiones: 'Apolo, STS, Crew Dragon', Estado: 'Operativa' }
  },
  {
    name: 'Centro de Control de Lanzamientos',
    role: 'Supervisión de despegues',
    color: '#0284C7',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Firing_Room_1_at_KSC.jpg/1024px-Firing_Room_1_at_KSC.jpg',
    summary: 'El cerebro electrónico desde donde los ingenieros monitorean cada segundo previo al encendido de los motores.',
    details: 'Ubicado junto al VAB, cuenta con salas de disparo (Firing Rooms) con ventanales blindados orientados directamente hacia las plataformas 39A y 39B.',
    specs: { Salas: '4 Firing Rooms', Distancia_a_39A: '~5.6 km', Personal: 'Cientos de ingenieros', Función: 'Cuenta regresiva y telemetría' }
  },
  {
    name: 'Jardín de Cohetes (Rocket Garden)',
    role: 'Exhibición histórica al aire libre',
    color: '#475569',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/KSC_Rocket_Garden.jpg/1024px-KSC_Rocket_Garden.jpg',
    summary: 'Una colección impresionante de cohetes reales de los programas Mercury, Gemini y Apolo.',
    details: 'Los visitantes pueden caminar entre los primeros cohetes que llevaron astronautas estadounidenses al espacio y comprender la evolución de la ingeniería aeroespacial.',
    specs: { Ubicación: 'Visitor Complex', Piezas: 'Mercury-Redstone, Atlas, Titan II, Saturn 1B', Acceso: 'Abierto al público', Tipo: 'Museo al aire libre' }
  }
];

// Datos: Próximos Lanzamientos (fechas futuras dinámicas)
const now = Date.now();
const launchesData = [
  {
    id: 'artemis-ii',
    name: 'Artemis II',
    rocket: 'SLS Block 1 • Nave Orion',
    pad: 'Complejo 39B • Centro Espacial Kennedy, FL',
    targetTime: now + 42 * 86400000 + 7 * 3600000,
    color: '#FC3D21',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Artemis_I_Launch_%28NHQ202211160001%29.jpg/1024px-Artemis_I_Launch_%28NHQ202211160001%29.jpg',
    desc: 'Vuelo de prueba tripulado de sobrevuelo lunar con 4 astronautas a bordo.'
  },
  {
    id: 'europa-clipper',
    name: 'Sonda de Espacio Profundo',
    rocket: 'Falcon Heavy',
    pad: 'Complejo 39A • Centro Espacial Kennedy, FL',
    targetTime: now + 68 * 86400000 + 14 * 3600000,
    color: '#0B3D91',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Falcon_Heavy_Demo_Mission_%2839337245145%29.jpg/1024px-Falcon_Heavy_Demo_Mission_%2839337245145%29.jpg',
    desc: 'Misión de exploración planetaria hacia lunas oceánicas del sistema solar exterior.'
  },
  {
    id: 'crew-mission',
    name: 'Rotación Crew-10 (ISS)',
    rocket: 'Falcon 9 • Crew Dragon',
    pad: 'Complejo 39A • Centro Espacial Kennedy, FL',
    targetTime: now + 19 * 86400000 + 3 * 3600000,
    color: '#0284C7',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/SpX_Crew-1_launch.jpg/1024px-SpX_Crew-1_launch.jpg',
    desc: 'Lanzamiento de relevo de tripulación comercial hacia la Estación Espacial Internacional.'
  }
];

// Navegación
const navBtns = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.page-section');
const navLinks = document.getElementById('nav-links');
const mobileToggle = document.getElementById('mobile-toggle');

function navigateTo(sectionId) {
  navBtns.forEach(b => b.classList.toggle('active', b.dataset.section === sectionId));
  sections.forEach(s => s.classList.toggle('active', s.id === sectionId));
  navLinks.classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navBtns.forEach(btn => {
  btn.addEventListener('click', () => navigateTo(btn.dataset.section));
});

mobileToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Toast Notification
function showToast(msg) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.4s ease';
    setTimeout(() => toast.remove(), 400);
  }, 3200);
}

// Render Galería
function renderGallery(filter = 'Todas') {
  const grid = document.getElementById('gallery-grid');
  grid.innerHTML = '';
  const items = filter === 'Todas' ? galleryData : galleryData.filter(i => i.category === filter);

  items.forEach(item => {
    const el = document.createElement('div');
    el.className = 'gallery-item';
    el.innerHTML = `
      <img src="${item.url}" alt="${item.title}" loading="lazy" />
      <div class="gallery-caption">
        <span class="gallery-cat">${item.category}</span>
        <h4>${item.title}</h4>
      </div>
    `;
    const img = el.querySelector('img');
    attachFallback(img, item.title, item.color);
    el.addEventListener('click', () => openLightbox(item.url, item.title, item.location, item.desc, item.color));
    grid.appendChild(el);
  });
}

document.querySelectorAll('#gallery-filters .filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#gallery-filters .filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderGallery(btn.dataset.filter);
  });
});

// Render Misiones
function renderMissions(filter = 'Todas') {
  const grid = document.getElementById('missions-grid');
  grid.innerHTML = '';
  const items = filter === 'Todas' ? missionsData : missionsData.filter(m => m.status === filter);

  items.forEach(m => {
    const card = document.createElement('div');
    card.className = 'info-card glass';
    card.innerHTML = `
      <div class="card-img-wrap">
        <img src="${m.url}" alt="${m.name}" loading="lazy" />
        <span class="status-pill status-${m.status}">${m.status}</span>
      </div>
      <div class="card-body">
        <h3>${m.name}</h3>
        <p>${m.summary}</p>
        <div class="card-footer-meta">
          <span>Año: <strong>${m.year}</strong></span>
          <button class="btn-outline" style="padding:6px 12px;font-size:0.8rem;">Ver ficha</button>
        </div>
      </div>
    `;
    attachFallback(card.querySelector('img'), m.name, m.color);
    card.querySelector('button').addEventListener('click', () => openDetailModal(m.name, m.status, m.url, m.objective, m.specs, m.color));
    grid.appendChild(card);
  });
}

document.querySelectorAll('#mission-filters .filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#mission-filters .filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMissions(btn.dataset.filter);
  });
});

// Render Sistema Solar
function renderSolarSystem(activeIndex = 0) {
  const selector = document.getElementById('planet-selector');
  const detail = document.getElementById('planet-detail');
  selector.innerHTML = '';

  planetsData.forEach((p, idx) => {
    const tab = document.createElement('button');
    tab.className = `planet-tab ${idx === activeIndex ? 'active' : ''}`;
    tab.innerHTML = `<img src="${p.url}" alt="${p.name}" /><span>${p.name}</span>`;
    attachFallback(tab.querySelector('img'), p.name, p.color);
    tab.addEventListener('click', () => renderSolarSystem(idx));
    selector.appendChild(tab);
  });

  const p = planetsData[activeIndex];
  detail.innerHTML = `
    <img class="planet-detail-img" src="${p.url}" alt="${p.name}" />
    <div class="planet-detail-info">
      <span class="badge-accent" style="width:fit-content;">SISTEMA SOLAR</span>
      <h3>${p.name}</h3>
      <p style="color:#CBD5E1;">${p.desc}</p>
      <div class="stats-grid">
        <div class="stat-box"><span>Distancia a la Tierra</span><strong>${p.distance}</strong></div>
        <div class="stat-box"><span>Temperatura</span><strong>${p.temp}</strong></div>
        <div class="stat-box"><span>Gravedad</span><strong>${p.gravity}</strong></div>
        <div class="stat-box"><span>Misiones NASA</span><strong>${p.missions}</strong></div>
      </div>
    </div>
  `;
  attachFallback(detail.querySelector('img'), p.name, p.color);
}

// Render Centro Espacial Kennedy
function renderKennedy() {
  const grid = document.getElementById('kennedy-grid');
  grid.innerHTML = '';
  kennedyData.forEach(k => {
    const card = document.createElement('div');
    card.className = 'info-card glass';
    card.innerHTML = `
      <div class="card-img-wrap">
        <img src="${k.url}" alt="${k.name}" loading="lazy" />
      </div>
      <div class="card-body">
        <span style="font-size:0.75rem;color:var(--nasa-cyan);font-weight:600;text-transform:uppercase;">${k.role}</span>
        <h3>${k.name}</h3>
        <p>${k.summary}</p>
        <div class="card-footer-meta">
          <span>Kennedy Space Center, FL</span>
          <button class="btn-outline" style="padding:6px 12px;font-size:0.8rem;">Explorar detalles</button>
        </div>
      </div>
    `;
    attachFallback(card.querySelector('img'), k.name, k.color);
    card.querySelector('button').addEventListener('click', () => openDetailModal(k.name, k.role, k.url, k.details, k.specs, k.color));
    grid.appendChild(card);
  });
}

// Render Lanzamientos y Contadores
const savedAlerts = new Set();

function renderLaunches() {
  const list = document.getElementById('launches-list');
  list.innerHTML = '';

  launchesData.forEach(l => {
    const card = document.createElement('div');
    card.className = 'launch-card glass';
    const isActive = savedAlerts.has(l.id);
    card.innerHTML = `
      <img class="launch-img" src="${l.url}" alt="${l.name}" loading="lazy" />
      <div class="launch-body">
        <div class="launch-header">
          <div>
            <h3>${l.name}</h3>
            <span class="launch-pad">${l.rocket} • ${l.pad}</span>
          </div>
          <button class="btn-outline alert-btn ${isActive ? 'active' : ''}" data-id="${l.id}">
            ${isActive ? '✓ Alerta activada' : 'Activar alerta'}
          </button>
        </div>
        <p style="color:#CBD5E1;font-size:0.92rem;">${l.desc}</p>
        <div class="countdown-box" id="cd-${l.id}">
          <div class="cd-unit"><span class="cd-num">--</span><span class="cd-lbl">Días</span></div>
          <div class="cd-unit"><span class="cd-num">--</span><span class="cd-lbl">Horas</span></div>
          <div class="cd-unit"><span class="cd-num">--</span><span class="cd-lbl">Min</span></div>
          <div class="cd-unit"><span class="cd-num">--</span><span class="cd-lbl">Seg</span></div>
        </div>
      </div>
    `;
    attachFallback(card.querySelector('img'), l.name, l.color);
    const btn = card.querySelector('.alert-btn');
    btn.addEventListener('click', () => {
      if (savedAlerts.has(l.id)) {
        savedAlerts.delete(l.id);
        btn.classList.remove('active');
        btn.textContent = 'Activar alerta';
        showToast(`Alerta desactivada para ${l.name}`);
      } else {
        savedAlerts.add(l.id);
        btn.classList.add('active');
        btn.textContent = '✓ Alerta activada';
        showToast(`¡Recordatorio activado para el lanzamiento de ${l.name}!`);
      }
    });
    list.appendChild(card);
  });
}

function updateCountdowns() {
  const current = Date.now();
  launchesData.forEach((l, index) => {
    const diff = Math.max(0, l.targetTime - current);
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    const box = document.getElementById(`cd-${l.id}`);
    if (box) {
      const nums = box.querySelectorAll('.cd-num');
      nums[0].textContent = String(d).padStart(2, '0');
      nums[1].textContent = String(h).padStart(2, '0');
      nums[2].textContent = String(m).padStart(2, '0');
      nums[3].textContent = String(s).padStart(2, '0');
    }

    if (index === 0) {
      const heroCd = document.getElementById('hero-countdown');
      if (heroCd) heroCd.textContent = `${d}d ${h}h ${m}m`;
    }
  });
}

// Modales
function openLightbox(url, title, location, desc, color = '#0B3D91') {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  img.src = url;
  img.alt = title;
  attachFallback(img, title, color);
  document.getElementById('lightbox-location').textContent = location;
  document.getElementById('lightbox-title').textContent = title;
  document.getElementById('lightbox-desc').textContent = desc;
  lb.classList.add('open');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

function openDetailModal(title, badge, url, text, specs, color = '#0B3D91') {
  const modal = document.getElementById('detail-modal');
  const body = document.getElementById('detail-modal-body');
  const specsHtml = Object.entries(specs)
    .map(([k, v]) => `<div class="stat-box"><span>${k.replace(/_/g, ' ')}</span><strong>${v}</strong></div>`)
    .join('');

  body.innerHTML = `
    <img class="detail-hero" src="${url}" alt="${title}" />
    <div class="detail-body">
      <span class="badge-accent" style="width:fit-content;">${badge}</span>
      <h2>${title}</h2>
      <p style="color:#CBD5E1;font-size:1rem;">${text}</p>
      <div class="specs-grid">${specsHtml}</div>
    </div>
  `;
  attachFallback(body.querySelector('img'), title, color);
  modal.classList.add('open');
}

function closeDetailModal() {
  document.getElementById('detail-modal').classList.remove('open');
}

// Fondo animado de estrellas
function initStarfield() {
  const canvas = document.getElementById('starfield');
  const ctx = canvas.getContext('2d');
  let stars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars = Array.from({ length: 140 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      a: Math.random(),
      da: (Math.random() - 0.5) * 0.015
    }));
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.a += s.da;
      if (s.a <= 0.1 || s.a >= 1) s.da *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${s.a})`;
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  resize();
  animate();
}

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
  // Attach fallbacks to static images
  document.querySelectorAll('img[data-fallback-title]').forEach(img => {
    attachFallback(img, img.dataset.fallbackTitle, img.dataset.fallbackColor);
  });

  renderGallery();
  renderMissions();
  renderSolarSystem(0);
  renderKennedy();
  renderLaunches();
  updateCountdowns();
  setInterval(updateCountdowns, 1000);
  initStarfield();
});
