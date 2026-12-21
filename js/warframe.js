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
    id: 'music', x: 85, y: 245, r: 22,
    name: 'Музиция',
    palette: ['#ff7eb6', '#8b3dff', '#2b1347'],
    ring: false, bands: true, craters: false
  },
  {
    id: 'flowers', x: 215, y: 145, r: 24,
    name: 'Фловеритта',
    palette: ['#5ce1e6', '#1b6ca8', '#0b2239'],
    ring: false, bands: false, craters: true
  },
  {
    id: 'game', x: 345, y: 238, r: 26,
    name: 'Геймон',
    palette: ['#ffd166', '#f77f00', '#3d1c0a'],
    ring: true, bands: true, craters: false
  },
  {
    id: 'tiktok', x: 475, y: 122, r: 23,
    name: 'Клипа',
    palette: ['#72efdd', '#48bfe3', '#122c34'],
    ring: false, bands: false, craters: true
  },
  {
    id: 'dream', x: 605, y: 222, r: 27,
    name: 'Дримэль',
    palette: ['#c77dff', '#5a189a', '#1b0b2e'],
    ring: true, bands: true, craters: false
  },
  {
    id: 'photo', x: 720, y: 112, r: 25,
    name: 'Фотикс',
    palette: ['#ff4d8d', '#c9184a', '#3b091d'],
    ring: false, bands: true, craters: true
  },
];

