function toggleMenu() {
  const navMenu = document.querySelector('.nav-menu');
  const hamburger = document.querySelector('.hamburger');
  
  navMenu.classList.toggle('active');
  hamburger.classList.toggle('active');

  // Close menu when clicking outside
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.header')) {
      navMenu.classList.remove('active');
      hamburger.classList.remove('active');
    }
  });

  // Handle mobile dropdowns
  document.querySelectorAll('.nav-menu ul li').forEach(item => {
    item.addEventListener('click', function(e) {
      if (window.innerWidth <= 768 && this.querySelector('ul')) {
        e.preventDefault();
        this.querySelector('ul').classList.toggle('show');
      }
    });
  });
}