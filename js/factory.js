if (typeof markZoneVisited === 'function') markZoneVisited('factory');

const EASTER_FACT = 'Мемный факт: если долго смотреть на конвейер, он начинает смотреть на тебя. И крутиться.';

const COLS = 7;
const ROWS = 5;
const FLASK_TARGET = 8;

const FACTORIES = {
  gears: {
    id: 'gears',
    title: '⚙️ Цех шестерёнок',
    desc: 'Подай железо в хавод шестерёнок. Поворачивай прямые и угловые конвейеры и нажми «запустить цикл».',
    doneBanner: '⚙️ Завод по шестерням построен! Линия проверена и готова к объединению.',
    inputs: [{ id: 'iron', r: 1, c: 0, icon: 'iron', label: 'ЖЕЛЕЗО' }],
    output: { r: 3, c: 6, icon: 'gear', label: 'ШЕСТЕРНИ' },
    isReactor: false,
  },
  bolts: {
    id: 'bolts',
    title: '🔩 Цех болтов',
    desc: 'Подай сталь в завод болтов. Соедини путь конвейерами и запусти цикл.',
    doneBanner: '🔩 Завод по болтам построен! Детали штампуются без единого сбоя.',
    inputs: [{ id: 'steel', r: 4, c: 0, icon: 'steel', label: 'СТАЛЬ' }],
    output: { r: 0, c: 6, icon: 'bolt', label: 'БОЛТЫ' },
    isReactor: false,
  },
  sparks: {
    id: 'sparks',
    title: '💖 Генератор искр',
    desc: 'Соедини два потока — Я и Ты — в заводе искр, чтобы зажечь общую искру.',
    doneBanner: '💖 Завод искр построен! Два потока успешно встретились в одной точке.',
    inputs: [
      { id: 'me', r: 0, c: 0, icon: 'me', label: 'Я' },
      { id: 'you', r: 4, c: 0, icon: 'you', label: 'ТЫ' },
    ],
    output: { r: 2, c: 6, icon: 'spark', label: 'ИСКРЫ' },
    isReactor: false,
  },
  reactor: {
    id: 'reactor',
    title: '🧪💖 Реактор колб любви',
    desc: 'Проведи потоки от трёх готовых заводов в реактор колб любви и синтезируй 8 колб любви.',
    doneBanner: 'Поздравляю! Создание колб любви завершено, ты смело можешь отправлять их на исследование своей кисе!',
    inputs: [
      { id: 'gear', r: 0, c: 0, icon: 'gear', label: 'ЦЕХ-⚙️' },
      { id: 'bolt', r: 2, c: 0, icon: 'bolt', label: 'ЦЕХ-🔩' },
      { id: 'heart', r: 4, c: 0, icon: 'you', label: 'ЦЕХ-💖' },
    ],
    output: { r: 2, c: 6, icon: 'flask', label: 'РЕАКТОР' },
    isReactor: true,
  },
};

