// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== MOBILE MENU =====
const menuBtn = document.getElementById('mobile-menu');
const drawer = document.getElementById('mobile-drawer');
menuBtn.addEventListener('click', () => {
    drawer.classList.toggle('open');
});
// Close drawer when a link is clicked
drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => drawer.classList.remove('open'));
});

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target); // animate only once
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== COUNTER ANIMATION =====
function animateCounter(el, target, suffix) {
    const duration = 1600;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = Math.floor(current) + suffix;
        if (current >= target) clearInterval(timer);
    }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.dataset.target, 10);
            animateCounter(el, target, '+');
            counterObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navItems.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + entry.target.id) {
                    link.classList.add('active');
                }
            });
        }
    });
}, { rootMargin: '-45% 0px -45% 0px' });

sections.forEach(s => navObserver.observe(s));

// ===== FORM SUBMIT =====
function handleSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('submit-btn');
    btn.textContent = 'Sending...';
    btn.disabled = true;
    setTimeout(() => {
        document.getElementById('form-success').style.display = 'block';
        btn.textContent = 'Claim Free Pass →';
        btn.disabled = false;
        e.target.reset();
    }, 1200);
}

// ===== BILLING TOGGLE =====
const billingToggle = document.getElementById('billing-toggle');
const labelMonthly = document.getElementById('label-monthly');
const labelAnnual = document.getElementById('label-annual');
let isAnnual = false;

if (billingToggle) {
    billingToggle.addEventListener('click', () => {
        isAnnual = !isAnnual;

        // Toggle button style
        billingToggle.classList.toggle('annual', isAnnual);

        // Toggle label highlights
        labelMonthly.classList.toggle('active', !isAnnual);
        labelAnnual.classList.toggle('active', isAnnual);

        // Swap prices on every card
        document.querySelectorAll('.plan-card').forEach(card => {
            const monthly = card.querySelector('.price-monthly');
            const annual = card.querySelector('.price-annual');
            const billed = card.querySelector('.plan-billed-annual');

            if (monthly) monthly.style.display = isAnnual ? 'none' : '';
            if (annual) annual.style.display = isAnnual ? '' : 'none';
            if (billed) billed.style.display = isAnnual ? '' : 'none';
        });
    });

    // Set initial active state
    labelMonthly.classList.add('active');
}
