/* ============================================================
   main.js — общая логика: счётчик, достижения, рулетка, звук
   МЕНЯТЬ ТУТ:
     START_DATE  — дата начала отношений (одна константа!)
     MEMORIES    — список воспоминаний для рулетки
     ACH_LIST    — список всех достижений
   ============================================================ */

// === ДАТА НАЧАЛА ОТНОШЕНИЙ ===
const START_DATE = new Date('2026-07-03T00:00:00');

// === ВОСПОМИНАНИЯ ДЛЯ РУЛЕТКИ ===
// short — краткое описание для сектора колеса
// caption — полное описание для окна воспоминания
const MEMORIES = [
  { img: 'img/roulet/fox.png', emoji: '🦊', short: 'Прозвище', caption: 'Впервые ты назвал меня "лисичка" после кисы и это закрепилось :р' },
  { img: 'img/roulet/China.png', emoji: '💃', short: 'Китай', caption: 'Уже много грезим о поездке в Китай, это напоминание на будущее, что всё получится!' },
  { img: 'img/roulet/call.png', emoji: '📱', short: 'Звонок', caption: 'Однажды я позвонила тебе пока ехала с учебы и это было мило) теперь ты хочешь чтобы я звонила тебе даже когда иду писять' },
  { img: 'img/roulet/sleep.png', emoji: '🌙', short: 'Заснутие', caption: 'Фан-факт: мой голос работает как снотворное на тебя, а твой для меня — как будильник' },
  { img: 'img/roulet/games.png', emoji: '🎮', short: 'Непройдёныши', caption: 'Мы очень любим забрасывать игры на пол пути... когда-то мы их закончим, обязательно...' },
  { img: 'img/roulet/meow.png', emoji: '😻', short: 'Мяу', caption: 'я внедрила привычку мяукать в твою жизнь >:З (и сама теперь мяукаю даже не с тобой...)' },
];

// === ДОСТИЖЕНИЯ ===
const ACH_LIST = {
  // Зоны
  zone_stats:      ['Аналитик',             'Заглянул в статистику'],
  zone_warframe:   ['Космический архивариус','Открыл Warframe-архив'],
  zone_factory:    ['Смена закрыта',        'Разобрался с заводом'],
  zone_bugfix:     ['Сеньор-пофиксер',      'Починил все баги'],
  zone_minecraft:  ['Строитель',            'Собрал дом'],
  
  // Майнкрафт
  first_block:     ['Первый блок',          'Поставил первый блок'],
  half_house:      ['Половина',             'Дом наполовину готов'],
  
  // Фабрика
  fac_gears:       ['Шестерёнчатый',        'Построил цех шестерёнок'],
  fac_bolts:       ['Болтовой мастер',      'Построил цех болтов'],
  fac_sparks:      ['Искра',                'Построил генератор искр'],
  factory_master:  ['Колбо-синтезатор',     'Создал 8 колб любви в реакторе'],
  
  // Рулетка и финал
  roulette:        ['Гэмблер',              'Крутанул рулетку воспоминаний'],
  secret_word:     ['Взломщик сердец',      'Угадал секретное слово'],
  
  // Пасхалки
  easter_stats:    ['Любопытный',           'Нашёл пасхалку в статистике'],
  easter_warframe: ['Скрытая орбита',       'Нашёл пасхалку на звёздной карте'],
  easter_factory:  ['Логистика',            'Нашёл пасхалку на заводе'],
  easter_bugfix:   ['Жук-путешественник',   'Нашёл пасхалку в терминале'],
  easter_minecraft:['Курица на крыше',      'Нашёл пасхалку в майнкрафте'],
  easter_meow:     ['Мяуватит!',            'Ты меня уже затискал!'],
};

/* ---------- хранилище ---------- */
const LS = {
  get(k, d){ try{ return JSON.parse(localStorage.getItem(k)) ?? d }catch(e){ return d } },
  set(k, v){ localStorage.setItem(k, JSON.stringify(v)) },
};
const ZONES_KEY = 'ns_zones';
const DONE_KEY  = 'ns_done';
const ACH_KEY   = 'ns_ach';
const MUTE_KEY  = 'ns_muted';
const SEEN_MEM_KEY = 'ns_seen_memories';