/* ---------- SVG-иконки для клеток завода ---------- */
const FAC_ICONS = {
  iron: `<svg viewBox="0 0 48 48" class="fac-ic" aria-hidden="true">
    <defs>
      <linearGradient id="icIron" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f2f7fa"/>
        <stop offset=".5" stop-color="#9fb0ba"/>
        <stop offset="1" stop-color="#3a444c"/>
      </linearGradient>
    </defs>
    <g transform="rotate(-10 24 24)">
      <rect x="6" y="18" width="36" height="14" rx="2" fill="url(#icIron)" stroke="#e6f2f7" stroke-width="1.4"/>
      <rect x="10" y="12" width="36" height="14" rx="2" fill="url(#icIron)" stroke="#e6f2f7" stroke-width="1.2" opacity=".85"/>
      <line x1="10" y1="22" x2="42" y2="22" stroke="rgba(0,0,0,.35)" stroke-width="1"/>
    </g>
  </svg>`,

  steel: `<svg viewBox="0 0 48 48" class="fac-ic" aria-hidden="true">
    <defs>
      <linearGradient id="icSteel" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f5f9fb"/>
        <stop offset=".45" stop-color="#b7c6cf"/>
        <stop offset="1" stop-color="#4a565e"/>
      </linearGradient>
      <linearGradient id="icSteelDark" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#8b9aa4"/>
        <stop offset="1" stop-color="#2b3339"/>
      </linearGradient>
    </defs>
    <g transform="rotate(-14 24 24)">
      <rect x="6" y="14" width="36" height="9" rx="2" fill="url(#icSteel)" stroke="#e6f2f7" stroke-width="1.2"/>
      <rect x="8" y="24" width="36" height="9" rx="2" fill="url(#icSteelDark)" stroke="#c9d6dd" stroke-width="1"/>
      <rect x="4" y="34" width="36" height="9" rx="2" fill="url(#icSteel)" stroke="#e6f2f7" stroke-width="1.2"/>
    </g>
  </svg>`,

  gear: `<svg viewBox="0 0 48 48" class="fac-ic" aria-hidden="true">
    <defs>
      <linearGradient id="icGear" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f2f7fa"/>
        <stop offset=".5" stop-color="#9fb0ba"/>
        <stop offset="1" stop-color="#3a444c"/>
      </linearGradient>
      <radialGradient id="icGearHole" cx="50%" cy="45%" r="50%">
        <stop offset="0" stop-color="#1b2228"/>
        <stop offset="1" stop-color="#05080a"/>
      </radialGradient>
    </defs>
    <g transform="translate(24 24)">
      <g fill="url(#icGear)" stroke="#e6f2f7" stroke-width="1.1">
        <rect x="-3.5" y="-21" width="7" height="8" rx="1.2" transform="rotate(0)"/>
        <rect x="-3.5" y="-21" width="7" height="8" rx="1.2" transform="rotate(45)"/>
        <rect x="-3.5" y="-21" width="7" height="8" rx="1.2" transform="rotate(90)"/>
        <rect x="-3.5" y="-21" width="7" height="8" rx="1.2" transform="rotate(135)"/>
        <rect x="-3.5" y="-21" width="7" height="8" rx="1.2" transform="rotate(180)"/>
        <rect x="-3.5" y="-21" width="7" height="8" rx="1.2" transform="rotate(225)"/>
        <rect x="-3.5" y="-21" width="7" height="8" rx="1.2" transform="rotate(270)"/>
        <rect x="-3.5" y="-21" width="7" height="8" rx="1.2" transform="rotate(315)"/>
      </g>
      <circle r="15" fill="url(#icGear)" stroke="#e6f2f7" stroke-width="1.3"/>
      <circle r="8" fill="url(#icGearHole)"/>
      <circle r="3.5" fill="#c9d6dd" opacity=".85"/>
    </g>
  </svg>`,

  bolt: `<svg viewBox="0 0 48 48" class="fac-ic" aria-hidden="true">
    <defs>
      <linearGradient id="icBolt" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f5f9fb"/>
        <stop offset=".45" stop-color="#b7c6cf"/>
        <stop offset="1" stop-color="#4a565e"/>
      </linearGradient>
    </defs>
    <g transform="rotate(25 24 24)">
      <rect x="10" y="10" width="28" height="10" rx="2" fill="url(#icBolt)" stroke="#e6f2f7" stroke-width="1.2"/>
      <rect x="18" y="20" width="12" height="20" rx="2" fill="url(#icBolt)" stroke="#e6f2f7" stroke-width="1.2"/>
      <line x1="18" y1="26" x2="30" y2="26" stroke="#4a565e" stroke-width="1.2"/>
      <line x1="18" y1="32" x2="30" y2="32" stroke="#4a565e" stroke-width="1.2"/>
    </g>
  </svg>`,

  me: `<svg viewBox="0 0 48 48" class="fac-ic" aria-hidden="true">
    <defs>
      <radialGradient id="icMe" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#b3d6ff"/>
        <stop offset=".45" stop-color="#2c7be5"/>
        <stop offset="1" stop-color="#0b2a6b"/>
      </radialGradient>
    </defs>
    <circle cx="24" cy="24" r="16" fill="url(#icMe)"/>
    <circle cx="24" cy="24" r="5" fill="#d6e8ff" opacity=".9"/>
  </svg>`,

  you: `<svg viewBox="0 0 48 48" class="fac-ic" aria-hidden="true">
    <defs>
      <radialGradient id="icYou" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#ff9aa9"/>
        <stop offset=".45" stop-color="#ff1e42"/>
        <stop offset="1" stop-color="#7a081d"/>
      </radialGradient>
    </defs>
    <circle cx="24" cy="24" r="16" fill="url(#icYou)"/>
    <circle cx="24" cy="24" r="5" fill="#ffd6de" opacity=".9"/>
  </svg>`,

  spark: `<svg viewBox="0 0 48 48" class="fac-ic" aria-hidden="true">
    <defs>
      <radialGradient id="icSpark" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset=".35" stop-color="#e0b3ff"/>
        <stop offset=".7" stop-color="#9b4dff"/>
        <stop offset="1" stop-color="#4b1e8a"/>
      </radialGradient>
    </defs>
    <circle cx="24" cy="24" r="14" fill="url(#icSpark)"/>
    <g fill="#ffffff" opacity=".9">
      <path d="M24 6 L26 20 L24 22 L22 20 Z"/>
      <path d="M24 42 L26 28 L24 26 L22 28 Z"/>
      <path d="M6 24 L20 22 L22 24 L20 26 Z"/>
      <path d="M42 24 L28 22 L26 24 L28 26 Z"/>
    </g>
  </svg>`,

  flask: `<svg viewBox="0 0 48 48" class="fac-ic" aria-hidden="true">
    <defs>
      <linearGradient id="icFlaskGlass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#e9f6ff" stop-opacity=".85"/>
        <stop offset="1" stop-color="#8fc7ff" stop-opacity=".35"/>
      </linearGradient>
      <radialGradient id="icFlaskLiquid" cx="45%" cy="35%" r="65%">
        <stop offset="0" stop-color="#ff7a95"/>
        <stop offset=".55" stop-color="#ff1e42"/>
        <stop offset="1" stop-color="#8a0a1e"/>
      </radialGradient>
    </defs>
    <rect x="20" y="6" width="8" height="6" rx="2" fill="#cfd8dd"/>
    <path d="M20 12 L28 12 L32 30 Q34 40 24 44 Q14 40 16 30 Z"
          fill="url(#icFlaskGlass)" stroke="#cfe9ff" stroke-width="1.4"/>
    <path d="M18 30 Q20 38 24 42 Q28 38 30 30 Z" fill="url(#icFlaskLiquid)"/>
    <circle cx="23" cy="36" r="1.4" fill="#ffd6de" opacity=".9"/>
    <circle cx="26" cy="33" r="1" fill="#ffd6de" opacity=".8"/>
  </svg>`,
};

