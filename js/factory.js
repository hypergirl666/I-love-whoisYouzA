if (typeof markZoneVisited === 'function') markZoneVisited('factory');
if (typeof unlockAch === 'function') unlockAch('zone_factory');

const EASTER_FACT = 'Мемный факт: в Factorio всегда кажется, что «ещё один манипулятор» всё исправит — и так до утра.';

const COLS = 7;
const ROWS = 5;
const FLASK_TARGET = 8;

const FACTORIES = {
  gears: {
    id: 'gears',
    title: '⚙️ Цех шестерёнок',
    desc: 'Подай железо в хавод шестерёнок. Поворачивай прямые и угловые конвейеры и нажми «запустить цикл».',
    doneBanner: '⚙️ Завод по шестерням построен! Линия проверена и готова к объединению.',
    inputs: [
      { id: 'iron', r: 1, c: 0, icon: '🪨', label: 'ЖЕЛЕЗО' },
    ],
    output: { r: 3, c: 6, icon: '⚙️', label: 'ШЕСТЕРНИ' },
    isReactor: false,
  },
  bolts: {
    id: 'bolts',
    title: '🔩 Цех болтов',
    desc: 'Подай сталь в завод болтов. Соедини путь конвейерами и запусти цикл.',
    doneBanner: '🔩 Завод по болтам построен! Детали штампуются без единого сбоя.',
    inputs: [
      { id: 'steel', r: 4, c: 0, icon: '🧱', label: 'СТАЛЬ' },
    ],
    output: { r: 0, c: 6, icon: '🔩', label: 'БОЛТЫ' },
    isReactor: false,
  },
  sparks: {
    id: 'sparks',
    title: '💖 Генератор искр',
    desc: 'Соедини два потока — Я и Ты — в заводе искр, чтобы зажечь общую искру.',
    doneBanner: '💖 Завод искр построен! Два потока успешно встретились в одной точке.',
    inputs: [
      { id: 'me', r: 0, c: 0, icon: '🩵', label: 'Я' },
      { id: 'you', r: 4, c: 0, icon: '💜', label: 'ТЫ' },
    ],
    output: { r: 2, c: 6, icon: '💖', label: 'ИСКРЫ' },
    isReactor: false,
  },
  reactor: {
    id: 'reactor',
    title: '🧪💖 Реактор колб любви',
    desc: 'Проведи потоки от трёх готовых заводов в реактор колб любви и синтезируй 8 колб любви.',
    doneBanner: 'Поздравляю! Создание колб любви завершено, ты смело можешь отправлять их на исследование своей кисе!',
    inputs: [
      { id: 'gear', r: 0, c: 0, icon: '⚙️', label: 'ЦЕХ-⚙️' },
      { id: 'bolt', r: 2, c: 0, icon: '🔩', label: 'ЦЕХ-🔩' },
      { id: 'heart', r: 4, c: 0, icon: '💖', label: 'ЦЕХ-💖' },
    ],
    output: { r: 2, c: 6, icon: '🧪', label: 'РЕАКТОР' },
    isReactor: true,
  },
};

function getMoveVector(shape, rotDeg){
  const deg = ((rotDeg % 360) + 360) % 360;
  if (shape === 'straight'){
    if (deg === 0) return { dx: -1, dy: 0 };   // влево
    if (deg === 90) return { dx: 0, dy: -1 };  // вверх
    if (deg === 180) return { dx: 1, dy: 0 };  // вправо
    return { dx: 0, dy: 1 };                   // вниз
  }
  // Угловой конвейер: при 0° вход снизу -> выход влево
  if (deg === 0) return { dx: -1, dy: 0 };   // вход снизу -> выход влево
  if (deg === 90) return { dx: 0, dy: -1 };  // вход слева -> выход вверх
  if (deg === 180) return { dx: 1, dy: 0 };  // вход сверху -> выход вправо
  return { dx: 0, dy: 1 };                   // вход справа -> выход вниз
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
      const rot = ((r * 90 + c * 180) % 360);

      // Точечно ставим угловые только там, где нужно повернуть линию
      if (fac.id === 'gears'){
        // Вход (1,0) -> (1,3) поворот вниз -> (3,3) поворот вправо -> выход (3,6)
        if ((r === 1 && c === 3) || (r === 3 && c === 3)) shape = 'corner';
      } else if (fac.id === 'bolts'){
        // Вход (4,0) -> (4,3) поворот вверх -> (0,3) поворот вправо -> выход (0,6)
        if ((r === 4 && c === 3) || (r === 0 && c === 3)) shape = 'corner';
      } else if (fac.id === 'sparks'){
        // Верхний поток Я (0,0) -> (0,3) вниз -> (2,3) вправо -> (2,6)
        // Нижний поток ТЫ (4,0) -> (4,4) вверх -> (2,4) вправо -> (2,6)
        if (
          (r === 0 && c === 3) || (r === 2 && c === 3) ||
          (r === 4 && c === 4) || (r === 2 && c === 4)
        ){
          shape = 'corner';
        }
      } else if (fac.id === 'reactor'){
        // Верхний поток (0,0) -> (0,3) вниз -> (2,3) вправо -> (2,6)
        // Средний поток (2,0) -> прямо по строке 2 -> (2,6)
        // Нижний поток (4,0) -> (4,4) вверх -> (2,4) вправо -> (2,6)
        if (
          (r === 0 && c === 3) || (r === 2 && c === 3) ||
          (r === 4 && c === 4) || (r === 2 && c === 4)
        ){
          shape = 'corner';
        }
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
  beltEl.style.transform = `rotate(${cfg.rot}deg)`;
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
        cell.innerHTML = `<span class="fac-cell-badge mono">${inp.label}</span><span class="fac-cell-icon">${inp.icon}</span>`;
      } else if (isOut){
        cell.classList.add('is-assembler');
        if (fac.isReactor) cell.classList.add('is-main-reactor');
        cell.innerHTML = `<span class="fac-cell-badge mono">${fac.output.label}</span><span class="fac-cell-icon">${fac.output.icon}</span>`;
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
      chip.textContent = it.icon;
      cell.appendChild(chip);
    });
  });

  if (flaskCountEl && fac.isReactor){
    flaskCountEl.textContent = String(flaskCount);
  }
}

function spawnConfettiBurst(){
  const icons = ['💖', '🧪', '✨', '💜', '🩵'];
  for (let i = 0; i < 26; i++){
    const el = document.createElement('div');
    el.className = 'confetti';
    el.textContent = icons[i % icons.length];
    el.style.left = `${Math.random() * 96 + 2}vw`;
    el.style.animationDuration = `${1.8 + Math.random() * 1.6}s`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3600);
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
      if (typeof completeZone === 'function') completeZone('factory');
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
        if (typeof unlockAch === 'function') unlockAch('factory_master');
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
