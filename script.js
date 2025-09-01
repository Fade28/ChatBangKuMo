// Loading screen
window.addEventListener('load', function () {
    const loadingScreen = document.getElementById('loading-screen');
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 1500);
});

// Mobile menu toggle
function toggleMobileMenu() {
    const nav = document.getElementById('nav-menu');
    const toggle = document.querySelector('.mobile-menu-toggle');

    nav.classList.toggle('mobile-active');
    toggle.classList.toggle('active');
}

// Close mobile menu when clicking on links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function () {
        const nav = document.getElementById('nav-menu');
        const toggle = document.querySelector('.mobile-menu-toggle');

        nav.classList.remove('mobile-active');
        toggle.classList.remove('active');
    });
});

// Hide hero section when scrolling down or accessing about section
let lastScrollTop = 0;
const heroSection = document.querySelector('.hero');
const scrollThreshold = 200; // Hide hero after scrolling 200px

window.addEventListener('scroll', function () {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > scrollThreshold) {
        // Hide hero section when scrolled down
        heroSection.classList.add('hidden');
    } else {
        // Show hero section when at top
        heroSection.classList.remove('hidden');
    }

    lastScrollTop = scrollTop;
});

// Hide hero section completely when in about section
function checkAboutSection() {
    const aboutSection = document.querySelector('#about');
    const heroSection = document.querySelector('.hero');

    if (aboutSection && heroSection) {
        const aboutRect = aboutSection.getBoundingClientRect();
        const viewportHeight = window.innerHeight;

        // If about section is visible in viewport, hide hero
        if (aboutRect.top < viewportHeight * 0.5 && aboutRect.bottom > 0) {
            heroSection.classList.add('hidden');
        }
    }
}

window.addEventListener('scroll', checkAboutSection);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);

        if (target) {
            const headerHeight = 70; // Height of fixed header
            const targetPosition = target.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', function () {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = '#fff';
        header.style.backdropFilter = 'none';
    }
});

// Contact form handling
document.querySelector('.contact-form form').addEventListener('submit', function (e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(this);
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;

    // Simple validation
    if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
    }

    // Simulate form submission
    alert('Thank you for your message! We will get back to you soon.');
    this.reset();
});

// Add loading animation for feature items
function animateOnScroll() {
    const elements = document.querySelectorAll('.feature-item, .service-card');

    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });

    // Animate stats counters
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const elementTop = stat.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < window.innerHeight - elementVisible && !stat.classList.contains('animated')) {
            const target = parseInt(stat.getAttribute('data-target'));
            animateCounter(stat, target);
            stat.classList.add('animated');
        }
    });
}

// Initialize elements as hidden
document.addEventListener('DOMContentLoaded', function () {
    const elements = document.querySelectorAll('.feature-item, .service-card');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
    });
});

// Listen for scroll events
window.addEventListener('scroll', animateOnScroll);

// Mobile menu toggle (if needed in future)
function toggleMobileMenu() {
    const nav = document.querySelector('nav');
    nav.classList.toggle('mobile-active');
}

// Add scroll to top button
function addScrollToTopButton() {
    const scrollButton = document.createElement('button');
    scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollButton.className = 'scroll-to-top';
    scrollButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: #3498db;
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        cursor: pointer;
        display: none;
        z-index: 1000;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(52, 152, 219, 0.3);
    `;

    document.body.appendChild(scrollButton);

    // Show/hide scroll button
    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) {
            scrollButton.style.display = 'block';
        } else {
            scrollButton.style.display = 'none';
        }
    });

    // Scroll to top functionality
    scrollButton.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Hover effect
    scrollButton.addEventListener('mouseenter', function () {
        this.style.transform = 'scale(1.1)';
        this.style.background = '#2980b9';
    });

    scrollButton.addEventListener('mouseleave', function () {
        this.style.transform = 'scale(1)';
        this.style.background = '#3498db';
    });
}

// Add some interactive effects
document.addEventListener('DOMContentLoaded', function () {
    // Add scroll to top button
    addScrollToTopButton();

    // Add hover effect for cards
    const cards = document.querySelectorAll('.feature-item, .service-card');

    cards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add typing effect to hero title
    const heroTitle = document.querySelector('.hero-content h2');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        heroTitle.textContent = '';

        let i = 0;
        function typeWriter() {
            if (i < originalText.length) {
                heroTitle.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }

        // Start typing effect after loading screen disappears
        setTimeout(typeWriter, 2000);
    }

    // Add parallax effect to hero section
    window.addEventListener('scroll', function () {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Add number counter animation for stats (if you want to add stats later)
    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            element.textContent = Math.floor(current);
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            }
        }, 20);
    }
});