function getMoveVector(shape, rotDeg){
  const deg = ((rotDeg % 360) + 360) % 360;

  if (shape === 'straight'){
    if (deg === 0)   return { dx: -1, dy: 0 };  // влево
    if (deg === 90)  return { dx: 0,  dy: -1 }; // вверх
    if (deg === 180) return { dx: 1,  dy: 0 };  // вправо
    return { dx: 0, dy: 1 };                    // вниз
  }

  if (shape === 'corner'){
    // 0°: вход снизу -> выход влево
    if (deg === 0)   return { dx: -1, dy: 0 };
    if (deg === 90)  return { dx: 0,  dy: -1 };
    if (deg === 180) return { dx: 1,  dy: 0 };
    return { dx: 0, dy: 1 };
  }

  if (shape === 'corner-rev'){
    // зеркальный: 0° вход снизу -> выход вправо
    if (deg === 0)   return { dx: 1,  dy: 0 };
    if (deg === 90)  return { dx: 0,  dy: 1 };
    if (deg === 180) return { dx: -1, dy: 0 };
    return { dx: 0, dy: -1 };
  }

  return { dx: 0, dy: 0 };
}

const completedFactories = {
  gears: false,
  bolts: false,
  sparks: false,
  reactor: false,
};

const savedBelts = {
  gears: {},
  bolts: {},
  sparks: {},
  reactor: {},
};

