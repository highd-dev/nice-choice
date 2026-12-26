// The film of a round in the phone at the top of the home page. There are two of it, and in each another choice stays: whoever lets go again sees that it can turn out either way. Without this, or where the film cannot be played, a picture stands there.
const film = document.querySelector('.film'), video = film.querySelector('video'), button = film.querySelector('button'), label = button.querySelector('span');
const films = film.dataset.films.split(' ');
let which = Math.random() < 0.5 ? 0 : 1, wanted = !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData, seen = false;

// now: what the button does at this moment, pause, play or again
const now = (what) => { film.dataset.now = what; label.textContent = film.dataset[what]; };
const run = () => {
  if (!video.src) video.src = films[which];
  video.play().catch(() => { if (video.paused && !video.ended) now('play'); });
};

if (video.canPlayType('video/mp4; codecs="hvc1.1.6.L93.B0"')) {
  now('play');
  button.hidden = false;
  button.addEventListener('click', () => {
    if (film.dataset.now === 'pause') { wanted = false; video.pause(); return; }
    wanted = true;
    if (film.dataset.now === 'again') { film.classList.remove('runs-now'); which = 1 - which; video.src = films[which]; }
    run();
  });
  video.addEventListener('playing', () => { film.classList.add('runs-now'); now('pause'); });
  video.addEventListener('pause', () => { if (!video.ended) now('play'); });
  video.addEventListener('ended', () => { wanted = false; now('again'); });
  video.addEventListener('error', () => { film.classList.remove('runs-now'); button.hidden = true; });
  // It plays only while it is seen.
  new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    if (seen && wanted) run(); else if (!seen && !video.paused) video.pause();
  }, { threshold: 0.3 }).observe(film.querySelector('.phone'));
}
