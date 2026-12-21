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
  { icon:'🎧', val:'2 433', label:'часов в войсе', story:'Это ~101 суток непрерывного разговора. И ни одного скучного! <span style="white-space:nowrap">(✯ ◡ ✯)</span>' },
  { icon:'💬', val:'29 522', label:'сообщений', story:'Среднее — одно сообщение каждые 8 минут. Спим не сильно долго, да (－ω－) zzZ ' },
  { icon:'📸', val:'2 324', label:'вложений', story:'Большинство из них — мои фотокарточки. Спасибо, что всегда говоришь мне комплименты ヽ(♡‿♡)ノ' },
  { icon:'⏰', val:'5 дней', label:'самый долгий звонок', story:'Мы собирались «посидеть недолго как обычно». В итоге я заставляла тебя держать звонок до последнего (◡ ‿ ◡ .)' },
  { icon:'🌙', val:'141', label:'пожеланий сладких снов', story:'Наибольшее количество раз за день — 5, а наибольший стрик — 11. Надо срочно исправлять! ヾ(`ヘ´)ﾉﾞ' },
  { icon:'😂', val:'∞', label:'тиктоков скинуто', story:'Счётчик переполнился, его сжёг наш огонёк! Зато он стабильно растёт, ему уже 92 годика ,; (ง 🔥 ﾛ 🔥 )ง ;,' },
  { icon:'💌', val:'414', label:'признаний в любви', story:'Мы говорим это каждый день, и это делает нашу связь особенной (◍•ᴗ•◍)' },
  { icon:'🎮', val:'360', label:'вместе наигранных часов', story:'Количество различных игр — 13 (моя любимая пятница, кстати). Вперёд к нашей первой сотне, юху! ☆*:.｡.o(≧▽≦)o.｡.:*☆' },
  { icon:'💦', val:'17:53', label:'длительность самого длинного хорни видео', story:'Несмотря ни на что я всё ещё очень возбуждаюсь с тебя и обожаю возбуждать тебя (⁄ ⁄>⁄ ▽ ⁄<⁄ ⁄) ' },
  { icon:'🎤', val:'446', label:'голосовых сообщений', story:'Твой голос — мой любимый трек. Даже когда ты просто зеваешь (─‿‿─)♡' }
];

