//  slider JavaScript ##########################
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
let index = 0;
let slideInterval;

function showSlide(i) {
  slides.forEach((slide, idx) => {
    slide.classList.remove("active");
    dots[idx].classList.remove("active");
    if (idx === i) {
      slide.classList.add("active");
      dots[idx].classList.add("active");
    }
  });
  index = i;
}

function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
}

// Autoplay every 5s
function startSlider() {
  slideInterval = setInterval(nextSlide, 3000);
}

// Dots click
dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    clearInterval(slideInterval);
    showSlide(parseInt(dot.dataset.index));
    startSlider();
  });
});
showSlide(0);
startSlider();
// JavaScript for responsive navigation menu##############
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
});
// testinomial Slider
var swiper = new Swiper(".testimonial-slider", {
  slidesPerView: 3,
  spaceBetween: 20,
  loop: false,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    0: { slidesPerView: 1 },
    768: { slidesPerView: 1 },
    1024: { slidesPerView: 1 },
  },
});

// text hiddens
document.querySelectorAll(".custom-accordion .accordion-header").forEach(header => {
  header.addEventListener("click", () => {
    // sab items reset karo
    document.querySelectorAll(".custom-accordion .accordion-item").forEach(item => {
      item.classList.remove("active");
      item.querySelector(".icon").textContent = "-"; // sab ko minus
    });

    // jis par click kiya usko active banao
    const parent = header.parentElement;
    parent.classList.add("active");
    parent.querySelector(".icon").textContent = "+"; // active par plus
  });
});
// logo slider
var swiper = new Swiper(".logo-slider", {
  slidesPerView: 6,
  // spaceBetween: 10, // pehle 20 tha, isse kam karke try karo
  loop: true,
  grabCursor: true,
  autoplay: false,
  breakpoints: {
    0:   { slidesPerView: 2 },
    576: { slidesPerView: 3 },
    768: { slidesPerView: 4 },
    1024:{ slidesPerView: 6 } // yaha gap thoda adjust karo
  }
});

