# 나를 소개하는 반응형 포트폴리오

- **배포 URL**: https://kimjeongkuk.github.io/portfolio/
- **저장소**: https://github.com/kimjeongkuk/portfolio
- **작업 기간**: 2026-12-11 ~ 2026-12-14
- **미션**: 코디세이 AI/SW 기초 · 웹 기초와 프론트엔드 「나를 소개하는 웹페이지 처음부터 만들기」

> 이 README는 미션 문서의 목차(1~8)와 같은 순서로 작성했습니다. 각 요구사항 옆의 **T번호**는 [부록 B. 테스트 결과](#부록-b-테스트-결과-증적)의 시험 번호입니다.

---

## 목차

1. [미션 소개](#1-미션-소개)
2. [최종 결과물](#2-최종-결과물)
3. [과제 목표](#3-과제-목표)
4. [기능 요구 사항](#4-기능-요구-사항)
5. [보너스 과제](#5-보너스-과제)
6. [개발 환경](#6-개발-환경)
7. [제약 사항](#7-제약-사항)
8. [결과 화면](#8-결과-화면)
- [부록 A. 개발 과정 기록](#부록-a-개발-과정-기록)
- [부록 B. 테스트 결과 (증적)](#부록-b-테스트-결과-증적)
- [부록 C. 트러블슈팅](#부록-c-트러블슈팅)
- [부록 D. 커밋 기록](#부록-d-커밋-기록)
- [부록 E. 실행 방법과 폴더 구조](#부록-e-실행-방법과-폴더-구조)

---

## 1. 미션 소개

외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**만으로 반응형 포트폴리오 웹사이트를 처음부터 끝까지 만들었습니다.
화면을 그리는 데서 그치지 않고 **"사용자 이벤트 → 상태 변경 → 화면 업데이트"** 흐름을 기능마다 직접 연결했고,
GitHub API를 연동해 **로딩 / 성공 / 에러 / 빈 상태**를 화면에 표현했습니다.

---

## 2. 최종 결과물

| 조건 | 충족 | 구현 내용 | 확인 |
|---|---|---|---|
| **1. 반응형 웹사이트** | ✅ | 모바일 퍼스트, 768px 브레이크포인트 / Hero·About·Skills·Projects·Contact·Footer 6개 섹션 | T04, T05, T22 |
| **2. 인터랙티브 UI** | ✅ | 다크 모드 토글, 햄버거 메뉴, 부드러운 스크롤, 스크롤 애니메이션, 스크롤 탑 버튼, 네비 스타일 변경 / 폼 유효성 검사 | T06~T17 |
| **3. 외부 API 연동** | ✅ | GitHub API로 내 저장소 목록을 Projects에 카드로 렌더링 / 로딩·에러·빈 상태 UI | T18~T21 |
| **4. 상태 유지** | ✅ | 다크 모드 설정을 localStorage에 저장, 새로고침 후에도 유지 | T12 |
| **5. 배포** | ✅ | GitHub Pages: https://kimjeongkuk.github.io/portfolio/ | T03 |

---

## 3. 과제 목표

미션이 요구하는 "스스로 설명할 수 있어야 하는 6가지"를 **이 프로젝트 코드 기준**으로 정리했습니다.

**3-1. 시맨틱 태그를 왜 사용했고, 어떤 기준으로 구조를 설계했나?**
div만 쓰면 사람도 브라우저도 각 영역의 역할을 알 수 없습니다. `header`(사이트 머리), `nav`(이동 메뉴), `main`(본문), `section`(주제별 묶음), `article`(혼자서도 의미가 있는 프로젝트 카드), `footer`(바닥 정보)로 나누면 코드가 읽기 쉽고, 검색엔진과 스크린리더도 구조를 이해합니다. 섹션은 방문자가 알고 싶은 순서(누구인지 → 무엇을 할 수 있는지 → 무엇을 만들었는지 → 연락 방법)를 기준으로 나눴습니다.

**3-2. Flexbox와 Grid의 차이, 언제 무엇을 선택하나?**
Flexbox는 **한 방향(가로 또는 세로)으로 줄 세우기**, Grid는 **가로·세로 격자 배치**에 맞습니다. 네비게이션은 로고·메뉴·버튼을 한 줄에 양 끝으로 배치하므로 Flexbox를, 프로젝트 카드는 여러 줄·여러 열이고 화면 폭에 따라 열 수가 바뀌어야 하므로 Grid(`repeat(auto-fit, minmax(250px, 1fr))`)를 선택했습니다.

**3-3. querySelector로 DOM을 선택하고 addEventListener로 이벤트를 연결하는 흐름은?**
`document.querySelector('.nav__toggle')`로 요소를 찾아 변수에 담고, `addEventListener('click', 함수)`로 "클릭되면 이 함수를 실행"하도록 등록합니다. 여러 요소는 `querySelectorAll` + `forEach`로 하나씩 연결했습니다. HTML에 `onclick`을 쓰지 않아 구조(HTML)와 동작(JS)이 분리됩니다.

**3-4. 화살표 함수, 구조분해 할당, 배열 메서드(map/filter)는 왜 필요하고 어떻게 썼나?**
- 화살표 함수: 이벤트 핸들러, `renderTheme`, `createCard` 등 짧은 함수를 간결하게 작성
- 구조분해 할당: `({ name, description, html_url, language, stargazers_count })`로 API 데이터에서 필요한 값만 꺼냄, `const { status, repos } = projectState`
- map: 저장소 배열 → 카드 HTML 배열로 변환 / forEach: 메뉴 링크·섹션·입력칸 순회

**3-5. fetch와 async/await로 비동기 데이터를 가져오고, 로딩/성공/실패를 UI로 어떻게 표현했나?**
`await fetch(API_URL)`로 응답을 기다리고 `await response.json()`으로 배열로 바꿉니다. 시작할 때 상태를 `loading`, 성공하면 저장소 수에 따라 `success` 또는 `empty`, 실패하면 `catch`에서 `error`로 바꾸고, `renderProjects()`가 상태에 맞는 화면(로딩 문구 / 카드 / 에러+재시도 / 빈 메시지)을 그립니다. `fetch`는 403·404에도 에러를 던지지 않으므로 `response.ok`를 직접 확인해 `throw`합니다.

**3-6. 하나의 기능에서 이벤트 → 상태 변경 → DOM 업데이트는 어떻게 연결되나? (다크 모드)**
① 🌙 버튼 `click` → ② 핸들러가 `theme`을 `'dark'`로 바꾸고 `localStorage`에 저장 → ③ `renderTheme()`이 `<html data-theme="dark">`로 바꾸고 아이콘을 ☀️로 변경 → ④ CSS `[data-theme="dark"]` 변수가 적용되어 전체 색이 바뀜. 핸들러는 상태만 바꾸고, 화면은 render 함수가 담당합니다.

---

## 4. 기능 요구 사항

### 4-1. 프로젝트 기본 구성

| 요구사항 | 충족 | 구현 / 근거 | 확인 |
|---|---|---|---|
| `index.html`, `css/`, `js/`, `images/` 역할 분리 | ✅ | [부록 E 폴더 구조](#부록-e-실행-방법과-폴더-구조) | - |
| 외부 스타일시트·JS 파일 연결 | ✅ | `<link rel="stylesheet" href="css/style.css">`, `<script src="js/main.js" defer>` | T01, T02 |
| VS Code + Live Server 실시간 개발 환경 | ✅ | 저장 시 `http://127.0.0.1:5500` 자동 반영 | - |

### 4-2. HTML 구조 (시맨틱 마크업)

| 요구사항 | 충족 | 구현 / 근거 | 확인 |
|---|---|---|---|
| div만 쓰지 않고 시맨틱 태그 사용 | ✅ | `header`, `nav`, `main`, `section`, `article`(프로젝트 카드), `footer` | - |
| Hero (인사말, CTA 버튼) | ✅ | `#hero` / View Projects, Contact 버튼 | - |
| About (자기소개, 프로필 이미지) | ✅ | `#about` / `images/profile.jpg` | - |
| Skills (기술 스택 목록) | ✅ | `#skills` / `ul.skills__list` | - |
| Projects (GitHub API 연동 카드) | ✅ | `#projects` / `.projects__grid`에 JS로 카드 생성 | T18 |
| Contact (문의 폼) | ✅ | `#contact` / 이름·이메일·메시지 | - |
| Footer (저작권, 소셜 링크) | ✅ | © 2026, GitHub·LinkedIn 링크 | - |
| 네비게이션 앵커 링크 | ✅ | `href="#about"`, `#skills`, `#projects`, `#contact` | T07 |
| 모든 이미지에 의미 있는 alt | ✅ | `alt="김정국의 프로필 사진"` | - |
| 폼 요소 `<label>` 연결 (for-id) | ✅ | `for="name"`↔`id="name"`, `email`, `message` | - |

### 4-3. CSS 스타일링 (레이아웃 & 반응형)

| 요구사항 | 충족 | 구현 / 근거 | 확인 |
|---|---|---|---|
| 외부 스타일시트 `css/style.css` | ✅ | | T01 |
| CSS 변수(`:root`)로 색상·폰트·간격 정의 | ✅ | `--color-bg`, `--color-text`, `--color-primary`, `--font-base`, `--space-sm~xl`, `--radius`, `--shadow` | - |
| 다크 모드 변수 별도 정의 | ✅ | `[data-theme="dark"] { 같은 변수 이름, 다른 값 }` | T11 |
| 네비게이션 Flexbox (로고 왼쪽, 메뉴 오른쪽) | ✅ | `nav { display: flex; justify-content: space-between; }` | - |
| Projects 카드 Grid (`auto-fit`, `minmax`) | ✅ | `grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))` | T22 |
| 모바일 퍼스트 | ✅ | 기본 스타일 = 모바일, `min-width` 미디어 쿼리로 확장 | T04 |
| 브레이크포인트 768px / 1024px | ✅ | 768px: 메뉴·햄버거 전환 / 1024px: Hero 제목 확대, 카드 3열 | T05, T22 |
| 모바일에서 네비 숨김 + 햄버거 표시 | ✅ | `.nav__menu { display: none }`, 768px 이상 `.nav__toggle { display: none }` | T04 |
| 버튼·카드 hover + transition | ✅ | `.btn:hover`, `.project-card:hover` + `transition` | T22 |
| 카드 box-shadow | ✅ | `.project-card { box-shadow: var(--shadow) }` | - |

#### 왜 모바일 퍼스트로 작성했나

| 이유 | 설명 |
|---|---|
| **성능** | 휴대폰은 기본 CSS만 적용하고, 큰 화면용 규칙(`@media (min-width: ...)`)은 조건이 맞을 때만 더해집니다. 저사양 기기와 느린 네트워크에서 덮어쓰기(override) 계산이 적습니다. |
| **진입점 단순화** | 가장 단순한 1열 레이아웃에서 시작해 화면이 넓어질 때 규칙을 **추가**만 합니다. 데스크톱부터 만들면 작은 화면에서 숨기고 되돌리는 코드가 많아집니다. |
| **핵심 내용 우선** | 좁은 화면에 꼭 필요한 것부터 배치하므로 콘텐츠의 우선순위가 분명해집니다. |
| **유지보수** | `min-width`만 사용해 브레이크포인트 순서(768px → 1024px)대로 위에서 아래로 쌓이므로 읽고 고치기 쉽습니다. |

#### 브레이크포인트별 화면

| 화면 폭 | 적용 규칙 | 화면 변화 |
|---|---|---|
| 기본 (~767px, 모바일) | 기본 스타일 | 메뉴 숨김 + 햄버거 표시, 카드는 Grid `auto-fit`으로 1~2열 |
| 768px~ (태블릿) | `@media (min-width: 768px)` | 메뉴 가로 표시, 햄버거 숨김 |
| 1024px~ (데스크톱) | `@media (min-width: 1024px)` | Hero 제목 확대, 카드 3열 |

### 4-4. JavaScript 기초 (DOM & 이벤트)

| 요구사항 | 충족 | 구현 / 근거 | 확인 |
|---|---|---|---|
| JS 파일을 `defer`로 연결 | ✅ | `<script src="js/main.js" defer></script>` | T02 |
| `var` 대신 `const`, `let`만 사용 | ✅ | 바뀌는 값(`theme`, `errors`, `projectState`)만 `let` | [7-2](#7-2-코드-스타일-점검) |
| `onclick` 대신 `addEventListener` | ✅ | | [7-2](#7-2-코드-스타일-점검) |
| `querySelector`, `querySelectorAll`로 선택 | ✅ | `.nav__toggle`, `.nav__menu a`, `main section` 등 | - |
| `textContent`, `innerHTML`로 내용 변경 | ✅ | 테마 아이콘·에러 문구: `textContent` / 카드·상태 영역: `innerHTML` | - |
| `classList.add`, `remove`, `toggle` | ✅ | `scrolled`, `show`, `visible`(add/remove), `active`, `invalid`(toggle) | - |
| `click`, `submit`, `scroll`, `input` 이벤트 | ✅ | 메뉴·버튼(click), 폼(submit·input), 창(scroll) | - |
| `event.preventDefault()` | ✅ | 앵커 이동, 폼 제출 | T07, T14 |

### 4-5. 인터랙션 구현

| 요구사항 | 충족 | 구현 / 근거 | 확인 |
|---|---|---|---|
| a. 햄버거 메뉴 토글 (`classList.toggle('active')`) | ✅ | 클릭 시 열림/닫힘, 메뉴 항목 클릭 시 자동 닫힘 | T06 |
| b. 부드러운 스크롤 | ✅ | `scrollIntoView({ behavior: 'smooth' })` + `scroll-margin-top` | T07 |
| c. 스크롤 탑 버튼 | ✅ | **300px** 이상 표시, 클릭 시 맨 위로 (`TOP_BTN_POINT`) | T10 |
| d. 네비게이션 스타일 변경 | ✅ | **60px** 이상 배경색 변경 (`NAV_SCROLL_POINT`) | T09 |
| e. 다크 모드 (localStorage 유지) | ✅ | ① `localStorage.setItem('theme')` 저장 ② `data-theme` 속성으로 CSS 변수 전환 ③ `classList.toggle('dark')`로 class 토글 (토글 버튼 강조) | T11, T12 |
| f. 스크롤 애니메이션 (Intersection Observer) | ✅ | **threshold 0.2** (`REVEAL_THRESHOLD`) | T13 |

> **기준값 명시**: 네비 배경 변경 60px / 스크롤 탑 버튼 300px / Intersection Observer threshold 0.2 (모두 미션 권장값 그대로 사용)

### 4-6. 폼 UX

| 요구사항 | 충족 | 구현 / 근거 | 확인 |
|---|---|---|---|
| Contact 문의 폼 (이름, 이메일, 메시지) | ✅ | | - |
| 필수값 검증 (빈 필드 제출 불가) | ✅ | `trim()` 후 빈 값이면 "필수 입력 항목입니다." | T14 |
| 이메일 형식 검증 | ✅ | 정규식 `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` | T15 |
| 에러 메시지를 입력 필드 근처에 표시 | ✅ | 각 입력칸 바로 아래 `p.error-msg` + 빨간 테두리 | T14, T16 |
| 제출 시 `preventDefault()` + 성공 메시지 | ✅ | "문의가 전송되었습니다. 감사합니다!" + `form.reset()` | T17 |

### 4-7. ES6+ 문법 & 배열 메서드

| 요구사항 | 충족 | 구현 / 근거 |
|---|---|---|
| 화살표 함수 | ✅ | 모든 이벤트 핸들러, `renderTheme`, `getErrors`, `renderProjects`, `createCard` |
| 템플릿 리터럴로 HTML 동적 생성 | ✅ | `createCard()`의 카드 HTML, 에러 상태 HTML, `API_URL` |
| 구조분해 할당 | ✅ | `createCard({ name, description, ... })`, `const { status, repos } = projectState` |
| `map`: GitHub 데이터 → HTML 카드 | ✅ | `repos.map(createCard).join('')` |
| `filter`: 특정 조건 프로젝트 표시 (선택) | ➖ | 미구현 (선택 항목) |
| `forEach`: 배열 순회 | ✅ | 메뉴 링크, 섹션, 입력칸, observer entries |

### 4-8. 비동기 처리 & API 연동

| 요구사항 | 충족 | 구현 / 근거 | 확인 |
|---|---|---|---|
| `fetch` + `async/await`로 GitHub API 호출 | ✅ | `https://api.github.com/users/kimjeongkuk/repos?sort=updated` | T18 |
| 로딩 상태: "로딩 중..." | ✅ | `status: 'loading'` | T20 |
| 성공 상태: 카드 리스트 | ✅ | `status: 'success'` | T18 |
| 에러 상태: 메시지 + 재시도 버튼 | ✅ | "프로젝트를 불러올 수 없습니다" + [다시 시도] | T19 |
| 빈 상태: "표시할 프로젝트가 없습니다" | ✅ | `status: 'empty'` | T21 |
| `try/catch`로 에러 처리 | ✅ | `response.ok`가 false면 `throw` → `catch`에서 error 상태 | T19 |

### 4-9. 상태 관리 패턴

"사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름 **3가지 구현** (미션 요구: 3가지 이상)

| 흐름 | 이벤트 | 상태 | 렌더링 함수 | 화면 변화 |
|---|---|---|---|---|
| 예시 1. 다크 모드 | 토글 `click` | `theme` | `renderTheme()` | 테마 전체 스타일 변경 |
| 예시 2. API 호출 | 로드, [다시 시도] `click` | `projectState.status` | `renderProjects()` | Projects 섹션 4가지 화면 |
| 예시 3. 폼 입력 | `submit`, `input` | `errors` | `renderErrors()` | 에러 메시지 표시/숨김 |
| 예시 4. 필터 (선택) | - | - | - | 미구현 |

**구조 검증**: 코드를 고치지 않고 콘솔에서 상태만 바꿔도 화면이 바뀝니다. (T20, T21)
```js
projectState = { status: 'loading', repos: [] }; renderProjects(); // → "로딩 중..."
projectState = { status: 'empty', repos: [] }; renderProjects();   // → "표시할 프로젝트가 없습니다."
```

### 4-10. 배포

| 요구사항 | 충족 | 확인 |
|---|---|---|
| GitHub Pages로 배포 | ✅ https://kimjeongkuk.github.io/portfolio/ | T03 |
| 배포 URL에서 반응형 레이아웃 동작 | ✅ | T23 |
| 배포 URL에서 인터랙션 동작 (햄버거, 다크 모드, 스크롤 등) | ✅ | T23 |
| 배포 URL에서 GitHub API 연동 | ✅ | T23 |
| 배포 URL에서 폼 유효성 검사 | ✅ | T23 |
| README: 프로젝트 설명, 사용 기술, 배포 URL, 스크린샷 | ✅ | 본 문서 1·6·8장 |

---

## 5. 보너스 과제

| 보너스 | 상태 | 비고 |
|---|---|---|
| 1. 프로젝트 언어별 필터링 (`array.filter()`) | ➖ 미구현 | 상태 흐름 예시 4로 추가 가능 |
| 2. Hero 타이핑 효과 | ➖ 미구현 | |
| 3. Formspree / EmailJS 실제 메일 전송 | ➖ 미구현 | 현재는 화면 내 성공 메시지만 표시 |
| 4. `prefers-color-scheme` 시스템 다크 모드 감지 | ➖ 미구현 | |

---

## 6. 개발 환경

| 항목 | 내용 |
|---|---|
| 언어 | 순수 HTML5, CSS3, JavaScript(ES6+) |
| 외부 라이브러리 | **사용하지 않음** (React, Vue, jQuery, Bootstrap, Tailwind CSS 등 미사용) |
| 아이콘·웹 폰트 | 미사용 (아이콘은 텍스트 기호 ≡ ↑ 🌙 ☀️ 사용) |
| OS / 터미널 | Windows, PowerShell |
| 에디터 | VS Code + Live Server |
| 버전 관리 | Git 2.56, GitHub |
| 브라우저 | Microsoft Edge (최신, Chromium 기반) |
| 배포 | GitHub Pages |

---

## 7. 제약 사항

### 7-1. 핵심 목표
UI 품질보다 **"이벤트 → 상태 → 렌더링" 흐름 이해**를 우선했습니다. 세 기능(다크 모드, 폼, API)을 모두 "상태 변수 + render 함수" 구조로 통일했습니다. ([4-9](#4-9-상태-관리-패턴))

### 7-2. 코드 스타일 점검

| 제약 | 지킴 | 확인 방법 |
|---|---|---|
| `var` 대신 `const`, `let` | ✅ | 아래 명령 결과 0건 |
| HTML에 `onclick` 대신 `addEventListener` | ✅ | 아래 명령 결과 0건 |
| 인라인 스타일(`style="..."`) 금지 | ✅ | 아래 명령 결과 0건 |

```powershell
# 프로젝트 폴더에서 실행 → 아무것도 출력되지 않으면 통과
Select-String -Path index.html, js/main.js -Pattern '\bvar ', 'onclick', 'style="'
```

### 7-3. 브라우저
최신 Chromium 기반 브라우저(Microsoft Edge)에서 전 기능 동작 확인. Chrome과 같은 엔진입니다.

### 7-4. 제출물

| 제출물 | 내용 |
|---|---|
| GitHub 저장소 URL | https://github.com/kimjeongkuk/portfolio |
| 배포 사이트 URL | https://kimjeongkuk.github.io/portfolio/ |
| 스크린샷 | 데스크톱 / 모바일 / 다크 모드 ([8장](#8-결과-화면)) |

### 7-5. GitHub API 주의사항
- 인증 없이 **시간당 60회** 제한 → 개발 중 Live Server 자동 새로고침으로 호출이 반복되지 않도록 주의
- 레이트 리밋(403) 발생 시: `response.ok`가 false → `throw` → `catch` → **에러 상태 UI** 표시 (404로 같은 경로 시험 완료, T19)

---

## 8. 결과 화면

### 데스크톱 / 모바일 / 다크 모드

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱 화면](screenshots/desktop.png) | ![모바일 화면](screenshots/mobile.png) | ![다크 모드 화면]

### 자기소개 (About)

![About 섹션 자기소개](screenshots/about.png)
(screenshots/dark.png) |

### 상태별 UI

| 상태 | 화면 표시 | 확인 |
|---|---|---|
| 로딩 중 | "로딩 중..." | T20 |
| 성공 | 저장소 카드 목록 (5개) | T18 |
| 에러 | "프로젝트를 불러올 수 없습니다." + [다시 시도] | T19 |
| 빈 데이터 | "표시할 프로젝트가 없습니다." | T21 |

---

## 부록 A. 개발 과정 기록

| 단계 | 날짜 | 내용 |
|---|---|---|
| M0 | 12-11 | 폴더·파일 생성(PowerShell), VS Code + Live Server, `index.html` 뼈대, CSS·JS(`defer`) 연결 확인 |
| Git | 12-13 | `git config`(이름, GitHub noreply 이메일), `git init -b main`, 첫 커밋, `remote add`, `push -u`, GitHub Pages 설정 |
| M1 | 12-13 | 시맨틱 구조와 6개 섹션, 중복 body 태그 정리, 이름·링크·프로필 사진 |
| M2 | 12-13 | `:root` / `[data-theme="dark"]` 변수, 직접 쓴 색을 변수로 교체, 원형 프로필, `.btn` hover |
| M3 | 12-13 | 모바일 퍼스트 네비게이션, 768px 미디어 쿼리 |
| M4 | 12-13 | 햄버거 토글, 부드러운 스크롤 + 메뉴 자동 닫기, sticky를 header로 이동 |
| M5 | 12-13 | 60px 네비 배경 변경, 300px 스크롤 탑 버튼 |
| M6 | 12-13 | 다크 모드 상태(`theme`) + `renderTheme()`, localStorage 저장 |
| M7 | 12-13 | Intersection Observer 스크롤 애니메이션 (threshold 0.2) |
| M8 | 12-14 | 폼 필수값·이메일 검증, 입력 중 에러 갱신, 성공 메시지 |
| M9 | 12-14 | GitHub API `fetch`, 4가지 상태 렌더링, 카드 Grid·hover |
| M10 | 12-14 | 4가지 상태 시험, 스크린샷, README 작성 |

**Git 초기 설정 명령어 기록**
```powershell
git config --global user.name "김정국"
git config --global user.email "<GitHub noreply 주소>"   # 실제 이메일 대신 GitHub 비공개 주소 사용
git init -b main
git add .
git commit -m "Feat: 프로젝트 폴더 구조와 HTML 섹션 초안 작성"
git remote add origin https://github.com/kimjeongkuk/portfolio.git
git push -u origin main
```

---

## 부록 B. 테스트 결과 (증적)

시험 환경: Windows, Microsoft Edge(최신), Live Server `http://127.0.0.1:5500` / 배포 URL

| No | 시험 항목 | 방법 | 기대 결과 | 결과 |
|---|---|---|---|---|
| T01 | CSS 연결 | `h1 { color: teal }` 적용 | 제목 색 변경 | ✅ |
| T02 | JS 연결 (`defer`) | `Ctrl + Shift + J` 콘솔 | `main.js 연결 완료` 출력 | ✅ |
| T03 | 배포 | 배포 URL 접속 | 로컬과 같은 화면 | ✅ |
| T04 | 반응형 (모바일) | 창 좁히기 / 확대 | 메뉴 숨김, `≡` 표시 | ✅ |
| T05 | 반응형 (768px 이상) | 넓은 창 | 메뉴 가로 표시, `≡` 숨김 | ✅ |
| T06 | 햄버거 메뉴 | `≡` 두 번 클릭 | 열림 → 닫힘 | ✅ |
| T07 | 부드러운 스크롤 | 메뉴 클릭 | 부드럽게 이동, 모바일 메뉴 닫힘 | ✅ |
| T08 | 상단 메뉴 고정 | 끝까지 스크롤 | 메뉴 계속 보임 | ✅ |
| T09 | 네비 배경 변경 | 60px 이상 스크롤 | 연한 청록 배경 | ✅ |
| T10 | 스크롤 탑 버튼 | 300px 이상 스크롤 후 클릭 | 표시 → 맨 위 이동 → 숨김 | ✅ |
| T11 | 다크 모드 전환 | 🌙 / ☀️ 클릭 | 전체 테마 전환, 아이콘 변경 | ✅ |
| T12 | 다크 모드 유지 | 다크 상태에서 `F5` | 다크 유지 | ✅ |
| T13 | 스크롤 애니메이션 | 콘솔 `.reveal` / `.reveal.visible` 개수 | 5 / 5 | ✅ |
| T14 | 폼 필수값 | 빈 칸으로 Send | 3칸 에러 + 빨간 테두리, 새로고침 없음 | ✅ |
| T15 | 이메일 형식 | `abc` 입력 후 Send | "올바른 이메일 형식이 아닙니다." | ✅ |
| T16 | 실시간 에러 갱신 | 에러 칸에 입력 | 해당 칸 에러 즉시 사라짐 | ✅ |
| T17 | 전송 성공 | 올바르게 입력 후 Send | 성공 메시지 + 입력칸 비움 | ✅ |
| T18 | API 성공 | 정상 로드 | 저장소 카드 5개 | ✅ |
| T19 | API 에러 | 없는 아이디로 변경 | 에러 메시지 + [다시 시도], 콘솔 `HTTP 404` | ✅ |
| T20 | API 로딩 | 콘솔에서 `status: 'loading'` 렌더링 | "로딩 중..." | ✅ |
| T21 | API 빈 상태 | 콘솔에서 `status: 'empty'` 렌더링 | "표시할 프로젝트가 없습니다." | ✅ |
| T22 | 카드 반응형·hover | 창 폭 변경, 마우스 올리기 | 열 수 자동 변경, 카드 떠오름 | ✅ |
| T23 | 배포 URL 전 기능 | 배포 URL에서 T04~T18 반복 | 로컬과 동일 동작 | ✅ |

---

## 부록 C. 트러블슈팅

### C-1. PowerShell에서 `touch` 명령을 찾을 수 없음
- **증상**: `touch : 'touch' 용어가 ... 인식되지 않습니다`, `mkdir : 'js' 인수를 허용하는 위치 매개 변수를 찾을 수 없습니다`
- **원인**: `touch`, 공백으로 여러 폴더를 만드는 `mkdir`은 macOS/Linux 문법
- **해결**: `mkdir css, js, images` (쉼표 구분), `New-Item 파일명 -ItemType File`

### C-2. `127.0.0.1` 접속 시 `ERR_SSL_PROTOCOL_ERROR`
- **원인**: 주소가 `https://`로 열림. Live Server는 `http://`만 지원
- **해결**: `http://127.0.0.1:5500/index.html`로 접속하거나 Go Live로 열기

### C-3. 창을 좁혀도 모바일 레이아웃으로 바뀌지 않음
- **원인**: 브라우저가 75%로 축소되어 CSS 폭이 768px 이상으로 계산됨
- **해결**: `Ctrl + 0`으로 100% 복원

### C-4. 스크롤하면 상단 메뉴가 사라짐
- **원인**: `position: sticky`를 `nav`에 적용. 부모 `header`가 nav와 높이가 같아 붙어 있을 공간이 없음
- **해결**: `sticky`를 `header`로 옮김 (`z-index: 100`)

### C-5. 폼 검증에서 `Cannot read properties of null (reading 'value')`
- **증상**: Send를 눌러도 반응 없음
- **원인**: VS Code "모두 바꾸기"에서 대소문자 구분이 꺼져 있어 `NAME` 외에 소문자 `name` 속성(`id="name"`, `for="name"`, `<meta name="viewport">`)까지 바뀜
- **확인 방법**: 에러 문구가 `undefined` → `null`로 바뀐 것으로 "요소를 찾지 못함"을 확인
- **해결**: `"김정국"` → `"name"`, `김정국=` → `name=`으로 복구. 이후 찾기 창 `Aa`(대소문자 구분) 사용
- **교훈**: 콘솔 에러는 버튼을 누른 **뒤에** 확인해야 보임

### C-6. 스크린샷이 0KB로 저장됨
- **원인**: 캡처 도구에 그림이 열리기 전에 저장
- **해결**: 캡처 알림을 클릭해 그림을 확인한 뒤 `Ctrl + S`

---

## 부록 D. 커밋 기록

전체 기록은 `git log --oneline`으로 확인할 수 있습니다.

| 순서 | 커밋 메시지 | 단계 |
|---|---|---|
| 1 | Feat: 프로젝트 폴더 구조와 HTML 섹션 초안 작성 | M0·M1 |
| 2 | Feat: 프로필 정보와 사진 추가, 중복 body 태그 수정 | M1 |
| 3 | Feat: CSS 변수와 다크 테마 변수 정의, 프로필 사진 스타일 적용 | M2 |
| 4 | Feat: 버튼 스타일과 hover 전환 효과 추가 | M2 |
| 5 | Feat: 모바일 퍼스트 네비게이션 반응형 적용 | M3 |
| 6 | Feat: 햄버거 메뉴 토글과 부드러운 스크롤 구현 | M4 |
| 7 | Feat: 스크롤 위치에 따른 네비 배경 변경과 탑 버튼 구현 | M5 |
| 8 | Feat: 다크 모드 토글과 localStorage 설정 저장 | M6 |
| 9 | Feat: Intersection Observer 스크롤 애니메이션 구현 | M7 |
| 10 | Fix: 일괄 바꾸기로 손상된 name 속성 복구 | M8 |
| 11 | Feat: 문의 폼 필수값 검증과 에러 메시지 표시 | M8 |
| 12 | Feat: 이메일 형식 검증, 실시간 에러 갱신, 전송 성공 메시지 | M8 |
| 13 | Feat: GitHub 저장소 목록 연동과 로딩·성공·에러·빈 상태 UI | M9 |
| 14 | Docs: 미션 목차 기준 README와 작업 기록 작성 | M10 |

커밋 규칙: `Feat`(기능) / `Fix`(수정) / `Docs`(문서) / `Refactor`(구조 개선) + 한국어 요약

---

## 부록 E. 실행 방법과 폴더 구조

### 실행
```bash
git clone https://github.com/kimjeongkuk/portfolio.git
cd portfolio
code .
```
VS Code에서 `index.html`을 열고 **Go Live**를 누르면 `http://127.0.0.1:5500`에서 열립니다. (`https://`가 아닌 `http://`)

### 폴더 구조
```
portfolio/
├── index.html          # 메인 페이지 (시맨틱 마크업, 6개 섹션)
├── css/
│   └── style.css       # CSS 변수, 다크 테마, 반응형, 컴포넌트 스타일
├── js/
│   └── main.js         # defer 연결. 인터랙션, 폼 검증, API 연동
├── images/
│   └── profile.jpg     # 프로필 사진
├── screenshots/        # README용 캡처 (desktop, mobile, dark)
└── README.md
```