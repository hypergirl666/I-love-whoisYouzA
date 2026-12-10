# НАШ СЕРВЕР 💜 — сайт-сюрприз к полугоду отношений

Одностраничный multi-page сайт «наш сервер»: хаб + 6 зон.
Чистый HTML/CSS/JS, без фреймворков и сборщиков.

## Запуск
Откройте папку в VS Code → расширение **Live Server** → «Open with Live Server».
(Просто двойной клик по index.html тоже работает, всё на относительных путях.)

## GitHub Pages
1. Создайте репозиторий, залейте содержимое папки в корень (ветка `main`).
2. Settings → Pages → Source: `main` / `(root)`.
3. Сайт будет доступен по адресу `https://<ник>.github.io/<репо>/`.

## Что менять под себя
| Где | Что |
|---|---|
| `js/main.js` | `START_DATE` — дата начала отношений; `MEMORIES` — воспоминания для рулетки |
| `js/stats.js` | `STATS` и `TIMELINE` — цифры и события |
| `js/warframe.js` | `NODES`, `POLAROIDS` — узлы карты и скрины (`img: '../img/xxx.jpg'`) |
| `js/factorio.js` | `GOAL`, `SPEED`, мем-факты |
| `js/bugfix.js` | `STAGES`, шутки в логах |
| `js/minecraft.js` | `SCHEME` (схема дома), `COLORS`, подписи |
| `js/finale.js` | `LETTER_PARAGRAPHS` — письмо, `CODE_WORD` — секретное слово, `PRIZE` — приз |

## Прогресс
Достижения и пройденные зоны хранятся в `localStorage` браузера.
Сброс: DevTools → Application → Local Storage → очистить.
