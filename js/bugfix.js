/* ============================================================
   bugfix.js — зона 04: терминал с багами
   МЕНЯТЬ ТУТ:
     STAGES — массив этапов; у каждого этапа bugs: массив индексов строк с багами
     EASTER_FACT — мемный факт
   ============================================================ */
const STAGES = [
  {
    file: 'main_love.js',
    bugs: [3],
    lines: [
      { t: '<span class="k">const</span> you = <span class="k">require</span>(<span class="s">"HyperGirl"</span>);' },
      { t: '<span class="k">const</span> me  = <span class="k">require</span>(<span class="s">"whoisYouzA"</span>);' },
      { t: '<span class="c"># init feelings module</span>' },
      { t: 'me.heart.beat(you) <span class="c"># BUG: missing argument "forever"</span>' },
      { t: 'you.soul.connect(me); <span class="c"># ok</span>' },
    ],
    fixes: {
      3: 'me.heart.beat(you, <span class="s">"forever"</span>) <span class="c"># ✓ fix applied</span>',
    },
    joke: 'FIX: git commit -m "люблю тебя"',
    okLog: '✓ build passed — feelings compiled',
  },
  {
    file: 'patience.cfg',
    bugs: [2, 3],
    lines: [
      { t: '<span class="k">export default</span> {' },
      { t: '  batteryOfPatience: <span class="s">Infinity</span>,' },
      { t: '  toleranceToYourMemes: <span class="s">-999</span> <span class="c"># BUG: invalid value</span>' },
      { t: '  answerTimeMs: <span class="s">999999</span> <span class="c"># BUG: too slow</span>' },
      { t: '};' },
    ],
    fixes: {
      2: '  toleranceToYourMemes: <span class="s">999999</span>, <span class="c"># ✓ fix applied</span>',
      3: '  answerTimeMs: <span class="s">0.1</span>, <span class="c"># ✓ fix applied</span>',
    },
    joke: 'PATCH: добавлено 12 новых тиктоков в папку "для него"',
    okLog: '✓ tests: 10000/10000 «скучаю по тебе»',
  },
  {
    file: 'deploy_love.sh',
    bugs: [1],
    lines: [
      { t: '<span class="k">git add</span> .' },
      { t: '<span class="k">git commit</span> -m <span class="s">"asdf"</span> <span class="c"># BUG: bad message</span>' },
      { t: '<span class="k">git push</span> origin us --force <span class="c"># always force, feelings are stable</span>' },
    ],
    fixes: {
      1: '<span class="k">git commit</span> -m <span class="s">"люблю тебя"</span> <span class="c"># ✓ fix applied</span>',
    },
    joke: 'HOTFIX: поправлен баг, из-за которого я думала о тебе только 23 часа в сутки',
    okLog: '✓ deploy successful. Мы работаем стабильно ❤',
  },
  {
    file: 'cozy_mode.json',
    bugs: [1, 3, 4],
    lines: [
      { t: '{' },
      { t: '  "blanket": <span class="s">null</span>, <span class="c"># BUG: cold without you</span>' },
      { t: '  "tea": <span class="s">"hot"</span>,' },
      { t: '  "hugsPerHour": <span class="s">0</span>, <span class="c"># BUG: critical shortage</span>' },
      { t: '  "purring": <span class="k">false</span> <span class="c"># BUG: disabled</span>' },
      { t: '}' },
    ],
    fixes: {
      1: '  "blanket": <span class="s">"wrapped_together"</span>, <span class="c"># ✓ fix applied</span>',
      3: '  "hugsPerHour": <span class="s">Infinity</span>, <span class="c"># ✓ fix applied</span>',
      4: '  "purring": <span class="k">true</span> <span class="c"># ✓ fix applied</span>',
    },
    joke: 'PATCH: плед натянут, мурчание включено на максимум',
    okLog: '✓ cozy_mode verified — overheating prevented',
  },
  {
    file: 'factory_sync.py',
    bugs: [1, 4],
    lines: [
      { t: '<span class="k">def</span> craft_love_flask(gears, bolts):' },
      { t: '    <span class="k">if</span> bolts == <span class="s">0</span>: <span class="k">return</span> <span class="s">"sadness"</span> <span class="c"># BUG: no fallback</span>' },
      { t: '    belt.speed = <span class="s">"max"</span>' },
      { t: '    <span class="k">return</span> <span class="s">"flask_of_us"</span>' },
      { t: '    <span class="c"># BUG: forgot to send to inventory</span>' },
    ],
    fixes: {
      1: '    <span class="k">if</span> bolts == <span class="s">0</span>: bolts = <span class="s">Infinity</span> <span class="c"># ✓ fix applied</span>',
      4: '    inventory.push(<span class="s">"flask_of_us"</span>) <span class="c"># ✓ fix applied</span>',
    },
    joke: 'FIX: конвейер колб любви больше не стопорится',
    okLog: '✓ factory_sync: 100% throughput',
  },
  {
    file: 'ping_check.ts',
    bugs: [0, 2, 4],
    lines: [
      { t: '<span class="k">const</span> distanceKm = <span class="s">999999</span>; <span class="c"># BUG: exaggerated</span>' },
      { t: '<span class="k">const</span> ping = measure(you, me);' },
      { t: '<span class="k">if</span> (ping &gt; <span class="s">50</span>) disconnect(); <span class="c"># BUG: never disconnect</span>' },
      { t: 'console.log(<span class="s">"still here"</span>);' },
      { t: 'reconnectDelay = <span class="s">60000</span>; <span class="c"># BUG: too long</span>' },
    ],
    fixes: {
      0: '<span class="k">const</span> distanceKm = <span class="s">0</span>; <span class="c"># ✓ fix applied</span>',
      2: '<span class="k">if</span> (ping &gt; <span class="s">50</span>) sendKiss(); <span class="c"># ✓ fix applied</span>',
      4: 'reconnectDelay = <span class="s">0</span>; <span class="c"># ✓ fix applied</span>',
    },
    joke: 'HOTFIX: пинг между нами снова минимальный',
    okLog: '✓ ping_check: packet loss 0%',
  },
  {
    file: 'night_call.sql',
    bugs: [1, 3],
    lines: [
      { t: '<span class="k">SELECT</span> * <span class="k">FROM</span> voice_calls' },
      { t: '<span class="k">WHERE</span> duration_hours &lt; <span class="s">1</span> <span class="c"># BUG: cut too early</span>' },
      { t: '  <span class="k">AND</span> status = <span class="s">"laughing"</span>' },
      { t: '<span class="k">LIMIT</span> <span class="s">1</span>; <span class="c"># BUG: need endless</span>' },
    ],
    fixes: {
      1: '<span class="k">WHERE</span> duration_hours &gt;= <span class="s">5</span> <span class="c"># ✓ fix applied</span>',
      3: '<span class="k">LIMIT</span> <span class="s">Infinity</span>; <span class="c"># ✓ fix applied</span>',
    },
    joke: 'PATCH: ночные созвоны продлены до утра',
    okLog: '✓ night_call: audio stream crystal clear',
  },
  {
    file: 'release_v_forever.js',
    bugs: [0, 2, 3],
    lines: [
      { t: '<span class="k">const</span> future = <span class="k">undefined</span>; <span class="c"># BUG: must be together</span>' },
      { t: '<span class="k">const</span> promise = <span class="s">"всегда рядом"</span>;' },
      { t: '<span class="k">throw new</span> Error(<span class="s">"скучаю"</span>); <span class="c"># BUG: uncaught</span>' },
      { t: '<span class="k">return</span> <span class="k">false</span>; <span class="c"># BUG: we always win</span>' },
    ],
    fixes: {
      0: '<span class="k">const</span> future = <span class="s">"мы_вместе"</span>; <span class="c"># ✓ fix applied</span>',
      2: '<span class="k">catch</span> (e) { hugTighter(); } <span class="c"># ✓ fix applied</span>',
      3: '<span class="k">return</span> <span class="k">true</span>; <span class="c"># ✓ fix applied</span>',
    },
    joke: 'RELEASE: v-forever готов к продакшену',
    okLog: '✓ release_v_forever: all checks green ❤',
  },
];

