// ========== Dark Mode Toggle ==========
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;
const body = document.body;

// Vérifier le thème sauvegardé
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
}

// Toggle du thème
themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newTheme);
    body.classList.toggle('dark-mode');
    localStorage.setItem('theme', newTheme);
});

// ========== Mobile Navigation ==========
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle menu
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Fermer le menu quand on clique sur un lien
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ========== Smooth Scroll & Active Link ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Marquer le lien actif en scrollant
window.addEventListener('scroll', () => {
    let current = '';
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ========== Form Submission ==========
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Récupérer les données
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Afficher un message de succès
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<span class="material-icons" style="display: inline; vertical-align: middle; font-size: 20px; margin-right: 5px;">check_circle</span> Message envoyé!';
        submitBtn.style.backgroundColor = 'var(--secondary-color)';
        
        // Réinitialiser après 3 secondes
        setTimeout(() => {
            contactForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.style.backgroundColor = '';
        }, 3000);
        
        // Ici vous pouvez ajouter du code pour envoyer les données
        console.log('Formulaire soumis:', data);
    });
}

// ========== Intersection Observer pour les animations ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-up');
        }
    });
}, observerOptions);

// Observer les cartes de projets et compétences
document.querySelectorAll('.project-card, .skill-category').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ========== Scroll Animation pour les stats ==========
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            const h3 = entry.target.querySelector('h3');
            const finalNumber = parseInt(h3.textContent);
            animateCounter(h3, finalNumber);
            entry.target.classList.add('counted');
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-card').forEach(card => {
    statsObserver.observe(card);
});

function animateCounter(element, finalNumber) {
    let currentNumber = 0;
    const increment = Math.ceil(finalNumber / 30);
    const interval = setInterval(() => {
        currentNumber += increment;
        if (currentNumber >= finalNumber) {
            currentNumber = finalNumber;
            clearInterval(interval);
        }
        element.textContent = currentNumber + (finalNumber === 100 ? '%' : '+');
    }, 30);
}

// ========== Parallax Effect ==========
window.addEventListener('scroll', () => {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    parallaxElements.forEach(element => {
        const scrollPosition = window.pageYOffset;
        const offset = element.getAttribute('data-parallax');
        element.style.transform = `translateY(${scrollPosition * offset}px)`;
    });
});

// ========== Ripple Effect pour les boutons (Material Design) ==========
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.position = 'absolute';
        ripple.style.width = size + 'px';
        ripple.style.height = size + 'px';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.borderRadius = '50%';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.animation = 'ripple 0.6s ease-out';
        ripple.style.pointerEvents = 'none';
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Ajouter l'animation ripple au CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========== Sticky Header Background ==========
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) {
        navbar.style.boxShadow = 'var(--shadow-lg)';
    } else {
        navbar.style.boxShadow = 'var(--shadow-sm)';
    }
});

// ========== Typing Animation pour le titre héro ==========
function typeWriterEffect(element, text, speed = 100) {
    let index = 0;
    element.textContent = '';
    
    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Utiliser sur le titre héro (optionnel)
// Décommenter la ligne suivante si vous voulez l'effet typing
// window.addEventListener('load', () => {
//     const heroTitle = document.querySelector('.hero-title');
//     typeWriterEffect(heroTitle, heroTitle.textContent, 50);
// });

// ========== Loader Animation ==========
window.addEventListener('load', () => {
    // Toutes les animations sont prêtes
    document.body.style.opacity = '1';
});

// ========== Keyboard Navigation ==========
document.addEventListener('keydown', (e) => {
    // Fermer le menu avec Échap
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
    }
});

// ========== Accessibility - Focus Styles ==========
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ========== Scroll To Top Button ==========
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<span class="material-icons">arrow_upward</span>';
scrollTopBtn.className = 'scroll-top-btn';
scrollTopBtn.id = 'scrollTopBtn';
document.body.appendChild(scrollTopBtn);

// Style du bouton
const scrollBtnStyle = document.createElement('style');
scrollBtnStyle.textContent = `
    .scroll-top-btn {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
        color: white;
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: var(--shadow-lg);
        opacity: 0;
        pointer-events: none;
        transition: all 0.3s ease;
        z-index: 999;
    }

    .scroll-top-btn.show {
        opacity: 1;
        pointer-events: auto;
    }

    .scroll-top-btn:hover {
        transform: translateY(-5px);
        box-shadow: var(--shadow-lg);
    }

    @media (max-width: 768px) {
        .scroll-top-btn {
            bottom: 20px;
            right: 20px;
            width: 45px;
            height: 45px;
        }
    }
`;
document.head.appendChild(scrollBtnStyle);

// Afficher/masquer le bouton scroll-to-top
const scrollTopButton = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopButton.classList.add('show');
    } else {
        scrollTopButton.classList.remove('show');
    }
});

scrollTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========== Console Easter Egg ==========
console.log('%c[Portfolio] Transformation Digital', 'font-size: 20px; font-weight: bold; color: #6366f1;');
console.log('%cBienvenue! Ce portfolio a été créé avec passion', 'font-size: 14px; color: #10b981;');
console.log('%cHésitez pas à explorer le code source!', 'font-size: 12px; color: #f59e0b;');
