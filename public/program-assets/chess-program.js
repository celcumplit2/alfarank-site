(() => {
'use strict';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const importStage = document.querySelector('[data-import-root]');
const importButtons = [...importStage.querySelectorAll('[data-import]')];
const importText = {
  record: ['Остановите наблюдение. Последняя записанная партия откроется в Студии.', 'Подтверждённые ходы → запись партии'],
  pgn: ['Выберите PGN в «Партиях и настройках». Импортированная партия появится в той же истории.', 'PGN → сохранённая партия']
};
let importTimer = 0;
let importVisible = false;
let importManual = false;
function setSource(key) {
  importStage.dataset.active = key;
  importButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.import === key)));
  const [detail, result] = importText[key];
  document.querySelector('#chess-import-route').textContent = detail;
  document.querySelector('#chess-import-record').textContent = result;
  importStage.classList.remove('play-record', 'play-pgn');
  if (!reducedMotion.matches) {
    void importStage.offsetWidth;
    importStage.classList.add('play-' + key);
  }
}
function stopImportTimer() {
  if(importTimer){clearTimeout(importTimer);importTimer=0}
}
function scheduleImport() {
  stopImportTimer();
  if(!importVisible||importManual||document.hidden||reducedMotion.matches||importStage.matches(':hover,:focus-within'))return;
  importTimer=setTimeout(()=>{
    setSource(importStage.dataset.active==='record'?'pgn':'record');
    scheduleImport();
  },3900);
}
importButtons.forEach(button=>{
  button.addEventListener('click',()=>{
    importManual=true;
    stopImportTimer();
    setSource(button.dataset.import);
  });
  button.addEventListener('pointerenter',event=>{
    if(event.pointerType==='mouse'){stopImportTimer();setSource(button.dataset.import)}
  });
  button.addEventListener('focus',()=>{stopImportTimer();setSource(button.dataset.import)});
});
importStage.addEventListener('pointerenter',stopImportTimer);
importStage.addEventListener('pointerleave',scheduleImport);
importStage.addEventListener('focusout',()=>setTimeout(scheduleImport,0));
document.addEventListener('visibilitychange',scheduleImport);
reducedMotion.addEventListener('change',scheduleImport);
if ('IntersectionObserver' in window) {
  new IntersectionObserver(entries => {
    const visible=entries.at(-1).intersectionRatio>=.25;
    if(visible&&!importVisible)setSource(importStage.dataset.active);
    importVisible=visible;
    scheduleImport();
  }, {threshold:[.25]}).observe(importStage);
}