function markZoneVisited(zone){
  const z = LS.get(ZONES_KEY, {}); z[zone] = true; LS.set(ZONES_KEY, z);
}
function completeZone(zone){
  const d = LS.get(DONE_KEY, {}); d[zone] = true; LS.set(DONE_KEY, d);
}
function zonesDoneCount(){
  const d = LS.get(DONE_KEY, {});
  return ['factory','bugfix','minecraft'].filter(z => d[z]).length
       + ['stats','warframe'].filter(z => LS.get(ZONES_KEY,{})[z]).length;
}
function isFinaleOpen(){
  const d = LS.get(DONE_KEY, {});
  return d.factory && d.bugfix && d.minecraft && LS.get(ZONES_KEY,{}).stats && LS.get(ZONES_KEY,{}).warframe;
}

/* ---------- достижения ---------- */
function unlockAch(id){
  const list = LS.get(ACH_KEY, []);
  if (list.includes(id)) return false;
  list.push(id); LS.set(ACH_KEY, list);
  const [title, desc] = ACH_LIST[id] || [id, ''];
  toast(`🏆 Достижение получено!<b>${title}</b>${desc}`);
  playClick(1200);
  if (typeof updateAchCounter === 'function') updateAchCounter();
  return true;
}
function toast(html){
  let t = document.getElementById('toast');
  if (!t){ t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
  t.innerHTML = html; t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 3800);
}

/* ---------- звук клика ---------- */
let audioCtx = null;
function playClick(freq = 880){
  if (LS.get(MUTE_KEY, false)) return;
  try{
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = 'square'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.05, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + 0.12);
  }catch(e){}
}
/* ---------- дополнительные звуки ---------- */
function playTone(freq, dur = 0.12, type = 'sine', vol = 0.05){
  if (LS.get(MUTE_KEY, false)) return;
  try{
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + dur);
  }catch(e){}
}

function playSuccess(){
  [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => playTone(f, 0.18, 'triangle', 0.06), i * 90));
}

function playHover(){
  playTone(1320, 0.05, 'sine', 0.025);
}

function playHoverSoft(){
  playTone(880, 0.04, 'sine', 0.02);
}

/* ---------- паровоз: короткий гудок + пых ---------- */
function playSwipe(){
  if (LS.get(MUTE_KEY, false)) return;
  try{
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const now = audioCtx.currentTime;

    // 1) Гудок — два тона (малая терция), как у паровоза
    const freqs = [440, 523]; // ля + до — «ду-ду»
    freqs.forEach((f, i) => {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(f * 0.96, now);
      o.frequency.linearRampToValueAtTime(f, now + 0.05);
      o.frequency.linearRampToValueAtTime(f * 0.98, now + 0.28);

      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.04, now + 0.02);
      g.gain.setValueAtTime(0.04, now + 0.22);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);

      o.connect(g); g.connect(audioCtx.destination);
      o.start(now + i * 0.01);
      o.stop(now + 0.35);
    });

    // 2) «Пфф» — короткий пар
    const noiseBuf = audioCtx.createBuffer(1, Math.floor(audioCtx.sampleRate * 0.18), audioCtx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let j = 0; j < data.length; j++){
      data[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / data.length, 2);
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = noiseBuf;
    const bp = audioCtx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1200;
    bp.Q.value = 0.9;
    const ng = audioCtx.createGain();
    ng.gain.setValueAtTime(0.0001, now);
    ng.gain.exponentialRampToValueAtTime(0.03, now + 0.01);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    noise.connect(bp); bp.connect(ng); ng.connect(audioCtx.destination);
    noise.start(now);
    noise.stop(now + 0.2);
  }catch(e){}
}

function playOpen(){
  playTone(520, 0.08, 'sine', 0.04);
  setTimeout(() => playTone(780, 0.08, 'sine', 0.04), 60);
}

function playError(){
  playTone(180, 0.14, 'sawtooth', 0.05);
  setTimeout(() => playTone(120, 0.18, 'sawtooth', 0.05), 90);
}

