/* Mobile menu toggle */
const navHamburger = document.getElementById('navHamburger');
const mobileMenu = document.getElementById('mobileMenu');

navHamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  navHamburger.classList.toggle('open', isOpen);
  navHamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    navHamburger.classList.remove('open');
    navHamburger.setAttribute('aria-expanded', 'false');
  });
});

/* Rotating "Today's Fresh Bake" ticket */
const bakes = [
  'Cinnamon Swirl Loaf',
  'Chocolate Fudge Cake',
  'Golden Croissants',
  'Seeded Brown Bread',
  'Vanilla Butter Cake',
  'Vetkoek'
];
const ticketItem = document.getElementById('ticketItem');
let bakeIndex = 0;

if (ticketItem) {
  setInterval(() => {
    bakeIndex = (bakeIndex + 1) % bakes.length;
    ticketItem.style.opacity = 0;
    setTimeout(() => {
      ticketItem.textContent = bakes[bakeIndex];
      ticketItem.style.opacity = 1;
    }, 350);
  }, 3200);
}