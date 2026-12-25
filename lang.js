// The list of languages opens and closes without this. It only adds the ways out people expect: a tap elsewhere, Escape, tabbing past it, and leaving the page.
const lang = document.querySelector('.lang');
const close = () => { lang.open = false; };

document.addEventListener('pointerdown', (event) => { if (!lang.contains(event.target)) close(); });
document.addEventListener('focusin', (event) => { if (!lang.contains(event.target)) close(); });
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !lang.open) return;
  close();
  lang.querySelector('summary').focus();
});
window.addEventListener('pagehide', close);
