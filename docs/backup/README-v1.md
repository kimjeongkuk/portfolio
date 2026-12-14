# 나를 소개하는 반응형 포트폴리오

외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**로 만든 반응형 포트폴리오 웹사이트입니다.
GitHub API로 내 저장소 목록을 불러와 Projects 섹션에 카드로 보여 줍니다.

- **배포 URL**: https://kimjeongkuk.github.io/portfolio/
- **저장소**: https://github.com/kimjeongkuk/portfolio

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱 화면](screenshots/desktop.png) | ![모바일 화면](screenshots/mobile.png) | ![다크 모드 화면](screenshots/dark.png) |

## 사용 기술

- HTML5 (시맨틱 태그: `header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리, transition)
- JavaScript ES6+ (`const/let`, 화살표 함수, 템플릿 리터럴, 구조분해 할당, `map/forEach`, `fetch` + `async/await`)
- GitHub REST API, GitHub Pages
- 개발 환경: Windows, VS Code + Live Server, Git

## 주요 기능

| 기능 | 구현 방법 |
|---|---|
| 반응형 레이아웃 | 모바일 퍼스트, 브레이크포인트 768px |
| 햄버거 메뉴 | 클릭 시 `classList.toggle('active')` |
| 부드러운 스크롤 | `preventDefault()` + `scrollIntoView({ behavior: 'smooth' })` |
| 네비게이션 배경 변경 | `scroll` 이벤트로 `scrollY` 확인 |
| 스크롤 탑 버튼 | `scroll` 이벤트 + `window.scrollTo()` |
| 다크 모드 | `data-theme` 속성 전환 + `localStorage` 저장 |
| 스크롤 애니메이션 | Intersection Observer |
| 문의 폼 검증 | 필수값·이메일 형식 검사, 입력칸 아래 에러 표시, 성공 메시지 |
| GitHub 프로젝트 | `fetch`로 저장소 목록 → `map`으로 카드 생성 |

## 기준값

| 항목 | 값 | 의미 |
|---|---|---|
| 네비게이션 배경 변경 | **60px** | 스크롤 60px 이상이면 배경색 변경 |
| 스크롤 탑 버튼 | **300px** | 스크롤 300px 이상이면 버튼 표시 |
| 스크롤 애니메이션 threshold | **0.2** | 섹션이 20% 보이면 나타남 |

## 상태 → 렌더링 흐름

모든 기능을 **"이벤트 → 상태 변경 → 화면 업데이트"** 구조로 만들었습니다.
이벤트 핸들러는 상태만 바꾸고, 화면은 render 함수가 그립니다.

| 흐름 | 이벤트 | 상태 | 화면 변화 |
|---|---|---|---|
| 다크 모드 | 토글 버튼 click | `theme` (`light` / `dark`) | `<html data-theme>` 변경 → CSS 변수 전체 교체 |
| GitHub 프로젝트 | 페이지 로드, 다시 시도 click | `projectState.status` (`loading` / `success` / `error` / `empty`) | 로딩 문구 / 카드 / 에러+재시도 / 빈 메시지 |
| 문의 폼 | submit, input | `errors` 객체 | 입력칸 아래 에러 문구 표시·숨김, 성공 메시지 |

## 실행 방법

```bash
git clone https://github.com/kimjeongkuk/portfolio.git
cd portfolio
code .
```

VS Code에서 `index.html`을 열고 **Go Live**(Live Server)를 누르면 `http://127.0.0.1:5500`에서 열립니다.

## 폴더 구조

```
portfolio/
├── index.html
├── css/style.css
├── js/main.js
├── images/profile.jpg
├── screenshots/
└── README.md
```

## 트러블슈팅

### 1. PowerShell에서 `touch` 명령을 찾을 수 없음
- **원인**: `touch`, 공백으로 여러 폴더를 만드는 `mkdir`은 macOS/Linux 문법
- **해결**: `mkdir css, js, images` (쉼표 구분), `New-Item 파일명 -ItemType File` 사용

### 2. `127.0.0.1` 접속 시 `ERR_SSL_PROTOCOL_ERROR`
- **원인**: 주소가 `https://`로 열림. Live Server는 `http://`만 지원
- **해결**: `http://127.0.0.1:5500/index.html`로 접속하거나 VS Code의 Go Live로 열기

### 3. 창을 좁혀도 모바일 레이아웃으로 바뀌지 않음
- **원인**: 브라우저가 75%로 축소되어 CSS 폭이 768px 이상으로 계산됨
- **해결**: `Ctrl + 0`으로 100% 복원

### 4. 스크롤하면 상단 메뉴가 사라짐
- **원인**: `position: sticky`를 `nav`에 적용. 부모 `header`가 nav와 높이가 같아 붙어 있을 공간이 없음
- **해결**: `sticky`를 `header`로 옮김

### 5. 폼 검증에서 `Cannot read properties of null (reading 'value')`
- **원인**: VS Code에서 `NAME`을 "모두 바꾸기"할 때 대소문자 구분이 꺼져 있어, 소문자 `name` 속성(`id="name"`, `<meta name="viewport">` 등)까지 바뀜
- **해결**: 바뀐 속성을 되돌리고, 이후에는 찾기 창의 `Aa`(대소문자 구분)를 켜고 바꾸기

## GitHub API 참고

- 인증 없이 **시간당 60회** 호출 제한이 있습니다.
- 제한을 넘으면 403 응답이 오며, 이 경우에도 에러 UI("프로젝트를 불러올 수 없습니다" + 다시 시도)가 표시됩니다.
