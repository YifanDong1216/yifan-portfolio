// Preserve bookmarks to the original one-page portfolio.
function followLegacyLink() {
  const page = location.hash.slice(1);
  if (document.body.classList.contains('index') && ['about', 'projects', 'contact'].includes(page)) {
    location.replace(page + '.html');
  }
}
followLegacyLink();
window.addEventListener('hashchange', followLegacyLink);

const menu = document.querySelector('.menu');
const mobile = matchMedia('(max-width: 660px)');
menu.hidden = false;

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));

}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
mobile.addEventListener('change', () => setMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
for (const event of ['click', 'focusin']) {
  document.addEventListener(event, e => {
    if (!e.target.closest('.pill')) setMenu(false);
  });
}

const root = document.documentElement;
const toggle = document.querySelector('.theme');
function displayTheme(night) {
  root.dataset.theme = night ? 'night' : 'day';
  toggle.setAttribute('aria-pressed', String(night));
  toggle.title = night ? "Switch to day mode" : "Switch to night mode";
}

toggle.hidden = false;
displayTheme(root.dataset.theme === 'night');
toggle.addEventListener('click', () => {
  root.classList.add('switching');
  displayTheme(root.dataset.theme !== 'night');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.avatar').forEach(avatar => {
      avatar.animate([{translate:'0 0'}, {translate:'0 -5%'}, {translate:'0 0'}], 540);
    });
  }
  try {
    localStorage.setItem('portfolio-theme', root.dataset.theme);
  } catch {
    // The switch still works for the current page.
  }
});
window.addEventListener('pageshow', event => {
  if (event.persisted) {
    try {
      displayTheme(localStorage.getItem('portfolio-theme') === 'night');
    } catch { /* Keep the current theme. */ }
  }
});

const portrait = document.querySelector('.switch-photo');
portrait?.addEventListener('click', () => {
  portrait.setAttribute('aria-pressed', String(portrait.getAttribute('aria-pressed') !== 'true'));
});