const positions = [
  {
    fen: '3k4/2q5/8/8/5N2/8/8/R5K1',
    title: 'Партия A · 24-й ход белых',
    source: 'Учебная партия из прогона Студии',
    detail: 'Откройте тот же момент ниже. Сначала видно последствие Кh5, затем можно сыграть позицию заново.'
  },
  {
    fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR',
    title: 'Партия B · 4-й ход белых',
    source: 'Встроенный пример режима «Время 3+0»',
    detail: 'Ход белых. Ферзь с h5 и слон с c4 нацелены на одну пешку. Найдите мат в один ход.',
    best: ['h5', 'f7', '4. Ф:f7# — белый ферзь берёт на f7. Слон c4 защищает ферзя.']
  },
  {
    fen: 'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR',
    title: 'Партия C · 2-й ход чёрных',
    source: 'Встроенный пример режима «Время 3+0»',
    detail: 'Ход чёрных. Пешки f и g ушли с начальных клеток. Найдите мат по открывшейся диагонали.',
    best: ['d8', 'h4', '2… Фh4# — чёрный ферзь ставит мат по диагонали h4–e1.']
  }
];
const glyphs = {k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'};
const files = 'abcdefgh';
const stackStage = document.querySelector('[data-study-stage]');
const miniBoard = document.querySelector('#chess-mini-board');
const studyButtons = [...document.querySelectorAll('[data-study]')];
const answer = document.querySelector('#chess-study-answer');
const openStudy = document.querySelector('#chess-study-open');
let chosen = 0;
let revealed = false;
let flashTimer;
function boardPieces(fen) {
  const set = {};
  fen.split('/').forEach((rank, row) => {
    let column = 0;
    for (const symbol of rank) {
      if (/^[1-8]$/.test(symbol)) column += Number(symbol);
      else { set[files[column] + (8 - row)] = symbol; column++; }
    }
  });
  return set;
}
function drawMini() {
  const item = positions[chosen];
  const figures = boardPieces(item.fen);
  if (revealed && item.best) {
    const [from, to] = item.best;
    figures[to] = figures[from];
    delete figures[from];
  }
  miniBoard.replaceChildren();
  for (let row = 0; row < 8; row++) {
    for (let column = 0; column < 8; column++) {
      const coordinate = files[column] + (8 - row);
      const figure = figures[coordinate];
      const cell = document.createElement('i');
      cell.classList.toggle('dark', Boolean((row + column) % 2));
      cell.classList.toggle('black', Boolean(figure && figure === figure.toLowerCase()));
      cell.classList.toggle('last', Boolean(revealed && item.best && item.best[1] === coordinate));
      cell.textContent = figure ? glyphs[figure.toLowerCase()] : '';
      miniBoard.append(cell);
    }
  }
}
function showStudy(index, animate = true) {
  chosen = index;
  revealed = false;
  const item = positions[index];
  studyButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  document.querySelector('#chess-study-title').textContent = item.title;
  document.querySelector('#chess-study-origin').textContent = item.source;
  document.querySelector('#chess-study-detail').textContent = item.detail;
  answer.hidden = !item.best;
  answer.textContent = 'Показать решение';
  openStudy.hidden = Boolean(item.best);
  drawMini();
  if (animate && !reducedMotion.matches) {
    stackStage.dataset.flash = '';
    clearTimeout(flashTimer);
    flashTimer = setTimeout(() => { delete stackStage.dataset.flash; }, 350);
  }
}
studyButtons.forEach((button, i) => button.addEventListener('click', () => showStudy(i)));
answer.addEventListener('click', () => {
  if (!revealed) {
    revealed = true;
    document.querySelector('#chess-study-detail').textContent = positions[chosen].best[2];
    answer.textContent = 'Вернуть позицию';
    drawMini();
  } else showStudy(chosen);
});
showStudy(0, false);

let pointer;
let rx = 51;
let rz = -29;
stackStage.addEventListener('pointerdown', event => {
  if (reducedMotion.matches || event.pointerType !== 'mouse' || event.button !== 0) return;
  pointer = { x: event.clientX, y: event.clientY };
  stackStage.setPointerCapture(event.pointerId);
  stackStage.dataset.dragging = '';
});
stackStage.addEventListener('pointermove', event => {
  if (!pointer) return;
  rx = Math.max(32, Math.min(67, rx - (event.clientY - pointer.y) * .13));
  rz = Math.max(-51, Math.min(-9, rz + (event.clientX - pointer.x) * .15));
  stackStage.style.setProperty('--rx', rx + 'deg');
  stackStage.style.setProperty('--rz', rz + 'deg');
  pointer = { x: event.clientX, y: event.clientY };
});
function endDrag() { pointer = undefined; delete stackStage.dataset.dragging; }
stackStage.addEventListener('pointerup', endDrag);
stackStage.addEventListener('pointercancel', endDrag);
stackStage.addEventListener('lostpointercapture', endDrag);

const still = document.querySelector('#chess-tour-image');
const stillDirectory = new URL('.', still.src);
const tourStages = [
  ['studio-library.webp', 'Запись и PGN', 'Рабочее меню «Партии и настройки». Здесь выбирают запись из истории или открывают PGN.'],
  ['studio-review.webp', 'Разбор в Студии', 'Рабочий кадр, учебная партия A. Студия сопоставляет сыгранный вариант с предложением Stockfish.'],
  ['studio-training.webp', 'Повторная попытка', 'Рабочий кадр очереди упражнений. Ход 24. Nh5 из партии A открыт для повторения.']
];
const tourButtons = [...document.querySelectorAll('[data-chapter]')];
tourButtons.forEach((button, selected) => button.addEventListener('click', () => {
  const [file, title, caption] = tourStages[selected];
  tourButtons.forEach((item, i) => item.setAttribute('aria-pressed', String(i === selected)));
  still.src = new URL(file, stillDirectory).href;
  still.alt = title + ' в рабочей Студии Chess Companion';
  document.querySelector('#chess-tour-full').href = still.src;
  document.querySelector('#chess-tour-title').textContent = title;
  document.querySelector('#chess-tour-caption').textContent = caption;
}));

})();