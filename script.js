// KT Digital — small interactive touches (tabs, time-back calculator, scroll reveal)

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

// ---------- Time-back calculator ----------
var slider = document.getElementById('hours');
if (slider) {
  var fmt = function (n) { return Math.round(n).toLocaleString(); };
  var update = function () {
    var perWeek = Number(slider.value);
    var perYear = perWeek * 50; // ~50 working weeks a year
    document.getElementById('hours-value').textContent = perWeek;
    document.getElementById('out-year').textContent = fmt(perYear);
    document.getElementById('out-days').textContent = fmt(perYear / 8);
    document.getElementById('out-weeks').textContent = fmt(perYear / 40);
  };
  slider.addEventListener('input', update);
  update();
}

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