const TIMELINE = [
  { date:'месяц 1 · 7 июня', icon:'🌱', title:'Первое сообщение', desc:'Тогда ты смешно меня заскринил. Потом тебя стали умилять мои смешные рожицы)' },
  { date:'месяц 1 · 26 июня', icon:'🎙️', title:'Первый войс', desc:'25 секунд моих стонов и намёков ^-^' },
  { date:'месяц 1 · 27 июня', icon:'📞', title:'Первый звонок в лс', desc:'Он продлился аж 12 часов! Именно совместное засыпание стало нашей фишкой :З' },
  { date:'месяц 1 · 27 июня', icon:'🎮', title:'Первая совместная игра', desc:"Это был Don't Starve Together. Те самые сладкие байты и пьяный угар с побитым оленем ;-;" },
  { date:'месяц 2 · 2 июля', icon:'💌', title:'Первый стих', desc:'"Хочу кричать, хочу визжать, хочу до ужаса познать тебя. Я влюблена до дрожи, и кружится моя дурная голова..."' },
  { date:'месяц 2 · 3 июля', icon:'❤️', title:'Начало отношений', desc:'Моё дыхание и сердцебиение можно было почуять за версту <span style="white-space:nowrap">>.<</span>' },
  { date:'месяц 2 · 3 июля', icon:'🫂', title:'Первая парная аватарка', desc:'Я стала первой девушкой, забравшей у тебя аватарочную девственность! >:З' },
  { date:'месяц 2 · 20 июля', icon:'🌃', title:'Первое свидание', desc:'Мои первые в жизни красивейшие лилии) И роллы, которыми я питалась ещё несколько дней xd' },
  { date:'месяц 3 · 3 августа', icon:'👩‍❤️‍💋‍👨', title:'Первый месяц отношений', desc:'Это был самый милый момент за всю игру в майнкрафт !!! очинь милые совместные подарочки' },
  { date:'месяц 3 · 14 августа', icon:'🎁', title:'Первые цветы без повода', desc:'(И чоколатке) Нежнейшие хризантемы от милейшего мальчика ^^' },
  { date:'месяц 4 · 7 сентября', icon:'🪪', title:'Первые попытки сблизиться', desc:'В этот день я подала документы на загранник и мы стали на шаг ближе к мечте!' },
  { date:'месяц 4 · 30 сентября', icon:'🤧', title:'Первая болезнь', desc:'Я валялась с температурой, а ты подбадривал меня и развлекал фильмами)) Делай так почаще!' },
  { date:'месяц 5 · 7 октября', icon:'🍂', title:'Первая игра, спасшая наши отношения', desc:'Ты поддавался мне в мини-играх, пока я влюблённо на тебя засматривалась ♡ (МОЛОТОЧЕК БУМБУМ ХИХИ)' },
  { date:'месяц 5 · 19 октября', icon:'😽', title:'Первый кружочек с проснутия', desc:'С того дня я начала ежедневно тебя ими спонсировать. Правда, стрик продлился недолго' },
  { date:'месяц 6 · 4 ноября', icon:'👠', title:'Впервые доверила контакты подружек', desc:'Моё самое драгоценное сокровище — контакты моих близких ;) Не стесняйся просить советов!' },
  { date:'месяц 6 · 15 ноября', icon:'💞', title:'На грани...', desc:'Не все воспоминания обязаны быть хорошими. Но мы справились, и после того случая любим друг дружку (не)чуточку сильнее ❤︎❤︎' },
  { date:'месяц 7 · 2 декабря', icon:'😭', title:'Доверие', desc:'После тех пролитых тобой слёз ты осознал - я не сбегу. Я люблю тебя любым и очень ценю твою искренность <З' },
  { date:'месяц 8 · 3 января', icon:'💜', title:'Сейчас', desc:'Полгода. Апдейт «мы 1.0» вышел стабильным. Планы — DLC на всю жизнь' },
];

const EASTER_FACT = 'Мемный факт: расстояние между нами измеряется не километрами, а количеством «скучаю» за день.';

const STAT_ICONS = {
  voice: `<svg viewBox="0 0 24 24"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2" y="12" width="4" height="7" rx="1"/><rect x="18" y="12" width="4" height="7" rx="1"/></svg>`,
  msg:   `<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4V5z"/></svg>`,
  media: `<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="13" rx="2"/><circle cx="12" cy="12.5" r="3"/><path d="M8 6l1.5-2h5L16 6"/></svg>`,
  call:  `<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M5 4l3-2M19 4l-3-2"/></svg>`,
  sleep: `<svg viewBox="0 0 24 24"><path d="M20 15.5A8.5 8.5 0 0 1 8.5 4a8.5 8.5 0 1 0 11.5 11.5z"/></svg>`,
  tt:    `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 14c1.2 2 6.8 2 8 0M9 10h.01M15 10h.01"/></svg>`,
  love:  `<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.8-9.5-10A5.3 5.3 0 0 1 12 6.2 5.3 5.3 0 0 1 21.5 10c-2 5.2-9.5 10-9.5 10z"/></svg>`,
  game:  `<svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="11" rx="4"/><path d="M7 12.5h4M9 10.5v4M16 11.5h.01M18 13.5h.01"/></svg>`,
  video: `<svg viewBox="0 0 24 24"><path d="M12 3c4 5.5 7 9.2 7 12.5a7 7 0 0 1-14 0C5 12.2 8 8.5 12 3z"/></svg>`,
  audio: `<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/></svg>`,
};

const STAT_KEY_MAP = ['voice','msg','media','call','sleep','tt','love','game','video','audio'];

