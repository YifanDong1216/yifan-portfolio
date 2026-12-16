const composer = document.querySelector('#composer');
const input = composer.querySelector('input');
const log = document.querySelector('.conversation');
const skip = document.querySelector('#skip-chat');
const answer = document.querySelector('#answer');
const copy = document.querySelector('#copy');

skip.hidden = composer.hidden = false;

function revealEmail() {
  composer.hidden = skip.hidden = true;
  answer.hidden = false;
  copy.focus({preventScroll: true});
  answer.scrollIntoView({block: 'nearest'});
}

function reply(text) {
  if (!text.trim() || composer.hidden) return;
  const bubble = document.createElement('p');
  bubble.className = 'mine';
  bubble.textContent = text.trim();
  log.append(bubble);
  input.value = '';
  composer.hidden = true;

  const typing = document.createElement('p');
  typing.className = 'typing';
  typing.setAttribute('aria-label', 'Yifan is typing');
  typing.append(document.createElement('i'), document.createElement('i'), document.createElement('i'));
  log.append(typing);
  typing.scrollIntoView({block: 'nearest'});
  setTimeout(() => {
    typing.remove();
    if (answer.hidden) revealEmail();
  }, 1000);
}

skip.addEventListener('click', revealEmail);
composer.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  reply(input.value);
});
composer.querySelectorAll('.suggestions button').forEach(button => {
  button.addEventListener('click', () => reply(button.textContent));
});
copy.addEventListener('click', async () => {
  const address = answer.querySelector('strong');
  const status = answer.querySelector('[role=status]');
  try {
    await navigator.clipboard.writeText(address.textContent);
    status.textContent = 'Email copied!';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(address);
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    status.textContent = 'Address selected. Use your device’s Copy command.';
  }
});

// Remove visitor text even if the browser keeps this page in its back/forward cache.
window.addEventListener('pagehide', () => {
  input.value = '';
  log.querySelector('.mine')?.remove();
});
