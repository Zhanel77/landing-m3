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


// 3) Slider auto-rotate (t-1 / t-2 / t-3)
(function initRadioSlider(){
  const ids = ['t-1','t-2','t-3'];
  const inputs = ids.map(id => document.getElementById(id)).filter(Boolean);
  if (inputs.length < 2) return;

  let idx = inputs.findIndex(i => i.checked);
  if (idx < 0) idx = 0;
  let paused = false;
  let timerId = null;

  function next(){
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


// 4) Theme persistence (localStorage + твой :has(#themeSwitch))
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


// 5) Random Projects (главная)
//    — берём из /projects.json, показываем 3 случайных
(function renderRandomProjects(){
  const wrap = document.getElementById('random-projects');
  if (!wrap) return;

  fetch('json/projects.json')
    .then(r => r.json())
    .then(list => {
      // Перемешать и взять 3
      const shuffled = [...list].sort(() => Math.random() - 0.5).slice(0, 3);
      wrap.innerHTML = shuffled.map(projectToCard).join('');
    })
    .catch(console.error);

  function projectToCard(p) {
    const duration = formatDuration(p?.meta?.duration_days ?? null);
    const tech = Array.isArray(p?.meta?.technologies) ? p.meta.technologies.join(' | ') : '';
    const date = p?.created_at ?? '';

    return `
      <article class="project-card">
        <img src="assets/${imageFromTitle(p.title)}" alt="${escapeHTML(p.title)} preview"/>
        <div class="project-card__body">
          <p class="project-card__meta">${escapeHTML(p.tag)}</p>
          <a class="project-card__title link-external" href="projects.html">${escapeHTML(p.title)}</a>
          <p class="project-card__desc">${escapeHTML(p.description)}</p>
          <div class="meta-row">
            <span>${duration} ${tech ? ' | ' + escapeHTML(tech) : ''}</span>
            <span>${escapeHTML(date)}</span>
          </div>
        </div>
      </article>
    `;
  }

  function formatDuration(days){
    if (!Number.isFinite(days)) return '';
    const d = Math.max(1, Math.round(days));
    if (d < 7) return `${d} ${pluralRu(d, 'day','days','days')}`;
    if (d < 30) {
      const w = Math.round(d / 7);
      return `${w} ${pluralRu(w,'week','weeks','weeks')}`;
    }
    const m = Math.round(d / 30);
    return `${m} ${pluralRu(m,'month','months','months')}`;
  }

  function pluralRu(n, one, few, many) {
    const mod10 = n % 10, mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) return few;
    return many;
  }

  // простая эвристика для картинок — подставь свои имена файлов или сделай мапу
  function imageFromTitle(title=''){
    // примеры: Urban Ride Hub -> urban.jpg; E-commerce Revolution -> e-commerce.png; иначе плейсхолдер
    const t = title.toLowerCase();
    if (t.includes('urban')) return 'urban.jpg';
    if (t.includes('fitness')) return 'fitness.jpg';
    if (t.includes('e-commerce')) return 'e-commerce.png';
    if (t.includes('event')) return 'eventplan.png';
    if (t.includes('corporate')) return 'corporate.jpg';
    if (t.includes('edulearn')) return 'edulearn.jpg';
    if (t.includes('startup')) return 'tech_startup.jpg';
    if (t.includes('portfolio')) return 'portfolio.jpg';
    if (t.includes('non-profit')) return 'non-profit.jpg';
    return 'e-commerce.png';
  }

  function escapeHTML(s=''){
    return String(s).replace(/[&<>"']/g, (m) => (
      { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]
    ));
  }
})();