// --- рендер плашек ---
const grid = document.getElementById('statGrid');
grid.innerHTML = '';
STATS.forEach((s, idx) => {
  const key = STAT_KEY_MAP[idx] || 'msg';
  const el = document.createElement('div');
  el.className = 'stat-card';
  el.innerHTML = `
    <div class="stat-card-inner">
      <div class="stat-card-top">
        <div class="stat-glyph">${STAT_ICONS[key]}</div>
        <span class="stat-tag">${idx === 5 ? 'MAX' : 'LOG'}</span>
      </div>
      <div class="stat-val">${s.val}</div>
      <div class="stat-label">${s.label}</div>
      <div class="stat-hint">открыть запись →</div>
    </div>`;
el.onclick = () => {
  const art = STAT_ASCII_ARTS[idx] || STAT_ASCII_ARTS[0];
  const ov = showModal(
    `${s.label}`,
    `
      <p class="stat-modal-story">${s.story}</p>
      <div class="stat-modal-meta mono">stat: <b>${s.val}</b></div>
      <pre class="stat-ascii-art" aria-hidden="true">${art}</pre>
    `
  );
  ov.querySelector('.modal')?.classList.add('stat-modal');
};
  grid.appendChild(el);
});

// --- рендер таймлайна ---
const tl = document.getElementById('timeline');
tl.innerHTML = '';
TIMELINE.forEach(ev => {
  const n = document.createElement('div');
  n.className = 'tl-node';
  n.innerHTML = `<div class="tl-dot"></div>
    <div class="tl-card">
      <div class="tl-date">${ev.date}</div>
      <div class="tl-title">${ev.title}</div>
      <div class="tl-desc">${ev.desc}</div>
    </div>`;
  tl.appendChild(n);
});

const tlScroll = document.getElementById('timelineScroll');
const trainSlider = document.getElementById('trainSlider');
let swipeTimer = null;
let trainFadeTimer = null;

/* ---------- звук колёс поезда (audio/train.mp3, с 3-й сек) ---------- */
const trainSound = new Audio('../audio/train.mp3');
trainSound.loop = true;
trainSound.volume = 0.5;

function startTrainSound(){
  if (LS.get(MUTE_KEY, false)) return;
  try{
    if (!trainSound._started){
      trainSound._started = true;
    }
    if (trainFadeTimer){
      clearTimeout(trainFadeTimer);
      trainFadeTimer = null;
    }
    if (trainSound.paused){
      trainSound.volume = 0.5;
      trainSound.play().catch(() => {});
    }
  }catch(e){}
}

function fadeOutTrainSound(duration = 1200){
  // плавно понижаем громкость до 0 за duration мс, потом pause
  const startVol = trainSound.volume;
  const start = performance.now();
  function step(t){
    const k = Math.min(1, (t - start) / duration);
    trainSound.volume = Math.max(0, startVol * (1 - k));
    if (k < 1){
      requestAnimationFrame(step);
    } else {
      trainSound.pause();
      trainSound.volume = 0.5; // вернём громкость для следующего запуска
    }
  }
  requestAnimationFrame(step);
}

function scheduleStopTrainSound(){
  // ждём 5 секунд после последнего движения, потом плавно гасим
  if (trainFadeTimer) clearTimeout(trainFadeTimer);
  trainFadeTimer = setTimeout(() => {
    trainFadeTimer = null;
    fadeOutTrainSound(1200);
  }, 3000);
}

if (tlScroll && trainSlider){
  trainSlider.addEventListener('input', () => {
    startTrainSound();
    scheduleStopTrainSound();

    const maxScroll = tlScroll.scrollWidth - tlScroll.clientWidth;
    tlScroll.scrollLeft = (trainSlider.value / 100) * maxScroll;
  });

  tlScroll.addEventListener('scroll', () => {
    const maxScroll = tlScroll.scrollWidth - tlScroll.clientWidth;
    if (maxScroll > 0){
      trainSlider.value = String((tlScroll.scrollLeft / maxScroll) * 100);
    }
  });
}

// --- пасхалка ---
document.getElementById('easter').onclick = () => {
  unlockAch('easter_stats');
  showModal('🛰️ Спутник перехватил сигнал', `<p>${EASTER_FACT}</p>`);
};
