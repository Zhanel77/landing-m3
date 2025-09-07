// 1) Burger menu: close on link click + on resize
const navToggle = document.getElementById('nav-toggle');
const nav = document.querySelector('.nav');

function closeMenu(){
  if (navToggle && navToggle.checked) {
    navToggle.checked = false;
  }
}

if (navToggle && nav) {
  // закрываем при клике по ссылке/кнопке внутри меню
  nav.addEventListener('click', (e) => {
    const a = e.target.closest('a, button');
    if (a) closeMenu();
  });

  // закрываем при ресайзе на ширине > 599px
  let lastW = window.innerWidth;
  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    if (w !== lastW) {
      lastW = w;
      if (w > 599) closeMenu();
    }
  });
}


// 2) Scroll-to-top button
const toTop = document.getElementById('to-top');
if (toTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) toTop.classList.add('is-visible');
    else toTop.classList.remove('is-visible');
  });
  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

