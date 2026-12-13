'use strict';
// Edit the identities here. After officially starting the role, uncomment the first line.
const identities = [
  // 'Robot Development Engineer.',
  'Robotics Researcher.',
  'Robot Creator.',
  'Lifelong Learner.'
];
const typed = document.querySelector('#typed');
if (typed) {
  typed.textContent = identities[0];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let word = 0, length = identities[0].length, deleting = true;
  function tick() {
    if (reduceMotion.matches) { typed.textContent = identities[0]; return; }
    const current = identities[word];
    if (deleting && length === 0) {
      word = (word + 1) % identities.length; deleting = false;
      window.setTimeout(tick, 300); return;
    }
    if (!deleting && length === current.length) {
      deleting = true; window.setTimeout(tick, 2400); return;
    }
    length += deleting ? -1 : 1;
    typed.textContent = current.slice(0, length);
    window.setTimeout(tick, deleting ? 44 : 78);
  }
  if (!reduceMotion.matches) window.setTimeout(tick, 2400);
}
// Preserve existing portrait as a fallback until graduation.jpg is uploaded.
document.querySelectorAll('.media img').forEach(img => {
  function failed() {
    if (img.dataset.fallback) {
      const fallback = img.dataset.fallback;
      delete img.dataset.fallback;
      img.src = fallback;
    } else { img.hidden = true; }
  }
  img.addEventListener('error', failed);
  if (img.complete && img.naturalWidth === 0) failed();
});
document.querySelectorAll('video').forEach(video => {
  const source = video.querySelector('source');
  const error = video.parentElement.querySelector('.video-error');
  const failed = () => { video.hidden = true; if (error) error.hidden = false; };
  video.addEventListener('error', failed);
  if (source) source.addEventListener('error', failed);
  if (video.error || video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) failed();
});
