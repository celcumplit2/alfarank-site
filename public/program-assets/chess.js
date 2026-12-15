'use strict';

const board = document.querySelector('#board');
const traceLayer = board.querySelector('.traces');
const stages = [...document.querySelectorAll('[data-state]')];
const notation = document.querySelector('#notation');
const title = document.querySelector('#move-title');
const description = document.querySelector('#move-description');
const action = document.querySelector('#exercise-action');
const hint = document.querySelector('#hint');

const files = 'abcdefgh';
const ranks = '87654321';
const position = { d8: 'k', c7: 'q', f4: 'N', a1: 'R', g1: 'K' };
const glyph = { k: '♚', q: '♛', N: '♞', R: '♜', K: '♚' };
const labels = { k: 'чёрный король', q: 'чёрный ферзь', N: 'белый конь', R: 'белая ладья', K: 'белый король' };
const knightTargets = ['d3', 'd5', 'e2', 'e6', 'g2', 'g6', 'h3', 'h5'];

let state = 'position';
let focusIndex = 4 * 8 + 5;
let selected = false;
let attempt = '';
let showTargets = false;
const squares = [];

for (let row = 0; row < 8; row++) {
  for (let file = 0; file < 8; file++) {
    const square = document.createElement('button');
    square.type = 'button';
    square.className = (file + row) % 2 ? 'square dark' : 'square';
    square.dataset.square = files[file] + ranks[row];
    const piece = document.createElement('span');
    piece.className = 'piece';
    piece.setAttribute('aria-hidden', 'true');
    square.append(piece);
    if (row === 7 || file === 0) {
      const coordinate = document.createElement('small');
      coordinate.className = row === 7 ? 'file' : 'rank';
      coordinate.textContent = row === 7 ? files[file] : ranks[row];
      coordinate.setAttribute('aria-hidden', 'true');
      square.append(coordinate);
      if (row === 7 && file === 0) {
        const rank = document.createElement('small');
        rank.className = 'rank';
        rank.textContent = ranks[row];
        rank.setAttribute('aria-hidden', 'true');
        square.append(rank);
      }
    }
    const index = row * 8 + file;
    square.addEventListener('click', () => {
      focusIndex = index;
      pick(square.dataset.square);
    });
    squares.push(square);
    board.append(square);
  }
}

board.addEventListener('focusin', event => {
  const square = event.target.closest('.square');
  if (square) setFocus(squares.indexOf(square));
});
board.addEventListener('keydown', event => {
  const square = event.target.closest('.square');
  if (!square) return;
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    pick(square.dataset.square);
    return;
  }
  const arrows = { ArrowUp: -8, ArrowDown: 8, ArrowLeft: -1, ArrowRight: 1 };
  if (!(event.key in arrows)) return;
  const column = focusIndex % 8;
  if ((event.key === 'ArrowLeft' && column === 0) || (event.key === 'ArrowRight' && column === 7)) return;
  const next = focusIndex + arrows[event.key];
  if (next < 0 || next >= 64) return;
  event.preventDefault();
  setFocus(next);
  squares[next].focus();
});

function setFocus(index) {
  focusIndex = index;
  squares.forEach((square, i) => { square.tabIndex = i === focusIndex ? 0 : -1; });
}

function trace(from, to, bad) {
  const point = square => [12.5 * (files.indexOf(square[0]) + .5), 12.5 * (ranks.indexOf(square[1]) + .5)];
  const [x, y] = point(from);
  const [toX, toY] = point(to);
  const line = document.createElement('i');
  line.className = bad ? 'trace bad' : 'trace';
  line.style.left = x + '%';
  line.style.top = y + '%';
  line.style.width = Math.hypot(toX - x, toY - y) + '%';
  line.style.transform = 'rotate(' + Math.atan2(toY - y, toX - x) + 'rad)';
  traceLayer.append(line);
}

function drawBoard() {
  const pieces = { ...position };
  traceLayer.replaceChildren();
  const threats = [];
  let moved = '';
  if (state === 'mistake') {
    delete pieces.f4;
    delete pieces.c7;
    pieces.h5 = 'N';
    pieces.e5 = 'q';
    moved = 'e5';
    threats.push('h5', 'a1');
    trace('e5', 'a1', true);
    trace('e5', 'h5', true);
  } else if (state === 'success' || state === 'retry') {
    delete pieces.f4;
    pieces[attempt] = 'N';
    moved = attempt;
    if (state === 'success') {
      threats.push('d8', 'c7');
      trace(attempt, 'd8', false);
      trace(attempt, 'c7', false);
    }
  }
  squares.forEach(square => {
    const name = square.dataset.square;
    const piece = pieces[name];
    const symbol = square.querySelector('.piece');
    symbol.textContent = glyph[piece] || '';
    symbol.classList.toggle('black', piece === 'k' || piece === 'q');
    square.setAttribute('aria-label', piece ? name + ', ' + labels[piece] : name);
    square.classList.toggle('selected', state === 'try' && selected && name === 'f4');
    square.classList.toggle('legal', state === 'try' && showTargets && knightTargets.includes(name));
    square.classList.toggle('last', name === moved);
    square.classList.toggle('threat', threats.includes(name));
  });
  setFocus(focusIndex);
}