let activeFacId = null;
let beltCells = {};
let items = [];
let deliveredInputs = new Set();
let isRunning = false;
let runTimer = null;
let tickCount = 0;
let flaskCount = 0;

const clusterMapView = document.getElementById('clusterMapView');
const factoryEditorView = document.getElementById('factoryEditorView');
const editorTitleEl = document.getElementById('editorTitle');
const editorDescEl = document.getElementById('editorDesc');
const backToClusterBtn = document.getElementById('backToClusterBtn');
const toggleRunBtn = document.getElementById('toggleRunBtn');
const resetArrowsBtn = document.getElementById('resetArrowsBtn');
const lineStatusText = document.getElementById('lineStatusText');
const hudFlaskBox = document.getElementById('hudFlaskBox');
const flaskCountEl = document.getElementById('flaskCount');
const completeBanner = document.getElementById('completeBanner');
const bannerIcon = document.getElementById('bannerIcon');
const bannerText = document.getElementById('bannerText');
const bannerNextBtn = document.getElementById('bannerNextBtn');
const boardEl = document.getElementById('facBoard');

function keyOf(r, c){
  return `${r},${c}`;
}

function getDefaultBelts(fac){
  const map = {};
  for (let r = 0; r < ROWS; r++){
    for (let c = 0; c < COLS; c++){
      const isInput = fac.inputs.some(inp => inp.r === r && inp.c === c);
      const isOutput = fac.output.r === r && fac.output.c === c;
      if (isInput || isOutput) continue;

      // По умолчанию везде прямые конвейеры, с перемешанными углами поворота
      let shape = 'straight';
      let rot = ((r * 90 + c * 180) % 360);

      // Точечно ставим угловые только там, где нужно повернуть линию
      if (fac.id === 'gears'){
        // Вход (1,0) -> (1,3) поворот вниз -> (3,3) поворот вправо -> выход (3,6)
        if (r === 1 && c === 2) shape = 'corner';
        if (r === 0 && c === 2) shape = 'corner-rev';
        if (r === 0 && c === 3) shape = 'corner-rev';
        if (r === 4 && c === 3) shape = 'corner';
        if (r === 4 && c === 5) shape = 'corner';
        if (r === 3 && c === 5) shape = 'corner-rev';
        } else if (fac.id === 'bolts'){
          // Вход (4,0) -> (4,3) поворот вверх -> (0,3) поворот вправо -> выход (0,6)
          // точечные правки по запросу:
          if (r === 4 && c === 3) shape = 'corner';
          // 4 ряд, 3 строка — обычный
          if (r === 2 && c === 3) shape = 'corner';
          // 3 ряд, 3 строка — зеркальный
          if (r === 2 && c === 2) shape = 'corner-rev';
          // 3 ряд, 1 строка — зеркальный
          if (r === 0 && c === 2) shape = 'corner-rev';
          // 4 ряд, 1 строка — прямой
          if (r === 0 && c === 3) shape = 'straight';
          // 5 ряд, 1 строка — зеркальный
          if (r === 0 && c === 4) shape = 'corner-rev';
          // 5 ряд, 2 строка — обычный
          if (r === 1 && c === 4) shape = 'corner';
          // 7 столбец, 2 строка — обычный (если ты имела в виду 7-й столбец)
          if (r === 1 && c === 6) shape = 'corner';
      } else if (fac.id === 'sparks'){
        // Верхний поток Я (0,0) -> (0,3) вниз -> (2,3) вправо -> (2,6)
        // Нижний поток ТЫ (4,0) -> (4,4) вверх -> (2,4) вправо -> (2,6)
        // Точнечные правки для "Ты"
        if (r === 4 && c === 3) shape = 'corner';
        if (r === 3 && c === 3) shape = 'corner-rev';
        if (r === 3 && c === 4) shape = 'corner-rev';
        if (r === 4 && c === 4) shape = 'corner';
        if (r === 4 && c === 5) shape = 'corner';
        if (r === 3 && c === 5) shape = 'corner-rev';
        if (r === 3 && c === 6) shape = 'corner';

        // Точнечные правки для "Я"
        if (r === 0 && c === 2) shape = 'corner-rev';
        if (r === 1 && c === 2) shape = 'corner';
        if (r === 1 && c === 3) shape = 'corner-rev';
        if (r === 2 && c === 3) shape = 'corner';
      } else if (fac.id === 'reactor'){
        // Верхний поток (0,0) -> (0,3) вниз -> (2,3) вправо -> (2,6)
        // Средний поток (2,0) -> прямо по строке 2 -> (2,6)
        // Нижний поток (4,0) -> (4,4) вверх -> (2,4) вправо -> (2,6)
        
        // Верхний поток
        if (r === 0 && c === 2) shape = 'corner-rev';
        if (r === 1 && c === 2) shape = 'corner';
        if (r === 1 && c === 3) shape = 'corner';
        if (r === 0 && c === 3) shape = 'corner-rev';
        if (r === 0 && c === 6) shape = 'corner-rev';

        // Нижний поток
        if (r === 4 && c === 4) shape = 'corner';
        if (r === 3 && c === 4) shape = 'corner-rev';
        if (r === 3 && c === 6) shape = 'corner';
      }

      map[keyOf(r, c)] = { shape, rot };
    }
  }
  return map;
}

