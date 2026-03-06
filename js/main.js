const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');
hamburger.addEventListener('click', function () {
  const isOpen = mobileNav.classList.contains('open');
  mobileNav.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', String(!isOpen));
  mobileNav.setAttribute('aria-hidden', String(isOpen));
  mobileNav.querySelectorAll('a').forEach(function (l) { l.setAttribute('tabindex', isOpen ? '-1' : '0'); });
});
mobileNav.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    mobileNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileNav.setAttribute('aria-hidden', 'true');
    mobileNav.querySelectorAll('a').forEach(function (l) { l.setAttribute('tabindex', '-1'); });
  });
});
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(function (el) { observer.observe(el); });
