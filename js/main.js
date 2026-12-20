console.log('main.js 연결 완료');
// ===== 햄버거 메뉴 토글 =====

// ① DOM 선택: HTML에서 버튼과 메뉴를 찾아 변수에 담는다
//    con//    const = 다시 바꾸지 않을 값 (PDF: const/let만 사용)
const navToggle = document.querySelector('.nav__toggle'); // ≡ 버튼
const navMenu = document.querySelector('.nav__menu');     // 메뉴 ul

// ② 이벤트 연결: 버튼이 'click'되면 괄호 안 함수를 실행
//    (PDF: HTML 속성 대신 addEventListener로 이벤트 연결)
navToggle.addEventListener('click', () => {
  // ③ 상태 변경: active 클래스가 없으면 붙이고, 있으면 뗀다
  navMenu.classList.toggle('active');
});


// ===== 부드러운 스크롤 + 메뉴 자동 닫기 (이벤트 위임) =====
// 링크 4개에 각각 거는 대신, 부모 ul(navMenu)에 리스너 1개만 등록
// → 메뉴 항목이 늘어나도 코드 수정 불필요, 리스너 중복 등록 위험 없음
navMenu.addEventListener('click', (event) => {
  const link = event.target.closest('a'); // 클릭한 곳에서 가장 가까운 <a> 찾기
  if (!link) return;                      // 링크가 아닌 빈 공간 클릭은 무시

  event.preventDefault();                 // 기본 동작(순간이동) 막기
  const target = document.querySelector(link.getAttribute('href')); // 예: #about 섹션
  target.scrollIntoView({ behavior: 'smooth' });
  navMenu.classList.remove('active');     // 모바일 메뉴 닫기
});

// ===== 스크롤 60px 이상이면 메뉴 배경색 변경 =====

const header = document.querySelector('.header');
const NAV_SCROLL_POINT = 60; // 기준값 (README에 명시할 값)

// window 전체에 scroll 이벤트 연결: 스크롤할 때마다 실행됨
window.addEventListener('scroll', () => {
  if (window.scrollY >= NAV_SCROLL_POINT) {
    header.classList.add('scrolled');     // 60px 이상 → 클래스 붙이기
  } else {
    header.classList.remove('scrolled');  // 60px 미만 → 클래스 떼기
  }
});

// ===== 스크롤 탑 버튼 =====

const scrollTopBtn = document.querySelector('.scroll-top');
const TOP_BTN_POINT = 300; // 기준값 (README에 명시할 값)

// 스크롤할 때: 300px 이상이면 버튼 보이기
window.addEventListener('scroll', () => {
  if (window.scrollY >= TOP_BTN_POINT) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
});

// 버튼 클릭할 때: 맨 위(top: 0)로 부드럽게 이동
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== 다크 모드 토글 =====

const themeToggle = document.querySelector('.theme-toggle'); // 🌙 버튼
const root = document.documentElement;                       // <html> 태그

let theme = localStorage.getItem('theme') || 'light'; // 저장된 값이 있으면 그걸 쓰고, 없으면(null) 'light'

// ② 렌더링 함수: 상태(theme)를 보고 화면을 맞춤
const renderTheme = () => {
  root.setAttribute('data-theme', theme);               // <html data-theme="dark"> 또는 "light"
  root.classList.toggle('dark', theme === 'dark');        // ★ 추가: class 토글 (상태를 class로도 표시)
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙'; // 버튼 아이콘도 상태에 맞게
};

// ③ 이벤트: 클릭하면 상태만 바꾸고 → 렌더링 함수 호출
themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark'; 
  localStorage.setItem('theme', theme);
  renderTheme();
});

renderTheme(); // 처음 페이지가 열릴 때 한 번 그리기

// ===== 스크롤 애니메이션 (Intersection Observer) =====

const REVEAL_THRESHOLD = 0.2; // 기준값: 20% 보이면 나타남 (README에 명시할 값)
const sections = document.querySelectorAll('main section');

// 감시원 만들기: 지켜보던 요소가 화면에 들어오면 함수 실행
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {               // 화면에 들어왔으면
      entry.target.classList.add('visible');  // visible 붙여서 나타나게
      observer.unobserve(entry.target);       // 한 번 나타났으면 더 감시 안 함
    }
  });
}, { threshold: REVEAL_THRESHOLD });

// 각 섹션에 reveal 붙이고 감시 시작
sections.forEach((section) => {
  section.classList.add('reveal');
  observer.observe(section);
});

// ===== Contact 폼 유효성 검사 =====