function updateClusterCards(){
  const baseDoneCount = ['gears', 'bolts', 'sparks'].filter(id => completedFactories[id]).length;

  ['gears', 'bolts', 'sparks'].forEach(id => {
    const card = document.getElementById(`card-${id}`);
    const badge = document.getElementById(`badge-${id}`);
    if (!card || !badge) return;
    const done = completedFactories[id];
    card.classList.toggle('done', done);
    badge.textContent = done ? '✓ ПОСТРОЕН' : 'ОЖИДАЕТ СХЕМУ';
  });

  const reactorCard = document.getElementById('card-reactor');
  const reactorBadge = document.getElementById('badge-reactor');
  if (reactorCard && reactorBadge){
    const unlocked = baseDoneCount === 3;
    reactorCard.classList.toggle('locked', !unlocked);
    reactorCard.classList.toggle('done', completedFactories.reactor);
    if (completedFactories.reactor){
      reactorBadge.textContent = '✓ 8/8 КОЛБ СОЗДАНО';
    } else if (unlocked){
      reactorBadge.textContent = 'ДОСТУПЕН ДЛЯ ОБЪЕДИНЕНИЯ';
    } else {
      reactorBadge.textContent = `ЗАБЛОКИРОВАНО (${baseDoneCount}/3 ЦЕХОВ)`;
    }
  }
}

function stopLoop(){
  isRunning = false;
  if (runTimer){
    clearInterval(runTimer);
    runTimer = null;
  }
  if (toggleRunBtn) toggleRunBtn.textContent = '▶ запустить цикл';
  if (lineStatusText){
    lineStatusText.textContent = 'ОСТАНОВЛЕН';
    lineStatusText.style.color = 'var(--cyan)';
  }
}

function startLoop(){
  if (isRunning) return;
  isRunning = true;
  if (toggleRunBtn) toggleRunBtn.textContent = '⏸ пауза';
  if (lineStatusText){
    lineStatusText.textContent = 'В РАБОТЕ';
    lineStatusText.style.color = '#3fb950';
  }
  stepSimulation();
  runTimer = setInterval(stepSimulation, 650);
}

