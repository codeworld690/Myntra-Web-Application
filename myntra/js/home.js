const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const icons = document.querySelector(".icons");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  icons.classList.toggle("active");
});

/* Hero Carousel */
const track = document.querySelector('.carousel-track');
const slides = document.querySelectorAll('.carousel-slide');
const dots = document.querySelectorAll('.dot');
let currentIndex = 0;

function moveCarousel(index) {
  track.style.transform = `translateX(-${index * 100}%)`;
  dots.forEach(dot => dot.classList.remove('active'));
  dots[index].classList.add('active');
}
dots.forEach((dot, i) => dot.addEventListener('click', () => {
  currentIndex = i; moveCarousel(currentIndex);
}));
setInterval(() => {
  currentIndex = (currentIndex + 1) % slides.length;
  moveCarousel(currentIndex);
}, 5000);

/* Generic Product Carousel */
function setupProductCarousel(trackId) {
  const track = document.getElementById(trackId);
  const slides = track.querySelectorAll('.product-slide');
  const dotsContainer = track.closest('.product-carousel').querySelector('.prodDots');
  let index = 0;

  // create dots
  slides.forEach((_, i) => {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dotsContainer.appendChild(dot);
    dot.addEventListener('click', () => {
      index = i;
      track.style.transform = `translateX(-${i * 100}%)`;
      updateDots();
    });
  });

  function updateDots() {
    [...dotsContainer.children].forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
  }

  // auto slide
  setInterval(() => {
    index = (index + 1) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    updateDots();
  }, 5000);
}

// Init two product carousels
setupProductCarousel('productTrack1');
setupProductCarousel('productTrack2');


