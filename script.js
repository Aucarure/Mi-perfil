// ===========================
// NAV — scroll effect
// ===========================
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
});

// ===========================
// REVEAL ON SCROLL
// ===========================
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

revealElements.forEach(el => revealObserver.observe(el));

// ===========================
// PROJECT CARDS — stagger
// ===========================
const projectCards = document.querySelectorAll('.project-card');

const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, i * 120);
            cardObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

projectCards.forEach(card => {
    card.classList.add('reveal');
    cardObserver.observe(card);
});

// ===========================
// SMOOTH ANCHOR SCROLL
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href').slice(1);
        const target = document.getElementById(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===========================
// CURSOR GLOW (desktop only)
// ===========================
if (window.matchMedia('(pointer: fine)').matches) {
    const glow1 = document.querySelector('.glow-1');
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateGlow() {
        glowX += (mouseX - glowX - 350) * 0.055;
        glowY += (mouseY - glowY - 350) * 0.055;
        glow1.style.left = glowX + 'px';
        glow1.style.top = glowY + 'px';
        requestAnimationFrame(animateGlow);
    }
    animateGlow();
}

// ===========================
// FALLBACK — visibilidad local
// ===========================
window.addEventListener('load', () => {
    setTimeout(() => {
        document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
            el.classList.add('visible');
        });
    }, 300);
});

// ===========================
// COPIAR EMAIL AL PORTAPAPELES
// ===========================
const emailCard  = document.getElementById('email-card');
const emailLabel = document.getElementById('email-label');
const EMAIL      = 'olivavictor936@gmail.com';

function showCopied() {
    emailLabel.textContent = '¡Copiado!';
    emailCard.style.borderColor = 'var(--accent)';
    setTimeout(() => {
        emailLabel.textContent = EMAIL;
        emailCard.style.borderColor = '';
    }, 2000);
}

function fallbackCopy() {
    const ta = document.createElement('textarea');
    ta.value = EMAIL;
    ta.style.cssText = 'position:fixed;opacity:0;';
    document.body.appendChild(ta);
    ta.focus(); ta.select();
    try { document.execCommand('copy'); showCopied(); }
    catch(e) { console.warn('No se pudo copiar:', e); }
    document.body.removeChild(ta);
}

emailCard.addEventListener('click', () => {
    if (navigator.clipboard && location.protocol !== 'file:') {
        navigator.clipboard.writeText(EMAIL).then(showCopied).catch(fallbackCopy);
    } else {
        fallbackCopy();
    }
});

// ===========================
// TYPEWRITER HERO
// ===========================
const roles   = ['Software Developer', 'Full Stack Developer', 'Backend Engineer', 'Problem Solver'];
const target  = document.getElementById('typewriter');
let roleIndex = 0;
let charIndex = 0;
let deleting  = false;
let pauseTimer = null;

function typeWriter() {
    const current = roles[roleIndex];

    if (!deleting) {
        target.textContent = current.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
            deleting = true;
            clearTimeout(pauseTimer);
            pauseTimer = setTimeout(typeWriter, 2200); // pause at full word
            return;
        }
    } else {
        target.textContent = current.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    const speed = deleting ? 45 : 85;
    setTimeout(typeWriter, speed);
}

// Kickoff after page load
setTimeout(typeWriter, 1200);

// ===========================
// SKILL BARS — animate on scroll
// ===========================
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const pct = entry.target.getAttribute('data-pct');
            entry.target.style.width = pct + '%';
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

skillFills.forEach(fill => skillObserver.observe(fill));

// ===========================
// PROJECT MODALS
// ===========================
const overlay = document.getElementById('modal-overlay');

// map card data-project → modal id
const modalMap = {
    bibliotec: 'modal-bibliotec',
    bookverse:  'modal-bookverse',
    moneymind:  'modal-moneymind'
};

// Open
document.querySelectorAll('.project-more-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const card = e.currentTarget.closest('[data-project]');
        const key  = card.getAttribute('data-project');
        const modalId = modalMap[key];
        if (!modalId) return;

        // Hide all modals, show the right one
        Object.values(modalMap).forEach(id => {
            document.getElementById(id).style.display = 'none';
        });
        document.getElementById(modalId).style.display = 'block';

        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

// Close via overlay click or X button
function closeModal() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

overlay.addEventListener('click', (e) => {
    // Close only if clicking the backdrop itself, not the modal content
    if (e.target === overlay) closeModal();
});

document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', closeModal);
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) closeModal();
});

// ===========================
// CONSOLE EASTER EGG
// ===========================
console.log(
    '%c👋 Hola reclutador!',
    'color: #c8f060; font-family: monospace; font-size: 18px; font-weight: bold;'
);
console.log(
    '%cVictor Aucarure — Software Developer · Lima, Perú',
    'color: #7878a0; font-family: monospace; font-size: 13px;'
);