(function () {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const zonePrev = document.getElementById('zone-prev');
  const zoneNext = document.getElementById('zone-next');
  const music = document.getElementById('music');
  const start = document.getElementById('start');

  let current = 0;
  let started = false;

  // Apply background images from data-bg
  slides.forEach(function (slide) {
    slide.style.backgroundImage = 'url("' + slide.dataset.bg + '")';
  });

  function show(index) {
    // No wrap-around: ignore anything outside the range
    if (index < 0 || index >= slides.length) return;
    slides[current].classList.remove('active');
    current = index;
    slides[current].classList.add('active');
    zonePrev.classList.toggle('disabled', current === 0);
    zoneNext.classList.toggle('disabled', current === slides.length - 1);
  }

  function begin() {
    if (started) return;
    started = true;
    start.classList.add('hidden');
    music.volume = 0.6;
    music.play().catch(function () { /* missing file or blocked: slideshow still works */ });
  }

  zonePrev.addEventListener('click', function () { show(current - 1); });
  zoneNext.addEventListener('click', function () { show(current + 1); });

  start.addEventListener('click', begin);
  start.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') begin();
  });

  // Optional keyboard support
  document.addEventListener('keydown', function (e) {
    if (!started) return;
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  show(0);
})();