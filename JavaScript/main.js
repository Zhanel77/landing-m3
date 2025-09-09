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


<<<<<<< HEAD
// 3) Slider auto-rotate (t-1 / t-2 / t-3)
(function initRadioSlider(){
  const ids = ['t-1','t-2','t-3'];
  const inputs = ids.map(id => document.getElementById(id)).filter(Boolean);
  if (inputs.length < 2) return;

  let idx = inputs.findIndex(i => i.checked);
  if (idx < 0) idx = 0;
=======
(function initRadioSlider(){
  const ids = ['t-1', 't-2', 't-3'];
  const inputs = ids.map(id => document.getElementById(id).filter(Boolean));
  if (inputs.length < 2) return;
  let idx = inputs.finsIndex( i => i.checked);
  if (idx < 0) {
    idx = 0;
    inputs[idx].checked = true;
  }

>>>>>>> cadb49383b7797b094d490a6535b441b58749791
  let paused = false;
  let timerId = null;

  function next(){
<<<<<<< HEAD
    if (paused) return;
    idx = (idx + 1) % inputs.length;
    inputs[idx].checked = true;
  }

  function start(){ stop(); timerId = setInterval(next, 3000); }
  function stop(){ if (timerId) clearInterval(timerId); }

  // пауза при наведении на блок слайдера
  const sliderSection = document.querySelector('.t-slides');
  if (sliderSection) {
    sliderSection.addEventListener('mouseenter', () => { paused = true; });
    sliderSection.addEventListener('mouseleave', () => { paused = false; });
    sliderSection.addEventListener('touchstart', () => { paused = true; }, { passive: true });
    sliderSection.addEventListener('touchend', () => { paused = false; });
  }
  start();
})();


// 4) Theme persistence (localStorage + :has(#themeSwitch))
const THEME_KEY = 'theme-checked'; // 'true' | 'false'
const themeSwitch = document.getElementById('themeSwitch');

(function initTheme(){
  if (!themeSwitch) return;
  // применяем сохранённое
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === 'true' || saved === 'false') {
    themeSwitch.checked = (saved === 'true');
  }
  // слушаем изменения
  themeSwitch.addEventListener('change', () => {
    localStorage.setItem(THEME_KEY, String(themeSwitch.checked));
  });
})();

=======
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
>>>>>>> cadb49383b7797b094d490a6535b441b58749791
