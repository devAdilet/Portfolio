const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('[data-section]');
const contactForm = document.getElementById('contactForm');
const formStatus = contactForm?.querySelector('[data-status]');

const closeMenu = () => {
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
};

const smoothScrollTo = targetSelector => {
    const target = document.querySelector(targetSelector);
    if (!target) return;

    const offset = navbar.offsetHeight - 10;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({ top, behavior: 'smooth' });
};

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', event => {
        const hash = link.getAttribute('href');
        if (hash.startsWith('#')) {
            event.preventDefault();
            smoothScrollTo(hash);
            closeMenu();
        }
    });
});

document.querySelectorAll('[data-scroll]').forEach(button => {
    button.addEventListener('click', () => {
        smoothScrollTo(button.dataset.scroll);
    });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
        navbar.classList.add('navbar--scrolled');
    } else {
        navbar.classList.remove('navbar--scrolled');
    }

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - navbar.offsetHeight - 40;
        if (window.scrollY >= sectionTop) {
            current = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
});

// Smooth load to hash if present
if (window.location.hash) {
    setTimeout(() => smoothScrollTo(window.location.hash), 300);
}

if (contactForm) {
    contactForm.addEventListener('submit', async event => {
        event.preventDefault();
        formStatus.textContent = 'Sending...';
        formStatus.classList.remove('success', 'error');

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: { Accept: 'application/json' }
            });

            if (response.ok) {
                formStatus.textContent = 'Message sent! I will reply soon.';
                formStatus.classList.add('success');
                contactForm.reset();
            } else {
                throw new Error('Network response was not ok');
            }
        } catch (error) {
            formStatus.textContent = 'Something went wrong. Please email me directly.';
            formStatus.classList.add('error');
        }
    });
}

