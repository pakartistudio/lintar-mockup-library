(function () {
  var d = document, root = d.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');

  // mobile menu
  var burger = d.querySelector('.burger'), links = d.getElementById('menu-nav');
  function setMenu(open) {
    links.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  burger.addEventListener('click', function () { setMenu(!links.classList.contains('open')); });
  links.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // scroll reveals
  var items = d.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 90 + 'ms'; io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  if (!reduce) {
    // signature effect: the millstones turn as you scroll
    var stones = d.querySelectorAll('[data-spin]'), ticking = false;
    function spin() {
      var y = window.scrollY;
      stones.forEach(function (s, i) {
        s.style.transform = 'rotate(' + (y * (i % 2 ? -0.12 : 0.12)) + 'deg)';
      });
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(spin); }
    }, { passive: true });
    spin();

    // flour dust drifting up in the hero
    var dust = d.querySelector('.dust');
    if (dust) {
      for (var i = 0; i < 22; i++) {
        var p = d.createElement('i');
        p.style.left = Math.random() * 100 + '%';
        p.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px');
        p.style.animationDuration = 9 + Math.random() * 10 + 's';
        p.style.animationDelay = -Math.random() * 14 + 's';
        p.style.width = p.style.height = 2 + Math.random() * 4 + 'px';
        dust.appendChild(p);
      }
    }
  }

  // demo booking form
  var form = d.getElementById('book-form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.querySelector('.form-msg').hidden = false;
  });
})();
