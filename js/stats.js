/* ============================================================
   stats.js — зона 01: статистика + таймлайн
   МЕНЯТЬ ТУТ:
     STATS    — цифры-заглушки (числа легко заменить на реальные)
     TIMELINE — события по месяцам
     EASTER_FACT — мемный факт для пасхалки
   ============================================================ */
markZoneVisited('stats');
unlockAch('zone_stats');

const STATS = [
  { icon:'🎧', val:'1 247', label:'часов в войсе', story:'Это ~52 суток непрерывного разговора. И ни одного скучного.' },
  { icon:'💬', val:'86 400', label:'сообщений', story:'Среднее — одно сообщение каждые 6 минут. Спим не сильно долго, да.' },
  { icon:'📸', val:'312', label:'скриншотов', story:'Каждый третий скрин — «смотри что он написал». Свидетельства вины сохранены.' },
  { icon:'🌙', val:'11ч 42м', label:'самая долгая ночь в звонке', story:'Мы собирались «поговорить полчаса». Проснулись в одном звонке.' },
  { icon:'⏰', val:'04:37', label:'самое позднее сообщение', story:'«ты спишь?» — «нет» — и это было начало 4-часового разговора.' },
  { icon:'😂', val:'∞', label:'мемов скинуто', story:'Счётчик переполнился. IT не одобряет, я — одобряю.' },
];

const TIMELINE = [
  { date:'месяц 1 · июнь', icon:'🌱', title:'Первое «привет»', desc:'Всё началось с обычного сообщения. Спойлер: обычным оно больше не было ни разу.' },
  { date:'месяц 1 · июнь', icon:'🎙️', title:'Первый войс', desc:'20 секунд голоса. Я переслушал раз десять, признавайся.' },
  { date:'месяц 2 · июль', icon:'🎮', title:'Первая катка', desc:'Ты слила мою кду. Я был не в обиде. (Был.)' },
  { date:'месяц 2 · июль', icon:'📞', title:'Первый звонок', desc:'45 минут. 30 из них — нервный смех.' },
  { date:'месяц 3 · август', icon:'🌃', title:'Первая ночь на связи', desc:'Уснули в разговоре. Проснулись — связь ещё держалась. Как и мы.' },
  { date:'месяц 4 · сентябрь', icon:'🎁', title:'Полсотни дней', desc:'Первая «круглая» дата. Повод — любой, главное — ты.' },
  { date:'месяц 5 · октябрь', icon:'🍂', title:'Первый мини-скандал', desc:'Поссорились из-за того, кто кого больше любит. Технически не разобрались до сих пор.' },
  { date:'месяц 6 · ноябрь', icon:'💜', title:'Сейчас', desc:'Полгода. Апдейт «мы 1.0» вышел стабильным. Планы — DLC на всю жизнь.' },
];

const EASTER_FACT = 'Мемный факт: 73% наших диалогов — это «ахахах» и мемы. Остальные 27% — «поешь нормально?» и «спишь уже?».';

// --- рендер плашек ---
const grid = document.getElementById('statGrid');
STATS.forEach(s => {
  const el = document.createElement('div');
  el.className = 'stat-card';
  el.innerHTML = `<div style="font-size:1.5rem">${s.icon}</div>
    <div class="stat-val">${s.val}</div>
    <div class="stat-label">${s.label}</div>
    <div class="stat-hint mono">тапни для истории</div>`;
  el.onclick = () => showModal(`${s.icon} ${s.label}`, `<p style="font-size:1.05rem">${s.story}</p><p class="mono" style="color:var(--dim);font-size:.75rem;margin-top:12px">stat: ${s.val}</p>`);
  grid.appendChild(el);
});

// --- рендер таймлайна ---
const tl = document.getElementById('timeline');
TIMELINE.forEach(ev => {
  const n = document.createElement('div');
  n.className = 'tl-node';
  n.innerHTML = `<div class="tl-dot"></div>
    <div class="tl-card">
      <div class="tl-date">${ev.date}</div>
      <div class="tl-icon">${ev.icon}</div>
      <div class="tl-title">${ev.title}</div>
      <div class="tl-desc">${ev.desc}</div>
    </div>`;
  tl.appendChild(n);
});

// --- пасхалка ---
document.getElementById('easter').onclick = () => {
  unlockAch('easter_stats');
  showModal('🛰️ Спутник перехватил сигнал', `<p>${EASTER_FACT}</p>`);
};
