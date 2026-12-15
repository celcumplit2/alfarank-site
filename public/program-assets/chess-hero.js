(() => {
  const opening = document.querySelector('[data-chess-opening]');
  const sequence = opening?.querySelector('[data-hero-sequence]');
  const scene = opening?.querySelector('.product-hero-scene');
  if (!sequence || !scene) return;

  const buttons = [...sequence.querySelectorAll('[data-hero-step]')];
  const records = sequence.querySelector('[data-hero-records]');
  const frame = sequence.querySelector('[data-hero-mini-frame]');
  const board = sequence.querySelector('[data-hero-mini]');
  const copy = sequence.querySelector('[data-hero-copy]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const files = 'abcdefgh';
  const ranks = '87654321';
  const glyph = { k: '♚', q: '♛', N: '♞', R: '♜', K: '♚' };
  const initial = { d8: 'k', c7: 'q', f4: 'N', a1: 'R', g1: 'K' };
  const mistake = { d8: 'k', e5: 'q', h5: 'N', a1: 'R', g1: 'K' };
  const states = [
    'Запись с экрана и PGN сходятся в истории ваших партий.',
    '24. Кh5 Фe5 — ферзь атакует коня и ладью.',
    'Та же позиция перед ошибкой. Попробуйте найти ход с шахом.'
  ];
  let selected = 0;
  let timer = 0;
  let visible = false;
  let manual = false;

  function addTrace(from, to) {
    const point = field => [12.5 * (files.indexOf(field[0]) + .5), 12.5 * (ranks.indexOf(field[1]) + .5)];
    const [x, y] = point(from);
    const [endX, endY] = point(to);
    const line = document.createElement('span');
    line.className = 'chess-hero-trace';
    line.style.left = x + '%';
    line.style.top = y + '%';
    line.style.width = Math.hypot(endX - x, endY - y) + '%';
    line.style.transform = 'rotate(' + Math.atan2(endY - y, endX - x) + 'rad)';
    board.append(line);
  }

  function draw(pieces, focus, danger) {
    const cells = document.createDocumentFragment();
    for (let row = 0; row < 8; row++) {
      for (let column = 0; column < 8; column++) {
        const field = files[column] + ranks[row];
        const piece = pieces[field];
        const cell = document.createElement('i');
        cell.classList.toggle('dark', Boolean((row + column) % 2));
        cell.classList.toggle('black', piece === 'k' || piece === 'q');
        cell.classList.toggle('focus', focus.includes(field));
        cell.classList.toggle('error', danger.includes(field));
        cell.textContent = glyph[piece] || '';
        cells.append(cell);
      }
    }
    board.replaceChildren(cells);
  }

  function render(index) {
    selected = index;
    opening.dataset.step = String(index);
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    copy.textContent = states[index];
    records.hidden = index !== 0;
    frame.hidden = index === 0;
    if (index === 1) {
      draw(mistake, ['e5'], ['a1', 'h5']);
      addTrace('e5', 'h5');
      addTrace('e5', 'a1');
    }
    if (index === 2) draw(initial, ['f4'], []);
  }

  function stopTimer() {
    if (timer) { clearTimeout(timer); timer = 0; }
  }

  function schedule() {
    stopTimer();
    if (!visible || manual || reduced.matches || document.hidden || sequence.matches(':hover,:focus-within')) return;
    timer = setTimeout(() => {
      render((selected + 1) % states.length);
      schedule();
    }, 3850);
  }

  scene.append(sequence);
  render(0);
  sequence.hidden = false;
  buttons.forEach((button, i) => button.addEventListener('click', () => {
    manual = true;
    stopTimer();
    render(i);
  }));
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      visible = entries.at(-1).intersectionRatio >= .2;
      schedule();
    }, { threshold: [.2, .5] }).observe(scene);
  }
  sequence.addEventListener('pointerenter', stopTimer);
  sequence.addEventListener('pointerleave', schedule);
  sequence.addEventListener('focusin', stopTimer);
  sequence.addEventListener('focusout', () => setTimeout(schedule, 0));
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', schedule);
})();