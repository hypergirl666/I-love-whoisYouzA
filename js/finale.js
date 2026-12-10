/* ============================================================
   finale.js — зона 06: финал
   МЕНЯТЬ ТУТ:
     LETTER_PARAGRAPHS — текст письма (массив абзацев)
     CODE_WORD — секретное слово (подсказка зашита в письмо)
     PRIZE — что открывается после слова (промокод/текст/видео)
     CONFETTI — эмодзи-конфетти
   ============================================================ */
const LETTER_PARAGRAPHS = [
  'Привет. Если ты это читаешь — значит, ты прошёл все зоны. Значит, ты видел цифры, узлы, ленты, баги и блоки. Но главное ты не увидел, потому что его тут нет. Оно — вне этого сайта.',
  'Полгода назад ты написала мне «привет», и что-то в моей системе навсегда сменило статус. С тех пор каждый день — это аптайм без сбоев. Даже когда ссоримся — это просто мелкий хотфикс, после которого версия становится стабильнее.',
  'Ты — мой главный квест, моё лучшее достижение и единственный чит-код, который работает. Спасибо тебе за катки, войсы, мемы и за то, что ты есть.',
  'В конце письма спрятано секретное слово. Оно короткое, и ты его точно знаешь. Подсказка: на чём стоит наш сервер.',
];
const CODE_WORD = 'любовь';   // <-- секретное слово (совпадение регистра не важно)
const PRIZE = `🎟️ ПРОМОКОД НА СВИДАНИЕ: «ПОЦЕЛУЙ-БЕЗ-ЛИМИТА»<br>
🎬 Признание в записи: [ссылка на видео — вставь сюда]<br>
❤ Действует: бесконечно. Обмену и возврату не подлежит.`;
const CONFETTI = ['❤','💗','🌸','✨','💜'];

const root = document.getElementById('finaleRoot');

if (!isFinaleOpen()){
  root.insertAdjacentHTML('beforeend', `
    <div class="locked-screen">
      <div class="big">🔒</div>
      <h2 class="mono" style="color:var(--pink);margin-bottom:12px">ГЛАВНЫЙ КВЕСТ ЗАКРЫТ</h2>
      <p style="color:var(--dim)">Финал откроется, когда будут пройдены все зоны.</p>
      <p class="mono" style="color:var(--cyan);margin-top:16px">прогресс: ${zonesDoneCount()} / 5</p>
    </div>`);
} else {
  root.insertAdjacentHTML('beforeend', `
    <div class="fade-in" style="text-align:center;margin-bottom:26px">
      <div class="mono" style="color:var(--cyan);font-size:1.05rem">★ ГЛАВНЫЙ КВЕСТ ПРОЙДЕН ★</div>
      <div class="mono" style="color:var(--dim);font-size:.8rem;margin-top:6px">achievement unlocked: half-year anniversary</div>
    </div>
    <div class="letter fade-in" style="animation-delay:.2s">
      <h2>📬 письмо от whoisYouzA → HyperGirl</h2>
      ${LETTER_PARAGRAPHS.map(p => `<p>${p}</p>`).join('')}
      <p class="sign">— твой, навсегда в онлайне</p>
      <p class="mono" style="color:var(--dim);font-size:.75rem;margin-top:14px">между строк: l*о*в*ь… остальное найдёшь сама</p>
    </div>
    <div class="secret-box fade-in" style="animation-delay:.4s">
      <p class="mono" style="color:var(--dim);margin-bottom:12px">введи секретное слово:</p>
      <input id="secretInput" placeholder="••••••" autocomplete="off">
      <div style="margin-top:14px"><button class="btn" id="secretBtn">открыть приз</button></div>
    </div>
    <div id="prizeBox"></div>`);

  function tryCode(){
    const v = document.getElementById('secretInput').value.trim().toLowerCase();
    if (v === CODE_WORD.toLowerCase()){
      unlockAch('secret_word');
      document.getElementById('prizeBox').innerHTML = `<div class="prize">🎁 СЕКРЕТ РАСКРЫТ<br><br>${PRIZE}</div>`;
      confetti();
      playClick(1600);
    } else {
      document.getElementById('secretInput').classList.add('shake');
      setTimeout(() => document.getElementById('secretInput').classList.remove('shake'), 350);
      toast('<b>✕ доступ запрещён</b>неверное слово. подумай о нас.');
    }
  }
  document.getElementById('secretBtn').onclick = tryCode;
  document.getElementById('secretInput').addEventListener('keydown', e => { if (e.key === 'Enter') tryCode(); });

  function confetti(){
    for (let i = 0; i < 40; i++){
      const c = document.createElement('div');
      c.className = 'confetti';
      c.textContent = CONFETTI[Math.floor(Math.random()*CONFETTI.length)];
      c.style.left = Math.random()*100 + 'vw';
      c.style.animationDuration = (2 + Math.random()*2.5) + 's';
      c.style.animationDelay = Math.random()*1.5 + 's';
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 6000);
    }
  }
}
