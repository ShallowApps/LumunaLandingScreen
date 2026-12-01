const appearance = document.getElementById('theme');
appearance.value = document.documentElement.dataset.theme || 'system';
appearance.addEventListener('change', () => {
  const theme = appearance.value;
  if (theme === 'system') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  try {
    if (theme === 'system') localStorage.removeItem('lumuna-theme');
    else localStorage.setItem('lumuna-theme', theme);
  } catch { /* The selected theme still works when browser storage is disabled. */ }
});
const homeTitle = document.title;
const titles = { support: 'Help & Support', privacy: 'Privacy Policy', terms: 'Terms of Use' };
function showPage({ focus = false } = {}) {
  const id = location.hash.slice(1);
  const page = Object.hasOwn(titles, id) ? id : '';
  document.title = page ? `${titles[page]} – Lumuna` : homeTitle;
  document.querySelectorAll('header nav a').forEach(a => {
    if (a.hash === `#${id}`) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (page || !id || id === 'home') window.scrollTo({ top: 0, behavior: 'instant' });
  if (focus && (page || id === 'home' || id === 'explore')) {
    const target = document.querySelector(page ? `#${page} h2` : id === 'explore' ? '#explore-title' : '#hero-title');
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    if (id === 'explore') document.getElementById('explore').scrollIntoView({ behavior: 'instant', block: 'start' });
  }
}
addEventListener('hashchange', () => showPage({ focus: true }));
showPage();
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    });
  }, { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
}

if (location.hostname === 'lumuna.app') {
  const measurementId = 'G-HPGMZPV3GE';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.appendChild(tag);
}
