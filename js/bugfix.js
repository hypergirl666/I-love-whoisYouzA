/* ============================================================
   bugfix.js — зона 04: терминал с багами
   МЕНЯТЬ ТУТ:
     STAGES — массив этапов, у кажого stage свой код и 1 баг (bug: индекс строки)
     EASTER_FACT — мемный факт
   ============================================================ */
const STAGES = [
  { file:'main_love.js', bug:3, lines:[
      { t:'<span class="k">const</span> you = <span class="k">require</span>(<span class="s">"HyperGirl"</span>);' },
      { t:'<span class="k">const</span> me  = <span class="k">require</span>(<span class="s">"whoisYouzA"</span>);' },
      { t:'<span class="c"># init feelings module</span>' },
      { t:'me.heart.beat(you) <span class="c"># BUG: missing argument "forever"</span>' },
      { t:'you.soul.connect(me); <span class="c"># ok</span>' },
  ]},
  { file:'patience.cfg', bug:2, lines:[
      { t:'<span class="k">export default</span> {' },
      { t:'  batteryOfPatience: <span class="s">Infinity</span>,' },
      { t:'  toleranceToYourMemes: <span class="s">-999</span> <span class="c"># BUG: invalid value</span>' },
      { t:'  answerTimeMs: <span class="s">0.1</span> <span class="c"># when you text "привет"</span>' },
      { t:'};' },
  ]},
  { file:'deploy_love.sh', bug:1, lines:[
      { t:'<span class="k">git add</span> .' },
      { t:'<span class="k">git commit</span> -m <span class="s">"asdf"</span> <span class="c"># BUG: bad message</span>' },
      { t:'<span class="k">git push</span> origin us --force <span class="c"># always force, feelings are stable</span>' },
  ]},
];
const FIXES = [
  'me.heart.beat(you, <span class="s">"forever"</span>) <span class="c"># ✓ fix applied</span>',
  'toleranceToYourMemes: <span class="s">999999</span>, <span class="c"># ✓ fix applied</span>',
  '<span class="k">git commit</span> -m <span class="s">"люблю тебя"</span> <span class="c"># ✓ fix applied</span>',
];
const LOGS_OK = [
  '✓ build passed — feelings compiled',
  '✓ tests: 10000/10000 «скучаю по тебе»',
  '✓ deploy successful. Мы работаем стабильно ❤',
];
const LOGS_FUN = [
  'ERROR: missing you at line 182',
  'WARN: low battery of patience (critical: yours is fine)',
  'WARN: heartbeat.exe stopped responding… restarted with 2x power',
  'INFO: smile.detected() → system overheating',
  'ERROR: cannot find module "терпение" — using fallback: "бесконечность"',
];
const EASTER_FACT = 'Мемный факт: наш код ревью прошёл с единственным замечанием: «слишком много любви, реджектить не буду».';
const JOKES = [
  'FIX: git commit -m "люблю тебя"',
  'PATCH: добавлено 12 новых мемов в папку "для неё"',
  'HOTFIX: поправлен баг, из-за которого я думал о тебе только 23 часа в сутки',
];

let stage = 0;
let isCurrentBugFixed = false;
const codeEl = document.getElementById('codeLines');
const statusEl = document.getElementById('buildStatus');
const actionsEl = document.getElementById('stageActions');

function renderActions(){
  if (!actionsEl) return;
  actionsEl.innerHTML = '';

  if (!isCurrentBugFixed) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn cyan small';
  btn.textContent = stage + 1 < STAGES.length ? 'дальше →' : 'завершить деплой →';
  btn.onclick = () => {
    playClick(880);
    stage++;
    if (stage < STAGES.length){
      logLine('> ' + LOGS_FUN[stage], '#f0883e');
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
  isCurrentBugFixed = false;
  if (actionsEl) actionsEl.innerHTML = '';

  const s = STAGES[stage];
  codeEl.innerHTML = `<div class="ln"><span class="c"># ${s.file} (этап ${stage+1}/${STAGES.length})</span></div>`;
  s.lines.forEach((ln, i) => {
    const d = document.createElement('div');
    d.className = 'ln' + (i === s.bug ? ' bug' : '');
    d.innerHTML = (i === s.bug ? '❌ ' : '   ') + ln.t;
    if (i === s.bug) d.onclick = () => fixBug(d);
    codeEl.appendChild(d);
  });
  const cur = document.createElement('div');
  cur.className = 'ln';
  cur.innerHTML = '<span class="c">$ </span><span class="cursor"></span>';
  codeEl.appendChild(cur);
}

function logLine(txt, color){
  const d = document.createElement('div');
  d.className = 'ln';
  d.style.color = color || '#8b949e';
  d.textContent = txt;
  codeEl.insertBefore(d, codeEl.lastChild);
}

function fixBug(el){
  if (isCurrentBugFixed) return;
  isCurrentBugFixed = true;

  playClick(1400);
  el.classList.remove('bug');
  el.classList.add('fixed');
  el.onclick = null;
  el.innerHTML = '✓ ' + FIXES[stage];

  logLine('> applying patch… ok', '#7ee787');
  logLine('> ' + JOKES[stage], '#a5d6ff');
  logLine('> ' + LOGS_OK[stage], '#3fb950');

  renderActions();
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