function playMeow(){
  // «мяу» через два тона: восходящий + нисходящий
  playTone(620, 0.14, 'sine', 0.05);
  setTimeout(() => playTone(820, 0.12, 'sine', 0.05), 80);
  setTimeout(() => playTone(680, 0.16, 'sine', 0.045), 170);
}
function toggleMute(){
  LS.set(MUTE_KEY, !LS.get(MUTE_KEY, false));
  updateMuteBtn(); return LS.get(MUTE_KEY, false);
}
function updateMuteBtn(){
  const b = document.getElementById('muteBtn');
  if (b) b.textContent = LS.get(MUTE_KEY, false) ? '🔇 звук выкл' : '🔊 звук';
}

/* ---------- модалки ---------- */
function showModal(title, html, overlayId = 'overlay'){
  const prev = document.getElementById(overlayId);
  if (prev) prev.remove();
  const ov = document.createElement('div');
  ov.className = 'overlay';
  ov.id = overlayId;
  if (overlayId === 'memDetailOverlay') ov.style.zIndex = '130';
  ov.innerHTML = `<div class="modal-wrap"><div class="modal">
      <button class="close-x" type="button">✕</button>
      <h3>${title}</h3>${html}</div></div>`;
  ov.querySelector('.close-x').onclick = () => ov.remove();
  ov.addEventListener('click', e => { if (e.target === ov) ov.remove(); });
  document.body.appendChild(ov);
  playOpen();
  return ov;
}
function closeModal(){
  const ov = document.getElementById('overlay');
  if (ov) ov.remove();
}

/* ---------- отдельная зона «Случайные воспоминания» (колесо рулетки) ---------- */
let wheelAngle = 0;
let wheelSpinning = false;
let spinStreak = 0;
let luckBoost = false;
const RECENT_MEM_KEY = 'ns_recent_memories';
const SLOT_SYMBOLS = ['💋', '❄️', '🎰', '✨'];
const SLOT_PERKS = [
  { symbol: '💋', text: 'Джекпот: фотокарточка с поцелуем 💋' },
  { symbol: '❄️', text: 'Зимний бонус: тёплые виртуальные обнимашки без очереди ❄️' },
  { symbol: '🎰', text: 'Счастливый спин: право выбрать следующий фильм или игру 🎰' },
  { symbol: '✨', text: 'Искра удачи: +100 к настроению на весь вечер ✨' },
];

function getSeenMemories(){
  const raw = LS.get(SEEN_MEM_KEY, []);
  return raw.filter(i => Number.isInteger(i) && i >= 0 && i < MEMORIES.length);
}

function getRecentMemories(){
  const raw = LS.get(RECENT_MEM_KEY, []);
  return raw.filter(i => Number.isInteger(i) && i >= 0 && i < MEMORIES.length);
}

function pushRecentMemory(idx){
  const list = getRecentMemories().filter(x => x !== idx);
  list.unshift(idx);
  LS.set(RECENT_MEM_KEY, list.slice(0, 6));
}

