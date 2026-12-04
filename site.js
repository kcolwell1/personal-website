const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const navigationLinks = [...navigation.querySelectorAll('a')];
const compactLayout = window.matchMedia('(max-width: 960px)');

function setMenu(open) {
  menuButton.hidden = !compactLayout.matches;
  menuButton.setAttribute('aria-expanded', String(compactLayout.matches && open));
  navigation.hidden = compactLayout.matches && !open;
}

setMenu(false);
compactLayout.addEventListener('change', () => setMenu(false));

menuButton.addEventListener('click', () => {
  setMenu(navigation.hidden);
});

navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || !compactLayout.matches) return;

  const target = document.querySelector(link.hash);
  target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
  setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || menuButton.getAttribute('aria-expanded') !== 'true') return;

  setMenu(false);
  menuButton.focus();
});

const header = document.querySelector('.site-header');
const destinations = navigationLinks.map((link) => document.querySelector(link.hash));

function highlightSection() {
  const threshold = header.getBoundingClientRect().bottom + 28;
  let activeIndex = 0;
  destinations.forEach((destination, index) => {
    if (destination.getBoundingClientRect().top <= threshold) activeIndex = index;
  });

  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    activeIndex = destinations.length - 1;
  }

  navigationLinks.forEach((link, index) => {
    if (index === activeIndex) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

highlightSection();
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('reveal');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('main > .section').forEach((section) => observer.observe(section));
}
