// Mobile Navbar Toggle
const navbarToggle = document.getElementById('navbarToggle');
const navLinks = document.getElementById('navLinks');

if (navbarToggle) {
    navbarToggle.addEventListener('click', () => {
        navbarToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a nav link
const navLinkItems = document.querySelectorAll('.nav-link');
navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
        navbarToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Active Menu Highlight on Scroll
const sections = document.querySelectorAll('section[id]');

function highlightMenu() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink.classList.add('active');
        } else {
            navLink.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', highlightMenu);

// Button Click Interactions
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = ctaButton.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// Form Validation
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const inputs = contactForm.querySelectorAll('.form-input');
        const name = inputs[0].value;
        const email = inputs[1].value;
        const subject = inputs[2].value;
        const message = inputs[3].value;

        // Basic validation
        if (name.trim() === '' || email.trim() === '' || subject.trim() === '' || message.trim() === '') {
            alert('Please fill in all fields!');
            return;
        }

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            alert('Please enter a valid email address!');
            return;
        }

        // If validation passes
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
    });
}

// New Gallery Slider
const sliderWrapper = document.getElementById('sliderWrapper');
const sliderDotsContainer = document.getElementById('sliderDots');
const slides = document.querySelectorAll('.slide-new');
let currentSlideIndex = 0;
let slideInterval;

// Initialize Dots
if (slides.length > 0 && sliderDotsContainer) {
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        sliderDotsContainer.appendChild(dot);
    });
}

function updateSlider() {
    if (!sliderWrapper) return;
    sliderWrapper.style.transform = `translateX(-${currentSlideIndex * 100}%)`;

    // Update dots
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        if (index === currentSlideIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function moveSlide(direction) {
    currentSlideIndex += direction;
    if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
    } else if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    }
    updateSlider();
    resetInterval();
}

function goToSlide(index) {
    currentSlideIndex = index;
    updateSlider();
    resetInterval();
}

function startInterval() {
    slideInterval = setInterval(() => {
        moveSlide(1);
    }, 5000);
}

function resetInterval() {
    clearInterval(slideInterval);
    startInterval();
}

// Start auto-slide
if (slides.length > 0) {
    startInterval();
}

// Subscribe function
function subscribe(event) {
    event.preventDefault();
    const emailInput = document.querySelector('.email');
    if (emailInput && emailInput.value.trim() !== '') {
        alert("You have successfully subscribed!");
        emailInput.value = '';
    } else {
        alert('Please enter your email address!');
    }
}
