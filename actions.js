// РЕАГИРУЕТ.
// Что происходит по нажатиям. В конце — первый запуск страницы.

// Очередь
document.getElementById('q-add').addEventListener('click', () => {
  const field = document.getElementById('q-name');
  const name = field.value.trim();
  say('');
  if (name === '') { say('Введи имя'); return; }
  if (name.length > 20) { say('НЕ СТРОЧИ ВОЙНУ И МИР В МИНИАТЮРЕ!'); return; }
  if (queue.length >= LIMIT) { say('Мест нет: в очереди уже ' + LIMIT + ' человек'); return; }
  if (queue.some((p) => key(p.name) === key(name))) { say(name + ' уже в очереди'); return; }
  queue.push({ name: name, since: Date.now() });
  field.value = '';
  renderQueue();
});

document.getElementById('next').addEventListener('click', () => {
  say('');
  const w = winner();
  if (!w) { say('Партия ещё не закончена'); return; }
  if (queue.length === 0) { say('Очередь пуста'); return; }

  // 1. Засчитываем победу: обнуляем историю очков (как «Новая игра»)
  history = [];

  // 2. Новая игра со счёта 0:0 — это и есть пустая history,
  //    но имена уже должны быть новыми, поэтому берём следующего
  const nextPlayer = queue.shift().name;

  // 3. Вписываем первого из очереди на место проигравшего
  const loser = (w === 'a') ? 'b' : 'a';
  document.getElementById(loser === 'a' ? 'name-a' : 'name-b').value = nextPlayer;

  // «У стола» — новый игрок
  playing = nextPlayer;

  renderMatch();
  renderQueue();
});

document.getElementById('q-list').addEventListener('click', (event) => {
  const k = event.target.dataset.key;
  if (!k) return;
  queue = queue.filter((p) => key(p.name) !== k);
  say('');
  renderQueue();
});

document.getElementById('q-clear').addEventListener('click', () => {
  queue = [];
  playing = null;
  say('');
  renderQueue();
});

// Партия
document.querySelectorAll('[data-player]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (winner()) return;
    history.push(btn.dataset.player);
    renderMatch();
  });
});

// Отмена и новая игра меняют историю очков и перерисовывают табло
function changeHistory(action) {
  if (action === 'undo') history.pop();
  if (action === 'new') history = [];
  renderMatch();
}

document.getElementById('undo').addEventListener('click', () => changeHistory('undo'));
document.getElementById('newgame').addEventListener('click', () => changeHistory('new'));

document.getElementById('name-a').addEventListener('input', renderMatch);
document.getElementById('name-b').addEventListener('input', renderMatch);

// Тема: светлая → тёмная → светлая ...
const themeBtn = document.getElementById('theme-toggle');
function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  themeBtn.textContent = dark ? 'Светлая тема' : 'Тёмная тема';
}
themeBtn.addEventListener('click', () => {
  applyTheme(!document.body.classList.contains('dark'));
});

// Первый запуск
setInterval(renderQueue, 5000);
renderMatch();
renderQueue();