function openFactory(facId){
  const fac = FACTORIES[facId];
  if (!fac) return;

  if (facId === 'reactor'){
    const baseDoneCount = ['gears', 'bolts', 'sparks'].filter(id => completedFactories[id]).length;
    if (baseDoneCount < 3){
      if (typeof playClick === 'function') playClick(320);
      return;
    }
  }

  stopLoop();
  activeFacId = facId;
  items = [];
  deliveredInputs = new Set();
  tickCount = 0;
  flaskCount = completedFactories.reactor && facId === 'reactor' ? FLASK_TARGET : 0;

  if (!Object.keys(savedBelts[facId]).length){
    savedBelts[facId] = getDefaultBelts(fac);
  }
  beltCells = JSON.parse(JSON.stringify(savedBelts[facId]));

  if (editorTitleEl) editorTitleEl.textContent = fac.title;
  if (editorDescEl) editorDescEl.textContent = fac.desc;
  if (hudFlaskBox) hudFlaskBox.style.display = fac.isReactor ? 'block' : 'none';
  if (flaskCountEl) flaskCountEl.textContent = String(flaskCount);

  if (completeBanner){
    if (completedFactories[facId]){
      showCompleteBanner(fac);
    } else {
      completeBanner.style.display = 'none';
      completeBanner.classList.remove('reactor-win');
    }
  }

  if (clusterMapView) clusterMapView.style.display = 'none';
  if (factoryEditorView) factoryEditorView.style.display = 'block';

  buildBoard(fac);
  if (typeof playClick === 'function') playClick(740);
}

function closeFactoryToMap(){
  stopLoop();
  if (activeFacId){
    savedBelts[activeFacId] = JSON.parse(JSON.stringify(beltCells));
  }
  activeFacId = null;
  if (factoryEditorView) factoryEditorView.style.display = 'none';
  if (clusterMapView) clusterMapView.style.display = 'block';
  updateClusterCards();
}

function showCompleteBanner(fac){
  if (!completeBanner || !bannerText || !bannerIcon) return;
  bannerIcon.textContent = fac.isReactor ? '🧪💖✨' : '✅';
  bannerText.textContent = fac.doneBanner;
  completeBanner.classList.toggle('reactor-win', fac.isReactor);
  completeBanner.style.display = 'flex';
}

function renderBeltVisual(beltEl, cfg){
  if (!beltEl || !cfg) return;
  beltEl.className = `fac-belt-sprite shape-${cfg.shape}`;
  const flip = cfg.shape === 'corner-rev' ? ' scaleX(-1)' : '';
  beltEl.style.transform = `rotate(${cfg.rot}deg)${flip}`;
}

function buildBoard(fac){
  if (!boardEl) return;
  boardEl.innerHTML = '';

  for (let r = 0; r < ROWS; r++){
    for (let c = 0; c < COLS; c++){
      const cell = document.createElement('div');
      cell.className = 'fac-cell';
      cell.dataset.r = String(r);
      cell.dataset.c = String(c);
      cell.setAttribute('role', 'gridcell');

      const inp = fac.inputs.find(i => i.r === r && i.c === c);
      const isOut = fac.output.r === r && fac.output.c === c;
      const k = keyOf(r, c);

      if (inp){
        cell.classList.add('is-source');
        const icon = FAC_ICONS[inp.icon] || inp.icon;
        cell.innerHTML = `
          <span class="fac-cell-badge mono">${inp.label}</span>
          <span class="fac-cell-icon">${icon}</span>
          <span class="fac-flow-arrow" aria-hidden="true">→</span>
        `;
      } else if (isOut){
        cell.classList.add('is-assembler');
        if (fac.isReactor) cell.classList.add('is-main-reactor');
        const icon = FAC_ICONS[fac.output.icon] || fac.output.icon;
        cell.innerHTML = `<span class="fac-cell-badge mono">${fac.output.label}</span><span class="fac-cell-icon">${icon}</span>`;
      } else {
        const cfg = beltCells[k] || { shape: 'straight', rot: 0 };
        cell.classList.add('is-belt');
        cell.title = 'Кликни, чтобы повернуть конвейер на 90°';

        const sprite = document.createElement('div');
        renderBeltVisual(sprite, cfg);
        cell.appendChild(sprite);

        cell.addEventListener('click', () => {
          const cur = beltCells[k] || { shape: 'straight', rot: 0 };
          cur.rot = (cur.rot + 90) % 360;
          beltCells[k] = cur;
          savedBelts[fac.id][k] = { ...cur };
          if (typeof playClick === 'function') playClick(660);
          renderItemsAndBelts(fac);
        });
      }

      boardEl.appendChild(cell);
    }
  }
  renderItemsAndBelts(fac);
}

