/* ============================================================
   warframe.js — звёздная карта планет + вертикальная лента полароидов 3x3
   МЕНЯТЬ ТУТ:
     NODES       — планеты на карте
     POLAROIDS   — карточки (stage = id планеты, hidden = размыт до тапа)
     EASTER_FACT — мемный факт
   ============================================================ */
markZoneVisited('warframe');
unlockAch('zone_warframe');

const NODES = [
  {
    id: 'meet', x: 85, y: 245, r: 22,
    name: 'Первая встреча',
    palette: ['#ff7eb6', '#8b3dff', '#2b1347'],
    ring: false, bands: true, craters: false
  },
  {
    id: 'voice', x: 215, y: 145, r: 24,
    name: 'Первый войс',
    palette: ['#5ce1e6', '#1b6ca8', '#0b2239'],
    ring: false, bands: false, craters: true
  },
  {
    id: 'screen', x: 345, y: 238, r: 26,
    name: 'Первый скрин',
    palette: ['#ffd166', '#f77f00', '#3d1c0a'],
    ring: true, bands: true, craters: false
  },
  {
    id: 'squad', x: 475, y: 122, r: 23,
    name: 'Первая катка в скваде',
    palette: ['#72efdd', '#48bfe3', '#122c34'],
    ring: false, bands: false, craters: true
  },
  {
    id: 'night', x: 605, y: 222, r: 27,
    name: 'Ночь до утра',
    palette: ['#c77dff', '#5a189a', '#1b0b2e'],
    ring: true, bands: true, craters: false
  },
  {
    id: 'status', x: 720, y: 112, r: 25,
    name: 'Статус: пара ❤',
    palette: ['#ff4d8d', '#c9184a', '#3b091d'],
    ring: false, bands: true, craters: true
  },
];