const LOGS_FUN = [
  'ERROR: missing you at line 182',
  'WARN: low battery of patience (critical: yours is fine)',
  'WARN: heartbeat.exe stopped responding… restarted with 2x power',
  'INFO: smile.detected() → system overheating',
  'ERROR: cannot find module "терпение" — using fallback: "бесконечность"',
  'WARN: multiple bugs detected in current patch',
  'INFO: routing kisses through encrypted tunnel',
  'WARN: sleep.exe postponed until morning',
];
const EASTER_FACT = 'Мемный факт: наш код ревью прошёл с единственным замечанием: «слишком много любви, реджектить не буду».';

let stage = 0;
let fixedBugs = new Set();
const codeEl = document.getElementById('codeLines');
const statusEl = document.getElementById('buildStatus');
const actionsEl = document.getElementById('stageActions');

function isStageComplete(){
  const s = STAGES[stage];
  return s.bugs.every((idx) => fixedBugs.has(idx));
}

function updateStatus(){
  const s = STAGES[stage];
  const total = s.bugs.length;
  const done = fixedBugs.size;
  if (done < total){
    statusEl.className = 'build-status';
    statusEl.textContent = `Багов исправлено на этапе: ${done} / ${total}`;
  } else {
    statusEl.className = 'build-status ok';
    statusEl.textContent = `✓ Все баги на этапе ${stage + 1} исправлены (${total}/${total})`;
  }
}