function buildWheelSvg(seenSet){
  const n = MEMORIES.length;
  const step = 360 / n;
  const r = 148;
  const cx = 160, cy = 160;
  let paths = '';

  for (let i = 0; i < n; i++){
    const startDeg = i * step - 90;
    const endDeg = startDeg + step;
    const a1 = (startDeg * Math.PI) / 180;
    const a2 = (endDeg * Math.PI) / 180;
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2);
    const y2 = cy + r * Math.sin(a2);
    const largeArc = step > 180 ? 1 : 0;
    const opened = seenSet.has(i);
    const baseFill = opened ? (i % 2 === 0 ? '#1d2d42' : '#2b1c3b') : '#151b24';
    const stroke = opened ? 'rgba(0,229,255,.55)' : 'rgba(255,45,149,.25)';

    const midDeg = startDeg + step / 2;
    const midRad = (midDeg * Math.PI) / 180;
    const tx = cx + r * 0.62 * Math.cos(midRad);
    const ty = cy + r * 0.62 * Math.sin(midRad);
    const label = opened ? (MEMORIES[i].short || `Воспоминание ${i + 1}`) : '•';

    paths += `
      <g>
        <path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z"
              fill="${baseFill}" stroke="${stroke}" stroke-width="1.5"/>
        <path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z"
              fill="url(#sectorHatch)" opacity="0.55"/>
        <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}"
              text-anchor="middle" dominant-baseline="middle"
              transform="rotate(${(midDeg + 90).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)})"
              fill="${opened ? '#f0f6fc' : '#7d8590'}"
              font-family="var(--mono)" font-size="${opened ? '14' : '14'}">${escapeSvgText(label)}</text>
      </g>`;
  }

  return `
    <svg viewBox="0 0 320 320" class="roulette-wheel-svg">
      <defs>
        <pattern id="sectorHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(255,255,255,0.06)" stroke-width="1.5"/>
          <circle cx="4" cy="4" r="0.7" fill="rgba(255,45,149,0.14)"/>
        </pattern>
        <radialGradient id="wheelRimShade" cx="50%" cy="50%" r="50%">
          <stop offset="68%" stop-color="rgba(0,0,0,0)"/>
          <stop offset="100%" stop-color="rgba(5,8,14,0.48)"/>
        </radialGradient>
      </defs>
      ${paths}
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#wheelRimShade)" pointer-events="none"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(255,45,149,.45)" stroke-width="2" pointer-events="none"/>
      <circle cx="${cx}" cy="${cy}" r="18" fill="#0d1117" stroke="var(--cyan)" stroke-width="2" pointer-events="none"/>
      <circle cx="${cx}" cy="${cy}" r="6" fill="var(--pink)" pointer-events="none"/>
    </svg>`;
}

function escapeSvgText(str){
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function openMemoryDetail(idx){
  const m = MEMORIES[idx];
  const pic = m.img
    ? `<img src="${m.img}" style="width:100%;border-radius:10px;margin-bottom:12px">`
    : `<div style="height:130px;border-radius:10px;margin-bottom:12px;display:flex;align-items:center;justify-content:center;font-size:3.2rem;background:linear-gradient(135deg,rgba(255,45,149,.22),rgba(0,229,255,.22))">${m.emoji}</div>`;

  const ov = showModal(
    `${m.emoji} ${m.short || 'Воспоминание'}`,
    `${pic}<p>${m.caption}</p><div style="text-align:right;margin-top:18px"><button class="btn small" id="closeMemDetailBtn" type="button">закрыть и крутить дальше</button></div>`,
    'memDetailOverlay'
  );
  ov.querySelector('#closeMemDetailBtn').onclick = () => ov.remove();
}

function renderSnowflakes(container){
  const flakes = ['❄', '✦', '·', '❅'];
  for (let i = 0; i < 28; i++){
    const s = document.createElement('span');
    s.className = 'roulette-flake';
    s.textContent = flakes[i % flakes.length];
    s.style.left = (Math.random() * 100) + '%';
    s.style.fontSize = (0.7 + Math.random() * 0.75) + 'rem';
    s.style.opacity = (0.2 + Math.random() * 0.42).toFixed(2);
    s.style.animationDuration = (7 + Math.random() * 8) + 's';
    s.style.animationDelay = (-Math.random() * 10) + 's';
    container.appendChild(s);
  }
}

function renderRecentDropsHtml(){
  const recent = getRecentMemories();
  if (!recent.length){
    return `<p class="mono" style="color:var(--dim);font-size:.76rem">пока пусто — крутани колесо, чтобы поймать дроп</p>`;
  }
  return recent.map(idx => {
    const m = MEMORIES[idx];
    return `<button class="recent-drop-item" type="button" data-mem-idx="${idx}">
      <span>${m.emoji}</span>
      <span class="mono">${escapeSvgText(m.short || 'Воспоминание')}</span>
    </button>`;
  }).join('');
}

function attachRecentDropHandlers(screen){
  screen.querySelectorAll('.recent-drop-item').forEach(btn => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.memIdx);
      if (!Number.isNaN(idx) && MEMORIES[idx]){
        playClick(860);
        openMemoryDetail(idx);
      }
    };
  });
}