function renderItemsAndBelts(fac){
  if (!boardEl) return;
  const cells = boardEl.querySelectorAll('.fac-cell');

  cells.forEach(cell => {
    const r = Number(cell.dataset.r);
    const c = Number(cell.dataset.c);
    const k = keyOf(r, c);

    cell.querySelectorAll('.fac-moving-item').forEach(n => n.remove());

    if (beltCells[k]){
      const sprite = cell.querySelector('.fac-belt-sprite');
      renderBeltVisual(sprite, beltCells[k]);
    }

    const here = items.filter(it => it.r === r && it.c === c);
    here.forEach(it => {
      const chip = document.createElement('div');
      chip.className = 'fac-moving-item';
      const icon = FAC_ICONS[it.icon] || it.icon;
      chip.innerHTML = icon;
      cell.appendChild(chip);
    });
  });

  if (flaskCountEl && fac.isReactor){
    flaskCountEl.textContent = String(flaskCount);
  }
}

function spawnConfettiBurst(){
  const icons = ['💖', '🧪', '✨', '💜', '🩵', '⚙️', '🔩', '💥', '⭐', '🌟'];
  // 1) Много конфетти
  for (let i = 0; i < 90; i++){
    const el = document.createElement('div');
    el.className = 'confetti';
    el.textContent = icons[i % icons.length];
    el.style.left = `${Math.random() * 96 + 2}vw`;
    el.style.fontSize = `${0.9 + Math.random() * 1.1}rem`;
    el.style.animationDuration = `${1.6 + Math.random() * 2.4}s`;
    el.style.animationDelay = `${Math.random() * 0.8}s`;
    el.style.setProperty('--rot', `${Math.random() * 720 - 360}deg`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 5000);
  }

  // 2) Вспышка по центру
  const flash = document.createElement('div');
  flash.className = 'victory-flash';
  document.body.appendChild(flash);
  setTimeout(() => flash.remove(), 900);

  // 3) Расходящиеся лучи
  const burst = document.createElement('div');
  burst.className = 'victory-burst';
  document.body.appendChild(burst);
  setTimeout(() => burst.remove(), 1200);

  // 4) Звук победы (аккорд)
  if (typeof playClick === 'function'){
    [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => playClick(f), i * 90));
  }
}

