'use strict';

// Email and appointment links work without JavaScript. Enhance them with a copy fallback.
const address = document.getElementById('address');
const help = document.getElementById('email-help');

document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
  link.addEventListener('click', () => {
    if (link.id === 'address') return;
    help.hidden = false;
  });
});

for (const button of document.querySelectorAll('[data-copy]')) {
  button.hidden = false;
  let timer;
  button.addEventListener('click', async () => {
    clearTimeout(timer);
    const status = button.nextElementSibling;
    const target = document.getElementById(button.dataset.copy);
    try {
      await navigator.clipboard.writeText(address.textContent);
      button.textContent = 'Copied';
      button.setAttribute('aria-label', 'Copied email address');
      status.textContent = 'Email address copied.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(target);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = 'Selected';
      button.setAttribute('aria-label', 'Selected email address');
      status.textContent = 'Email address selected. Use Copy on your device.';
    }
    timer = setTimeout(() => {
      button.textContent = 'Copy';
      button.setAttribute('aria-label', 'Copy email address');
      status.textContent = '';
    }, 3000);
  });
}

// Keep previously shared section links useful.
const sections = new Map([
  ['#diagnostic', 'main'],
  ['#method', 'drew'],
  ['#fit', 'drew'],
  ['#diagnostic-form', 'contact']
]);
function restoreSection() {
  const target = document.getElementById(sections.get(location.hash));
  if (target) {
    target.focus({ preventScroll: true });
    target.scrollIntoView();
  }
}
window.addEventListener('hashchange', restoreSection);
restoreSection();