function renderActions(){
  if (!actionsEl) return;
  actionsEl.innerHTML = '';

  if (!isStageComplete()) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn cyan small';
  btn.textContent = stage + 1 < STAGES.length ? 'дальше →' : 'завершить деплой →';
  btn.onclick = () => {
    playClick(880);
    stage++;
    if (stage < STAGES.length){
      logLine('> ' + LOGS_FUN[stage % LOGS_FUN.length], '#f0883e');
      renderStage();
    } else {
      actionsEl.innerHTML = '';
      statusEl.className = 'build-status ok';
      statusEl.innerHTML = '🚀 ДЕПЛОЙ ПРОШЁЛ УСПЕШНО. Мы работаем стабильно. uptime: forever.';
      completeZone('bugfix');
      unlockAch('zone_bugfix');
    }
  };
  actionsEl.appendChild(btn);
}

function renderStage(){
  fixedBugs = new Set();
  if (actionsEl) actionsEl.innerHTML = '';

  const s = STAGES[stage];
  const bugSet = new Set(s.bugs);

  codeEl.innerHTML = `<div class="ln"><span class="c"># ${s.file} (этап ${stage + 1}/${STAGES.length} · багов: ${s.bugs.length})</span></div>`;
  s.lines.forEach((ln, i) => {
    const isBug = bugSet.has(i);
    const d = document.createElement('div');
    d.className = 'ln' + (isBug ? ' bug' : '');
    d.innerHTML = (isBug ? '❌ ' : '   ') + ln.t;
    if (isBug) d.onclick = () => fixBug(i, d);
    codeEl.appendChild(d);
  });

  const cur = document.createElement('div');
  cur.className = 'ln';
  cur.innerHTML = '<span class="c">$ </span><span class="cursor"></span>';
  codeEl.appendChild(cur);

  updateStatus();
}

function logLine(txt, color){
  const d = document.createElement('div');
  d.className = 'ln';
  d.style.color = color || '#8b949e';
  d.textContent = txt;
  codeEl.insertBefore(d, codeEl.lastChild);
}

function fixBug(lineIndex, el){
  if (fixedBugs.has(lineIndex)) return;
  const s = STAGES[stage];

  fixedBugs.add(lineIndex);
  playClick(1400);

  el.classList.remove('bug');
  el.classList.add('fixed');
  el.onclick = null;
  el.innerHTML = '✓ ' + (s.fixes[lineIndex] || s.lines[lineIndex].t);

  updateStatus();

  if (isStageComplete()){
    logLine('> applying patch… ok', '#7ee787');
    logLine('> ' + s.joke, '#a5d6ff');
    logLine('> ' + s.okLog, '#3fb950');
    renderActions();
  }
}

// фон: бегущие логи
const stream = document.getElementById('logStream');
let streamHtml = '';
for (let i = 0; i < 24; i++) streamHtml += LOGS_FUN[i % LOGS_FUN.length] + '<br>';
stream.innerHTML = streamHtml + streamHtml;

renderStage();

// пасхалка
document.getElementById('easter').onclick = () => {
  unlockAch('easter_bugfix');
  showModal('🐞 Жук-путешественник', `<p>${EASTER_FACT}</p>`);
};
