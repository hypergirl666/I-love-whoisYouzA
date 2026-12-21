/* ============================================================
   finale.js — зона 06: финал
   МЕНЯТЬ ТУТ:
     LETTER_PARAGRAPHS — текст письма (массив абзацев)
     CODE_WORD — секретное слово (подсказка зашита в письмо)
     PRIZE — что открывается после слова (промокод/текст/видео)
     CONFETTI — эмодзи-конфетти
   ============================================================ */
const LETTER_PARAGRAPHS = [
  'Привет. Если ты это читаешь — значит, ты прошёл все зоны. Значит, ты видел цифры, фотографии, заводы, баги и блоки. Но главное ты не увидел, потому что его тут нет. Оно — вне этого сайта',
  'Полгода назад ты спросил меня робкой ночью, вовсе не ждя ответа: "Ты станешь моей девушкой?", и что-то во мне навсегда изменилось. С тех пор каждый день — это счастье, что мы вместе. Даже когда ссоримся — это просто мелкий хотфикс, после которого версия становится стабильнее',
  'Ты — мой самый сокровенный лучик света, квест, который хочется пройти до конца, лучшее любовное послание с небес, мой прелестный котёнок и мой победитель. Я горжусь тем, что сделала этот сайт для такого замечательного человека',
  'Не сосчитать, сколько раз я переделывала детали, стирала полностью концепции, переделывала оформление и так далее. Но в конечном итоге всё получилось! И всё благодаря огромной любви к тебе и твоей поддержке. Без неё я бы не справилась, спасибо тебе',
  'За это время мы прошли через множество испытаний и кучу замечательных воспоминаний. Храни это в своём сердце, и пусть они тебя согревают этой холодной зимой. Впереди нас ждёт ещё немало всего интересного!',
  'Надеюсь, тебе понравился мой подарок) В конце письма спрятано секретное слово. Оно короткое, и ты его точно знаешь. Подсказка: на чём стоит наш сервер',
];
const CODE_WORD = 'любовь';   // <-- секретное слово (совпадение регистра не важно)
const PRIZE = `🎟️ ПРОМОКОД НА МУРЧАНИЕ: «МЯУ-БЕЗ-ЛИМИТА»<br><br>
❤ Действует: бесконечно. Обмену и возврату не подлежит`;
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
      <h2>📬 письмо от HyperGirl → whoisYouzA</h2>
      ${LETTER_PARAGRAPHS.map(p => `<p>${p}</p>`).join('')}
      <p class="sign">— твоя киса, навсегда в онлайне</p>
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
      playSuccess();
    } else {
      document.getElementById('secretInput').classList.add('shake');
      setTimeout(() => document.getElementById('secretInput').classList.remove('shake'), 350);
      toast('<b>✕ доступ запрещён</b>неверное слово. подумай о нас.');
    }
  }
  document.getElementById('secretBtn').onclick = tryCode;
  document.getElementById('secretInput').addEventListener('keydown', e => { if (e.key === 'Enter') tryCode(); });

  function confetti(){
    const icons = CONFETTI.concat(['✨','🌟','💫','🎉']);
    for (let i = 0; i < 120; i++){
      const c = document.createElement('div');
      c.className = 'confetti';
      c.textContent = icons[Math.floor(Math.random()*icons.length)];
      c.style.left = Math.random()*100 + 'vw';
      c.style.fontSize = `${0.9 + Math.random() * 1.2}rem`;
      c.style.animationDuration = (1.8 + Math.random()*2.6) + 's';
      c.style.animationDelay = (Math.random()*1.2) + 's';
      c.style.setProperty('--rot', `${Math.random()*720-360}deg`);
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 6500);
    }
    // вспышка
    const flash = document.createElement('div');
    flash.className = 'victory-flash';
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 900);
  }
}