function present(next) {
  state = next;
  if (state === 'try') {
    selected = true;
    showTargets = false;
  }
  const stage = ['try', 'success', 'retry'].includes(state) ? 'try' : state;
  stages.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.state === stage)));
  hint.hidden = state !== 'try';
  const content = {
    position: ['24. Ход белых', 'Конь на f4', 'Чёрный король на d8, ферзь на c7. У белых есть возможность атаковать обе фигуры одним ходом.', 'Показать ход из партии'],
    mistake: ['24. Кh5 Фe5', 'Ферзь напал на две фигуры', 'После Кh5 чёрные сыграли Фe5. Ферзь атакует и коня на h5, и ладью на a1. Вернитесь на ход назад и попробуйте найти шах.', 'Попробовать другой ход'],
    try: ['24. Ход белых', 'Найдите вилку с шахом', 'Конь на f4 выбран. Нажмите поле, с которого конь одновременно атакует короля и ферзя.', 'Показать решение'],
    success: ['24. Кe6+', 'Шах и нападение на ферзя', 'Конь с e6 атакует короля d8 и ферзя c7. Например, после Крe8 белые берут ферзя ходом К:c7+.', 'Решить ещё раз'],
    retry: ['24. К' + attempt, 'Попробуйте ход с шахом', 'Этот ход не даёт двойного удара с шахом. Вернитесь к коню на f4 и посмотрите на поля короля d8 и ферзя c7 одновременно.', 'Вернуться к позиции']
  };
  [notation.textContent, title.textContent, description.textContent, action.textContent] = content[state];
  drawBoard();
}

function pick(square) {
  if (state !== 'try') return;
  if (square === 'f4') {
    selected = true;
    drawBoard();
    return;
  }
  if (!selected || !knightTargets.includes(square)) {
    description.textContent = 'Конь с f4 ходит буквой Г. Выберите одно из доступных полей.';
    return;
  }
  attempt = square;
  present(square === 'e6' ? 'success' : 'retry');
}

stages.forEach(button => button.addEventListener('click', () => present(button.dataset.state)));
action.addEventListener('click', () => {
  if (state === 'position') present('mistake');
  else if (state === 'try') {
    attempt = 'e6';
    present('success');
  } else present('try');
});
hint.addEventListener('click', () => {
  showTargets = true;
  drawBoard();
  description.textContent = 'Подсвечены поля, куда может пойти конь. Ищите то, с которого он атакует d8 и c7 одновременно.';
});
present('position');

const comparison = [
  [
    'Сохраните запись с экрана или импортируйте уже сыгранную партию в PGN.',
    'Откройте свою партию в шахматном архиве и выберите Game Review.',
    'Откройте сыгранную партию для анализа. PGN также можно импортировать для разбора.'
  ],
  [
    'Возвращает к позиции из собственной партии и формирует упражнение на ход, который стоило проверить.',
    'Выделяет ходы, которые можно улучшить. В режиме Retry можно заново попробовать ход.',
    'После компьютерного анализа режим Learn from Your Mistakes предлагает снова сыграть ход в найденной позиции.'
  ],
  [
    'История партий служит источником позиций для личной тренировки.',
    'В этом сценарии Game Review показывает выводы по выбранной партии.',
    'В этом сценарии Learn from Your Mistakes возвращает к ошибкам выбранной партии.'
  ]
  ["Stockfish оценивает подтверждённые ходы после партии. Студия открывает позицию до ошибки вместе с сыгранным и рекомендуемым вариантами.","Game Review классифицирует ходы и показывает ключевые моменты выбранной партии.","После запроса компьютерного анализа видны оценки, график и отмеченные ошибки партии."],
];
const compareButtons = [...document.querySelectorAll('[data-compare]')];
const compareAnswers = [...document.querySelectorAll('.folio p')];
compareButtons.forEach(button => button.addEventListener('click', () => {
  compareButtons.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
  comparison[Number(button.dataset.compare)].forEach((answer, index) => {
    const node = compareAnswers[index];
    node.textContent = answer;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && node.animate) {
      node.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180 + 40 * index });
    }
  });
}));
