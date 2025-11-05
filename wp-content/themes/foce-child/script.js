const elements = document.querySelectorAll('.title--fade');

// Fonction de callback pour l'IntersectionObserver
const observerCallback = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Ajouter la classe 'visible' quand l'élément entre dans la vue
      entry.target.classList.add('visible');
      // Ajouter la classe 'visible' à chaque span pour les faire apparaître
      const spans = entry.target.querySelectorAll('span');
      spans.forEach((span, index) => {
        setTimeout(() => {
          span.style.opacity = 1;
        }, index * 100); // Déclenche l'animation par lettre, avec 100ms de décalage
      });
    } else {
      // On retire la classe 'visible' si l'élément n'est plus visible
      entry.target.classList.remove('visible');
      const spans = entry.target.querySelectorAll('span');
      spans.forEach(span => {
        span.style.opacity = 0; // On remet les lettres transparentes si l'élément sort du champ
      });
    }
  });
};

// Créer l'observer avec une option de seuil
const observer = new IntersectionObserver(observerCallback, {
  threshold: 0.5 // Déclenche l'effet quand 50% de l'élément est visible
});

// Observer chaque élément
elements.forEach(element => {
  observer.observe(element);
});

const video = document.querySelector('.banner__video');

window.addEventListener('scroll', () => {
  const offset = window.scrollY;
  video.style.transform = `translateY(${offset * 0.4}px)`; // 0.4 = intensité de l'effet
});

const swiper = new Swiper('.coverflow-slider', {
  effect: 'coverflow',
  grabCursor: true, // Affiche une main et active le drag à la souris
  slidesPerView: 4,
  centeredSlides: false,
  loop: false,

  coverflowEffect: {
    rotate: 0,
    stretch: 0,
    depth: 0,
    modifier: 1,
    slideShadows: false,
  },

});

const boxes = document.querySelectorAll('.place__cloud');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
  const currentScrollY = window.scrollY;
  const direction = currentScrollY > lastScrollY ? 'down' : 'up';
  const maxMove = 300;
  const maxScroll = 1000; // à ajuster selon ton design

  // Calcule une amplitude entre 0 et 300px
  const scrollRatio = Math.min(currentScrollY / maxScroll, 1);
  const moveX = scrollRatio * maxMove;

  boxes.forEach(box => {
    if (direction === 'down') {
      // Scroll vers le bas : nuages de droite à gauche
      box.style.transform = `translateX(-${moveX}px)`;
    } else {
      // Scroll vers le haut : nuages de gauche à droite
      box.style.transform = `translateX(${moveX}px)`;
    }
  });

  lastScrollY = currentScrollY;
});

const toggleBtn = document.querySelector('.menu__toggle');
const menu = document.getElementById('main-menu');
const menulink = document.querySelectorAll('.menu-list__link')

toggleBtn.addEventListener('click', () => {
  menu.classList.toggle('open'); // affiche ou cache le menu
  toggleBtn.classList.toggle('open'); // transforme le burger en croix
});

menulink.forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('open');
    toggleBtn.classList.remove('open');
  });
});