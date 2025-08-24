const menuCards = document.querySelectorAll('.menu-card');

function revealCards() {
    const triggerBottom = window.innerHeight * 0.85;

    menuCards.forEach((card, index) => {
        const cardTop = card.getBoundingClientRect().top;

        if (cardTop < triggerBottom && !card.classList.contains('visible')) {
    card.classList.add('visible');
    setTimeout(() => {
        card.style.transform = 'translateY(0)';
        card.style.opacity = '1';
    }, index * 150);
}
    });
}


window.addEventListener('scroll', revealCards);
window.addEventListener('load', revealCards);

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    document.querySelector('.hero').style.backgroundPositionY = `${scrollY * 0.5}px`;
});

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