function renderRouletteScreen(){
  closeModal();
  const seen = new Set(getSeenMemories());
  const remaining = MEMORIES.map((_, idx) => idx).filter(idx => !seen.has(idx));
  const allDone = remaining.length === 0;

  const screen = document.createElement('div');
  screen.className = 'roulette-screen';
  screen.id = 'rouletteScreen';
  screen.innerHTML = `
    <div class="roulette-bg-kisses" aria-hidden="true"></div>
    <div class="roulette-snow" id="rouletteSnow" aria-hidden="true"></div>
    <div class="roulette-garland" aria-hidden="true">
      <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
    </div>

    <div class="roulette-top">
      <h2 class="mono">🎰 Случайные воспоминания</h2>
      <button class="btn cyan small" id="exitRouletteBtn" type="button">← назад</button>
    </div>

    <div class="roulette-note mono">поцелуйчики на удачу 💋</div>

    <div class="roulette-layout">
      <aside class="side-panel ticket mono">
        <div class="ticket-head">
          <span class="ticket-serial">№ 0001</span>
          <span class="ticket-title">🎲 Счётчик удачи</span>
        </div>
        <div class="ticket-perf" aria-hidden="true"></div>
        <div class="luck-stat"><span>серия спинов:</span><b id="spinStreakVal">${spinStreak}</b></div>
        <div class="luck-stat"><span>шанс поцелуя:</span><b id="kissChanceVal">${luckBoost ? '99%' : '67%'}</b></div>
        <button class="btn cyan small" id="boostLuckBtn" type="button" style="width:100%;margin-top:10px">
          ${luckBoost ? '✨ буст активен' : '💋 зарядить поцелуй'}
        </button>
        <div class="ticket-foot mono">valid all night · <span>kiss</span></div>
      </aside>

      <div class="roulette-center">
        <div class="roulette-stage">
          <div class="roulette-pointer">▼</div>
          <div class="roulette-wheel-wrap" id="wheelWrap" style="transform:rotate(${wheelAngle}deg)">
            ${buildWheelSvg(seen)}
          </div>
        </div>

        <div class="roulette-controls">
          <div class="spin-cta-wrap ${allDone ? 'all-done' : ''}" id="spinCtaWrap">
            ${allDone ? '<div class="fireworks-layer" aria-hidden="true"></div>' : ''}
            <button class="btn ${allDone ? 'done-banner-btn' : ''}" id="spinWheelBtn" type="button" ${allDone ? 'disabled' : ''}>
              ${allDone ? 'все воспоминания открыты' : 'крутить рулетку'}
            </button>
          </div>
        </div>
      </div>

      <aside class="side-panel ticket ticket-cyan mono">
        <div class="ticket-head">
          <span class="ticket-serial">№ 0002</span>
          <span class="ticket-title">🃏 Последние дропы</span>
        </div>
        <div class="ticket-perf" aria-hidden="true"></div>
        <div class="recent-drops-list" id="recentDropsList">
          ${renderRecentDropsHtml()}
        </div>
        <div class="ticket-foot mono">lucky drops · <span>recent</span></div>
      </aside>
    </div>

    <section class="mini-slot-box ticket ticket-pink mono">
      <div class="ticket-head">
        <span class="ticket-serial">№ 0003</span>
        <span class="ticket-title">🍒 Мини-слот удачи</span>
      </div>
      <div class="ticket-perf" aria-hidden="true"></div>
      <div class="mini-slot-header">
        <span></span>
        <button class="btn cyan small" id="pullSlotBtn" type="button">дёрнуть рычаг</button>
      </div>
      <div class="mini-slot-reels">
        <div class="slot-reel" id="slotR1">💋</div>
        <div class="slot-reel" id="slotR2">❄️</div>
        <div class="slot-reel" id="slotR3">🎰</div>
      </div>
      <div class="mini-slot-result" id="slotResult">нажми «дёрнуть рычаг» — посмотрим, что принесёт удача</div>
      <div class="ticket-foot mono">scratch & win · <span>slot</span></div>
    </section>
  `;

  document.body.appendChild(screen);
  renderSnowflakes(screen.querySelector('#rouletteSnow'));
  attachRecentDropHandlers(screen);
  playClick(760);

  screen.querySelector('#exitRouletteBtn').onclick = () => {
    if (wheelSpinning) return;
    screen.remove();
    playClick(520);
  };

  const boostBtn = screen.querySelector('#boostLuckBtn');
  boostBtn.onclick = () => {
    luckBoost = !luckBoost;
    playClick(luckBoost ? 1240 : 640);
    boostBtn.textContent = luckBoost ? '✨ буст активен' : '💋 зарядить поцелуй';
    const chanceEl = screen.querySelector('#kissChanceVal');
    if (chanceEl) chanceEl.textContent = luckBoost ? '99%' : '68%';
    if (luckBoost){
      toast('<b>💋 Заряд удачи</b>поцелуйчики добавили везения на спин!');
    }
  };

  const pullSlotBtn = screen.querySelector('#pullSlotBtn');
  const slotResult = screen.querySelector('#slotResult');
  pullSlotBtn.onclick = () => {
    playClick(920);
    pullSlotBtn.disabled = true;
    const r1 = screen.querySelector('#slotR1');
    const r2 = screen.querySelector('#slotR2');
    const r3 = screen.querySelector('#slotR3');
    let ticks = 0;
    const timer = setInterval(() => {
      ticks++;
      r1.textContent = SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)];
      r2.textContent = SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)];
      r3.textContent = SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)];
      if (ticks >= 10){
        clearInterval(timer);
        const match = luckBoost || Math.random() < 0.55;
        const pick = SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)];
        if (match){
          r1.textContent = pick;
          r2.textContent = pick;
          r3.textContent = pick;
          const perkObj = SLOT_PERKS.find(p => p.symbol === pick) || SLOT_PERKS[0];
          slotResult.textContent = perkObj.text;
          playClick(1480);
        } else {
          r1.textContent = '💋';
          r2.textContent = '❄️';
          r3.textContent = '✨';
          slotResult.textContent = 'почти джекпот! заряди поцелуй слева и попробуй ещё раз 💋';
          playClick(620);
        }
        pullSlotBtn.disabled = false;
      }
    }, 75);
  };

  const spinBtn = screen.querySelector('#spinWheelBtn');
  if (!allDone && spinBtn){
    spinBtn.onclick = () => {
      if (wheelSpinning) return;
      const curSeen = new Set(getSeenMemories());
      const pool = MEMORIES.map((_, idx) => idx).filter(idx => !curSeen.has(idx));
      if (!pool.length) return;

      wheelSpinning = true;
      spinBtn.disabled = true;
      spinStreak++;
      const streakEl = screen.querySelector('#spinStreakVal');
      if (streakEl) streakEl.textContent = spinStreak;

      unlockAch('roulette');

      const chosenIdx = pool[Math.floor(Math.random() * pool.length)];
      const n = MEMORIES.length;
      const step = 360 / n;
      const centerOfChosen = chosenIdx * step + step / 2;
      const targetMod = (360 - (centerOfChosen % 360)) % 360;
      const currentMod = ((wheelAngle % 360) + 360) % 360;
      const extraTurns = luckBoost ? 7 : 5;
      const delta = ((targetMod - currentMod) + 360) % 360 + 360 * extraTurns;
      wheelAngle += delta;

      const wrap = screen.querySelector('#wheelWrap');
      wrap.style.transition = 'transform 3.2s cubic-bezier(0.16, 1, 0.3, 1)';
      wrap.style.transform = `rotate(${wheelAngle}deg)`;
      playClick(980);

      setTimeout(() => {
        curSeen.add(chosenIdx);
        LS.set(SEEN_MEM_KEY, [...curSeen]);
        pushRecentMemory(chosenIdx);

        wrap.style.transition = 'none';
        wrap.innerHTML = buildWheelSvg(curSeen);

        const recentBox = screen.querySelector('#recentDropsList');
        if (recentBox){
          recentBox.innerHTML = renderRecentDropsHtml();
          attachRecentDropHandlers(screen);
        }

        const stillLeft = MEMORIES.some((_, i) => !curSeen.has(i));
        if (!stillLeft){
          const ctaWrap = screen.querySelector('#spinCtaWrap');
          if (ctaWrap){
            ctaWrap.classList.add('all-done');
            ctaWrap.innerHTML = `
              <div class="fireworks-layer" aria-hidden="true"></div>
              <button class="btn done-banner-btn" id="spinWheelBtn" type="button" disabled>все воспоминания открыты</button>
            `;
          }
        } else {
          spinBtn.disabled = false;
        }
        wheelSpinning = false;
        openMemoryDetail(chosenIdx);
      }, 3250);
    };
  }
}