const POLAROIDS = [
  /* Музиция */
  { stage:'music', img:'../img/warframe/1-stage/god.png', hidden:false, audio:'../audio/1-stage/god.mp3', audioTitle:'Бог — Grad!ent', cap:'первый наш трек' },
  { stage:'music', img:'../img/warframe/1-stage/marry-me.png', hidden:true, audio:'../audio/1-stage/marry-me.mp3', audioTitle:'Выходи за меня — Сметана band', cap:'первый трек, который я попросила тебя послушать' },
  { stage:'music', img:'../img/warframe/1-stage/felida.png', hidden:false, audio:'../audio/1-stage/felida.mp3', audioTitle:'Фелида — Три дня дождя', cap:'первый исполнитель, с которым я стала тебя ассоциировать' },
  { stage:'music', img:'../img/warframe/1-stage/rock-and-roll.png', hidden:false, audio:'../audio/1-stage/rock-and-roll.mp3', audioTitle:'Rock & Roll Queen — The Subways', cap:'я стала той самой, кому ты спел его!' },
  { stage:'music', img:'../img/warframe/1-stage/flowers.png', hidden:true, audio:'../audio/1-stage/flowers.mp3', audioTitle:'цветы — тёмный принц', cap:'как же долго я уговаривала тебя спеть мне его))' },
  { stage:'music', img:'../img/warframe/1-stage/dead-not-with-you.png', hidden:false, audio:'../audio/1-stage/dead-not-with-you.mp3', audioTitle:'Умираю не с тобою в постели — курящих нет', cap:'своровала из твоего плейлиста ^^' },
  { stage:'music', img:'../img/warframe/1-stage/i-love-her.png', hidden:true, audio:'../audio/1-stage/i-love-her.mp3', audioTitle:'Я её люблю — Нервы', cap:'гимн наших отношений хихи' },
  { stage:'music', img:'../img/warframe/1-stage/rain.png', hidden:false, audio:'../audio/1-stage/rain.mp3', audioTitle:'Ливни — Мимо Вселенной', cap:'"Рядом с богом тогда всё можно, когда бог ложный" ... "Мой Бог — это правда, мой Бог — это верность, мой Бог — это лучшее, что в нас есть"' },
  { stage:'music', img:'../img/warframe/1-stage/demons.png', hidden:true, audio:'../audio/1-stage/demons.mp3', audioTitle:'Мои демоны — Нервы', cap:'наши демоны нас кушают, но мы не сломаемся!' },
  { stage:'music', img:'../img/warframe/1-stage/fire.png', hidden:false, audio:'../audio/1-stage/fire.mp3', audioTitle:'Воспламенилась — Мимо Вселенной', cap:'эта песня очень резонирует со мной' },
  { stage:'music', img:'../img/warframe/1-stage/best-life.png', hidden:true, audio:'../audio/1-stage/best-life.mp3', audioTitle:'Лучшая жизнь — Нервы', cap:'я счастливей, чем я быть хотела (благодаря тебе)' },
  { stage:'music', img:'../img/warframe/1-stage/dream.png', hidden:false, audio:'../audio/1-stage/dream.mp3', audioTitle:'Спать — MILKOVSKYI', cap:'моя кроватка без тебя выглядит очень одиноко, залезай ко мне' },
  { stage:'music', img:'../img/warframe/1-stage/wife.png', hidden:true, audio:'../audio/1-stage/wife.mp3', audioTitle:'А ты будешь моей женой — KSB muzic', cap:'а ты будешь моим мужем?' },
  { stage:'music', img:'../img/warframe/1-stage/cover-me.png', hidden:false, audio:'../audio/1-stage/cover-me.mp3', audioTitle:'Cover Me — Clarion', cap:'обожаю то как мелодично я могу спеть эту песню' },
  { stage:'music', img:'../img/warframe/1-stage/kxm.png', hidden:true, audio:'../audio/1-stage/kxm.mp3', audioTitle:'кхм-кхм — плм', cap:'целуй меня в лицо, люби меня всерьёз' },

  /* Фловеритта */
  { stage:'flowers', img:'../img/warframe/2-stage/tiktok-he.png', hidden:false, cap:'помню, как мило ты радовался, когда я это сделала)' },
  { stage:'flowers', img:'../img/warframe/2-stage/tiktok-me.png', hidden:true, cap:'и конечно, мы всё делаем вместе!! обожаю радовать друг дружку' },
  { stage:'flowers', img:'../img/warframe/2-stage/tg-flowers.png', hidden:false, cap:'букетик, который будет стоять, пока смерть не разлучит нас' },
  { stage:'flowers', img:'../img/warframe/2-stage/love-photo.png', hidden:true, cap:'твой первый букет и моё любимое фото — идеальное сочетание' },
  { stage:'flowers', img:'../img/warframe/2-stage/roses.png', hidden:false, cap:'букет подстать красной леди, в сочетании с шоколадной жизнью' },
  { stage:'flowers', img:'../img/warframe/2-stage/hrizantemi.png', hidden:true, cap:'нежный вид и аромат — напоминает мне как трепетно я касаюсь тебя в мечтах' },
  { stage:'flowers', img:'../img/warframe/2-stage/gortenzii.png', hidden:false, cap:'"у меня гортензии ассоциируются с тобой, не могу объяснить почему"' },
  { stage:'flowers', img:'../img/warframe/2-stage/dress.png', hidden:true, cap:'цветочное платье на фоне цветов! что может быть эстетичнее?' },
  { stage:'flowers', img:'../img/warframe/2-stage/atlas-flowers.png', hidden:false, cap:'однажды ты мне их подаришь)' },

  /* Геймон */
  { stage:'game', hidden:false, img:'../img/warframe/3-stage/warframe.png', cap:'сервер, где мы познакомились, навсегда останется в нашем сердце' },
  { stage:'game', hidden:true,  img:'../img/warframe/3-stage/mimesis.png', cap:'я стану твоим мимиком, чтобы находить тебя везде и доставать ^^' },
  { stage:'game', hidden:false, img:'../img/warframe/3-stage/dont-starve-together.png', cap:'кто пчелок уважает...' },
  { stage:'game', hidden:true,  img:'../img/warframe/3-stage/minecraft.png', cap:'однажды мы посетим это в реальности' },
  { stage:'game', hidden:false, img:'../img/warframe/3-stage/factorio.png', cap:'фан-факт: за весь наш ран у меня наиграно 150 часов (и я бы сделала это снова)' },
  { stage:'game', hidden:true,  img:'../img/warframe/3-stage/stardio-valli.png', cap:'мы обязаны вернуться туда и покорить много лет, квестов и шахт! >.<' },
  { stage:'game', hidden:false, img:'../img/warframe/3-stage/it-takes-two.png', cap:'если мы снова будем на грани, вторая часть поможет нам ;)' },
  { stage:'game', hidden:true,  img:'../img/warframe/3-stage/crack.png', cap:'из твоих яичек я бы тоже выпустила некий секретный ингридиент :р' },
  { stage:'game', hidden:false, img:'../img/warframe/3-stage/terraria.png', cap:'спасибо, что всегда заботился обо мне и доставал лучшие шмотки' },
  { stage:'game', hidden:true,  img:'../img/warframe/3-stage/roblox.png', cap:'ты аномально привлекателен, где подписать контракт на владение твоим сердцем?' },
  { stage:'game', hidden:false, img:'../img/warframe/3-stage/the-way-out.png', cap:'самый спокойный сбежавший заключённый спешит на помощь тревожному товарищу!' },
  { stage:'game', hidden:true,  img:'../img/warframe/3-stage/zzz.png', cap:'ето я типа тепя глажу ты котек пон' },

  /* Клипа */
  { stage:'tiktok', hidden:false, video:'../video/4-stage/1.mp4', videoTitle:'твой привычный тикток №1', cap:'самый первый скинутый тикток' },
  { stage:'tiktok', hidden:true,  video:'../video/4-stage/2.mp4', videoTitle:'твой привычный тикток №2', cap:'спасибо, что всегда говоришь мне, как любишь моё пение и мурчание)' },
  { stage:'tiktok', hidden:false, video:'../video/4-stage/3.mp4', videoTitle:'твой привычный тикток №3', cap:'люблю слушать тебя днями напролёт и быть услышанной в ответ' },
  { stage:'tiktok', hidden:true,  video:'../video/4-stage/4.mp4', videoTitle:'намёки №1', cap:'когда?' },
  { stage:'tiktok', hidden:false, video:'../video/4-stage/5.mp4', videoTitle:'намёки №2', cap:'это был твой тикток, жди фото в лс' },
  { stage:'tiktok', hidden:true,  video:'../video/4-stage/6.mp4', videoTitle:'намёки №3', cap:'обожаю когда ты хвалишь мои формы' },
  { stage:'tiktok', hidden:false, video:'../video/4-stage/7.mp4', videoTitle:'важный текст №1', cap:'я люблю тебя во всех галактиках' },
  { stage:'tiktok', hidden:true,  video:'../video/4-stage/8.mp4', videoTitle:'важный текст №2', cap:'именно поэтому я решила напомнить нам нашу историю тиктоков ^^' },
  { stage:'tiktok', hidden:false, video:'../video/4-stage/9.mp4', videoTitle:'важный текст №3', cap:'даже в ссорах я люблю тебя' },
  { stage:'tiktok', hidden:true,  video:'../video/4-stage/10.mp4', videoTitle:'трек из репоста №1', cap:'наша весна пришла к нам летом)' },
  { stage:'tiktok', hidden:false, video:'../video/4-stage/11.mp4', videoTitle:'трек из репоста №2', cap:'ты спас меня, показав что такое истинная любовь' },
  { stage:'tiktok', hidden:true,  video:'../video/4-stage/12.mp4', videoTitle:'трек из репоста №3', cap:'потом сам будешь наматывать на меня красный шарфик!' },
  { stage:'tiktok', hidden:false, video:'../video/4-stage/13.mp4', videoTitle:'кролы №1', cap:'самый жизненный тикток' },
  { stage:'tiktok', hidden:true,  video:'../video/4-stage/14.mp4', videoTitle:'кролы №2', cap:'ты самая сладкая конфетка, хочу тебя съесть >:З' },
  { stage:'tiktok', hidden:false, video:'../video/4-stage/15.mp4', videoTitle:'кролы №3', cap:'на работу нипущу, укутою и буду сопеть' },

  /* Дримэль */
  { stage:'dream', hidden:false, img:'../img/warframe/5-stage/arkaim1.png', cap:'это была лекция об одеяниях Аркаимцев, и я думала о тебе' },
  { stage:'dream', hidden:true,  img:'../img/warframe/5-stage/arkaim2.png', cap:'гора любви, где я загадывала желания, посвящённые тебе' },
  { stage:'dream', hidden:false, img:'../img/warframe/5-stage/arkaim3.png', cap:'самый долгий поход — и угадай что? снова голова забита тобой!' },
  { stage:'dream', hidden:true,  img:'../img/warframe/5-stage/mountain1.png', cap:'это горы, которые ты не смог посетить( но поделился со мной, и уверена, ещё поедешь туда!' },
  { stage:'dream', hidden:false, img:'../img/warframe/5-stage/mountain2.png', cap:'а здесь ты уже был) и думал обо мне ^^' },
  { stage:'dream', hidden:true,  img:'../img/warframe/5-stage/mountain3.png', cap:'та самая дырочка (а в мою залезешь?)' },
  { stage:'dream', hidden:false, img:'../img/warframe/5-stage/random1.png', cap:'вкуснятина! вот бы попробовать с тобой!' },
  { stage:'dream', hidden:true,  img:'../img/warframe/5-stage/random2.png', cap:'путём научных наблюдений выяснено — это действительно рыба-украина' },
  { stage:'dream', hidden:false, img:'../img/warframe/5-stage/random3.png', cap:'именно такие и летают у меня в животике при мыслях о тебе' },
  { stage:'dream', hidden:true,  img:'../img/warframe/5-stage/work-bar.png', cap:'я скучаю по тебе всегда: на работе, в барах, с друзьями' },
  { stage:'dream', hidden:false, img:'../img/warframe/5-stage/friends.png', cap:'прожужжала уши про тебя всем друзьям ;)' },
  { stage:'dream', hidden:true,  img:'../img/warframe/5-stage/student.png', cap:'люблю когда ты смотришь как я учусь' },

  /* Фотикс */
  { stage:'photo', hidden:false, img:'../img/warframe/6-stage/1.png', cap:'уже не помню что это значило, но я всё равно тебя люблю' },
  { stage:'photo', hidden:true,  img:'../img/warframe/6-stage/2.png', cap:'наше первое парное фото!!' },
  { stage:'photo', hidden:false, img:'../img/warframe/6-stage/3.png', cap:'фотка со времён, когда у тебя ещё работала подсветка на кровати...' },
  { stage:'photo', hidden:true,  img:'../img/warframe/6-stage/4.png', cap:'очко' },
  { stage:'photo', hidden:false, img:'../img/warframe/6-stage/5.png', cap:'10 шакалов из 10' },
  { stage:'photo', hidden:true,  img:'../img/warframe/6-stage/6.png', cap:'я твоя главная фанатка, вот подтверждение' },
  { stage:'photo', hidden:false, img:'../img/warframe/6-stage/7.png', cap:'были кролами ещё до мейнстрима' },
  { stage:'photo', hidden:true,  img:'../img/warframe/6-stage/8.png', cap:'реально спит' },
  { stage:'photo', hidden:false, img:'../img/warframe/6-stage/9.png', cap:'моё самое любимое блюдо (с августа)' },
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

      const hasVideo = curStage === 'tiktok' && Boolean(p.video);
      const hasAudio = curStage === 'music' && Boolean(p.audio);
      
      const d = document.createElement('div');
      d.className =
        'polaroid wf-grid-card' +
        (hasVideo ? ' wf-video-card' : '') +
        (curStage === 'music' ? ' wf-square-photo' : '') +
        (!p.revealed ? ' hidden-shot' : '');
      
      const tilts = ['-2deg', '1.2deg', '-1.4deg'];
      d.style.transform = `rotate(${tilts[(row + i) % tilts.length]})`;

      const pic = hasVideo
        ? `<video class="wf-card-video" src="${p.video}" playsinline preload="metadata"></video>`
        : (p.img
            ? `<div class="ph"><img src="${p.img}" style="width:100%;height:100%;object-fit:cover;display:block;border-radius:2px"></div>`
            : `<div class="ph">${p.emoji}</div>`);

      const volIcon = wfVolume === 0 ? '🔇' : wfVolume < 0.5 ? '🔉' : '🔊';
      const playerHtml = (hasAudio || hasVideo)
        ? `<div class="wf-inline-player ${hasVideo ? 'is-video' : ''}" data-audio-src="${p.audio || ''}">
             <button type="button" class="wf-inline-play" aria-label="${hasVideo ? 'Воспроизвести видео' : 'Воспроизвести трек'}">▶</button>
             <div class="wf-inline-track">
               <span class="wf-inline-label">${hasVideo ? (p.videoTitle || 'видеозапись') : (p.audioTitle || 'аудиозапись')}</span>
               <div class="wf-inline-bar"><div class="wf-inline-fill"></div></div>
             </div>
             <span class="wf-inline-time">0:00</span>
             <div class="wf-inline-vol" title="Громкость">
               <span class="wf-inline-vol-icon">${volIcon}</span>
               <input type="range" class="wf-inline-vol-slider" min="0" max="1" step="0.05" value="${wfVolume}" aria-label="Громкость">
             </div>
           </div>`
        : '';

      d.innerHTML = `<div class="tape"></div>${pic}${playerHtml}<div class="cap">${p.cap}</div>`;

      if (hasVideo){
        const videoEl = d.querySelector('.wf-card-video');
        const playBtn = d.querySelector('.wf-inline-play');
        const playerBox = d.querySelector('.wf-inline-player');
        const volSlider = d.querySelector('.wf-inline-vol-slider');
        const fillEl = d.querySelector('.wf-inline-fill');
        const timeEl = d.querySelector('.wf-inline-time');

        if (videoEl){
          videoEl.volume = wfVolume;
        }

        const syncVideoUi = () => {
          if (!videoEl) return;
          const playing = !videoEl.paused;
          const pct = (Number.isFinite(videoEl.duration) && videoEl.duration > 0)
            ? Math.min(100, Math.max(0, (videoEl.currentTime / videoEl.duration) * 100))
            : 0;
          if (playBtn){
            playBtn.classList.toggle('playing', playing);
            playBtn.textContent = playing ? '❚❚' : '▶';
          }
          if (fillEl) fillEl.style.width = `${pct}%`;
          if (timeEl) timeEl.textContent = formatAudioTime(videoEl.currentTime);
        };

        if (videoEl){
          videoEl.addEventListener('timeupdate', syncVideoUi);
          videoEl.addEventListener('play', syncVideoUi);
          videoEl.addEventListener('pause', syncVideoUi);
          videoEl.addEventListener('ended', syncVideoUi);
        }

        const barEl = d.querySelector('.wf-inline-bar');
        if (barEl && videoEl){
          const seekVideo = (ev) => {
            const rect = barEl.getBoundingClientRect();
            const x = (ev.touches ? ev.touches[0].clientX : ev.clientX) - rect.left;
            const pct = Math.min(1, Math.max(0, x / rect.width));
            if (Number.isFinite(videoEl.duration) && videoEl.duration > 0){
              videoEl.currentTime = pct * videoEl.duration;
              syncVideoUi();
            }
          };
          barEl.addEventListener('click', (ev) => {
            ev.stopPropagation();
            seekVideo(ev);
          });
          barEl.addEventListener('pointerdown', (ev) => {
            ev.stopPropagation();
            seekVideo(ev);
            const onMove = (e2) => seekVideo(e2);
            const onUp = () => {
              window.removeEventListener('pointermove', onMove);
              window.removeEventListener('pointerup', onUp);
            };
            window.addEventListener('pointermove', onMove);
            window.addEventListener('pointerup', onUp);
          });
        }

        if (playBtn && videoEl){
          playBtn.onclick = (ev) => {
            ev.stopPropagation();
            if (!p.revealed){
              d.classList.remove('hidden-shot');
              p.revealed = true;
            }
            stopWfAudio();
            stopWfVideos(videoEl);
            videoEl.volume = wfVolume;
            if (videoEl.paused){
              videoEl.play().catch(() => {});
            } else {
              videoEl.pause();
            }
            syncVideoUi();
          };
        }

        if (volSlider){
          volSlider.oninput = (ev) => {
            ev.stopPropagation();
            setWfVolume(volSlider.value);
          };
          volSlider.onclick = (ev) => ev.stopPropagation();
        }
        if (playerBox){
          playerBox.onclick = (ev) => ev.stopPropagation();
        }
      } else if (hasAudio){
        const playBtn = d.querySelector('.wf-inline-play');
        const playerBox = d.querySelector('.wf-inline-player');
        const volSlider = d.querySelector('.wf-inline-vol-slider');
        const barEl = d.querySelector('.wf-inline-bar');

        if (barEl){
          const seekAudio = (ev) => {
            if (activeAudioSrc !== p.audio) return;
            const rect = barEl.getBoundingClientRect();
            const x = (ev.touches ? ev.touches[0].clientX : ev.clientX) - rect.left;
            const pct = Math.min(1, Math.max(0, x / rect.width));
            if (Number.isFinite(wfAudio.duration) && wfAudio.duration > 0){
              wfAudio.currentTime = pct * wfAudio.duration;
              syncAudioUi();
            }
          };
          barEl.addEventListener('click', (ev) => {
            ev.stopPropagation();
            seekAudio(ev);
          });
          barEl.addEventListener('pointerdown', (ev) => {
            ev.stopPropagation();
            if (activeAudioSrc !== p.audio) return;
            seekAudio(ev);
            const onMove = (e2) => seekAudio(e2);
            const onUp = () => {
              window.removeEventListener('pointermove', onMove);
              window.removeEventListener('pointerup', onUp);
            };
            window.addEventListener('pointermove', onMove);
            window.addEventListener('pointerup', onUp);
          });
        }

        if (playBtn){
          playBtn.onclick = (ev) => {
            ev.stopPropagation();
            if (!p.revealed){
              d.classList.remove('hidden-shot');
              p.revealed = true;
            }
            stopWfVideos();
            toggleCardAudio(p.audio);
          };
        }
        if (volSlider){
          volSlider.oninput = (ev) => {
            ev.stopPropagation();
            setWfVolume(volSlider.value);
          };
          volSlider.onclick = (ev) => ev.stopPropagation();
        }
        if (playerBox){
          playerBox.onclick = (ev) => ev.stopPropagation();
        }
      }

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
      const isGreen = ((row / 3) % 2 === 1);
      const ribbon = document.createElement('div');
      ribbon.className = 'neon-ribbon-divider' + (isGreen ? ' cyan-ribbon' : '');
      ribbon.setAttribute('aria-hidden', 'true');
      ribbon.innerHTML = `<div class="neon-garland-wire"></div>`;
      wall.appendChild(ribbon);
    }
  }
}

