(function () {
  var b = document.getElementById('burger'), n = document.getElementById('nav');
  b.addEventListener('click', function () {
    var o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o);
  });
  document.querySelectorAll('#menu a').forEach(function (a) {
    a.addEventListener('click', function () { n.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); });
  });
  window.addEventListener('scroll', function () { n.classList.toggle('stuck', window.scrollY > 20); }, { passive: true });

  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach(function (e) { e.classList.add('in'); });
    return;
  }
  document.documentElement.classList.add('js');
  var io = new IntersectionObserver(function (en) {
    en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
  els.forEach(function (e, i) { e.style.setProperty('--d', (i % 4) * 70 + 'ms'); io.observe(e); });

  // signature: coffee bags tilt toward the pointer
  if (matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.bag-card').forEach(function (c) {
      var p = c.querySelector('.pouch');
      c.addEventListener('pointermove', function (ev) {
        var r = c.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5;
        p.style.transform = 'rotateY(' + x * 14 + 'deg) rotateX(' + -y * 10 + 'deg) translateY(-6px)';
      });
      c.addEventListener('pointerleave', function () { p.style.transform = ''; });
    });
  }
})();
