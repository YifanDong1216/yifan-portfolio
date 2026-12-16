const seriesNotes = {
  China: "01 / I photographed blossoms, tiled roofs and ivy. I framed each detail against a wall or the sky to bring out its color.",
  "United Kingdom": "02 / I paired wide views of the chalk cliffs with quieter moments on a pavement and a pebble beach. The people in the frames give the landscape a human scale.",
  Malaysia: "03 / I photographed the coast around dusk. I used the outlines of trees and a hammock to frame the last light on the water.",
  California: "04 / I followed the afternoon light from a Ferris wheel and breaking waves to desert boulders, looking for shapes that stood out against the sky.",
  Chicago: "05 / I photographed the skyline across the water, from above and at street level. I wanted to see how the city changes when daylight gives way to artificial light."
};
const flow = document.querySelector('.flow');
const photos = [...flow.children];
const places = document.querySelector('.places');
const controls = document.querySelector('.photo-controls');
const journal = document.querySelector('.journal');
const viewer = document.querySelector('dialog');
const [closePhoto, backPhoto, nextPhoto] = viewer.querySelectorAll('button');
let current = 0;
let collection;
let enlarged;

function selectPhoto(index) {
  current = (index + photos.length) % photos.length;
  const {place, note} = photos[current].dataset;
  photos.forEach((item, i) => {
    const delta = (i - current + photos.length) % photos.length;
    const step = delta > photos.length / 2 ? delta - photos.length : delta;
    item.style.setProperty('--offset', step);
    item.hidden = Math.abs(step) > 2;
    item.tabIndex = step ? -1 : 0;
    item.classList.toggle('center', !step);
  });
  for (const button of places.children) {
    button.setAttribute('aria-pressed', String(button.textContent === place));
  }
  document.querySelector('.series-note').textContent = seriesNotes[place];
  controls.querySelector('h3').textContent = place;
  controls.querySelector('p').textContent = note;
  controls.querySelector('output').textContent = String(current + 1).padStart(2, '0') + ' / ' + photos.length;
}

for (const place of new Set(photos.map(photo => photo.dataset.place))) {
  const button = document.createElement('button');
  button.textContent = place;
  button.addEventListener('click', () => selectPhoto(photos.findIndex(photo => photo.dataset.place === place)));
  places.append(button);
}
controls.hidden = false;
flow.classList.add('ready');
selectPhoto(0);
controls.firstElementChild.onclick = () => selectPhoto(current - 1);
controls.lastElementChild.onclick = () => selectPhoto(current + 1);

function browse(element, change) {
  element.addEventListener("dragstart", event => event.preventDefault());
  element.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    change(event.key === 'ArrowRight' ? 1 : -1, true);
  });
  let start;
  element.addEventListener('pointerdown', event => {
    if (event.isPrimary && event.button === 0) start = [event.clientX, event.clientY];
  });
  element.addEventListener('pointercancel', () => start = null);
  element.addEventListener('pointerup', event => {
    if (!start) return;
    const dx = event.clientX - start[0];
    const dy = event.clientY - start[1];
    start = null;
    if (Math.abs(dx) < 30 || Math.abs(dx) < Math.abs(dy)) return;
    element.addEventListener('click', suppress, {capture:true, once:true});
    setTimeout(() => element.removeEventListener('click', suppress, true), 0);
    change(dx < 0 ? 1 : -1);
  });
  function suppress(event) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
}

browse(flow, (step, keyboard) => {
  selectPhoto(current + step);
  if (keyboard) photos[current].focus({preventScroll:true});
});

function displayImage(index) {
  enlarged = (index + collection.length) % collection.length;
  const source = collection[enlarged];
  const image = viewer.querySelector('img');
  image.src = source.href;
  image.alt = source.querySelector('img').alt || source.textContent;
  viewer.querySelector('output').textContent = (source.dataset.place || source.textContent) +
    ' · ' + (enlarged + 1) + ' / ' + collection.length;
}
for (const group of [photos, [...journal.children]]) {
  group.forEach((item, index) => item.addEventListener('click', event => {
    if (!viewer.showModal || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    collection = group;
    displayImage(index);
    viewer.showModal();
  }));
}
closePhoto.onclick = () => viewer.close();
backPhoto.onclick = () => displayImage(enlarged - 1);
nextPhoto.onclick = () => displayImage(enlarged + 1);
browse(viewer, step => displayImage(enlarged + step));
viewer.addEventListener('close', () => {
  if (collection === photos) selectPhoto(enlarged);
  collection[enlarged].focus({preventScroll:true});
});
const journalControls = document.querySelector('.journal-controls');
journalControls.hidden = false;
journalControls.querySelectorAll('button').forEach((button, i) => {
  button.onclick = () => journal.scrollBy({left:(i ? 1 : -1) * journal.firstElementChild.offsetWidth});
});
