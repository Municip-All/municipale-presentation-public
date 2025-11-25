// Page Loader
window.addEventListener('load', function() {
    const loader = document.getElementById('pageLoader');
    const body = document.body;
    
    setTimeout(() => {
        loader.classList.add('hidden');
        body.classList.add('loaded');
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 2000);
});

// Custom Cursor (guarded)
const cursor = document.getElementById('customCursor');
let cursorDot, cursorOutline, mouseX = 0, mouseY = 0, outlineX = 0, outlineY = 0;

if (cursor) {
    cursorDot = cursor.querySelector('.cursor-dot');
    cursorOutline = cursor.querySelector('.cursor-outline');

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        if (cursorDot) {
            cursorDot.style.left = mouseX + 'px';
            cursorDot.style.top = mouseY + 'px';
        }
    });

    function animateCursor() {
        outlineX += (mouseX - outlineX) * 0.1;
        outlineY += (mouseY - outlineY) * 0.1;
        
        if (cursorOutline) {
            cursorOutline.style.left = outlineX + 'px';
            cursorOutline.style.top = outlineY + 'px';
        }
        
        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Cursor interactions
    const interactiveElements = document.querySelectorAll('a, button, .problem-card, .advantage-card, .tool-card, .dropdown-item, .category-badge, .action-btn');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
        el.addEventListener('mousedown', () => cursor.classList.add('click'));
        el.addEventListener('mouseup', () => cursor.classList.remove('click'));
    });

    // Hide cursor on mobile
    if (window.matchMedia('(max-width: 768px)').matches) {
        cursor.classList.add('hidden');
        document.body.style.cursor = 'auto';
    }
}

// Menu déroulant des signalements avec animations avancées
const signalementBtn = document.getElementById('signalementBtn');
const signalementsDropdown = document.getElementById('signalementsDropdown');

if (signalementBtn && signalementsDropdown) {
    signalementBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        signalementBtn.classList.toggle('active');
        signalementsDropdown.classList.toggle('active');
        
        // Animation des items au clic
        if (signalementsDropdown.classList.contains('active')) {
            const items = signalementsDropdown.querySelectorAll('.dropdown-item');
            items.forEach((item, index) => {
                setTimeout(() => {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(-10px)';
                    item.style.transition = 'all 0.3s ease';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 50);
                }, index * 50);
            });
        }
    });

    // Fermer le menu si on clique en dehors
    document.addEventListener('click', function(e) {
        if (!signalementBtn.contains(e.target) && !signalementsDropdown.contains(e.target)) {
            signalementBtn.classList.remove('active');
            signalementsDropdown.classList.remove('active');
        }
    });

    // Animation au survol des items du dropdown
    const dropdownItems = signalementsDropdown.querySelectorAll('.dropdown-item');
    dropdownItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Smooth scroll pour les liens de navigation avec offset
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Animation au scroll avec effet de révélation progressive avancé
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            const delay = index * 150;
            setTimeout(() => {
                entry.target.classList.add('revealed');
                
                // Animation supplémentaire pour les cartes
                if (entry.target.classList.contains('problem-card') || 
                    entry.target.classList.contains('advantage-card')) {
                    entry.target.style.animation = 'cardReveal 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards';
                }
            }, delay);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Ajouter l'animation cardReveal si elle n'existe pas
if (!document.querySelector('#cardRevealKeyframes')) {
    const style = document.createElement('style');
    style.id = 'cardRevealKeyframes';
    style.textContent = `
        @keyframes cardReveal {
            0% {
                opacity: 0;
                transform: translateY(50px) scale(0.9) rotateX(20deg);
            }
            100% {
                opacity: 1;
                transform: translateY(0) scale(1) rotateX(0deg);
            }
        }
    `;
    document.head.appendChild(style);
}

