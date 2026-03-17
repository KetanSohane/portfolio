// Display current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Toggle mobile menu
const menuBtn = document.getElementById('menu-btn');
const nav = document.getElementById('nav');

if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
}
