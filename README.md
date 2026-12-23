# 🌱 my-arcade — AI와 함께 만든 웹 게임·3D 작품 모음

코드를 몰라도 Claude와 대화하며 하나씩 만들어 본 웹 게임과 3D 작품을 모아 둔 저장소입니다.
모든 작품은 HTML 파일 하나로 되어 있어 **설치 없이 브라우저에서 바로** 실행할 수 있습니다.

## 시작하기

1. 이 저장소를 내려받습니다. (초록색 **Code** 버튼 → **Download ZIP**, 또는 `git clone`)
2. `index.html`을 브라우저로 엽니다. 포트폴리오 메인 페이지에서 각 작품으로 이동할 수 있습니다.

> 3D 작품은 인터넷에서 Three.js 라이브러리를 불러오므로 **인터넷 연결**이 필요합니다.

## 작품 목록

### 포트폴리오 메인 페이지에서 바로 갈 수 있는 작품

| 작품 | 파일 | 종류 | 조작법 |
| --- | --- | --- | --- |
| 🧱 벽돌깨기 | [`my-arcade/game.html`](my-arcade/game.html) | 2D 게임 | ← → 또는 마우스 이동 · 스페이스/클릭 발사 · P 일시정지 |
| 🏠 우리 집 3D 둘러보기 | [`my-arcade/home-3d.html`](my-arcade/home-3d.html) | 3D 공간 | 마우스로 회전·확대 · 왼쪽 메뉴에서 방 선택 |
| ⚔️ 던전 입구 – 미니 RPG | [`3d/world.html`](3d/world.html) | 3D 게임 | WASD 이동 · 스페이스/좌클릭 공격 · F 대포 · Q/E 카메라 |
| 🙋 자기소개 | [`first-test/intro.html`](first-test/intro.html) | 소개 페이지 | — |

### 그 밖의 작품 (아직 메인 페이지에 링크 없음)

| 작품 | 파일 | 설명 |
| --- | --- | --- |
| 🥊 네온 골목 파이터 | [`3d/fighter.html`](3d/fighter.html) | 네온 뒷골목에서 펼쳐지는 3D 1:1 격투 게임 |
| 🚀 Star Defender | [`my-arcade/game_gal.html`](my-arcade/game_gal.html) | 우주 슈팅 게임 |
| 🎄 크리스마스 카드 만들기 | [`Christmas Card/index.html`](Christmas%20Card/index.html) | 나만의 크리스마스 카드를 꾸미는 페이지 |
| 🏢 아파트 매매 도우미 | [`real/apt-deal/index.html`](real/apt-deal/index.html) | 아파트 매매 절차·서류 정리와 계약서 작성 도우미 |
| 👋 안녕하세요, 클로드코드! | [`first-test/index.html`](first-test/index.html) | 처음 만들어 본 테스트 페이지 |

## 폴더 구조

```
.
├── index.html        # 포트폴리오 메인 페이지 (작품 카드 + 방명록)
├── style.css         # 메인 페이지 전용 스타일
├── script.js         # 메인 페이지 동작 (카드 등장 효과, 방명록)
├── site.css          # 모든 페이지가 함께 쓰는 색상·글꼴·상단 메뉴
├── my-arcade/        # 벽돌깨기, Star Defender, 우리 집 3D + 메모(NOTES.md)
├── 3d/               # 던전 RPG, 네온 골목 파이터 + 기획 메모(PLAN.md, PLAN2.md)
├── first-test/       # 첫 테스트 페이지, 자기소개
├── Christmas Card/   # 크리스마스 카드 만들기
└── real/apt-deal/    # 아파트 매매 도우미
```

## 참고

- 방명록은 서버 없이 **각자 브라우저(localStorage)에만** 저장됩니다. 다른 사람이 남긴 글은 보이지 않아요.
- 게임 조작법과 규칙은 [`my-arcade/NOTES.md`](my-arcade/NOTES.md), 3D 작품 기획 과정은 [`3d/PLAN.md`](3d/PLAN.md)·[`3d/PLAN2.md`](3d/PLAN2.md)에 정리되어 있습니다.

## 사용한 기술

- HTML · CSS · JavaScript (별도 빌드 도구 없음)
- [Three.js](https://threejs.org/) — 3D 작품
- [Pretendard](https://github.com/orioncactus/pretendard) — 글꼴
- [Claude](https://claude.ai/) — 함께 만든 AI