// Rendre tous les éléments visibles immédiatement
document.addEventListener('DOMContentLoaded', function() {
    // Problèmes cards - toujours visibles
    const problemCards = document.querySelectorAll('.problem-card');
    problemCards.forEach(card => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1)';
        card.style.visibility = 'visible';
        card.classList.add('revealed');
    });
    
    // Feature blocks - toujours visibles
    const featureBlocks = document.querySelectorAll('.feature-block');
    featureBlocks.forEach(block => {
        block.style.opacity = '1';
        block.style.transform = 'translateX(0)';
        block.style.visibility = 'visible';
        block.classList.add('revealed');
    });
    
    // Tool cards - toujours visibles
    const toolCards = document.querySelectorAll('.tool-card');
    toolCards.forEach(card => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1)';
        card.style.visibility = 'visible';
        card.classList.add('revealed');
    });
    
    // Advantage cards - toujours visibles
    const advantageCards = document.querySelectorAll('.advantage-card');
    advantageCards.forEach(card => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1)';
        card.style.visibility = 'visible';
        card.classList.add('revealed');
    });
    
    // Stat items - toujours visibles
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach(item => {
        item.style.opacity = '1';
        item.style.transform = 'translateY(0) scale(1)';
        item.style.visibility = 'visible';
    });
    
    // Section titles - toujours visibles
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach(title => {
        title.style.opacity = '1';
        title.style.transform = 'translateY(0)';
        title.style.visibility = 'visible';
        title.classList.add('revealed');
    });
    
    // Feature text et visual - toujours visibles
    const featureTexts = document.querySelectorAll('.feature-text, .feature-visual');
    featureTexts.forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'translateX(0)';
        el.style.visibility = 'visible';
    });
});

// Observer pour les titres de section
const sectionTitles = document.querySelectorAll('.section-title');
const titleObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            titleObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

sectionTitles.forEach(title => {
    titleObserver.observe(title);
});

// Observer pour les feature blocks - Toujours visibles
const featureBlocks = document.querySelectorAll('.feature-block');
featureBlocks.forEach(block => {
    block.style.opacity = '1';
    block.style.transform = 'translateX(0)';
    block.style.visibility = 'visible';
    block.classList.add('revealed');
});

// Effet parallaxe avancé multi-couches pour le hero
let ticking = false;
window.addEventListener('scroll', function() {
    if (!ticking) {
        window.requestAnimationFrame(function() {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero-background');
            const heroContent = document.querySelector('.hero-content');
            const shapes = document.querySelectorAll('.shape');
            const gradientOverlay = document.querySelector('.gradient-overlay');
            
            if (hero) {
                hero.style.transform = `translateY(${scrolled * 0.4}px) scale(${1 + scrolled * 0.0002})`;
            }
            
            if (gradientOverlay) {
                gradientOverlay.style.opacity = Math.max(0.7, 1 - scrolled * 0.001);
            }
            
            if (heroContent) {
                heroContent.style.opacity = Math.max(0, 1 - scrolled * 0.002);
                heroContent.style.transform = `translateY(${scrolled * 0.2}px)`;
            }
            
            // Parallaxe pour les formes avec différentes vitesses
            shapes.forEach((shape, index) => {
                const speed = (index + 1) * 0.15;
                const rotation = scrolled * 0.05 * (index % 2 === 0 ? 1 : -1);
                shape.style.transform = `translateY(${scrolled * speed}px) rotate(${rotation}deg)`;
            });
            
            ticking = false;
        });
        ticking = true;
    }
}, { passive: true });

// Animation de la navbar au scroll avec classe
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
}, { passive: true });

// Animation des statistiques du dashboard avec formatage et effet de bounce
const animateCounter = (element, target, suffix = '') => {
    const duration = 2000;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    // Effet de bounce au début
    element.style.transform = 'scale(1.2)';
    setTimeout(() => {
        element.style.transition = 'transform 0.3s ease';
        element.style.transform = 'scale(1)';
    }, 100);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            if (suffix === '%') {
                element.textContent = Math.round(target) + suffix;
            } else if (suffix === 'j') {
                element.textContent = target.toFixed(1) + suffix;
            } else {
                element.textContent = Math.round(target) + suffix;
            }
            // Animation finale
            element.style.transform = 'scale(1.1)';
            setTimeout(() => {
                element.style.transform = 'scale(1)';
            }, 200);
            clearInterval(timer);
        } else {
            if (suffix === '%') {
                element.textContent = Math.round(current) + suffix;
            } else if (suffix === 'j') {
                element.textContent = current.toFixed(1) + suffix;
            } else {
                element.textContent = Math.round(current) + suffix;
            }
        }
    }, 16);
};

