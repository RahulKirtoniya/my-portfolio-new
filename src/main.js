import './style.css';

// Project filter tabs
const tabs = document.querySelectorAll('.tab[data-filter]');
const items = document.querySelectorAll('#projects [data-cat]');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const filter = tab.dataset.filter;
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
    items.forEach((item) => {
      const show = filter === 'all' || item.dataset.cat === filter;
      item.classList.toggle('is-hidden', !show);
    });
  });
});

// Highlight the dock item for the section on screen
const dockLinks = [...document.querySelectorAll('.dock-link')];
const targets = dockLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const setActive = (id) => {
  dockLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
  });
};

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  targets.forEach((el) => observer.observe(el));
}
setActive('home');

// Live Kolkata time in the hero
const clockEl = document.getElementById('clock');
const moodEl = document.getElementById('mood');
const tick = () => {
  const now = new Date();
  const clock = now
    .toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true })
    .toUpperCase();
  const h = Number(now.toLocaleString('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', hour12: false }));
  const mood =
    h < 7 ? 'probably asleep, I’ll reply in the morning'
    : h < 10 ? 'starting the day'
    : h < 20 ? 'probably coding'
    : 'still online';
  if (clockEl) clockEl.textContent = clock;
  if (moodEl) moodEl.textContent = mood;
};
tick();
setInterval(tick, 30000);

// Spotlight that follows the mouse in the hero
const hero = document.getElementById('home');
if (hero && window.matchMedia('(pointer: fine)').matches) {
  hero.addEventListener('mousemove', (e) => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', `${e.clientX - r.left}px`);
    hero.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
}
