/* ============================================================
   minecraft.js — зона 05: пазл «собери дом»
   ============================================================ */
const SCHEME = [
  '....RRRR....',
  '..RRRRRRRR..',
  '.RRRRRRRRRR.',
  'RRRRRRRRRRRR',
  'SSSSSSSSSSSS',
  'SWWWGGGGWWWS',
  'SWWWGGGGWWWS',
  'SWWWWWWWWWWS',
  'SWWWWDDWWBBS',
  'SHCWWDDWWOOS',
  'SBBWWDDWWOOS',
  'SSSSSSSSSSSS',
];

// палитра: буква → [имя, цвет]
const COLORS = {
  R:['Крыша',      '#b33939'],
  S:['Камень',     '#7f8c9b'],
  W:['Доски',      '#8b5a2b'],
  G:['Стекло',     '#9adbe8'],
  D:['Дверь',      '#5d4022'],
  H:['Сердце',     '#ff2d95'],
  C:['Торт',       '#d4a017'],
  B:['Белая шерсть',    '#ffffff'],
  O:['Красная шерсть', '#c0392b'],
};

const TEXTURES = {
  cells: {
    R: '../img/minecraft/brick_block.png',
    S: '../img/minecraft/cobblestone.png',
    W: '../img/minecraft/wood_boards.png',
    G: '../img/minecraft/glass.png',
    D: '../img/minecraft/door.png',
    H: '../img/minecraft/heart.png',
    C: '../img/minecraft/cake.png',
    B: '../img/minecraft/white_wool.png',
    O: '../img/minecraft/red_wool.png'
  },
  solids: {
    R: '../img/minecraft/brick_wall.png',      
    S: '../img/minecraft/cobblestone_wall.png',
    W: '../img/minecraft/wood_boards_wall.png',
    G: '../img/minecraft/glass_wall.png',
    D: '../img/minecraft/door.png',            
    H: '../img/minecraft/heart_wall.png',
    C: '../img/minecraft/cake_wall.png',
    B: '../img/minecraft/white_wool_wall.png',
    O: '../img/minecraft/red_wool_wall.png'
  }
};

const EGG_TEXTS = {
  H: '💗 Это блок-сердце. Оно здесь, потому что без него дом — просто коробка.',
  C: '🎂 Торт! Празднуем полгода. В майнкрафте торт — это серьёзно.',
  B: '🛏️ Кровать. Спавнпоинт установлен: рядом с тобой.',
};
const EASTER_FACT = 'Мемный факт: кровать поставлена. Спавнпоинт — рядом с тобой. Возрождаться буду только там.';

const grid = document.getElementById('mcGrid');
const hotbar = document.getElementById('mcHotbar');
const scene = document.getElementById('mcScene');
const msg = document.getElementById('mcMsg');

const TYPE_KEYS = Object.keys(COLORS);
const TYPE_TO_NUM = Object.fromEntries(TYPE_KEYS.map((ch, idx) => [ch, idx + 1]));
const COUNTS_TOTAL = Object.fromEntries(TYPE_KEYS.map(ch => [ch, 0]));
const COUNTS_PLACED = Object.fromEntries(TYPE_KEYS.map(ch => [ch, 0]));

let total = 0, placed = 0, built = false, halfAch = false;
let selectedType = TYPE_KEYS[0];
let draggedType = null;
let pointerDragging = false;

const ghost = document.createElement('div');
ghost.className = 'mc-drag-ghost';
document.body.appendChild(ghost);

const cellEls = [];
SCHEME.forEach((row) => {
  [...row].forEach((ch) => {
    const c = document.createElement('div');
    if (ch === '.'){
      c.className = 'mc-cell';
      c.style.visibility = 'hidden';
      grid.appendChild(c);
      return;
    }
    total++;
    COUNTS_TOTAL[ch]++;
    const num = TYPE_TO_NUM[ch];
    c.className = 'mc-cell';
    c.dataset.ch = ch;
    c.textContent = String(num);
    c.title = `#${num} — ${COLORS[ch][0]}`;
    c.style.setProperty('--slot-color', COLORS[ch][1]);

    c.addEventListener('dragover', (e) => {
      if (built || c.classList.contains('filled')) return;
      e.preventDefault();
      c.classList.add('drag-over');
    });
    c.addEventListener('dragleave', () => c.classList.remove('drag-over'));
    c.addEventListener('drop', (e) => {
      e.preventDefault();
      c.classList.remove('drag-over');
      const chFromDrag = e.dataTransfer.getData('text/plain') || draggedType || selectedType;
      tryPlace(c, chFromDrag);
    });
    c.addEventListener('click', () => {
      if (built){
        if ('HCB'.includes(ch)){
          setTimeout(() => showModal('🧱 Секретный блок', `<p>${EGG_TEXTS[ch]}</p>`), 150);
        }
        return;
      }
      if (c.classList.contains('filled')) return;
      tryPlace(c, selectedType);
    });

    grid.appendChild(c);
    cellEls.push(c);
  });
});

