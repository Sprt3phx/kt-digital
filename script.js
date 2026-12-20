// KT Digital: small interactive touches (before/after tabs, scroll reveal)

// ---------- Before & After tabs ----------
document.querySelectorAll('[data-tabs]').forEach(function (group) {
  var tabs = group.querySelectorAll('[role="tab"]');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) {
        var selected = t === tab;
        t.setAttribute('aria-selected', selected);
        document.getElementById(t.getAttribute('aria-controls')).hidden = !selected;
      });
    });
  });
});

// ---------- Gentle reveal on scroll ----------
document.documentElement.classList.add('js');
var revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(function (el) { io.observe(el); });
} else {
  revealEls.forEach(function (el) { el.classList.add('is-visible'); });
}

// ---------- Meta Pixel + Google Analytics: count clicks on any "Book a call" button ----------
document.querySelectorAll('a[href$="book.html"]').forEach(function (link) {
  link.addEventListener('click', function () {
    if (window.fbq) fbq('trackCustom', 'BookCallClick', { button: link.textContent.trim() });
    if (window.gtag) gtag('event', 'book_call_click', { button: link.textContent.trim() });
  });
});