const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statValues = entry.target.querySelectorAll('.stat-value');
            statValues.forEach(stat => {
                const text = stat.textContent.trim();
                const match = text.match(/(\d+\.?\d*)(.*)/);
                if (match) {
                    const number = parseFloat(match[1]);
                    const suffix = match[2] || '';
                    stat.textContent = '0' + suffix;
                    animateCounter(stat, number, suffix);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const dashboardPreview = document.querySelector('.dashboard-preview');
if (dashboardPreview) {
    statsObserver.observe(dashboardPreview);
}

// Gestion du formulaire de contact avec validation améliorée
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    const inputs = contactForm.querySelectorAll('input, textarea');
    
    // Animation des inputs au focus
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
            this.parentElement.style.transition = 'transform 0.3s ease';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        const originalBg = submitBtn.style.background;
        
        // Validation visuelle
        let isValid = true;
        inputs.forEach(input => {
            if (input.hasAttribute('required') && !input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ef4444';
                setTimeout(() => {
                    input.style.borderColor = '';
                }, 2000);
            }
        });
        
        if (!isValid) {
            submitBtn.textContent = 'Veuillez remplir tous les champs';
            submitBtn.style.background = '#ef4444';
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = originalBg;
            }, 2000);
            return;
        }
        
        // Animation de succès
        submitBtn.textContent = 'Envoi en cours...';
        submitBtn.disabled = true;
        submitBtn.style.background = 'var(--primary-color)';
        
        setTimeout(() => {
            submitBtn.textContent = '✓ Message envoyé !';
            submitBtn.style.background = '#10b981';
            submitBtn.style.transform = 'scale(1.05)';
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = originalBg;
                submitBtn.style.transform = 'scale(1)';
                this.reset();
                
                // Animation de confirmation
                const confirmation = document.createElement('div');
                confirmation.textContent = 'Merci ! Nous vous répondrons rapidement.';
                confirmation.style.cssText = `
                    position: fixed;
                    top: 100px;
                    right: 20px;
                    background: #10b981;
                    color: white;
                    padding: 1.5rem 2rem;
                    border-radius: 12px;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                    z-index: 10000;
                    animation: slideInRight 0.5s ease;
                `;
                document.body.appendChild(confirmation);
                
                setTimeout(() => {
                    confirmation.style.animation = 'slideOutRight 0.5s ease';
                    setTimeout(() => confirmation.remove(), 500);
                }, 3000);
            }, 3000);
        }, 1500);
    });
}

// Effet de curseur personnalisé sur les cartes interactives
const interactiveCards = document.querySelectorAll('.problem-card, .advantage-card, .tool-card, .comm-card');
interactiveCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.cursor = 'pointer';
    });
    
    // Effet de tilt 3D léger
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});

// Animation des icônes au scroll
const iconObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const icon = entry.target;
            icon.style.animation = 'bounceIn 0.6s ease';
            iconObserver.unobserve(icon);
        }
    });
}, { threshold: 0.5 });