const slotEls = {};
TYPE_KEYS.forEach((ch) => {
  const num = TYPE_TO_NUM[ch];
  const slot = document.createElement('button');
  slot.type = 'button';
  slot.className = 'mc-slot' + (ch === selectedType ? ' active' : '');
  slot.draggable = true;
  slot.dataset.ch = ch;
  
  // Иконка + цифра + название + счетчик
  slot.innerHTML = `
    <div class="mc-slot-icon" style="background-image: url('${TEXTURES.cells[ch]}')"></div>
    <span class="mc-slot-num">${num}</span>
    <span class="mc-slot-name">${COLORS[ch][0]}</span>
    <span class="mc-slot-count" id="mcCount-${ch}">0/${COUNTS_TOTAL[ch]}</span>
  `;

  slot.addEventListener('click', () => {
    selectMaterial(ch);
    playClick(560);
  });

  slot.addEventListener('dragstart', (e) => {
    if (built) return e.preventDefault();
    selectMaterial(ch);
    draggedType = ch;
    e.dataTransfer.setData('text/plain', ch);
    e.dataTransfer.effectAllowed = 'copy';
  });

  slot.addEventListener('dragend', () => {
    draggedType = null;
    clearDragHighlights();
  });

  // Перетаскивание для тачскринов
  slot.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' || built) return;
    selectMaterial(ch);
    draggedType = ch;
    pointerDragging = true;
    slot.setPointerCapture(e.pointerId);
    
    ghost.style.display = 'block';
    ghost.style.backgroundImage = `url('${TEXTURES.cells[ch]}')`;
    ghost.style.left = `${e.clientX}px`;
    ghost.style.top = `${e.clientY}px`;
  });

  slot.addEventListener('pointermove', (e) => {
    if (!pointerDragging) return;
    ghost.style.left = `${e.clientX}px`;
    ghost.style.top = `${e.clientY}px`;
    highlightCellAtPoint(e.clientX, e.clientY);
  });

  slot.addEventListener('pointerup', (e) => {
    if (!pointerDragging) return;
    pointerDragging = false;
    ghost.style.display = 'none';
    const targetCell = getCellAtPoint(e.clientX, e.clientY);
    clearDragHighlights();
    if (targetCell && !targetCell.classList.contains('filled')){
      tryPlace(targetCell, draggedType);
    }
    draggedType = null;
  });

  hotbar.appendChild(slot);
  slotEls[ch] = slot;
});

function selectMaterial(ch){
  selectedType = ch;
  TYPE_KEYS.forEach((k) => {
    slotEls[k].classList.toggle('active', k === ch);
  });
}

function clearDragHighlights(){
  cellEls.forEach((cell) => cell.classList.remove('drag-over'));
}

function getCellAtPoint(x, y){
  const el = document.elementFromPoint(x, y);
  return el ? el.closest('.mc-cell') : null;
}

function highlightCellAtPoint(x, y){
  clearDragHighlights();
  const cell = getCellAtPoint(x, y);
  if (cell && !cell.classList.contains('filled')){
    cell.classList.add('drag-over');
  }
}

function tryPlace(cell, ch){
  if (built || cell.classList.contains('filled')) return;
  const expected = cell.dataset.ch;
  if (ch !== expected){
    cell.classList.add('shake');
    setTimeout(() => cell.classList.remove('shake'), 300);
    msg.textContent = `сюда нужен #${TYPE_TO_NUM[expected]} (${COLORS[expected][0]})`;
    return;
  }

  cell.classList.add('filled');
  cell.style.backgroundImage = `url('${TEXTURES.cells[ch]}')`; // Ставим текстуру
  placed++;
  COUNTS_PLACED[ch]++;

  const countEl = document.getElementById(`mcCount-${ch}`);
  if (countEl) countEl.textContent = `${COUNTS_PLACED[ch]}/${COUNTS_TOTAL[ch]}`;
  if (COUNTS_PLACED[ch] >= COUNTS_TOTAL[ch]){
    slotEls[ch].classList.add('done');
  }

  playClick(700);
  unlockAch('first_block');
  if (!halfAch && placed >= Math.ceil(total/2)){ halfAch = true; unlockAch('half_house'); }
  msg.textContent = `блоков поставлено: ${placed}/${total}`;
  if (placed === total) build();
}

function build(){
  built = true;
  scene.classList.add('built');
  cellEls.forEach((c, i) => {
    setTimeout(() => {
      const ch = c.dataset.ch;
      c.style.backgroundImage = `url('${TEXTURES.solids[ch]}')`; // Меняем на сплошные 3D-модельки
      c.style.backgroundSize = 'cover'; // Чтобы стены срастались
      playClick(500 + i*40);
    }, i * 35);
  });
  
  setTimeout(() => {
    msg.innerHTML = '🏠 Дом построен. Заходи в гости ❤';
    completeZone('minecraft');
    unlockAch('zone_minecraft');
  }, cellEls.length * 35 + 350);
}

// пасхалка в углу
document.getElementById('easter').onclick = () => {
  unlockAch('easter_minecraft');
  showModal('🐔 Курица на крыше', `<p>${EASTER_FACT}</p>`);
};
