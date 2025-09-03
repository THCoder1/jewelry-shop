
const testimonials = document.querySelectorAll('.testimonial');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let currentIndex = 0;
let interval = 5000; // 5 seconds

function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
        testimonial.classList.toggle('active', i === index);
    });
}

// Next testimonial
function nextTestimonial() {
    currentIndex = (currentIndex + 1) % testimonials.length;
    showTestimonial(currentIndex);
}

// Previous testimonial
function prevTestimonial() {
    currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentIndex);
}

// Event listeners
nextBtn.addEventListener('click', () => {
    nextTestimonial();
    resetInterval();
});

prevBtn.addEventListener('click', () => {
    prevTestimonial();
    resetInterval();
});

// Auto cycle
let autoCycle = setInterval(nextTestimonial, interval);

function resetInterval() {
    clearInterval(autoCycle);
    autoCycle = setInterval(nextTestimonial, interval);
}

const mobileMenu = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});