const wfAudio = new Audio();
let activeAudioSrc = null;
let wfVolume = 0.8;
wfAudio.volume = wfVolume;

function formatAudioTime(sec){
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function setWfVolume(val){
  const v = Math.min(1, Math.max(0, Number(val)));
  wfVolume = Number.isFinite(v) ? v : 0.8;
  wfAudio.volume = wfVolume;
  document.querySelectorAll('.wf-inline-vol-slider').forEach((sl) => {
    sl.value = String(wfVolume);
  });
  document.querySelectorAll('.wf-inline-vol-icon').forEach((ic) => {
    ic.textContent = wfVolume === 0 ? '🔇' : wfVolume < 0.5 ? '🔉' : '🔊';
  });
  document.querySelectorAll('video.wf-card-video').forEach((v) => {
    v.volume = wfVolume;
  });
}

function stopWfAudio(){
  wfAudio.pause();
  activeAudioSrc = null;
  syncAudioUi();
}

function stopWfVideos(exceptEl = null){
  document.querySelectorAll('video.wf-card-video').forEach((v) => {
    if (v !== exceptEl) v.pause();
  });
}

function toggleCardAudio(src){
  if (!src) return;
  const sameSrc = activeAudioSrc === src && wfAudio.getAttribute('data-src') === src;

  if (sameSrc && !wfAudio.paused){
    wfAudio.pause();
  } else {
    if (!sameSrc){
      wfAudio.src = src;
      wfAudio.setAttribute('data-src', src);
      wfAudio.currentTime = 0;
    }
    wfAudio.volume = wfVolume;
    activeAudioSrc = src;
    wfAudio.play().catch(() => {});
  }
  syncAudioUi();
}

function syncAudioUi(){
  const isPlaying = !wfAudio.paused;
  const pct = (Number.isFinite(wfAudio.duration) && wfAudio.duration > 0)
    ? Math.min(100, Math.max(0, (wfAudio.currentTime / wfAudio.duration) * 100))
    : 0;
  const timeText = formatAudioTime(wfAudio.currentTime);

  document.querySelectorAll('.wf-inline-player').forEach((player) => {
    const src = player.dataset.audioSrc;
    const playingThis = isPlaying && activeAudioSrc === src;
    const activeThis = activeAudioSrc === src;

    const btn = player.querySelector('.wf-inline-play');
    const fill = player.querySelector('.wf-inline-fill');
    const timeEl = player.querySelector('.wf-inline-time');

    if (btn){
      btn.classList.toggle('playing', playingThis);
      btn.textContent = playingThis ? '❚❚' : '▶';
    }
    if (fill){
      fill.style.width = activeThis ? `${pct}%` : '0%';
    }
    if (timeEl){
      timeEl.textContent = activeThis ? timeText : '0:00';
    }
  });
}

wfAudio.addEventListener('timeupdate', syncAudioUi);
wfAudio.addEventListener('play', syncAudioUi);
wfAudio.addEventListener('pause', syncAudioUi);
wfAudio.addEventListener('ended', () => {
  activeAudioSrc = null;
  syncAudioUi();
});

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
    stopWfAudio();
    stopWfVideos();
  };
}

const easterEl = document.getElementById('easter');
if (easterEl){
  easterEl.onclick = () => {
    if (typeof unlockAch === 'function') unlockAch('easter_warframe');
    if (typeof showModal === 'function') showModal('🚀 Скрытая орбита', `<p>${EASTER_FACT}</p>`);
  };
}
