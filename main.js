// Seleciona elementos
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

// Toggle menu mobile
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});
