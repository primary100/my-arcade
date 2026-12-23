// 벽돌깨기 썸네일의 벽돌 그리기
const colors = ['#ff6b6b', '#ffd166', '#06d6a0', '#4f7cff'];
const bricks = document.getElementById('bricks');
colors.forEach(c => {
  for (let i = 0; i < 7; i++) {
    const b = document.createElement('i');
    b.style.background = c;
    bricks.appendChild(b);
  }
});

// 작품 카드: 화면에 보이면 하나씩 차례로 부드럽게 나타남
const cards = document.querySelectorAll('.card');
cards.forEach((card, i) => card.style.setProperty('--delay', `${i * 0.15}s`));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('show');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  cards.forEach(card => io.observe(card));
} else {
  cards.forEach(card => card.classList.add('show'));
}

// 방명록 (이 브라우저의 localStorage에 저장)
const KEY = 'portfolio-guestbook';
const form = document.getElementById('gbForm');
const nickEl = document.getElementById('nick');
const msgEl = document.getElementById('msg');
const list = document.getElementById('gbList');
const count = document.getElementById('count');

const load = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
};
const save = entries => localStorage.setItem(KEY, JSON.stringify(entries));

function render() {
  const entries = load();
  list.innerHTML = '';
  if (!entries.length) {
    const li = document.createElement('li');
    li.className = 'gb-empty';
    li.textContent = '아직 남겨진 글이 없어요. 첫 번째 방문자가 되어 주세요 ✍️';
    list.appendChild(li);
    return;
  }
  entries.forEach(e => {
    const li = document.createElement('li');
    li.className = 'gb-item';

    const head = document.createElement('div');
    head.className = 'gb-head';
    const nick = document.createElement('span');
    nick.className = 'gb-nick';
    nick.textContent = e.nick;
    const date = document.createElement('span');
    date.className = 'gb-date';
    date.textContent = new Date(e.time).toLocaleString('ko-KR');
    head.append(nick, date);

    const msg = document.createElement('p');
    msg.className = 'gb-msg';
    msg.textContent = e.msg;

    const del = document.createElement('button');
    del.className = 'gb-del';
    del.type = 'button';
    del.textContent = '삭제';
    del.onclick = () => {
      if (!confirm('이 글을 삭제할까요?')) return;
      save(load().filter(x => x.time !== e.time));
      render();
    };

    li.append(head, msg, del);
    list.appendChild(li);
  });
}

msgEl.addEventListener('input', () => { count.textContent = `${msgEl.value.length} / 300`; });

form.addEventListener('submit', ev => {
  ev.preventDefault();
  const nick = nickEl.value.trim();
  const msg = msgEl.value.trim();
  if (!nick || !msg) return;
  const entries = load();
  entries.unshift({ nick, msg, time: Date.now() });
  save(entries);
  form.reset();
  count.textContent = '0 / 300';
  render();
});

render();
