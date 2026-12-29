// Shared behaviour for every page. The site still works without it.
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)');

// Menu on small screens
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', open);
  menuButton.textContent = open ? 'Close' : 'Menu';
}

menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});

// Light and dark. Follows the device until the visitor picks one.
const themeButton = document.querySelector('.theme-button');
const deviceDark = matchMedia('(prefers-color-scheme: dark)');

function savedTheme() {
  try { return localStorage.getItem('theme'); } catch { return null; }
}

function setTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute('aria-pressed', theme === 'dark');
}

setTheme(root.dataset.theme);

themeButton.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', next); } catch { /* private browsing */ }
  if (document.startViewTransition && !calm.matches) {
    document.startViewTransition(() => setTheme(next));
  } else {
    setTheme(next);
  }
});

deviceDark.addEventListener('change', () => {
  if (!savedTheme()) setTheme(deviceDark.matches ? 'dark' : 'light');
});

// Another tab changed the theme, or the page came back from the back button cache
addEventListener('storage', (event) => {
  if (event.key === 'theme' && event.newValue) setTheme(event.newValue);
});
addEventListener('pageshow', (event) => {
  if (event.persisted && savedTheme()) setTheme(savedTheme());
});

// Seating plans fill up when they scroll into view
if (!calm.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.remove('empty');
      observer.unobserve(target);
    }
  }, { threshold: 0.35 });

  for (const plan of document.querySelectorAll('figure svg, .committees svg')) {
    const seats = plan.querySelectorAll('[class^="seat"]');
    seats.forEach((seat, i) => seat.style.setProperty('--wait', `${Math.round((i / seats.length) * 700)}ms`));
    plan.classList.add('plan', 'empty');
    observer.observe(plan);
  }
}
