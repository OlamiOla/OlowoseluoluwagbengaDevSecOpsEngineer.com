// Navigation scroll effect
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Smooth scrolling for navigation links with offset
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);

        if (target) {
            window.scrollTo({
                top: target.offsetTop - 90,
                behavior: 'smooth'
            });
        }
    });
});

// Active navigation link based on scroll position
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, {
    root: null,
    rootMargin: '-20% 0px -80% 0px',
    threshold: 0
});

sections.forEach(section => observer.observe(section));

// Scroll reveal animation
const revealElements = () => {
    document.querySelectorAll('.experience-card, .project-card, .skill-item, .timeline-item, .section-header, .about-content, .skills-category, .stat-item')
        .forEach(element => {
            if (element.getBoundingClientRect().top < window.innerHeight - 120) {
                element.classList.add('reveal', 'active');
            }
        });
};

window.addEventListener('load', revealElements);
window.addEventListener('scroll', revealElements);

// Typing effect for hero subtitle
const heroSubtitle = document.querySelector('.hero-subtitle');
if (heroSubtitle) {
    const originalText = heroSubtitle.textContent;
    heroSubtitle.textContent = '';

    let charIndex = 0;
    const typeWriter = () => {
        if (charIndex < originalText.length) {
            heroSubtitle.textContent += originalText.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, 35);
        }
    };

    setTimeout(typeWriter, 500);
}

// Gentle parallax for background orbs
const orbs = document.querySelectorAll('.gradient-orb');
let mouseX = 0;
let mouseY = 0;
let orbX = 0;
let orbY = 0;

window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
});

const animateOrbs = () => {
    orbX += (mouseX - orbX) * 0.03;
    orbY += (mouseY - orbY) * 0.03;

    orbs.forEach((orb, index) => {
        const speed = (index + 1) * 10;
        orb.style.transform = `translate(${orbX * speed}px, ${orbY * speed}px)`;
    });

    requestAnimationFrame(animateOrbs);
};

if (orbs.length) animateOrbs();

// Counter animation for numeric stats only (skips labels like "Remote")
const animateCounters = () => {
    document.querySelectorAll('.stat-number').forEach(counter => {
        const text = counter.textContent.trim();
        const match = text.match(/^(\d+)(.*)$/);
        if (!match) return;

        const target = parseInt(match[1], 10);
        const suffix = match[2];
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

        const updateCounter = () => {
            current += step;
            const progress = Math.min(current / target, 1);
            counter.textContent = Math.floor(target * easeOutQuart(progress)) + suffix;

            if (current < target) {
                requestAnimationFrame(updateCounter);
            }
        };

        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counterObserver.observe(counter);
    });
};

animateCounters();

// Pause orb animations when tab is hidden
const orbsList = document.querySelectorAll('.gradient-orb');
document.addEventListener('visibilitychange', () => {
    const state = document.hidden ? 'paused' : 'running';
    orbsList.forEach(orb => {
        orb.style.animationPlayState = state;
    });
});