// Ajouter l'animation bounceIn si elle n'existe pas
if (!document.querySelector('#bounceInKeyframes')) {
    const style = document.createElement('style');
    style.id = 'bounceInKeyframes';
    style.textContent = `
        @keyframes bounceIn {
            0% { transform: scale(0) rotate(180deg); opacity: 0; }
            50% { transform: scale(1.2) rotate(90deg); }
            100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// Observer les icônes
const icons = document.querySelectorAll('.problem-icon, .advantage-icon, .tool-icon, .comm-icon');
icons.forEach(icon => {
    iconObserver.observe(icon);
});

// Effet de particules sur le hero (optionnel, léger)
function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            pointer-events: none;
            animation: floatParticle ${10 + Math.random() * 10}s infinite ease-in-out;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 5}s;
        `;
        hero.appendChild(particle);
    }
    
    // Ajouter l'animation CSS
    if (!document.querySelector('#particleKeyframes')) {
        const style = document.createElement('style');
        style.id = 'particleKeyframes';
        style.textContent = `
            @keyframes floatParticle {
                0%, 100% { transform: translateY(0) translateX(0); opacity: 0; }
                10% { opacity: 1; }
                90% { opacity: 1; }
                100% { transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
}

// Démarrer les particules après le chargement
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createParticles);
} else {
    createParticles();
}

// Performance: Debounce pour les événements de scroll
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimisation du scroll avec debounce
const optimizedScroll = debounce(() => {
    // Code de scroll optimisé ici si nécessaire
}, 10);

window.addEventListener('scroll', optimizedScroll, { passive: true });

// Effet de scroll progressif avec indicateur
const scrollProgress = document.createElement('div');
scrollProgress.className = 'scroll-progress';
scrollProgress.innerHTML = '<div class="scroll-progress-bar"></div>';
document.body.appendChild(scrollProgress);

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    const progressBar = scrollProgress.querySelector('.scroll-progress-bar');
    progressBar.style.width = scrolled + '%';
}, { passive: true });

// Ajouter les styles pour la barre de progression
if (!document.querySelector('#scrollProgressStyles')) {
    const style = document.createElement('style');
    style.id = 'scrollProgressStyles';
    style.textContent = `
        .scroll-progress {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 4px;
            background: rgba(0, 0, 0, 0.1);
            z-index: 10001;
            backdrop-filter: blur(10px);
        }
        .scroll-progress-bar {
            height: 100%;
            background: var(--gradient-1);
            width: 0%;
            transition: width 0.1s ease;
            box-shadow: 0 0 10px rgba(37, 99, 235, 0.5);
        }
    `;
    document.head.appendChild(style);
}

// Animation au survol des cartes avec effet de lumière
const cards = document.querySelectorAll('.problem-card, .advantage-card, .tool-card');
cards.forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const angleX = (y - centerY) / 10;
        const angleY = (centerX - x) / 10;
        
        this.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-10px) scale(1.02)`;
        
        // Effet de lumière
        const lightX = (x / rect.width) * 100;
        const lightY = (y / rect.height) * 100;
        this.style.background = `radial-gradient(circle at ${lightX}% ${lightY}%, rgba(37, 99, 235, 0.1) 0%, transparent 50%)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = '';
        this.style.background = '';
    });
});


document.addEventListener('DOMContentLoaded', function() {
    const categoryBadges = document.querySelectorAll('.category-badge');
    const selectedCategory = document.getElementById('selectedCategory');
    const previewIcon = document.querySelector('.signalement-preview .preview-icon');
    const previewTitle = document.querySelector('.signalement-preview strong');

    categoryBadges.forEach(badge => {
        badge.addEventListener('click', () => {
            categoryBadges.forEach(b => b.classList.remove('active'));
            badge.classList.add('active');

            const icon = badge.dataset.icon || '';
            const title = badge.dataset.title || badge.textContent.trim();
            const cleanLabel = badge.textContent.trim();

            if (selectedCategory) {
                const textValue = `${icon} ${cleanLabel.replace(icon, '').trim()}`.trim();
                selectedCategory.textContent = textValue;
            }
            if (previewIcon && icon) {
                previewIcon.textContent = icon;
            }
            if (previewTitle && title) {
                previewTitle.textContent = title;
            }
        });
    });

    const realMap = document.querySelector('.real-map');
    const mapButtons = document.querySelectorAll('.map-btn');
    const zoomIndicator = document.getElementById('mapZoomIndicator');
    let mapZoom = 1;

    const updateMapZoom = () => {
        if (realMap) {
            realMap.style.transform = `scale(${mapZoom})`;
        }
        if (zoomIndicator) {
            zoomIndicator.textContent = `Zoom ${Math.round(mapZoom * 100)}%`;
        }
    };

    mapButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.dataset.action;
            if (action === 'zoom-in') {
                mapZoom = Math.min(1.4, mapZoom + 0.1);
            } else if (action === 'zoom-out') {
                mapZoom = Math.max(0.8, mapZoom - 0.1);
            } else if (action === 'reset') {
                mapZoom = 1;
            }
            updateMapZoom();
            btn.classList.add('active-pulse');
            setTimeout(() => btn.classList.remove('active-pulse'), 250);
        });
    });

    updateMapZoom();
});
