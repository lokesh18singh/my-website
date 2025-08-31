// small accessible nav toggle
const navToggle = document.getElementById('navToggle');
const primaryNav = document.getElementById('primaryNav');
navToggle.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  primaryNav.setAttribute('aria-hidden', String(expanded));
  if(!expanded) primaryNav.querySelector('a')?.focus();
});

// set year
document.getElementById('year').textContent = new Date().getFullYear();