const POLAROIDS = [
  /* Первая встреча (9 карточек = 3x3) */
  { stage:'meet', hidden:false, emoji:'💬', cap:'«привет, го катку?» — история началась' },
  { stage:'meet', hidden:true,  emoji:'👀', cap:'первый мем, который ты скинула в лс' },
  { stage:'meet', hidden:false, emoji:'🌐', cap:'два разных экрана, а вайб совпал сразу' },
  { stage:'meet', hidden:true,  emoji:'✨', cap:'момент, когда поняли, что зависли' },
  { stage:'meet', hidden:false, emoji:'💌', cap:'первая переписка на повторе' },
  { stage:'meet', hidden:true,  emoji:'📡', cap:'сигнал поймали с первой секунды' },
  { stage:'meet', hidden:false, emoji:'🌙', cap:'вечер, который не захотелось закрывать' },
  { stage:'meet', hidden:true,  emoji:'😹', cap:'тут был смешной опечаток-мем' },
  { stage:'meet', hidden:false, emoji:'💫', cap:'старт нашего сервера вдвоём' },

  /* Первый войс (9 карточек = 3x3) */
  { stage:'voice', hidden:false, emoji:'🎙️', cap:'войс на 20 сек, переслушанный раз десять' },
  { stage:'voice', hidden:true,  emoji:'😳', cap:'лёгкое волнение в самом первом голосе' },
  { stage:'voice', hidden:false, emoji:'🎧', cap:'наушники надеты — мир снаружи выключен' },
  { stage:'voice', hidden:true,  emoji:'🔊', cap:'случайный смех, который попал в запись' },
  { stage:'voice', hidden:false, emoji:'📡', cap:'связь через сотни километров' },
  { stage:'voice', hidden:true,  emoji:'🎤', cap:'«а ты слышишь меня?» — слышу отлично' },
  { stage:'voice', hidden:false, emoji:'🫧', cap:'комфортная тишина в голосовом' },
  { stage:'voice', hidden:true,  emoji:'⚡', cap:'резкий приступ смеха посреди фразы' },
  { stage:'voice', hidden:false, emoji:'💙', cap:'голос, к которому быстро привык' },

  /* Первый скрин (9 карточек = 3x3) */
  { stage:'screen', hidden:false, emoji:'📸', cap:'скрин переписки №1. вещдок №1' },
  { stage:'screen', hidden:true,  emoji:'🎮', cap:'«глянь какой скин» — а я смотрел на тебя' },
  { stage:'screen', hidden:false, emoji:'🖼️', cap:'папка со скринами пошла в рост' },
  { stage:'screen', hidden:true,  emoji:'⭐', cap:'момент, улетевший в избранное' },
  { stage:'screen', hidden:false, emoji:'💾', cap:'цифровой трофей нашего общения' },
  { stage:'screen', hidden:true,  emoji:'📎', cap:'ещё один кадр из переписки' },
  { stage:'screen', hidden:false, emoji:'🖥️', cap:'показываем друг другу свой мир по ту сторону' },
  { stage:'screen', hidden:true,  emoji:'🔥', cap:'скрины, которые нельзя показывать посторонним' },
  { stage:'screen', hidden:false, emoji:'🗂️', cap:'архив маленьких сетевых побед' },

  /* Первая катка в скваде (9 карточек = 3x3) */
  { stage:'squad', hidden:false, emoji:'⚔️', cap:'первый совместный заход' },
  { stage:'squad', hidden:true,  emoji:'💀', cap:'весёлый фейл, который запомнился лучше победы' },
  { stage:'squad', hidden:false, emoji:'🛡️', cap:'прикрываем друг друга в каждой катке' },
  { stage:'squad', hidden:true,  emoji:'🏆', cap:'та самая игра «ещё одну и спать»' },
  { stage:'squad', hidden:false, emoji:'🎯', cap:'координация без лишних слов' },
  { stage:'squad', hidden:true,  emoji:'🤡', cap:'наши фирменные игровые приколы' },
  { stage:'squad', hidden:false, emoji:'🕹️', cap:'кооп-режим включён на максимум' },
  { stage:'squad', hidden:true,  emoji:'💥', cap:'хаос на экране и смех в войсе' },
  { stage:'squad', hidden:false, emoji:'🤝', cap:'лучший напарник в сети' },

  /* Ночь до утра (9 карточек = 3x3) */
  { stage:'night', hidden:false, emoji:'🌙', cap:'поздняя ночь в звонке' },
  { stage:'night', hidden:true,  emoji:'☕', cap:'«я вообще не хочу спать» *зевает*' },
  { stage:'night', hidden:false, emoji:'🌌', cap:'разговоры, когда в сети тихо и спокойно' },
  { stage:'night', hidden:true,  emoji:'🕰️', cap:'стрелки ушли за полночь незаметно' },
  { stage:'night', hidden:false, emoji:'🔋', cap:'заряжались друг другом сквозь экран' },
  { stage:'night', hidden:true,  emoji:'💤', cap:'сонные фразы перед отключением' },
  { stage:'night', hidden:false, emoji:'🕯️', cap:'особый ночной вайб на расстоянии' },
  { stage:'night', hidden:true,  emoji:'🌠', cap:'мечтали о встрече в реале' },
  { stage:'night', hidden:false, emoji:'☀️', cap:'встречали рассвет в разных чатах/окнах' },

  /* Статус: пара ❤ (9 карточек = 3x3) */
  { stage:'status', hidden:false, emoji:'❤️', cap:'день, когда всё стало официально' },
  { stage:'status', hidden:true,  emoji:'🎉', cap:'наш чат обрёл главный статус' },
  { stage:'status', hidden:false, emoji:'💍', cap:'мы вместе — и это лучший апдейт' },
  { stage:'status', hidden:true,  emoji:'💋', cap:'виртуальные поцелуйчики и тепло' },
  { stage:'status', hidden:false, emoji:'🚀', cap:'полгода в сети — полёт нормальный' },
  { stage:'status', hidden:true,  emoji:'🎁', cap:'маленький сервер для нас двоих' },
  { stage:'status', hidden:false, emoji:'🌍', cap:'расстояние — просто цифра на карте' },
  { stage:'status', hidden:true,  emoji:'✨', cap:'впереди ещё куча совместных глав' },
  { stage:'status', hidden:false, emoji:'💖', cap:'навсегда в одном скваде' },
];

const EASTER_FACT = 'Мемный факт: даже когда нас разделяют километры и экраны, пинг нашей симпатии всегда минимальный.';

let curStage = null, isWarping = false;
const svg = document.getElementById('starSvg');

