/* ============================================================
   minecraft.js — зона 05: пазл «собери дом»
   МЕНЯТЬ ТУТ:
     SCHEME — схема дома. Символы: . пусто, R крыша, S камень,
              W доски, G стекло, D дверь, H сердце, C торт, B кровать
     COLORS — цвета блоков (проявляются в конце)
     EGG_TEXTS — подписи к пасхальным блокам
     EASTER_FACT — мемный факт угловой пасхалки
   ============================================================ */
const SCHEME = [
  '....RRRR....',
  '..RRRRRRRR..',
  '.RRRRRRRRRR.',
  'SSSSSSSSSSSS',
  'SWWSGSGSWWSS',
  'SWWSGSGSWWSS',
  'SWWSDDSSWWSS',
  'SHWWCBBBBBSS',
  'SSSSSSSSSSSS',
];
// палитра: буква → [имя, цвет-финал, подпись для пасхалок]
const COLORS = {
  R:['Крыша',      '#b33939'],
  S:['Камень',     '#7f8c9b'],
  W:['Доски',      '#8b5a2b'],
  G:['Стекло',     '#9adbe8'],
  D:['Дверь',      '#5d4022'],
  H:['Сердце',     '#ff2d95'],
  C:['Торт',       '#d4a017'],
  B:['Кровать',    '#c0392b'],
};
const EGG_TEXTS = {
  H: '💗 Это блок-сердце. Оно здесь, потому что без него дом — просто коробка.',
  C: '🎂 Торт! Празднуем полгода. В майнкрафте торт — это серьёзно.',
  B: '🛏️ Кровать. Спавнпоинт установлен: рядом с тобой.',
};
const EASTER_FACT = 'Мемный факт: в нашем мире криперы не взрываются — они просто подходят, обнимаются и уходят. Мир на мирной сложности.';

const grid = document.getElementById('mcGrid');
const scene = document.getElementById('mcScene');
const msg = document.getElementById('mcMsg');
let total = 0, placed = 0, built = false;

SCHEME.forEach((row, y) => {
  [...row].forEach((ch, x) => {
    const c = document.createElement('div');
    if (ch === '.'){ c.className = 'mc-cell'; c.style.visibility = 'hidden'; return grid.appendChild(c); }
    total++;
    c.className = 'mc-cell';
    c.dataset.ch = ch;
    c.textContent = '?';
    c.title = COLORS[ch][0];
    c.onclick = () => place(c, ch);
    grid.appendChild(c);
  });
});
let halfAch = false;
function place(c, ch){
  if (built || c.classList.contains('filled')) return;
  c.classList.add('filled');
  c.style.setProperty('--fill', '#3a3f47');
  c.style.color = 'transparent';
  placed++;
  playClick(700);
  unlockAch('first_block');
  if (!halfAch && placed >= Math.ceil(total/2)){ halfAch = true; unlockAch('half_house'); }
  msg.textContent = `блоков поставлено: ${placed}/${total}`;
  if (placed === total) build();
}
function build(){
  built = true;
  scene.classList.add('built');
  document.querySelectorAll('.mc-cell.filled').forEach((c, i) => {
    setTimeout(() => {
      const ch = c.dataset.ch;
      c.style.setProperty('--fill', COLORS[ch][1]);
      c.style.background = COLORS[ch][1];
      playClick(500 + i*40);
    }, i * 45);
  });
  setTimeout(() => {
    msg.innerHTML = '🏠 Дом построен. Заходи в гости ❤';
    completeZone('minecraft');
    unlockAch('zone_minecraft');
  }, total * 45 + 400);
}

// пасхалки на схеме (тап по сердцу/торту/кровати после сборки)
document.querySelectorAll('.mc-cell').forEach(c => {
  if (c.dataset.ch && 'HCB'.includes(c.dataset.ch)){
    c.addEventListener('click', e => {
      if (built) setTimeout(() => showModal('🧱 Секретный блок', `<p>${EGG_TEXTS[c.dataset.ch]}</p>`), 300);
    });
  }
});

// пасхалка в углу
document.getElementById('easter').onclick = () => {
  unlockAch('easter_stats');
  showModal('🐔 Курица на крыше', `<p>${EASTER_FACT}</p>`);
};
