const links = document.querySelectorAll('nav a');

function updateNavigation() {
  const current = location.hash || '#about';
  for (const link of links) {
    if (link.hash === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

window.addEventListener('hashchange', updateNavigation);
updateNavigation();
