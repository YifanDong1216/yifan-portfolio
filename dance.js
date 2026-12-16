const player = document.querySelector('.player');
const tracks = [...player.querySelectorAll('li a')];
const listen = document.querySelector('#listen');
const spin = document.querySelector('#spin');
const labels = ['#ff7028','#91bcc1','#f7c9c4','#bed2c4','#ffca32','#d4bcfa','#f88f72'];
let track = 0;

function selectTrack(index) {
  track = (index + tracks.length) % tracks.length;
  const selected = tracks[track];
  tracks.forEach((item, i) => item.setAttribute('aria-pressed', String(i === track)));
  player.style.setProperty('--label', labels[track]);
  player.querySelector('.sticker span').textContent = '0' + (track + 1);
  player.querySelector('.now').textContent = selected.firstElementChild.textContent + ' — ' + selected.lastElementChild.textContent;
  listen.href = selected.href;
}

tracks.forEach((link, i) => {
  link.setAttribute('role', 'button');
  link.addEventListener('click', event => {
    event.preventDefault();
    selectTrack(i);
  });
  link.addEventListener('keydown', event => {
    if (event.key === ' ') {
      event.preventDefault();
      link.click();
    }
  });
});
listen.hidden = false;
selectTrack(0);
spin.previousElementSibling.onclick = () => selectTrack(track - 1);
spin.nextElementSibling.onclick = () => selectTrack(track + 1);
spin.onclick = () => {
  const spinning = player.classList.toggle('spinning');
  spin.setAttribute('aria-pressed', String(spinning));
  spin.textContent = spinning ? 'Stop spinning' : 'Spin record';
};

const looks = document.querySelector('.looks');
const stage = looks.querySelector('.stage');
const outfits = [...stage.children];
let activeLook = 0;
function showOutfit(index) {
  activeLook = (index + outfits.length) % outfits.length;
  looks.style.setProperty('--accent', ['#ffaf77','#96cbd9','#f4b6be'][activeLook]);
  outfits.forEach((item, i) => {
    item.style.setProperty('--position', (i - activeLook + 4) % 3 - 1);
    item.setAttribute('aria-pressed', String(i === activeLook));
  });
  looks.querySelector('small').textContent = 'Look 0' + (activeLook + 1);
  looks.querySelector('.look-note').textContent = [
    'I layered a cropped black jacket over a long white jersey to echo the white cargo pants.',
    'I paired an oversized blue tee with wide-leg denim for a loose silhouette in two shades of blue.',
    'I mixed a numbered jersey with star-print trousers, keeping both pieces in light colors.'
  ][activeLook];
  looks.querySelector('h4').textContent = outfits[activeLook].dataset.title;
}
outfits.forEach((button, i) => button.onclick = () => showOutfit(i));
looks.querySelector('.controls button:first-child').onclick = () => showOutfit(activeLook - 1);
looks.querySelector('.controls button:last-child').onclick = () => showOutfit(activeLook + 1);
browse(stage, (step, keyboard) => {
  showOutfit(activeLook + step);
  if (keyboard) outfits[activeLook].focus({preventScroll:true});
});
stage.classList.add('ready');
showOutfit(0);