function spinRoulette(){
  renderRouletteScreen();
}

function openMemoryZone(){
  renderRouletteScreen();
}

function updateAchCounter(){
  const ac = document.getElementById('achCount');
  if (ac) ac.textContent = LS.get(ACH_KEY, []).length + '/' + Object.keys(ACH_LIST).length;
}

/* ---------- инициализация хаба ---------- */
function initHub(){
  const daysEl = document.getElementById('days');
  if (daysEl){
    const days = Math.max(1, Math.floor((Date.now() - START_DATE.getTime()) / 86400000));
    daysEl.textContent = days;
  }
  const up = document.getElementById('uptime');
  if (up){
    const s = Math.floor((Date.now() - START_DATE.getTime()) / 1000);
    up.textContent = `${Math.floor(s/86400)}d ${Math.floor(s%86400/3600)}h ${Math.floor(s%3600/60)}m ${s%60}s`;
    setInterval(() => {
      const s2 = Math.floor((Date.now() - START_DATE.getTime()) / 1000);
      up.textContent = `${Math.floor(s2/86400)}d ${Math.floor(s2%86400/3600)}h ${Math.floor(s2%3600/60)}m ${s2%60}s`;
    }, 1000);
  }

  const z = LS.get(ZONES_KEY, {}), d = LS.get(DONE_KEY, {});
  document.querySelectorAll('.zone-card').forEach(card => {
    const zone = card.dataset.zone;
    const st = card.querySelector('[data-status]');
    const isViewOnly = zone === 'stats' || zone === 'warframe';
    const done = zone === 'finale'
      ? isFinaleOpen()
      : (isViewOnly ? Boolean(z[zone]) : Boolean(d[zone]));

    if (done){ st.textContent = 'пройдено ✓'; st.className = 'zone-status done'; }
    else if (zone === 'finale'){
      st.textContent = '🔒 locked'; card.classList.add('locked');
      card.addEventListener('click', e => {
        e.preventDefault();
        showModal('🔒 Закрыто', `<p>Финал откроется, когда будут изучены все остальные разделы.<br><br>Прогресс: <b style="color:var(--cyan)">${zonesDoneCount()} / 5</b></p>`);
      });
    } else { st.textContent = 'открыто'; }
  });

  document.querySelectorAll('.zone-card, .stat-card, .fac-hub-card').forEach(el => {
    el.addEventListener('mouseenter', playHoverSoft);
  });
  document.querySelectorAll('.avatar').forEach(av => {
    av.addEventListener('click', playMeow);
    av.style.cursor = 'pointer';
  });

  updateAchCounter();

  const rb = document.getElementById('rouletteBtn');
  if (rb) rb.onclick = openMemoryZone;

  const ab = document.getElementById('achBtn');
  if (ab) ab.onclick = () => {
    const got = LS.get(ACH_KEY, []);
    const rows = Object.entries(ACH_LIST).map(([id,[t,ds]]) =>
      `<p style="margin:8px 0;font-size:.85rem">${got.includes(id) ? '🏆' : '🔒'} <b style="color:${got.includes(id)?'var(--cyan)':'var(--dim)'}">${t}</b> <span style="color:var(--dim)">— ${ds}</span></p>`).join('');
    showModal('🏆 Достижения', rows);
  };

  const mb = document.getElementById('muteBtn');
  if (mb){ mb.onclick = () => { toggleMute() ? null : playClick(); }; updateMuteBtn(); }

  /* ---------- пасхалка: мяу на аватаре + достижение за 10 кликов ---------- */
  const meowTexts = [
    'мяу', 'мяуу', 'мяу мяу', 'мррр', 'мяу-мяу-мяу', 'мурр', 'мяу ♡',
    'типа мяу', 'мяууууу', 'мур-мяу', 'мау', 'мяу-и-всё'
  ];
  let meowIdx = 0;
  let meowClicks = 0;
  const MEOW_ACH_KEY = 'ns_meow_clicks';

  document.querySelectorAll('.avatar').forEach(av => {
    av.style.cursor = 'pointer';
    av.addEventListener('click', () => {
      if (typeof playMeow === 'function') playMeow();

      const msg = meowTexts[meowIdx % meowTexts.length];
      meowIdx++;

      meowClicks = (LS.get(MEOW_ACH_KEY, 0) || 0) + 1;
      LS.set(MEOW_ACH_KEY, meowClicks);

      if (typeof toast === 'function'){
        toast(`<b>🐱 ${msg}</b>аватар ответил`);
      }

      av.animate([
        { transform: 'translateY(0) rotate(0)' },
        { transform: 'translateY(-6px) rotate(-6deg)' },
        { transform: 'translateY(0) rotate(0)' }
      ], { duration: 400, easing: 'ease-out' });

      // достижение на 10-м клике
      if (meowClicks === 10){
        unlockAch('easter_meow');
      }
    });
  });
}