const form = document.querySelector('.contact__form');
const successMsg = document.querySelector('.form-success'); // 성공 메시지 자리
const FIELDS = ['name', 'email', 'message'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // ← 추가: 이메일 모양 검사용 검사할 입력칸 id 목록

let errors = {}; // ① 상태: { name: '에러문구', ... } 형태. 비어 있으면 문제 없음

// 검사 함수: 지금 입력값을 보고 에러 목록을 만들어 돌려줌
const getErrors = () => {
  const result = {};
  FIELDS.forEach((field) => {
    const value = document.getElementById(field).value.trim(); // id="name" 등으로 직접 찾기; // trim: 앞뒤 공백 제거 (공백만 입력한 경우도 빈 칸으로)
        if (value === '') {
      result[field] = '필수 입력 항목입니다.';
    } else if (field === 'email' && !EMAIL_PATTERN.test(value)) {
      result[field] = '올바른 이메일 형식이 아닙니다. (예: name@example.com)';
    }
  });
  return result;
};

// ② 렌더링 함수: errors 상태를 보고 화면에 에러 표시/숨김
const renderErrors = () => {
  FIELDS.forEach((field) => {
    const input = document.getElementById(field);
    const errorEl = input.nextElementSibling;           // 입력칸 바로 다음의 <p class="error-msg">
    errorEl.textContent = errors[field] || '';          // 에러 있으면 문구, 없으면 빈칸
    input.classList.toggle('invalid', Boolean(errors[field])); // 에러 있으면 빨간 테두리
  });
};

// ③ 이벤트: 전송하면 → 기본 동작 막고 → 상태 갱신 → 렌더링
form.addEventListener('submit', (event) => {
  event.preventDefault(); // 페이지 새로고침(기본 전송) 막기 (PDF 요구)
  errors = getErrors();
  renderErrors();

  const isValid = Object.keys(errors).length === 0;            // ★ 에러 개수가 0이면 통과
  successMsg.textContent = isValid ? '문의가 전송되었습니다. 감사합니다!' : ''; // ★
  if (isValid) {
    form.reset();                                              // ★ 입력칸 비우기
  }
});

// 입력할 때마다: 에러가 떠 있던 칸이면 다시 검사해서 바로 갱신
form.addEventListener('input', (event) => {
  const field = event.target.id;          // 지금 입력 중인 칸의 id (name/email/message)
  successMsg.textContent = '';            // 다시 입력하기 시작하면 성공 메시지는 지움
  if (!errors[field]) return;             // 에러가 없던 칸은 제출 전까지 조용히 둠

  errors[field] = getErrors()[field];     // 이 칸만 다시 검사 (고쳐졌으면 undefined)
  renderErrors();
});

// ===== GitHub API: 저장소 목록 (상태 → 렌더링) =====

const GITHUB_USER = 'kimjeongkuk';
const API_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated`;

// 포트폴리오에 보여 주지 않을 저장소 이름
const HIDDEN_REPOS = ['test'];


const statusEl = document.querySelector('.projects__status'); // 로딩/에러/빈 메시지 자리
const gridEl = document.querySelector('.projects__grid');     // 카드가 들어갈 자리

// ① 상태
let projectState = { status: 'loading', repos: [] };

// 외부 문자열 안전 처리: 저장소 설명에 <, > 같은 기호가 있어도 HTML로 해석되지 않게
const escapeHTML = (text) =>
  text.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

// 저장소 1개 → 카드 HTML 1개
// ({ name, ... }) = 구조분해 할당: 객체에서 필요한 값만 꺼내 변수로 (PDF 요구)
const createCard = ({ name, description, html_url, language, stargazers_count }) => `
  <article class="project-card">
    <h3>${escapeHTML(name)}</h3>
    <p>${escapeHTML(description || '설명이 없습니다.')}</p>
    <div class="project-card__meta">
      <span>${escapeHTML(language || 'N/A')}</span>
      <span>★ ${stargazers_count}</span>
    </div>
    <a href="${html_url}" target="_blank" rel="noopener">GitHub에서 보기 →</a>
  </article>
`;

// ② 렌더링: 상태를 보고 4가지 중 하나만 화면에 그림
const renderProjects = () => {
  const { status, repos } = projectState; // 구조분해 할당
  gridEl.innerHTML = '';

  if (status === 'loading') {
    statusEl.innerHTML = '<p class="loading">로딩 중...</p>';
  } else if (status === 'error') {
    statusEl.innerHTML = `
      <p>프로젝트를 불러올 수 없습니다.</p>
      <button type="button" class="btn retry-btn">다시 시도</button>
    `;
  } else if (status === 'empty') {
    statusEl.innerHTML = '<p>표시할 프로젝트가 없습니다.</p>';
  } else {
    statusEl.innerHTML = '';
    gridEl.innerHTML = repos.map(createCard).join(''); // map: 데이터 배열 → 카드 HTML 배열 → 하나로 합침
  }
};

// ③ 데이터 불러오기: 상태만 바꾸고 렌더링 호출
const loadRepos = async () => {
  projectState = { status: 'loading', repos: [] };
  renderProjects();

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {                          // fetch는 403·404여도 에러를 안 던짐 → 직접 확인
      throw new Error(`HTTP ${response.status}`);
    }
    
        const data = await response.json();
    const myRepos = data.filter((repo) =>
      !repo.fork && !HIDDEN_REPOS.includes(repo.name)
    );
    projectState = { status: myRepos.length > 0 ? 'success' : 'empty', repos: myRepos };
    

  } catch (error) {                              // 네트워크 실패, 403(한도 초과) 등 모두 여기로
    console.error('저장소 불러오기 실패:', error);
    projectState = { status: 'error', repos: [] };
  }

  renderProjects();
};

// [다시 시도] 버튼: 상태 영역에 클릭 이벤트를 걸고, 눌린 게 retry-btn이면 다시 불러옴
statusEl.addEventListener('click', (event) => {
  if (event.target.classList.contains('retry-btn')) {
    loadRepos();
  }
});

loadRepos();

/* 다크 모드일 때 토글 버튼 강조 (html.dark 클래스 활용) */
.dark .theme-toggle {
  background: var(--color-primary-soft);
  box-shadow: 0 0 0 2px var(--color-primary);
}