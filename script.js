document.addEventListener('DOMContentLoaded', () => {
    // Scroll reveal animation
    const fadeElements = document.querySelectorAll('.fade-in, .fade-left, .fade-right');

    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '0.8rem 0';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.05)';
        } else {
            navbar.style.padding = '1.2rem 0';
            navbar.style.boxShadow = 'none';
        }
    });

    // Mobile menu toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinksContainer = document.querySelector('.nav-links');

    mobileMenu.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        mobileMenu.querySelector('i').classList.toggle('fa-bars');
        mobileMenu.querySelector('i').classList.toggle('fa-xmark');
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('active');
            mobileMenu.querySelector('i').classList.add('fa-bars');
            mobileMenu.querySelector('i').classList.remove('fa-xmark');
        });
    });
    // EmailJS Form Submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();

            // Mostrar estado de envío
            const submitBtn = contactForm.querySelector('button');
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = 'Enviando...';
            submitBtn.disabled = true;

            // Capturar datos manualmente para asegurar que coincidan con la plantilla
            const templateParams = {
                from_name: contactForm.querySelector('input[name="from_name"]').value,
                from_email: contactForm.querySelector('input[name="from_email"]').value,
                message: contactForm.querySelector('textarea[name="message"]').value
            };

            const serviceID = 'default_service';
            const templateID = 'template_dyifyya';

            emailjs.send(serviceID, templateID, templateParams)
                .then(() => {
                    submitBtn.innerText = '¡Enviado!';
                    contactForm.reset();
                    setTimeout(() => {
                        submitBtn.innerText = originalBtnText;
                        submitBtn.disabled = false;
                    }, 3000);
                }, (err) => {
                    submitBtn.innerText = 'Error al enviar';
                    console.error('EmailJS Error:', err);
                    setTimeout(() => {
                        submitBtn.innerText = originalBtnText;
                        submitBtn.disabled = false;
                    }, 3000);
                });
        });
    }
});
