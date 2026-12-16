// Preserve bookmarks to the original one-page portfolio.
function followLegacyLink() {
  const page = location.hash.slice(1);
  if (document.body.classList.contains('index') && ['about', 'projects', 'contact'].includes(page)) {
    location.replace(page + '.html');
  }
}
followLegacyLink();
window.addEventListener('hashchange', followLegacyLink);

const menu = document.querySelector('.pill button');
const mobile = matchMedia('(max-width: 660px)');
menu.hidden = false;

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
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
