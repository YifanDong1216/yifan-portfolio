// Run before stylesheets to restore the palette before the first paint.
try {
  if (localStorage.getItem('portfolio-theme') === 'night') {
    document.documentElement.dataset.theme = 'night';
  }
} catch {
  // Private browsing may disable storage. Day remains the default.
}
