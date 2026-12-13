console.log('main.js 연결 완료');
// ===== 햄버거 메뉴 토글 =====

// ① DOM 선택: HTML에서 버튼과 메뉴를 찾아 변수에 담는다
//    const = 다시 바꾸지 않을 값 (PDF: var 대신 const/let만 사용)
const navToggle = document.querySelector('.nav__toggle'); // ≡ 버튼
const navMenu = document.querySelector('.nav__menu');     // 메뉴 ul

// ② 이벤트 연결: 버튼이 'click'되면 괄호 안 함수를 실행
//    (PDF: HTML에 onclick 쓰지 않고 addEventListener 사용)
navToggle.addEventListener('click', () => {
  // ③ 상태 변경: active 클래스가 없으면 붙이고, 있으면 뗀다
  navMenu.classList.toggle('active');
});

// ===== 부드러운 스크롤 + 메뉴 자동 닫기 =====

// querySelectorAll: 조건에 맞는 요소를 "전부" 찾음 (메뉴 링크 4개)
const navLinks = document.querySelectorAll('.nav__menu a');

// forEach: 찾은 링크 4개에 하나씩 같은 이벤트를 붙임
navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault(); // 기본 동작(순간이동) 막기 (PDF 요구: preventDefault)

    const targetId = link.getAttribute('href');         // 예: "#about"
    const target = document.querySelector(targetId);    // id="about"인 섹션 찾기

    target.scrollIntoView({ behavior: 'smooth' });      // 부드럽게 이동

    navMenu.classList.remove('active');                 // 모바일 메뉴 닫기
  });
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