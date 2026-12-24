/* Mytheon Technologies — shared scripts */

(function () {
  // Copyright year
  document.querySelectorAll('.js-year').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Scroll reveal
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  // Floating WA pill — hide when hero or contact is in view
  var pill = document.getElementById('wa-pill');
  var heroEl = document.getElementById('hero');
  var contactEl = document.getElementById('contact');
  if (pill && (heroEl || contactEl)) {
    var sectionIo = new IntersectionObserver(function (entries) {
      var anyVisible = false;
      entries.forEach(function (e) {
        if (e.isIntersecting) anyVisible = true;
      });
      pill.classList.toggle('wa-pill--hidden', anyVisible);
    }, { threshold: 0.15 });
    if (heroEl) sectionIo.observe(heroEl);
    if (contactEl) sectionIo.observe(contactEl);
  }

  // Mobile burger
  var burger = document.getElementById('burger');
  var sheet = document.getElementById('mobile-sheet');
  if (burger && sheet) {
    burger.addEventListener('click', function () {
      var open = sheet.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    // Close on nav link click
    sheet.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        sheet.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }
})();