function stepSimulation(){
  const fac = FACTORIES[activeFacId];
  if (!fac) return;

  tickCount += 1;
  const nextItems = [];
  const occupied = new Set();

  items.forEach(it => {
    const k = keyOf(it.r, it.c);
    const cfg = beltCells[k];

    if (cfg){
      const vec = getMoveVector(cfg.shape, cfg.rot);
      const nr = it.r + vec.dy;
      const nc = it.c + vec.dx;

      if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS){
        if (nr === fac.output.r && nc === fac.output.c){
          deliveredInputs.add(it.inputId);
          if (typeof playClick === 'function') playClick(920);
          return;
        }

        const nk = keyOf(nr, nc);
        const hitsInput = fac.inputs.some(inp => inp.r === nr && inp.c === nc);
        if (!hitsInput && !occupied.has(nk)){
          occupied.add(nk);
          nextItems.push({ ...it, r: nr, c: nc });
          return;
        }
      }
    }

    if (!occupied.has(k)){
      occupied.add(k);
      nextItems.push(it);
    }
  });

  fac.inputs.forEach((inp, idx) => {
    const nc = inp.c + 1;
    const nk = keyOf(inp.r, nc);
    const hasAlready = nextItems.some(it => it.r === inp.r && it.c === nc);
    const phase = (tickCount + idx) % fac.inputs.length === 0;
    if (!hasAlready && !occupied.has(nk) && phase){
      occupied.add(nk);
      nextItems.push({ inputId: inp.id, icon: inp.icon, r: inp.r, c: nc });
    }
  });

  items = nextItems;

  const allPathsConnected = fac.inputs.every(inp => deliveredInputs.has(inp.id));

  if (allPathsConnected){
    if (!fac.isReactor){
      completedFactories[fac.id] = true;
      renderItemsAndBelts(fac);
      stopLoop();
      showCompleteBanner(fac);
      if (typeof playClick === 'function') playClick(1100);
      if (typeof unlockAch === 'function') unlockAch(`fac_${fac.id}`);
      return;
    } else {
      deliveredInputs.clear();
      if (flaskCount < FLASK_TARGET){
        flaskCount += 1;
        if (typeof playClick === 'function') playClick(1040);
      }
      if (flaskCount >= FLASK_TARGET){
        completedFactories.reactor = true;
        renderItemsAndBelts(fac);
        stopLoop();
        showCompleteBanner(fac);
        spawnConfettiBurst();
        if (typeof playClick === 'function') playClick(1240);
        if (typeof unlockAch === 'function'){
          unlockAch('factory_master');
          unlockAch('zone_factory');
        }
        if (typeof completeZone === 'function') completeZone('factory');
        return;
      }
    }
  }

  renderItemsAndBelts(fac);
}

document.querySelectorAll('.fac-hub-card').forEach(card => {
  card.addEventListener('click', () => {
    const facId = card.dataset.fac;
    openFactory(facId);
  });
});

if (backToClusterBtn){
  backToClusterBtn.addEventListener('click', closeFactoryToMap);
}

if (bannerNextBtn){
  bannerNextBtn.addEventListener('click', closeFactoryToMap);
}

if (toggleRunBtn){
  toggleRunBtn.addEventListener('click', () => {
    if (isRunning){
      stopLoop();
    } else {
      const fac = FACTORIES[activeFacId];
      if (fac && !fac.isReactor){
        deliveredInputs.clear();
      }
      if (fac && fac.isReactor && flaskCount >= FLASK_TARGET){
        flaskCount = 0;
        deliveredInputs.clear();
      }
      startLoop();
    }
  });
}

if (resetArrowsBtn){
  resetArrowsBtn.addEventListener('click', () => {
    const fac = FACTORIES[activeFacId];
    if (!fac) return;
    stopLoop();
    items = [];
    deliveredInputs.clear();
    tickCount = 0;
    if (fac.isReactor) flaskCount = 0;
    beltCells = getDefaultBelts(fac);
    savedBelts[fac.id] = JSON.parse(JSON.stringify(beltCells));
    if (completeBanner && !completedFactories[fac.id]){
      completeBanner.style.display = 'none';
    }
    if (typeof playClick === 'function') playClick(520);
    buildBoard(fac);
  });
}

updateClusterCards();

const easterEl = document.getElementById('easter');
if (easterEl){
  easterEl.onclick = () => {
    if (typeof unlockAch === 'function') unlockAch('easter_factory');
    if (typeof showModal === 'function') showModal('⚙️ Логистика', `<p>${EASTER_FACT}</p>`);
  };
}
