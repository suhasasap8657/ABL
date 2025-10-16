// Custom Cursor
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

let mouseX = 0;
let mouseY = 0;
let ringX = 0;
let ringY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    if (cursorDot) {
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
    }
});

function animateRing() {
    const speed = 0.15;
    
    ringX += (mouseX - ringX) * speed;
    ringY += (mouseY - ringY) * speed;
    
    if (cursorRing) {
        cursorRing.style.left = ringX + 'px';
        cursorRing.style.top = ringY + 'px';
    }
    
    requestAnimationFrame(animateRing);
}

animateRing();

// Flower Petals
function createPetal(container, isPermanent = false) {
    const petal = document.createElement('div');
    petal.className = 'petal';
    
    const colors = ['#ff6b9d', '#ffb3d9', '#ffa94d', '#c77dff'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    const size = Math.random() * 15 + 10;
    const left = Math.random() * 100;
    const duration = Math.random() * 10 + 15;
    const delay = Math.random() * 5;
    
    petal.style.cssText = `
        left: ${left}%;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: 50% 0 50% 50%;
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
    `;
    
    container.appendChild(petal);
    
    if (!isPermanent) {
        setTimeout(() => petal.remove(), (duration + delay) * 1000);
    }
}

// Loading Screen Petals
const loadingPetals = document.getElementById('loading-petals');
if (loadingPetals) {
    for (let i = 0; i < 20; i++) {
        createPetal(loadingPetals);
    }
}

// Main Petals (subtle)
const mainPetals = document.getElementById('main-petals');
if (mainPetals) {
    for (let i = 0; i < 8; i++) {
        createPetal(mainPetals, true);
    }
    
    setInterval(() => {
        if (Math.random() > 0.7) {
            createPetal(mainPetals);
        }
    }, 3000);
}

// Loading Screen
const loadingScreen = document.getElementById('loading-screen');
const mainContent = document.getElementById('main-content');

window.addEventListener('load', () => {
    setTimeout(() => {
        if (loadingScreen) {
            loadingScreen.classList.add('fade-out');
        }
        
        setTimeout(() => {
            if (mainContent) {
                mainContent.classList.remove('hidden');
            }
            if (loadingScreen) {
                loadingScreen.style.display = 'none';
            }
        }, 800);
    }, 3500);
});

// Navigation Tabs
const navTabs = document.querySelectorAll('.nav-tab');
const sections = document.querySelectorAll('.section');

navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const targetSection = tab.dataset.section;
        
        navTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        sections.forEach(section => {
            section.classList.remove('active');
            if (section.id === targetSection) {
                section.classList.add('active');
            }
        });
    });
});

// Accordion
const accordionItems = document.querySelectorAll('.accordion-item');

accordionItems.forEach(item => {
    const head = item.querySelector('.acc-head');
    
    head.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        accordionItems.forEach(i => i.classList.remove('active'));
        
        if (!isActive) {
            item.classList.add('active');
        }
    });
    
    head.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            head.click();
        }
    });
});

// Parallax Effect on Scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.section-header, .accordion-item, .product-card, .tool-card');
    
    parallaxElements.forEach((el, index) => {
        const speed = 0.05 + (index * 0.01);
        const yPos = -(scrolled * speed);
        
        if (el.getBoundingClientRect().top < window.innerHeight && el.getBoundingClientRect().top > -el.offsetHeight) {
            el.style.transform = `translateY(${yPos}px)`;
            el.style.opacity = '1';
        }
    });
});

// Fade in on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.accordion-item, .product-card, .tool-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Enhanced hover effects
document.querySelectorAll('.nav-tab, .playlist-btn, .product-btn, .tool-btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        if (cursorRing) {
            cursorRing.style.width = '60px';
            cursorRing.style.height = '60px';
        }
    });
    
    btn.addEventListener('mouseleave', () => {
        if (cursorRing) {
            cursorRing.style.width = '40px';
            cursorRing.style.height = '40px';
        }
    });
});

// Disable interactions during loading
let isLoading = true;

setTimeout(() => {
    isLoading = false;
}, 4000);

document.addEventListener('click', (e) => {
    if (isLoading && !e.target.closest('.loading-screen')) {
        e.preventDefault();
        e.stopPropagation();
    }
}, true);

// Logo gradient animation
const logoGradient = document.getElementById('logoGradient');
if (logoGradient) {
    let hue = 0;
    setInterval(() => {
        hue = (hue + 1) % 360;
        const stops = logoGradient.querySelectorAll('stop');
        stops.forEach((stop, i) => {
            const offset = (hue + (i * 60)) % 360;
            stop.setAttribute('style', `stop-color:hsl(${offset}, 70%, 60%);stop-opacity:1`);
        });
    }, 50);
}

console.log('🎸 Welcome to Aditi\'s Bucket List! Your guitar journey begins now...');
