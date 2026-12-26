// GameStore storefront theme ? navigation, overlays and cover fallbacks
(function () {
  var nav = document.querySelector('body > nav');
  var toggle = nav && nav.querySelector('.nav-toggle');
  if (nav && toggle) {
    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !nav.contains(e.target)) nav.classList.remove('open');
    });
  }
  if (nav) {
    nav.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  // "More" dropdown in the signed-in nav
  var more = nav && nav.querySelector('.nav-more');
  if (more) {
    var moreBtn = more.querySelector('.nav-more-btn');
    var closeMore = function () {
      more.classList.remove('open');
      moreBtn.setAttribute('aria-expanded', 'false');
    };
    moreBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = more.classList.toggle('open');
      moreBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (more.classList.contains('open') && !more.contains(e.target)) closeMore();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMore();
    });
  }

  // Keep overlays (game modal, confirm dialog) out of <main> so the fixed nav can't cover them
  document.querySelectorAll('.gs-modal-overlay').forEach(function (el) {
    document.body.appendChild(el);
  });

  // Broken cover art -> branded fallback tile instead of a broken-image glyph
  function markBroken(img) {
    if (!img || img.tagName !== 'IMG') return;
    if (!img.classList.contains('game-card-img') && !img.classList.contains('hero-img')) return;
    img.classList.add('gs-img-broken');
    var card = img.closest('.game-card, .hero-card');
    if (card) card.classList.add('gs-noimg');
  }
  document.addEventListener('error', function (e) { markBroken(e.target); }, true);
  document.querySelectorAll('img.game-card-img, img.hero-img').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) markBroken(img);
  });
})();
