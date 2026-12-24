(function () {
  var all = function (selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  };
  var byId = function (id) { return document.getElementById(id); };

  all('.js-year').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Reveal on scroll
  var reveals = all('.reveal');
  if ('IntersectionObserver' in window) {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        revealer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { revealer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  // Mark the section in view in the nav, and remember it for the language links
  var currentId = '';
  var navLinks = all('.nav-main .nav-link');
  if ('IntersectionObserver' in window && navLinks.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) currentId = entry.target.id === 'hero' ? '' : entry.target.id;
      });
      navLinks.forEach(function (link) {
        if (link.hash === '#' + currentId) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-40% 0px -59% 0px' });
    ['hero', 'offer', 'how', 'projects', 'contact'].map(byId).forEach(function (el) { if (el) spy.observe(el); });
  }
  all('.lang-home a').forEach(function (link) {
    link.addEventListener('click', function () { link.hash = currentId; });
  });

  // Floating WhatsApp pill: hidden while the hero, the contact section or the footer is in view
  var pill = byId('wa-pill');
  if (pill && 'IntersectionObserver' in window) {
    var inView = {};
    var pillWatcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { inView[entry.target.id] = entry.isIntersecting; });
      pill.classList.toggle('wa-pill--hidden', Object.keys(inView).some(function (id) { return inView[id]; }));
    });
    ['hero', 'contact', 'footer'].map(byId).forEach(function (el) { if (el) pillWatcher.observe(el); });
  }

  // Mobile menu
  var burger = byId('burger');
  var sheet = byId('mobile-sheet');
  if (burger && sheet) {
    var isOpen = function () { return burger.getAttribute('aria-expanded') === 'true'; };
    var setOpen = function (open) {
      burger.setAttribute('aria-expanded', String(open));
      sheet.classList.toggle('open', open);
      document.body.classList.toggle('no-scroll', open);
    };
    burger.addEventListener('click', function () { setOpen(!isOpen()); });
    sheet.addEventListener('click', function (event) { if (event.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isOpen()) { setOpen(false); burger.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 860 && isOpen()) setOpen(false); });
  }
})();
