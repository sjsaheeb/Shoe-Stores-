// Add transparency and shadow on scroll
window.addEventListener('scroll', function() {
  const header = document.getElementById('header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Simple parallax effect on scroll for hero image
window.addEventListener('scroll', function() {
  const heroImage = document.querySelector('.hero-image img');
  const offset = window.scrollY;
  heroImage.style.transform = `translateY(${offset * 0.2}px)`; // slower move for parallax
});
const addButtons = document.querySelectorAll('.add-to-cart');

addButtons.forEach(button => {
  button.addEventListener('click', () => {
    button.textContent = "Added!";
    button.style.backgroundColor = "#4caf50";
    setTimeout(() => {
      button.textContent = "Add to Cart";
      button.style.backgroundColor = "#ff5722";
    }, 1500);
  });
});
// Auto-scroll carousel
const carousel = document.querySelector('.offers-carousel');
let scrollAmount = 0;

function autoScroll() {
  scrollAmount += 2; // pixels per frame
  if (scrollAmount >= carousel.scrollWidth - carousel.clientWidth) {
    scrollAmount = 0; // reset to start
  }
  carousel.scrollLeft = scrollAmount;
  requestAnimationFrame(autoScroll);
}

// Start auto-scroll
autoScroll();
// Tab switching
const tabs = document.querySelectorAll('.tab-btn');
const menuItems = document.querySelectorAll('.menu-item');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // Remove active from all tabs
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const category = tab.getAttribute('data-category');

    // Show/hide items
    menuItems.forEach(item => {
      if(item.getAttribute('data-category') === category) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// Initialize to show first category
document.addEventListener('DOMContentLoaded', () => {
  tabs[0].click();
});
// Animate About Us on scroll
const aboutSection = document.querySelector('.about-container');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.querySelector('.about-text').style.animationPlayState = 'running';
      entry.target.querySelector('.about-media').style.animationPlayState = 'running';
    }
  });
}, { threshold: 0.3 });

observer.observe(aboutSection);
// Auto-scroll carousel
const testimonialCarousel = document.querySelector('.testimonial-carousel');
let scrollAmountTestimonial = 0;

function autoScrollTestimonials() {
  scrollAmountTestimonial += 1; // pixels per frame
  if (scrollAmountTestimonial >= testimonialCarousel.scrollWidth - testimonialCarousel.clientWidth) {
    scrollAmountTestimonial = 0; // reset to start
  }
  testimonialCarousel.scrollLeft = scrollAmountTestimonial;
  requestAnimationFrame(autoScrollTestimonials);
}

// Start auto-scroll
autoScrollTestimonials();
// Newsletter subscription handling
const subscribeForm = document.getElementById('subscribeForm');
const emailInput = document.getElementById('emailInput');
const subscribeMessage = document.getElementById('subscribeMessage');

subscribeForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const email = emailInput.value.trim();
  if(email) {
    subscribeMessage.textContent = `Thank you for subscribing, ${email}!`;
    emailInput.value = '';
  } else {
    subscribeMessage.textContent = 'Please enter a valid email address.';
  }
});
// Contact form submission
const contactForm = document.getElementById('contactForm');
const contactMessage = document.getElementById('contactMessage');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = contactForm.querySelector('input[type="text"]').value.trim();
  const email = contactForm.querySelector('input[type="email"]').value.trim();
  const message = contactForm.querySelector('textarea').value.trim();

  if(name && email && message) {
    contactMessage.textContent = `Thank you ${name}, your message has been sent!`;
    contactForm.reset();
  } else {
    contactMessage.textContent = 'Please fill out all fields.';
  }
});
// Auto-update copyright year
const year = new Date().getFullYear();
document.querySelector('.footer-copy p').textContent = `© ${year} FoodStore. All rights reserved.`;
