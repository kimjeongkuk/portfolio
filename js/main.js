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