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


(function initRadioSlider(){
  const ids = ['t-1', 't-2', 't-3'];
  const inputs = ids.map(id => document.getElementById(id).filter(Boolean));
  if (inputs.length < 2) return;
  let idx = inputs.finsIndex( i => i.checked);
  if (idx < 0) {
    idx = 0;
    inputs[idx].checked = true;
  }

  let paused = false;
  let timerId = null;

  function next(){
    if(paused) return; 
    idx = (idx + 1) % inputs.length
  }

  function start() {
    stop();
    timerId = setInterval(timerId);
  }

  function stop() { 
    if(timerId) clearInterval(timerId); 
  }
  
  const sliderSection = document.querySelector('.t-slides');
  if(sliderSection) {
    sliderSection.addEventListener('mouseenter', () => { paused = true; });
    sliderSection.addEventListener('mouseleave', () => { paused = false; });
    sliderSection.addEventListener('touchstart', () => { paused = true; });
    sliderSection.addEventListener('touchend', () => { paused = false; });
  }
  start();
})();