function buildPlanetDefsAndBody(n, idx){
  const [cLight, cMid, cDark] = n.palette;
  const gradId = `pGrad_${n.id}`;
  const clipId = `pClip_${n.id}`;

  const defs = `
    <radialGradient id="${gradId}" cx="32%" cy="28%" r="70%">
      <stop offset="0%" stop-color="${cLight}"/>
      <stop offset="52%" stop-color="${cMid}"/>
      <stop offset="100%" stop-color="${cDark}"/>
    </radialGradient>
    <clipPath id="${clipId}">
      <circle cx="${n.x}" cy="${n.y}" r="${n.r}"/>
    </clipPath>
  `;

  let surface = '';
  if (n.bands){
    surface += `
      <g clip-path="url(#${clipId})" opacity="0.34">
        <ellipse cx="${n.x}" cy="${n.y - n.r * 0.35}" rx="${n.r * 1.25}" ry="${n.r * 0.24}"
                 fill="${cLight}" transform="rotate(-14 ${n.x} ${n.y})"/>
        <ellipse cx="${n.x}" cy="${n.y + n.r * 0.28}" rx="${n.r * 1.2}" ry="${n.r * 0.2}"
                 fill="${cDark}" transform="rotate(-14 ${n.x} ${n.y})"/>
      </g>
    `;
  }
  if (n.craters){
    surface += `
      <g clip-path="url(#${clipId})" opacity="0.28">
        <circle cx="${n.x - n.r * 0.35}" cy="${n.y - n.r * 0.1}" r="${n.r * 0.22}" fill="${cDark}"/>
        <circle cx="${n.x + n.r * 0.28}" cy="${n.y + n.r * 0.32}" r="${n.r * 0.16}" fill="${cDark}"/>
        <circle cx="${n.x + n.r * 0.12}" cy="${n.y - n.r * 0.42}" r="${n.r * 0.12}" fill="${cLight}"/>
      </g>
    `;
  }

  const backRing = n.ring
    ? `<ellipse cx="${n.x}" cy="${n.y}" rx="${n.r * 1.65}" ry="${n.r * 0.42}"
                fill="none" stroke="${cLight}" stroke-width="2.4" opacity="0.55"
                transform="rotate(-18 ${n.x} ${n.y})"/>`
    : '';

  const frontRing = n.ring
    ? `<path d="M ${(n.x - n.r * 1.55).toFixed(1)} ${(n.y + n.r * 0.45).toFixed(1)}
                A ${n.r * 1.65} ${n.r * 0.42} -18 0 0 ${(n.x + n.r * 1.55).toFixed(1)} ${(n.y - n.r * 0.45).toFixed(1)}"
             fill="none" stroke="${cLight}" stroke-width="2.6" opacity="0.82" pointer-events="none"/>`
    : '';

  return {
    defs,
    nodeHtml: `
      <g class="planet-node" data-id="${n.id}" data-idx="${idx}">
        <circle class="planet-orbit-halo" cx="${n.x}" cy="${n.y}" r="${n.r + 7}"
                fill="none" stroke="${cLight}" stroke-width="1.2" opacity="0.35"/>
        ${backRing}
        <circle class="planet-sphere" cx="${n.x}" cy="${n.y}" r="${n.r}"
                fill="url(#${gradId})" stroke="${cLight}" stroke-width="1.6"/>
        ${surface}
        ${frontRing}
        <text class="planet-label" x="${n.x}" y="${n.y - n.r - 12}">${n.name}</text>
      </g>
    `
  };
}

let allDefs = '';
let linesHtml = '';
let planetsHtml = '';

