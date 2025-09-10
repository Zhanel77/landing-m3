const grid = document.getElementById('projects-grid');
const filterBar = document.querySelector('.filters');
let allProjects = [];

init();

function init(){
  if (!grid) return;

  // грузим json
  fetch('json/projects.json')
    .then(r => r.json())
    .then(list => {
      allProjects = list;
      renderList(allProjects);
    })
    .catch(console.error);

  // фильтрация по клику на кнопках
  if (filterBar) {
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-filter]');
      if (!btn) return;

      // активное состояние
      filterBar.querySelectorAll('button').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      const tag = btn.dataset.filter;
      if (tag === 'All') return renderList(allProjects);

      const filtered = allProjects.filter(p => p.tag === tag);
      renderList(filtered);
    });
  }
}

function renderList(list){
  grid.innerHTML = list.map(p => `
    <article class="project-card">
      <img src="assets/${imageFromTitle(p.title)}" alt="${escapeHTML(p.title)}"/>
      <div class="project-card__body">
        <span class="project-card__meta">${escapeHTML(p.tag)}</span>
        <h3 class="project-card__title link-external">${escapeHTML(p.title)}</h3>
        <p class="project-card__desc">${escapeHTML(p.description)}</p>
        <div class="meta-row">
          <span>${formatDuration(p?.meta?.duration_days ?? null)}${formatTech(p?.meta)}</span>
          <span>${escapeHTML(p?.created_at ?? '')}</span>
        </div>
      </div>
    </article>
  `).join('');
}

// Форматирование списка технологий через разделитель |
function formatTech(meta){
  if (!meta) return '';
  const techs = Array.isArray(meta.technologies) ? meta.technologies.join(' | ') : '';
  return techs ? ` | ${techs}` : '';
}

// Форматирование длительности проекта (дни → недели/месяцы)
function formatDuration(days){
  if (!Number.isFinite(days)) return '';
  const d = Math.max(1, Math.round(days));
  if (d < 7) return `${d} ${pluralEn(d, 'day','days','days')}`; 
  if (d < 30) {
    const w = Math.round(d / 7);
    return `${w} week${w === 1 ? '' : 's'}`;
  }
  const m = Math.round(d / 30);
  return `${m} month${m === 1 ? '' : 's'}`;
}

// Выбор правильной формы слова (для дней)
function pluralEn(n, one, few, many){
  const mod10 = n % 10, mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) return few;
  return many;
}

// Определение картинки по ключевым словам в названии проекта
function imageFromTitle(title=''){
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

// Экранирование HTML-спецсимволов (безопасность от XSS)
function escapeHTML(s=''){
  return String(s).replace(/[&<>"']/g, (m) => (
    { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]
  ));
}
