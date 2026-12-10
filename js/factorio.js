/* ============================================================
   factorio.js — зона 03: завод
   Механика: детали едут по ленте. Под 3 точками ленты стоят
   манипуляторы. Клик по манипулятору поворачивает его.
   Если манипулятор направлен в правильный ящик для детали —
   деталь собрана, иначе ЗАТОР (лента стоит, тап по ней чистит).
   Цель: собрать по 3 шт каждого типа → «деталь любви» собрана.
   МЕНЯТЬ ТУТ: EASTER_FACT, числа GOAL (по 3 шт), скорость SPEED.
   ============================================================ */
const GOAL = 3;          // сколько деталей каждого типа нужно
const SPEED = 1.6;       // скорость ленты (px/кадр)
const EASTER_FACT = 'Мемный факт: на настоящем заводе тебя бы уволили за такую работу. Хорошо, что тут завод любви — тут всё прощается.';

const factory = document.getElementById('factory');
const belt = document.getElementById('belt');
const jamLabel = document.getElementById('jamLabel');
const MSG = document.getElementById('factoryMsg');

// слоты под лентой: [x в %, направление 0=влево 1=вниз 2=вправо, целевой тип]
const SLOTS = [ {x:20}, {x:50}, {x:80} ];
const TYPES = [ {k:'gear', e:'⚙️'}, {k:'bolt', e:'🔩'}, {k:'heart', e:'❤️'} ];

// создаём манипуляторы
const manis = SLOTS.map((s, i) => {
  const m = document.createElement('div');
  m.className = 'mani';
  m.style.left = `calc(${s.x}% - 28px)`;
  m.style.top = '130px';
  m.innerHTML = `<span class="arrow">⬇️</span>`;
  factory.appendChild(m);
  const st = { el: m, dir: 1, slot: i, arrow: m.querySelector('.arrow') };
  m.onclick = () => { rotateMani(st); };
  return st;
});
const DIRS = [ {a:'↙️', d:'влево'}, {a:'⬇️', d:'вниз'}, {a:'↘️', d:'вправо'} ];
function rotateMani(st){
  st.dir = (st.dir + 1) % 3;
  st.arrow.textContent = DIRS[st.dir].a;
  playClick(600);
}

// состояние
let counts = { gear:0, bolt:0, heart:0 };
let parts = [];           // {el, x, type}
let jammed = false, gameOver = false, jams = 0, tick = 0;

// сколько лево/вниз/вправо «собирает» слот i (в типах)
function slotCollect(i){ return ['gear','bolt','heart'][(i + manis[i].dir) % 3]; }

// спавн деталей
function spawn(){
  const t = TYPES[Math.floor(Math.random()*3)];
  const el = document.createElement('div');
  el.className = 'part ' + t.k;
  el.textContent = t.e;
  factory.appendChild(el);
  parts.push({ el, x: -30, type: t.k });
}
setInterval(() => { if (!jammed && !gameOver && parts.length < 4) spawn(); }, 1600);

function gameLoop(){
  if (gameOver) return;
  tick++;
  if (tick % 20 === 0 && !jammed) belt.style.backgroundPositionX = `-${tick/4}px`;
  if (jammed) return;

  const w = factory.clientWidth;
  parts.forEach(p => {
    p.x += SPEED;
    p.el.style.left = p.x + 'px';
    p.el.style.top = '79px';
  });
  // проверка слотов
  parts.forEach(p => {
    SLOTS.forEach((s, i) => {
      const slotX = w * s.x / 100;
      if (!p.checked && Math.abs(p.x - slotX) < 16){
        p.checked = true;
        const collectType = slotCollect(i);
        if (collectType === p.type){
          counts[p.type]++;
          p.el.remove(); p.dead = true;
          updateHud();
          playClick(1000);
          checkWin();
        } else {
          // деталь не туда → ЗАТОР
          jam();
        }
      }
    });
  });
  parts = parts.filter(p => { if (p.x > w + 30 || p.dead){ p.el.remove(); return false } return true; });
  requestAnimationFrame(gameLoop);
}

function jam(){
  jammed = true;
  jams++;
  document.getElementById('cJam').textContent = jams;
  belt.classList.add('jammed');
  jamLabel.style.display = 'block';
  playClick(220);
}
jamLabel.onclick = () => {
  jammed = false;
  belt.classList.remove('jammed');
  jamLabel.style.display = 'none';
  parts.forEach(p => p.el.remove());
  parts = [];
  playClick(900);
};

function updateHud(){
  document.getElementById('cGear').textContent = counts.gear;
  document.getElementById('cBolt').textContent = counts.bolt;
  document.getElementById('cHeart').textContent = counts.heart;
}
function checkWin(){
  if (counts.gear >= GOAL && counts.bolt >= GOAL && counts.heart >= GOAL){
    gameOver = true;
    MSG.textContent = '🎀 ДЕТАЛЬ ЛЮБВИ СОБРАНА. Смена закрыта. Премия — поцелуй.';
    completeZone('factory');
    unlockAch('zone_factory');
  }
}
requestAnimationFrame(gameLoop);

// пасхалка
document.getElementById('easter').onclick = () => {
  unlockAch('easter_stats');
  showModal('🧯 Спрятанная шестерёнка', `<p>${EASTER_FACT}</p>`);
};