for (let i = 0; i < NODES.length - 1; i++){
  const a = NODES[i], b = NODES[i+1];
  linesHtml += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="rgba(139,148,158,.28)" stroke-width="1.8" stroke-dasharray="6 6"/>`;
}

NODES.forEach((n, idx) => {
  const built = buildPlanetDefsAndBody(n, idx);
  allDefs += built.defs;
  planetsHtml += built.nodeHtml;
});

let starsHtml = '';
for (let i = 0; i < 65; i++){
  starsHtml += `<circle cx="${(Math.random()*800).toFixed(1)}" cy="${(Math.random()*340).toFixed(1)}" r="${(Math.random()*1.4+.3).toFixed(2)}" fill="rgba(255,255,255,${(Math.random()*.5+.15).toFixed(2)})"/>`;
}

svg.innerHTML = `<defs>${allDefs}</defs>${starsHtml}${linesHtml}${planetsHtml}`;

function renderWall(){
  const wall = document.getElementById('wall');
  wall.innerHTML = '';
  const list = POLAROIDS.filter(p => p.stage === curStage);

  for (let row = 0; row < list.length; row += 3){
    const rowItems = list.slice(row, row + 3);
    const rowEl = document.createElement('div');
    rowEl.className = 'wf-ribbon-row';

    rowItems.forEach((p, i) => {
      if (p.revealed === undefined) p.revealed = false;

      const d = document.createElement('div');
      d.className = 'polaroid wf-grid-card' + (!p.revealed ? ' hidden-shot' : '');
      const tilts = ['-2deg', '1.2deg', '-1.4deg'];
      d.style.transform = `rotate(${tilts[(row + i) % tilts.length]})`;

      const pic = p.img
        ? `<img src="${p.img}" style="width:100%;height:230px;object-fit:cover;display:block;border-radius:2px">`
        : `<div class="ph">${p.emoji}</div>`;
      d.innerHTML = `<div class="tape"></div>${pic}<div class="cap">${p.cap}</div>`;

      if (!p.revealed){
        d.onclick = () => {
          d.classList.remove('hidden-shot');
          p.revealed = true;
          if (typeof playClick === 'function') playClick(1000);
        };
      }
      rowEl.appendChild(d);
    });

    wall.appendChild(rowEl);

    if (row + 3 < list.length){
      const ribbon = document.createElement('div');
      ribbon.className = 'neon-ribbon-divider' + ((row / 3) % 2 === 1 ? ' cyan-ribbon' : '');
      ribbon.setAttribute('aria-hidden', 'true');
      wall.appendChild(ribbon);
    }
  }
}

function travelToPlanet(id){
  if (isWarping) return;
  const node = NODES.find(n => n.id === id);
  if (!node) return;

  isWarping = true;
  if (typeof playClick === 'function') playClick(760);

  const mapBox = document.getElementById('starMapBox');
  const veil = document.getElementById('planetWarpVeil');
  const [cLight, cMid] = node.palette;

  const pctX = (node.x / 800) * 100;
  const pctY = (node.y / 340) * 100;
  if (svg){
    svg.style.transformOrigin = `${pctX}% ${pctY}%`;
    svg.classList.add('warping');
  }

  if (veil){
    veil.style.background = `radial-gradient(circle at ${pctX}% ${pctY}%, ${cLight}55 0%, ${cMid}33 38%, rgba(13,17,23,.92) 100%)`;
    veil.classList.add('active');
  }

  setTimeout(() => {
    curStage = id;
    if (mapBox){
      mapBox.style.display = 'none';
    }
    if (svg) svg.classList.remove('warping');
    if (veil) veil.classList.remove('active');

    const section = document.getElementById('wallSection');
    if (section){
      section.style.display = 'block';
      section.classList.remove('planet-enter');
      void section.offsetWidth;
      section.classList.add('planet-enter');
    }

    const badge = document.getElementById('planetBadge');
    if (badge){
      badge.style.background = `radial-gradient(circle at 30% 30%, ${cLight}, ${cMid})`;
      badge.style.boxShadow = `0 0 14px ${cLight}88`;
    }

    const titleEl = document.getElementById('wallTitle');
    if (titleEl) titleEl.textContent = node.name;

    renderWall();
    isWarping = false;
  }, 440);
}

if (svg){
  svg.addEventListener('click', (e) => {
    const nodeEl = e.target.closest('.planet-node');
    if (!nodeEl) return;
    travelToPlanet(nodeEl.dataset.id);
  });
}

const backBtn = document.getElementById('backToMapBtn');
if (backBtn){
  backBtn.onclick = () => {
    if (typeof playClick === 'function') playClick(540);
    const mapBox = document.getElementById('starMapBox');
    const section = document.getElementById('wallSection');
    if (section) section.style.display = 'none';
    if (mapBox){
      mapBox.style.display = 'block';
    }
    curStage = null;
  };
}

const easterEl = document.getElementById('easter');
if (easterEl){
  easterEl.onclick = () => {
    if (typeof unlockAch === 'function') unlockAch('easter_stats');
    if (typeof showModal === 'function') showModal('🚀 Скрытая орбита', `<p>${EASTER_FACT}</p>`);
  };
}