/* ---------- глобальный снегопад на всех страницах ---------- */
function renderGlobalSnow(){
  if (document.getElementById('globalSnow')) return;
  const box = document.createElement('div');
  box.className = 'global-snow';
  box.id = 'globalSnow';
  box.setAttribute('aria-hidden', 'true');
  const flakes = ['❄', '✦', '·', '❅'];
  for (let i = 0; i < 22; i++){
    const s = document.createElement('span');
    s.className = 'global-flake';
    s.textContent = flakes[i % flakes.length];
    s.style.left = (Math.random() * 100) + '%';
    s.style.fontSize = (0.7 + Math.random() * 0.75) + 'rem';
    s.style.opacity = (0.2 + Math.random() * 0.42).toFixed(2);
    s.style.animationDuration = (7 + Math.random() * 8) + 's';
    s.style.animationDelay = (-Math.random() * 10) + 's';
    box.appendChild(s);
  }
  document.body.appendChild(box);
}

/* ---------- SVG-иконки зон (для заголовков страниц) ---------- */
const ZONE_ICONS = {
  stats: `<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>`,
  warframe: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-20 12 12)"/><circle cx="20" cy="7" r="1.2" fill="currentColor" stroke="none"/></svg>`,
  factory: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/></svg>`,
  bugfix: `<svg viewBox="0 0 24 24"><path d="M8 8a4 4 0 0 1 8 0v6a4 4 0 0 1-8 0V8z"/><path d="M4 10h4M16 10h4M4 14h4M16 14h4M6 6l2 2M18 6l-2 2M6 18l2-2M18 18l-2-2"/></svg>`,
  minecraft: `<svg viewBox="0 0 24 24"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/></svg>`,
  finale: `<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="13" rx="1.5"/><path d="M3 7l9 6 9-6"/><path d="M12 13.2l-1.6-1.6a1.3 1.3 0 0 1 1.6-2 1.3 1.3 0 0 1 1.6 2L12 13.2z" fill="currentColor" stroke="none"/></svg>`,
};

function applyZoneHeaderIcons(){
  document.querySelectorAll('.zone-header h1[data-zone-icon]').forEach(h1 => {
    const key = h1.dataset.zoneIcon;
    const svg = ZONE_ICONS[key];
    if (!svg) return;
    // убираем эмодзи в начале (если есть) — оставляем только текст
    h1.textContent = h1.textContent.replace(/^[\s\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]+/u, '').trim();
    const span = document.createElement('span');
    span.className = 'zone-icon';
    span.innerHTML = svg;
    h1.prepend(span);
  });
}

/* ---------- плавные переходы между страницами ---------- */
document.querySelectorAll('a[href]').forEach(a => {
  const href = a.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('http') || a.target === '_blank') return;
  a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // не мешаем открывать в новой вкладке
    e.preventDefault();
    document.body.classList.add('page-leaving');
    setTimeout(() => { window.location.href = href; }, 320);
  });
});

initHub();
renderGlobalSnow();
applyZoneHeaderIcons();