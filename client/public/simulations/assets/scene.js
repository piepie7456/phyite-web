(() => {
  'use strict';

  // 窄屏（手机）优先使用半分辨率贴图；其它设备保持原图。
  const ASSETS = (window.matchMedia?.('(max-width: 760px)').matches && window.ASSETS_MOBILE) || window.ASSETS;

  const AU_KM = 149597870.7;
  const ORBIT_UNITS_PER_AU = 1000;
  const J2000_JD = 2451545.0;
  const DAY_MS = 86400000;
  const SUN = { key: 'sun', name: '太阳', en: 'Sun', R: 695700, tilt: 7.25, color: '#f5be62' };
  const PLANETS = [
    { key: 'mercury', name: '水星', en: 'Mercury', a: 0.38709927, e: 0.20563593, I: 7.00497902, L: 252.25032350, varpi: 77.45779628, Omega: 48.33076593, R: 2439.7, P: 87.969, tilt: 0.034, color: '#b7a38e', texture: 'mercury' },
    { key: 'venus', name: '金星', en: 'Venus', a: 0.72333566, e: 0.00677672, I: 3.39467605, L: 181.97909950, varpi: 131.60246718, Omega: 76.67984255, R: 6051.8, P: 224.701, tilt: 177.36, color: '#e7bd76', texture: 'venus' },
    { key: 'earth', name: '地球', en: 'Earth', a: 1.00000261, e: 0.01671123, I: -0.00001531, L: 100.46457166, varpi: 102.93768193, Omega: 0.0, R: 6371.0, P: 365.256, tilt: 23.44, color: '#68b8d7', texture: 'earth' },
    { key: 'mars', name: '火星', en: 'Mars', a: 1.52371034, e: 0.09339410, I: 1.84969142, L: -4.55343205, varpi: -23.94362959, Omega: 49.55953891, R: 3389.5, P: 686.980, tilt: 25.19, color: '#dc8562', texture: 'mars' },
    { key: 'jupiter', name: '木星', en: 'Jupiter', a: 5.20288700, e: 0.04838624, I: 1.30439695, L: 34.39644051, varpi: 14.72847983, Omega: 100.47390909, R: 69911, P: 4332.589, tilt: 3.13, color: '#d4ac85', texture: 'jupiter' },
    { key: 'saturn', name: '土星', en: 'Saturn', a: 9.53667594, e: 0.05386179, I: 2.48599187, L: 49.95424423, varpi: 92.59887831, Omega: 113.66242448, R: 58232, P: 10755.699, tilt: 26.73, color: '#e5ca91', texture: 'saturn' },
    { key: 'uranus', name: '天王星', en: 'Uranus', a: 19.18916464, e: 0.04725744, I: 0.77263783, L: 313.23810451, varpi: 170.95427630, Omega: 74.01692503, R: 25362, P: 30685.400, tilt: 97.77, color: '#84d5d5', texture: 'uranus' },
    { key: 'neptune', name: '海王星', en: 'Neptune', a: 30.06992276, e: 0.00859048, I: 1.77004347, L: -55.12002969, varpi: 44.96476227, Omega: 131.78422574, R: 24622, P: 60189.018, tilt: 28.32, color: '#648ee5', texture: 'neptune' }
  ];
  const SATURN_RING = { inner: 74658, outer: 136780 };
  // NASA individual Fact Sheets: sidereal periods, hours (negative = retrograde).
  // Giant-planet values are conventional bulk rotation periods; the Sun rotates differentially.
  const ROTATION_HOURS = { sun: 609.12, mercury: 1407.6, venus: -5832.6, earth: 23.9345, mars: 24.6229, jupiter: 9.925, saturn: 10.656, uranus: -17.24, neptune: 16.11 };
  const ASTEROID_BELT = { minAxis: 2.2, maxAxis: 3.2, count: 1840, shapeCount: 6 };
  const OVERVIEW_FACTS = {
    sun: '太阳是独占全系 99.86% 质量的能量巨擘，体量足以容纳 130 万个地球。它每秒在核心聚变 6 亿吨氢，产生的微观光子在致密内部磕绊漫步数十万年才抵达表面，而一旦飞向太空，只需约 8 分 20 秒就能照亮并温暖地球。',
    mercury: '太阳系中最小且运行最迅疾的行星。由于没有大气保温且自转奇慢，水星经历着超过 600°C 的全系最剧烈昼夜温差（-180°C 至 430°C）。更奇妙的是，由于独特的自转公转比，在水星上过完一个昼夜（约 176 地球日），比它的一整年（88 天）还要漫长！',
    venus: '虽是夜空中除月亮外最明亮的「启明星」，地表却因失控温室效应高达 465°C，是全系最热行星。它更是个特立独行的存在：自东向西逆向自转，使得太阳从西边升起；自转一周（243 天）比公转一年还要漫长，漫天浓酸云下更是下着未落地便被蒸发的奇特酸雨。',
    earth: '浩瀚深空中已知唯一孕育出生命与文明的奇迹星球。得益于完美的宜居带轨道、地磁护盾与生机勃勃的液态水海洋，地球维持着约 23.4° 的稳定轴倾角，带来四季流转。从深空回望，这颗悬浮于幽暗背景中的「暗淡蓝点」，是人类赖以生存的唯一家园。',
    mars: '表面覆盖氧化铁尘埃的红色沙漠世界，也是人类探索地外定居的焦点。它虽仅有地球一半大小，却坐拥全系最雄伟的奥林帕斯火山（高达 22 公里，近珠峰 3 倍）。它的昼夜节律（24 小时 37 分）与地球惊人相仿，两极冰盖下更封存着远古水源与寻找生命印记的线索。',
    jupiter: '太阳系无可争辩的行星之王，质量是其余七大行星总和的 2.5 倍。令人惊叹的是，这个庞然大物自转极速，不足 10 小时便自转一周，星体甚至被离心力甩得明显扁平。表面标志性的大红斑更是一场狂暴呼啸了数百年的超级风暴，体积足以轻松吞入整个地球。',
    saturn: '太阳系最惊艳迷人的颜值担当，佩戴着跨度数十万公里、厚度却仅约数十米的纯净碎冰光环。更不可思议的是，虽然身形宏大，这颗气态巨星的平均密度却比水还要小（约 0.69 g/cm³）——倘若有一片足够广袤的宇宙汪洋，它甚至能够像软木塞一样轻盈地漂浮在水面上！',
    uranus: '全系最特立独行的冷艳冰巨星，最低温达 -224°C。它最匪夷所思的是自转轴近乎平躺（倾角 98°），仿佛一颗滚球般横卧在轨道上旋转，导致其两极轮流经历长达 42 年不间断的极端极昼与极夜！大气中的甲烷吸收了阳光中的红光，折射出深邃空灵的淡青碧色。',
    neptune: '驻守太阳系边缘的湛蓝冰巨星，公转一周需耗费漫长 165 年。这里是全系真正的风暴之都，高空超音速狂风呼啸时速高达 2,100 公里！而在其极端高压高温的地幔深处，碳原子甚至可能被硬生生挤压结晶，化为一场场在星球内部漫天坠落的璀璨「钻石雨」。'
  };
  const BODY_LIST = [SUN, ...PLANETS];
  const BODY_BY_KEY = Object.fromEntries(BODY_LIST.map(body => [body.key, body]));
  const PLANET_BY_KEY = Object.fromEntries(PLANETS.map(body => [body.key, body]));
  // Display semi-major axes leave room for the inner planets and asteroid belt.
  // A constant scale for each orbit preserves its shape and inclination.
  const OVERVIEW_A = {
    mercury: 66, venus: 108, earth: 151, mars: 197,
    jupiter: 339, saturn: 458, uranus: 571, neptune: 672
  };
  const OVERVIEW_BELT_AXES = { min: 244, max: 276 };
  const DEG = Math.PI / 180;
  const DEFAULT_TAB = 'overview';

  const state = {
    simDays: 0,
    speed: 30,
    overviewSpinMode: 'gentle',
    overviewSpinHours: 0,
    asteroidSpinHours: 0,
    playing: true,
    selected: null,
    activeTab: DEFAULT_TAB,
    mode: 'classroom',
    radiusMultiplier: 20,
    showOrbits: true,
    showAsteroidBelt: true,
    showLabels: true,
    showEcliptic: false,
    taskArc: null,
    periMeasurement: false,
    focused: null,
    lastFrame: performance.now()
  };

  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const appShell = $('.app-shell');
  const viewTabButtons = $$('.top-view-tabs .tab-button');
  const viewport = $('#viewport');
  const sceneShell = $('#sceneShell');
  const simDate = $('#simDate');
  const simDayCount = $('#simDayCount');
  const sidebarPanel = $('#sidebarPanel');
  const labelOverlays = ['#sidebarRail', '#sidebarPanel', '#planetDock', '#objectProfile', '.topbar'].map($);
  const compactSidebar = window.matchMedia('(max-width: 760px)');
  const portraitOverview = window.matchMedia('(max-width: 760px) and (orientation: portrait)');
  const sidebarButtons = $$('[data-sidebar]');
  const sidebarPanes = $$('[data-sidebar-pane]');
  let sidebarSection = null;
  let frameRequest = 0;
  let clockTimer = 0;
  let needsRender = true;
  let profileMotionUntil = 0;

  function scheduleFrame() {
    if (document.hidden) return;
    if (clockTimer) {
      clearTimeout(clockTimer);
      clockTimer = 0;
    }
    if (!frameRequest) frameRequest = requestAnimationFrame(animate);
  }

  function requestRender() {
    needsRender = true;
    scheduleFrame();
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: (window.devicePixelRatio || 1) < 2, alpha: false, logarithmicDepthBuffer: true });
  } catch {
    $('#bootScreen').textContent = '当前环境无法启动 WebGL。请在支持 WebGL 的浏览器中重试。';
    return;
  }
  const MAX_RENDER_PIXELS = 1920 * 1080;
  const renderSize = new THREE.Vector2();
  let resolutionScale = 1;

  function setRenderSize(width, height) {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(MAX_RENDER_PIXELS / (width * height))) * resolutionScale;
    renderer.getSize(renderSize);
    if (renderSize.x === width && renderSize.y === height && renderer.getPixelRatio() === ratio) return;
    renderer.setDrawingBufferSize(width, height, ratio);
  }

  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.setClearColor(0x030508, 1);
  viewport.appendChild(renderer.domElement);
  renderer.domElement.addEventListener('webglcontextrestored', requestRender);

  const numberFormatters = new Map();

  const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const textureCache = {};
  const textureFor = key => {
    if (!textureCache[key]) {
      textureCache[key] = new THREE.TextureLoader().load(ASSETS[key], requestRender);
      textureCache[key].encoding = THREE.sRGBEncoding;
      textureCache[key].anisotropy = maxAnisotropy;
    }
    return textureCache[key];
  };
  const rad = deg => deg * DEG;

  function solveKepler(meanAnomaly, eccentricity) {
    const mean = THREE.MathUtils.euclideanModulo(meanAnomaly + Math.PI, 2 * Math.PI) - Math.PI;
    return solveKeplerUnwrapped(mean, eccentricity);
  }

  function solveKeplerUnwrapped(meanAnomaly, eccentricity) {
    const slope = 1 - eccentricity * Math.cos(meanAnomaly);
    let eccentric = meanAnomaly + eccentricity * Math.sin(meanAnomaly) / slope;
    for (let i = 0; i < 24; i += 1) {
      const step = (eccentric - eccentricity * Math.sin(eccentric) - meanAnomaly) / (1 - eccentricity * Math.cos(eccentric));
      eccentric -= step;
      if (Math.abs(step) < 1e-12) break;
    }
    return eccentric;
  }

  function orbitPositionAtE(body, eccentricAnomaly) {
    const { a, e } = body;
    const inclination = rad(body.I);
    const node = rad(body.Omega);
    const perihelion = rad(body.varpi - body.Omega);
    const xPrime = a * (Math.cos(eccentricAnomaly) - e);
    const yPrime = a * Math.sqrt(1 - e * e) * Math.sin(eccentricAnomaly);
    const ci = Math.cos(inclination);
    const si = Math.sin(inclination);
    const cw = Math.cos(perihelion);
    const sw = Math.sin(perihelion);
    const co = Math.cos(node);
    const so = Math.sin(node);
    const x = (cw * co - sw * so * ci) * xPrime + (-sw * co - cw * so * ci) * yPrime;
    const y = (cw * so + sw * co * ci) * xPrime + (-sw * so + cw * co * ci) * yPrime;
    const z = sw * si * xPrime + cw * si * yPrime;
    return new THREE.Vector3(x, z, -y);
  }

  function positionAtDays(body, days) {
    const meanAtEpoch = rad(body.L - body.varpi);
    const mean = meanAtEpoch + 2 * Math.PI * days / body.P;
    const eccentric = solveKepler(mean, body.e);
    return orbitPositionAtE(body, eccentric);
  }

  function visualPosition(positionAU, world, body) {
    const scale = world.isOverview ? OVERVIEW_A[body.key] / body.a : ORBIT_UNITS_PER_AU;
    return positionAU.multiplyScalar(scale);
  }

  function makeStarField(scene, scale) {
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(scale, 48, 32),
      new THREE.MeshBasicMaterial({ map: textureFor('atlas_sky'), side: THREE.BackSide, transparent: true, opacity: 0.19, depthWrite: false })
    );
    scene.add(sky);
    // Deterministic, distant stars: no per-frame particle simulation or network assets.
    const random = seededRandom(20261114);
    for (let layer = 0; layer < 2; layer++) {
      const points = [], colors = [];
      for (let i = 0; i < (layer ? 130 : 1250); i++) {
        const azimuth = random() * Math.PI * 2;
        const y = random() * 2 - 1;
        const r = Math.sqrt(1 - y * y);
        points.push(Math.cos(azimuth) * r * scale * .9, y * scale * .9, Math.sin(azimuth) * r * scale * .9);
        const light = .35 + random() * .45;
        colors.push(light * .84, light * .91, light);
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      const stars = new THREE.Points(geometry, new THREE.PointsMaterial({size: layer ? 1.7 : .9, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: layer ? .75 : .5, depthWrite: false}));
      scene.add(stars);
    }
    return sky;
  }

  function createGlowTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 128;
    const context = canvas.getContext('2d');
    const gradient = context.createRadialGradient(64, 64, 1, 64, 64, 64);
    gradient.addColorStop(0, 'rgba(255,245,208,0.92)');
    gradient.addColorStop(0.12, 'rgba(255,197,92,0.42)');
    gradient.addColorStop(0.3, 'rgba(255,137,45,0.08)');
    gradient.addColorStop(0.58, 'rgba(255,116,30,0.015)');
    gradient.addColorStop(1, 'rgba(255,116,30,0)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, 128, 128);
    const texture = new THREE.CanvasTexture(canvas);
    texture.encoding = THREE.sRGBEncoding;
    return texture;
  }
  const glowTexture = createGlowTexture();

  function makeLabel(world, body) {
    const label = document.createElement('div');
    label.className = 'planet-label label-hidden';
    label.innerHTML = `<span class="label-highlight">${body.name}<small lang="en">${body.en}</small></span>`;
    label.dataset.key = body.key;
    attachLabel(world, body, label);
  }

  function attachLabel(world, body, label) {
    label.addEventListener('click', event => {
      event.stopPropagation();
      selectBody(body.key);
    });
    label.addEventListener('dblclick', event => {
      event.stopPropagation();
      focusBody(body.key, false);
    });
    world.labelLayer.appendChild(label);
    world.labels.set(body.key, label);
  }

  function bodyDisplayRadius(body, world) {
    if (world.isOverview) {
      if (body.key === 'sun') return 38;
      const baseRadius = body.a < ASTEROID_BELT.minAxis ? 13.6 : 16;
      return baseRadius * Math.pow(body.R / PLANET_BY_KEY.earth.R, 0.31);
    }
    return body.R / AU_KM * ORBIT_UNITS_PER_AU * (state.mode === 'classroom' ? state.radiusMultiplier : 1);
  }

  const planetSphereGeometries = [
    new THREE.SphereGeometry(1, 24, 16),
    new THREE.SphereGeometry(1, 40, 26),
    new THREE.SphereGeometry(1, 64, 40)
  ];

  function addBody(world, body) {
    const root = new THREE.Group();
    const orientation = new THREE.Group();
    const radius = bodyDisplayRadius(body, world);
    const sphere = new THREE.Mesh(
      planetSphereGeometries[0],
      body.key === 'sun'
        ? new THREE.MeshBasicMaterial({ map: textureFor('sun'), color: 0xfff2cf })
        : new THREE.MeshPhongMaterial({ map: textureFor(body.texture), shininess: 5, specular: new THREE.Color(0x101418) })
    );
    sphere.userData.key = body.key;
    orientation.add(sphere);

    if (body.key === 'earth') {
      const clouds = new THREE.Mesh(
        new THREE.SphereGeometry(1.018, 36, 24),
        new THREE.MeshPhongMaterial({ color: 0xeaf2f8, alphaMap: textureFor('clouds'), transparent: true, opacity: 0.6, depthWrite: false, shininess: 2, specular: new THREE.Color(0x101418) })
      );
      orientation.add(clouds);
      world.cloudMeshes.set(body.key, clouds);
    }
    let ring = null;
    if (body.key === 'saturn') {
      ring = new THREE.Mesh(
        new THREE.RingGeometry(SATURN_RING.inner / body.R, SATURN_RING.outer / body.R, 168),
        new THREE.MeshBasicMaterial({ map: textureFor('saturn_ring_disc'), side: THREE.DoubleSide, transparent: true, opacity: 0.93, depthWrite: false })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.renderOrder = 2;
      orientation.add(ring);
    }
    if (body.key === 'sun') {
      const glows = world.sunGlows || (world.sunGlows = []);
      [[0xffc361, world.isOverview ? 4 : 5, world.isOverview ? 0.32 : 0.3], [0xff8a2e, world.isOverview ? 9 : 11, 0.12]].forEach(([color, size, opacity], layer) => {
        const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true }));
        glow.scale.set(radius * size, radius * size, 1);
        glow.renderOrder = 3;
        root.add(glow);
        glows.push({ glow, size, opacity, phase: layer * 1.7 });
      });
    }
    orientation.scale.setScalar(radius);
    // 太阳没有 JPL 行星要素 Omega / I，rad(undefined) 曾产生 NaN，
    // 令自转轴四元数失效，太阳球体在概览与真实轨道两栏都完全不被渲染。
    const omega = Number.isFinite(body.Omega) ? body.Omega : 0;
    const inclination = Number.isFinite(body.I) ? body.I : 0;
    const normal = body.key === 'sun'
      ? new THREE.Vector3(0, 1, 0)
      : new THREE.Vector3(Math.sin(rad(omega)) * Math.sin(rad(inclination)), Math.cos(rad(inclination)), Math.cos(rad(omega)) * Math.sin(rad(inclination)));
    const tiltAxis = new THREE.Vector3(1, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), rad(omega));
    const tilt = new THREE.Quaternion().setFromAxisAngle(tiltAxis, rad(body.tilt));
    orientation.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal).multiply(tilt);
    if (!orientation.quaternion.toArray().every(Number.isFinite)) orientation.quaternion.identity();
    root.add(orientation);
    world.scene.add(root);
    world.bodies.set(body.key, { root, orientation, sphere, ring, radius, body, spinAxis: new THREE.Vector3(0, 1, 0).applyQuaternion(orientation.quaternion) });
    if (world.isOverview) {
      const axis = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -1.5, 0), new THREE.Vector3(0, 1.5, 0)]), new THREE.LineBasicMaterial({color: 0xadc8dc, transparent: true, opacity: .55, depthWrite: false}));
      orientation.add(axis);
      axis.visible = false;
      world.bodies.get(body.key).axis = axis;
    }

    makeLabel(world, body);
  }

  function makeOrbitLine(world, body) {
    const points = [];
    const segments = 720;
    for (let i = 0; i <= segments; i += 1) {
      points.push(visualPosition(orbitPositionAtE(body, Math.PI * 2 * i / segments), world, body));
    }
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
      color: world.isOverview ? 0x7799b9 : body.color,
      transparent: true,
      opacity: world.isOverview ? 0.36 : 0.4,
      depthWrite: false
    });
    const line = new THREE.Line(geometry, material);
    line.userData.key = body.key;
    line.renderOrder = 1;
    world.scene.add(line);
    world.orbits.set(body.key, line);
  }

  function makeEcliptic(world) {
    const radius = world.isOverview ? OVERVIEW_A.neptune * 1.06 : 31500;
    const group = new THREE.Group();
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(radius, 128),
      new THREE.MeshBasicMaterial({ color: 0x6fc5d1, transparent: true, opacity: 0.045, side: THREE.DoubleSide, depthWrite: false })
    );
    disc.rotation.x = -Math.PI / 2;
    group.add(disc);
    const rings = world.isOverview ? [OVERVIEW_A.earth, OVERVIEW_A.saturn, OVERVIEW_A.neptune] : [5000, 10000, 15000, 20000, 25000, 30000];
    for (const ringRadius of rings) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(ringRadius - (world.isOverview ? 0.13 : 18), ringRadius, 160),
        new THREE.MeshBasicMaterial({ color: 0x78ced9, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false })
      );
      ring.rotation.x = -Math.PI / 2;
      group.add(ring);
    }
    const arrowLength = world.isOverview ? OVERVIEW_A.earth * .48 : 2400;
    const arrow = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0.04, 0), arrowLength, 0xf1cc78, arrowLength * 0.12, arrowLength * 0.06);
    group.add(arrow);
    world.scene.add(group);
    group.visible = false;
    world.ecliptic = group;
    const label = document.createElement('div');
    label.className = 'planet-label';
    label.textContent = '春分点方向 ♈';
    label.style.color = '#f1d48e';
    world.labelLayer.appendChild(label);
    world.eclipticLabel = label;
  }

  function makeTaskGroup(world) {
    const group = new THREE.Group();
    group.visible = false;
    world.scene.add(group);
    world.taskGroup = group;
  }

  function seededRandom(seed) {
    return () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  function makeAsteroidPopulation() {
    const random = seededRandom(739391);
    const { minAxis, maxAxis, count, shapeCount } = ASTEROID_BELT;
    const groups = Array.from({ length: shapeCount }, () => []);
    const tones = [0xaaa092, 0x8a817a, 0x74777d, 0xbbab94, 0x8d8587, 0x6e625a];
    const earth = PLANET_BY_KEY.earth;
    for (let index = 0; index < count; index += 1) {
      const a = THREE.MathUtils.lerp(minAxis, maxAxis, .68 * random() + .32 * random());
      const e = 0.012 + 0.063 * random() * random();
      const orbit = { a, e, I: 0.4 + 7.6 * random() * random(), Omega: random() * 360, varpi: random() * 360 };
      const majorAxis = orbitPositionAtE(orbit, 0).multiplyScalar(1 / (1 - e));
      const minorAxis = orbitPositionAtE(orbit, Math.PI / 2).addScaledVector(majorAxis, e);
      const period = earth.P * Math.pow(a / earth.a, 1.5);
      const longitude = random() * Math.PI * 2;
      const north = 2 * random() - 1;
      const equator = Math.sqrt(1 - north * north);
      const spinAxis = new THREE.Vector3(equator * Math.cos(longitude), north, equator * Math.sin(longitude));
      const largerRock = random() < .065;
      const radius = largerRock ? .77 + .54 * random() : .14 + .6 * Math.pow(random(), 1.8);
      const shape = largerRock ? 4 + Math.floor(random() * 2) : Math.floor(random() * 4);
      const size = new THREE.Vector3(1.14 + .4 * random(), .58 + .4 * random(), .74 + .42 * random()).multiplyScalar(radius);
      const color = new THREE.Color(tones[Math.floor(random() * tones.length)]).multiplyScalar(.78 + .3 * random());
      groups[shape].push({
        a, e, majorAxis, minorAxis, period, size, color, spinAxis,
        meanMotion: 2 * Math.PI / period,
        orbitPhase: random() * Math.PI * 2,
        spinPhase: random() * Math.PI * 2,
        spinRate: (random() < .5 ? -1 : 1) * Math.PI * 2 / (3.5 + 13 * random())
      });
    }
    return groups;
  }

  function asteroidRockGeometry(index, detail = 0) {
    const geometry = new THREE.IcosahedronGeometry(1, detail);
    const positions = geometry.attributes.position;
    const colors = new Float32Array(positions.count * 3);
    const phase = index * 2.713;
    for (let vertex = 0; vertex < positions.count; vertex += 1) {
      const x = positions.getX(vertex), y = positions.getY(vertex), z = positions.getZ(vertex);
      // Equal input vertices receive equal offsets, including vertices shared by different faces.
      const relief = 1 + .19 * Math.sin(5.3 * x + 7.4 * y - 5.1 * z + phase)
        + .11 * Math.sin(12 * x - 9.2 * y + 8.1 * z - phase);
      positions.setXYZ(vertex, x * relief, y * relief, z * relief);
      const shade = .78 + .13 * Math.sin(24 * x + 13 * y - 15 * z + phase)
        + .08 * Math.sin(32 * x - 27 * y + 11 * z);
      colors.fill(shade, vertex * 3, vertex * 3 + 3);
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.computeVertexNormals();
    return geometry;
  }

  const asteroidPopulation = makeAsteroidPopulation();
  const asteroidGeometries = asteroidPopulation.map((_, index) => {
    const far = asteroidRockGeometry(index);
    const near = index >= 4 ? asteroidRockGeometry(index, 2) : far;
    near.computeBoundingSphere();
    const { center, radius } = near.boundingSphere;
    return { far, near, radius: radius + center.length() };
  });
  const asteroidMaterial = new THREE.MeshPhongMaterial({
    color: 0x6e7279, emissive: 0x1a1b1e, emissiveIntensity: .16,
    flatShading: true, vertexColors: true, specular: 0x090a0c, shininess: 3
  });

  function makeAsteroidBelt(world) {
    const group = new THREE.Group();
    group.name = 'Main asteroid belt';
    const { minAxis, maxAxis } = ASTEROID_BELT;
    const rockScale = world.isOverview ? 1.35 : 12;
    let outerRadius = 0;
    let maxRockRadius = 0;
    const batches = asteroidPopulation.map((rocks, shape) => {
      const { far, near, radius } = asteroidGeometries[shape];
      const instances = rocks.map(rock => {
        const fraction = (rock.a - minAxis) / (maxAxis - minAxis);
        const orbitScale = world.isOverview
          ? THREE.MathUtils.lerp(OVERVIEW_BELT_AXES.min, OVERVIEW_BELT_AXES.max, fraction) / rock.a
          : ORBIT_UNITS_PER_AU;
        const size = rock.size.clone().multiplyScalar(rockScale);
        outerRadius = Math.max(outerRadius, rock.a * orbitScale * (1 + rock.e));
        maxRockRadius = Math.max(maxRockRadius, radius * Math.max(size.x, size.y, size.z));
        return { rock, orbitScale, size };
      });
      const mesh = new THREE.InstancedMesh(far, asteroidMaterial, instances.length);
      mesh.frustumCulled = false;
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      instances.forEach(({ rock }, index) => mesh.setColorAt(index, rock.color));
      group.add(mesh);
      return { mesh, instances, far, near };
    });
    world.scene.add(group);
    return {
      group, batches, outerRadius, maxRockRadius, detailed: false, lastDay: null, lastSpinHour: null,
      position: new THREE.Vector3(), rotation: new THREE.Quaternion(), matrix: new THREE.Matrix4()
    };
  }

  function updateAsteroidBelt(world) {
    const belt = world.asteroidBelt;
    if (!belt) return;
    belt.group.visible = state.showAsteroidBelt;
    if (!belt.group.visible) return;

    // Bound the largest projected rock using the nearest possible point in the belt.
    const { camera } = world;
    const focalLength = renderer.domElement.height * camera.projectionMatrix.elements[5] / 2;
    const clearance = camera.position.length() - belt.outerRadius;
    const detailed = belt.maxRockRadius * focalLength > 4 * clearance;
    if (detailed !== belt.detailed) {
      belt.detailed = detailed;
      for (const batch of belt.batches) batch.mesh.geometry = detailed ? batch.near : batch.far;
    }
    if (belt.lastDay === state.simDays && belt.lastSpinHour === state.asteroidSpinHours) return;

    const { position, rotation, matrix } = belt;
    const { simDays, asteroidSpinHours } = state;
    for (const { mesh, instances } of belt.batches) {
      for (let index = 0; index < instances.length; index += 1) {
        const { rock, orbitScale, size } = instances[index];
        const mean = rock.orbitPhase + simDays * rock.meanMotion;
        let eccentric = mean + rock.e * Math.sin(mean);
        for (let k = 0; k < 3; k += 1) eccentric -= (eccentric - rock.e * Math.sin(eccentric) - mean) / (1 - rock.e * Math.cos(eccentric));
        position.copy(rock.majorAxis).multiplyScalar((Math.cos(eccentric) - rock.e) * orbitScale)
          .addScaledVector(rock.minorAxis, Math.sin(eccentric) * orbitScale);
        const spinAngle = (rock.spinPhase + asteroidSpinHours * rock.spinRate) % (Math.PI * 2);
        rotation.setFromAxisAngle(rock.spinAxis, spinAngle);
        mesh.setMatrixAt(index, matrix.compose(position, rotation, size));
      }
      mesh.instanceMatrix.needsUpdate = true;
    }
    belt.lastDay = simDays;
    belt.lastSpinHour = asteroidSpinHours;
  }

  function createWorld(name, isOverview) {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x030508);
    const starField = makeStarField(scene, isOverview ? 45000 : 200000);
    scene.add(new THREE.AmbientLight(0x97a8ba, isOverview ? 0.3 : 0.36));
    // 点光源位于太阳中心：行星朝向太阳的一面被照亮，且不会因过曝丢失贴图色彩
    const keyLight = new THREE.PointLight(0xffedcf, 0.88, 0, 2);
    keyLight.position.set(0, 0, 0);
    scene.add(keyLight);
    const fill = new THREE.DirectionalLight(0x9fc7df, 0.16);
    fill.position.set(-1, 2, 2);
    scene.add(fill);

    const camera = new THREE.PerspectiveCamera(42, 1, 0.01, 2000000);
    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.055;
    controls.rotateSpeed = 0.58;
    controls.zoomSpeed = isOverview ? 1.85 : 0.8;
    controls.panSpeed = 0.68;
    controls.minDistance = 0.04;
    controls.maxDistance = isOverview ? 32000 : 180000;
    controls.target.set(0, 0, 0);

    const labelLayer = document.createElement('div');
    labelLayer.className = 'label-layer';
    viewport.appendChild(labelLayer);
    const world = {
      name, isOverview, scene, camera, controls, labelLayer,
      starField,
      bodies: new Map(), orbits: new Map(), labels: new Map(), cloudMeshes: new Map(),
      ecliptic: null, eclipticLabel: null, taskGroup: null, sizeBodies: null, fitState: null
    };
    for (const body of BODY_LIST) addBody(world, body);
    for (const body of PLANETS) makeOrbitLine(world, body);
    world.asteroidBelt = makeAsteroidBelt(world);
    makeEcliptic(world);
    makeTaskGroup(world);
    if (isOverview) {
      camera.position.set(0, 110, 240);
      controls.target.set(0, 0, 0);
    } else {
      camera.position.set(11000, 58000, 65000);
      controls.target.set(0, 0, 0);
    }
    controls.update();
    return world;
  }

  const worlds = {
    overview: createWorld('overview', true),
    orbits: createWorld('orbits', false),
    sizes: null
  };

  function createSizeWorld() {
    const labelLeads = { mercury: 8, venus: 62, earth: 116, mars: 8 };
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x030508);
    const starField = makeStarField(scene, 400);
    scene.add(new THREE.AmbientLight(0xffffff, 0.34));
    // 正面主光 + 弱环境光：保留贴图本色，避免木星条纹、金星与土星被冲成白色
    const light = new THREE.DirectionalLight(0xfff4e2, 0.86);
    light.position.set(-4, 5, 20);
    scene.add(light);
    const fill = new THREE.DirectionalLight(0x89a6c4, 0.12);
    fill.position.set(10, 3, -4);
    scene.add(fill);
    const camera = new THREE.PerspectiveCamera(39, 1, 0.01, 5000);
    camera.position.set(0, 15, 51);
    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 4;
    controls.maxDistance = 180;
    controls.target.set(0, 0, 0);
    const world = { name: 'sizes', isOverview: false, scene, camera, controls, starField, labelLayer: $('#sizeLabels'), bodies: new Map(), orbits: new Map(), labels: new Map(), cloudMeshes: new Map(), sizeBodies: new Map(), fitState: null };
    // 统一比例尺放大展示：天体之间仍是同一线性比例，整体居中排版
    const scale = 1 / 60000;
    const gapFor = body => body.key === 'sun' ? 0.57 : 0.56;
    const layoutRadiusFor = body => (body.key === 'saturn' ? SATURN_RING.outer : body.R) * scale;
    const totalWidth = BODY_LIST.reduce((sum, body) => sum + 2 * layoutRadiusFor(body) + gapFor(body), 0);
    let cursor = -totalWidth / 2;
    for (const body of BODY_LIST) {
      const radius = body.R * scale;
      const layoutRadius = layoutRadiusFor(body);
      const group = new THREE.Group();
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(radius, 40, 28),
        body.key === 'sun'
          ? new THREE.MeshBasicMaterial({ map: textureFor('sun'), color: 0xfff4d9 })
          : new THREE.MeshPhongMaterial({ map: textureFor(body.texture), shininess: 5, specular: new THREE.Color(0x121820) })
      );
      group.add(mesh);
      if (body.key === 'earth') {
        const clouds = new THREE.Mesh(
          new THREE.SphereGeometry(radius * 1.015, 36, 24),
          new THREE.MeshPhongMaterial({ color: 0xeaf2f8, alphaMap: textureFor('clouds'), transparent: true, opacity: 0.55, depthWrite: false, shininess: 2, specular: new THREE.Color(0x101418) })
        );
        group.add(clouds);
      }
      let ring = null;
      if (body.key === 'saturn') {
        ring = new THREE.Mesh(
          new THREE.RingGeometry(SATURN_RING.inner * scale, SATURN_RING.outer * scale, 168),
          new THREE.MeshBasicMaterial({ map: textureFor('saturn_ring_disc'), side: THREE.DoubleSide, transparent: true, opacity: 0.94, depthWrite: false })
        );
        ring.rotation.x = -Math.PI / 2;
        group.add(ring);
      }
      group.position.x = cursor + layoutRadius;
      mesh.userData.key = body.key;
      scene.add(group);
      world.sizeBodies.set(body.key, { group, mesh, body, radius, layoutRadius });
      const labelLead = labelLeads[body.key] || 0;
      world.bodies.set(body.key, { root: group, orientation: group, sphere: mesh, ring, radius, body, labelLead });
      cursor += 2 * layoutRadius + gapFor(body);

      const label = document.createElement('div');
      label.className = 'size-label label-hidden';
      label.style.setProperty('--lead', `${labelLead}px`);
      const diameter = body.R * 2;
      const relative = body.R / 6371;
      const ringLabel = body.key === 'saturn' ? `<small>含环 ${number(SATURN_RING.outer * 2, 0)} km</small>` : '';
      label.innerHTML = `<strong>${body.name}<em>${body.key === 'earth' ? '1×' : `${formatSignificant(relative, 3)}×`}</em></strong><small>直径 ${number(diameter, 0)} km</small>${ringLabel}`;
      attachLabel(world, body, label);
    }
    world.sizeLayout = { minX: -totalWidth / 2, maxX: totalWidth / 2 };
    controls.update();
    return world;
  }
  worlds.sizes = createSizeWorld();
  for (const world of Object.values(worlds)) {
    world.pickBodies = Array.from(world.bodies.values(), entry => entry.sphere);
    world.pickOrbits = [...world.orbits.values()];
  }

  function number(value, digits = 2) {
    if (!numberFormatters.has(digits)) {
      numberFormatters.set(digits, new Intl.NumberFormat('zh-CN', { maximumFractionDigits: digits, minimumFractionDigits: digits }));
    }
    return numberFormatters.get(digits).format(value);
  }
  function formatSignificant(value, digits = 3) {
    return new Intl.NumberFormat('zh-CN', { maximumSignificantDigits: digits }).format(value);
  }
  function scientific(value, digits = 4) {
    const [mantissa, exponent] = value.toExponential(digits - 1).split('e');
    const superscript = exponent.split('').map(character => ({
      '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
      '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹'
    })[character]).join('');
    return `${Number(mantissa)}×10${superscript}`;
  }
  function distanceAU(body, days) {
    const mean = rad(body.L - body.varpi) + 2 * Math.PI * days / body.P;
    const eccentric = solveKepler(mean, body.e);
    return body.a * (1 - body.e * Math.cos(eccentric));
  }

  const BODY_TYPES = {
    sun: '黄矮星',
    mercury: '类地行星',
    venus: '类地行星',
    earth: '类地行星',
    mars: '类地行星',
    jupiter: '气态巨行星',
    saturn: '气态巨行星',
    uranus: '冰巨星',
    neptune: '冰巨星'
  };

  function setSelectedDetails(body) {
    $('#selectedName').textContent = body.name;
    $('#planetTypeBadge').textContent = BODY_TYPES[body.key] || '天体';
    $('#overviewFact').textContent = OVERVIEW_FACTS[body.key];
    $('#profileImage').style.backgroundImage = `url("${ASSETS[body.texture || body.key]}")`;
    $('#selectedEn').textContent = body.en;
    const orbitDetails = $('#orbitDetails');
    if (orbitDetails) orbitDetails.open = false;

    const focusBtn = $('#profileFocusBtn');
    if (focusBtn) {
      focusBtn.innerHTML = body.key === 'sun' ? '聚焦观察太阳 <span>↗</span>' : `飞近观察${body.name} <span>↗</span>`;
      focusBtn.onclick = () => focusBodyFromControls(body.key);
    }

    if (body.key === 'sun') {
      $('#detailContent').innerHTML = `
        <div class="detail-item"><small>平均半径</small><b>695,700 km</b><span>109.2 × ⊕ (地球)</span></div>
        <div class="detail-item"><small>表面温度</small><b>5,778 K</b><span>约 5,500 °C</span></div>
        <div class="detail-item"><small>恒星自转</small><b>25.38 天</b><span>较差自转 · 纬度 16°</span></div>
        <div class="detail-item"><small>系统质量</small><b>99.86%</b><span>主导全系引力</span></div>`;
      $('#orbitDetailsLabel').textContent = '更多恒星物理要素';
      $('#orbitDetailsGrid').innerHTML = `
        <div class="orbit-subitem"><small>天体直径</small><b>1,391,400 km</b></div>
        <div class="orbit-subitem"><small>表面重力</small><b>274 m/s² (28g)</b></div>
        <div class="orbit-subitem"><small>核心温度</small><b>~ 1,500 万 °C</b></div>
        <div class="orbit-subitem"><small>光行至地球</small><b>约 8 分 20 秒</b></div>`;
      $('#detailNote').textContent = 'JPL J2000 近似轨道 · 极轴与自转用于视觉演示';
      return;
    }

    const perihelion = body.a * (1 - body.e);
    const aphelion = body.a * (1 + body.e);
    const distance = distanceAU(body, state.simDays);
    const rotHours = ROTATION_HOURS[body.key];
    const isRetrograde = rotHours < 0;
    const absHours = Math.abs(rotHours);
    const rotText = absHours >= 48 ? `${number(absHours / 24, 1)} 天` : `${number(absHours, 1)} 小时`;
    const rotSub = isRetrograde ? '逆行自转 ↺' : '顺行自转';
    const earthRadiusRatio = (body.R / 6371.0).toFixed(2);
    const orbitYearText = body.P < 365.25 ? `${number(body.P, 1)} 天` : `${number(body.P / 365.256, 2)} 年`;
    const orbitYearSub = body.P < 365.25 ? `约 ${number(body.P / 365.256, 2)} 地球年` : `约 ${number(body.P, 0)} 地球日`;
    const orbitalSpeed = (2 * Math.PI * body.a * AU_KM / (body.P * 86400)).toFixed(1);

    $('#detailContent').innerHTML = `
      <div class="detail-item"><small>天体大小</small><b>${number(body.R, 0)} km</b><span>${earthRadiusRatio} × ⊕ (地球)</span></div>
      <div class="detail-item"><small>实时日心距</small><b id="currentDistanceAU">${number(distance, 3)} AU</b><span id="currentDistanceKM">${number(distance * AU_KM, 0)} km</span></div>
      <div class="detail-item"><small>公转周期 (年)</small><b>${orbitYearText}</b><span>${orbitYearSub}</span></div>
      <div class="detail-item"><small>自转周期 (日)</small><b>${rotText}</b><span>${rotSub}</span></div>`;

    $('#orbitDetailsLabel').textContent = '更多轨道力学要素';
    $('#orbitDetailsGrid').innerHTML = `
      <div class="orbit-subitem"><small>轨道半长轴</small><b>${number(body.a, 3)} AU</b></div>
      <div class="orbit-subitem"><small>轨道偏心率</small><b>${number(body.e, 4)}</b></div>
      <div class="orbit-subitem"><small>黄道倾角</small><b>${number(Math.abs(body.I), 2)}°</b></div>
      <div class="orbit-subitem"><small>自转轴倾角</small><b>${number(body.tilt, 2)}°</b></div>
      <div class="orbit-subitem"><small>近日 / 远日点</small><b>${number(perihelion, 3)} / ${number(aphelion, 3)} AU</b></div>
      <div class="orbit-subitem"><small>公转平均速率</small><b>约 ${orbitalSpeed} km/s</b></div>`;

    $('#detailNote').textContent = 'JPL J2000 近似轨道 · 极轴与自转用于视觉演示';
  }

  function createLegend() {
    const dockList = $('#planetLegend');
    dockList.innerHTML = BODY_LIST.map(body => `
      <button class="legend-item" data-key="${body.key}" aria-label="查看${body.name}" aria-pressed="false" aria-keyshortcuts="Shift+Enter"><span class="planet-thumb ${body.key === 'saturn' ? 'saturn-thumb' : ''}" style="background-image:url('${ASSETS[body.texture || body.key]}')"></span><span class="legend-name">${body.name}<small>${body.en}</small></span></button>
    `).join('');
    $$('.legend-item').forEach(item => {
      item.addEventListener('click', () => {
        selectBody(item.dataset.key);
        if (compactSidebar.matches) setSidebarSection(null);
      });
      item.addEventListener('dblclick', () => focusBodyFromControls(item.dataset.key));
      item.addEventListener('keydown', event => {
        if (event.key !== 'Enter' || !event.shiftKey || event.repeat) return;
        event.preventDefault();
        focusBodyFromControls(item.dataset.key);
      });
    });
    $('#taskPlanet').innerHTML = PLANETS.map(body => `<option value="${body.key}">${body.name}</option>`).join('');
    $('#sizeFocusDock').innerHTML = `
      <button data-size-overall>整体视图</button>
      ${BODY_LIST.map(body => `
      <button data-size-focus="${body.key}">放大观察 ${body.name}</button>
      `).join('')}
    `;
    $('[data-size-overall]').addEventListener('click', () => {
      if (compactSidebar.matches) setSidebarSection(null, true);
      setSizesOverallView();
    });
    $$('[data-size-focus]').forEach(button => button.addEventListener('click', () => focusBodyFromControls(button.dataset.sizeFocus)));
  }
  createLegend();

  function syncTextToolsInset() {
    if (sidebarSection !== 'text' || !portraitOverview.matches) return;
    const bottom = sidebarPanel.parentElement.offsetTop + sidebarPanel.offsetTop + sidebarPanel.offsetHeight;
    appShell.style.setProperty('--text-tools-bottom', (bottom + 10) + 'px');
  }

  function setSidebarSection(section, moveFocus = false) {
    if (sidebarSection === section) return;
    const previous = sidebarButtons.find(button => button.dataset.sidebar === sidebarSection);
    const selected = sidebarButtons.find(button => button.dataset.sidebar === section);
    sidebarSection = selected ? section : null;
    appShell.dataset.openPane = sidebarSection || '';
    for (const button of sidebarButtons) button.setAttribute('aria-expanded', String(button === selected));
    for (const pane of sidebarPanes) pane.classList.toggle('hidden', pane.dataset.sidebarPane !== sidebarSection);
    sidebarPanel.classList.toggle('hidden', !selected);
    syncTextToolsInset();
    markLayoutDirty();
    if (selected) {
      const title = $('#sidebarTitle');
      title.textContent = selected.dataset.title;
      $('#sidebarContent').scrollTop = 0;
      if (moveFocus) title.focus({ preventScroll: true });
    } else if (moveFocus) {
      previous?.focus({ preventScroll: true });
    }
  }

  function focusBodyFromControls(key) {
    if (compactSidebar.matches) setSidebarSection(null, true);
    focusBody(key, false);
  }

  function setTaskOpen(open) {
    $('#taskPanel').classList.toggle('open', open);
    $('#taskToggle').setAttribute('aria-expanded', String(open));
    $('#taskToggle b').textContent = open ? '−' : '＋';
    requestRender();
  }

  function selectBody(key) {
    const body = BODY_BY_KEY[key];
    if (key === state.selected || (key !== null && !body)) return;

    const profile = $('#objectProfile');
    if (body) setSelectedDetails(body);
    else if (profile.contains(document.activeElement)) {
      $('#planetLegend .legend-item[aria-pressed="true"]')?.focus({ preventScroll: true });
    }
    profile.inert = !body;
    profile.classList.toggle('profile-hidden', !body);
    profileMotionUntil = performance.now() + 300;
    requestRender();

    state.selected = key;
    state.focused = null;
    state.focusMotion = null;
    for (const world of Object.values(worlds)) {
      for (const [bodyKey, label] of world.labels) label.classList.toggle('selected', bodyKey === key);
    }
    for (const item of $$('.legend-item')) {
      const selected = item.dataset.key === key;
      item.classList.toggle('selected', selected);
      item.setAttribute('aria-pressed', String(selected));
    }
  }

  function activeWorld() {
    return worlds[state.activeTab];
  }

  function setMode(mode) {
    state.mode = mode;
    $('#modeClassroom').classList.toggle('active', mode === 'classroom');
    $('#modeTrue').classList.toggle('active', mode === 'true');
    $('#radiusMultiplier').disabled = mode !== 'classroom';
    syncBanner();
    const world = worlds.orbits;
    for (const entry of world.bodies.values()) {
      entry.radius = bodyDisplayRadius(entry.body, world);
      entry.orientation.scale.setScalar(entry.radius);
    }
    requestRender();
  }

  function syncBanner() {
    const overview = state.activeTab === 'overview';
    const orbits = state.activeTab === 'orbits';
    const size = state.activeTab === 'sizes';
    sceneShell.classList.toggle('size-mode', size);
    $('#sizeCaption').classList.toggle('hidden', !size);
    $('#sizeLabels').classList.toggle('hidden', !size);
    $('#sizeFocusDock').classList.toggle('hidden', !size);
    $('#modeBanner').classList.toggle('hidden', !orbits);
    if (!orbits) setTaskOpen(false);
    $('#orbitDisplayOptions').classList.toggle('hidden', size);
    $('#classroomTools').classList.toggle('hidden', !orbits);
    $('#overviewTools').classList.toggle('hidden', !overview);
    if (overview) {
      const spinNote = state.overviewSpinMode === 'gentle' ? '行星自转：独立时钟 0.75 小时／秒' : '行星自转与公转共用模拟时钟';
      $('#distanceLegend').textContent = `轨道间距已压缩，保留远近顺序。行星已放大，大小供示意比较。 ${spinNote}`;
    } else if (orbits) {
      $('#modeBanner').textContent = state.mode === 'classroom'
        ? `课堂演示模式：太阳和行星半径 ×${state.radiusMultiplier}，轨道距离为真实比例`
        : '统一比例：太阳和行星半径与轨道距离共用同一线性比例尺';
      $('#distanceLegend').textContent = `1 AU = 1,000 场景单位 · 半径倍率 ×${state.mode === 'classroom' ? state.radiusMultiplier : 1}`;
    } else {
      $('#distanceLegend').textContent = '统一大小比例尺 · 直径为真实值';
    }
  }

  function setSizesDefaultView(smooth = false) {
    const world = worlds.sizes;
    // 参考图 2 的构图：太阳只露出右侧一段弧面，八大行星完整地横向排开（海王星不被裁切）
    const sun = world.sizeBodies.get('sun');
    const neptune = world.sizeBodies.get('neptune');
    const jupiter = world.sizeBodies.get('jupiter');
    const leftX = sun.group.position.x + sun.radius * 0.8;
    const rightX = neptune.group.position.x + neptune.radius + 0.2;
    const halfHeight = jupiter.radius * 1.15;
    const points = [
      new THREE.Vector3(leftX, halfHeight, 0), new THREE.Vector3(leftX, -halfHeight, 0),
      new THREE.Vector3(rightX, halfHeight, 0), new THREE.Vector3(rightX, -halfHeight, 0)
    ];
    world.camera.up.set(0, 1, 0);
    const fit = fitPointsToSafeArea(world, points, new THREE.Vector3(0, 0.2, 0.98), {
      apply: !smooth, padding: 0.01, reserveProfile: false
    });
    world.fitState.sizeView = 'default';
    world.fitState.focusKey = null;
    finishOpeningView(world, fit, smooth);
  }

  function setSizesOverallView() {
    const world = worlds.sizes;
    const sunRadius = world.sizeBodies.get('sun').radius;
    const { minX, maxX } = world.sizeLayout;
    const points = [
      new THREE.Vector3(minX, sunRadius, 0), new THREE.Vector3(minX, -sunRadius, 0), new THREE.Vector3(minX + sunRadius, 0, sunRadius),
      new THREE.Vector3(maxX, sunRadius, 0), new THREE.Vector3(maxX, -sunRadius, 0)
    ];
    world.camera.up.set(0, 1, 0);
    fitPointsToSafeArea(world, points, new THREE.Vector3(0, 0.28, 0.96), { padding: 0.03 });
    world.fitState.sizeView = 'overall';
    world.fitState.focusKey = null;
    state.focused = null;
    state.focusMotion = null;
    requestRender();
  }

  function setActiveTab(tab) {
    if (!worlds[tab]) return;
    state.activeTab = tab;
    appShell.dataset.view = tab;
    syncTextToolsInset();
    state.focused = null;
    state.focusMotion = null;
    for (const button of viewTabButtons) {
      const active = button.dataset.tab === tab;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    }
    for (const [key, world] of Object.entries(worlds)) {
      world.labelLayer.classList.toggle('hidden', key !== tab || !state.showLabels);
      world.controls.enabled = key === tab;
    }
    syncBanner();
    if (tab === 'sizes') setSizesDefaultView();
    else resetOrbitalView();
  }

  function safeArea(reserveProfile, railAboveScene) {
    const viewportRect = viewport.getBoundingClientRect();
    const rail = $('#sidebarRail').getBoundingClientRect();
    const topbar = $('.topbar').getBoundingClientRect();
    const left = railAboveScene ? 12 : Math.max(12, rail.right - viewportRect.left + 12);
    const top = Math.max(12, (railAboveScene ? rail.bottom : topbar.bottom) - viewportRect.top + 12);
    let right = viewportRect.width - Math.max(14, viewportRect.width * 0.027);
    const profile = $('#objectProfile');
    if (reserveProfile && state.selected !== null && viewportRect.width > 760) {
      const profileLeft = profile.getBoundingClientRect().left - viewportRect.left - 16;
      if (profileLeft - left > viewportRect.width * .46) right = Math.min(right, profileLeft);
    }
    const bottomRect = $('#planetDock').getBoundingClientRect();
    const bottom = bottomRect.height ? bottomRect.top - viewportRect.top - 12 : viewportRect.height - 12;
    return { left, top, right, bottom, viewportRect };
  }

  // 取景用采样点：轨道线顶点 + 天体球面（土星含光环外径）+ 可选太阳球面
  function orbitSamplePoints(world, keys, includeSun = true, days = null) {
    const points = [];
    const pushSphere = (center, radius) => {
      for (const [dx, dy, dz] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) {
        points.push(new THREE.Vector3(center.x + dx * radius, center.y + dy * radius, center.z + dz * radius));
      }
    };
    if (includeSun) pushSphere(new THREE.Vector3(), world.bodies.get('sun').radius);
    for (const key of keys) {
      const line = world.orbits.get(key);
      if (line) {
        const attribute = line.geometry.attributes.position;
        for (let i = 0; i < attribute.count; i += 12) points.push(new THREE.Vector3().fromBufferAttribute(attribute, i));
      }
      const entry = world.bodies.get(key);
      if (entry) {
        const center = days === null ? entry.root.position : visualPosition(positionAtDays(entry.body, days), world, entry.body);
        const radius = entry.radius * (key === 'saturn' ? SATURN_RING.outer / entry.body.R : 1);
        pushSphere(center, radius);
      }
    }
    return points;
  }

  // 按真实投影迭代取景：让给定点集的屏幕包围盒恰好撑满浮层以外的安全区域。
  // 比包围球估算更紧凑（包围球对倾斜视角下的扁椭圆轨道过于保守）。
  function fitPointsToSafeArea(world, points, direction, options = {}) {
    const { apply = true, padding = 0.03, reserveProfile = true, centerOnOrigin = false } = options;
    const railAboveScene = world.isOverview && portraitOverview.matches;
    const { left, top, right, bottom, viewportRect } = safeArea(reserveProfile, railAboveScene);
    const width = Math.max(1, viewportRect.width);
    const height = Math.max(1, viewportRect.height);
    const camera = world.camera;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const padX = (right - left) * padding;
    const padY = (bottom - top) * padding;
    const safeLeft = left + padX;
    const safeRight = right - padX;
    const safeTop = top + padY;
    const safeBottom = bottom - padY;
    const safeWidth = Math.max(1, safeRight - safeLeft);
    const safeHeight = Math.max(1, safeBottom - safeTop);
    const safeCenterX = (safeLeft + safeRight) / 2;
    const safeCenterY = (safeTop + safeBottom) / 2;
    const viewDirection = direction.clone().normalize();
    const sphere = new THREE.Box3().setFromPoints(points).getBoundingSphere(new THREE.Sphere());
    const halfFovTangent = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const shouldCenter = centerOnOrigin || (world.name !== 'sizes' && !options.allowOffset);
    const target = shouldCenter ? new THREE.Vector3(0, 0, 0) : sphere.center.clone();
    let distance = Math.max(sphere.radius, 1e-6) * height / (halfFovTangent * Math.min(safeHeight, safeWidth)) * 1.2;
    const savedPosition = camera.position.clone();
    const savedQuaternion = camera.quaternion.clone();
    const projected = new THREE.Vector3();
    const rightVector = new THREE.Vector3();
    const upVector = new THREE.Vector3();
    for (let iteration = 0; iteration < 40; iteration += 1) {
      camera.position.copy(target).addScaledVector(viewDirection, distance);
      camera.lookAt(target);
      camera.updateMatrixWorld(true);
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      let behind = false;
      for (const point of points) {
        projected.copy(point).project(camera);
        if (projected.z > 1 || projected.z < -1) { behind = true; break; }
        const x = (projected.x * 0.5 + 0.5) * width;
        const y = (-projected.y * 0.5 + 0.5) * height;
        minX = Math.min(minX, x); maxX = Math.max(maxX, x);
        minY = Math.min(minY, y); maxY = Math.max(maxY, y);
      }
      if (behind) { distance *= 1.6; continue; }
      if (shouldCenter) {
        const sLeft = (width / 2 - minX) / Math.max(1, width / 2 - safeLeft);
        const sRight = (maxX - width / 2) / Math.max(1, safeRight - width / 2);
        const sTop = (height / 2 - minY) / Math.max(1, height / 2 - safeTop);
        const sBottom = (maxY - height / 2) / Math.max(1, safeBottom - height / 2);
        const scale = Math.max(sLeft, sRight, sTop, sBottom, 1e-3);
        distance *= scale;
        if (Math.abs(scale - 1) < 0.002) break;
      } else {
        const scale = Math.max((maxX - minX) / safeWidth, (maxY - minY) / safeHeight, 1e-3);
        const shiftX = (minX + maxX) / 2 - safeCenterX;
        const shiftY = (minY + maxY) / 2 - safeCenterY;
        const worldPerPixel = 2 * distance * halfFovTangent / height;
        rightVector.setFromMatrixColumn(camera.matrixWorld, 0);
        upVector.setFromMatrixColumn(camera.matrixWorld, 1);
        target.addScaledVector(rightVector, shiftX * worldPerPixel).addScaledVector(upVector, -shiftY * worldPerPixel);
        distance *= scale;
        if (Math.abs(scale - 1) < 0.002 && Math.abs(shiftX) < 0.5 && Math.abs(shiftY) < 0.5) break;
      }
    }
    const fittedTarget = target.clone();
    const fittedPosition = target.clone().addScaledVector(viewDirection, distance);
    camera.position.copy(savedPosition);
    camera.quaternion.copy(savedQuaternion);
    camera.updateMatrixWorld(true);
    world.fitState = { points, direction: viewDirection.clone(), options: { padding, reserveProfile, centerOnOrigin: shouldCenter }, distance };
    if (apply) {
      world.controls.target.copy(fittedTarget);
      camera.position.copy(fittedPosition);
      world.controls.update();
    }
    return { cameraPosition: fittedPosition, target: fittedTarget, distance, direction: viewDirection };
  }

  function resetOrbitalView(smooth = false) {
    const world = activeWorld();
    const overview = world.isOverview;
    // 概览与真实轨道共用同一复位视角：相同俯仰/方位角与留白，且始终以太阳为旋转中心
    const elevation = rad(compactSidebar.matches ? 54 : 42);
    const azimuth = rad(75);
    const direction = new THREE.Vector3(
      Math.sin(azimuth) * Math.cos(elevation),
      Math.sin(elevation),
      Math.cos(azimuth) * Math.cos(elevation)
    );
    world.camera.up.set(0, 1, 0);
    const points = orbitSamplePoints(world, PLANETS.map(body => body.key), true, overview ? state.simDays : 0);
    const fit = fitPointsToSafeArea(world, points, direction, {
      apply: !smooth,
      padding: 0.055,
      reserveProfile: false,
      centerOnOrigin: true
    });
    world.fitState.opening = true;
    finishOpeningView(world, fit, smooth);
  }

  function finishOpeningView(world, fit, smooth) {
    smoothZoom.remaining = 0; // 复位动画期间不叠加滚轮缩放
    state.focused = null;
    state.focusMotion = null;
    requestRender();
    if (!smooth) return;

    const { camera, controls } = world;
    const position = camera.position.clone();
    const target = controls.target.clone();
    if (controls.enableDamping) {
      // Clear pending drag inertia, then restore the exact starting pose.
      controls.enableDamping = false;
      controls.update();
      controls.enableDamping = true;
      camera.position.copy(position);
      controls.target.copy(target);
      camera.lookAt(target);
    }

    const from = new THREE.Spherical().setFromVector3(position.sub(target));
    const to = new THREE.Spherical().setFromVector3(fit.cameraPosition.clone().sub(fit.target));
    to.theta = from.theta + THREE.MathUtils.euclideanModulo(to.theta - from.theta + Math.PI, 2 * Math.PI) - Math.PI;
    to.radius = THREE.MathUtils.clamp(to.radius, controls.minDistance, controls.maxDistance);
    state.focusMotion = {
      resetOrbit: { from, to, current: new THREE.Spherical() },
      targetFrom: target,
      targetTo: fit.target,
      start: performance.now(),
      duration: 850
    };
  }

  function moveCameraTo(world, to, targetTo, duration = 750) {
    smoothZoom.remaining = 0; // 飞近动画期间不叠加滚轮缩放，避免相互覆盖
    state.focusMotion = {
      from: world.camera.position.clone(),
      targetFrom: world.controls.target.clone(),
      to, targetTo, duration,
      start: performance.now()
    };
    requestRender();
  }

  function focusBody(key, wholeOrbit) {
    const world = activeWorld();
    const entry = world.bodies.get(key);
    if (!entry) return;
    selectBody(key);
    if (world === worlds.sizes) return focusSizeBody(key);

    const orbit = wholeOrbit && PLANET_BY_KEY[key];
    state.focused = { key, wholeOrbit: Boolean(orbit) };
    const direction = world.camera.position.clone().sub(world.controls.target).normalize();
    if (orbit) {
      const fit = fitPointsToSafeArea(world, orbitSamplePoints(world, [key], false), direction, { apply: false, padding: 0.05 });
      moveCameraTo(world, fit.cameraPosition, fit.target);
      return;
    }

    const target = key === 'sun' ? new THREE.Vector3() : visualPosition(positionAtDays(entry.body, state.simDays), world, entry.body);
    const distance = world.isOverview
      ? Math.max(18, entry.radius * (key === 'saturn' ? 9 : 6))
      : Math.max(4, entry.radius * 12 + 2);
    const destination = target.clone().addScaledVector(direction, distance);
    moveCameraTo(world, destination, target);
    state.focusMotion.follow = { key, last: entry.root.position.clone() };
    state.focused.last = entry.root.position.clone();
  }

  function focusSizeBody(key) {
    const world = worlds.sizes;
    const entry = world.sizeBodies.get(key);
    if (!entry) return;
    const target = entry.group.position.clone();
    const distance = Math.max(2.8, Math.min(12, entry.radius * 5.5 + 2.8));
    const destination = target.clone().add(new THREE.Vector3(0, distance * 0.35, distance));
    world.fitState = { sizeView: 'focus', focusKey: key };
    moveCameraTo(world, destination, target);
  }

  function syncWorld(world = activeWorld()) {
    if (world === worlds.sizes) return;
    const showAxes = world.isOverview && $('#overviewAxes').checked;
    for (const body of PLANETS) {
      const entry = world.bodies.get(body.key);
      const position = visualPosition(positionAtDays(body, state.simDays), world, body);
      entry.root.position.copy(position);
      const clouds = world.cloudMeshes.get(body.key);
      if (world.isOverview) {
        // The tilted frame stays fixed; spin the surface about its local axis.
        const angle = state.overviewSpinHours * 2 * Math.PI / Math.abs(ROTATION_HOURS[body.key]);
        entry.sphere.rotation.y = angle % (Math.PI * 2);
        if (entry.axis) entry.axis.visible = showAxes;
        if (clouds) clouds.rotation.y = entry.sphere.rotation.y;
      } else {
        entry.orientation.rotation.y = state.simDays * 2 * Math.PI / (body.P * (body.key === 'earth' ? 1 : 0.75));
        if (clouds) clouds.rotation.y = -state.simDays * 0.006;
      }
    }
    const sun = world.bodies.get('sun');
    if (world.isOverview) {
      sun.sphere.rotation.y = state.overviewSpinHours * 2 * Math.PI / ROTATION_HOURS.sun % (Math.PI * 2);
      if (sun.axis) sun.axis.visible = showAxes;
    } else {
      sun.orientation.rotation.y = state.simDays * 0.012;
    }
    if (world.sunGlows) {
      const t = state.lastFrame / 1000;
      for (const g of world.sunGlows) {
        const pulse = 1 + Math.sin(t * 0.9 + g.phase) * 0.035;
        g.glow.scale.setScalar(sun.radius * g.size * pulse);
        g.glow.material.opacity = g.opacity * (1 + Math.sin(t * 1.3 + g.phase) * 0.12);
      }
    }
    for (const line of world.orbits.values()) line.visible = state.showOrbits;
    world.ecliptic.visible = state.showEcliptic;
    world.taskGroup.visible = Boolean(state.taskArc || state.periMeasurement) && world === worlds.orbits;
  }

  let layoutDirty = true;
  let layoutCache = null;
  const markLayoutDirty = () => { layoutDirty = true; requestRender(); };
  function visibleLabelOverlays() {
    return labelOverlays.flatMap(element => {
      if (!element || element.classList.contains('hidden')) return [];
      const style = getComputedStyle(element);
      if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) return [];
      const rect = element.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0 ? [rect] : [];
    });
  }

  function overlapFraction(box, other) {
    const width = Math.max(0, Math.min(box.right, other.right) - Math.max(box.left, other.left));
    const height = Math.max(0, Math.min(box.bottom, other.bottom) - Math.max(box.top, other.top));
    return width * height / ((box.right - box.left) * (box.bottom - box.top));
  }

  function sphereCoverage(box, sphere) {
    const fraction = overlapFraction(box, sphere);
    if (!fraction) return 0;
    const rx = (sphere.right - sphere.left) / 2;
    const ry = (sphere.bottom - sphere.top) / 2;
    const centerX = sphere.left + rx;
    const centerY = sphere.top + ry;
    const nearestX = THREE.MathUtils.clamp(centerX, box.left, box.right);
    const nearestY = THREE.MathUtils.clamp(centerY, box.top, box.bottom);
    const distance = Math.hypot((nearestX - centerX) / rx, (nearestY - centerY) / ry);
    const penetration = (1 - distance) * Math.min(rx, ry);
    return fraction * THREE.MathUtils.clamp(penetration / 5, 0, 1);
  }

  function ringBottom(ring, camera, viewportRect, bottom) {
    ring.updateWorldMatrix(true, false);
    const probe = new THREE.Vector3();
    const radius = ring.geometry.parameters.outerRadius;
    for (let index = 0; index < 32; index += 1) {
      const angle = index * Math.PI / 16;
      probe.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0).applyMatrix4(ring.matrixWorld).project(camera);
      if (probe.z >= -1 && probe.z <= 1) {
        bottom = Math.max(bottom, viewportRect.top + (1 - probe.y) * viewportRect.height / 2);
      }
    }
    return bottom;
  }

  function projectLabels(world) {
    if (layoutDirty || layoutCache?.world !== world || performance.now() < profileMotionUntil) {
      layoutDirty = false;
      world.layerRect = null;
      layoutCache = { world, viewportRect: viewport.getBoundingClientRect(), overlays: state.showLabels ? visibleLabelOverlays() : [] };
    }
    const { viewportRect, overlays } = layoutCache;
    const { width, height } = viewportRect;
    const compactSizeView = world === worlds.sizes && width <= 760;
    const { camera } = world;
    camera.updateMatrixWorld(true);
    const focalLength = camera.projectionMatrix.elements[5] * height / 2;
    const middleX = viewportRect.left + width / 2;
    const middleY = viewportRect.top + height / 2;
    const pixelRatio = renderer.getPixelRatio();
    const bodies = [];
    const center = new THREE.Vector3();

    // Read layout in one pass before moving any labels or markers.
    const labelLayerRect = state.showLabels ? (world.layerRect ??= world.labelLayer.getBoundingClientRect()) : null;
    const labelBoxes = state.showLabels ? (world.labelBoxes ??= BODY_LIST.map(body => {
      const label = world.labels.get(body.key);
      return { width: label.offsetWidth, height: label.offsetHeight };
    })) : [];

    for (const [index, body] of BODY_LIST.entries()) {
      const entry = world.bodies.get(body.key);
      const { root, ring, sphere: mesh } = entry;
      let radius = entry.radius;
      const label = world.labels.get(body.key);
      // Planet roots are direct children of their scene.
      center.copy(root.position).applyMatrix4(camera.matrixWorldInverse);
      const depth = -center.z;
      if (world === worlds.orbits && depth > 0) {
        // 轨道页天体大小随缩放等比例变化；仅保留 1px 下限避免亚像素闪烁（拉近后即严格真实比例）
        radius = Math.max(radius, depth / focalLength);
        if (Math.abs(entry.orientation.scale.x - radius) > radius * 1e-3) entry.orientation.scale.setScalar(radius);
      }
      if (depth <= radius || depth - radius > camera.far) {
        label.classList.add('label-hidden');
        continue;
      }

      // Project the tangent rays to find the sphere's visible edges in perspective.
      const denominator = depth * depth - radius * radius;
      const sphereX = middleX + focalLength * center.x * depth / denominator;
      const sphereY = middleY - focalLength * center.y * depth / denominator;
      const halfWidth = focalLength * radius * Math.sqrt(denominator + center.x * center.x) / denominator;
      const halfHeight = focalLength * radius * Math.sqrt(denominator + center.y * center.y) / denominator;
      const sphere = { left: sphereX - halfWidth, top: sphereY - halfHeight, right: sphereX + halfWidth, bottom: sphereY + halfHeight };
      const inView = overlapFraction(viewportRect, sphere) > 0;
      const x = middleX + focalLength * center.x / depth;

      if (inView && world !== worlds.sizes) {
        const screenRadius = Math.max(halfWidth, halfHeight) * pixelRatio;
        const detail = screenRadius < 28 ? 0 : screenRadius < 76 ? 1 : 2;
        const geometry = planetSphereGeometries[detail];
        if (mesh.geometry !== geometry) mesh.geometry = geometry;
      }
      if (!inView || !state.showLabels) {
        label.classList.add('label-hidden');
        continue;
      }

      const bottom = ring ? ringBottom(ring, camera, viewportRect, sphere.bottom) : sphere.bottom;
      const lead = entry.labelLead || 0;
      bodies.push({ body, label, sphere, x, y: bottom + 3 + lead, size: labelBoxes[index] });
    }

    if (bodies.length) {
      const placed = [];
      // The selected label takes priority, followed by the same physical size order in every frame.
      bodies.sort((a, b) => Number(b.body.key === state.selected) - Number(a.body.key === state.selected) || b.body.R - a.body.R);
      for (const { body, label, x, y, size } of bodies) {
        const halfWidth = size.width / 2;
        const box = { left: x - halfWidth, top: y, right: x + halfWidth, bottom: y + size.height };
        const visibleFraction = overlapFraction(box, viewportRect);
        const crowded = compactSizeView && (visibleFraction < .96 || placed.some(other => overlapFraction(box, other.box) > .03));
        if (!visibleFraction || crowded) {
          label.classList.add('label-hidden');
          continue;
        }

        let coverage = 0;
        for (const overlay of overlays) coverage = Math.max(coverage, overlapFraction(box, overlay));
        for (const other of bodies) {
          if (other.body !== body) coverage = Math.max(coverage, sphereCoverage(box, other.sphere));
        }
        for (const other of placed) {
          coverage = Math.max(coverage, overlapFraction(box, other.box) * other.opacity);
        }

        const opacity = Math.max(0, 1 - coverage * 1.6);
        if (opacity >= .22) placed.push({ box, opacity });
        const left = (x - labelLayerRect.left).toFixed(1);
        const top = (y - labelLayerRect.top).toFixed(1);
        const transform = `translate(${left}px,${top}px) translateX(-50%)`;
        const alpha = opacity.toFixed(2);
        const filter = coverage > .04 ? `blur(${(coverage * 1.5).toFixed(1)}px)` : '';
        if (label._t !== transform) label.style.transform = label._t = transform;
        if (label._o !== alpha) label.style.opacity = label._o = alpha;
        if (label._f !== filter) label.style.filter = label._f = filter;
        label.classList.toggle('label-occluded', opacity < .22);
        label.classList.remove('label-hidden');
      }
    }

    if (world === worlds.sizes) return;
    if (!state.showEcliptic) {
      world.eclipticLabel.classList.add('hidden');
      return;
    }
    const arrowPoint = world.isOverview ? new THREE.Vector3(OVERVIEW_A.earth * .58, 0, 0) : new THREE.Vector3(2450, 0, 0);
    const arrowProjected = arrowPoint.project(world.camera);
    world.eclipticLabel.style.left = `${(arrowProjected.x * 0.5 + 0.5) * width}px`;
    world.eclipticLabel.style.top = `${(-arrowProjected.y * 0.5 + 0.5) * height}px`;
    world.eclipticLabel.classList.toggle('hidden', arrowProjected.z < -1 || arrowProjected.z > 1);
  }

  function updateDate() {
    const date = new Date(Date.UTC(2000, 0, 1, 12) + state.simDays * DAY_MS);
    const formatted = `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')} ${String(date.getUTCHours()).padStart(2, '0')}:${String(date.getUTCMinutes()).padStart(2, '0')}`;
    const dayCount = `J2000 + ${number(state.simDays, 2)} d`;
    if (simDate.textContent !== formatted) simDate.textContent = formatted;
    if (simDayCount.textContent !== dayCount) simDayCount.textContent = dayCount;
  }

  function updateLiveDetails() {
    const body = PLANET_BY_KEY[state.selected];
    if (!body) return;
    const distanceAUValue = $('#currentDistanceAU');
    if (!distanceAUValue) return;
    const distance = distanceAU(body, state.simDays);
    distanceAUValue.textContent = `${number(distance, 3)} AU`;
    $('#currentDistanceKM').textContent = `${number(distance * AU_KM, 0)} km`;
  }

  function surfaceAndPerihelion() {
    const mercury = PLANET_BY_KEY.mercury;
    const q = mercury.a * (1 - mercury.e);
    const surfaceDistance = q * AU_KM - SUN.R;
    $('#periCenter').textContent = `${number(q, 5)} AU · ${number(q * AU_KM, 0)} km`;
    $('#periSurface').textContent = `${number(surfaceDistance, 0)} km · ${number(surfaceDistance / AU_KM, 5)} AU`;
    $('#periSolarRadii').textContent = `${number(surfaceDistance / SUN.R, 1)} R☉`;
  }

  function trueAnomaly(eccentric, eccentricity) {
    return Math.atan2(Math.sqrt(1 - eccentricity * eccentricity) * Math.sin(eccentric), Math.cos(eccentric) - eccentricity);
  }

  function ellipseArcLength(body, meanStart, meanEnd) {
    const start = solveKeplerUnwrapped(meanStart, body.e);
    const end = solveKeplerUnwrapped(meanEnd, body.e);
    const intervals = 4096;
    const step = (end - start) / intervals;
    const speed = eccentric => body.a * Math.sqrt(
      Math.sin(eccentric) ** 2 + (1 - body.e * body.e) * Math.cos(eccentric) ** 2
    );
    let sum = speed(start) + speed(end);
    for (let i = 1; i < intervals; i += 1) sum += speed(start + step * i) * (i % 2 ? 4 : 2);
    const lengthAU = Math.abs(sum * step / 3);
    let anomaly = trueAnomaly(end, body.e) - trueAnomaly(start, body.e);
    while (anomaly < 0) anomaly += Math.PI * 2;
    while (anomaly > Math.PI * 2) anomaly -= Math.PI * 2;
    return { lengthAU, angle: anomaly, eccentricStart: start, eccentricEnd: end };
  }

  function clearTaskArcs() {
    for (const world of [worlds.orbits, worlds.overview]) {
      world.taskGroup.clear();
      world.taskGroup.visible = false;
    }
  }

  function drawSector(world, body, arc, color) {
    const points = [];
    const segments = 180;
    points.push(new THREE.Vector3(0, 0, 0));
    for (let i = 0; i <= segments; i += 1) {
      const eccentric = arc.eccentricStart + (arc.eccentricEnd - arc.eccentricStart) * i / segments;
      points.push(visualPosition(orbitPositionAtE(body, eccentric), world, body));
    }
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const indices = [];
    for (let i = 1; i < points.length - 1; i += 1) indices.push(0, i, i + 1);
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    const sector = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.26, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }));
    sector.renderOrder = 3;
    world.taskGroup.add(sector);
    const arcPoints = [];
    for (let i = 0; i <= segments; i += 1) {
      const eccentric = arc.eccentricStart + (arc.eccentricEnd - arc.eccentricStart) * i / segments;
      arcPoints.push(visualPosition(orbitPositionAtE(body, eccentric), world, body));
    }
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(arcPoints),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity: 1, linewidth: 2, depthTest: false, toneMapped: false })
    );
    line.renderOrder = 5;
    world.taskGroup.add(line);
  }

  function drawEqualTime() {
    const body = PLANET_BY_KEY[$('#taskPlanet').value] || PLANET_BY_KEY.mercury;
    const dayChoice = $('#taskDays').value;
    const deltaDays = dayChoice === 'auto' ? body.P / 9 : Number(dayChoice);
    const deltaMean = 2 * Math.PI * deltaDays / body.P;
    const peri = ellipseArcLength(body, -deltaMean / 2, deltaMean / 2);
    const aphe = ellipseArcLength(body, Math.PI - deltaMean / 2, Math.PI + deltaMean / 2);
    const areaAU2 = 0.5 * body.a * body.a * Math.sqrt(1 - body.e * body.e) * deltaMean;
    const speedRatio = (1 + body.e) / (1 - body.e);
    const angularRatio = speedRatio * speedRatio;
    clearTaskArcs();
    state.periMeasurement = false;
    drawSector(worlds.orbits, body, peri, 0xffc76d);
    drawSector(worlds.orbits, body, aphe, 0x76cfe2);
    worlds.orbits.taskGroup.visible = true;
    state.taskArc = { task: 'equalTime', body: body.key };
    $('#periArcLength').textContent = `${number(peri.lengthAU, 5)} AU · ${number(peri.lengthAU * AU_KM, 0)} km`;
    $('#apheArcLength').textContent = `${number(aphe.lengthAU, 5)} AU · ${number(aphe.lengthAU * AU_KM, 0)} km`;
    $('#periArcAngle').textContent = `扫过真近点角 ${number(peri.angle / DEG, 2)}°`;
    $('#apheArcAngle').textContent = `扫过真近点角 ${number(aphe.angle / DEG, 2)}°`;
    $('#sweptAreas').textContent = `${formatSignificant(areaAU2, 5)} AU² ≈ ${scientific(areaAU2 * AU_KM * AU_KM)} km² / 段`;
    $('#arcRatios').textContent = `${number(peri.lengthAU / aphe.lengthAU, 3)} : 1 · 1.000 : 1`;
    $('#equalConclusion').textContent = `等时内近日点弧段更长，行星运动更快。${body.name}在近日点与远日点的瞬时速率比为 ${number(speedRatio, 3)}，角速度比为 ${number(angularRatio, 3)}；两段扫过面积相等，这是开普勒第二定律。播放模拟时也可以观察速度变化。`;
    $('#mercuryRatioHint').textContent = `开普勒第二定律：相等时间扫过相等面积。当前 ${body.name} 速率比 ${number(speedRatio, 3)}，角速度比 ${number(angularRatio, 3)}。`;
    // 全景视角下等时弧段只有几十像素，自动带到该行星的轨道尺度以便课堂观察
    focusBody(body.key, true);
  }

  function jumpToMercuryPerihelion() {
    const mercury = PLANET_BY_KEY.mercury;
    const mean0 = rad(mercury.L - mercury.varpi);
    const currentMean = mean0 + 2 * Math.PI * state.simDays / mercury.P;
    const cycle = Math.round(currentMean / (2 * Math.PI));
    state.simDays = (cycle * 2 * Math.PI - mean0) * mercury.P / (2 * Math.PI);
    setPlaying(false);
    $('#taskPlanet').value = 'mercury';
    clearTaskArcs();
    state.taskArc = { task: 'perihelion', body: 'mercury' };
    state.periMeasurement = true;
    syncWorld();
    selectBody('mercury');
    state.focused = { key: 'mercury', wholeOrbit: false };
    const world = worlds.orbits;
    const position = visualPosition(positionAtDays(mercury, state.simDays), world, mercury);
    const direction = world.camera.position.clone().sub(world.controls.target).normalize();
    const target = position.clone();
    moveCameraTo(world, target.clone().addScaledVector(direction, 900), target, 900);
  }

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  function pickBody(world, event) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.set((event.clientX - rect.left) / rect.width * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    world.camera.updateMatrixWorld(true);
    raycaster.setFromCamera(pointer, world.camera);
    return raycaster.intersectObjects(world.pickBodies, false)[0]?.object.userData.key;
  }

  function pointerKey(world, event) {
    const body = pickBody(world, event);
    if (body) return { key: body, orbit: false };
    if (state.showOrbits) {
      raycaster.params.Line.threshold = Math.max(world.isOverview ? 0.12 : 8, world.camera.position.distanceTo(world.controls.target) * 0.006);
      const orbit = raycaster.intersectObjects(world.pickOrbits, false)[0]?.object.userData.key;
      if (orbit) return { key: orbit, orbit: true };
    }
    return null;
  }

  let pointerStart = null;
  let previousClick = null;
  function cancelCanvasClick() {
    pointerStart = null;
    previousClick = null;
  }
  renderer.domElement.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) {
      cancelCanvasClick();
      return;
    }
    pointerStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }, { passive: true });
  renderer.domElement.addEventListener('pointermove', event => {
    if (pointerStart?.id === event.pointerId &&
        Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y) > 5) {
      cancelCanvasClick();
    }
  }, { passive: true });
  renderer.domElement.addEventListener('pointercancel', cancelCanvasClick);
  let hoverEvent = null;
  renderer.domElement.addEventListener('pointermove', event => {
    if (event.buttons || event.pointerType !== 'mouse') return;
    if (!hoverEvent) requestAnimationFrame(() => {
      renderer.domElement.style.cursor = pickBody(activeWorld(), hoverEvent) ? 'pointer' : '';
      hoverEvent = null;
    });
    hoverEvent = event;
  }, { passive: true });
  renderer.domElement.addEventListener('pointerleave', () => { renderer.domElement.style.cursor = ''; });
  renderer.domElement.addEventListener('pointerup', event => {
    if (pointerStart?.id !== event.pointerId) return;
    const moved = Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y);
    pointerStart = null;
    if (moved > 5) {
      previousClick = null;
      return;
    }

    const world = activeWorld();
    const hit = pointerKey(world, event);
    if (!hit) {
      selectBody(null);
      setSidebarSection(null);
      previousClick = null;
      return;
    }
    const now = performance.now();
    if (previousClick?.world === world && previousClick.key === hit.key &&
        previousClick.orbit === hit.orbit && now - previousClick.at < 360) {
      focusBody(hit.key, hit.orbit);
      previousClick = null;
    } else {
      selectBody(hit.key);
      previousClick = { world, at: now, ...hit };
    }
  });

  function followFocused(world, now) {
    if (state.focusMotion) {
      const motion = state.focusMotion;
      if (motion.follow) {
        const position = world.bodies.get(motion.follow.key)?.root.position;
        if (position) {
          const shift = position.clone().sub(motion.follow.last);
          motion.targetTo.add(shift);
          motion.to?.add(shift);
          motion.follow.last.copy(position);
          if (state.focused) state.focused.last = position.clone();
        }
      }
      const progress = THREE.MathUtils.clamp((now - motion.start) / motion.duration, 0, 1);
      const eased = progress * progress * (3 - 2 * progress);
      world.controls.target.lerpVectors(motion.targetFrom, motion.targetTo, eased);
      if (motion.resetOrbit) {
        const { from, to, current } = motion.resetOrbit;
        const lerp = THREE.MathUtils.lerp;
        current.set(
          Math.exp(lerp(Math.log(from.radius), Math.log(to.radius), eased)),
          lerp(from.phi, to.phi, eased),
          lerp(from.theta, to.theta, eased)
        );
        world.camera.position.setFromSpherical(current).add(world.controls.target);
        world.camera.lookAt(world.controls.target);
      } else {
        world.camera.position.lerpVectors(motion.from, motion.to, eased);
      }
      if (progress >= 1) state.focusMotion = null;
      return true;
    }

    if (!state.focused) return false;
    const { key, wholeOrbit } = state.focused;
    const entry = world.bodies.get(key);
    if (!entry) return false;
    if (!wholeOrbit) {
      const last = state.focused.last || (state.focused.last = entry.root.position.clone());
      const shift = entry.root.position.clone().sub(last);
      last.copy(entry.root.position);
      if (shift.lengthSq() < 1e-12) return false;
      world.controls.target.add(shift);
      world.camera.position.add(shift);
      return true;
    }
    const delta = entry.root.position.clone().multiplyScalar(0.25).sub(world.controls.target);
    if (delta.lengthSq() < 1e-10) return false;
    world.controls.target.addScaledVector(delta, 0.14);
    world.camera.position.addScaledVector(delta, 0.0196);
    return true;
  }

  function updateTaskLine(updateReadouts) {
    if (state.activeTab !== 'orbits' || !state.periMeasurement) return;
    const mercury = PLANET_BY_KEY.mercury;
    const mean = rad(mercury.L - mercury.varpi) + 2 * Math.PI * state.simDays / mercury.P;
    const eccentric = solveKepler(mean, mercury.e);
    const position = orbitPositionAtE(mercury, eccentric);
    const distance = position.length() * AU_KM;
    const direction = position.clone().normalize();
    const sunSurface = SUN.R / AU_KM;
    const start = direction.multiplyScalar(sunSurface * ORBIT_UNITS_PER_AU);
    const end = visualPosition(position, worlds.orbits, mercury);
    const line = worlds.orbits.taskGroup.children.find(child => child.userData.measurementLine);
    if (line) {
      const vertices = line.geometry.attributes.position;
      vertices.setXYZ(0, start.x, start.y, start.z);
      vertices.setXYZ(1, end.x, end.y, end.z);
      vertices.needsUpdate = true;
    } else {
      const measure = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([start, end]),
        new THREE.LineBasicMaterial({ color: 0xffe09a, transparent: true, opacity: 0.9, depthTest: false })
      );
      measure.userData.measurementLine = true;
      measure.renderOrder = 9;
      measure.frustumCulled = false;
      worlds.orbits.taskGroup.add(measure);
    }
    if (!updateReadouts) return;
    const surfaceDistance = distance - SUN.R;
    $('#periCenter').textContent = `${number(distance / AU_KM, 5)} AU · ${number(distance, 0)} km`;
    $('#periSurface').textContent = `${number(surfaceDistance, 0)} km · ${number(surfaceDistance / AU_KM, 5)} AU`;
    $('#periSolarRadii').textContent = `${number(surfaceDistance / SUN.R, 1)} R☉`;
  }

  let nextReadoutAt = 0;
  let lastRaf = 0, slowFrames = 0;
  function adaptResolution(now) {
    const gap = now - lastRaf;
    lastRaf = now;
    if (gap > 100 || gap <= 0) { slowFrames = 0; return; }
    slowFrames = gap > 26 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
    if (slowFrames > 20 && resolutionScale > 0.7) {
      slowFrames = 0;
      resolutionScale = Math.max(0.7, resolutionScale - 0.15);
      renderer.getSize(renderSize);
      setRenderSize(renderSize.x, renderSize.y);
    }
  }
  function animate(now) {
    frameRequest = 0;
    const world = activeWorld();
    const movingScene = state.playing && world !== worlds.sizes;
    if (movingScene || state.focusMotion || smoothZoom.remaining) adaptResolution(now);
    else lastRaf = slowFrames = 0;
    const elapsed = Math.min(0.1, Math.max(0, (now - state.lastFrame) / 1000));
    state.lastFrame = now;
    if (state.playing) {
      state.simDays += elapsed * state.speed;
      state.overviewSpinHours += elapsed * (state.overviewSpinMode === 'gentle' ? .75 : state.speed * 24);
      state.asteroidSpinHours += elapsed * 2 * Math.sqrt(state.speed / 30);
    }
    const updateReadouts = now >= nextReadoutAt;
    if (updateReadouts) {
      nextReadoutAt = now + 80;
      updateDate();
      updateLiveDetails();
    }
    const requested = needsRender;
    needsRender = false;
    syncWorld(world);
    const zoomMoving = applySmoothZoom(world, elapsed);
    const controlsMoving = world.controls.update();
    const cameraMoving = followFocused(world, now);
    const movingView = controlsMoving || cameraMoving || zoomMoving || now < profileMotionUntil;
    if (requested || movingScene || movingView) {
      updateAsteroidBelt(world);
      projectLabels(world);
      if (world === worlds.orbits) updateTaskLine(updateReadouts);
      renderer.render(world.scene, world.camera);
      if (!appShell.classList.contains('is-ready')) {
        appShell.classList.add('is-ready');
        $('#bootScreen').classList.add('done');
      }
    }

    if (movingScene || movingView) scheduleFrame();
    else if (state.playing && !frameRequest) clockTimer = setTimeout(scheduleFrame, 64);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(frameRequest);
      clearTimeout(clockTimer);
      frameRequest = clockTimer = 0;
    } else {
      state.lastFrame = performance.now();
      requestRender();
    }
  });

  function resize() {
    const rect = viewport.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);
    setRenderSize(width, height);
    syncTextToolsInset();
    for (const world of Object.values(worlds)) {
      world.camera.aspect = width / height;
      world.camera.updateProjectionMatrix();
      world.labelBoxes = null;
    }
    layoutDirty = true;
    requestRender();
    const world = activeWorld();
    if (!world) return;
    const resetting = Boolean(state.focusMotion?.resetOrbit);
    if (world === worlds.sizes) {
      const fit = world.fitState;
      if (!fit || fit.sizeView === 'default') setSizesDefaultView(resetting);
      else if (fit.sizeView === 'overall') setSizesOverallView();
      else if (fit.focusKey) focusSizeBody(fit.focusKey);
    } else if (world.fitState?.opening) {
      resetOrbitalView(resetting);
    } else if (world.fitState?.points) {
      fitPointsToSafeArea(world, world.fitState.points, world.fitState.direction, world.fitState.options);
    }
  }
  window.addEventListener('resize', resize);
  new ResizeObserver(resize).observe(viewport);
  const overlayObserver = new ResizeObserver(entries => {
    if (entries.some(entry => entry.target === sidebarPanel)) syncTextToolsInset();
    markLayoutDirty();
  });
  for (const overlay of labelOverlays) overlayObserver.observe(overlay);
  resize();

  sidebarButtons.forEach(button => button.addEventListener('click', event => {
    const section = button.dataset.sidebar;
    setSidebarSection(sidebarSection === section ? null : section, event.detail === 0);
  }));
  $('#sidebarClose').addEventListener('click', () => setSidebarSection(null, true));

  const textSizeControls = $$('[data-text-scale]');
  function syncTextSizes() {
    for (const input of textSizeControls) {
      const percentage = input.value + '%';
      appShell.style.setProperty(input.dataset.textScale, input.valueAsNumber / 100);
      input.setAttribute('aria-valuetext', percentage);
      document.getElementById(input.id + 'Value').value = percentage;
    }
    for (const world of Object.values(worlds)) world.labelBoxes = null;
    markLayoutDirty();
  }
  for (const input of textSizeControls) input.addEventListener('input', syncTextSizes);
  $('#resetTextSizes').addEventListener('click', () => {
    for (const input of textSizeControls) input.value = input.defaultValue;
    syncTextSizes();
  });
  syncTextSizes();

  for (const button of viewTabButtons) {
    button.addEventListener('click', () => setActiveTab(button.dataset.tab));
  }
  $('#modeClassroom').addEventListener('click', () => setMode('classroom'));
  $('#modeTrue').addEventListener('click', () => setMode('true'));
  $('#radiusMultiplier').addEventListener('change', event => {
    state.radiusMultiplier = Number(event.target.value);
    setMode(state.mode);
  });
  $('#sceneToggles').addEventListener('change', requestRender);
  $('#toggleOrbits').addEventListener('change', event => { state.showOrbits = event.target.checked; });
  $('#toggleAsteroidBelt').addEventListener('change', event => { state.showAsteroidBelt = event.target.checked; });
  $('#toggleLabels').addEventListener('change', event => {
    state.showLabels = event.target.checked;
    for (const world of Object.values(worlds)) {
      world.labelLayer.classList.toggle('hidden', world.name !== state.activeTab || !state.showLabels);
      world.labelBoxes = null;
    }
    layoutDirty = true;
  });
  $('#toggleEcliptic').addEventListener('change', event => { state.showEcliptic = event.target.checked; });
  function setPlaying(playing) {
    state.playing = playing;
    state.lastFrame = performance.now();
    requestRender();
    const button = $('#playPause');
    const label = playing ? '暂停' : '播放';
    button.setAttribute('aria-label', label);
    button.title = `${label} (空格)`;
    button.setAttribute('aria-pressed', String(playing));
    if (!playing) {
      updateDate();
      updateLiveDetails();
      nextReadoutAt = 0;
    }
  }

  $('#playPause').addEventListener('click', () => setPlaying(!state.playing));
  $('#resetTime').addEventListener('click', () => {
    state.simDays = 0;
    state.overviewSpinHours = 0;
    state.asteroidSpinHours = 0;
    setPlaying(false);
  });
  $('#speedSelect').addEventListener('change', event => { state.speed = Number(event.target.value); });
  $('#overviewSpin').addEventListener('change', event => {
    state.overviewSpinMode = event.target.value;
    syncBanner();
  });
  $('#taskToggle').addEventListener('click', () => {
    const open = !$('#taskPanel').classList.contains('open');
    setTaskOpen(open);
    if (open) $('.task-heading').scrollIntoView({ block: 'nearest' });
  });
  $$('.task-tab').forEach(button => button.addEventListener('click', () => {
    const task = button.dataset.task;
    $$('.task-tab').forEach(tab => tab.classList.toggle('active', tab === button));
    $('#taskPerihelion').classList.toggle('hidden', task !== 'perihelion');
    $('#taskEqualTime').classList.toggle('hidden', task !== 'equalTime');
  }));
  $$('.conclusion-toggle').forEach(button => button.addEventListener('click', () => {
    const conclusion = document.getElementById(button.dataset.conclusion);
    conclusion.classList.toggle('hidden');
    button.innerHTML = conclusion.classList.contains('hidden') ? '显示参考结论 <span>＋</span>' : '收起参考结论 <span>−</span>';
  }));
  $('#jumpPerihelion').addEventListener('click', jumpToMercuryPerihelion);
  $('#drawEqualTime').addEventListener('click', drawEqualTime);
  $('#taskPlanet').addEventListener('change', () => {
    const body = PLANET_BY_KEY[$('#taskPlanet').value];
    $('#taskDays').value = body.key === 'mercury' ? '10' : 'auto';
    if (state.taskArc) drawEqualTime();
  });
  $('#taskDays').addEventListener('change', () => {
    if (state.taskArc) drawEqualTime();
  });

  let noticeTimer;
  function notifyUser(message) {
    clearTimeout(noticeTimer);
    $('#notice').textContent = message;
    $('#notice').classList.add('visible');
    noticeTimer = setTimeout(() => $('#notice').classList.remove('visible'), 3500);
  }
  for (const world of Object.values(worlds)) {
    world.controls.addEventListener('change', requestRender);
    world.controls.addEventListener('start', () => {
      if (world === activeWorld() && state.focusMotion?.resetOrbit) state.focusMotion = null;
      // 用户接管相机后，窗口/分辨率变化不再把视角弹回开场取景
      if (world !== worlds.sizes && world.fitState) {
        world.fitState.opening = false;
        world.fitState.points = null;
      }
    });
  }
  // ===== 平滑滚轮缩放：在捕获阶段拦截 wheel（不再逐格瞬移），累积为对数缩放量后逐帧指数衰减应用 =====
  const smoothZoom = { remaining: 0 };
  const ZOOM_LOG_PER_NOTCH = -Math.log(0.95); // 单格滚轮总幅度与 OrbitControls 的 ×0.95^zoomSpeed 一致
  function onSmoothZoomWheel(event) {
    event.preventDefault();
    event.stopPropagation();
    const world = activeWorld();
    if (!world || !world.controls.enabled) return;
    const pixels = event.deltaY * (event.deltaMode === 1 ? 33 : event.deltaMode === 2 ? 100 : 1);
    const notches = THREE.MathUtils.clamp(pixels / 100, -1, 1);
    if (!notches) return;
    smoothZoom.remaining += notches * world.controls.zoomSpeed * ZOOM_LOG_PER_NOTCH;
    if (world !== worlds.sizes && world.fitState) {
      world.fitState.opening = false;
      world.fitState.points = null;
    }
    requestRender();
  }
  function applySmoothZoom(world, dt) {
    const remaining = smoothZoom.remaining;
    if (!remaining) return false;
    const applyLog = remaining * (1 - Math.exp(-dt * 9));
    smoothZoom.remaining = Math.abs(remaining - applyLog) < 1e-4 ? 0 : remaining - applyLog;
    const { camera, controls } = world;
    const offset = camera.position.clone().sub(controls.target);
    const rawDistance = offset.length() * Math.exp(applyLog);
    const distance = THREE.MathUtils.clamp(rawDistance, controls.minDistance, controls.maxDistance);
    camera.position.copy(controls.target).addScaledVector(offset.normalize(), distance);
    if (distance !== rawDistance) smoothZoom.remaining = 0; // 已到 minDistance / maxDistance 边界
    return true;
  }
  sceneShell.addEventListener('wheel', onSmoothZoomWheel, { capture: true, passive: false });
  $('#resetView').addEventListener('click', () => {
    if (state.activeTab === 'sizes') setSizesDefaultView(true);
    else resetOrbitalView(true);
  });
  $('#homeButton').addEventListener('click', event => {
    event.preventDefault();
    selectBody(null);
    setSidebarSection(null);
    if (state.activeTab === DEFAULT_TAB) {
      resetOrbitalView(true);
    } else {
      setActiveTab(DEFAULT_TAB);
    }
  });
  const guide = $('#guideDialog');
  const openGuide = sources => {
    if (!guide.open) guide.showModal();
    guide.scrollTop = 0;
    if (sources) $('#guideSources').scrollIntoView({ block: 'start' });
  };
  $('#helpToggle').addEventListener('click', () => openGuide(false));
  $('#sourceToggle').addEventListener('click', () => openGuide(true));
  $('#guideClose').addEventListener('click', () => guide.close());
  $('#guideStart').addEventListener('click', () => guide.close());
  guide.addEventListener('click', event => { if (event.target === guide && (event.clientX < guide.getBoundingClientRect().left || event.clientX > guide.getBoundingClientRect().right || event.clientY < guide.getBoundingClientRect().top || event.clientY > guide.getBoundingClientRect().bottom)) guide.close(); });
  $('#fullscreenToggle').addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
      else notifyUser('当前浏览器不支持全屏，请使用浏览器的全屏选项。');
    } catch { notifyUser('未能进入全屏，可尝试浏览器菜单中的全屏选项。'); }
  });
  document.addEventListener('fullscreenchange', () => {
    $('#fullscreenToggle').textContent = document.fullscreenElement ? '退出全屏' : '进入全屏';
  });
  document.addEventListener('keydown', event => {
    if (guide.open || event.ctrlKey || event.metaKey || event.altKey) return;
    const editable = event.target.closest?.('input, select, textarea');
    const clean = document.body.classList.contains('clean');
    if (event.key === 'Escape') {
      setSidebarSection(null, true);
      setTaskOpen(false);
      selectBody(null);
      if (clean && !editable) setClean(false);
      return;
    }
    if (editable) return;
    if (event.key.toLowerCase() === 'p') {
      setClean(!clean);
      return;
    }
    if (event.target.closest?.('button, a')) return;
    if (event.code === 'Space') { event.preventDefault(); $('#playPause').click(); }
    if (event.key.toLowerCase() === 'r') $('#resetView').click();
    if (['1','2','3'].includes(event.key)) setActiveTab({1:'overview',2:'orbits',3:'sizes'}[event.key]);
  });
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (const world of Object.values(worlds)) world.controls.enableDamping = false;
  }
  $('#speedSelect').value = String(state.speed);
  surfaceAndPerihelion();
  const requestedView = new URLSearchParams(window.location.search).get('view');
  setActiveTab(viewTabButtons.some(button => button.dataset.tab === requestedView) ? requestedView : DEFAULT_TAB);
  updateDate();
  requestRender();

  // ===== 演示模式 =====

  function setClean(on) {
    document.body.classList.toggle('clean', on);
    $('#cleanToggle').setAttribute('aria-pressed', String(on));
    if (on) setSidebarSection(null);
    requestRender();
    requestAnimationFrame(() => resize());
  }

  $('#cleanToggle').addEventListener('click', () => setClean(!document.body.classList.contains('clean')));

  window.SolarSystemTest = Object.freeze({
    data: { AU_KM, J2000_JD, SUN, PLANETS, ROTATION_HOURS, OVERVIEW_A },
    overviewPositionAtDays: (key, days) => {
      const body = PLANET_BY_KEY[key];
      return visualPosition(positionAtDays(body, days), worlds.overview, body).toArray();
    },
    overviewRotation: key => {
      const entry = worlds.overview.bodies.get(key);
      return {axis:entry.spinAxis.toArray(), quaternion:entry.orientation.quaternion.toArray(), angle:entry.sphere.rotation.y, period:ROTATION_HOURS[key]};
    },
    overviewRadius: key => worlds.overview.bodies.get(key).radius,
    overviewSpinHours: () => state.overviewSpinHours,
    solveKepler,
    positionAtDays: bodyKey => positionAtDays(PLANET_BY_KEY[bodyKey], 0).toArray(),
    eclipticVectorAtDays: (bodyKey, days) => {
      const mapped = positionAtDays(PLANET_BY_KEY[bodyKey], days);
      return [mapped.x, -mapped.z, mapped.y];
    },
    distanceAtDays: (bodyKey, days) => distanceAU(PLANET_BY_KEY[bodyKey], days),
    // 复核用：返回天体材质、屏幕投影与标签锚点，便于自动检查标签是否贴合球体
    inspectBody: (worldName, key) => {
      const world = worlds[worldName];
      if (!world) return null;
      const entry = world.bodies.get(key);
      if (!entry) return null;
      world.scene.updateMatrixWorld(true);
      world.camera.updateMatrixWorld(true);
      const viewportRect = viewport.getBoundingClientRect();
      const centerWorld = entry.root.getWorldPosition(new THREE.Vector3());
      const center = centerWorld.clone().project(world.camera);
      const cameraRight = new THREE.Vector3(1, 0, 0).applyQuaternion(world.camera.quaternion);
      const edge = centerWorld.clone().addScaledVector(cameraRight, entry.radius).project(world.camera);
      const centerX = viewportRect.left + (center.x * 0.5 + 0.5) * viewportRect.width;
      const centerY = viewportRect.top + (-center.y * 0.5 + 0.5) * viewportRect.height;
      const radiusX = Math.abs(edge.x - center.x) * 0.5 * viewportRect.width;
      const radiusY = entry.radius * viewportRect.height / (2 * Math.tan(rad(world.camera.fov / 2)) * Math.max(world.camera.position.distanceTo(centerWorld), world.camera.near));
      const label = world.labels.get(key);
      const material = entry.sphere.material;
      let ringXExtent = null;
      if (world === worlds.sizes && key === 'saturn') {
        const ring = entry.ring;
        if (ring) {
          ring.updateWorldMatrix(true, false);
          const outer = ring.geometry.parameters.outerRadius;
          const points = [0, Math.PI / 2, Math.PI, Math.PI * 1.5].map(angle => {
            const point = new THREE.Vector3(Math.cos(angle) * outer, Math.sin(angle) * outer, 0).applyMatrix4(ring.matrixWorld).project(world.camera);
            return viewportRect.left + (point.x * 0.5 + 0.5) * viewportRect.width;
          });
          ringXExtent = [Math.min(...points), Math.max(...points)];
        }
      }
      const labelHidden = label ? label.classList.contains('label-hidden') || label.style.opacity === '0' || world.labelLayer.classList.contains('hidden') : null;
      const labelRect = labelHidden ? new DOMRect() : label?.getBoundingClientRect();
      return {
        material: material.type,
        color: material.color ? material.color.getHexString() : null,
        opacity: material.opacity,
        hasMap: Boolean(material.map),
        mapLoaded: Boolean(material.map && material.map.image && material.map.image.width),
        mapEncoding: material.map ? material.map.encoding : null,
        visible: entry.sphere.visible,
        viewportRect: [viewportRect.left, viewportRect.top, viewportRect.width, viewportRect.height],
        sphereCenter: [centerX, centerY],
        sphereRadius: Math.max(radiusX, radiusY),
        sphereRect: [centerX - radiusX, centerY - radiusY, radiusX * 2, radiusY * 2],
        screen: [Math.round(centerX - viewportRect.left), Math.round(centerY - viewportRect.top)],
        screenRadius: Math.round(Math.max(radiusX, radiusY)),
        labelRect: labelRect ? [labelRect.left, labelRect.top, labelRect.width, labelRect.height] : null,
        labelHidden,
        ringXExtent
      };
    },
    renderDiagnostics: () => Object.fromEntries(Object.entries(worlds).map(([key, world]) => [key, {
      camera: world.camera.position.toArray(),
      sunRadius: world.bodies.get('sun').radius,
      sunChildren: world.bodies.get('sun').root.children.map(child => ({
        type: child.type,
        scale: child.scale.toArray(),
        opacity: child.material?.opacity ?? null,
        sizeAttenuation: child.material?.sizeAttenuation ?? null
      })),
      sky: {
        scale: world.starField.scale.toArray(),
        opacity: world.starField.material.opacity,
        color: world.starField.material.color.getHexString()
      },
      marker: null
    }])),
    setTab: setActiveTab,
    getState: () => ({ simDays: state.simDays, selected: state.selected, mode: state.mode })
  });
})();