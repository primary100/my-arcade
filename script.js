// ===== 모바일 메뉴 (햄버거 버튼) =====
const nav = document.getElementById('topnav');
const menuBtn = document.getElementById('menuBtn');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
}
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('.menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
});

// ===== 작품 카드: 화면에 보이면 하나씩 차례로 나타남 =====
const cards = document.querySelectorAll('.card');
cards.forEach((card, i) => card.style.setProperty('--delay', `${(i % 3) * 0.06}s`));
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

// 작품 개수 배지 (카드 수에 맞춰 자동으로)
const workCount = document.getElementById('workCount');
workCount.textContent = cards.length;
workCount.setAttribute('aria-label', `작품 ${cards.length}개`);

// ===== 방명록 (이 브라우저의 localStorage에 저장) =====
// 저장 이름과 형식은 예전 페이지와 같아서, 전에 남긴 글도 그대로 보입니다.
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

const pad = n => String(n).padStart(2, '0');
const formatDate = time => {
  const d = new Date(time);
  return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())}`;
};

function render() {
  const entries = load();
  list.innerHTML = '';
  if (!entries.length) {
    const li = document.createElement('li');
    li.className = 'gb-empty';
    li.textContent = '아직 방명록이 비어 있어요. 첫 번째 응원을 남겨주세요!';
    list.appendChild(li);
    return;
  }
  entries.forEach(e => {
    const li = document.createElement('li');
    li.className = 'gb-item';

    const head = document.createElement('div');
    head.className = 'gb-head';

    const meta = document.createElement('div');
    meta.className = 'gb-meta';
    const nick = document.createElement('span');
    nick.className = 'gb-nick';
    nick.textContent = e.nick;
    const date = document.createElement('time');
    date.className = 'gb-date';
    date.dateTime = new Date(e.time).toISOString();
    date.title = new Date(e.time).toLocaleString('ko-KR');
    date.textContent = formatDate(e.time);
    meta.append(nick, date);

    const del = document.createElement('button');
    del.className = 'gb-del';
    del.type = 'button';
    del.textContent = '삭제';
    del.setAttribute('aria-label', `${e.nick}님의 글 삭제`);
    del.onclick = () => {
      if (!confirm('이 글을 삭제할까요?')) return;
      save(load().filter(x => x.time !== e.time));
      render();
    };

    head.append(meta, del);

    const msg = document.createElement('p');
    msg.className = 'gb-msg';
    msg.textContent = e.msg;

    li.append(head, msg);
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
